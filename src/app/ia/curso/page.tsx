import Link from 'next/link';
import { redirect } from 'next/navigation';
import { BookOpen, Clock, Layers, Sparkles } from 'lucide-react';
import { getAiLearningAccess } from '@/actions/ai-learning';
import { AI_NOTEBOOKLM_BONUS_BANNER, getAiCourseLessons, getAiCourseModules } from '@/lib/ai-course';
import { AI_PROMPTS } from '@/lib/ai-prompts';
import { hasProductEntitlement } from '@/lib/entitlements';

export const metadata = { title: 'Curso de IA | Portal NKL' };

export default async function AiCoursePage() {
  const access = await getAiLearningAccess();
  const hasEntitlement = await hasProductEntitlement(access.userId, 'curso-ia-pratica');
  if (!access.hasAccess && !hasEntitlement) redirect('/ofertas/curso-ia-pratica');

  const modules = getAiCourseModules();
  const allLessons = getAiCourseLessons();
  const totalMinutes = allLessons.reduce((sum, lesson) => sum + (lesson.durationMinutes ?? 12), 0);
  const totalHours = (totalMinutes / 60).toFixed(1).replace('.', ',');

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-neon">IA na Prática · Formação Completa</p>
          <h1 className="mt-2 font-playfair text-4xl font-bold sm:text-5xl">Seu curso, passo a passo</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-75">
            Formação prática em português com modelos mentais, casos reais do Brasil, prompts prontos para copiar, checklists interativos e mini-quizzes em cada aula.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link className="rounded-full border border-neon/50 bg-neon/10 px-4 py-2 text-sm font-bold text-neon hover:bg-neon hover:text-black transition" href="/ia/progresso">
            Progresso: {access.progress.percentage}%
          </Link>
          <Link className="rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-neon" href="/ia/prompts">
            Biblioteca: {AI_PROMPTS.length} prompts
          </Link>
          <Link className="rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-neon" href="/ia/ferramentas">
            Playbook e Comparador
          </Link>
        </div>
      </div>

      <section className="mb-6 grid gap-3 sm:grid-cols-3" aria-label="Resumo da formação">
        <div className="rounded-2xl border border-border bg-surface/70 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neon">
            <Layers size={14} aria-hidden="true" />
            <span>Módulos</span>
          </div>
          <p className="mt-2 font-playfair text-3xl font-bold">{modules.length}</p>
          <p className="text-xs opacity-65">Progressão do zero a agentes seguros</p>
        </div>
        <div className="rounded-2xl border border-border bg-surface/70 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neon">
            <BookOpen size={14} aria-hidden="true" />
            <span>Aulas completas</span>
          </div>
          <p className="mt-2 font-playfair text-3xl font-bold">{allLessons.length}</p>
          <p className="text-xs opacity-65">Com estudo de caso, prompt e quiz</p>
        </div>
        <div className="rounded-2xl border border-border bg-surface/70 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neon">
            <Clock size={14} aria-hidden="true" />
            <span>Carga estimada</span>
          </div>
          <p className="mt-2 font-playfair text-3xl font-bold">{totalHours}h</p>
          <p className="text-xs opacity-65">Leitura direta + prática aplicável</p>
        </div>
      </section>

      <div className="mb-8 rounded-2xl border border-border bg-surface/70 p-4">
        <div className="flex items-center justify-between text-xs font-bold">
          <span>Progresso geral da formação</span>
          <span className="text-neon">{access.progress.completed}/{access.progress.total} aulas ({access.progress.percentage}%)</span>
        </div>
        <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-background">
          <div
            className="h-full rounded-full bg-neon transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(0, access.progress.percentage))}%` }}
          />
        </div>
      </div>

      <section className="mb-8 rounded-2xl border border-orange/40 bg-orange/10 p-5" aria-label="Bônus futuro para alunos">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-orange">
          <Sparkles size={14} aria-hidden="true" />
          <span>Bônus exclusivo de alunos</span>
        </div>
        <p className="mt-1.5 text-base font-bold">{AI_NOTEBOOKLM_BONUS_BANNER}</p>
        <p className="mt-1 text-sm opacity-80">
          Os episódios semanais em áudio serão liberados gratuitamente aqui dentro do curso para reforçar o conteúdo no celular.
        </p>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {modules.map((module, index) => {
          const completed = module.lessons.filter((lesson) => access.completedLessonIds.includes(lesson.id)).length;
          const modMinutes = module.lessons.reduce((sum, lesson) => sum + (lesson.durationMinutes ?? 12), 0);
          const pct = module.lessons.length === 0 ? 0 : Math.round((completed / module.lessons.length) * 100);
          return (
            <Link
              key={module.slug}
              href={`/ia/curso/${module.slug}`}
              className="flex flex-col rounded-2xl border border-border bg-surface/70 p-5 transition hover:-translate-y-0.5 hover:border-neon"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-neon">Módulo {index + 1}</p>
                <span className="rounded-full border border-border bg-background/60 px-2.5 py-0.5 text-[11px] font-semibold opacity-75">
                  {module.lessons.length} aulas · ~{modMinutes} min
                </span>
              </div>
              <h2 className="mt-2 text-xl font-bold">{module.title}</h2>
              <p className="mt-2 text-sm leading-relaxed opacity-75">{module.summary}</p>
              <ul className="mt-4 space-y-1 border-t border-border/70 pt-3 text-xs opacity-75">
                {module.lessons.map((lesson, lessonIndex) => (
                  <li key={lesson.id} className="truncate">
                    {lessonIndex + 1}. {lesson.title}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-4">
                <p className="inline-block rounded-full border border-orange/35 bg-orange/10 px-3 py-1 text-[11px] font-semibold text-orange">
                  {module.notebookLmFormat}
                </p>
                <div className="mt-3 flex items-center justify-between text-xs font-semibold opacity-70">
                  <span>{completed}/{module.lessons.length} aulas concluídas</span>
                  <span className="text-neon">{pct}%</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-background">
                  <div className="h-full rounded-full bg-neon transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
