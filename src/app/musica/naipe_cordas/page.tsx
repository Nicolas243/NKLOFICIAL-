import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { desc, eq } from 'drizzle-orm';
import { db } from '@/db';
import {
  businessDirectory,
  newsFeed,
  stringsCatalog,
  userProfiles,
} from '@/db/schema';
import {
  Activity,
  ArrowRight,
  Compass,
  Download,
  Layers,
  Music,
  SlidersHorizontal,
} from 'lucide-react';
import { AdBanner } from '@/components/ads/ad-banner';
import { HomeMenuFallback } from '@/components/home-menu-fallback';
import { PwaInstallButton } from '@/components/pwa';
import { RadialMenu } from '@/components/radial-menu';
import { absoluteSiteUrl } from '@/lib/site';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'NKL Cordas — Naipe de Cordas e Luthieria',
  description:
    'Compare cordas, encontre profissionais de luthieria, professores e conteúdos técnicos para instrumentos de cordas.',
  alternates: {
    canonical: absoluteSiteUrl('/musica/naipe_cordas'),
  },
  openGraph: {
    type: 'website',
    title: 'NKL Cordas — Naipe de Cordas e Luthieria | Portal NKL',
    description:
      'Compare cordas, encontre profissionais de luthieria, professores e conteúdos técnicos para instrumentos de cordas.',
    url: absoluteSiteUrl('/musica/naipe_cordas'),
  },
};

type TopStringRow = Pick<
  typeof stringsCatalog.$inferSelect,
  'id' | 'name' | 'communityScore' | 'qualityLevel'
>;

type FeaturedLuthierRow = {
  id: string;
  name: string | null;
  city: string | null;
  state: string | null;
  planType: string;
  whatsapp: string | null;
};

type NewsRow = Pick<
  typeof newsFeed.$inferSelect,
  'id' | 'title' | 'content' | 'imageUrl' | 'createdAt'
>;

async function loadMusicHomeData(): Promise<{
  topStrings: TopStringRow[];
  featuredLuthiers: FeaturedLuthierRow[];
  latestNews: NewsRow[];
}> {
  try {
    const [topStrings, featuredLuthiers, latestNews] = await Promise.all([
      (
        db
          .select({
            id: stringsCatalog.id,
            name: stringsCatalog.name,
            communityScore: stringsCatalog.communityScore,
            qualityLevel: stringsCatalog.qualityLevel,
          })
          .from(stringsCatalog)
          .orderBy(desc(stringsCatalog.communityScore))
          .limit(4) as Promise<TopStringRow[]>
      ).catch(() => [] as TopStringRow[]),

      (
        db
          .select({
            id: userProfiles.id,
            name: userProfiles.fullName,
            city: businessDirectory.city,
            state: businessDirectory.state,
            planType: businessDirectory.planType,
            whatsapp: businessDirectory.whatsapp,
          })
          .from(userProfiles)
          .innerJoin(businessDirectory, eq(userProfiles.id, businessDirectory.userId))
          .where(eq(businessDirectory.planType, 'premium'))
          .limit(4) as Promise<FeaturedLuthierRow[]>
      ).catch(() => [] as FeaturedLuthierRow[]),

      (
        db
          .select({
            id: newsFeed.id,
            title: newsFeed.title,
            content: newsFeed.content,
            imageUrl: newsFeed.imageUrl,
            createdAt: newsFeed.createdAt,
          })
          .from(newsFeed)
          .orderBy(desc(newsFeed.createdAt))
          .limit(4) as Promise<NewsRow[]>
      ).catch(() => [] as NewsRow[]),
    ]);

    return { topStrings, featuredLuthiers, latestNews };
  } catch {
    return { topStrings: [], featuredLuthiers: [], latestNews: [] };
  }
}

export default async function NaipeCordasPage() {
  const { topStrings, featuredLuthiers, latestNews } = await loadMusicHomeData();

  return (
    <div className="max-w-7xl w-full mx-auto px-4 flex flex-col gap-20">
      <HomeMenuFallback />

      {/* Radial Menu — navegacao visual do Naipe de Cordas */}
      <section className="relative flex items-center justify-center pt-2">
        <div className="absolute right-2 top-2 z-20">
          <PwaInstallButton kind="music" />
        </div>
        <RadialMenu />
      </section>

      {/* Destaque: Mapas de Timbre Interativos */}
      <section aria-labelledby="sound-charts-showcase-heading">
        <div className="rounded-2xl border border-border bg-surface p-6 md:p-8 lg:p-10 transition-colors hover:border-neon/60">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-neon/40 bg-background px-3 py-1 text-xs font-bold uppercase tracking-wider text-neon">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Novo Estúdio Interativo
              </div>
              <h2
                id="sound-charts-showcase-heading"
                className="font-playfair text-2xl md:text-3xl font-bold leading-tight text-foreground"
              >
                Mapas de Timbre Interativos (Sound Charts)
              </h2>
              <p className="text-sm md:text-base opacity-80 leading-relaxed">
                Compare visualmente brilho, projeção, preço em reais e estabilidade ao clima do
                Brasil em um mapa 2D filtrável com acesso direto às 4 principais lojas.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { label: 'Cordas: Violino', icon: Compass },
                  { label: 'Viola, Cello e Contrabaixo', icon: Compass },
                  { label: 'Violino Elétrico', icon: Compass },
                  { label: 'Breus (Resinas)', icon: Layers },
                  { label: 'Cavaletes', icon: Layers },
                  { label: 'Equipamentos', icon: SlidersHorizontal },
                ].map((chip) => {
                  const Icon = chip.icon;
                  return (
                    <span
                      key={chip.label}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground/90"
                    >
                      <Icon className="h-3.5 w-3.5 text-neon" aria-hidden="true" />
                      {chip.label}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
              <Link
                href="/guia-de-cordas"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-neon px-6 py-3.5 text-sm md:text-base font-bold text-white dark:text-slate-950 transition-all hover:opacity-90 focus-visible:outline-none"
              >
                Abrir Mapas Interativos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="/guias/guia-violino-cordas-breus-cavaletes-nkl.pdf"
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-xs md:text-sm font-bold text-foreground transition-colors hover:border-neon hover:text-neon focus-visible:outline-none"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Baixar Guia do Violino PDF v2
              </a>
              <span className="text-xs opacity-65 text-center lg:text-right">
                Sem Canva. Filtros por preço, núcleo e clima.
              </span>
            </div>
          </div>

          <div className="mt-7 pt-7 border-t border-border/70 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/guia-de-cordas"
              className="group rounded-xl border border-border bg-background p-5 flex flex-col gap-2.5 transition-all hover:border-neon"
            >
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neon/40 bg-surface text-neon">
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="font-playfair text-lg font-bold leading-snug text-foreground group-hover:text-neon transition-colors">
                Sound Chart Interativo: Cordas, Breus, Cavaletes e Equipamentos
              </h3>
              <p className="text-xs md:text-sm opacity-75 leading-relaxed">
                Explore violino, viola, violoncelo, contrabaixo e violino elétrico com faixas em reais e 4 lojas.
              </p>
              <span className="mt-auto pt-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neon">
                Abrir gráficos
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/musica/diagnostico"
              className="group rounded-xl border border-border bg-background p-5 flex flex-col gap-2.5 transition-all hover:border-neon"
            >
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neon/40 bg-surface text-neon">
                <Activity className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="font-playfair text-lg font-bold leading-snug text-foreground group-hover:text-neon transition-colors">
                Diagnóstico Acústico em 5 Passos
              </h3>
              <p className="text-xs md:text-sm opacity-75 leading-relaxed">
                Responda cinco perguntas rápidas sobre seu instrumento e receba combinações de corda, breu e ajuste.
              </p>
              <span className="mt-auto pt-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neon">
                Iniciar teste
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/musica/ferramentas"
              className="group rounded-xl border border-border bg-background p-5 flex flex-col gap-2.5 transition-all hover:border-neon"
            >
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neon/40 bg-surface text-neon">
                <Music className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="font-playfair text-lg font-bold leading-snug text-foreground group-hover:text-neon transition-colors">
                Estúdio do Músico: Afinador, Metrônomo e Drone
              </h3>
              <p className="text-xs md:text-sm opacity-75 leading-relaxed">
                Ferramentas gratuitas direto no navegador para afinar, praticar ritmo e treinar entonação diária.
              </p>
              <span className="mt-auto pt-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neon">
                Abrir estúdio
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* HERO — abaixo da pizza */}
      <section className="flex flex-col lg:flex-row items-center gap-10">
        <div className="flex-1 space-y-6">
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            O Cuidado Oculto por tras da Voz do Instrumento
          </h1>
          <p className="text-base md:text-lg opacity-80 max-w-xl leading-relaxed">
            Cada nota carrega a alma de quem constroi. Descubra as cordas certas,
            encontre o luthier ideal e eleve sua performance ao proximo patamar.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/catalogo"
              className="inline-flex px-8 py-4 bg-neon text-black rounded-md font-bold text-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-neon/30"
            >
              Explorar Catalogo
            </Link>
            <Link
              href="/luthiers"
              className="px-8 py-4 border-2 border-neon text-neon rounded-md font-bold text-lg transition-all hover:bg-neon hover:text-black"
            >
              Encontrar Luthier
            </Link>
          </div>
        </div>
        <div className="flex-1 relative w-full max-w-lg aspect-[4/3] rounded-xl overflow-hidden bg-surface border border-border">
          <Image
            src="/NKL/Violino_foto_princial.webp"
            alt="Violino em destaque"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            className="object-cover"
          />
        </div>
      </section>

      <AdBanner placement="home" />

      {/* ICEBERG 1: As Melhores Cordas */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-playfair text-2xl md:text-3xl font-bold">As Melhores Cordas</h2>
            <p className="text-sm opacity-60 mt-1">Mais bem avaliadas pela comunidade.</p>
          </div>
          <Link href="/catalogo" className="text-neon font-medium text-sm hover:underline">
            Ver catalogo completo →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {topStrings.map((item) => (
            <Link
              key={item.id}
              href={`/catalogo/${item.id}`}
              className="group p-6 bg-surface border border-border rounded-xl hover:border-neon transition-all duration-200 flex flex-col gap-3"
            >
              <h3 className="font-playfair font-bold text-lg group-hover:text-neon transition-colors">
                {item.name}
              </h3>
              <div className="text-3xl font-bold text-neon">
                {item.communityScore ? Number(item.communityScore).toFixed(1) : '-'}
              </div>
              <p className="text-xs opacity-50 mt-auto">Nota da comunidade</p>
            </Link>
          ))}
          {topStrings.length === 0 && (
            <p className="col-span-full text-center opacity-60 py-12 border border-dashed border-border rounded-lg">
              Nenhuma corda catalogada ainda.
            </p>
          )}
        </div>
      </section>

      {/* ICEBERG 2: Profissionais de Confianca */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-playfair text-2xl md:text-3xl font-bold">Profissionais de Confianca</h2>
            <p className="text-sm opacity-60 mt-1">Luthiers Premium verificados pela plataforma.</p>
          </div>
          <Link href="/luthiers" className="text-neon font-medium text-sm hover:underline">
            Ver diretorio completo →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {featuredLuthiers.map((luthier) => (
            <Link
              key={luthier.id}
              href={`/luthiers/${luthier.id}`}
              className="group p-6 bg-surface border border-border rounded-xl hover:border-neon transition-all duration-200 flex flex-col gap-3"
            >
              <h3 className="font-playfair font-bold text-lg group-hover:text-neon transition-colors">
                {luthier.name ?? 'Profissional'}
              </h3>
              <p className="text-sm opacity-70">
                {luthier.city && luthier.state
                  ? `${luthier.city} - ${luthier.state}`
                  : luthier.city ?? luthier.state ?? 'Localizacao nao informada'}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neon">
                <span className="w-2 h-2 rounded-full bg-neon" />
                Premium
              </span>
            </Link>
          ))}
          {featuredLuthiers.length === 0 && (
            <p className="col-span-full text-center opacity-60 py-12 border border-dashed border-border rounded-lg">
              Nenhum luthier Premium ainda. Seja o primeiro!
            </p>
          )}
        </div>
      </section>

      {/* ICEBERG 3: Ultimas do Portal */}
      <section className="pb-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-playfair text-2xl md:text-3xl font-bold">Ultimas do Portal</h2>
            <p className="text-sm opacity-60 mt-1">Noticias e novidades do universo da lutheria.</p>
          </div>
          <Link href="/noticias" className="text-neon font-medium text-sm hover:underline">
            Ver todas as noticias →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {latestNews.map((item) => (
            <article
              key={item.id}
              className="p-6 bg-surface border border-border rounded-xl hover:border-neon transition-all duration-200 flex flex-col gap-3"
            >
              <div className="text-xs opacity-50 uppercase tracking-wider">
                {new Date(item.createdAt).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })}
              </div>
              <h3 className="font-playfair font-bold leading-snug">{item.title}</h3>
              <p className="text-sm opacity-75 line-clamp-2">{item.content}</p>
              <span className="mt-auto text-xs text-neon font-medium">Ler mais →</span>
            </article>
          ))}
          {latestNews.length === 0 && (
            <p className="col-span-full text-center opacity-60 py-12 border border-dashed border-border rounded-lg">
              Nenhuma noticia publicada ainda.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
