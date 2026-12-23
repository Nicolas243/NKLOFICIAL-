'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ScatterChart,
  Search,
  X,
} from 'lucide-react';
import { AffiliateLinks } from '@/components/affiliate-links';
import { useSelectedMusicInstrument } from '@/components/music/use-selected-instrument';
import { withMusicInstrumentHref } from '@/lib/music-instrument-context';
import {
  normalizeStringCoreCategory,
  resolveStringPackImageUrl,
} from '@/lib/music-sound-charts-data';
import {
  formatStringPrice,
  getEffectivePrice,
  parseBrlPrice,
  parseCommunityScore,
  parseOrdinalScore,
  parseQualityRank,
  useSavedStrings,
  type SortDirection,
} from '@/components/music/sortable-specs-table';

type CatalogStringItem = {
  id: string;
  name: string;
  coreMaterial: string | null;
  qualityLevel: string | null;
  priceMin: string | null;
  priceMax: string | null;
  realPrice: string | null;
  communityScore: string | null;
  responseSpeed: string | null;
  projection: string | null;
  soundColor: string | null;
  durability?: string | null;
  climateSensitivity?: string | null;
  coating?: string | null;
  environment?: string | null;
  affiliateLinks: Record<string, string> | null;
};

type CatalogSortOption = 'score' | 'name' | 'price' | 'durability' | 'projection';

const DEFAULT_SORT_DIRECTION: Record<CatalogSortOption, SortDirection> = {
  score: 'desc',
  name: 'asc',
  price: 'asc',
  durability: 'desc',
  projection: 'desc',
};

const SORT_LABELS: Record<CatalogSortOption, string> = {
  score: 'Relevância / Nota',
  name: 'Nome (A–Z)',
  price: 'Preço',
  durability: 'Durabilidade',
  projection: 'Projeção',
};

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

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

export function CatalogClient({
  initialData,
  initialPage = 1,
}: {
  initialData: CatalogStringItem[];
  initialPage?: number;
  initialTotalPages?: number;
}) {
  const [query, setQuery] = useState('');
  const [coreMaterial, setCoreMaterial] = useState('');
  const [qualityLevel, setQualityLevel] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState<CatalogSortOption>('score');
  const [direction, setDirection] = useState<SortDirection>('desc');
  const [savedOnly, setSavedOnly] = useState(false);
  const [perPage, setPerPage] = useState(12);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const router = useRouter();
  const { savedIds, savedCount, isSaved, toggleSaved, hydrated } = useSavedStrings();
  const { instrument: selectedInstrument, meta: selectedInstrumentMeta } =
    useSelectedMusicInstrument();

  const materialOptions = useMemo(
    () =>
      Array.from(
        new Set(
          initialData.map((item) => normalizeStringCoreCategory(item.coreMaterial)),
        ),
      ).sort((a, b) => a.localeCompare(b, 'pt-BR')),
    [initialData],
  );

  const qualityOptions = useMemo(
    () =>
      Array.from(
        new Set(
          initialData
            .map((item) => item.qualityLevel)
            .filter((level): level is string => level !== null && level.trim() !== ''),
        ),
      ).sort((a, b) => {
        const rankA = parseQualityRank(a);
        const rankB = parseQualityRank(b);
        if (rankA !== null && rankB !== null && rankA !== rankB) return rankA - rankB;
        if (rankA !== null && rankB === null) return -1;
        if (rankA === null && rankB !== null) return 1;
        return a.localeCompare(b, 'pt-BR');
      }),
    [initialData],
  );

  const filteredAndSorted = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim());
    const minPriceValue = parseBrlPrice(minPrice);
    const maxPriceValue = parseBrlPrice(maxPrice);

    const filtered = initialData.filter((item) => {
      if (savedOnly && (!hydrated || !savedIds.has(item.id))) {
        return false;
      }

      if (coreMaterial !== '' && normalizeStringCoreCategory(item.coreMaterial) !== coreMaterial) {
        return false;
      }

      if (qualityLevel !== '' && item.qualityLevel !== qualityLevel) {
        return false;
      }

      if (minPriceValue !== null || maxPriceValue !== null) {
        const price = getEffectivePrice(item);
        if (price === null) return false;
        if (minPriceValue !== null && price < minPriceValue) return false;
        if (maxPriceValue !== null && price > maxPriceValue) return false;
      }

      if (normalizedQuery !== '') {
        const searchable = [
          item.name,
          normalizeStringCoreCategory(item.coreMaterial),
          item.coreMaterial,
          item.qualityLevel,
          item.soundColor,
          item.projection,
          item.responseSpeed,
          item.durability,
          item.climateSensitivity,
          item.coating,
          item.environment,
        ]
          .filter((field): field is string => typeof field === 'string' && field.trim() !== '')
          .join(' ');
        if (!normalizeText(searchable).includes(normalizedQuery)) {
          return false;
        }
      }

      return true;
    });

    filtered.sort((a, b) => {
      let diff = 0;
      switch (sort) {
        case 'score':
          diff = compareNullableNumbers(
            parseCommunityScore(a.communityScore),
            parseCommunityScore(b.communityScore),
            direction,
          );
          break;
        case 'name':
          diff = a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' });
          if (direction === 'desc') diff = -diff;
          break;
        case 'price':
          diff = compareNullableNumbers(
            getEffectivePrice(a),
            getEffectivePrice(b),
            direction,
          );
          break;
        case 'durability':
          diff = compareNullableNumbers(
            parseOrdinalScore(a.durability),
            parseOrdinalScore(b.durability),
            direction,
          );
          break;
        case 'projection':
          diff = compareNullableNumbers(
            parseOrdinalScore(a.projection),
            parseOrdinalScore(b.projection),
            direction,
          );
          break;
      }
      if (diff !== 0) return diff;
      return a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' });
    });

    return filtered;
  }, [initialData, query, coreMaterial, qualityLevel, minPrice, maxPrice, sort, direction, savedOnly, savedIds, hydrated]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / perPage));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const pageItems = useMemo(
    () => filteredAndSorted.slice((safePage - 1) * perPage, safePage * perPage),
    [filteredAndSorted, safePage, perPage],
  );

  const hasActiveFilters =
    query.trim() !== '' ||
    coreMaterial !== '' ||
    qualityLevel !== '' ||
    minPrice.trim() !== '' ||
    maxPrice.trim() !== '' ||
    savedOnly ||
    sort !== 'score' ||
    direction !== 'desc';

  const resetPage = () => setCurrentPage(1);

  const clearFilters = () => {
    setQuery('');
    setCoreMaterial('');
    setQualityLevel('');
    setMinPrice('');
    setMaxPrice('');
    setSort('score');
    setDirection('desc');
    setSavedOnly(false);
    setPerPage(12);
    setCurrentPage(1);
  };

  const handleSortChange = (nextSort: CatalogSortOption) => {
    setSort(nextSort);
    setDirection(DEFAULT_SORT_DIRECTION[nextSort]);
    resetPage();
  };

  const toggleDirection = () => {
    setDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    resetPage();
  };

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages || page === safePage) return;
    setCurrentPage(page);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-5">
      <div className="w-full min-w-0 rounded-2xl border border-border bg-surface p-3.5 md:p-5">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
            <div className="relative min-w-0 flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-55"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Buscar cordas por nome, marca, núcleo ou característica"
                placeholder="Buscar por nome, marca, núcleo ou característica..."
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  resetPage();
                }}
                className="min-h-11 w-full rounded-xl border border-border bg-background pl-10 pr-9 py-2.5 text-sm outline-none transition-colors focus:border-neon"
              />
              {query.trim() !== '' && (
                <button
                  type="button"
                  aria-label="Limpar busca"
                  onClick={() => {
                    setQuery('');
                    resetPage();
                  }}
                  className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full opacity-70 transition hover:bg-surface hover:opacity-100"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <Link
              href={withMusicInstrumentHref('/guia-de-cordas?tab=cordas', selectedInstrument)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-neon px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90 dark:text-slate-950"
            >
              <ScatterChart className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Ver no Gráfico ({selectedInstrumentMeta.shortLabel})</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          {selectedInstrument !== 'violino' && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-neon/35 bg-neon/10 px-3.5 py-2.5 text-xs text-foreground">
              <span>
                Este catálogo exibe a base técnica de <strong>cordas de violino</strong>. Seu instrumento ativo é{' '}
                <strong>{selectedInstrumentMeta.label}</strong>.
              </span>
              <Link
                href={withMusicInstrumentHref('/guia-de-cordas?tab=cordas', selectedInstrument)}
                className="font-bold text-neon hover:underline"
              >
                Abrir gráfico de {selectedInstrumentMeta.label}
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-bold uppercase tracking-wide opacity-65">Núcleo</span>
              <select
                value={coreMaterial}
                onChange={(event) => {
                  setCoreMaterial(event.target.value);
                  resetPage();
                }}
                className="min-h-10 rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-neon"
              >
                <option value="">Todos os núcleos</option>
                {materialOptions.map((material) => (
                  <option key={material} value={material}>
                    {material}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-bold uppercase tracking-wide opacity-65">Nível</span>
              <select
                value={qualityLevel}
                onChange={(event) => {
                  setQualityLevel(event.target.value);
                  resetPage();
                }}
                className="min-h-10 rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-neon"
              >
                <option value="">Todos os níveis</option>
                {qualityOptions.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-bold uppercase tracking-wide opacity-65">Preço mín. (R$)</span>
              <input
                type="number"
                min={0}
                step="10"
                inputMode="decimal"
                placeholder="0"
                value={minPrice}
                onChange={(event) => {
                  setMinPrice(event.target.value);
                  resetPage();
                }}
                className="min-h-10 rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-neon"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-bold uppercase tracking-wide opacity-65">Preço máx. (R$)</span>
              <input
                type="number"
                min={0}
                step="10"
                inputMode="decimal"
                placeholder="Sem limite"
                value={maxPrice}
                onChange={(event) => {
                  setMaxPrice(event.target.value);
                  resetPage();
                }}
                className="min-h-10 rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-neon"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-bold uppercase tracking-wide opacity-65">Ordenar por</span>
              <select
                value={sort}
                onChange={(event) => handleSortChange(event.target.value as CatalogSortOption)}
                className="min-h-10 rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-neon"
              >
                {(Object.keys(SORT_LABELS) as CatalogSortOption[]).map((key) => (
                  <option key={key} value={key}>
                    {SORT_LABELS[key]}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-bold uppercase tracking-wide opacity-65">Direção</span>
              <button
                type="button"
                onClick={toggleDirection}
                aria-label={`Alternar direção da ordenação. Atual: ${direction === 'asc' ? 'crescente' : 'decrescente'}`}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-sm font-semibold transition-colors hover:border-neon hover:text-neon"
              >
                {direction === 'asc' ? (
                  <>
                    <ArrowUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Crescente</span>
                  </>
                ) : (
                  <>
                    <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Decrescente</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border/70 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSavedOnly((prev) => !prev);
                  resetPage();
                }}
                aria-pressed={savedOnly}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  savedOnly
                    ? 'border-neon bg-neon/15 text-neon'
                    : 'border-border bg-background hover:border-neon hover:text-neon'
                }`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${savedOnly ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                <span>Salvas ({hydrated ? savedCount : 0})</span>
              </button>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-bold transition-colors hover:border-neon hover:text-neon"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Limpar filtros</span>
                </button>
              )}

              <span className="px-1 text-xs opacity-70">
                {filteredAndSorted.length}{' '}
                {filteredAndSorted.length === 1 ? 'corda encontrada' : 'cordas encontradas'}
              </span>
            </div>

            <label className="flex items-center gap-2 text-xs font-medium opacity-80">
              <span>Por página</span>
              <select
                value={perPage}
                onChange={(event) => {
                  setPerPage(Number(event.target.value));
                  resetPage();
                }}
                className="min-h-9 rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-semibold outline-none focus:border-neon"
              >
                <option value={12}>12</option>
                <option value={24}>24</option>
                <option value={48}>48</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      <section className="flex flex-1 flex-col gap-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {pageItems.map((item) => {
            const saved = hydrated && isSaved(item.id);
            const scoreValue = parseCommunityScore(item.communityScore);
            const canonicalCore = normalizeStringCoreCategory(item.coreMaterial);
            const thumbnailUrl = resolveStringPackImageUrl(item.name, 'violino');
            return (
              <article
                key={item.id}
                role="link"
                tabIndex={0}
                onClick={(event) => {
                  if ((event.target as HTMLElement).closest('a, button')) return;
                  router.push(`/catalogo/${item.id}`);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    router.push(`/catalogo/${item.id}`);
                  }
                }}
                className="flex cursor-pointer flex-col gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-neon"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <img
                      src={thumbnailUrl}
                      alt={item.name}
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-lg border border-border bg-white p-0.5 object-contain"
                    />
                    <div className="min-w-0">
                      <h3 className="font-playfair text-lg font-bold leading-snug">
                        <Link href={`/catalogo/${item.id}`} className="transition-colors hover:text-neon">
                          {item.name}
                        </Link>
                      </h3>
                      <p className="mt-1 text-xs opacity-70">{canonicalCore}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSaved(item.id)}
                    aria-pressed={saved}
                    aria-label={saved ? `Remover ${item.name} das salvas` : `Salvar ${item.name}`}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold transition-colors ${
                      saved
                        ? 'border-neon bg-neon/15 text-neon'
                        : 'border-border bg-background opacity-80 hover:border-neon hover:text-neon hover:opacity-100'
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{saved ? 'Salva' : 'Salvar'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs opacity-85">
                  <span>Nível: {item.qualityLevel || 'N/A'}</span>
                  <span className="text-right font-semibold">
                    Nota: {scoreValue !== null ? scoreValue.toFixed(1) : 'N/A'}
                  </span>
                  {item.projection && <span>Projeção: {item.projection}</span>}
                  {item.durability && (
                    <span className="text-right">Durabilidade: {item.durability}</span>
                  )}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/60 pt-3">
                  <div className="text-base font-bold text-neon">
                    {formatStringPrice(item)}
                  </div>
                  <AffiliateLinks links={item.affiliateLinks} productName={item.name} variant="compact" />
                </div>
              </article>
            );
          })}

          {pageItems.length === 0 && (
            <div className="col-span-full rounded-xl border border-dashed border-border bg-surface/50 px-6 py-10 text-center">
              <p className="text-sm opacity-75">
                {savedOnly
                  ? 'Nenhuma corda salva corresponde aos filtros atuais.'
                  : 'Nenhuma corda encontrada para estes filtros.'}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-bold transition hover:border-neon hover:text-neon"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Limpar filtros</span>
                </button>
              )}
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <nav className="flex items-center justify-center gap-4" aria-label="Paginação do catálogo">
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage <= 1}
              className="inline-flex items-center gap-1 rounded-md border border-border px-4 py-2 text-sm font-bold transition-all hover:border-neon hover:text-neon disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Anterior</span>
            </button>
            <span className="text-sm opacity-70">
              Página {safePage} de {totalPages}
            </span>
            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage >= totalPages}
              className="inline-flex items-center gap-1 rounded-md border border-border px-4 py-2 text-sm font-bold transition-all hover:border-neon hover:text-neon disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Próxima</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </section>
    </div>
  );
}
