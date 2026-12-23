import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MusicStorePartnershipClient } from '@/components/music/music-store-partnership-client';
import { absoluteSiteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Parceria para Lojas de Música',
  description:
    'Coloque sua loja de música na 5ª opção "Comprar em lojas parceiras" do Portal NKL. Escolha entre modelo de afiliado ou mensalidade fixa sem exclusividade.',
  alternates: { canonical: absoluteSiteUrl('/musica/parceria-lojas') },
};

function PartnershipLoadingFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <div className="h-56 animate-pulse rounded-3xl border border-border bg-surface/70" />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="h-64 animate-pulse rounded-2xl border border-border bg-surface/70" />
        <div className="h-64 animate-pulse rounded-2xl border border-border bg-surface/70" />
      </div>
    </div>
  );
}

export default function MusicStorePartnershipPage() {
  return (
    <Suspense fallback={<PartnershipLoadingFallback />}>
      <MusicStorePartnershipClient />
    </Suspense>
  );
}
