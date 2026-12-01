'use client';

import Link from 'next/link';
import { GuidePageOffer } from '@/components/sales/guide-page-offer';
import { KIT_LANGUAGE_CHOICES, type KitLanguageChoiceId } from '@/lib/guide-offer';

type LanguageDecoyOfferProps = {
  language: string;
  slug: string;
  offerVariant: string;
  previewHref: string;
  previewLabel: string;
};

function resolveDefaultLanguage(slug: string): KitLanguageChoiceId {
  const match = KIT_LANGUAGE_CHOICES.find((item) => item.id === slug);
  return match?.id ?? 'ingles';
}

export function LanguageDecoyOffer({
  language,
  slug,
  offerVariant,
  previewHref,
  previewLabel,
}: LanguageDecoyOfferProps) {
  const defaultLanguage = resolveDefaultLanguage(slug);

  return (
    <section className="mt-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange/30 bg-income-surface p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange">
            Incluído no Combão Clube NKL
          </p>
          <p className="mt-1 text-sm text-foreground/80">
            Leve {language} + Guia de Renda Extra + Guia Prático de IA em uma única oferta — ou libere todos os 10 idiomas no Clube.
          </p>
        </div>
        <Link
          href={previewHref}
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border px-4 py-2.5 text-xs font-bold transition hover:border-orange hover:text-orange"
        >
          {previewLabel}
        </Link>
      </div>

      <GuidePageOffer
        id={`language-combo-${slug}`}
        initialVariant={null}
        purchaseOfferVariant={offerVariant}
        subscriptionOfferVariant={offerVariant}
        forceFallback
        eyebrow={`Combão Portal NKL · ${language} + IA + Renda Extra`}
        heading={`Desbloqueie ${language} (ou todos os 10 idiomas) no Combão Clube NKL`}
        subheading={`No Kit Único (R$ 39) você já leva ${language} + Guia Financeiro + Guia de IA. No Clube (R$ 19/mês) ou Passe Anual (R$ 99/ano) todos os 10 idiomas ficam liberados.`}
        defaultLanguage={defaultLanguage}
      />
    </section>
  );
}
