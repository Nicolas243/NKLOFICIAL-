import type { Metadata } from 'next';
import { GuidePackagePreview } from '@/components/sales/guide-package-preview';
import { GuidePageOffer } from '@/components/sales/guide-page-offer';
import { OfferExitPopup } from '@/components/sales/offer-exit-popup';
import { INCOME_PORTAL_ROUTES } from '@/lib/income-portal';
import { absoluteSiteUrl } from '@/lib/site';
import { parseGuidePageCtaVariant } from '@/lib/offer-experiment';
import { parseGuideResumeIntent } from '@/lib/auth/return-intent';
import { getPublishedPartnerProgramCount } from '@/lib/partner-program-count';

export const metadata: Metadata = {
  title: 'Clube NKL Renda Extra — Guia Financeiro + IA + Idiomas',
  description: 'Uma única oferta prática para gerar renda extra com método: plataformas validadas, Guia Prático de IA e idiomas por R$ 19/mês, R$ 39 único ou R$ 99/ano.',
  alternates: {
    canonical: absoluteSiteUrl(INCOME_PORTAL_ROUTES.guide),
  },
};

type IncomeGuidePageProps = {
  searchParams?: Promise<{ ad_variant?: string; cta_variant?: string; resume?: string }>;
};

export default async function IncomeGuidePage({ searchParams }: IncomeGuidePageProps) {
  const [params, totalPrograms] = await Promise.all([
    searchParams ? searchParams : Promise.resolve({} as { ad_variant?: string; cta_variant?: string; resume?: string }),
    getPublishedPartnerProgramCount(),
  ]);
  const ctaVariant = parseGuidePageCtaVariant(params.cta_variant);
  const forceFallback = typeof params.cta_variant === 'string' && ctaVariant === null;
  const resumeIntent = parseGuideResumeIntent(params.resume ?? null);
  const adVariant = typeof params.ad_variant === 'string' && /^[0-9]+$/u.test(params.ad_variant)
    ? `native-card:${params.ad_variant}`
    : 'sales-page';
  const purchaseOfferVariant = ctaVariant ? `guide-page-cta:${ctaVariant}` : adVariant;
  const subscriptionOfferVariant = ctaVariant ? `guide-page-cta:${ctaVariant}` : 'sales-page:subscription';

  return (
    <div className="min-h-screen bg-income-background">
      <div className="mx-auto max-w-6xl space-y-10 px-4 pb-16 pt-6 md:pt-14">
        <section className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange">Sistema NKL · 1 oferta completa</p>
            <h1 className="mt-4 max-w-xl font-playfair text-5xl font-bold leading-[0.98] md:text-6xl">
              Renda extra com método: plataforma certa, IA certa e idioma sem travar.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/75">
              Em vez de comprar cursos soltos e se perder em promessas vazias, você segue um único mecanismo prático: escolhe 1 trilha validada no catálogo, usa o Guia de IA para produzir mais rápido e destrava o idioma exigido com 15 minutos por dia — a partir de R$ 19/mês.
            </p>
            <ul className="mt-5 space-y-3 text-sm font-medium">
              {[
                'Mecanismo em 3 passos: Trilha validada + Prompts de IA + Idioma aplicado',
                'Guia Financeiro Renda Extra 2027 + Planilhas Raio-X (PC e mobile)',
                'Guia Prático de IA com prompts prontos para tarefas e entregas reais',
                'Idiomas com método leve de 15 min/dia (1 idioma no Kit ou todos no Clube)',
                'Acesso imediato após confirmação no Stripe · cancele quando quiser no plano mensal',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-orange/30 bg-income-surface p-5 shadow-sm">
            <GuidePackagePreview />
          </div>
        </section>

        <section
          aria-labelledby="mechanism-proof-title"
          className="rounded-3xl border border-border bg-income-surface/90 p-6 shadow-sm md:p-8"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Como funciona na prática · Promete e prova
          </p>
          <h2 id="mechanism-proof-title" className="mt-2 font-playfair text-2xl font-bold sm:text-3xl">
            O que você recebe de concreto já nos primeiros 10 minutos
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              {
                step: '1. Trilha sem achismo',
                promise: 'Saber exatamente onde aplicar sem cair em golpe.',
                proof: `Checklist de aprovação + critérios de pagamento, idioma e perfil das ${totalPrograms} plataformas catalogadas no Portal NKL.`,
              },
              {
                step: '2. IA como alavanca',
                promise: 'Entregar tarefas e candidaturas com qualidade profissional.',
                proof: 'Guia Prático de IA com prompts copiáveis para perfil, testes de qualificação, revisão e rotina diária de 30 minutos.',
              },
              {
                step: '3. Idioma para receber em dólar',
                promise: 'Destravar o vocabulário real das plataformas internacionais.',
                proof: 'E-books práticos com lições curtas e planner de 90 dias (1 idioma no Kit de R$ 39 ou acervo completo no Clube de R$ 19/mês).',
              },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl border border-border bg-background/70 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange">{item.step}</p>
                <p className="mt-2 text-sm font-bold text-foreground">{item.promise}</p>
                <p className="mt-2 text-xs leading-relaxed text-foreground/75">{item.proof}</p>
              </div>
            ))}
          </div>
        </section>

        <GuidePageOffer
          id="guide-offer"
          initialVariant={ctaVariant}
          purchaseOfferVariant={purchaseOfferVariant}
          subscriptionOfferVariant={subscriptionOfferVariant}
          resumeIntent={resumeIntent}
          forceFallback={forceFallback}
          programCount={totalPrograms}
        />
      </div>
      <OfferExitPopup />
    </div>
  );
}
