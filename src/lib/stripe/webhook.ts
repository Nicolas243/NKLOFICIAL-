import Stripe from 'stripe';
import { and, eq } from 'drizzle-orm';
import { db } from '@/db';
import {
  aiAccessGrants,
  businessDirectory,
  classBookings,
  adCampaigns,
  adInventorySlots,
  guideOfferEvents,
  guidePurchases,
  guideSubscriptions,
  studentPlanEnrollments,
  stripeWebhookEvents,
  subscriptions,
  userProfiles,
} from '@/db/schema';
import { env } from '@/env';
import { PAID_PRODUCT_SLUGS, isValidProductSlug, type ProductSlug } from '@/config/products';
import { AI_PRODUCT_KEY } from '@/lib/ai-product';
import { extractOfferTier } from '@/lib/guide-offer';
import {
  grantEntitlementByOrder,
  isUndefinedTableError,
  revokeEntitlementByProduct,
} from '@/lib/entitlements';
import { getModalityMetadata, type ClassPlanModality } from '@/lib/pricing';
import { createBookingNotification } from '@/lib/notifications/booking-alerts';
import { getOfferExperimentFromVariant, parseValidatedOfferVariant } from '@/lib/offer-experiment';
import {
  extractStripeInvoiceSubscriptionId,
  getStripeReference,
  normalizeAiSubscriptionStatus,
  normalizeStripeSubscriptionStatus,
  parseStripePeriodEnd,
  resolveGuideProductSlug,
  type AiGrantStatus,
  type StripeReference,
} from './webhook-helpers';
import { getStripeClient } from './server';

export {
  extractStripeInvoiceSubscriptionId,
  getStripeReference,
  normalizeAiSubscriptionStatus,
  normalizeStripeSubscriptionStatus,
  parseClientReferenceId,
  parseStripePeriodEnd,
} from './webhook-helpers';

function getOfferExperiment(offerVariant: string | null): { experiment: string; variant: string } | null {
  return getOfferExperimentFromVariant(parseValidatedOfferVariant(offerVariant));
}

async function markEventProcessed(event: Stripe.Event): Promise<boolean> {
  const inserted = await db.insert(stripeWebhookEvents).values({
    id: event.id,
    type: event.type,
  }).onConflictDoNothing().returning({ id: stripeWebhookEvents.id });
  return inserted.length > 0;
}

async function syncEntitlementSafely(
  operation: () => Promise<unknown>,
  context: string,
): Promise<void> {
  try {
    await operation();
  } catch (error) {
    if (isUndefinedTableError(error)) {
      console.warn(
        `[STRIPE_WEBHOOK] Tabela user_entitlements indisponível (42P01) ao sincronizar ${context}.`,
      );
      return;
    }
    throw error;
  }
}

async function processGuidePurchase(session: Stripe.Checkout.Session, reference: StripeReference): Promise<void> {
  const [purchase] = await db.select({
    id: guidePurchases.id,
    userId: guidePurchases.userId,
    offerVariant: guidePurchases.offerVariant,
  }).from(guidePurchases).where(eq(guidePurchases.id, reference.id)).limit(1);
  if (!purchase) return;

  const normalizedCheckoutEmail = session.customer_details?.email?.trim().toLowerCase();
  await db.update(guidePurchases).set({
    status: 'approved',
    paymentId: typeof session.payment_intent === 'string' ? session.payment_intent : session.id,
    ...(normalizedCheckoutEmail ? { email: normalizedCheckoutEmail } : {}),
    updatedAt: new Date(),
  }).where(and(eq(guidePurchases.id, purchase.id), eq(guidePurchases.status, 'pending')));

  if (purchase.userId) {
    const productSlug = resolveGuideProductSlug(
      purchase.offerVariant,
      session.metadata?.productSlug,
    );
    const orderReference = typeof session.payment_intent === 'string'
      ? session.payment_intent
      : session.id;
    const isVipGuideBundle = extractOfferTier(purchase.offerVariant) === 'vip';
    const slugsToGrant: ProductSlug[] = isVipGuideBundle
      ? Array.from(new Set<ProductSlug>([productSlug, 'pacote-renda-extra', 'pacote-idiomas-ia', 'ebook-ingles']))
      : [productSlug];
    for (const slug of slugsToGrant) {
      await syncEntitlementSafely(
        () =>
          grantEntitlementByOrder({
            userId: purchase.userId!,
            productSlug: slug,
            orderReference,
            expiresAt: null,
          }),
        isVipGuideBundle ? `guide_purchase_vip:${slug}` : 'guide_purchase',
      );
    }
  }

  const experiment = getOfferExperiment(purchase.offerVariant);
  if (!experiment) return;
  const [existingConversion] = await db.select({ id: guideOfferEvents.id })
    .from(guideOfferEvents)
    .where(and(eq(guideOfferEvents.purchaseId, purchase.id), eq(guideOfferEvents.eventType, 'conversion')))
    .limit(1);
  if (!existingConversion) {
    await db.insert(guideOfferEvents).values({
      experiment: experiment.experiment,
      variant: experiment.variant,
      eventType: 'conversion',
      purchaseId: purchase.id,
    });
  }
}

async function processFailedCheckout(session: Stripe.Checkout.Session): Promise<void> {
  const reference = getStripeReference(session.metadata);
  if (!reference || reference.type !== 'guide_purchase') return;
  await db.update(guidePurchases).set({
    status: 'rejected',
    paymentId: typeof session.payment_intent === 'string' ? session.payment_intent : session.id,
    updatedAt: new Date(),
  }).where(and(eq(guidePurchases.id, reference.id), eq(guidePurchases.status, 'pending')));
}

async function processGuideSubscription(
  subscription: Stripe.Subscription,
  reference: StripeReference,
): Promise<void> {
  const [row] = await db.select({
    id: guideSubscriptions.id,
    userId: guideSubscriptions.userId,
    amountCents: guideSubscriptions.amountCents,
    offerVariant: guideSubscriptions.offerVariant,
  }).from(guideSubscriptions).where(eq(guideSubscriptions.id, reference.id)).limit(1);
  if (!row) return;

  const normalizedStatus = normalizeStripeSubscriptionStatus(subscription.status);
  const currentPeriodEnd = parseStripePeriodEnd(subscription.items.data[0]?.current_period_end);

  await db.update(guideSubscriptions).set({
    gatewaySubscriptionId: subscription.id,
    status: normalizedStatus,
    currentPeriodEnd,
    updatedAt: new Date(),
  }).where(eq(guideSubscriptions.id, row.id));

  if (row.userId) {
    const isAnnualPass =
      subscription.items.data[0]?.price?.recurring?.interval === 'year'
      || subscription.metadata?.billing_interval === 'year'
      || row.amountCents >= 9900;
    const clubSlugs: ProductSlug[] = isAnnualPass
      ? ['pacote-renda-extra', 'ferramenta-ia', 'curso-ia-pratica', 'pacote-idiomas-ia', 'ebook-ingles', 'bussola-negocios']
      : ['pacote-renda-extra', 'ferramenta-ia', 'curso-ia-pratica', 'pacote-idiomas-ia', 'ebook-ingles'];

    if (subscription.status === 'active' || subscription.status === 'trialing') {
      for (const slug of clubSlugs) {
        await syncEntitlementSafely(
          () =>
            grantEntitlementByOrder({
              userId: row.userId!,
              productSlug: slug,
              orderReference: subscription.id,
              expiresAt: currentPeriodEnd,
            }),
          `guide_subscription:${slug}`,
        );
      }
    } else if (normalizedStatus === 'canceled' || normalizedStatus === 'unpaid') {
      for (const slug of clubSlugs) {
        await syncEntitlementSafely(
          () =>
            revokeEntitlementByProduct({
              userId: row.userId!,
              productSlug: slug,
              nextStatus: normalizedStatus === 'canceled' ? 'revoked' : 'expired',
            }),
          `guide_subscription_revoke:${slug}`,
        );
      }
    }
  }

  if (subscription.status !== 'active') return;
  const experiment = getOfferExperiment(row.offerVariant);
  if (!experiment) return;
  const [existingConversion] = await db.select({ id: guideOfferEvents.id })
    .from(guideOfferEvents)
    .where(and(eq(guideOfferEvents.subscriptionId, row.id), eq(guideOfferEvents.eventType, 'conversion')))
    .limit(1);
  if (!existingConversion) {
    await db.insert(guideOfferEvents).values({
      experiment: experiment.experiment,
      variant: experiment.variant,
      eventType: 'conversion',
      subscriptionId: row.id,
    });
  }

}

async function processAdCampaignSubscription(
  subscription: Stripe.Subscription,
  reference: StripeReference,
): Promise<void> {
  const [campaign] = await db.select({
    id: adCampaigns.id,
    status: adCampaigns.status,
  }).from(adCampaigns).where(eq(adCampaigns.id, reference.id)).limit(1);
  if (!campaign) return;

  const billingStatus = normalizeStripeSubscriptionStatus(subscription.status);
  const nextStatus = billingStatus === 'canceled' || billingStatus === 'unpaid'
    ? 'cancelled'
    : campaign.status === 'pending_payment'
      ? 'pending_review'
      : campaign.status;

  await db.update(adCampaigns).set({
    stripeSubscriptionId: subscription.id,
    billingStatus,
    status: nextStatus,
    updatedAt: new Date(),
  }).where(eq(adCampaigns.id, campaign.id));
  if (nextStatus === 'cancelled') {
    await db.update(adInventorySlots).set({
      campaignId: null,
      updatedAt: new Date(),
    }).where(eq(adInventorySlots.campaignId, campaign.id));
  }
}

async function processFailedAdCheckout(session: Stripe.Checkout.Session): Promise<void> {
  const reference = getStripeReference(session.metadata);
  if (!reference || reference.type !== 'ad_campaign') return;
  await db.update(adCampaigns).set({
    status: 'cancelled',
    billingStatus: 'failed',
    updatedAt: new Date(),
  }).where(and(eq(adCampaigns.id, reference.id), eq(adCampaigns.status, 'pending_payment')));
}

async function processAdRiskEvent(
  metadata: Stripe.Metadata | null | undefined,
  billingStatus: string,
  reviewNotes: string,
): Promise<void> {
  const reference = getStripeReference(metadata);
  if (!reference || reference.type !== 'ad_campaign') return;
  await db.update(adCampaigns).set({
    status: 'pending_review',
    billingStatus,
    reviewNotes,
    updatedAt: new Date(),
  }).where(eq(adCampaigns.id, reference.id));
  await db.update(adInventorySlots).set({
    campaignId: null,
    updatedAt: new Date(),
  }).where(eq(adInventorySlots.campaignId, reference.id));
}

async function processAiOneTimePurchase(
  session: Stripe.Checkout.Session,
  reference: StripeReference,
): Promise<void> {
  const customerId = typeof session.customer === 'string'
    ? session.customer
    : session.customer?.id ?? null;
  await db.insert(aiAccessGrants).values({
    userId: reference.id,
    productKey: AI_PRODUCT_KEY,
    plan: 'one_time',
    status: 'active',
    stripeCustomerId: customerId,
    stripeSubscriptionId: session.id,
    accessUntil: null,
  }).onConflictDoUpdate({
    target: [aiAccessGrants.userId, aiAccessGrants.productKey],
    set: {
      plan: 'one_time',
      status: 'active',
      stripeCustomerId: customerId,
      stripeSubscriptionId: session.id,
      accessUntil: null,
      updatedAt: new Date(),
    },
  });

  const rawSlug = session.metadata?.productSlug?.trim();
  const productSlug: ProductSlug = isValidProductSlug(rawSlug) ? rawSlug : 'ferramenta-ia';
  const orderReference = typeof session.payment_intent === 'string'
    ? session.payment_intent
    : session.id;
  const slugsToGrant: readonly ProductSlug[] =
    session.metadata?.plan === 'vip' ? PAID_PRODUCT_SLUGS : [productSlug];
  for (const slug of slugsToGrant) {
    await syncEntitlementSafely(
      () =>
        grantEntitlementByOrder({
          userId: reference.id,
          productSlug: slug,
          orderReference,
          expiresAt: null,
        }),
      session.metadata?.plan === 'vip' ? `ai_vip:${slug}` : 'ai_one_time',
    );
  }
}

async function processAiSubscription(
  subscription: Stripe.Subscription,
  reference: StripeReference,
  statusOverride?: AiGrantStatus,
): Promise<void> {
  const customerId = typeof subscription.customer === 'string'
    ? subscription.customer
    : subscription.customer?.id ?? null;
  const accessUntil = parseStripePeriodEnd(
    subscription.items.data[0]?.current_period_end,
  );
  const status = statusOverride ?? normalizeAiSubscriptionStatus(subscription);

  await db.insert(aiAccessGrants).values({
    userId: reference.id,
    productKey: AI_PRODUCT_KEY,
    plan: 'subscription',
    status,
    stripeCustomerId: customerId,
    stripeSubscriptionId: subscription.id,
    accessUntil,
  }).onConflictDoUpdate({
    target: [aiAccessGrants.userId, aiAccessGrants.productKey],
    set: {
      plan: 'subscription',
      status,
      stripeCustomerId: customerId,
      stripeSubscriptionId: subscription.id,
      accessUntil,
      updatedAt: new Date(),
    },
  });

  const rawSlug = subscription.metadata?.productSlug?.trim();
  const productSlug: ProductSlug = isValidProductSlug(rawSlug) ? rawSlug : 'curso-ia-pratica';
  if (status === 'active' || status === 'canceling') {
    await syncEntitlementSafely(
      () =>
        grantEntitlementByOrder({
          userId: reference.id,
          productSlug,
          orderReference: subscription.id,
          expiresAt: accessUntil,
        }),
      'ai_subscription',
    );
  } else if (status === 'canceled' || status === 'past_due') {
    await syncEntitlementSafely(
      () =>
        revokeEntitlementByProduct({
          userId: reference.id,
          productSlug,
          nextStatus: status === 'canceled' ? 'revoked' : 'expired',
        }),
      'ai_subscription_revoke',
    );
  }
}

async function processProductEntitlementSubscription(
  subscription: Stripe.Subscription,
  reference: Extract<StripeReference, { type: 'product_entitlement' }>,
  statusOverride?: AiGrantStatus,
): Promise<void> {
  const expiresAt = parseStripePeriodEnd(subscription.items.data[0]?.current_period_end);
  const status = statusOverride ?? normalizeAiSubscriptionStatus(subscription);

  if (status === 'active' || status === 'canceling') {
    await grantEntitlementByOrder({
      userId: reference.userId,
      productSlug: reference.productSlug,
      orderReference: subscription.id,
      expiresAt,
    });
    return;
  }

  if (status === 'canceled' || status === 'past_due') {
    await revokeEntitlementByProduct({
      userId: reference.userId,
      productSlug: reference.productSlug,
      nextStatus: status === 'canceled' ? 'revoked' : 'expired',
    });
  }
}

async function processChargeRiskEvent(
  charge: string | Stripe.Charge,
  billingStatus: string,
  reviewNotes: string,
): Promise<void> {
  const resolvedCharge = typeof charge === 'string'
    ? await getStripeClient().charges.retrieve(charge)
    : charge;
  await processAdRiskEvent(resolvedCharge.metadata, billingStatus, reviewNotes);
}

async function processPremiumSubscription(
  subscription: Stripe.Subscription,
  reference: StripeReference,
): Promise<void> {
  await db.insert(subscriptions).values({
    userId: reference.id,
    gatewayProvider: 'stripe',
    gatewaySubscriptionId: subscription.id,
    status: normalizeStripeSubscriptionStatus(subscription.status),
    currentPeriodEnd: parseStripePeriodEnd(subscription.items.data[0]?.current_period_end),
  }).onConflictDoUpdate({
    target: subscriptions.gatewaySubscriptionId,
    set: {
      status: normalizeStripeSubscriptionStatus(subscription.status),
      currentPeriodEnd: parseStripePeriodEnd(subscription.items.data[0]?.current_period_end),
      updatedAt: new Date(),
    },
  });
  const planType = subscription.status === 'active' ? 'premium' : 'free';
  await db.update(userProfiles).set({
    planType,
  }).where(eq(userProfiles.id, reference.id));
  await db.update(businessDirectory).set({
    planType,
  }).where(eq(businessDirectory.userId, reference.id));
}

async function processBooking(session: Stripe.Checkout.Session, reference: StripeReference): Promise<void> {
  const [booking] = await db.select({
    id: classBookings.id,
    studentId: classBookings.studentId,
    teacherId: classBookings.teacherId,
    planModality: classBookings.planModality,
    priceCents: classBookings.priceCents,
    platformFeeCents: classBookings.platformFeeCents,
    paymentStatus: classBookings.paymentStatus,
  }).from(classBookings)
    .where(and(eq(classBookings.id, reference.id), eq(classBookings.paymentStatus, 'pending')))
    .limit(1);
  if (!booking) return;

  const dailyResponse = await fetch('https://api.daily.co/v1/rooms', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.DAILY_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      privacy: 'private',
      properties: { exp: Math.floor(Date.now() / 1000) + 7200 },
    }),
  });
  if (!dailyResponse.ok) throw new Error(`Daily room creation failed: ${dailyResponse.status}`);
  const dailyPayload: unknown = await dailyResponse.json();
  if (typeof dailyPayload !== 'object' || dailyPayload === null || !('url' in dailyPayload) || typeof dailyPayload.url !== 'string') {
    throw new Error('Daily returned an invalid room URL.');
  }

  const modality = getModalityMetadata(booking.planModality as ClassPlanModality);
  let enrollmentId: string | undefined;
  if (modality.includedClasses > 1) {
    const [enrollment] = await db.insert(studentPlanEnrollments).values({
      studentId: booking.studentId,
      teacherId: booking.teacherId,
      modality: booking.planModality,
      totalCredits: modality.includedClasses,
      usedCredits: 1,
      pricePaidCents: booking.priceCents,
      platformFeeCents: booking.platformFeeCents,
      mpPaymentId: typeof session.payment_intent === 'string' ? session.payment_intent : session.id,
      expiresAt: new Date(Date.now() + modality.validityDays * 24 * 60 * 60 * 1000),
    }).returning({ id: studentPlanEnrollments.id });
    enrollmentId = enrollment?.id;
  }

  await db.update(classBookings).set({
    paymentStatus: 'paid',
    status: 'confirmed',
    meetingUrl: dailyPayload.url,
    enrollmentId,
  }).where(and(eq(classBookings.id, booking.id), eq(classBookings.paymentStatus, 'pending')));
  await Promise.all([
    createBookingNotification({ userId: booking.studentId, title: 'Aula confirmada', message: 'Seu pagamento foi aprovado e a sala está pronta.', link: booking.id }),
    createBookingNotification({ userId: booking.teacherId, title: 'Pagamento aprovado', message: 'A aula foi confirmada e a sala Daily está disponível.', link: booking.id }),
  ]);
}

async function processCheckoutCompleted(session: Stripe.Checkout.Session): Promise<void> {
  const reference = getStripeReference(session.metadata, session.client_reference_id);
  if (!reference) throw new Error('Stripe Checkout session is missing valid domain metadata.');
  if (reference.type === 'product_entitlement') {
    if (typeof session.subscription === 'string') {
      const subscription = await getStripeClient().subscriptions.retrieve(session.subscription);
      await processProductEntitlementSubscription(subscription, reference, 'active');
    } else if (session.payment_status === 'paid') {
      const orderReference = typeof session.payment_intent === 'string'
        ? session.payment_intent
        : session.id;
      await grantEntitlementByOrder({
        userId: reference.userId,
        productSlug: reference.productSlug,
        orderReference,
        expiresAt: null,
      });
    }
    return;
  }
  if (reference.type === 'guide_purchase' && session.payment_status === 'paid') {
    await processGuidePurchase(session, reference);
  } else if (reference.type === 'booking' && session.payment_status === 'paid') {
    await processBooking(session, reference);
  } else if (reference.type === 'ai_one_time' && session.payment_status === 'paid') {
    await processAiOneTimePurchase(session, reference);
  } else if (reference.type === 'guide_subscription' && typeof session.subscription === 'string') {
    const subscription = await getStripeClient().subscriptions.retrieve(session.subscription);
    await processGuideSubscription(subscription, reference);
  } else if (reference.type === 'premium_subscription' && typeof session.subscription === 'string') {
    const subscription = await getStripeClient().subscriptions.retrieve(session.subscription);
    await processPremiumSubscription(subscription, reference);
  } else if (reference.type === 'ad_campaign' && typeof session.subscription === 'string') {
    const subscription = await getStripeClient().subscriptions.retrieve(session.subscription);
    await processAdCampaignSubscription(subscription, reference);
  } else if (reference.type === 'ai_subscription' && typeof session.subscription === 'string') {
    const subscription = await getStripeClient().subscriptions.retrieve(session.subscription);
    await processAiSubscription(subscription, reference, 'active');
  }
}

export async function processStripeEvent(event: Stripe.Event): Promise<void> {
  if (!(await markEventProcessed(event))) return;
  try {
    switch (event.type) {
      case 'checkout.session.completed':
      case 'checkout.session.async_payment_succeeded':
        await processCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
        return;
      case 'checkout.session.async_payment_failed':
      case 'checkout.session.expired':
        await processFailedCheckout(event.data.object as Stripe.Checkout.Session);
        await processFailedAdCheckout(event.data.object as Stripe.Checkout.Session);
        return;
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        const reference = getStripeReference(subscription.metadata);
        if (!reference) throw new Error('Stripe subscription is missing valid domain metadata.');
        if (reference.type === 'product_entitlement') {
          const statusOverride = event.type === 'customer.subscription.deleted' ? 'canceled' : undefined;
          await processProductEntitlementSubscription(subscription, reference, statusOverride);
        }
        if (reference.type === 'guide_subscription') await processGuideSubscription(subscription, reference);
        if (reference.type === 'premium_subscription') await processPremiumSubscription(subscription, reference);
        if (reference.type === 'ad_campaign') await processAdCampaignSubscription(subscription, reference);
        if (reference.type === 'ai_subscription') {
          const statusOverride = event.type === 'customer.subscription.deleted' ? 'canceled' : undefined;
          await processAiSubscription(subscription, reference, statusOverride);
        }
        return;
      }
      case 'invoice.paid':
      case 'invoice.payment_succeeded':
      case 'invoice.payment_failed': {
        const subscriptionId = extractStripeInvoiceSubscriptionId(event.data.object);
        if (!subscriptionId) return;
        const subscription = await getStripeClient().subscriptions.retrieve(subscriptionId);
        const reference = getStripeReference(subscription.metadata);
        if (!reference) throw new Error('Stripe invoice subscription is missing valid domain metadata.');
        if (reference.type === 'product_entitlement') {
          const statusOverride = event.type === 'invoice.payment_failed'
            ? 'past_due'
            : normalizeAiSubscriptionStatus({
              status: 'active',
              cancel_at_period_end: subscription.cancel_at_period_end,
            });
          await processProductEntitlementSubscription(subscription, reference, statusOverride);
        }
        if (reference.type === 'guide_subscription') await processGuideSubscription(subscription, reference);
        if (reference.type === 'premium_subscription') await processPremiumSubscription(subscription, reference);
        if (reference.type === 'ad_campaign') await processAdCampaignSubscription(subscription, reference);
        if (reference.type === 'ai_subscription') {
          const statusOverride = event.type === 'invoice.payment_failed'
            ? 'past_due'
            : normalizeAiSubscriptionStatus({
              status: 'active',
              cancel_at_period_end: subscription.cancel_at_period_end,
            });
          await processAiSubscription(subscription, reference, statusOverride);
        }
        return;
      }
      case 'charge.refunded': {
        const charge = event.data.object as Stripe.Charge;
        await processAdRiskEvent(charge.metadata, 'refunded', 'Pagamento estornado; revisão necessária antes de reativar.');
        return;
      }
      case 'charge.dispute.created': {
        const dispute = event.data.object as Stripe.Dispute;
        await processChargeRiskEvent(dispute.charge, 'disputed', 'Disputa de pagamento aberta; revisão necessária.');
        return;
      }
      case 'radar.early_fraud_warning.created': {
        const warning = event.data.object as Stripe.Radar.EarlyFraudWarning;
        await processChargeRiskEvent(warning.charge, 'early_fraud_warning', 'Alerta antecipado de fraude; revisão necessária.');
        return;
      }
      default:
        return;
    }
  } catch (error) {
    await db.delete(stripeWebhookEvents).where(eq(stripeWebhookEvents.id, event.id));
    throw error;
  }
}
