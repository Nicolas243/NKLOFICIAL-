'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { normalizeMusicInstrument } from '@/lib/music-instrument-context';
import {
  setSelectedMusicInstrument,
  useSelectedMusicInstrument,
} from '@/components/music/use-selected-instrument';

const CATEGORIES = [
  { key: 'todos', label: 'Todos' },
  { key: 'violino', label: 'Violino' },
  { key: 'viola', label: 'Viola' },
  { key: 'cello', label: 'Cello' },
] as const;

export function RecommendedClient({
  categoria,
  hasExplicitParam = false,
}: {
  categoria: string;
  hasExplicitParam?: boolean;
}) {
  const router = useRouter();
  const { meta } = useSelectedMusicInstrument();

  useEffect(() => {
    if (hasExplicitParam) return;
    if (meta.recomendadosKey === 'todos' || meta.recomendadosKey === categoria) return;
    router.replace(`/recomendados?categoria=${meta.recomendadosKey}`, { scroll: false });
  }, [hasExplicitParam, meta.recomendadosKey, categoria, router]);

  const handleFilter = (c: string): void => {
    const normalized = normalizeMusicInstrument(c);
    if (normalized) {
      setSelectedMusicInstrument(normalized);
    }
    const qs = c === 'todos' ? '?categoria=todos' : `?categoria=${c}`;
    router.push(`/recomendados${qs}`);
  };

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {CATEGORIES.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          onClick={() => handleFilter(key)}
          className={`inline-flex h-10 items-center rounded-md border px-5 text-sm font-bold transition-all ${
            categoria === key
              ? 'border-neon bg-neon text-black'
              : 'border-border hover:border-neon hover:text-neon'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
