import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BILINGUAL_COLOR_CLASSES, tokenizeBilingualExample, type ExampleToken } from '@/lib/english-ebook';
import { LANGUAGE_EBOOKS, type LanguageEbookSlug } from '@/lib/guide-offer';
import generatedPreviews from '@/lib/language-ebook-previews.generated.json';
import { absoluteSiteUrl } from '@/lib/site';

export const YOUGLISH_LANGUAGE_SLUGS: Record<
  LanguageEbookSlug,
  'italian' | 'french' | 'german' | 'spanish' | 'chinese' | 'russian' | 'japanese' | 'korean' | 'arabic'
> = {
  italiano: 'italian',
  frances: 'french',
  alemao: 'german',
  espanhol: 'spanish',
  chines: 'chinese',
  russo: 'russian',
  japones: 'japanese',
  coreano: 'korean',
  arabe: 'arabic',
};

type PreviewLesson = {
  number: number;
  module: number;
  moduleTitle: string;
  title: string;
  focus: string;
  examples: { target: string; translit?: string; pt: string }[];
  exercise: string;
};

type PreviewData = {
  slug: string;
  name: string;
  nativeName: string;
  title: string;
  audio: string;
  subtitle: string;
  scriptNote?: {
    heading: string;
    intro: string;
    points: { label: string; example?: string; tip: string }[];
  };
  sampleDialogue?: {
    title: string;
    context: string;
    lines: { speaker: string; target: string; translit?: string; pt: string }[];
  } | null;
  sampleLessons: PreviewLesson[];
  modules: { module: number; title: string; lessons: { number: number; title: string }[] }[];
  totalLessons: number;
  totalExamples: number;
};

const PREVIEWS = generatedPreviews as unknown as Record<LanguageEbookSlug, PreviewData>;

function ColoredTokens({ tokens }: { tokens: ExampleToken[] }) {
  return (
    <>
      {tokens.map((token, index) => (
        token.isWord
          ? <span key={`${token.text}-${index}`} className={BILINGUAL_COLOR_CLASSES[token.colorIndex % BILINGUAL_COLOR_CLASSES.length]}>{token.text}</span>
          : <span key={`${token.text}-${index}`}>{token.text}</span>
      ))}
    </>
  );
}

export function getLanguageEbookPreviewMetadata(slug: LanguageEbookSlug): Metadata {
  const offer = LANGUAGE_EBOOKS[slug];
  const preview = PREVIEWS[slug];
  const cleanTitle = offer.title.replace(/\s*\|\s*E-book Portal NKL$/u, '');
  return {
    title: `Amostra Gratuita: E-book ${cleanTitle}`,
    description: preview?.subtitle || `Experimente gratuitamente as 5 primeiras lições de ${offer.language} e veja o sumário completo das 100 lições.`,
    alternates: { canonical: absoluteSiteUrl(`/guias/${slug}/ebook`) },
  };
}

export function LanguageEbookPreview({ slug }: { slug: string }) {
  if (!(slug in LANGUAGE_EBOOKS)) notFound();
  const language = slug as LanguageEbookSlug;
  const preview = PREVIEWS[language];
  const offer = LANGUAGE_EBOOKS[language];
  const youglishSlug = YOUGLISH_LANGUAGE_SLUGS[language];
  const isRtl = language === 'arabe';

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Link href={`/guias/${language}`} className="text-sm font-bold text-orange hover:underline">
        ← Voltar para a página do guia
      </Link>

      <article className="mt-6 space-y-8 rounded-2xl border border-border bg-income-surface p-6 md:p-10">
        <header>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Amostra gratuita interativa · {offer.language} ({preview.nativeName})
            </p>
            <span className="rounded-full border border-neon/40 bg-neon/10 px-3 py-0.5 text-xs font-bold text-neon">
              5 de {preview.totalLessons} lições liberadas
            </span>
          </div>
          <h1 className="mt-4 font-playfair text-4xl font-bold md:text-5xl">{offer.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/80">
            {preview.subtitle}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-background/60 p-4">
              <strong className="text-lg text-neon">{preview.totalLessons}</strong>
              <span className="ml-2 text-sm">lições únicas</span>
            </div>
            <div className="rounded-lg border border-border bg-background/60 p-4">
              <strong className="text-lg text-neon">{preview.totalExamples}</strong>
              <span className="ml-2 text-sm">frases reais traduzidas</span>
            </div>
            <div className="rounded-lg border border-border bg-background/60 p-4">
              <strong className="text-lg text-neon">{preview.modules.length}</strong>
              <span className="ml-2 text-sm">módulos progressivos</span>
            </div>
          </div>
        </header>

        {preview.scriptNote && (
          <section className="rounded-xl border border-sky-500/30 bg-sky-500/5 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-400">
              Guia de sobrevivência para brasileiros
            </p>
            <h2 className="mt-1.5 font-playfair text-2xl font-bold">{preview.scriptNote.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">{preview.scriptNote.intro}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {preview.scriptNote.points.map((point) => (
                <div key={point.label} className="rounded-lg border border-border bg-background/70 p-3.5 text-sm">
                  <strong className="block">{point.label}</strong>
                  {point.example && (
                    <span dir={isRtl ? 'rtl' : undefined} className="mt-1 inline-block rounded bg-sky-500/15 px-2 py-0.5 font-mono text-xs font-bold text-sky-300">
                      {point.example}
                    </span>
                  )}
                  <p className="mt-1.5 text-xs leading-relaxed opacity-80">{point.tip}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange">
              Amostra completa
            </p>
            <h2 className="mt-1 font-playfair text-3xl font-bold">
              5 primeiras lições liberadas para você testar agora
            </h2>
          </div>

          {preview.sampleLessons.map((lesson) => (
            <div key={lesson.number} className="rounded-xl border border-border bg-background/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-neon">
                  Módulo {lesson.module} · {lesson.moduleTitle}
                </p>
                <span className="rounded-full border border-border px-2.5 py-0.5 text-xs font-bold opacity-75">
                  Lição {String(lesson.number).padStart(3, '0')}
                </span>
              </div>
              <h3 className="mt-2 font-playfair text-2xl font-bold">{lesson.title}</h3>
              <p className="mt-2 rounded-lg border border-neon/25 bg-neon/5 px-3 py-2 text-xs leading-relaxed">
                <strong>Foco desta lição:</strong> {lesson.focus}
              </p>

              <ol className="mt-4 space-y-3">
                {lesson.examples.map((ex, idx) => {
                  const colored = tokenizeBilingualExample(ex.target, ex.pt);
                  return (
                    <li key={`${lesson.number}-${idx}`} className="rounded-lg border border-border/80 bg-income-surface/60 p-3.5">
                      <p dir={isRtl ? 'rtl' : undefined} className="font-mono text-base font-bold leading-relaxed">
                        <ColoredTokens tokens={colored.english} />
                      </p>
                      {ex.translit && (
                        <p className="mt-1 text-xs italic opacity-70">{ex.translit}</p>
                      )}
                      <p className="mt-1 text-sm font-medium leading-relaxed">
                        <ColoredTokens tokens={colored.portuguese} />
                      </p>
                      <a
                        className="mt-2 inline-flex text-xs font-bold text-orange hover:underline"
                        href={`https://pt.youglish.com/pronounce/${encodeURIComponent(ex.target)}/${youglishSlug}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Ouvir pronúncia real
                      </a>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-4 rounded-lg border border-orange/30 bg-orange/5 px-3 py-2 text-xs leading-relaxed">
                <strong>Exercício prático:</strong> {lesson.exercise}
              </p>
            </div>
          ))}
        </section>

        {preview.sampleDialogue && (
          <section className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
              Prévia de diálogo real (1 de 4 no e-book completo)
            </p>
            <h2 className="mt-1 font-playfair text-2xl font-bold">{preview.sampleDialogue.title}</h2>
            <p className="mt-1.5 text-sm opacity-80">{preview.sampleDialogue.context}</p>
            <div className="mt-4 space-y-2.5">
              {preview.sampleDialogue.lines.map((line, i) => (
                <div key={`${line.speaker}-${i}`} className="rounded-lg border border-border bg-background/80 p-3 text-sm">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    {line.speaker}
                  </span>
                  <p dir={isRtl ? 'rtl' : undefined} className="mt-1 font-bold">{line.target}</p>
                  {line.translit && <p className="text-xs italic opacity-70">{line.translit}</p>}
                  <p className="mt-0.5 text-xs opacity-85">{line.pt}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="rounded-xl border border-border bg-background/60 p-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-neon">
            Sumário completo desbloqueado na edição paga
          </p>
          <h2 className="mt-1 font-playfair text-2xl font-bold">
            Todas as {preview.totalLessons} lições em {preview.modules.length} módulos
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {preview.modules.map((mod) => (
              <div key={mod.module} className="rounded-lg border border-border bg-income-surface/60 p-3.5">
                <p className="text-xs font-bold uppercase tracking-wide text-orange">
                  Módulo {mod.module} · {mod.title}
                </p>
                <ul className="mt-2 space-y-1 text-xs opacity-85">
                  {mod.lessons.map((l) => (
                    <li key={l.number}>
                      <span className="font-mono font-bold text-neon">{String(l.number).padStart(3, '0')}</span>{' '}
                      {l.title}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href={`/guias/${language}`}
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-neon px-6 py-3 font-bold text-black hover:opacity-90"
          >
            Liberar as 100 lições completas
          </Link>
          <Link
            href={`/blog/aprender/${language}`}
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-border px-6 py-3 font-bold hover:border-orange hover:text-orange"
          >
            Estudar guia gratuito de {offer.language}
          </Link>
        </div>
      </article>
    </main>
  );
}
