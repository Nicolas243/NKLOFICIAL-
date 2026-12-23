'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ArrowUpRight,
  Bookmark,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { normalizeStringCoreCategory } from '@/lib/music-sound-charts-data';
import type { StringCatalogEntry } from '@/lib/seo/string-catalog-all';

export const SAVED_STRINGS_STORAGE_KEY = 'nkl_saved_strings_v1';
export const SAVED_STRINGS_EVENT = 'nkl:saved-strings-changed';

function readSavedIdsFromStorage(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SAVED_STRINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(parsed.filter((item): item is string => typeof item === 'string' && item.trim() !== '')),
    );
  } catch {
    return [];
  }
}

function writeSavedIdsToStorage(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SAVED_STRINGS_STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new CustomEvent<string[]>(SAVED_STRINGS_EVENT, { detail: ids }));
  } catch {
    // Armazenamento indisponivel (ex.: modo privado restrito).
  }
}

export function useSavedStrings() {
  const [savedList, setSavedList] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSavedList(readSavedIdsFromStorage());
      setHydrated(true);
    };

    sync();

    const handleStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === SAVED_STRINGS_STORAGE_KEY) {
        setSavedList(readSavedIdsFromStorage());
      }
    };

    const handleCustom = (event: Event) => {
      const custom = event as CustomEvent<string[] | undefined>;
      if (Array.isArray(custom.detail)) {
        setSavedList(
          Array.from(
            new Set(
              custom.detail.filter(
                (item): item is string => typeof item === 'string' && item.trim() !== '',
              ),
            ),
          ),
        );
      } else {
        setSavedList(readSavedIdsFromStorage());
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(SAVED_STRINGS_EVENT, handleCustom);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(SAVED_STRINGS_EVENT, handleCustom);
    };
  }, []);

  const savedIds = useMemo(() => new Set(savedList), [savedList]);

  const toggleSaved = useCallback((id: string) => {
    const current = readSavedIdsFromStorage();
    const exists = current.includes(id);
    const next = exists ? current.filter((entry) => entry !== id) : [...current, id];
    setSavedList(next);
    writeSavedIdsToStorage(next);
  }, []);

  const isSaved = useCallback((id: string) => savedIds.has(id), [savedIds]);

  return {
    savedIds,
    savedList,
    savedCount: savedList.length,
    isSaved,
    toggleSaved,
    hydrated,
  };
}

export function parseBrlPrice(value: string | number | null | undefined): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) && value >= 0 ? value : null;
  }
  if (typeof value !== 'string') return null;

  const trimmed = value.replace(/R\$/gi, '').replace(/\s+/g, '').trim();
  if (trimmed === '') return null;

  let normalized = trimmed;
  if (trimmed.includes(',') && trimmed.includes('.')) {
    const lastComma = trimmed.lastIndexOf(',');
    const lastDot = trimmed.lastIndexOf('.');
    if (lastComma > lastDot) {
      normalized = trimmed.replace(/\./g, '').replace(',', '.');
    } else {
      normalized = trimmed.replace(/,/g, '');
    }
  } else if (trimmed.includes(',')) {
    normalized = trimmed.replace(',', '.');
  }

  const parsed = Number.parseFloat(normalized.replace(/[^0-9.-]/g, ''));
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export function getEffectivePrice(
  item: Pick<StringCatalogEntry, 'realPrice' | 'priceMin' | 'priceMax'>,
): number | null {
  const real = parseBrlPrice(item.realPrice);
  if (real !== null) return real;

  const min = parseBrlPrice(item.priceMin);
  const max = parseBrlPrice(item.priceMax);
  if (min !== null && max !== null) return (min + max) / 2;
  if (min !== null) return min;
  if (max !== null) return max;
  return null;
}

export function formatStringPrice(
  item: Pick<StringCatalogEntry, 'realPrice' | 'priceMin' | 'priceMax'>,
): string {
  const effective = getEffectivePrice(item);
  if (effective === null) return 'Consulte ofertas';
  return effective.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function parseCommunityScore(value: string | number | null | undefined): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (trimmed === '') return null;
  const parsed = Number.parseFloat(trimmed.replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : null;
}

export function parseQualityRank(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (normalized === '') return null;

  const gradeMap: Record<string, number> = {
    'd': 10,
    'c-': 20,
    'c': 25,
    'c+': 30,
    'b-': 40,
    'b': 50,
    'b+': 60,
    'a-': 70,
    'a': 80,
    'a+': 90,
    's-': 95,
    's': 100,
    's+': 110,
  };
  if (normalized in gradeMap) return gradeMap[normalized];

  if (normalized.includes('solist') || normalized.includes('elite') || normalized.includes('master')) {
    return 100;
  }
  if (normalized.includes('profiss') || normalized.includes('concert') || normalized.includes('avanç') || normalized.includes('avanc')) {
    return 80;
  }
  if (normalized.includes('interm')) return 55;
  if (normalized.includes('estud') || normalized.includes('inici') || normalized.includes('básic') || normalized.includes('basic')) {
    return 30;
  }

  return null;
}

export function parseSoundColorScore(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const wMatch = raw.match(/W\s*:\s*([\d.,]+)/i);
  if (wMatch) {
    const warmth = Number.parseFloat(wMatch[1].replace(',', '.'));
    if (Number.isFinite(warmth)) return warmth;
  }
  const fMatch = raw.match(/F\s*:\s*([\d.,]+)/i);
  if (fMatch) {
    const focus = Number.parseFloat(fMatch[1].replace(',', '.'));
    if (Number.isFinite(focus)) return focus;
  }
  return null;
}

export function parseOrdinalScore(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (trimmed === '') return null;

  const numMatch = trimmed.match(/(\d+(?:[.,]\d+)?)/);
  if (numMatch) {
    const parsed = Number.parseFloat(numMatch[1].replace(',', '.'));
    if (Number.isFinite(parsed)) return parsed;
  }

  const normalized = trimmed
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  if (normalized.includes('muito alta') || normalized.includes('extrema') || normalized.includes('muito longa') || normalized.includes('maxima')) {
    return 7;
  }
  if (normalized.includes('alta') || normalized.includes('forte') || normalized.includes('longa') || normalized.includes('excelente') || normalized.includes('solista') || normalized.includes('otima')) {
    return 6;
  }
  if (normalized.includes('media-alta') || normalized.includes('media alta') || normalized.includes('boa')) {
    return 5;
  }
  if (normalized.includes('media') || normalized.includes('moderad') || normalized.includes('equilibrad')) {
    return 4;
  }
  if (normalized.includes('media-baixa') || normalized.includes('media baixa')) {
    return 3;
  }
  if (normalized.includes('muito baixa') || normalized.includes('curta') || normalized.includes('muito curta')) {
    return 1;
  }
  if (normalized.includes('baixa') || normalized.includes('suave') || normalized.includes('intimista') || normalized.includes('reduzid')) {
    return 2;
  }

  return null;
}

export type SpecSortKey =
  | 'name'
  | 'coreMaterial'
  | 'qualityLevel'
  | 'soundColor'
  | 'projection'
  | 'durability'
  | 'price'
  | 'score';

export type SortDirection = 'asc' | 'desc';

const DEFAULT_DIRECTION_BY_KEY: Record<SpecSortKey, SortDirection> = {
  name: 'asc',
  coreMaterial: 'asc',
  qualityLevel: 'asc',
  soundColor: 'asc',
  projection: 'desc',
  durability: 'desc',
  price: 'asc',
  score: 'desc',
};

function compareNullableNumbers(
  a: number | null,
  b: number | null,
  direction: SortDirection,
): number {
  if (a === null && b === null) return 0;
  if (a === null) return 1;
  if (b === null) return -1;
  return direction === 'asc' ? a - b : b - a;
}

function compareNullableStrings(
  a: string | null | undefined,
  b: string | null | undefined,
  direction: SortDirection,
): number {
  const cleanA = (a ?? '').trim();
  const cleanB = (b ?? '').trim();
  if (cleanA === '' && cleanB === '') return 0;
  if (cleanA === '') return 1;
  if (cleanB === '') return -1;
  const diff = cleanA.localeCompare(cleanB, 'pt-BR', { sensitivity: 'base' });
  return direction === 'asc' ? diff : -diff;
}

const COLUMNS: ReadonlyArray<{
  key: SpecSortKey;
  label: string;
  align?: 'left' | 'right';
}> = [
  { key: 'name', label: 'Corda' },
  { key: 'coreMaterial', label: 'Núcleo' },
  { key: 'qualityLevel', label: 'Nível' },
  { key: 'soundColor', label: 'Cor do Som' },
  { key: 'projection', label: 'Projeção' },
  { key: 'durability', label: 'Durabilidade' },
  { key: 'price', label: 'Preço real' },
  { key: 'score', label: 'Nota' },
];

export type SortableSpecsTableProps = {
  items: StringCatalogEntry[];
  initialVisibleCount?: number;
  stepCount?: number;
};

export function SortableSpecsTable({
  items,
  initialVisibleCount = 12,
  stepCount = 24,
}: SortableSpecsTableProps) {
  const [sortKey, setSortKey] = useState<SpecSortKey>('score');
  const [direction, setDirection] = useState<SortDirection>('desc');
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount);
  const { isSaved, toggleSaved, hydrated } = useSavedStrings();

  const handleSort = (key: SpecSortKey) => {
    if (sortKey === key) {
      setDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setDirection(DEFAULT_DIRECTION_BY_KEY[key]);
    }
  };

  const sortedItems = useMemo(() => {
    const copy = [...items];
    copy.sort((a, b) => {
      let diff = 0;
      switch (sortKey) {
        case 'name':
          diff = compareNullableStrings(a.name, b.name, direction);
          break;
        case 'coreMaterial':
          diff = compareNullableStrings(
            a.coreMaterial ? normalizeStringCoreCategory(a.coreMaterial) : null,
            b.coreMaterial ? normalizeStringCoreCategory(b.coreMaterial) : null,
            direction,
          );
          break;
        case 'qualityLevel': {
          const rankDiff = compareNullableNumbers(
            parseQualityRank(a.qualityLevel),
            parseQualityRank(b.qualityLevel),
            direction,
          );
          diff =
            rankDiff !== 0
              ? rankDiff
              : compareNullableStrings(a.qualityLevel, b.qualityLevel, direction);
          break;
        }
        case 'soundColor': {
          const scoreA = parseSoundColorScore(a.soundColor);
          const scoreB = parseSoundColorScore(b.soundColor);
          if (scoreA !== null || scoreB !== null) {
            diff = compareNullableNumbers(scoreA, scoreB, direction);
          } else {
            diff = compareNullableStrings(a.soundColor, b.soundColor, direction);
          }
          break;
        }
        case 'projection': {
          const numDiff = compareNullableNumbers(
            parseOrdinalScore(a.projection),
            parseOrdinalScore(b.projection),
            direction,
          );
          diff =
            numDiff !== 0
              ? numDiff
              : compareNullableStrings(a.projection, b.projection, direction);
          break;
        }
        case 'durability': {
          const numDiff = compareNullableNumbers(
            parseOrdinalScore(a.durability),
            parseOrdinalScore(b.durability),
            direction,
          );
          diff =
            numDiff !== 0
              ? numDiff
              : compareNullableStrings(a.durability, b.durability, direction);
          break;
        }
        case 'price':
          diff = compareNullableNumbers(
            getEffectivePrice(a),
            getEffectivePrice(b),
            direction,
          );
          break;
        case 'score':
          diff = compareNullableNumbers(
            parseCommunityScore(a.communityScore),
            parseCommunityScore(b.communityScore),
            direction,
          );
          break;
      }
      if (diff !== 0) return diff;
      return a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' });
    });
    return copy;
  }, [items, sortKey, direction]);

  const effectiveVisibleCount = Math.min(visibleCount, sortedItems.length);
  const visibleItems = useMemo(
    () => sortedItems.slice(0, effectiveVisibleCount),
    [sortedItems, effectiveVisibleCount],
  );
  const remainingCount = sortedItems.length - effectiveVisibleCount;
  const nextStep = Math.min(stepCount, remainingCount);

  if (items.length === 0) {
    return (
      <div className="mt-4 rounded-2xl border border-dashed border-border bg-background p-8 text-center text-sm opacity-75">
        Nenhuma corda disponível para exibição na tabela no momento.
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-4">
      <div className="overflow-x-auto rounded-2xl border border-border bg-background">
        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs uppercase tracking-wider">
            <tr>
              {COLUMNS.map((col) => {
                const active = sortKey === col.key;
                const ariaSort = active
                  ? direction === 'asc'
                    ? 'ascending'
                    : 'descending'
                  : 'none';
                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={ariaSort}
                    className="whitespace-nowrap px-4 py-3 font-bold"
                  >
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className={`inline-flex items-center gap-1.5 uppercase tracking-wider transition-colors hover:text-neon ${
                        active ? 'text-neon' : 'opacity-80'
                      }`}
                    >
                      <span>{col.label}</span>
                      {active ? (
                        direction === 'asc' ? (
                          <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <ArrowDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3.5 w-3.5 shrink-0 opacity-45" aria-hidden="true" />
                      )}
                    </button>
                  </th>
                );
              })}
              <th scope="col" className="whitespace-nowrap px-4 py-3 text-right font-bold opacity-80">
                Ação
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {visibleItems.map((item) => {
              const saved = hydrated && isSaved(item.id);
              const scoreValue = parseCommunityScore(item.communityScore);
              return (
                <tr key={item.id} className="transition-colors hover:bg-surface/60">
                  <td className="px-4 py-3 font-bold">
                    <Link href={`/catalogo/${item.id}`} className="text-neon hover:underline">
                      {item.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    {item.coreMaterial ? normalizeStringCoreCategory(item.coreMaterial) : '—'}
                  </td>
                  <td className="px-4 py-3">{item.qualityLevel || '—'}</td>
                  <td className="px-4 py-3">{item.soundColor || '—'}</td>
                  <td className="px-4 py-3">{item.projection || '—'}</td>
                  <td className="px-4 py-3">{item.durability || '—'}</td>
                  <td className="whitespace-nowrap px-4 py-3">{formatStringPrice(item)}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold">
                    {scoreValue !== null ? scoreValue.toFixed(1) : '—'}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSaved(item.id)}
                        aria-pressed={saved}
                        aria-label={saved ? `Remover ${item.name} das salvas` : `Salvar ${item.name}`}
                        title={saved ? 'Salva' : 'Salvar'}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                          saved
                            ? 'border-neon bg-neon/15 text-neon'
                            : 'border-border bg-surface opacity-75 hover:border-neon hover:text-neon hover:opacity-100'
                        }`}
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                      <Link
                        href={`/catalogo/${item.id}`}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-border bg-surface px-2.5 text-xs font-semibold transition-colors hover:border-neon hover:text-neon"
                      >
                        <span>Ver</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium opacity-75">
          Mostrando {effectiveVisibleCount} de {sortedItems.length} cordas
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {remainingCount > 0 && (
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + stepCount)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-neon px-4 py-2 text-xs font-bold text-white transition hover:opacity-90 dark:text-black"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
              <span>Ver mais cordas (+{nextStep})</span>
            </button>
          )}
          {remainingCount > stepCount && (
            <button
              type="button"
              onClick={() => setVisibleCount(sortedItems.length)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-xs font-bold transition hover:border-neon hover:text-neon"
            >
              <span>Ver todas ({sortedItems.length})</span>
            </button>
          )}
          {effectiveVisibleCount > initialVisibleCount && (
            <button
              type="button"
              onClick={() => setVisibleCount(initialVisibleCount)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-xs font-bold transition hover:border-neon hover:text-neon"
            >
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
              <span>Recolher</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
