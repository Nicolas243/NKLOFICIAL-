import { NextResponse } from 'next/server';
import { z } from 'zod';
import { env } from '@/env';
import {
  MUSIC_STORE_CONTRACT_VERSION,
  MUSIC_STORE_PLAN_IDS,
  formatBrlCents,
  getMusicStorePlan,
} from '@/lib/music-store-partnership';
import { createCheckoutSession } from '@/lib/stripe/checkout';

const requestSchema = z.object({
  planId: z.enum(MUSIC_STORE_PLAN_IDS as [
    'affiliate_setup',
    'monthly_vitrine',
    'monthly_catalogo',
    'monthly_completa',
  ]),
  storeName: z.string().trim().min(2, 'Informe o nome da loja.').max(160),
  cnpj: z.string().trim().min(11, 'Informe um CNPJ ou CPF válido.').max(24),
  responsibleName: z.string().trim().min(2, 'Informe o nome do responsável.').max(160),
  email: z.string().trim().email('Informe um e-mail comercial válido.').max(180),
  whatsapp: z.string().trim().min(8, 'Informe um WhatsApp comercial com DDD.').max(30),
  websiteUrl: z.string().trim().min(4, 'Informe o site ou catálogo da loja.').max(500),
  catalogCount: z.coerce.number().int().min(1, 'Informe a quantidade estimada de itens.').max(50000),
  commissionRateNote: z.string().trim().max(300).optional(),
  signerFullName: z.string().trim().min(3, 'Informe o nome completo do signatário.').max(160),
  contractAccepted: z.literal(true, {
    message: 'Aceite o contrato e a cláusula de não exclusividade para prosseguir.',
  }),
});

function isDisallowedHostname(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    !host.includes('.')
  ) {
    return true;
  }

  if (/^127\./u.test(host) || /^10\./u.test(host) || /^0\./u.test(host)) {
    return true;
  }
  if (/^192\.168\./u.test(host) || /^169\.254\./u.test(host)) {
    return true;
  }
  if (/^172\.(1[6-9]|2\d|3[0-1])\./u.test(host)) {
    return true;
  }
  if (host === '::1' || host.startsWith('[') || host.includes(':')) {
    return true;
  }

  return false;
}

function normalizeStoreWebsiteUrl(rawValue: string): string | null {
  const trimmed = rawValue.trim();
  if (!trimmed || /\s/u.test(trimmed)) return null;

  const candidate = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//u.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  if (isDisallowedHostname(parsed.hostname)) {
    return null;
  }

  return parsed.toString();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function truncateMetadata(value: string, maxLength = 490): string {
  return value.length > maxLength ? value.slice(0, maxLength) : value;
}

async function sendPartnershipNotificationEmail(payload: {
  storeName: string;
  cnpj: string;
  responsibleName: string;
  email: string;
  whatsapp: string;
  websiteUrl: string;
  catalogCount: number;
  commissionNote: string;
  signerFullName: string;
  planName: string;
  planPriceLabel: string;
  signedAtIso: string;
  sessionId: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return;

  const from = process.env.EMAIL_FROM?.trim() || 'Portal NKL <contato@nkloficial.com.br>';
  const adminEmail = process.env.MATERIAL_ADMIN_EMAIL?.trim() || 'contato@nkloficial.com.br';

  const rows: Array<[string, string]> = [
    ['Plano', `${payload.planName} (${payload.planPriceLabel})`],
    ['Loja', payload.storeName],
    ['CNPJ/CPF', payload.cnpj],
    ['Responsável', payload.responsibleName],
    ['Signatário', payload.signerFullName],
    ['E-mail', payload.email],
    ['WhatsApp', payload.whatsapp],
    ['Site / Catálogo', payload.websiteUrl],
    ['Itens estimados', String(payload.catalogCount)],
    ['Comissão (afiliado)', payload.commissionNote || 'Não aplicável / não informado'],
    ['Contrato', MUSIC_STORE_CONTRACT_VERSION],
    ['Assinado em (ISO)', payload.signedAtIso],
    ['Sessão Stripe', payload.sessionId],
  ];

  const text = [
    'Nova intenção de parceria de loja de música iniciada no checkout Stripe.',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join('\n');

  const html = [
    '<div style="font-family:Arial,Helvetica,sans-serif;color:#0f172a;line-height:1.5;">',
    '<h2 style="margin:0 0 12px;">Nova parceria de loja de música (Checkout iniciado)</h2>',
    '<table style="border-collapse:collapse;width:100%;max-width:640px;">',
    ...rows.map(
      ([label, value]) =>
        `<tr><td style="padding:6px 10px;border:1px solid #cbd5e1;font-weight:bold;width:180px;">${escapeHtml(label)}</td><td style="padding:6px 10px;border:1px solid #cbd5e1;">${escapeHtml(value)}</td></tr>`,
    ),
    '</table>',
    '</div>',
  ].join('');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [adminEmail],
        reply_to: payload.email,
        subject: `Parceria Loja de Música: ${payload.storeName} (${payload.planName})`,
        text,
        html,
      }),
    });

    if (!response.ok) {
      console.error('[MUSIC_STORE_PARTNERSHIP] Falha não bloqueante no envio Resend:', response.status);
    }
  } catch {
    console.error('[MUSIC_STORE_PARTNERSHIP] Erro não bloqueante ao notificar por e-mail.');
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'invalid_json', message: 'Corpo da requisição inválido.' },
        { status: 400 },
      );
    }

    const parsed = requestSchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstMessage =
        parsed.error.issues[0]?.message ?? 'Confira os dados obrigatórios e tente novamente.';
      return NextResponse.json(
        { error: 'invalid_partnership_request', message: firstMessage },
        { status: 400 },
      );
    }

    const websiteUrl = normalizeStoreWebsiteUrl(parsed.data.websiteUrl);
    if (!websiteUrl) {
      return NextResponse.json(
        {
          error: 'invalid_website_url',
          message: 'Informe um endereço de site válido (ex.: https://sualoja.com.br).',
        },
        { status: 400 },
      );
    }

    const plan = getMusicStorePlan(parsed.data.planId);
    if (!plan) {
      return NextResponse.json(
        { error: 'invalid_plan', message: 'Plano selecionado inválido.' },
        { status: 400 },
      );
    }

    const signedAtIso = new Date().toISOString();
    const commissionNote =
      plan.model === 'affiliate' ? (parsed.data.commissionRateNote ?? '').trim() : '';
    const siteUrl = env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/u, '');

    const metadata: Record<string, string> = {
      reference: 'music_store_partnership',
      plan_id: plan.id,
      contract_version: MUSIC_STORE_CONTRACT_VERSION,
      store_name: truncateMetadata(parsed.data.storeName),
      cnpj: truncateMetadata(parsed.data.cnpj),
      responsible_name: truncateMetadata(parsed.data.responsibleName),
      signer_full_name: truncateMetadata(parsed.data.signerFullName),
      signed_at: signedAtIso,
      website_url: truncateMetadata(websiteUrl),
      catalog_count: String(parsed.data.catalogCount),
      commission_note: truncateMetadata(commissionNote || 'nao_aplicavel'),
      whatsapp: truncateMetadata(parsed.data.whatsapp),
    };

    const session = await createCheckoutSession({
      mode: plan.mode,
      lineItems: [
        {
          price_data: {
            currency: 'brl',
            product_data: {
              name: `Parceria Loja de Música Portal NKL - ${plan.shortName}`,
              description: `${plan.name} | Loja: ${parsed.data.storeName}`.slice(0, 240),
            },
            unit_amount: plan.amountCents,
            ...(plan.mode === 'subscription' ? { recurring: { interval: 'month' } } : {}),
          },
          quantity: 1,
        },
      ],
      metadata,
      successUrl: `${siteUrl}/musica/parceria-lojas/sucesso?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${siteUrl}/musica/parceria-lojas?checkout=cancelled`,
      customerEmail: parsed.data.email,
    });

    if (!session.url) {
      throw new Error('checkout_url_missing');
    }

    await sendPartnershipNotificationEmail({
      storeName: parsed.data.storeName,
      cnpj: parsed.data.cnpj,
      responsibleName: parsed.data.responsibleName,
      email: parsed.data.email,
      whatsapp: parsed.data.whatsapp,
      websiteUrl,
      catalogCount: parsed.data.catalogCount,
      commissionNote,
      signerFullName: parsed.data.signerFullName,
      planName: plan.name,
      planPriceLabel: `${formatBrlCents(plan.amountCents)} (${plan.billingLabel})`,
      signedAtIso,
      sessionId: session.id,
    });

    return NextResponse.json({ checkoutUrl: session.url });
  } catch (error) {
    console.error(
      '[MUSIC_STORE_PARTNERSHIP] Falha ao criar checkout:',
      error instanceof Error ? error.message : 'erro desconhecido',
    );
    return NextResponse.json(
      {
        error: 'partnership_checkout_failed',
        message: 'Não foi possível iniciar o checkout seguro. Tente novamente em instantes.',
      },
      { status: 502 },
    );
  }
}
