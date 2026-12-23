'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState, useSyncExternalStore, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ExternalLink,
  FileText,
  Info,
  Layers,
  Lock,
  Printer,
  Scale,
  ShieldCheck,
  Store,
  Users,
} from 'lucide-react';
import {
  MUSIC_STORE_CONTRACT_CLAUSES,
  MUSIC_STORE_CONTRACT_VERSION,
  MUSIC_STORE_PLANS,
  MUSIC_STORE_PORTAL_SIGNATORY,
  formatBrlCents,
  getMusicStorePlan,
  type MusicStoreBillingModel,
  type MusicStorePlanId,
} from '@/lib/music-store-partnership';

type ModelFilter = 'all' | MusicStoreBillingModel;

const STORE_PLATFORMS_PREVIEW = [
  'Amazon',
  'Mercado Livre',
  'Shopee',
  'eBay',
] as const;

export function PrintContractButton({
  label = 'Imprimir / Salvar contrato',
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={
        className ??
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-neon hover:text-neon print:hidden'
      }
    >
      <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

const emptySubscribe = () => () => {};

function getClientTodayLabel(): string {
  return new Intl.DateTimeFormat('pt-BR').format(new Date());
}

function getServerTodayLabel(): string {
  return MUSIC_STORE_PORTAL_SIGNATORY.signedDateLabel;
}

export function MusicStorePartnershipClient() {
  const searchParams = useSearchParams();
  const isCancelled = searchParams.get('checkout') === 'cancelled';
  const planFromQuery = searchParams.get('plan');

  const initialPlanId: MusicStorePlanId = useMemo(() => {
    if (planFromQuery && getMusicStorePlan(planFromQuery)) {
      return planFromQuery as MusicStorePlanId;
    }
    return 'monthly_catalogo';
  }, [planFromQuery]);

  const [modelFilter, setModelFilter] = useState<ModelFilter>('all');
  const [selectedPlanId, setSelectedPlanId] = useState<MusicStorePlanId>(initialPlanId);
  const [storeName, setStoreName] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [responsibleName, setResponsibleName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [catalogCount, setCatalogCount] = useState('25');
  const [commissionRateNote, setCommissionRateNote] = useState('');
  const [signerFullName, setSignerFullName] = useState('');
  const [contractAccepted, setContractAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const todayLabel = useSyncExternalStore(
    emptySubscribe,
    getClientTodayLabel,
    getServerTodayLabel,
  );

  const selectedPlan = useMemo(
    () => getMusicStorePlan(selectedPlanId) ?? MUSIC_STORE_PLANS[0],
    [selectedPlanId],
  );

  const visiblePlans = useMemo(() => {
    if (modelFilter === 'all') return MUSIC_STORE_PLANS;
    return MUSIC_STORE_PLANS.filter((plan) => plan.model === modelFilter);
  }, [modelFilter]);

  function handleSelectPlan(planId: MusicStorePlanId) {
    setSelectedPlanId(planId);
    setErrorMessage(null);
  }

  function handleFilterChange(nextFilter: ModelFilter) {
    setModelFilter(nextFilter);
    if (nextFilter !== 'all' && selectedPlan.model !== nextFilter) {
      const firstInFilter = MUSIC_STORE_PLANS.find((plan) => plan.model === nextFilter);
      if (firstInFilter) {
        setSelectedPlanId(firstInFilter.id);
      }
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (!contractAccepted) {
      setErrorMessage(
        'Aceite os termos do contrato e confirme ciência da não exclusividade para prosseguir.',
      );
      return;
    }

    const parsedCount = Number.parseInt(catalogCount, 10);
    if (!Number.isFinite(parsedCount) || parsedCount < 1) {
      setErrorMessage('Informe uma quantidade estimada válida de itens (mínimo 1).');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/payments/create-music-store-partnership', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: selectedPlan.id,
          storeName: storeName.trim(),
          cnpj: cnpj.trim(),
          responsibleName: responsibleName.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          websiteUrl: websiteUrl.trim(),
          catalogCount: parsedCount,
          commissionRateNote:
            selectedPlan.model === 'affiliate' ? commissionRateNote.trim() : undefined,
          signerFullName: signerFullName.trim(),
          contractAccepted: true,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        checkoutUrl?: string;
        message?: string;
      } | null;

      if (!response.ok || !data?.checkoutUrl) {
        setErrorMessage(
          data?.message ?? 'Não foi possível iniciar o checkout seguro. Confira os dados e tente novamente.',
        );
        return;
      }

      window.location.assign(data.checkoutUrl);
    } catch {
      setErrorMessage(
        'Falha de conexão ao preparar o checkout Stripe. Verifique sua internet e tente novamente.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const displayStoreName = storeName.trim() || '[Nome da Loja Parceira]';
  const displayCnpj = cnpj.trim() || '[CNPJ ou CPF]';
  const displayResponsible = responsibleName.trim() || '[Responsável Legal]';
  const displaySigner = signerFullName.trim() || '[Nome Completo do Signatário]';

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 md:pt-10 print:max-w-none print:p-0">
      {isCancelled ? (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl border border-orange/40 bg-orange/10 px-4 py-3 text-sm text-foreground print:hidden"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
          <div>
            <p className="font-semibold">Checkout cancelado sem cobrança.</p>
            <p className="mt-0.5 text-foreground/75">
              Nenhuma cobrança foi realizada no Stripe. Você pode revisar o plano, o contrato pré-assinado e tentar novamente quando preferir.
            </p>
          </div>
        </div>
      ) : null}

      <header className="rounded-[1.5rem] border border-border bg-income-surface/90 px-5 py-8 md:rounded-[2rem] md:px-10 md:py-12 print:hidden">
        <div className="inline-flex items-center gap-2 rounded-full border border-neon/35 bg-neon/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-neon">
          <Store className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Parceria Comercial · Música</span>
        </div>

        <h1 className="mt-4 max-w-3xl font-playfair text-3xl font-bold leading-tight text-foreground md:text-5xl">
          Sua loja de música na 5ª opção de compra do Portal NKL
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80 md:text-lg">
          Quando músicos escolhem cordas, breus ou acessórios no Guia de Cordas, eles encontram 4 plataformas tradicionais e uma 5ª opção dedicada:{' '}
          <strong className="text-foreground">&ldquo;Comprar em lojas parceiras&rdquo;</strong>.
          Posicione sua operação especializada exatamente no momento da decisão de compra.
        </p>

        <div className="mt-6 rounded-xl border border-border bg-surface/90 p-4 md:p-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-foreground/65">
            Como o botão aparece para o músico no Portal
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {STORE_PLATFORMS_PREVIEW.map((platform) => (
              <span
                key={platform}
                className="inline-flex items-center rounded-lg border border-border bg-background/70 px-3 py-2 text-xs font-medium text-foreground/75"
              >
                {platform}
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-neon px-3.5 py-2 text-xs font-bold text-white shadow-sm dark:text-slate-950">
              <Store className="h-3.5 w-3.5" aria-hidden="true" />
              <span>5. Comprar em lojas parceiras</span>
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#planos"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-neon px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 dark:text-slate-950"
          >
            <span>Escolher plano</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#contrato-preview"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:border-neon hover:text-neon"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Ver contrato pré-assinado</span>
          </a>
          <Link
            href="/guia-de-cordas"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground/80 transition hover:border-neon hover:text-foreground"
          >
            <span>Conhecer o Guia de Cordas</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <section
        aria-labelledby="nao-exclusividade-titulo"
        className="mt-6 rounded-2xl border border-orange/40 bg-orange/10 p-5 md:p-6 print:hidden"
      >
        <div className="flex items-start gap-3">
          <Users className="mt-0.5 h-5 w-5 shrink-0 text-orange" aria-hidden="true" />
          <div>
            <h2
              id="nao-exclusividade-titulo"
              className="text-base font-bold text-foreground md:text-lg"
            >
              Transparência total: modelo não exclusivo e lista compartilhada
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">
              Ao clicar em <strong className="text-foreground">&ldquo;Comprar em lojas parceiras&rdquo;</strong>, o músico visualiza uma lista com as lojas de música aprovadas pelo Portal NKL. A contratação <strong className="text-foreground">não garante exclusividade</strong> por corda, modelo, marca ou categoria: outras lojas especializadas e aprovadas também poderão aparecer nessa mesma lista.
            </p>
          </div>
        </div>
      </section>

      <section id="planos" className="mt-10 print:hidden">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange">
              Modelos de contratação
            </p>
            <h2 className="mt-1 font-playfair text-3xl font-bold text-foreground">
              Escolha entre afiliado ou mensalidade fixa
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar modalidade de parceria"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-border bg-surface p-1"
          >
            {(
              [
                { id: 'all', label: 'Todos (4)' },
                { id: 'affiliate', label: 'Modelo 1: Afiliado' },
                { id: 'subscription', label: 'Modelo 2: Mensalidade' },
              ] as const
            ).map((tab) => {
              const active = modelFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-bold transition md:text-sm ${
                    active
                      ? 'bg-neon text-white shadow-sm dark:text-slate-950'
                      : 'text-foreground/75 hover:bg-background/60 hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface/90 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-neon">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Modelo 1: Afiliado (Links Próprios)</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              Pague apenas a taxa única de integração (<strong className="text-foreground">R$ 97</strong>), sem mensalidade fixa. Sua loja envia links de afiliado/rastreáveis por item e remunera o Portal conforme comissão acordada por venda confirmada.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-surface/90 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-orange">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Modelo 2: Mensalidade (Leads Diretos)</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              Assinatura mensal sem comissão sobre vendas e sem fidelidade obrigatória. O músico clica e vai direto para sua página ou atendimento. Escolha entre <strong className="text-foreground">Vitrine</strong>, <strong className="text-foreground">Catálogo</strong> ou <strong className="text-foreground">Loja Completa</strong>.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {visiblePlans.map((plan) => {
            const isSelected = plan.id === selectedPlan.id;
            return (
              <div
                key={plan.id}
                onClick={() => handleSelectPlan(plan.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleSelectPlan(plan.id);
                  }
                }}
                aria-pressed={isSelected}
                className={`flex h-full cursor-pointer flex-col rounded-2xl border p-5 transition md:p-6 ${
                  isSelected
                    ? 'border-neon bg-income-surface shadow-md ring-2 ring-neon/30'
                    : 'border-border bg-surface/85 hover:border-neon/60'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${
                      plan.featured
                        ? 'bg-orange/15 text-orange'
                        : 'bg-background/80 text-foreground/75'
                    }`}
                  >
                    {plan.badge}
                  </span>
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? 'border-neon bg-neon text-white dark:text-slate-950'
                        : 'border-border bg-background/60 text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                </div>

                <h3 className="mt-3 font-playfair text-xl font-bold text-foreground md:text-2xl">
                  {plan.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-foreground">
                    {formatBrlCents(plan.amountCents)}
                  </span>
                  <span className="text-sm font-medium text-foreground/70">
                    {plan.billingLabel}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                  {plan.description}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                  {plan.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-neon"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <span
                    className={`inline-flex min-h-10 w-full items-center justify-center rounded-lg px-4 py-2 text-sm font-bold transition ${
                      isSelected
                        ? 'bg-neon text-white dark:text-slate-950'
                        : 'border border-border bg-background/70 text-foreground'
                    }`}
                  >
                    {isSelected ? 'Plano selecionado' : 'Selecionar este plano'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="adesao"
        className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start"
      >
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-income-surface/95 p-5 md:p-7 print:hidden"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange">
            Passo 1 · Dados da loja e checkout
          </p>
          <h2 className="mt-1 font-playfair text-2xl font-bold text-foreground md:text-3xl">
            Formalizar parceria
          </h2>

          <div className="mt-4 rounded-xl border border-neon/35 bg-neon/10 p-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-neon">
              Plano selecionado
            </p>
            <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-bold text-foreground">{selectedPlan.name}</p>
              <p className="text-sm font-extrabold text-foreground">
                {formatBrlCents(selectedPlan.amountCents)}{' '}
                <span className="font-medium text-foreground/75">
                  {selectedPlan.billingLabel}
                </span>
              </p>
            </div>
            <p className="mt-1 text-xs text-foreground/75">
              {selectedPlan.mode === 'payment'
                ? 'Cobrança única de integração no Stripe. Comissão acordada por venda confirmada.'
                : 'Assinatura mensal recorrente no Stripe, sem fidelidade obrigatória.'}
            </p>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="store-name"
                className="block text-sm font-semibold text-foreground"
              >
                Nome comercial da loja
              </label>
              <input
                id="store-name"
                name="storeName"
                type="text"
                required
                minLength={2}
                maxLength={160}
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder="Ex.: Casa das Cordas Paulista"
                className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/25"
              />
            </div>

            <div>
              <label
                htmlFor="store-cnpj"
                className="block text-sm font-semibold text-foreground"
              >
                CNPJ ou CPF do titular
              </label>
              <input
                id="store-cnpj"
                name="cnpj"
                type="text"
                required
                minLength={11}
                maxLength={24}
                value={cnpj}
                onChange={(e) => setCnpj(e.target.value)}
                placeholder="00.000.000/0001-00"
                className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/25"
              />
            </div>

            <div>
              <label
                htmlFor="responsible-name"
                className="block text-sm font-semibold text-foreground"
              >
                Nome do responsável
              </label>
              <input
                id="responsible-name"
                name="responsibleName"
                type="text"
                required
                minLength={2}
                maxLength={160}
                value={responsibleName}
                onChange={(e) => setResponsibleName(e.target.value)}
                placeholder="Quem responde pela operação"
                className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/25"
              />
            </div>

            <div>
              <label
                htmlFor="store-email"
                className="block text-sm font-semibold text-foreground"
              >
                E-mail comercial
              </label>
              <input
                id="store-email"
                name="email"
                type="email"
                required
                maxLength={180}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="parcerias@sualoja.com.br"
                className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/25"
              />
            </div>

            <div>
              <label
                htmlFor="store-whatsapp"
                className="block text-sm font-semibold text-foreground"
              >
                WhatsApp comercial (com DDD)
              </label>
              <input
                id="store-whatsapp"
                name="whatsapp"
                type="tel"
                required
                minLength={8}
                maxLength={30}
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="(11) 99999-9999"
                className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/25"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="store-website"
                className="block text-sm font-semibold text-foreground"
              >
                Site oficial ou catálogo (HTTPS)
              </label>
              <input
                id="store-website"
                name="websiteUrl"
                type="text"
                required
                maxLength={500}
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://sualoja.com.br"
                className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/25"
              />
            </div>

            <div>
              <label
                htmlFor="catalog-count"
                className="block text-sm font-semibold text-foreground"
              >
                Itens estimados no catálogo
              </label>
              <input
                id="catalog-count"
                name="catalogCount"
                type="number"
                min={1}
                max={50000}
                required
                value={catalogCount}
                onChange={(e) => setCatalogCount(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/25"
              />
            </div>

            <div>
              <label
                htmlFor="signer-full-name"
                className="block text-sm font-semibold text-foreground"
              >
                Nome completo do signatário
              </label>
              <input
                id="signer-full-name"
                name="signerFullName"
                type="text"
                required
                minLength={3}
                maxLength={160}
                value={signerFullName}
                onChange={(e) => setSignerFullName(e.target.value)}
                placeholder="Para assinatura eletrônica"
                className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/25"
              />
            </div>

            {selectedPlan.model === 'affiliate' ? (
              <div className="sm:col-span-2">
                <label
                  htmlFor="commission-note"
                  className="block text-sm font-semibold text-foreground"
                >
                  Comissão proposta / programa de afiliados (opcional)
                </label>
                <textarea
                  id="commission-note"
                  name="commissionRateNote"
                  rows={2}
                  maxLength={300}
                  value={commissionRateNote}
                  onChange={(e) => setCommissionRateNote(e.target.value)}
                  placeholder="Ex.: 5% por venda confirmada via link UTM/cupom exclusivo."
                  className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/25"
                />
              </div>
            ) : null}
          </div>

          <div className="mt-5 rounded-xl border border-border bg-surface/90 p-4">
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-foreground/85">
              <input
                type="checkbox"
                checked={contractAccepted}
                onChange={(e) => setContractAccepted(e.target.checked)}
                required
                className="mt-1 h-4 w-4 shrink-0 rounded border-border accent-neon"
              />
              <span>
                Li e aceito o{' '}
                <a
                  href="#contrato-preview"
                  className="font-semibold text-neon underline underline-offset-2"
                >
                  Contrato de Parceria de Lojas de Música (versão {MUSIC_STORE_CONTRACT_VERSION})
                </a>
                , pré-assinado por {MUSIC_STORE_PORTAL_SIGNATORY.name}, e estou ciente de que a parceria é <strong className="text-foreground">não exclusiva</strong> (outras lojas aprovadas também podem aparecer na lista compartilhada &ldquo;Comprar em lojas parceiras&rdquo;) e que a publicação depende de revisão editorial.
              </span>
            </label>
          </div>

          {errorMessage ? (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2.5 rounded-lg border border-orange/50 bg-orange/10 px-3.5 py-3 text-sm text-foreground"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-neon px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:text-slate-950"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>
              {isSubmitting
                ? 'Abrindo checkout seguro...'
                : `Assinar contrato e ir para Stripe (${formatBrlCents(selectedPlan.amountCents)})`}
            </span>
          </button>

          <p className="mt-3 text-center text-xs text-foreground/65">
            Pagamento processado em ambiente seguro pela Stripe. Sem fidelidade obrigatória nos planos mensais.
          </p>
        </form>

        <aside
          id="contrato-preview"
          className="rounded-2xl border border-border bg-surface/95 p-5 md:p-7 print:border-none print:bg-white print:p-0 print:text-slate-900 print:shadow-none"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4 print:border-slate-300">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-orange print:text-slate-600">
                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Minuta pré-assinada · v{MUSIC_STORE_CONTRACT_VERSION}</span>
              </p>
              <h2 className="mt-1 font-playfair text-2xl font-bold text-foreground print:text-slate-900">
                Contrato de Parceria — Lojas de Música
              </h2>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 print:hidden">
            <PrintContractButton />
            <Link
              href="/musica/parceria-lojas/contrato"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background/60 px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-neon hover:text-neon"
            >
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Abrir versão completa do contrato</span>
            </Link>
          </div>

          <div className="mt-5 max-h-[34rem] space-y-4 overflow-y-auto pr-2 text-xs leading-relaxed text-foreground/80 md:text-sm print:max-h-none print:overflow-visible print:pr-0 print:text-slate-800">
            {MUSIC_STORE_CONTRACT_CLAUSES.map((clause) => (
              <div key={clause.title}>
                <h3 className="font-bold text-foreground print:text-slate-900">
                  {clause.title}
                </h3>
                <p className="mt-1">{clause.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2 print:border-slate-300">
            <div className="rounded-xl border border-neon/35 bg-neon/5 p-4 print:border-slate-400 print:bg-slate-50">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-neon print:text-slate-700">
                Contratada (pré-assinado)
              </p>
              <p className="mt-2 font-playfair text-xl italic text-foreground print:text-slate-900">
                {MUSIC_STORE_PORTAL_SIGNATORY.name}
              </p>
              <div className="mt-2 border-t border-border pt-2 text-xs text-foreground/75 print:border-slate-300 print:text-slate-700">
                <p className="font-semibold text-foreground print:text-slate-900">
                  {MUSIC_STORE_PORTAL_SIGNATORY.brand}
                </p>
                <p>{MUSIC_STORE_PORTAL_SIGNATORY.role}</p>
                <p>{MUSIC_STORE_PORTAL_SIGNATORY.email}</p>
                <p className="mt-1 font-medium">
                  Assinado eletronicamente em {MUSIC_STORE_PORTAL_SIGNATORY.signedDateLabel}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-background/60 p-4 print:border-slate-400 print:bg-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-foreground/65 print:text-slate-700">
                Contratante (preenchido ao vivo)
              </p>
              <p className="mt-2 font-playfair text-xl italic text-foreground print:text-slate-900">
                {displaySigner}
              </p>
              <div className="mt-2 border-t border-border pt-2 text-xs text-foreground/75 print:border-slate-300 print:text-slate-700">
                <p className="font-semibold text-foreground print:text-slate-900">
                  {displayStoreName}
                </p>
                <p>Doc.: {displayCnpj}</p>
                <p>Resp.: {displayResponsible}</p>
                <p>
                  Plano: {selectedPlan.shortName} ({formatBrlCents(selectedPlan.amountCents)}{' '}
                  {selectedPlan.billingLabel})
                </p>
                <p className="mt-1 font-medium">Data: {todayLabel}</p>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
