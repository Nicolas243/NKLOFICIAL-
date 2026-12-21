import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, Lightbulb, AlertTriangle } from 'lucide-react';
import { getAiLearningAccess } from '@/actions/ai-learning';
import { AI_NOTEBOOKLM_BONUS_BANNER, getAiCourseModules } from '@/lib/ai-course';
import { AiLessonCompletion } from '@/components/ai/ai-lesson-completion';
import { AiLessonInteractive } from '@/components/ai/ai-lesson-interactive';
import { hasProductEntitlement } from '@/lib/entitlements';

export const metadata = { title: 'Lição | IA na Prática NKL' };

export default async function AiModulePage({ params }: { params: Promise<{ moduleSlug: string }> }) {
  const { moduleSlug } = await params;
  const access = await getAiLearningAccess();
  const hasEntitlement = await hasProductEntitlement(access.userId, 'curso-ia-pratica');
  if (!access.hasAccess && !hasEntitlement) redirect('/ia/oferta');

  const allModules = getAiCourseModules();
  const moduleIndex = allModules.findIndex((item) => item.slug === moduleSlug);
  if (moduleIndex === -1) notFound();

  const courseModule = allModules[moduleIndex]!;
  const previousModule = moduleIndex > 0 ? allModules[moduleIndex - 1] : null;
  const nextModule = moduleIndex < allModules.length - 1 ? allModules[moduleIndex + 1] : null;
  const completedCount = courseModule.lessons.filter((lesson) => access.completedLessonIds.includes(lesson.id)).length;
  const moduleMinutes = courseModule.lessons.reduce((sum, lesson) => sum + (lesson.durationMinutes ?? 12), 0);
  const modulePct = courseModule.lessons.length === 0 ? 0 : Math.round((completedCount / courseModule.lessons.length) * 100);

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/ia/curso" className="inline-flex items-center gap-1.5 text-sm font-semibold text-neon hover:underline">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Voltar ao curso</span>
        </Link>
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <Link href="/ia/prompts" className="rounded-full border border-border px-3 py-1 hover:border-neon hover:text-neon">
            Prompts
          </Link>
          <Link href="/ia/ferramentas" className="rounded-full border border-border px-3 py-1 hover:border-neon hover:text-neon">
            Playbook
          </Link>
        </div>
      </div>

      <header className="mt-6 rounded-2xl border border-border bg-surface/75 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-neon">
            Módulo {moduleIndex + 1} de {allModules.length}
          </p>
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold opacity-80">
            <Clock size={12} aria-hidden="true" />
            <span>{courseModule.lessons.length} aulas · ~{moduleMinutes} min</span>
          </span>
        </div>
        <h1 className="mt-2 font-playfair text-3xl font-bold sm:text-5xl">{courseModule.title}</h1>
        <p className="mt-3 text-sm leading-relaxed opacity-80 sm:text-base">{courseModule.summary}</p>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span>Progresso deste módulo</span>
            <span className="text-neon">{completedCount}/{courseModule.lessons.length} concluídas ({modulePct}%)</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-background">
            <div className="h-full rounded-full bg-neon transition-all" style={{ width: `${modulePct}%` }} />
          </div>
        </div>

        <nav className="mt-5 flex flex-wrap gap-2 border-t border-border/70 pt-4" aria-label="Aulas deste módulo">
          {courseModule.lessons.map((lesson, idx) => (
            <a
              key={lesson.id}
              href={`#${lesson.id}`}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                access.completedLessonIds.includes(lesson.id)
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                  : 'border-border bg-background/60 hover:border-neon hover:text-neon'
              }`}
            >
              {idx + 1}. {lesson.title}
            </a>
          ))}
        </nav>
      </header>

      {courseModule.videoEmbedUrl ? (
        <div className="mt-5 overflow-hidden rounded-xl border border-border bg-surface/70">
          <div className="aspect-video w-full">
            <iframe
              src={courseModule.videoEmbedUrl}
              title={`Resumo em vídeo: ${courseModule.title}`}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <p className="border-t border-border px-4 py-2.5 text-xs opacity-75">
            {courseModule.notebookLmFormat}
          </p>
        </div>
      ) : courseModule.audioUrl ? (
        <div className="mt-5 rounded-xl border border-border bg-surface/70 p-4 text-sm">
          <p className="font-semibold text-neon">Resumo em áudio — {courseModule.title}</p>
          <audio controls preload="metadata" src={courseModule.audioUrl} className="mt-3 w-full">
            Seu navegador não suporta reprodução de áudio.
          </audio>
          <p className="mt-2 text-xs opacity-75">{courseModule.notebookLmFormat}</p>
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-orange/35 bg-orange/10 p-4 text-sm">
          <p className="font-bold text-orange">{AI_NOTEBOOKLM_BONUS_BANNER}</p>
          <p className="mt-1 opacity-80">{courseModule.notebookLmFormat}</p>
        </div>
      )}

      <div className="mt-8 space-y-10">
        {courseModule.lessons.map((lesson, idx) => (
          <article
            key={lesson.id}
            id={lesson.id}
            className="scroll-mt-24 rounded-2xl border border-border bg-surface/75 p-5 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-neon">
                Aula {idx + 1} de {courseModule.lessons.length}
              </span>
              {lesson.durationMinutes && (
                <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background/60 px-2.5 py-0.5 text-xs font-semibold opacity-75">
                  <Clock size={12} aria-hidden="true" />
                  <span>~{lesson.durationMinutes} min</span>
                </span>
              )}
            </div>
            <h2 className="mt-2 font-playfair text-2xl font-bold sm:text-3xl">{lesson.title}</h2>
            <p className="mt-2 text-sm font-semibold text-neon">{lesson.objective}</p>

            {lesson.keyTakeaways && lesson.keyTakeaways.length > 0 && (
              <div className="mt-5 rounded-xl border border-neon/25 bg-neon/5 p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-neon">
                  <Lightbulb size={14} aria-hidden="true" />
                  <span>Ideias-chave para levar daqui</span>
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed opacity-90">
                  {lesson.keyTakeaways.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5 space-y-3.5 text-[15px] leading-relaxed opacity-90">
              {lesson.explanation.split('\n\n').map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            {lesson.stepByStep && lesson.stepByStep.length > 0 && (
              <div className="mt-6 rounded-xl border border-border bg-background/50 p-4 sm:p-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-neon">Passo a passo prático</h3>
                <ol className="mt-3 space-y-3">
                  {lesson.stepByStep.map((step, stepIndex) => (
                    <li key={step.title} className="flex items-start gap-3 text-sm leading-relaxed">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neon/15 text-xs font-bold text-neon">
                        {stepIndex + 1}
                      </span>
                      <div>
                        <strong className="block">{step.title}</strong>
                        <span className="opacity-80">{step.detail}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-red-500/35 bg-red-500/5 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-red-300">Evite</p>
                <p className="mt-2 text-sm leading-relaxed">{lesson.exampleBad}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/5 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-300">Melhor</p>
                <p className="mt-2 text-sm leading-relaxed">{lesson.exampleBetter}</p>
              </div>
            </div>

            {lesson.realCaseStudy && (
              <div className="mt-6 rounded-xl border border-sky-500/30 bg-sky-500/5 p-4 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-300">Estudo de caso real</p>
                <p className="mt-1.5 text-sm font-bold">{lesson.realCaseStudy.scenario}</p>
                <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="rounded-lg border border-border bg-background/60 p-3">
                    <span className="block text-[11px] font-bold uppercase tracking-wide opacity-60">Antes</span>
                    <p className="mt-1 opacity-85">{lesson.realCaseStudy.before}</p>
                  </div>
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3">
                    <span className="block text-[11px] font-bold uppercase tracking-wide text-emerald-300">Depois</span>
                    <p className="mt-1 opacity-90">{lesson.realCaseStudy.after}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-sky-200">
                  <strong>Resultado prático:</strong> {lesson.realCaseStudy.result}
                </p>
              </div>
            )}

            {lesson.commonMistakes && lesson.commonMistakes.length > 0 && (
              <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
                  <AlertTriangle size={14} aria-hidden="true" />
                  <span>Erros comuns que travam o resultado</span>
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed opacity-85">
                  {lesson.commonMistakes.map((mistake) => (
                    <li key={mistake}>- {mistake}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 rounded-xl border border-border bg-background/60 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-neon">Exercício prático (faça agora)</p>
              <p className="mt-1.5 text-sm leading-relaxed">{lesson.exercise}</p>
            </div>

            <AiLessonInteractive
              lessonId={lesson.id}
              lessonTitle={lesson.title}
              moduleTitle={courseModule.title}
              copyablePrompt={lesson.copyablePrompt}
              checklist={lesson.checklist}
              quiz={lesson.quiz}
            />

            <div className="mt-6 border-t border-border pt-4">
              <AiLessonCompletion lessonId={lesson.id} completed={access.completedLessonIds.includes(lesson.id)} />
            </div>
          </article>
        ))}
      </div>

      <nav className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6" aria-label="Navegação entre módulos">
        {previousModule ? (
          <Link
            href={`/ia/curso/${previousModule.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-surface/70 px-4 py-2.5 text-sm font-bold transition hover:border-neon hover:text-neon"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Módulo anterior: {previousModule.title}</span>
          </Link>
        ) : (
          <Link
            href="/ia/curso"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-surface/70 px-4 py-2.5 text-sm font-bold transition hover:border-neon hover:text-neon"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Voltar para todos os módulos</span>
          </Link>
        )}

        {nextModule ? (
          <Link
            href={`/ia/curso/${nextModule.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-neon px-5 py-2.5 text-sm font-bold text-black transition hover:opacity-90"
          >
            <span>Próximo módulo: {nextModule.title}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        ) : (
          <Link
            href="/ia/progresso"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-neon px-5 py-2.5 text-sm font-bold text-black transition hover:opacity-90"
          >
            <span>Ver resumo de progresso</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </nav>
    </main>
  );
}
