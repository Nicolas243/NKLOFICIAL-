import { getProductBySlug, type ProductSlug } from '@/config/products';
import {
  ENGLISH_EBOOK_OFFER_VARIANT,
  ENGLISH_EBOOK_PRICE_CENTS,
  ENGLISH_EBOOK_TITLE,
  GUIDE_PRICE_CENTS,
  GUIDE_TITLE,
  INCOME_GUIDE_TIER_PRICES_CENTS,
  KIT_LANGUAGE_CHOICES,
  LANGUAGE_EBOOK_TIER_PRICES_CENTS,
  extractOfferTier,
  getGuideCancelPath,
  getGuideSubscriptionPlan,
  getLanguageEbookByOffer,
  stripOfferTier,
  type GuideSubscriptionInterval,
  type KitLanguageChoiceId,
} from '@/lib/guide-offer';
import type { CreateCheckoutSessionParams } from './checkout';

type GuideCheckoutBase = {
  siteUrl: string;
  offerVariant?: string;
  guestAccessToken?: string;
  productSlug?: ProductSlug;
  discountPercent?: 0 | 30 | 50;
  overrideAmountCents?: number;
  customerEmail?: string;
  selectedLanguage?: KitLanguageChoiceId;
  billingInterval?: GuideSubscriptionInterval;
  priceMultiplier?: 1 | 2;
};

export function buildGuidePurchaseCheckoutParams({
  purchaseId,
  siteUrl,
  offerVariant,
  guestAccessToken,
  productSlug,
  discountPercent = 0,
  overrideAmountCents,
  customerEmail,
  selectedLanguage,
  priceMultiplier = 1,
}: GuideCheckoutBase & { purchaseId: string }): CreateCheckoutSessionParams {
  const normalizedSiteUrl = siteUrl.replace(/\/$/, '');
  const successUrl = `${normalizedSiteUrl}/guias/renda-extra/sucesso?session_id={CHECKOUT_SESSION_ID}`;
  const tier = extractOfferTier(offerVariant);
  const baseOfferVariant = stripOfferTier(offerVariant);
  const languageEbook = getLanguageEbookByOffer(baseOfferVariant);
  const isEnglishEbook = baseOfferVariant === ENGLISH_EBOOK_OFFER_VARIANT;
  const isPaidEbook = isEnglishEbook || Boolean(languageEbook);
  const skuTitle =
    productSlug === 'bussola-negocios' || productSlug === 'pacote-idiomas-ia'
      ? getProductBySlug(productSlug)?.title
      : undefined;
  const baseTitle =
    skuTitle ??
    (isEnglishEbook ? ENGLISH_EBOOK_TITLE : languageEbook?.title ?? GUIDE_TITLE);
  const productName =
    tier === 'vip'
      ? isPaidEbook
        ? 'Passaporte Poliglota 6 Idiomas + Guia Renda Extra | Portal NKL'
        : 'Acervo Total NKL (11 Materiais: Renda Extra + 6 Idiomas) | Portal NKL'
      : tier === 'essential'
        ? `${baseTitle} (Edição Essencial)`
        : baseTitle;
  const baseUnitAmount = isPaidEbook
    ? LANGUAGE_EBOOK_TIER_PRICES_CENTS[tier] ?? ENGLISH_EBOOK_PRICE_CENTS
    : INCOME_GUIDE_TIER_PRICES_CENTS[tier] ?? GUIDE_PRICE_CENTS;
  const unitAmount =
    typeof overrideAmountCents === 'number' && Number.isInteger(overrideAmountCents) && overrideAmountCents > 0
      ? overrideAmountCents
      : baseUnitAmount;
  const chosenLanguageLabel = selectedLanguage
    ? KIT_LANGUAGE_CHOICES.find((item) => item.id === selectedLanguage)?.label
    : undefined;
  const loyaltyDescription =
    discountPercent === 30
      ? 'Desconto fidelidade automático: 30% OFF (2º idioma)'
      : discountPercent === 50
        ? 'Desconto fidelidade automático: 50% OFF (3º+ idioma)'
        : chosenLanguageLabel
          ? `Idioma escolhido incluído no kit: ${chosenLanguageLabel}`
          : undefined;
  return {
    mode: 'payment',
    lineItems: [{
      price_data: {
        currency: 'brl',
        product_data: {
          name: productName,
          ...(loyaltyDescription ? { description: loyaltyDescription } : {}),
        },
        unit_amount: unitAmount,
      },
      quantity: 1,
    }],
    metadata: {
      reference: `guide_purchase:${purchaseId}`,
      ...(offerVariant ? { offer_variant: offerVariant } : {}),
      ...(productSlug ? { productSlug } : {}),
      ...(selectedLanguage ? { selected_language: selectedLanguage } : {}),
      ...(priceMultiplier === 2 ? { price_multiplier: '2' } : {}),
      ...(discountPercent > 0 ? { loyaltyDiscountPercent: String(discountPercent) } : {}),
    },
    successUrl: guestAccessToken
      ? `${successUrl}&reference=${encodeURIComponent(`guide_purchase:${purchaseId}`)}&guest_access_token=${encodeURIComponent(guestAccessToken)}`
      : successUrl,
    cancelUrl: `${normalizedSiteUrl}${getGuideCancelPath(offerVariant)}`,
    ...(customerEmail ? { customerEmail } : {}),
  };
}

export function buildGuideSubscriptionCheckoutParams({
  subscriptionId,
  siteUrl,
  payerEmail,
  offerVariant,
  guestAccessToken,
  billingInterval = 'month',
  priceMultiplier = 1,
}: GuideCheckoutBase & {
  subscriptionId: string;
  payerEmail: string;
}): CreateCheckoutSessionParams {
  const normalizedSiteUrl = siteUrl.replace(/\/$/, '');
  const plan = getGuideSubscriptionPlan(billingInterval);
  const effectiveAmountCents = plan.amountCents * priceMultiplier;
  const successParams = new URLSearchParams({
    plan: billingInterval === 'year' ? 'annual' : 'subscription',
    subscription_id: subscriptionId,
  });
  if (guestAccessToken) {
    successParams.set('reference', `guide_subscription:${subscriptionId}`);
    successParams.set('guest_access_token', guestAccessToken);
  }
  return {
    mode: 'subscription',
    lineItems: [{
      price_data: {
        currency: 'brl',
        product_data: {
          name: priceMultiplier === 2 ? `${plan.title} (Valor integral)` : plan.title,
        },
        recurring: { interval: plan.interval },
        unit_amount: effectiveAmountCents,
      },
      quantity: 1,
    }],
    metadata: {
      reference: `guide_subscription:${subscriptionId}`,
      ...(offerVariant ? { offer_variant: offerVariant } : {}),
      ...(billingInterval === 'year' ? { billing_interval: 'year' } : {}),
      ...(priceMultiplier === 2 ? { price_multiplier: '2' } : {}),
    },
    successUrl: `${normalizedSiteUrl}/guias/renda-extra/sucesso?${successParams.toString()}`,
    cancelUrl: `${normalizedSiteUrl}/guias/renda-extra`,
    customerEmail: payerEmail,
  };
}
