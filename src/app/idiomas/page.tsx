import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { AdaptiveCtaLink } from '@/components/sales/adaptive-cta-link';
import { absoluteSiteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Idiomas com IA — 10 Trilhas Práticas',
  description:
    'Escolha seu idioma (Inglês, Espanhol, Italiano, Francês, Alemão, Mandarim, Russo, Japonês, Coreano ou Árabe), pratique gratuitamente com áudio e IA ou libere os 10 idiomas no Combão Clube NKL.',
  alternates: { canonical: absoluteSiteUrl('/idiomas') },
};

type LanguageHubCard = {
  slug:
    | 'ingles'
    | 'italiano'
    | 'frances'
    | 'alemao'
    | 'espanhol'
    | 'chines'
    | 'russo'
    | 'japones'
    | 'coreano'
    | 'arabe';
  name: string;
  nativeName: string;
  badge: string;
  summary: string;
  highlight: string;
  image: string;
  alt: string;
};

const LANGUAGE_CARDS: readonly LanguageHubCard[] = [
  {
    slug: 'ingles',
    name: 'Inglês',
    nativeName: 'English',
    badge: 'Modelo principal · 100 lições',
    summary:
      'Frases reais do cotidiano e trabalho remoto com tradução alinhada palavra por palavra em cores e plano de 90 dias.',
    highlight: 'Abre portas em plataformas globais, entrevistas e projetos remotos.',
    image: '/images/areas/ingles-ebook.jpg',
    alt: 'Capa do guia de Inglês para ganhar possibilidades',
  },
  {
    slug: 'espanhol',
    name: 'Espanhol',
    nativeName: 'Español',
    badge: 'Prática rápida · 100 lições',
    summary:
      'Domine falsos amigos, pronúncia clara e diálogos para viagens, negócios na América Latina e atendimento.',
    highlight: 'Aproveite a proximidade com o português sem cair nos erros clássicos.',
    image: '/images/areas/idioma-espanhol.jpg',
    alt: 'Capa do guia de Espanhol com IA',
  },
  {
    slug: 'italiano',
    name: 'Italiano',
    nativeName: 'Italiano',
    badge: 'Cultura e trabalho · 100 lições',
    summary:
      'Estruturas essenciais, ritmo de conversação e vocabulário para viagens, estudos e rotina na Itália.',
    highlight: 'Trilha leve com prompts de voz e revisões semanais.',
    image: '/images/areas/idioma-italiano.jpg',
    alt: 'Capa do guia de Italiano com IA',
  },
  {
    slug: 'frances',
    name: 'Francês',
    nativeName: 'Français',
    badge: 'Audição e fala · 100 lições',
    summary:
      'Vogais nasais, frases naturais de viagem e trabalho com transcrição e treinamento guiado por IA.',
    highlight: 'Perca o bloqueio da pronúncia com exercícios de 15 minutos por dia.',
    image: '/images/areas/idioma-frances.jpg',
    alt: 'Capa do guia de Francês com IA',
  },
  {
    slug: 'alemao',
    name: 'Alemão',
    nativeName: 'Deutsch',
    badge: 'Carreira e estudo · 100 lições',
    summary:
      'Ordem das frases, substantivos com artigo e conversas profissionais sem travar na gramática pesada.',
    highlight: 'Método em pequenas vitórias diárias para estudo e carreira na Europa.',
    image: '/images/areas/idioma-alemao.jpg',
    alt: 'Capa do guia de Alemão com IA',
  },
  {
    slug: 'chines',
    name: 'Mandarim',
    nativeName: '中文',
    badge: 'Tons + Chinês Já · 100 lições',
    summary:
      'Comece pelos 4 tons, pinyin com áudio (incluindo conversor do Chinês Já) e caracteres em contexto real.',
    highlight: 'Ideal para comércio internacional, importação e destaque profissional.',
    image: '/images/areas/idioma-chines.jpg',
    alt: 'Capa do guia de Mandarim com IA',
  },
  {
    slug: 'russo',
    name: 'Russo',
    nativeName: 'Русский',
    badge: 'Cirílico sem trauma · 100 lições',
    summary:
      'Domine o alfabeto cirílico nos primeiros dias e avance com frases reais para tecnologia, tradução e projetos remotos.',
    highlight: 'Diferencial raro em pesquisa, engenharia e projetos internacionais.',
    image: '/images/areas/idioma-russo.jpg',
    alt: 'Capa do guia de Russo com IA',
  },
  {
    slug: 'japones',
    name: 'Japonês',
    nativeName: '日本語',
    badge: 'Hiragana + Katakana · 100 lições',
    summary:
      'Saia do romaji rápido com partículas em contexto, níveis de polidez e diálogos naturais para cultura e carreira.',
    highlight: 'Rotina leve de 15 minutos por dia com apoio de IA e leitura graduada.',
    image: '/images/areas/idioma-japones.jpg',
    alt: 'Capa do guia de Japonês com IA',
  },
  {
    slug: 'coreano',
    name: 'Coreano',
    nativeName: '한국어',
    badge: 'Hangul na 1ª semana · 100 lições',
    summary:
      'Aprenda o alfabeto lógico hangul em blocos simples e destrave conversas cotidianas, tecnologia e cultura coreana.',
    highlight: 'Leitura fluida em poucos dias com prática guiada por áudio e IA.',
    image: '/images/areas/idioma-coreano.jpg',
    alt: 'Capa do guia de Coreano com IA',
  },
  {
    slug: 'arabe',
    name: 'Árabe',
    nativeName: 'العربية',
    badge: 'Leitura guiada · 100 lições',
    summary:
      'Comece no árabe moderno padrão da direita para a esquerda com transliteração clara e foco em comunicação prática.',
    highlight: 'Abre portas em negócios internacionais, tradução e mercados em expansão.',
    image: '/images/areas/idioma-arabe.jpg',
    alt: 'Capa do guia de Árabe com IA',
  },
];

export default function LanguagesHubPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 md:pt-12">
      <header className="rounded-[2rem] border border-orange/30 bg-income-surface/90 px-6 py-9 shadow-sm md:px-12 md:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange">
          Idiomas com IA · Portal NKL
        </p>
        <h1 className="mt-3 max-w-4xl font-playfair text-4xl font-bold leading-tight md:text-6xl">
          Escolha o idioma e comece ainda hoje — no guia gratuito ou no pacote completo.
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-foreground/75 md:text-lg">
          São <strong className="text-foreground">10 idiomas completos</strong> reunindo trilha gratuita de 90 dias, exemplos traduzidos em cores por contexto,
          guia de inteligência artificial adaptado por idade (crianças, jovens, adultos e 55+) e acesso unificado no{' '}
          <strong className="text-foreground">Combão Clube NKL (R$ 19/mês com todos os 10 idiomas, R$ 39 único com 1 idioma ou R$ 99/ano)</strong>.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <AdaptiveCtaLink
            experiment="languages-hub-cta"
            href="/guias/renda-extra#guide-offer"
            variants={[
              { id: '0', label: 'Liberar os 10 Idiomas no Clube NKL (R$ 19/mês)' },
              { id: '1', label: 'Quero o Combão 10 Idiomas + IA + Renda Extra' },
              { id: '2', label: 'Começar hoje (Kit R$ 39 ou Clube R$ 19/mês)' },
            ]}
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-orange px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-dark"
          />
          <Link
            href="/sugerir?area=idiomas&origem=%2Fidiomas"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border px-5 py-3 text-sm font-bold transition hover:border-orange hover:text-orange"
          >
            Sugerir site ou ferramenta de idiomas
          </Link>
        </div>
      </header>

      <section aria-label="Grade de idiomas disponíveis" className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {LANGUAGE_CARDS.map((card, index) => (
          <Link
            key={card.slug}
            href={`/blog/aprender/${card.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/90 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-orange/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-background">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                preload={index < 3}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange">
                  {card.nativeName}
                </span>
                <span className="rounded-full border border-orange/30 bg-orange/10 px-2.5 py-0.5 text-[11px] font-bold text-orange">
                  {card.badge}
                </span>
              </div>

              <h2 className="mt-2 font-playfair text-3xl font-bold text-foreground">{card.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75">{card.summary}</p>
              <p className="mt-3 rounded-xl border border-border bg-background/60 px-3 py-2 text-xs font-medium text-foreground/75">
                {card.highlight}
              </p>

              <div className="mt-auto pt-5">
                <span className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-orange px-4 py-2 text-center text-sm font-bold text-white transition group-hover:bg-orange-dark">
                  Acessar guia gratuito de {card.name}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
