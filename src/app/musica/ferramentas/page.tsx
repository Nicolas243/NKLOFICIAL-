import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ShieldCheck, SlidersHorizontal, Volume2 } from 'lucide-react';
import { MusicianStudioTools } from '@/components/music/musician-studio-tools';
import { absoluteSiteUrl } from '@/lib/site';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Afinador de Violino, Viola e Cello, Metrônomo e Drone Online',
  description:
    'Estúdio gratuito para músicos de cordas: afinador cromático com microfone (415, 440 e 442 Hz), diapasão de referência, metrônomo lookahead de precisão, pedal harmônico e calculadora de troca de cordas e crina.',
  alternates: {
    canonical: absoluteSiteUrl('/musica/ferramentas'),
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: 'Afinador de Violino, Viola e Cello, Metrônomo e Drone Online | Portal NKL',
    description:
      'Afinador cromático, diapasão, metrônomo de precisão, drone harmônico e calculadora de troca de cordas. Tudo roda 100% no navegador, sem anúncios interrompendo seu estudo.',
    url: absoluteSiteUrl('/musica/ferramentas'),
  },
};

export default function MusicaFerramentasPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Navegação estrutural"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-foreground/70 sm:text-sm"
      >
        <Link
          href="/musica/naipe_cordas"
          className="inline-flex items-center gap-1.5 text-neon transition-opacity hover:opacity-80"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          NKL Cordas
        </Link>
        <span aria-hidden="true" className="text-foreground/40">
          /
        </span>
        <span className="text-foreground">Ferramentas de Estudo</span>
      </nav>

      {/* Editorial Header */}
      <header className="mb-8 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-3 py-1 text-xs font-semibold text-neon">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Estúdio de Prática — Web Audio API
        </div>

        <h1 className="mt-4 font-playfair text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
          Afinador, Metrônomo, Drone e Calculadora para Cordas
        </h1>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/80 sm:text-base">
          Quatro ferramentas essenciais para a rotina de violino, viola, violoncelo e contrabaixo em um só lugar. Todo o áudio é sintetizado e analisado localmente no seu navegador — sem downloads, sem envio de gravações e sem anúncios interrompendo a concentração no meio do estudo.
        </p>

        <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-foreground/75">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background/60 px-3 py-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            100% local no navegador
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background/60 px-3 py-1.5">
            <Volume2 className="h-3.5 w-3.5 text-neon" />
            Calibração 415, 440 e 442 Hz
          </span>
        </div>
      </header>

      {/* Interactive Studio */}
      <MusicianStudioTools />
    </main>
  );
}
