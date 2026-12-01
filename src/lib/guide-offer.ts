import { GUIDE_PAGE_CTA_VARIANTS as GUIDE_PAGE_CTA_IDS } from '@/lib/offer-experiment';

export const GUIDE_PRICE_CENTS = 3900;
export const ENGLISH_EBOOK_PRICE_CENTS = 4700;
export const GUIDE_COMPARE_AT_CENTS = 9700;

export type OfferTier = 'essential' | 'complete' | 'vip';

export const INCOME_GUIDE_TIER_PRICES_CENTS: Record<OfferTier, number> = {
  essential: 1900,
  complete: 3900,
  vip: 24700,
} as const;

export const LANGUAGE_EBOOK_TIER_PRICES_CENTS: Record<OfferTier, number> = {
  essential: 2700,
  complete: 4700,
  vip: 29700,
} as const;

export const GUIDE_TITLE = 'Kit Início Rápido — Renda Extra + IA + 1 Idioma | Portal NKL';
export const ENGLISH_EBOOK_TITLE = 'Inglês para ganhar dinheiro | E-book Portal NKL';
export const GUIDE_SUBSCRIPTION_PRICE_CENTS = 1900;
export const GUIDE_SUBSCRIPTION_TITLE = 'Clube NKL Renda Extra — Assinatura Mensal';
export const GUIDE_ANNUAL_SUBSCRIPTION_PRICE_CENTS = 9900;
export const GUIDE_ANNUAL_SUBSCRIPTION_TITLE = 'Passe Anual Clube NKL — Renda Extra + IA + Idiomas + Bússola';
export const GUIDE_OFFER_PROVIDER = 'Stripe';

export type GuideSubscriptionInterval = 'month' | 'year';

export function getGuideSubscriptionPlan(interval: GuideSubscriptionInterval = 'month'): {
  interval: GuideSubscriptionInterval;
  amountCents: number;
  title: string;
} {
  if (interval === 'year') {
    return {
      interval: 'year',
      amountCents: GUIDE_ANNUAL_SUBSCRIPTION_PRICE_CENTS,
      title: GUIDE_ANNUAL_SUBSCRIPTION_TITLE,
    };
  }
  return {
    interval: 'month',
    amountCents: GUIDE_SUBSCRIPTION_PRICE_CENTS,
    title: GUIDE_SUBSCRIPTION_TITLE,
  };
}

export const KIT_LANGUAGE_CHOICES = [
  { id: 'ingles', label: 'Inglês para ganhar dinheiro' },
  { id: 'espanhol', label: 'Espanhol para ganhar possibilidades' },
  { id: 'italiano', label: 'Italiano para ganhar possibilidades' },
  { id: 'frances', label: 'Francês para ganhar possibilidades' },
  { id: 'alemao', label: 'Alemão para ganhar possibilidades' },
  { id: 'chines', label: 'Mandarim para ganhar possibilidades' },
  { id: 'russo', label: 'Russo para ganhar possibilidades' },
  { id: 'japones', label: 'Japonês para ganhar possibilidades' },
  { id: 'coreano', label: 'Coreano para ganhar possibilidades' },
  { id: 'arabe', label: 'Árabe para ganhar possibilidades' },
] as const;

export type KitLanguageChoiceId = (typeof KIT_LANGUAGE_CHOICES)[number]['id'];
export const ENGLISH_EBOOK_OFFER_VARIANT = 'english-ebook-sales-page';
export const LANGUAGE_EBOOKS = {
  italiano: { offerVariant: 'italian-ebook-sales-page', title: 'Italiano para ganhar possibilidades | E-book Portal NKL', language: 'Italiano', slug: 'italiano', priceCents: 4700, comingSoon: false },
  frances: { offerVariant: 'french-ebook-sales-page', title: 'Francês para ganhar possibilidades | E-book Portal NKL', language: 'Francês', slug: 'frances', priceCents: 4700, comingSoon: false },
  alemao: { offerVariant: 'german-ebook-sales-page', title: 'Alemão para ganhar possibilidades | E-book Portal NKL', language: 'Alemão', slug: 'alemao', priceCents: 4700, comingSoon: false },
  espanhol: { offerVariant: 'spanish-ebook-sales-page', title: 'Espanhol para ganhar possibilidades | E-book Portal NKL', language: 'Espanhol', slug: 'espanhol', priceCents: 4700, comingSoon: false },
  chines: { offerVariant: 'mandarin-ebook-sales-page', title: 'Mandarim para ganhar possibilidades | E-book Portal NKL', language: 'Mandarim', slug: 'chines', priceCents: 4700, comingSoon: false },
  russo: { offerVariant: 'russian-ebook-sales-page', title: 'Russo para ganhar possibilidades | E-book Portal NKL', language: 'Russo', slug: 'russo', priceCents: 4700, comingSoon: false },
  japones: { offerVariant: 'japanese-ebook-sales-page', title: 'Japonês para ganhar possibilidades | E-book Portal NKL', language: 'Japonês', slug: 'japones', priceCents: 4700, comingSoon: false },
  coreano: { offerVariant: 'korean-ebook-sales-page', title: 'Coreano para ganhar possibilidades | E-book Portal NKL', language: 'Coreano', slug: 'coreano', priceCents: 4700, comingSoon: false },
  arabe: { offerVariant: 'arabic-ebook-sales-page', title: 'Árabe para ganhar possibilidades | E-book Portal NKL', language: 'Árabe', slug: 'arabe', priceCents: 4700, comingSoon: false },
} as const;

export const ALL_LANGUAGE_OFFER_VARIANTS = [
  ENGLISH_EBOOK_OFFER_VARIANT,
  'italian-ebook-sales-page',
  'french-ebook-sales-page',
  'german-ebook-sales-page',
  'spanish-ebook-sales-page',
  'mandarin-ebook-sales-page',
  'russian-ebook-sales-page',
  'japanese-ebook-sales-page',
  'korean-ebook-sales-page',
  'arabic-ebook-sales-page',
] as const;

export const ALL_LANGUAGE_OFFER_VARIANTS_WITH_TIERS = [
  ...ALL_LANGUAGE_OFFER_VARIANTS,
  ...ALL_LANGUAGE_OFFER_VARIANTS.map((variant) => `${variant}:essential`),
  ...ALL_LANGUAGE_OFFER_VARIANTS.map((variant) => `${variant}:vip`),
] as const;

export const LANGUAGE_UPSELL_TIERS = [
  { ownedCount: 1, label: '2º Idioma', discountPercent: 30 as const, priceCents: 3290 },
  { ownedCount: 2, label: '3º+ Idioma', discountPercent: 50 as const, priceCents: 2350 },
] as const;

export function extractOfferTier(offerVariant: string | null | undefined): OfferTier {
  if (!offerVariant) return 'complete';
  if (offerVariant.endsWith(':essential')) return 'essential';
  if (offerVariant.endsWith(':vip')) return 'vip';
  return 'complete';
}

export function stripOfferTier(offerVariant: string | null | undefined): string | undefined {
  if (!offerVariant) return undefined;
  return offerVariant.replace(/:(essential|vip)$/u, '');
}

export function withOfferTier(baseVariant: string, tier: OfferTier): string {
  const cleanBase = stripOfferTier(baseVariant) || 'sales-page';
  return tier === 'complete' ? cleanBase : `${cleanBase}:${tier}`;
}

export function calculateLanguageBundleDiscount(ownedLanguageCount: number): 0 | 30 | 50 {
  if (!Number.isFinite(ownedLanguageCount) || ownedLanguageCount <= 0) return 0;
  if (ownedLanguageCount === 1) return 30;
  return 50;
}

export function getDiscountedLanguagePriceCents(
  ownedLanguageCount: number,
  basePriceCents = ENGLISH_EBOOK_PRICE_CENTS,
): number {
  const discount = calculateLanguageBundleDiscount(ownedLanguageCount);
  if (discount === 0) return basePriceCents;
  return Math.round((basePriceCents * (100 - discount)) / 100);
}

export function formatBrlFromCents(cents: number): string {
  return (cents / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export type LanguageEbookSlug = keyof typeof LANGUAGE_EBOOKS;
export type LanguageEbookOfferVariant = (typeof LANGUAGE_EBOOKS)[LanguageEbookSlug]['offerVariant'];

export function getLanguageEbookByOffer(offerVariant: string | null | undefined) {
  const baseOffer = stripOfferTier(offerVariant);
  return Object.values(LANGUAGE_EBOOKS).find((offer) => offer.offerVariant === baseOffer);
}

export function isLanguageEbookOffer(offerVariant: string | null | undefined): boolean {
  return Boolean(getLanguageEbookByOffer(offerVariant));
}

export function isComingSoonLanguageOffer(offerVariant: string | null | undefined): boolean {
  const offer: { comingSoon: boolean } | undefined = getLanguageEbookByOffer(offerVariant);
  return offer?.comingSoon === true;
}

export function getGuideCancelPath(offerVariant: string | null | undefined): string {
  const baseOffer = stripOfferTier(offerVariant);
  if (baseOffer === ENGLISH_EBOOK_OFFER_VARIANT) return '/guias/ingles';
  const languageEbook = getLanguageEbookByOffer(baseOffer);
  if (languageEbook) return `/guias/${languageEbook.slug}`;
  return '/guias/renda-extra';
}
export function isEnglishEbookOffer(offerVariant: string | null | undefined): boolean {
  return stripOfferTier(offerVariant) === ENGLISH_EBOOK_OFFER_VARIANT;
}

export function getGuideTierPriceCents(
  offerVariant: string | null | undefined,
  tier: OfferTier,
  ownedLanguageCount = 0,
): { amountCents: number; discountPercent: 0 | 30 | 50 } {
  const isLanguageOffer = isEnglishEbookOffer(offerVariant) || isLanguageEbookOffer(offerVariant);
  if (isLanguageOffer) {
    const basePrice = LANGUAGE_EBOOK_TIER_PRICES_CENTS[tier];
    if (tier === 'vip') {
      return { amountCents: basePrice, discountPercent: 0 };
    }
    const discountPercent = calculateLanguageBundleDiscount(ownedLanguageCount);
    return {
      amountCents: getDiscountedLanguagePriceCents(ownedLanguageCount, basePrice),
      discountPercent,
    };
  }
  return {
    amountCents: INCOME_GUIDE_TIER_PRICES_CENTS[tier],
    discountPercent: 0,
  };
}

export type GuidePageCtaVariant = (typeof GUIDE_PAGE_CTA_IDS)[number];

export type GuidePageOfferVariant = {
  id: GuidePageCtaVariant;
  title: string;
  summary: string;
  ctaLabel: string;
  angle: string;
};

export const GUIDE_PAGE_CTA_VARIANTS: readonly GuidePageOfferVariant[] = [
  {
    id: '0',
    title: 'Receba os 5 materiais de novembro',
    summary: 'Um pacote organizado para estudar oportunidades de renda extra com mais clareza, sem promessa de resultado.',
    ctaLabel: 'Quero o pacote de novembro',
    angle: 'Pacote de novembro',
  },
  {
    id: '1',
    title: 'Faça um diagnóstico rápido em novembro',
    summary: 'Use os materiais para identificar seus próximos passos e onde seu dinheiro pode estar escapando.',
    ctaLabel: 'Quero fazer meu diagnóstico',
    angle: 'Diagnóstico rápido',
  },
  {
    id: '2',
    title: 'Comece novembro com uma ação prática',
    summary: 'Pare de adiar: encontre orientações simples para escolher uma primeira ação possível.',
    ctaLabel: 'Quero começar com um plano',
    angle: 'Ação imediata',
  },
  {
    id: '3',
    title: 'Organize suas oportunidades em novembro',
    summary: 'Compare ideias, links e passos em um só pacote para decidir por onde começar.',
    ctaLabel: 'Quero organizar minhas escolhas',
    angle: 'Oportunidades',
  },
  {
    id: '4',
    title: 'Prepare-se melhor para a Black Friday',
    summary: 'Veja orientações de novembro para avaliar oportunidades e se proteger de decisões apressadas.',
    ctaLabel: 'Quero me preparar',
    angle: 'Proteção e Black Friday',
  },
];
