'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  MUSIC_INSTRUMENTS,
  getMusicInstrumentMeta,
  matchesMusicInstrumentText,
  normalizeMusicInstrument,
  type MusicInstrumentSlug,
} from '@/lib/music-instrument-context';
import {
  setSelectedMusicInstrument,
  useSelectedMusicInstrument,
} from '@/components/music/use-selected-instrument';

export type InstrumentFilterChoice = 'todos' | MusicInstrumentSlug;

type InstrumentFilterBarProps = {
  value: InstrumentFilterChoice;
  totalCount: number;
  filteredCount: number;
  fallbackActive: boolean;
  onChange: (choice: InstrumentFilterChoice) => void;
};

function InstrumentFilterBar({
  value,
  totalCount,
  filteredCount,
  fallbackActive,
  onChange,
}: InstrumentFilterBarProps) {
  const activeLabel =
    value === 'todos' ? 'Todos' : getMusicInstrumentMeta(value).label;

  return (
    <div className="mb-6 flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-surface p-2.5">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filtrar por instrumento"
        >
          <button
            type="button"
            aria-pressed={value === 'todos'}
            onClick={() => onChange('todos')}
            className={`inline-flex h-10 items-center rounded-xl border px-3 text-xs font-bold transition-colors ${
              value === 'todos'
                ? 'border-neon bg-neon text-black'
                : 'border-border bg-background text-foreground hover:border-neon/60 hover:text-neon'
            }`}
          >
            Todos
          </button>
          {MUSIC_INSTRUMENTS.map((option) => {
            const active = value === option.slug;
            return (
              <button
                key={option.slug}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(option.slug)}
                className={`inline-flex h-10 items-center rounded-xl border px-3 text-xs font-bold transition-colors ${
                  active
                    ? 'border-neon bg-neon text-black'
                    : 'border-border bg-background text-foreground hover:border-neon/60 hover:text-neon'
                }`}
              >
                {option.shortLabel}
              </button>
            );
          })}
        </div>

        <span className="px-2 text-xs font-semibold text-foreground/70 tabular-nums">
          {fallbackActive
            ? `${totalCount} exibidos (geral)`
            : `${filteredCount} de ${totalCount}`}
        </span>
      </div>

      {fallbackActive && value !== 'todos' && (
        <p className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-900 dark:text-amber-200">
          Ainda não há cadastros exclusivos marcados para{' '}
          <strong>{activeLabel}</strong>. Exibindo todos os registros disponíveis
          abaixo.
        </p>
      )}
    </div>
  );
}

export function useDirectoryInstrumentFilter<T>(
  items: ReadonlyArray<T>,
  getText: (item: T) => string,
) {
  const { instrument } = useSelectedMusicInstrument();
  const [showAllOverride, setShowAllOverride] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const fromUrl = normalizeMusicInstrument(params.get('instrument'));
    if (fromUrl) {
      setSelectedMusicInstrument(fromUrl);
    }
  }, []);

  const activeChoice: InstrumentFilterChoice = showAllOverride
    ? 'todos'
    : instrument;

  const { visibleItems, filteredCount, fallbackActive } = useMemo(() => {
    if (activeChoice === 'todos') {
      return {
        visibleItems: items,
        filteredCount: items.length,
        fallbackActive: false,
      };
    }

    const matches = items.filter((item) =>
      matchesMusicInstrumentText(getText(item), activeChoice),
    );
    if (matches.length === 0) {
      return {
        visibleItems: items,
        filteredCount: 0,
        fallbackActive: true,
      };
    }
    return {
      visibleItems: matches,
      filteredCount: matches.length,
      fallbackActive: false,
    };
  }, [activeChoice, items, getText]);

  const handleChoiceChange = (choice: InstrumentFilterChoice) => {
    if (choice === 'todos') {
      setShowAllOverride(true);
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.delete('instrument');
        window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
      }
      return;
    }

    setShowAllOverride(false);
    setSelectedMusicInstrument(choice);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('instrument', choice);
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    }
  };

  return {
    activeChoice,
    visibleItems,
    totalCount: items.length,
    filteredCount,
    fallbackActive,
    handleChoiceChange,
    InstrumentFilterBar,
  };
}

export { InstrumentFilterBar };
