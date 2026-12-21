'use client';

import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, RotateCcw, Share2, XCircle } from 'lucide-react';
import type { AiCourseLesson } from '@/lib/ai-course';

type AiLessonInteractiveProps = {
  lessonId: string;
  lessonTitle: string;
  moduleTitle: string;
  copyablePrompt?: AiCourseLesson['copyablePrompt'];
  checklist: readonly string[];
  quiz?: AiCourseLesson['quiz'];
};

export function AiLessonInteractive({
  lessonId,
  lessonTitle,
  moduleTitle,
  copyablePrompt,
  checklist,
  quiz,
}: AiLessonInteractiveProps) {
  const storageKey = `nkl_ai_checklist_v1_${lessonId}`;
  const [checkedIndices, setCheckedIndices] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        const next = parsed.filter((item): item is number => typeof item === 'number');
        const frame = window.requestAnimationFrame(() => setCheckedIndices(next));
        return () => window.cancelAnimationFrame(frame);
      }
    } catch {
      // Ignore storage access errors in restricted browsers.
    }
  }, [storageKey]);

  function toggleChecklistItem(index: number): void {
    setCheckedIndices((prev) => {
      const next = prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index];
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage write errors.
      }
      return next;
    });
  }

  async function handleCopyPrompt(): Promise<void> {
    if (!copyablePrompt) return;
    try {
      await navigator.clipboard.writeText(copyablePrompt.prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  async function handleShare(): Promise<void> {
    const shareText = `Acabei de estudar "${lessonTitle}" (${moduleTitle}) no curso IA na Prática do Portal NKL. Conteúdo direto e aplicável: https://nkloficial.com.br/ia`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${lessonTitle} · IA na Prática NKL`,
          text: shareText,
          url: 'https://nkloficial.com.br/ia',
        });
        return;
      }
      await navigator.clipboard.writeText(shareText);
      setShareStatus('Resumo copiado para compartilhar.');
      window.setTimeout(() => setShareStatus(null), 2600);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setShareStatus('Não foi possível compartilhar agora.');
      window.setTimeout(() => setShareStatus(null), 2600);
    }
  }

  const isCorrect = quiz !== undefined && selectedOption !== null && selectedOption === quiz.correctIndex;

  return (
    <div className="mt-6 space-y-5">
      {copyablePrompt && (
        <div className="rounded-xl border border-neon/35 bg-neon/5 p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-neon">
                Prompt pronto para copiar
              </p>
              <h3 className="mt-1 text-base font-bold">{copyablePrompt.title}</h3>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyPrompt()}
              className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-neon/60 bg-background px-3 py-1.5 text-xs font-bold text-neon transition hover:bg-neon hover:text-black"
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copied ? 'Copiado' : 'Copiar prompt'}</span>
            </button>
          </div>
          <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-border bg-background/90 p-3.5 font-mono text-xs leading-relaxed">
            {copyablePrompt.prompt}
          </pre>
          <p className="mt-2.5 text-xs leading-relaxed opacity-75">
            <strong>Como adaptar:</strong> {copyablePrompt.howToAdapt}
          </p>
        </div>
      )}

      <div className="rounded-xl border border-border bg-background/60 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-foreground/75">
            Checklist interativo desta aula
          </p>
          <span className="text-xs font-bold text-neon">
            {checkedIndices.length}/{checklist.length} concluídos
          </span>
        </div>
        <ul className="mt-3 space-y-2.5">
          {checklist.map((item, index) => {
            const checked = checkedIndices.includes(index);
            return (
              <li key={item}>
                <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-relaxed">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleChecklistItem(index)}
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-neon"
                  />
                  <span className={checked ? 'line-through opacity-60' : 'opacity-90'}>{item}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      {quiz && (
        <div className="rounded-xl border border-orange/35 bg-orange/5 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange">
              Teste rápido de fixação
            </p>
            {selectedOption !== null && (
              <button
                type="button"
                onClick={() => setSelectedOption(null)}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-orange hover:underline"
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>Refazer</span>
              </button>
            )}
          </div>
          <p className="mt-2 text-sm font-bold leading-snug">{quiz.question}</p>
          <div className="mt-3 grid gap-2">
            {quiz.options.map((option, index) => {
              const isSelected = selectedOption === index;
              const isOptionCorrect = index === quiz.correctIndex;
              let stateClass = 'border-border bg-background/80 hover:border-orange';
              if (selectedOption !== null) {
                if (isOptionCorrect) {
                  stateClass = 'border-emerald-500 bg-emerald-500/15 text-emerald-200';
                } else if (isSelected) {
                  stateClass = 'border-red-500 bg-red-500/15 text-red-200';
                } else {
                  stateClass = 'border-border bg-background/40 opacity-60';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={selectedOption !== null}
                  onClick={() => setSelectedOption(index)}
                  className={`flex w-full cursor-pointer items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-sm transition disabled:cursor-default ${stateClass}`}
                >
                  {selectedOption !== null && isOptionCorrect && (
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                  )}
                  {selectedOption !== null && isSelected && !isOptionCorrect && (
                    <XCircle size={16} className="mt-0.5 shrink-0 text-red-400" aria-hidden="true" />
                  )}
                  <span>{option}</span>
                </button>
              );
            })}
          </div>
          {selectedOption !== null && (
            <p className={`mt-3 rounded-lg px-3 py-2 text-xs leading-relaxed ${isCorrect ? 'bg-emerald-500/10 text-emerald-200' : 'bg-amber-500/10 text-amber-200'}`}>
              <strong>{isCorrect ? 'Correto!' : 'Quase lá!'}</strong> {quiz.explanation}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={() => void handleShare()}
          className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-bold transition hover:border-neon hover:text-neon"
        >
          <Share2 size={13} aria-hidden="true" />
          <span>Compartilhar esta aula</span>
        </button>
        {shareStatus && (
          <span role="status" className="text-xs font-bold text-neon">
            {shareStatus}
          </span>
        )}
      </div>
    </div>
  );
}
