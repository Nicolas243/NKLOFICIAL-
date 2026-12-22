import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { AcousticDiagnosticWizard } from '@/components/music/acoustic-diagnostic-wizard';
import { getAllStringsCatalog } from '@/lib/seo/string-catalog-all';
import { absoluteSiteUrl } from '@/lib/site';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Diagnóstico Acústico de Cordas, Breu e Cavalete | Portal NKL',
  description:
    'Responda 5 perguntas rápidas de luteria e receba sua receita acústica personalizada: Top 3 cordas, breu ideal, cavalete e equipamento com links em 4 lojas.',
  alternates: { canonical: absoluteSiteUrl('/musica/diagnostico') },
  openGraph: {
    type: 'website',
    title: 'Diagnóstico Acústico de Cordas, Breu e Cavalete | Portal NKL',
    description:
      'Descubra as cordas, breu, cavalete e equipamento ideais para o som, orçamento e clima do seu instrumento.',
    url: absoluteSiteUrl('/musica/diagnostico'),
  },
};

export default async function MusicaDiagnosticoPage() {
  const allStrings = await getAllStringsCatalog().catch(() => []);

  const violinStrings = allStrings.map((row) => ({
    id: row.id,
    name: row.name,
    realPrice: row.realPrice,
    priceMin: row.priceMin,
    priceMax: row.priceMax,
    coreMaterial: row.coreMaterial,
    soundColor: row.soundColor,
    projection: row.projection,
    qualityLevel: row.qualityLevel,
    responseSpeed: row.responseSpeed,
    durability: row.durability,
    climateSensitivity: row.climateSensitivity,
    affiliateLinks:
      row.affiliateLinks &&
      typeof row.affiliateLinks === 'object' &&
      !Array.isArray(row.affiliateLinks)
        ? (row.affiliateLinks as Record<string, string>)
        : null,
  }));

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl px-4 py-8 flex flex-col gap-8">
      <nav aria-label="Breadcrumb" className="flex items-center">
        <Link
          href="/musica/naipe_cordas"
          className="inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold text-foreground/75 hover:text-neon transition-colors"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar ao Naipe de Cordas</span>
        </Link>
      </nav>

      <header className="text-center max-w-3xl mx-auto space-y-3">
        <p className="inline-flex items-center rounded-full border border-neon/40 bg-surface px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-neon">
          Consultor de Luteria NKL
        </p>
        <h1 className="font-playfair text-3xl md:text-5xl font-bold leading-tight text-foreground">
          Diagnóstico Acústico do seu Instrumento
        </h1>
        <p className="text-sm md:text-base opacity-80 leading-relaxed">
          Em 5 perguntas rápidas, cruzamos a voz atual do seu instrumento, seu orçamento em reais, o
          clima brasileiro e o seu contexto de uso para montar uma receita completa com cordas, breu,
          cavalete e acessório.
        </p>
      </header>

      <AcousticDiagnosticWizard violinStrings={violinStrings} />
    </div>
  );
}
