'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRightLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Droplets,
  ExternalLink,
  Layers,
  List,
  RotateCcw,
  ScatterChart,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type { MusicStoreLink, StoreKey } from '@/lib/music-affiliate-links';
import {
  BRIDGE_CHART_ITEMS,
  EQUIPMENT_CHART_ITEMS,
  NON_VIOLIN_STRINGS,
  parseViolinCatalogToChartItems,
  ROSIN_CHART_ITEMS,
  type MusicEquipmentTab,
  type SoundChartItem,
  type StringInstrumentTab,
} from '@/lib/music-sound-charts-data';

export type ViolinCatalogRowInput = {
  id: string;
  name: string;
  realPrice?: string | number | null;
  priceMin?: string | number | null;
  priceMax?: string | number | null;
  coreMaterial?: string | null;
  soundColor?: string | null;
  projection?: string | null;
  qualityLevel?: string | null;
  responseSpeed?: string | null;
  durability?: string | null;
  climateSensitivity?: string | null;
  affiliateLinks?: Record<string, string> | null;
};

export type SoundChartStudioProps = {
  violinStrings: ReadonlyArray<ViolinCatalogRowInput>;
};

type InstrumentFilter = StringInstrumentTab | 'todos';
type PricePresetKey = 'all' | 'under150' | '150to400' | '400to800' | 'over800';
type ViewMode = 'split' | 'list';
type LevelFilter = 'todos' | SoundChartItem['level'];

const EQUIPMENT_TABS: ReadonlyArray<{
  key: MusicEquipmentTab;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    key: 'cordas',
    label: 'Cordas',
    shortLabel: 'Cordas',
    description: 'Violino, viola, violoncelo, contrabaixo e violino elétrico.',
  },
  {
    key: 'breus',
    label: 'Breus (Resinas)',
    shortLabel: 'Breus',
    description: 'Aderência, poeira, resposta ao arco e temperatura sonora.',
  },
  {
    key: 'cavaletes',
    label: 'Cavaletes',
    shortLabel: 'Cavaletes',
    description: 'Densidade de bordo, corte de estúdio e projeção de palco.',
  },
  {
    key: 'equipamentos',
    label: 'Equipamentos',
    shortLabel: 'Equipamentos',
    description: 'Arcos, espaleiras, queixeiras, estojos e acessórios essenciais.',
  },
];

const INSTRUMENT_LABELS: Record<InstrumentFilter, string> = {
  todos: 'Todos',
  violino: 'Violino',
  viola: 'Viola',
  cello: 'Violoncelo',
  contrabaixo: 'Contrabaixo',
  'violino-eletrico': 'Violino Elétrico',
};

const INSTRUMENT_SUBTABS: Record<MusicEquipmentTab, ReadonlyArray<InstrumentFilter>> = {
  cordas: ['violino', 'viola', 'cello', 'contrabaixo', 'violino-eletrico'],
  breus: ['todos', 'violino', 'viola', 'cello'],
  cavaletes: ['todos', 'violino', 'viola', 'cello'],
  equipamentos: ['todos', 'violino', 'viola', 'cello', 'violino-eletrico'],
};

const AXIS_CONFIG: Record<
  MusicEquipmentTab,
  {
    xLeft: string;
    xRight: string;
    yBottom: string;
    yTop: string;
    xMetricLabel: string;
    yMetricLabel: string;
    qTopLeft: string;
    qTopRight: string;
    qBottomLeft: string;
    qBottomRight: string;
  }
> = {
  cordas: {
    xLeft: 'Quente / Escuro',
    xRight: 'Brilhante / Aberto',
    yBottom: 'Complexo / Harmônicos',
    yTop: 'Focado / Direto',
    xMetricLabel: 'Timbre / Brilho',
    yMetricLabel: 'Foco / Projeção',
    qTopLeft: 'Quente e Focado',
    qTopRight: 'Brilhante e Focado',
    qBottomLeft: 'Quente e Complexo',
    qBottomRight: 'Brilhante e Complexo',
  },
  breus: {
    xLeft: 'Aderência Suave',
    xRight: 'Aderência Forte',
    yBottom: 'Som Limpo / Seco',
    yTop: 'Som Encorpado / Quente',
    xMetricLabel: 'Aderência',
    yMetricLabel: 'Corpo do Som',
    qTopLeft: 'Suave e Encorpado',
    qTopRight: 'Forte e Encorpado',
    qBottomLeft: 'Suave e Limpo',
    qBottomRight: 'Forte e Limpo',
  },
  cavaletes: {
    xLeft: 'Madeira Macia (Quente)',
    xRight: 'Madeira Densa (Brilhante)',
    yBottom: 'Estudo / Equilíbrio',
    yTop: 'Solista / Alta Projeção',
    xMetricLabel: 'Densidade / Brilho',
    yMetricLabel: 'Projeção',
    qTopLeft: 'Macio e Solista',
    qTopRight: 'Denso e Solista',
    qBottomLeft: 'Macio e Equilibrado',
    qBottomRight: 'Denso e Equilibrado',
  },
  equipamentos: {
    xLeft: 'Timbre Quente / Orgânico',
    xRight: 'Timbre Brilhante / Definido',
    yBottom: 'Estudo / Prático',
    yTop: 'Palco / Profissional',
    xMetricLabel: 'Timbre / Definição',
    yMetricLabel: 'Nível de Palco',
    qTopLeft: 'Orgânico e Palco',
    qTopRight: 'Definido e Palco',
    qBottomLeft: 'Orgânico e Estudo',
    qBottomRight: 'Definido e Estudo',
  },
};

const PRICE_PRESETS: ReadonlyArray<{
  key: PricePresetKey;
  label: string;
  min?: number;
  max?: number;
}> = [
  { key: 'all', label: 'Todos' },
  { key: 'under150', label: 'Até R$ 150', max: 150 },
  { key: '150to400', label: 'R$ 150–400', min: 150, max: 400 },
  { key: '400to800', label: 'R$ 400–800', min: 400, max: 800 },
  { key: 'over800', label: 'Acima de R$ 800', min: 800 },
];

const LEVEL_OPTIONS: ReadonlyArray<{ value: LevelFilter; label: string }> = [
  { value: 'todos', label: 'Todos os níveis' },
  { value: 'Estudante', label: 'Estudante' },
  { value: 'Intermediário', label: 'Intermediário' },
  { value: 'Profissional', label: 'Profissional' },
  { value: 'Solista', label: 'Solista' },
];

const STORE_ORDER: ReadonlyArray<{ key: StoreKey; fallbackLabel: string }> = [
  { key: 'amazon', fallbackLabel: 'Amazon Brasil' },
  { key: 'mercado_livre', fallbackLabel: 'Mercado Livre' },
  { key: 'shopee', fallbackLabel: 'Shopee Brasil' },
  { key: 'ebay', fallbackLabel: 'eBay' },
];

type LegendCategory = {
  id: string;
  label: string;
  color: string;
};

const STRING_CATEGORY_PALETTE = {
  sintetico: { id: 'sintetico', label: 'Núcleo Sintético', color: '#38bdf8' },
  aco: { id: 'aco', label: 'Núcleo de Aço', color: '#f97316' },
  tripa: { id: 'tripa', label: 'Tripa / Natural', color: '#eab308' },
  composto: { id: 'composto', label: 'Híbrido / Outro', color: '#a78bfa' },
} as const;

const LEVEL_PALETTE: Record<SoundChartItem['level'], LegendCategory> = {
  Estudante: { id: 'Estudante', label: 'Estudante', color: '#22c55e' },
  Intermediário: { id: 'Intermediário', label: 'Intermediário', color: '#38bdf8' },
  Profissional: { id: 'Profissional', label: 'Profissional', color: '#f97316' },
  Solista: { id: 'Solista', label: 'Solista', color: '#f43f5e' },
};

const BRL_FORMATTER = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
});

function formatPriceRange(min: number, max: number): string {
  const safeMin = Number.isFinite(min) ? Math.max(0, min) : 0;
  const safeMax = Number.isFinite(max) ? Math.max(safeMin, max) : safeMin;
  if (safeMin === 0 && safeMax === 0) return 'Consulte lojas';
  if (Math.round(safeMin) === Math.round(safeMax)) {
    return BRL_FORMATTER.format(safeMin);
  }
  return `${BRL_FORMATTER.format(safeMin)} – ${BRL_FORMATTER.format(safeMax)}`;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function resolveDotStyle(item: SoundChartItem): LegendCategory {
  if (item.tab === 'cordas') {
    const normalized = item.coreOrMaterial.toLowerCase();
    if (normalized.includes('tripa') || normalized.includes('gut')) {
      return STRING_CATEGORY_PALETTE.tripa;
    }
    if (
      normalized.includes('aço') ||
      normalized.includes('aco') ||
      normalized.includes('steel') ||
      normalized.includes('cromo') ||
      normalized.includes('tungst')
    ) {
      return STRING_CATEGORY_PALETTE.aco;
    }
    if (
      normalized.includes('sint') ||
      normalized.includes('perlon') ||
      normalized.includes('nylon') ||
      normalized.includes('comp')
    ) {
      return STRING_CATEGORY_PALETTE.sintetico;
    }
    return STRING_CATEGORY_PALETTE.composto;
  }
  return LEVEL_PALETTE[item.level] ?? LEVEL_PALETTE.Intermediário;
}

type PositionedChartItem = {
  item: SoundChartItem;
  plotX: number; // 4..96%
  plotY: number; // 4..96% (already inverted for CSS top)
  color: string;
  categoryLabel: string;
};

/**
 * Resolve overlaps deterministically so stacked models remain clickable.
 */
function layoutChartDots(items: ReadonlyArray<SoundChartItem>): PositionedChartItem[] {
  const placed: PositionedChartItem[] = [];
  const sorted = [...items].sort((a, b) => a.id.localeCompare(b.id));
  const minDist = 3.8;
  const maxRings = 4;

  for (const item of sorted) {
    const baseLeft = clamp(item.x, 5, 95);
    const baseTop = clamp(100 - item.y, 5, 95);
    let bestX = baseLeft;
    let bestY = baseTop;
    let found = false;

    const hasCollision = (cx: number, cy: number) =>
      placed.some((p) => {
        const dx = p.plotX - cx;
        const dy = p.plotY - cy;
        return dx * dx + dy * dy < minDist * minDist;
      });

    if (!hasCollision(baseLeft, baseTop)) {
      found = true;
    } else {
      // Deterministic golden-angle spiral offset from the true acoustic coordinate
      for (let ring = 1; ring <= maxRings && !found; ring++) {
        const radius = ring * 2.55;
        const steps = 6 + ring * 3;
        for (let step = 0; step < steps; step++) {
          const angle = (step * 2 * Math.PI) / steps + ring * 0.45;
          const candidateX = clamp(baseLeft + Math.cos(angle) * radius, 4, 96);
          const candidateY = clamp(baseTop + Math.sin(angle) * radius, 4, 96);
          if (!hasCollision(candidateX, candidateY)) {
            bestX = candidateX;
            bestY = candidateY;
            found = true;
            break;
          }
        }
      }
      if (!found) {
        // Stable micro-jitter so overlapping dots stay visually distinct
        let hash = 0;
        for (let i = 0; i < item.id.length; i++) {
          hash = (hash * 31 + item.id.charCodeAt(i)) | 0;
        }
        const angle = (Math.abs(hash) % 360) * (Math.PI / 180);
        bestX = clamp(baseLeft + Math.cos(angle) * 2.2, 4, 96);
        bestY = clamp(baseTop + Math.sin(angle) * 2.2, 4, 96);
      }
    }

    const style = resolveDotStyle(item);
    placed.push({
      item,
      plotX: bestX,
      plotY: bestY,
      color: style.color,
      categoryLabel: style.label,
    });
  }

  return placed;
}

function getOrderedStores(stores: ReadonlyArray<MusicStoreLink>): MusicStoreLink[] {
  const byKey = new Map<StoreKey, MusicStoreLink>();
  for (const s of stores) {
    byKey.set(s.store, s);
  }
  const ordered: MusicStoreLink[] = [];
  for (const entry of STORE_ORDER) {
    const found = byKey.get(entry.key);
    if (found) {
      ordered.push(found);
    }
  }
  // Keep any unexpected extra key defensively while avoiding duplicates
  for (const s of stores) {
    if (!ordered.some((o) => o.store === s.store)) {
      ordered.push(s);
    }
  }
  return ordered;
}

function climateBadgeClasses(stability: SoundChartItem['climateStability']): string {
  if (stability === 'Alta') {
    return 'border-emerald-500/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300';
  }
  if (stability === 'Média') {
    return 'border-amber-500/40 bg-amber-500/15 text-amber-800 dark:text-amber-300';
  }
  return 'border-rose-500/40 bg-rose-500/15 text-rose-800 dark:text-rose-300';
}

export function SoundChartStudio({ violinStrings }: SoundChartStudioProps) {
  const allItems = useMemo<SoundChartItem[]>(() => {
    const parsedViolins = parseViolinCatalogToChartItems(violinStrings);
    return [
      ...parsedViolins,
      ...NON_VIOLIN_STRINGS,
      ...ROSIN_CHART_ITEMS,
      ...BRIDGE_CHART_ITEMS,
      ...EQUIPMENT_CHART_ITEMS,
    ];
  }, [violinStrings]);

  const tabCounts = useMemo<Record<MusicEquipmentTab, number>>(() => {
    const counts: Record<MusicEquipmentTab, number> = {
      cordas: 0,
      breus: 0,
      cavaletes: 0,
      equipamentos: 0,
    };
    for (const item of allItems) {
      counts[item.tab] += 1;
    }
    return counts;
  }, [allItems]);

  const [activeTab, setActiveTab] = useState<MusicEquipmentTab>('cordas');
  const [activeInstrument, setActiveInstrument] = useState<InstrumentFilter>('violino');
  const [searchQuery, setSearchQuery] = useState('');
  const [pricePreset, setPricePreset] = useState<PricePresetKey>('all');
  const [sliderMaxPrice, setSliderMaxPrice] = useState<number | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<string>('todos');
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>('todos');
  const [selectedBrand, setSelectedBrand] = useState<string>('todos');
  const [onlyHighClimate, setOnlyHighClimate] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<SoundChartItem | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareExpanded, setCompareExpanded] = useState(false);
  const [compareLimitNotice, setCompareLimitNotice] = useState(false);
  const dialogCloseRef = useRef<HTMLButtonElement | null>(null);

  // Close modal with Escape key and lock background scroll while open
  useEffect(() => {
    if (!selectedItem) return;
    dialogCloseRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem]);

  // Clear comparison limit feedback after 3s
  useEffect(() => {
    if (!compareLimitNotice) return;
    const timer = window.setTimeout(() => setCompareLimitNotice(false), 3000);
    return () => window.clearTimeout(timer);
  }, [compareLimitNotice]);

  // Items matching the current primary tab + instrument sub-tab
  const scopedItems = useMemo(() => {
    return allItems.filter((item) => {
      if (item.tab !== activeTab) return false;
      if (activeInstrument === 'todos') return true;
      return item.instrument === activeInstrument || item.instruments.includes(activeInstrument);
    });
  }, [allItems, activeTab, activeInstrument]);

  const maxCatalogPrice = useMemo(() => {
    let highest = 1000;
    for (const item of scopedItems) {
      if (item.priceMax > highest) highest = item.priceMax;
    }
    return Math.ceil(highest / 100) * 100;
  }, [scopedItems]);

  const effectiveSliderMax =
    sliderMaxPrice === null ? maxCatalogPrice : Math.min(sliderMaxPrice, maxCatalogPrice);

  const availableMaterials = useMemo(() => {
    const set = new Set<string>();
    for (const item of scopedItems) {
      if (item.coreOrMaterial.trim()) set.add(item.coreOrMaterial.trim());
    }
    return [...set].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [scopedItems]);

  const availableBrands = useMemo(() => {
    const set = new Set<string>();
    for (const item of scopedItems) {
      if (item.brand.trim()) set.add(item.brand.trim());
    }
    return [...set].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [scopedItems]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const preset = PRICE_PRESETS.find((p) => p.key === pricePreset);

    return scopedItems.filter((item) => {
      if (normalizedQuery) {
        const haystack =
          `${item.name} ${item.brand} ${item.coreOrMaterial} ${item.summary}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      if (selectedMaterial !== 'todos' && item.coreOrMaterial.trim() !== selectedMaterial) {
        return false;
      }

      if (selectedLevel !== 'todos' && item.level !== selectedLevel) {
        return false;
      }

      if (selectedBrand !== 'todos' && item.brand.trim() !== selectedBrand) {
        return false;
      }

      if (onlyHighClimate && item.climateStability !== 'Alta') {
        return false;
      }

      // Price preset overlap filter
      if (preset && preset.key !== 'all') {
        if (preset.key === 'under150' && item.priceMin > 150) return false;
        if (preset.key === '150to400' && (item.priceMax < 150 || item.priceMin > 400)) return false;
        if (preset.key === '400to800' && (item.priceMax < 400 || item.priceMin > 800)) return false;
        if (preset.key === 'over800' && item.priceMax <= 800) return false;
      }

      // Slider upper bound filter (only applied when user moves it below max)
      if (sliderMaxPrice !== null && sliderMaxPrice < maxCatalogPrice) {
        if (item.priceMin > sliderMaxPrice) return false;
      }

      return true;
    });
  }, [
    scopedItems,
    searchQuery,
    pricePreset,
    selectedMaterial,
    selectedLevel,
    selectedBrand,
    onlyHighClimate,
    sliderMaxPrice,
    maxCatalogPrice,
  ]);

  const plottedDots = useMemo(() => layoutChartDots(filteredItems), [filteredItems]);

  const activeLegend = useMemo<LegendCategory[]>(() => {
    const seen = new Map<string, LegendCategory>();
    for (const dot of plottedDots) {
      const style = resolveDotStyle(dot.item);
      if (!seen.has(style.id)) {
        seen.set(style.id, style);
      }
    }
    return [...seen.values()];
  }, [plottedDots]);

  const compareItems = useMemo(() => {
    const byId = new Map(allItems.map((item) => [item.id, item]));
    return compareIds
      .map((id) => byId.get(id))
      .filter((item): item is SoundChartItem => Boolean(item));
  }, [allItems, compareIds]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    pricePreset !== 'all' ||
    (sliderMaxPrice !== null && sliderMaxPrice < maxCatalogPrice) ||
    selectedMaterial !== 'todos' ||
    selectedLevel !== 'todos' ||
    selectedBrand !== 'todos' ||
    onlyHighClimate;

  const axis = AXIS_CONFIG[activeTab];
  const subtabs = INSTRUMENT_SUBTABS[activeTab];

  function handleTabChange(nextTab: MusicEquipmentTab) {
    setActiveTab(nextTab);
    setActiveInstrument(nextTab === 'cordas' ? 'violino' : 'todos');
    setSelectedMaterial('todos');
    setSelectedBrand('todos');
    setSliderMaxPrice(null);
    setPricePreset('all');
    setHoveredItemId(null);
  }

  function handleInstrumentChange(nextInstrument: InstrumentFilter) {
    setActiveInstrument(nextInstrument);
    setSelectedMaterial('todos');
    setSelectedBrand('todos');
    setSliderMaxPrice(null);
    setHoveredItemId(null);
  }

  function handleResetFilters() {
    setSearchQuery('');
    setPricePreset('all');
    setSliderMaxPrice(null);
    setSelectedMaterial('todos');
    setSelectedLevel('todos');
    setSelectedBrand('todos');
    setOnlyHighClimate(false);
  }

  function toggleCompare(itemId: string) {
    setCompareIds((prev) => {
      if (prev.includes(itemId)) {
        const next = prev.filter((id) => id !== itemId);
        if (next.length === 0) setCompareExpanded(false);
        return next;
      }
      if (prev.length >= 3) {
        setCompareLimitNotice(true);
        return prev;
      }
      return [...prev, itemId];
    });
  }

  return (
    <section
      aria-label="Estúdio interativo de mapas de timbre"
      className="flex flex-col gap-6 pb-24"
    >
      {/* Primary Equipment Tabs */}
      <div className="rounded-2xl border border-border bg-surface p-3 md:p-4">
        <div
          role="tablist"
          aria-label="Categorias de equipamentos"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2"
        >
          {EQUIPMENT_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab.key)}
                className={`group flex flex-col items-start gap-1 rounded-xl border px-3.5 py-3 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'border-neon bg-neon text-white dark:text-slate-950 shadow-sm'
                    : 'border-border bg-background/60 text-foreground hover:border-neon/70'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-playfair text-sm md:text-base font-bold leading-tight">
                    <span className="sm:hidden">{tab.shortLabel}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                      isActive
                        ? 'bg-white/20 text-white dark:bg-slate-950/15 dark:text-slate-950'
                        : 'bg-surface border border-border text-neon'
                    }`}
                  >
                    {tabCounts[tab.key]}
                  </span>
                </div>
                <span
                  className={`hidden md:block text-[11px] leading-snug line-clamp-1 ${
                    isActive ? 'text-white/90 dark:text-slate-950/80' : 'opacity-70'
                  }`}
                >
                  {tab.description}
                </span>
              </button>
            );
          })}
        </div>

        {/* Instrument Sub-tabs */}
        <div className="mt-3 pt-3 border-t border-border flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-70 mr-1">
            <Layers className="h-3.5 w-3.5 text-neon" aria-hidden="true" />
            Instrumento:
          </span>
          <div role="tablist" aria-label="Filtrar por instrumento" className="flex flex-wrap gap-1.5">
            {subtabs.map((instrument) => {
              const isSelected = activeInstrument === instrument;
              return (
                <button
                  key={instrument}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleInstrumentChange(instrument)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-neon bg-neon/15 text-neon font-bold'
                      : 'border-border bg-background/50 text-foreground/80 hover:border-neon/60 hover:text-foreground'
                  }`}
                >
                  {INSTRUMENT_LABELS[instrument]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fiddlershop-inspired Filter Bar */}
      <div className="rounded-2xl border border-border bg-surface p-4 md:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-neon" aria-hidden="true" />
            <h2 className="font-playfair text-lg font-bold text-foreground">
              Filtros Inteligentes
            </h2>
            <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-bold text-neon tabular-nums">
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'itens'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* View Mode Toggle */}
            <div
              role="group"
              aria-label="Modo de visualização"
              className="inline-flex rounded-lg border border-border bg-background p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'split'
                    ? 'bg-neon text-white dark:text-slate-950'
                    : 'text-foreground/80 hover:text-foreground'
                }`}
              >
                <ScatterChart className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mapa 2D + Lista</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-neon text-white dark:text-slate-950'
                    : 'text-foreground/80 hover:text-foreground'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Somente Lista</span>
              </button>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-neon hover:text-neon transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {/* Search + Dropdown Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <label className="relative flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
              Busca rápida
            </span>
            <span className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-55"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar modelo ou marca..."
                className="w-full rounded-lg border border-border bg-background pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-foreground/45 focus:border-neon focus:outline-none"
              />
            </span>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
              Material / Núcleo
            </span>
            <select
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-neon focus:outline-none"
            >
              <option value="todos">Todos os materiais</option>
              {availableMaterials.map((material) => (
                <option key={material} value={material}>
                  {material}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
              Nível
            </span>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value as LevelFilter)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-neon focus:outline-none"
            >
              {LEVEL_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
              Marca
            </span>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-neon focus:outline-none"
            >
              <option value="todos">Todas as marcas</option>
              {availableBrands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Price Slider + Quick Presets + Climate Toggle */}
        <div className="pt-2 border-t border-border/70 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 min-w-0">
            <div className="flex flex-col gap-1 min-w-[200px] sm:max-w-[260px] flex-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider opacity-70">Preço máximo</span>
                <span className="font-bold text-neon tabular-nums">
                  {effectiveSliderMax >= maxCatalogPrice
                    ? `Até ${BRL_FORMATTER.format(maxCatalogPrice)}+`
                    : `Até ${BRL_FORMATTER.format(effectiveSliderMax)}`}
                </span>
              </div>
              <input
                type="range"
                min={50}
                max={maxCatalogPrice}
                step={50}
                value={effectiveSliderMax}
                aria-label="Filtrar preço máximo em reais"
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setSliderMaxPrice(val >= maxCatalogPrice ? null : val);
                }}
                className="w-full accent-neon cursor-pointer"
              />
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Faixas de preço">
              {PRICE_PRESETS.map((preset) => {
                const isActive = pricePreset === preset.key;
                return (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => {
                      setPricePreset(preset.key);
                      if (preset.key !== 'all') setSliderMaxPrice(null);
                    }}
                    className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'border-neon bg-neon text-white dark:text-slate-950'
                        : 'border-border bg-background/60 text-foreground/85 hover:border-neon/60'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={onlyHighClimate}
            onClick={() => setOnlyHighClimate((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors shrink-0 cursor-pointer ${
              onlyHighClimate
                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                : 'border-border bg-background/60 text-foreground/85 hover:border-neon/60'
            }`}
          >
            <Droplets className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Clima Brasil: alta estabilidade à umidade</span>
            <span
              className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
                onlyHighClimate ? 'bg-emerald-500 justify-end' : 'bg-foreground/25 justify-start'
              }`}
              aria-hidden="true"
            >
              <span className="h-3 w-3 rounded-full bg-white shadow-sm" />
            </span>
          </button>
        </div>
      </div>

      {/* Interactive 2D HTML/SVG Sound Chart */}
      {viewMode === 'split' && (
        <div className="rounded-2xl border border-border bg-surface p-4 md:p-6 space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="font-playfair text-xl md:text-2xl font-bold text-foreground">
                Mapa Acústico 2D — {EQUIPMENT_TABS.find((t) => t.key === activeTab)?.label}
                {activeInstrument !== 'todos' ? ` (${INSTRUMENT_LABELS[activeInstrument]})` : ''}
              </h3>
              <p className="text-xs md:text-sm opacity-75 mt-0.5">
                Clique em qualquer ponto para abrir a ficha acústica e links diretos em 4 lojas.
              </p>
            </div>
            {/* Dynamic Color Legend */}
            {activeLegend.length > 0 && (
              <div
                aria-label="Legenda de cores"
                className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-background/70 px-3 py-2"
              >
                {activeLegend.map((entry) => (
                  <span key={entry.id} className="inline-flex items-center gap-1.5 text-xs font-medium">
                    <span
                      className="h-2.5 w-2.5 rounded-full ring-1 ring-black/20 dark:ring-white/30"
                      style={{ backgroundColor: entry.color }}
                      aria-hidden="true"
                    />
                    {entry.label}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Chart Canvas Wrapper */}
          <div className="flex flex-col gap-2">
            {/* Top Y-Axis Label */}
            <div className="text-center">
              <span className="inline-block rounded-full border border-border bg-background px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-neon">
                {axis.yTop}
              </span>
            </div>

            <div className="grid grid-cols-[1fr] md:grid-cols-[auto_1fr_auto] items-center gap-2">
              {/* Left X-Axis Label (desktop vertical-ish side pill, mobile top-bar below) */}
              <div className="hidden md:flex justify-center">
                <span className="w-28 text-center rounded-lg border border-border bg-background px-2 py-1 text-[11px] font-bold uppercase tracking-wider opacity-80 leading-tight">
                  {axis.xLeft}
                </span>
              </div>

              {/* Interactive Quadrant Surface */}
              <div
                className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] min-h-[300px] max-h-[540px] rounded-xl border border-border bg-background overflow-hidden select-none"
                role="region"
                aria-label={`Mapa 2D comparando ${axis.xLeft} até ${axis.xRight} no eixo horizontal, e ${axis.yBottom} até ${axis.yTop} no eixo vertical`}
              >
                {/* Crisp SVG Grid + Soft Radial Tint */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="nklSoundChartGlow" cx="50%" cy="50%" r="55%">
                      <stop offset="0%" stopColor="var(--neon)" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="var(--neon)" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect x="0" y="0" width="100" height="100" fill="url(#nklSoundChartGlow)" />
                  {/* Subtle minor grid */}
                  {[25, 75].map((pos) => (
                    <g key={pos}>
                      <line
                        x1={pos}
                        y1={0}
                        x2={pos}
                        y2={100}
                        stroke="currentColor"
                        strokeOpacity="0.09"
                        strokeWidth="0.3"
                        strokeDasharray="1.5 1.5"
                      />
                      <line
                        x1={0}
                        y1={pos}
                        x2={100}
                        y2={pos}
                        stroke="currentColor"
                        strokeOpacity="0.09"
                        strokeWidth="0.3"
                        strokeDasharray="1.5 1.5"
                      />
                    </g>
                  ))}
                  {/* Main quadrant crosshair */}
                  <line
                    x1={50}
                    y1={0}
                    x2={50}
                    y2={100}
                    stroke="var(--neon)"
                    strokeOpacity="0.35"
                    strokeWidth="0.45"
                  />
                  <line
                    x1={0}
                    y1={50}
                    x2={100}
                    y2={50}
                    stroke="var(--neon)"
                    strokeOpacity="0.35"
                    strokeWidth="0.45"
                  />
                  {/* Concentric target rings */}
                  <circle
                    cx={50}
                    cy={50}
                    r={22}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.08"
                    strokeWidth="0.35"
                  />
                  <circle
                    cx={50}
                    cy={50}
                    r={40}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.06"
                    strokeWidth="0.35"
                  />
                </svg>

                {/* Quadrant corner micro-labels */}
                <span className="pointer-events-none absolute left-2.5 top-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wide opacity-50">
                  {axis.qTopLeft}
                </span>
                <span className="pointer-events-none absolute right-2.5 top-2 text-right text-[10px] sm:text-[11px] font-semibold uppercase tracking-wide opacity-50">
                  {axis.qTopRight}
                </span>
                <span className="pointer-events-none absolute left-2.5 bottom-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wide opacity-50">
                  {axis.qBottomLeft}
                </span>
                <span className="pointer-events-none absolute right-2.5 bottom-2 text-right text-[10px] sm:text-[11px] font-semibold uppercase tracking-wide opacity-50">
                  {axis.qBottomRight}
                </span>

                {/* Empty chart overlay */}
                {plottedDots.length === 0 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <p className="font-playfair text-lg font-bold text-foreground">
                      Nenhum modelo encontrado neste recorte
                    </p>
                    <p className="text-sm opacity-75 mt-1 max-w-sm">
                      Ajuste os filtros de preço, material ou busca para visualizar opções no mapa.
                    </p>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-neon px-4 py-2 text-xs font-bold text-white dark:text-slate-950 cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Limpar filtros
                      </button>
                    )}
                  </div>
                )}

                {/* Interactive Model Dots */}
                {plottedDots.map((dot) => {
                  const isHovered = hoveredItemId === dot.item.id;
                  const isPinned = compareIds.includes(dot.item.id);
                  const tooltipRight = dot.plotX > 65;
                  const tooltipBelow = dot.plotY < 26;

                  return (
                    <div
                      key={dot.item.id}
                      style={{ left: `${dot.plotX}%`, top: `${dot.plotY}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                        isHovered ? 'z-30' : isPinned ? 'z-20' : 'z-10'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedItem(dot.item)}
                        onMouseEnter={() => setHoveredItemId(dot.item.id)}
                        onMouseLeave={() =>
                          setHoveredItemId((curr) => (curr === dot.item.id ? null : curr))
                        }
                        onFocus={() => setHoveredItemId(dot.item.id)}
                        onBlur={() =>
                          setHoveredItemId((curr) => (curr === dot.item.id ? null : curr))
                        }
                        aria-label={`${dot.item.name} — ${dot.item.brand}, ${formatPriceRange(
                          dot.item.priceMin,
                          dot.item.priceMax,
                        )}, ${dot.item.coreOrMaterial}. Clique para ver detalhes e 4 lojas.`}
                        className={`relative flex items-center justify-center rounded-full border-2 shadow-sm transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-orange ${
                          isHovered || isPinned
                            ? 'h-5 w-5 scale-125 border-white dark:border-slate-950 shadow-md'
                            : 'h-3.5 w-3.5 sm:h-4 sm:w-4 border-white/90 dark:border-slate-950/90 hover:scale-125'
                        }`}
                        style={{ backgroundColor: dot.color }}
                      >
                        {isPinned && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-white dark:bg-slate-950"
                          />
                        )}
                      </button>

                      {/* Accessible Hover/Focus Tooltip */}
                      {isHovered && (
                        <div
                          role="tooltip"
                          className={`pointer-events-none hidden sm:block absolute w-56 rounded-xl border border-neon/50 bg-surface p-2.5 shadow-lg ${
                            tooltipRight ? 'right-full mr-2.5' : 'left-full ml-2.5'
                          } ${tooltipBelow ? 'top-0' : 'bottom-0'}`}
                        >
                          <p className="font-playfair text-xs sm:text-sm font-bold leading-snug text-foreground">
                            {dot.item.name}
                          </p>
                          <p className="text-[11px] font-semibold text-neon mt-0.5 tabular-nums">
                            {formatPriceRange(dot.item.priceMin, dot.item.priceMax)}
                          </p>
                          <p className="text-[11px] opacity-75 mt-0.5 truncate">
                            {dot.item.brand} · {dot.item.coreOrMaterial}
                          </p>
                          <p className="text-[10px] font-bold uppercase tracking-wider opacity-60 mt-1">
                            Clique para ver 4 lojas
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right X-Axis Label (desktop) */}
              <div className="hidden md:flex justify-center">
                <span className="w-28 text-center rounded-lg border border-border bg-background px-2 py-1 text-[11px] font-bold uppercase tracking-wider opacity-80 leading-tight">
                  {axis.xRight}
                </span>
              </div>
            </div>

            {/* Mobile X-Axis Labels */}
            <div className="flex md:hidden items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider opacity-80">
              <span className="rounded border border-border bg-background px-2 py-0.5">
                {axis.xLeft}
              </span>
              <span className="rounded border border-border bg-background px-2 py-0.5 text-right">
                {axis.xRight}
              </span>
            </div>

            {/* Bottom Y-Axis Label */}
            <div className="text-center">
              <span className="inline-block rounded-full border border-border bg-background px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-neon">
                {axis.yBottom}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Responsive Catalog List View */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-playfair text-xl md:text-2xl font-bold text-foreground">
            Lista Detalhada ({filteredItems.length})
          </h3>
          {compareLimitNotice && (
            <p
              role="status"
              className="rounded-lg border border-orange/50 bg-orange/15 px-3 py-1 text-xs font-bold text-orange"
            >
              Limite atingido: compare até 3 itens por vez.
            </p>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
            <p className="font-playfair text-lg font-bold text-foreground">
              Nenhum resultado para os filtros selecionados
            </p>
            <p className="text-sm opacity-75 mt-1">
              Tente ampliar o preço máximo ou remover algum filtro para explorar todo o acervo.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-neon px-4 py-2 text-xs font-bold text-white dark:text-slate-950 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Resetar filtros
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredItems.map((item) => {
              const dotStyle = resolveDotStyle(item);
              const isPinned = compareIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className={`flex flex-col rounded-2xl border bg-surface p-5 transition-colors ${
                    isPinned ? 'border-neon' : 'border-border hover:border-neon/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/20 dark:ring-white/30"
                          style={{ backgroundColor: dotStyle.color }}
                          aria-hidden="true"
                        />
                        <span className="text-[11px] font-bold uppercase tracking-wider opacity-70 truncate">
                          {item.brand}
                        </span>
                      </div>
                      <h4 className="font-playfair text-lg font-bold leading-snug text-foreground mt-1">
                        {item.name}
                      </h4>
                    </div>
                    <span className="shrink-0 rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-bold text-neon">
                      {item.level}
                    </span>
                  </div>

                  <p className="mt-2 text-xs opacity-75 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>

                  {/* Mini Metadata Badges */}
                  <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                    <span className="rounded-md border border-border bg-background/70 px-2 py-0.5 font-medium">
                      {item.coreOrMaterial}
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-semibold ${climateBadgeClasses(
                        item.climateStability,
                      )}`}
                    >
                      Clima: {item.climateStability}
                    </span>
                  </div>

                  {/* Mini Acoustic Bars */}
                  <div className="mt-3 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="opacity-70">{axis.xMetricLabel}</span>
                      <span className="font-semibold tabular-nums">{Math.round(item.x)}/100</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-background overflow-hidden">
                      <div
                        className="h-full rounded-full bg-neon"
                        style={{ width: `${clamp(item.x, 0, 100)}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] pt-0.5">
                      <span className="opacity-70">{axis.yMetricLabel}</span>
                      <span className="font-semibold tabular-nums">{Math.round(item.y)}/100</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-background overflow-hidden">
                      <div
                        className="h-full rounded-full bg-orange"
                        style={{ width: `${clamp(item.y, 0, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Price + Actions */}
                  <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-border/70">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider opacity-60">
                        Faixa estimada
                      </span>
                      <span className="text-sm font-bold text-neon tabular-nums">
                        {formatPriceRange(item.priceMin, item.priceMax)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleCompare(item.id)}
                        aria-pressed={isPinned}
                        title={
                          isPinned ? 'Remover da comparação' : 'Adicionar à comparação lado a lado'
                        }
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          isPinned
                            ? 'border-neon bg-neon/15 text-neon'
                            : 'border-border bg-background text-foreground hover:border-neon/60'
                        }`}
                      >
                        {isPinned ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowRightLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span className="sr-only sm:not-sr-only">
                          {isPinned ? 'Na lista' : 'Comparar'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="inline-flex items-center gap-1 rounded-lg bg-neon px-3 py-2 text-xs font-bold text-white dark:text-slate-950 transition-opacity hover:opacity-90 cursor-pointer"
                      >
                        Ver 4 lojas
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Purchase & Acoustic Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/75 p-3 sm:p-4 backdrop-blur-xs"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedItem(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sound-chart-modal-title"
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-surface shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-surface/95 px-5 py-4 backdrop-blur-xs">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-neon">
                    {selectedItem.brand}
                  </span>
                  <span className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-bold text-foreground">
                    {selectedItem.level}
                  </span>
                  {selectedItem.instruments.map((inst) => (
                    <span
                      key={inst}
                      className="rounded-md border border-border bg-background/70 px-2 py-0.5 text-[11px] opacity-80"
                    >
                      {INSTRUMENT_LABELS[inst]}
                    </span>
                  ))}
                </div>
                <h3
                  id="sound-chart-modal-title"
                  className="font-playfair text-xl md:text-2xl font-bold leading-snug text-foreground"
                >
                  {selectedItem.name}
                </h3>
              </div>

              <button
                ref={dialogCloseRef}
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Fechar detalhes"
                className="shrink-0 rounded-lg border border-border bg-background p-2 text-foreground hover:border-neon hover:text-neon cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-5">
              {/* Price + Summary */}
              <div className="rounded-xl border border-border bg-background/70 p-4 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider opacity-65">
                    Faixa de preço estimada no Brasil
                  </span>
                  <span className="text-xl font-bold text-neon tabular-nums">
                    {formatPriceRange(selectedItem.priceMin, selectedItem.priceMax)}
                  </span>
                </div>
                <p className="text-sm opacity-85 leading-relaxed">{selectedItem.summary}</p>
              </div>

              {/* Acoustic Bars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-border bg-background/60 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{AXIS_CONFIG[selectedItem.tab].xMetricLabel}</span>
                    <span className="text-neon tabular-nums">{Math.round(selectedItem.x)}/100</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-surface border border-border overflow-hidden">
                    <div
                      className="h-full rounded-full bg-neon"
                      style={{ width: `${clamp(selectedItem.x, 0, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] opacity-65">
                    <span>{AXIS_CONFIG[selectedItem.tab].xLeft}</span>
                    <span className="text-right">{AXIS_CONFIG[selectedItem.tab].xRight}</span>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-background/60 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{AXIS_CONFIG[selectedItem.tab].yMetricLabel}</span>
                    <span className="text-orange tabular-nums">
                      {Math.round(selectedItem.y)}/100
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-surface border border-border overflow-hidden">
                    <div
                      className="h-full rounded-full bg-orange"
                      style={{ width: `${clamp(selectedItem.y, 0, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] opacity-65">
                    <span>{AXIS_CONFIG[selectedItem.tab].yBottom}</span>
                    <span className="text-right">{AXIS_CONFIG[selectedItem.tab].yTop}</span>
                  </div>
                </div>
              </div>

              {/* Technical Specs Grid */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                <div className="rounded-lg border border-border bg-background/50 p-3">
                  <dt className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                    Material
                  </dt>
                  <dd className="font-semibold text-foreground mt-0.5">
                    {selectedItem.coreOrMaterial}
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-background/50 p-3">
                  <dt className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                    Resposta
                  </dt>
                  <dd className="font-semibold text-foreground mt-0.5">
                    {selectedItem.responseSpeed}
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-background/50 p-3">
                  <dt className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                    Durabilidade
                  </dt>
                  <dd className="font-semibold text-foreground mt-0.5">
                    {selectedItem.durability}
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-background/50 p-3">
                  <dt className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                    Clima Brasil
                  </dt>
                  <dd className="mt-1">
                    <span
                      className={`inline-block rounded border px-1.5 py-0.5 text-[11px] font-bold ${climateBadgeClasses(
                        selectedItem.climateStability,
                      )}`}
                    >
                      {selectedItem.climateStability}
                    </span>
                  </dd>
                </div>
              </dl>

              {/* 4-Store Purchase Grid */}
              <div className="space-y-2.5">
                <h4 className="font-playfair text-base font-bold text-foreground">
                  Onde encontrar — 4 lojas
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {getOrderedStores(selectedItem.stores).map((store) => (
                    <a
                      key={store.store}
                      href={store.url}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3 transition-colors hover:border-neon"
                    >
                      <div className="min-w-0">
                        <span className="block text-sm font-bold text-foreground group-hover:text-neon transition-colors truncate">
                          {store.label}
                        </span>
                        <span
                          className={`mt-0.5 inline-block rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            store.isDirectAffiliate
                              ? 'bg-neon/15 text-neon'
                              : 'bg-foreground/10 text-foreground/75'
                          }`}
                        >
                          {store.isDirectAffiliate ? 'Parceiro NKL' : 'Busca direta'}
                        </span>
                      </div>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 opacity-60 group-hover:opacity-100 group-hover:text-neon transition-opacity"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>

              {/* Footer Compare Action */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
                <button
                  type="button"
                  onClick={() => toggleCompare(selectedItem.id)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                    compareIds.includes(selectedItem.id)
                      ? 'border-neon bg-neon/15 text-neon'
                      : 'border-border bg-background text-foreground hover:border-neon'
                  }`}
                >
                  {compareIds.includes(selectedItem.id) ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Remover da comparação
                    </>
                  ) : (
                    <>
                      <ArrowRightLeft className="h-4 w-4" aria-hidden="true" />
                      Comparar lado a lado
                    </>
                  )}
                </button>
                <span className="text-xs opacity-65">
                  Links externos abrem em nova aba. Preços podem variar por loja.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Side-by-Side Comparison Tray (1-3 items) */}
      {compareItems.length > 0 && (
        <aside
          aria-label="Comparação lado a lado"
          className="fixed inset-x-0 bottom-0 z-[90] border-t-2 border-neon bg-surface/98 shadow-2xl backdrop-blur-sm"
        >
          <div className="mx-auto w-full max-w-7xl px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neon shrink-0">
                  <ArrowRightLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Comparar ({compareItems.length}/3):
                </span>
                {compareItems.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-semibold max-w-[190px]"
                  >
                    <span className="truncate">{item.name}</span>
                    <button
                      type="button"
                      onClick={() => toggleCompare(item.id)}
                      aria-label={`Remover ${item.name} da comparação`}
                      className="opacity-65 hover:opacity-100 hover:text-neon cursor-pointer"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setCompareIds([]);
                    setCompareExpanded(false);
                  }}
                  className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-neon cursor-pointer"
                >
                  Limpar
                </button>
                <button
                  type="button"
                  onClick={() => setCompareExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-neon px-3.5 py-1.5 text-xs font-bold text-white dark:text-slate-950 cursor-pointer"
                >
                  {compareExpanded ? (
                    <>
                      Recolher
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Ver tabela
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {compareExpanded && (
              <div className="mt-3 max-h-[55vh] overflow-auto rounded-xl border border-border bg-background">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-border bg-surface">
                      <th className="p-3 font-bold uppercase tracking-wider opacity-70 w-36">
                        Atributo
                      </th>
                      {compareItems.map((item) => (
                        <th key={item.id} className="p-3 font-playfair text-sm font-bold text-foreground">
                          <span className="block text-[10px] font-sans uppercase tracking-wider text-neon">
                            {item.brand}
                          </span>
                          {item.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border/70">
                      <td className="p-3 font-bold opacity-75">Preço estimado</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3 font-bold text-neon tabular-nums">
                          {formatPriceRange(item.priceMin, item.priceMax)}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-border/70">
                      <td className="p-3 font-bold opacity-75">Timbre / Eixo X</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3 tabular-nums">
                          {Math.round(item.x)}/100
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-border/70">
                      <td className="p-3 font-bold opacity-75">Projeção / Eixo Y</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3 tabular-nums">
                          {Math.round(item.y)}/100
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-border/70">
                      <td className="p-3 font-bold opacity-75">Material / Núcleo</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3">
                          {item.coreOrMaterial}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-border/70">
                      <td className="p-3 font-bold opacity-75">Nível</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3">
                          {item.level}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-border/70">
                      <td className="p-3 font-bold opacity-75">Clima Brasil</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3">
                          <span
                            className={`inline-block rounded border px-1.5 py-0.5 text-[11px] font-bold ${climateBadgeClasses(
                              item.climateStability,
                            )}`}
                          >
                            {item.climateStability}
                          </span>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 font-bold opacity-75 align-top">Links diretos</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3 align-top">
                          <div className="flex flex-wrap gap-1.5">
                            {getOrderedStores(item.stores).map((store) => (
                              <a
                                key={store.store}
                                href={store.url}
                                target="_blank"
                                rel="noopener noreferrer sponsored"
                                className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-semibold text-foreground hover:border-neon hover:text-neon"
                              >
                                <span>{store.label}</span>
                                <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                              </a>
                            ))}
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </aside>
      )}
    </section>
  );
}
