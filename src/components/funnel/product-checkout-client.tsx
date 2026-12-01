'use client';

import Link from 'next/link';
import { ArrowLeft, CheckCircle2, UserCheck } from 'lucide-react';
import { GuidePageOffer, type GuideOfferOptionId } from '@/components/sales/guide-page-offer';
import type { PaidProduct } from '@/config/products';
import type { OfferTier } from '@/lib/guide-offer';

type ProductCheckoutClientProps = {
  product: PaidProduct;
  isLoggedIn: boolean;
  userEmail: string | null;
  initialTier?: OfferTier;
};

function mapTierToComboOption(tier?: OfferTier): GuideOfferOptionId {
  if (tier === 'complete') return 'complete';
  if (tier === 'vip') return 'annual';
  return 'subscription';
}

export function ProductCheckoutClient({
  product,
  isLoggedIn,
  userEmail,
  initialTier,
}: ProductCheckoutClientProps) {
  return (
    <div className="min-h-screen text-foreground">
      <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={product.offerRoute}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-foreground/75 transition-colors hover:text-orange"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Voltar para {product.shortName}</span>
          </Link>
          {isLoggedIn && userEmail && (
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <UserCheck size={14} aria-hidden="true" />
              <span>Conta conectada: {userEmail}</span>
            </span>
          )}
        </div>

        <header className="rounded-3xl border border-border bg-income-surface/90 p-6 shadow-sm md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Checkout unificado · {product.title} no Combão Clube NKL
          </p>
          <h1 className="mt-2 font-playfair text-3xl font-bold sm:text-4xl">
            Libere {product.shortName} junto com todo o Combão Clube NKL
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/75">
            Em vez de cobrar cada material separado, reunimos Renda Extra + IA na Prática + os 10 Idiomas + Bússola de Negócios em uma única oferta acessível.
          </p>
          <ul className="mt-5 grid gap-2.5 text-xs sm:grid-cols-3">
            {product.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2 rounded-xl border border-border bg-background/70 p-3">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </header>

        <GuidePageOffer
          id={`checkout-combo-${product.slug}`}
          initialVariant={null}
          purchaseOfferVariant={product.legacyOfferVariant}
          subscriptionOfferVariant={product.legacyOfferVariant}
          forceFallback
          eyebrow={`Combão Clube NKL · acesso imediato a ${product.shortName}`}
          heading="Escolha seu formato de acesso no Combão Clube NKL"
          subheading="Comece por R$ 19/mês com tudo liberado, escolha o Kit Único por R$ 39 ou garanta o Passe Anual por R$ 99/ano (incluindo Bússola IA)."
          defaultOption={mapTierToComboOption(initialTier)}
          prefillEmail={userEmail}
        />
      </div>
    </div>
  );
}
