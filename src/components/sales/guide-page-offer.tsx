'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { PARTNER_PROGRAM_SLUGS } from '@/lib/partner-program-catalog';
import { DecoyPricingGrid, type DecoyTierOption } from '@/components/sales/decoy-pricing-grid';
import { trackBeginCheckout, trackOfferFunnelEvent } from '@/lib/analytics';
import type { GuideResumeIntent } from '@/lib/auth/return-intent';
import {
  GUIDE_ANNUAL_SUBSCRIPTION_PRICE_CENTS,
  GUIDE_PAGE_CTA_VARIANTS,
  GUIDE_SUBSCRIPTION_PRICE_CENTS,
  INCOME_GUIDE_TIER_PRICES_CENTS,
  KIT_LANGUAGE_CHOICES,
  withOfferTier,
  type GuidePageCtaVariant,
  type KitLanguageChoiceId,
} from '@/lib/guide-offer';
import {
  INITIAL_OFFER_WINDOW_MS,
  formatOfferCountdown,
  loadOrInitializeOfferTimer,
  resolveOfferTimerSnapshot,
  type OfferPriceMultiplier,
  type OfferTimerSnapshot,
} from '@/lib/offer-timer';

export type GuideOfferOptionId = 'complete' | 'subscription' | 'annual';

function buildComboOptions(
  multiplier: OfferPriceMultiplier,
): readonly DecoyTierOption<GuideOfferOptionId>[] {
  const isFullPrice = multiplier === 2;
  const kitBrl = (INCOME_GUIDE_TIER_PRICES_CENTS.complete * multiplier) / 100;
  const monthlyBrl = (GUIDE_SUBSCRIPTION_PRICE_CENTS * multiplier) / 100;
  const annualBrl = (GUIDE_ANNUAL_SUBSCRIPTION_PRICE_CENTS * multiplier) / 100;
  const annualMonthlyEq = (annualBrl / 12).toFixed(2).replace('.', ',');

  return [
    {
      id: 'complete',
      badge: isFullPrice ? 'Valor integral · compra única' : 'Compra única',
      name: 'Kit Início Rápido',
      priceLabel: `R$ ${kitBrl}`,
      compareAtLabel: isFullPrice ? undefined : 'R$ 78',
      priceSuffix: 'pagamento único',
      subtitle:
        'Guia Financeiro de Renda Extra + Guia Prático de IA + 1 idioma à sua escolha dentre os 10 em acesso imediato.',
      valueBrl: kitBrl,
      ctaLabel: `Escolher Kit Único (R$ ${kitBrl})`,
      features: [
        { label: 'Guia Financeiro de Renda Extra (5 arquivos + Raio-X)', included: true },
        { label: 'Guia Prático de IA com prompts prontos para tarefas', included: true },
        { label: '1 e-book de idioma à sua escolha (dentre os 10 idiomas)', included: true },
        { label: 'Atualizações mensais de IA, prompts e novas plataformas', included: false },
        { label: 'Todos os 10 idiomas + Bússola de Negócios IA liberada', included: false },
      ],
    },
    {
      id: 'subscription',
      badge: isFullPrice ? 'Valor integral · mensal' : 'Mais vantajoso · Combão',
      name: 'Clube NKL Renda Extra',
      priceLabel: `R$ ${monthlyBrl}`,
      compareAtLabel: isFullPrice ? undefined : 'R$ 38',
      priceSuffix: '/mês',
      subtitle:
        'O Combão completo do Portal NKL: Renda Extra + IA na Prática + todos os 10 idiomas com atualizações contínuas.',
      recommended: true,
      valueBrl: monthlyBrl,
      ctaLabel: `Entrar no Clube por R$ ${monthlyBrl}/mês`,
      features: [
        { label: 'Guia Financeiro de Renda Extra (5 arquivos + Raio-X)', included: true },
        { label: 'Curso + Estúdio IA na Prática com atualizações mensais', included: true },
        { label: 'Todos os 10 idiomas liberados (Inglês a Árabe)', included: true },
        { label: 'Novas oportunidades verificadas e alertas prioritários', included: true },
        { label: 'Cancele quando quiser · sem fidelidade', included: true },
      ],
    },
    {
      id: 'annual',
      badge: isFullPrice
        ? `Valor integral · R$ ${annualMonthlyEq}/mês`
        : `Melhor economia · R$ ${annualMonthlyEq}/mês`,
      name: 'Passe Anual Clube NKL',
      priceLabel: `R$ ${annualBrl}`,
      compareAtLabel: isFullPrice ? undefined : 'R$ 198',
      priceSuffix: '/ano',
      subtitle:
        '12 meses do Combão Clube NKL (Renda Extra + IA + 10 Idiomas) + Bússola de Negócios IA completa liberada.',
      valueBrl: annualBrl,
      ctaLabel: `Garantir Passe Anual (R$ ${annualBrl}/ano)`,
      features: [
        { label: 'Tudo do Clube NKL por 12 meses (Renda Extra + IA + 10 Idiomas)', included: true },
        { label: 'Bússola de Negócios IA liberada para escolher sua trilha', included: true },
        { label: 'Todas as atualizações de IA, prompts e plataformas', included: true },
        { label: 'Planilhas, checklists e templates prontos de execução', included: true },
        {
          label: isFullPrice
            ? `Valor integral anual (R$ ${annualMonthlyEq}/mês)`
            : `Equivale a R$ ${annualMonthlyEq}/mês (57% OFF sobre 12x R$ 19)`,
          included: true,
        },
      ],
    },
  ];
}

function buildOptionSummaryCopy(
  multiplier: OfferPriceMultiplier,
): Record<
  GuideOfferOptionId,
  { priceDisplay: string; compareAt: string | null; note: string; submitLabel: string }
> {
  const isFullPrice = multiplier === 2;
  const kitBrl = (INCOME_GUIDE_TIER_PRICES_CENTS.complete * multiplier) / 100;
  const monthlyBrl = (GUIDE_SUBSCRIPTION_PRICE_CENTS * multiplier) / 100;
  const annualBrl = (GUIDE_ANNUAL_SUBSCRIPTION_PRICE_CENTS * multiplier) / 100;
  const annualMonthlyEq = (annualBrl / 12).toFixed(2).replace('.', ',');

  return {
    subscription: {
      priceDisplay: `R$ ${monthlyBrl}/mês`,
      compareAt: isFullPrice ? null : 'R$ 38/mês',
      note: isFullPrice
        ? 'assinatura mensal · valor integral'
        : 'assinatura mensal · cancele quando quiser',
      submitLabel: `Começar por R$ ${monthlyBrl}/mês`,
    },
    complete: {
      priceDisplay: `R$ ${kitBrl},00`,
      compareAt: isFullPrice ? null : 'R$ 78,00',
      note: 'pagamento único · Guia + IA + 1 idioma',
      submitLabel: `Liberar Kit Início Rápido (R$ ${kitBrl})`,
    },
    annual: {
      priceDisplay: `R$ ${annualBrl}/ano`,
      compareAt: isFullPrice ? null : 'R$ 198/ano',
      note: `passe anual (R$ ${annualMonthlyEq}/mês) · Clube + Bússola IA`,
      submitLabel: `Liberar Passe Anual (R$ ${annualBrl}/ano)`,
    },
  };
}

const STORAGE_KEY = 'nkl_guide_page_cta_variant_v1';
const IMPRESSION_KEY_PREFIX = `${STORAGE_KEY}:impression:`;

type GuidePageOfferProps = {
  id?: string;
  initialVariant: GuidePageCtaVariant | null;
  purchaseOfferVariant?: string;
  subscriptionOfferVariant?: string;
  resumeIntent?: GuideResumeIntent | null;
  forceFallback?: boolean;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  defaultLanguage?: KitLanguageChoiceId;
  defaultOption?: GuideOfferOptionId;
  prefillEmail?: string | null;
  programCount?: number;
};

type CheckoutApiResponse = {
  error?: string;
  checkoutUrl?: string;
  message?: string;
};

function randomVariant(): GuidePageCtaVariant {
  const index = Math.floor(Math.random() * GUIDE_PAGE_CTA_VARIANTS.length);
  return GUIDE_PAGE_CTA_VARIANTS[index]?.id ?? '0';
}

function readStoredVariant(): GuidePageCtaVariant | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return GUIDE_PAGE_CTA_VARIANTS.some((variant) => variant.id === stored)
      ? (stored as GuidePageCtaVariant)
      : null;
  } catch {
    return null;
  }
}

function persistVariant(variant: GuidePageCtaVariant): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, variant);
  } catch (error) {
    console.error(
      '[GUIDE_PAGE_CTA] Falha ao persistir variante:',
      error instanceof Error ? error.message : 'erro desconhecido',
    );
  }
}

export function GuidePageOffer({
  id,
  initialVariant,
  purchaseOfferVariant = 'sales-page',
  subscriptionOfferVariant = 'sales-page:subscription',
  resumeIntent = null,
  forceFallback = false,
  eyebrow = '1 única oferta · Combão Portal NKL',
  heading = 'Escolha como você quer acessar o Combão Clube NKL',
  subheading = 'Renda Extra + IA na Prática + 10 Idiomas + Bússola em uma única oferta: comece por R$ 19/mês com tudo liberado, leve o Kit Único por R$ 39 ou trave o Passe Anual por R$ 99/ano.',
  defaultLanguage = 'ingles',
  defaultOption,
  prefillEmail = null,
  programCount = PARTNER_PROGRAM_SLUGS.length,
}: GuidePageOfferProps) {
  const [variantId, setVariantId] = useState<GuidePageCtaVariant | null>(initialVariant);
  const [selectedOption, setSelectedOption] = useState<GuideOfferOptionId>(
    defaultOption ?? (resumeIntent === 'purchase' ? 'complete' : 'subscription'),
  );
  const [offerVerified, setOfferVerified] = useState<'checking' | 'approved' | 'unavailable'>('checking');

  const [timerSnapshot, setTimerSnapshot] = useState<OfferTimerSnapshot>(() => ({
    phase: 'initial_discount',
    remainingMs: INITIAL_OFFER_WINDOW_MS,
    priceMultiplier: 1,
    state: {
      startedAt: 0,
      expiresAt: INITIAL_OFFER_WINDOW_MS,
      secondChanceEvaluated: false,
      secondChanceGranted: false,
      secondChanceExpiresAt: null,
    },
  }));

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(prefillEmail ?? '');
  const [cpf, setCpf] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<KitLanguageChoiceId>(defaultLanguage);
  const [cpfConsentConfirmed, setCpfConsentConfirmed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const cpfInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const initial = loadOrInitializeOfferTimer(Date.now());
    const frame = window.requestAnimationFrame(() => setTimerSnapshot(initial));
    const interval = window.setInterval(() => {
      setTimerSnapshot((current) => {
        if (current.state.startedAt === 0) return current;
        return resolveOfferTimerSnapshot(current.state, Date.now(), { isNewVisit: false });
      });
    }, 1000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(interval);
    };
  }, []);

  const variant = useMemo(
    () =>
      GUIDE_PAGE_CTA_VARIANTS.find((item) => item.id === variantId) ??
      (forceFallback
        ? {
            title: 'Clube NKL Renda Extra',
            summary:
              'Uma única oferta reunindo Renda Extra, Guia Prático de IA e os 10 Idiomas do Portal NKL.',
            ctaLabel: 'Começar por R$ 19/mês',
          }
        : null),
    [forceFallback, variantId],
  );

  const verifyOfferAvailability = useCallback(async (): Promise<void> => {
    try {
      const response = await fetch('/api/sales/verify-offer', { cache: 'no-store' });
      const payload: { verified?: boolean } = await response.json();
      setOfferVerified(response.ok && payload.verified ? 'approved' : 'unavailable');
    } catch (error) {
      console.error(
        '[GUIDE_OFFER] Falha ao verificar oferta:',
        error instanceof Error ? error.message : 'erro desconhecido',
      );
      setOfferVerified('unavailable');
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void verifyOfferAvailability();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [verifyOfferAvailability]);

  useEffect(() => {
    if (!resumeIntent) return;
    cpfInputRef.current?.scrollIntoView({ block: 'center' });
    cpfInputRef.current?.focus();
  }, [resumeIntent]);

  useEffect(() => {
    if (initialVariant !== null) {
      persistVariant(initialVariant);
      return;
    }
    if (forceFallback) return;

    const storedVariant = readStoredVariant();
    if (storedVariant !== null) {
      const frame = window.requestAnimationFrame(() => setVariantId(storedVariant));
      return () => window.cancelAnimationFrame(frame);
    }

    let cancelled = false;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);

    async function selectVariant(): Promise<void> {
      try {
        const response = await fetch('/api/sales/offer-events?experiment=guide-page-cta', {
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Resposta ${response.status}`);
        const payload: { variant?: string } = await response.json();
        const selected = GUIDE_PAGE_CTA_VARIANTS.find((item) => item.id === payload.variant)?.id;
        if (!selected) throw new Error('Variante inválida.');
        persistVariant(selected);
        if (!cancelled) setVariantId(selected);
      } catch (error) {
        if (controller.signal.aborted || cancelled) return;
        console.error(
          '[GUIDE_PAGE_CTA] Falha ao escolher variante:',
          error instanceof Error ? error.message : 'erro desconhecido',
        );
        const fallback = randomVariant();
        persistVariant(fallback);
        if (!cancelled) setVariantId(fallback);
      } finally {
        window.clearTimeout(timeout);
      }
    }

    void selectVariant();
    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [forceFallback, initialVariant]);

  useEffect(() => {
    if (variantId === null) return;
    try {
      const impressionKey = `${IMPRESSION_KEY_PREFIX}${variantId}`;
      if (window.localStorage.getItem(impressionKey) === '1') return;
      window.localStorage.setItem(impressionKey, '1');
    } catch {
      return;
    }
    trackOfferFunnelEvent(`guide-page-cta:${variantId}`, 'impression');
  }, [variantId]);

  const priceMultiplier = timerSnapshot.priceMultiplier;
  const comboOptions = useMemo(() => buildComboOptions(priceMultiplier), [priceMultiplier]);
  const summaryCopyMap = useMemo(() => buildOptionSummaryCopy(priceMultiplier), [priceMultiplier]);

  if (variant === null) {
    return (
      <aside className="md:sticky md:top-20" aria-live="polite">
        <div className="rounded-2xl border border-orange/25 bg-income-surface p-6 shadow-sm md:p-8">
          <p className="text-sm text-foreground/70">Preparando os detalhes da assinatura e pacotes...</p>
        </div>
      </aside>
    );
  }

  const offerVariant = variantId === null ? purchaseOfferVariant : `guide-page-cta:${variantId}`;
  const activeOption = comboOptions.find((option) => option.id === selectedOption) ?? comboOptions[1]!;
  const priceCopy = summaryCopyMap[selectedOption];
  const isSubscription = selectedOption === 'subscription' || selectedOption === 'annual';
  const billingInterval: 'month' | 'year' = selectedOption === 'annual' ? 'year' : 'month';
  const resolvedSubscriptionOfferVariant = variantId === null ? subscriptionOfferVariant : offerVariant;
  const resolvedPurchaseOfferVariant = withOfferTier(offerVariant, 'complete');
  const countdownText = formatOfferCountdown(timerSnapshot.remainingMs);

  async function handleCheckoutSubmit(): Promise<void> {
    setMessage(null);
    const activeAttribution = isSubscription
      ? resolvedSubscriptionOfferVariant
      : resolvedPurchaseOfferVariant;
    trackOfferFunnelEvent(activeAttribution, 'checkout');
    trackBeginCheckout({
      funnel: 'renda-extra-guide',
      tier: selectedOption,
      valueBrl: activeOption.valueBrl,
      offerVariant: activeAttribution,
    });

    setIsLoading(true);
    try {
      const endpoint = isSubscription
        ? '/api/payments/create-guide-subscription'
        : '/api/payments/create-guide-checkout';
      const bodyPayload = isSubscription
        ? {
            offerVariant: resolvedSubscriptionOfferVariant,
            billingInterval,
            priceMultiplier,
            cancelPath: typeof window !== 'undefined' ? window.location.pathname : '/guias/renda-extra',
            fullName,
            email,
            cpf,
            cpfConsentConfirmed,
          }
        : {
            offerVariant: resolvedPurchaseOfferVariant,
            tier: 'complete',
            selectedLanguage,
            priceMultiplier,
            cancelPath: typeof window !== 'undefined' ? window.location.pathname : '/guias/renda-extra',
            fullName,
            email,
            cpf,
            cpfConsentConfirmed,
          };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyPayload),
      });
      const payload: CheckoutApiResponse = await response.json();
      if (!response.ok || !payload.checkoutUrl) {
        setMessage(
          payload.message ??
            payload.error ??
            (isSubscription
              ? 'Não foi possível iniciar a assinatura.'
              : 'Não foi possível iniciar o checkout.'),
        );
        return;
      }
      window.location.assign(payload.checkoutUrl);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Não foi possível conectar ao pagamento agora. Tente novamente.',
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div id={id} className="scroll-mt-24 space-y-6">
      <div
        data-testid="offer-countdown-banner"
        data-timer-phase={timerSnapshot.phase}
        className={`mx-auto flex flex-col items-start justify-between gap-3 rounded-2xl border px-5 py-4 sm:flex-row sm:items-center ${
          timerSnapshot.phase === 'expired_full_price'
            ? 'border-red-500/35 bg-red-500/10 text-red-950 dark:text-red-100'
            : timerSnapshot.phase === 'second_chance_discount'
              ? 'border-emerald-500/45 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100'
              : 'border-orange/45 bg-orange/10 text-foreground'
        }`}
      >
        <div className="flex items-start gap-3">
          {timerSnapshot.phase === 'second_chance_discount' ? (
            <Sparkles size={20} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          ) : (
            <Clock
              size={20}
              className={`mt-0.5 shrink-0 ${
                timerSnapshot.phase === 'expired_full_price'
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-orange'
              }`}
              aria-hidden="true"
            />
          )}
          <div className="text-sm leading-snug">
            {timerSnapshot.phase === 'expired_full_price' ? (
              <>
                <p className="font-bold">Janela promocional encerrada — valores integrais ativos (2x)</p>
                <p className="mt-0.5 text-xs opacity-80">
                  O desconto de 50% expirou após os 30 minutos. Os planos seguem disponíveis no valor integral (R$ 78 único, R$ 38/mês ou R$ 198/ano).
                </p>
              </>
            ) : timerSnapshot.phase === 'second_chance_discount' ? (
              <>
                <p className="font-bold">Segunda chance liberada no seu retorno — 50% OFF reativado</p>
                <p className="mt-0.5 text-xs opacity-80">
                  Você recebeu uma última janela promocional antes dos valores voltarem definitivamente para o dobro.
                </p>
              </>
            ) : (
              <>
                <p className="font-bold">Condição promocional de 50% OFF ativa nesta visita</p>
                <p className="mt-0.5 text-xs opacity-80">
                  Se o relógio zerar sem concluir, o desconto sai do ar e todos os planos passam para o valor integral (dobro).
                </p>
              </>
            )}
          </div>
        </div>
        <div className="shrink-0 rounded-xl border border-current/20 bg-background/80 px-4 py-2 text-center font-mono">
          <span className="block text-[10px] font-bold uppercase tracking-[0.16em] opacity-70">
            {timerSnapshot.phase === 'expired_full_price' ? 'Tempo esgotado' : 'Tempo restante'}
          </span>
          <span
            data-testid="offer-countdown-clock"
            className="text-2xl font-extrabold tabular-nums tracking-tight"
          >
            {countdownText}
          </span>
        </div>
      </div>

      <DecoyPricingGrid
        funnel="renda-extra-guide"
        eyebrow={eyebrow}
        heading={heading}
        subheading={
          priceMultiplier === 2
            ? 'Exibindo os valores integrais do Combão Clube NKL (Renda Extra + IA na Prática + 10 Idiomas + Bússola IA).'
            : subheading
        }
        options={comboOptions}
        selectedTier={selectedOption}
        onSelectTier={setSelectedOption}
        offerVariant={offerVariant}
      />

      <section
        id="guide-unified-checkout"
        className="mx-auto max-w-2xl rounded-3xl border border-orange/35 bg-income-surface p-6 shadow-sm md:p-8"
        aria-labelledby="guide-checkout-title"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              {selectedOption === 'annual'
                ? 'Passe anual selecionado'
                : selectedOption === 'subscription'
                  ? 'Assinatura selecionada'
                  : 'Kit único selecionado'}
            </p>
            <h2 id="guide-checkout-title" className="mt-2 font-playfair text-2xl font-bold sm:text-3xl">
              {activeOption.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground/75">
              {selectedOption === 'subscription' ? variant.summary : activeOption.subtitle}
            </p>
          </div>
          <div className="shrink-0 text-left sm:text-right">
            {priceCopy.compareAt && (
              <span className="block text-sm text-foreground/45 line-through">{priceCopy.compareAt}</span>
            )}
            <span className="font-playfair text-4xl font-bold text-orange">{priceCopy.priceDisplay}</span>
            <span className="block text-xs font-bold uppercase tracking-wide text-foreground/55">
              {priceCopy.note}
            </span>
          </div>
        </div>

        <details
          data-testid="offer-included-details"
          className="group mt-4 rounded-2xl border border-border bg-background/70 px-4 py-3 text-sm"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 font-bold text-foreground">
            <span>Ver tudo o que está incluído em detalhes</span>
            <span className="text-xs font-semibold text-orange transition-transform group-open:rotate-180" aria-hidden="true">
              ▼
            </span>
          </summary>
          <div className="mt-4 space-y-4 border-t border-border pt-4 text-xs leading-relaxed text-foreground/80">
            <div>
              <p className="font-bold uppercase tracking-[0.12em] text-orange">
                1. Guia Financeiro &amp; Renda Extra (5 arquivos liberados na hora)
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                <li><strong>Guia Essencial Renda Extra 2027 (PDF):</strong> critérios reais de aprovação, pagamento e seleção nas {programCount} plataformas do portal.</li>
                <li><strong>O Código de Novembro &amp; Dinheiro Para Ontem (PDFs):</strong> planos práticos de ação imediata sem promessa fácil.</li>
                <li><strong>Escudo de Black Friday (PDF):</strong> proteção contra armadilhas financeiras e golpes comuns.</li>
                <li><strong>Planilhas Raio-X Financeiro (Computador + Mobile `.xlsx`):</strong> controle rápido de entradas, gastos e metas.</li>
              </ul>
            </div>

            <div>
              <p className="font-bold uppercase tracking-[0.12em] text-orange">
                2. Inteligência Artificial na Prática
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                <li><strong>Guia Prático de IA + Biblioteca de Prompts:</strong> modelos copiáveis para candidaturas, textos, estudos e produtividade.</li>
                {selectedOption !== 'complete' ? (
                  <li><strong>Curso Completo (7 módulos) + Estúdio IA + Atualizações Mensais:</strong> acesso contínuo às novas ferramentas e prompts do Clube NKL.</li>
                ) : (
                  <li className="opacity-65">No Kit Único você leva a versão atual do Guia Prático de IA (sem atualizações mensais do Clube).</li>
                )}
              </ul>
            </div>

            <div>
              <p className="font-bold uppercase tracking-[0.12em] text-orange">
                3. Idiomas com IA (100 lições + 500 exemplos coloridos + Planner 90 dias)
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                {selectedOption === 'complete' ? (
                  <li><strong>1 E-book de Idioma à sua escolha</strong> (você seleciona abaixo entre Inglês, Espanhol, Italiano, Francês, Alemão, Mandarim, Russo, Japonês, Coreano ou Árabe).</li>
                ) : (
                  <li><strong>Todos os 10 E-books liberados em PDF (com áudio e planner 90 dias):</strong> Inglês, Espanhol, Italiano, Francês, Alemão, Mandarim, Russo, Japonês, Coreano e Árabe.</li>
                )}
              </ul>
            </div>

            <div>
              <p className="font-bold uppercase tracking-[0.12em] text-orange">
                4. Bússola de Negócios IA &amp; Execução
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                {selectedOption === 'annual' ? (
                  <li><strong>Bússola de Negócios IA completa liberada:</strong> diagnóstico com 50 critérios reais, Top 3 modelos de negócios estruturados, plano de 7 dias e app instalável no celular.</li>
                ) : (
                  <li className="opacity-65">A Bússola de Negócios IA completa (50 critérios + plano de 7 dias) está incluída no <strong>Passe Anual Clube NKL</strong>.</li>
                )}
              </ul>
            </div>
          </div>
        </details>

        {offerVerified === 'unavailable' && (
          <p role="alert" className="mt-4 rounded-xl border border-red-500/35 bg-red-500/10 p-3 text-sm text-red-900 dark:text-red-100">
            A oferta não pôde ser confirmada agora. Tente atualizar a página em instantes.
          </p>
        )}

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void handleCheckoutSubmit();
          }}
          className="mt-5 space-y-4"
          noValidate
        >
          <div>
            <label htmlFor="guide-checkout-name" className="block text-xs font-bold uppercase tracking-[0.12em] text-foreground/70">
              Nome completo
            </label>
            <input
              id="guide-checkout-name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Seu nome completo"
              autoComplete="name"
              className="mt-1.5 min-h-11 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-orange focus:ring-2 focus:ring-orange/20"
            />
          </div>

          <div>
            <label htmlFor="guide-checkout-email" className="block text-xs font-bold uppercase tracking-[0.12em] text-foreground/70">
              E-mail para receber o acesso
            </label>
            <input
              id="guide-checkout-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="voce@exemplo.com"
              autoComplete="email"
              className="mt-1.5 min-h-11 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-orange focus:ring-2 focus:ring-orange/20"
            />
          </div>

          <div>
            <label htmlFor="guide-checkout-cpf" className="block text-xs font-bold uppercase tracking-[0.12em] text-foreground/70">
              CPF para personalizar os materiais
            </label>
            <input
              id="guide-checkout-cpf"
              ref={cpfInputRef}
              inputMode="numeric"
              value={cpf}
              onChange={(event) => setCpf(event.target.value)}
              placeholder="000.000.000-00"
              autoComplete="off"
              className="mt-1.5 min-h-11 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-orange focus:ring-2 focus:ring-orange/20"
            />
          </div>

          {selectedOption === 'complete' && (
            <div>
              <label htmlFor="guide-checkout-language" className="block text-xs font-bold uppercase tracking-[0.12em] text-foreground/70">
                Idioma incluído no seu Kit Início Rápido (10 opções)
              </label>
              <select
                id="guide-checkout-language"
                value={selectedLanguage}
                onChange={(event) => setSelectedLanguage(event.target.value as KitLanguageChoiceId)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-orange focus:ring-2 focus:ring-orange/20"
              >
                {KIT_LANGUAGE_CHOICES.map((lang) => (
                  <option key={lang.id} value={lang.id}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <label className="flex items-start gap-2.5 rounded-xl border border-border bg-background/70 p-3 text-xs leading-relaxed text-foreground/75">
            <input
              type="checkbox"
              checked={cpfConsentConfirmed}
              onChange={(event) => setCpfConsentConfirmed(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-orange"
            />
            <span>Concordo que o CPF seja usado apenas para personalizar e proteger meus materiais.</span>
          </label>

          <button
            type="submit"
            disabled={isLoading || offerVerified === 'unavailable'}
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-orange px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-dark disabled:cursor-not-allowed disabled:opacity-55"
          >
            {isLoading ? 'Preparando pagamento seguro...' : priceCopy.submitLabel}
          </button>

          {message && (
            <p className="rounded-xl border border-red-500/35 bg-red-500/10 p-3 text-sm text-red-900 dark:text-red-200" role="alert">
              {message}
            </p>
          )}

          <p className="flex items-center justify-center gap-2 pt-1 text-center text-xs text-foreground/60">
            <ShieldCheck size={15} className="shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>O pagamento é processado pelo Stripe e o acesso é liberado após a confirmação.</span>
          </p>
        </form>
      </section>
    </div>
  );
}
