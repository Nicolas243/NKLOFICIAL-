'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  ArrowRightLeft,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Droplets,
  Layers,
  LocateFixed,
  Maximize2,
  Minimize2,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  Store,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { MusicStoreLink, StoreKey } from '@/lib/music-affiliate-links';
import {
  BASS_EQUIPMENT_CHART_ITEMS,
  BOW_CHART_ITEMS,
  BRIDGE_CHART_ITEMS,
  CASE_CHART_ITEMS,
  CHINREST_CHART_ITEMS,
  NON_VIOLIN_STRINGS,
  parseViolinCatalogToChartItems,
  RECENT_VIOLIN_STRINGS,
  ROSIN_CHART_ITEMS,
  SHOULDER_REST_CHART_ITEMS,
  VIOLIN_TYPE_CHART_ITEMS,
  type MusicEquipmentTab,
  type SoundChartItem,
  type StringInstrumentTab,
  type VisualShapeKind,
} from '@/lib/music-sound-charts-data';
import { DualRangeSlider } from './dual-range-slider';
import { StoreBrandIcon, StorePurchaseGrid } from './music-store-links';
import { useSavedStrings } from './sortable-specs-table';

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
  communityScore?: string | number | null;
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
type LevelFilter = 'todos' | SoundChartItem['level'];

const CANVAS_W = 1080;
const CANVAS_H = 720;
const TILE_SIZE = 48;
const CANVAS_PAD = 56;
const MIN_CENTER_DIST = 40;
const MIN_ZOOM = 0.45;
const MAX_ZOOM = 2.2;

const USER_RATINGS_STORAGE_KEY = 'nkl_user_music_ratings_v1';
const USER_RATINGS_EVENT = 'nkl:user-music-ratings-changed';
const EMPTY_RATINGS_RAW = '{}';

const EQUIPMENT_TABS: ReadonlyArray<{
  key: MusicEquipmentTab;
  label: string;
  shortLabel: string;
  description: string;
  defaultShape: VisualShapeKind;
}> = [
  {
    key: 'cordas',
    label: 'Cordas',
    shortLabel: 'Cordas',
    description: 'Violino, viola, violoncelo, contrabaixo e violino elétrico.',
    defaultShape: 'pack',
  },
  {
    key: 'breus',
    label: 'Breus',
    shortLabel: 'Breus',
    description: 'Aderência, poeira, resposta ao arco e temperatura sonora.',
    defaultShape: 'rosin',
  },
  {
    key: 'cavaletes',
    label: 'Cavaletes',
    shortLabel: 'Cavaletes',
    description: 'Densidade de bordo, corte de estúdio e projeção de palco.',
    defaultShape: 'bridge',
  },
  {
    key: 'espaleiras',
    label: 'Espaleiras',
    shortLabel: 'Espaleiras',
    description: 'Ergonomia, altura, absorção de vibração e estabilidade.',
    defaultShape: 'shoulder-rest',
  },
  {
    key: 'queixeiras',
    label: 'Queixeiras',
    shortLabel: 'Queixeiras',
    description: 'Formato anatômico, madeira, encaixe lateral ou central.',
    defaultShape: 'chinrest',
  },
  {
    key: 'arcos',
    label: 'Arcos',
    shortLabel: 'Arcos',
    description: 'Carbono, brasil e pernambuco: flexibilidade e projeção.',
    defaultShape: 'bow',
  },
  {
    key: 'estojos',
    label: 'Estojos',
    shortLabel: 'Estojos',
    description: 'Peso, isolamento térmico, higrômetro e proteção de viagem.',
    defaultShape: 'case',
  },
  {
    key: 'tipos-violino',
    label: 'Tipos de Violino',
    shortLabel: 'Violinos',
    description: 'Estudante, intermediário, oficina, luthier e elétrico.',
    defaultShape: 'violin',
  },
  {
    key: 'contrabaixo-equipamentos',
    label: 'Contrabaixo e Equip.',
    shortLabel: 'Contrabaixo',
    description: 'Breus, arcos, captadores, cavaletes e acessórios de baixo.',
    defaultShape: 'bass-gear',
  },
];

const VALID_TAB_KEYS = new Set<MusicEquipmentTab>(EQUIPMENT_TABS.map((t) => t.key));

const INSTRUMENT_LABELS: Record<InstrumentFilter, string> = {
  todos: 'Todos',
  violino: 'Violino',
  viola: 'Viola',
  cello: 'Violoncelo',
  contrabaixo: 'Contrabaixo',
  'violino-eletrico': 'Violino Elétrico',
};

const INSTRUMENT_ORDER: ReadonlyArray<StringInstrumentTab> = [
  'violino',
  'viola',
  'cello',
  'contrabaixo',
  'violino-eletrico',
];

function parseTabParam(raw: string | null): MusicEquipmentTab | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase() as MusicEquipmentTab;
  return VALID_TAB_KEYS.has(normalized) ? normalized : null;
}

function parseInstrumentParam(raw: string | null): InstrumentFilter | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'todos' || normalized === 'all') return 'todos';
  if (normalized === 'violoncelo' || normalized === 'cello') return 'cello';
  if (normalized === 'violino') return 'violino';
  if (normalized === 'viola') return 'viola';
  if (normalized === 'contrabaixo' || normalized === 'baixo') return 'contrabaixo';
  if (normalized === 'violino-eletrico' || normalized === 'eletrico') return 'violino-eletrico';
  return null;
}

function serializeInstrumentParam(value: InstrumentFilter): string {
  return value === 'cello' ? 'violoncelo' : value;
}

type AxisConfig = {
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
};

const AXIS_CONFIG: Record<MusicEquipmentTab, AxisConfig> = {
  cordas: {
    xLeft: 'Quente / Escuro',
    xRight: 'Brilhante / Aberto',
    yBottom: 'Complexo / Harmônicos',
    yTop: 'Limpo / Focado',
    xMetricLabel: 'Timbre / Brilho',
    yMetricLabel: 'Foco / Projeção',
    qTopLeft: 'Quente e Limpo',
    qTopRight: 'Brilhante e Limpo',
    qBottomLeft: 'Quente e Complexo',
    qBottomRight: 'Brilhante e Complexo',
  },
  breus: {
    xLeft: 'Aderência Suave',
    xRight: 'Aderência Forte',
    yBottom: 'Seco / Limpo',
    yTop: 'Encorpado / Quente',
    xMetricLabel: 'Aderência',
    yMetricLabel: 'Corpo do Som',
    qTopLeft: 'Suave e Encorpado',
    qTopRight: 'Forte e Encorpado',
    qBottomLeft: 'Suave e Limpo',
    qBottomRight: 'Forte e Limpo',
  },
  cavaletes: {
    xLeft: 'Bordo Macio (Quente)',
    xRight: 'Bordo Denso (Brilhante)',
    yBottom: 'Estudo / Equilíbrio',
    yTop: 'Solista / Projeção',
    xMetricLabel: 'Densidade / Brilho',
    yMetricLabel: 'Projeção',
    qTopLeft: 'Macio e Solista',
    qTopRight: 'Denso e Solista',
    qBottomLeft: 'Macio e Equilibrado',
    qBottomRight: 'Denso e Equilibrado',
  },
  espaleiras: {
    xLeft: 'Macio / Flexível',
    xRight: 'Firme / Rígido',
    yBottom: 'Clássico / Baixo',
    yTop: 'Ergonômico / Alto',
    xMetricLabel: 'Firmeza / Apoio',
    yMetricLabel: 'Ajuste / Ergonomia',
    qTopLeft: 'Flexível e Ergonômico',
    qTopRight: 'Firme e Ergonômico',
    qBottomLeft: 'Flexível e Clássico',
    qBottomRight: 'Firme e Clássico',
  },
  queixeiras: {
    xLeft: 'Conforto / Orgânico',
    xRight: 'Estabilidade / Firme',
    yBottom: 'Lateral Clássica',
    yTop: 'Central / Moderna',
    xMetricLabel: 'Apoio / Firmeza',
    yMetricLabel: 'Posicionamento',
    qTopLeft: 'Orgânico e Central',
    qTopRight: 'Firme e Central',
    qBottomLeft: 'Orgânico e Lateral',
    qBottomRight: 'Firme e Lateral',
  },
  arcos: {
    xLeft: 'Macio / Ágil',
    xRight: 'Rígido / Potente',
    yBottom: 'Estudante / Prático',
    yTop: 'Mestre / Solista',
    xMetricLabel: 'Rigidez / Ataque',
    yMetricLabel: 'Nível Construtivo',
    qTopLeft: 'Ágil e Solista',
    qTopRight: 'Potente e Solista',
    qBottomLeft: 'Ágil e Estudante',
    qBottomRight: 'Potente e Estudante',
  },
  estojos: {
    xLeft: 'Leve / Compacto',
    xRight: 'Blindado / Máxima Proteção',
    yBottom: 'Essencial / Estudo',
    yTop: 'Viagem / Profissional',
    xMetricLabel: 'Proteção Estrutural',
    yMetricLabel: 'Nível de Viagem',
    qTopLeft: 'Leve para Viagem',
    qTopRight: 'Blindado de Turnê',
    qBottomLeft: 'Compacto de Estudo',
    qBottomRight: 'Robusto de Estudo',
  },
  'tipos-violino': {
    xLeft: 'Doce / Aveludado',
    xRight: 'Aberto / Potente',
    yBottom: 'Estudante / Fábrica',
    yTop: 'Luthier / Solista',
    xMetricLabel: 'Projeção / Abertura',
    yMetricLabel: 'Categoria',
    qTopLeft: 'Doce de Luthier',
    qTopRight: 'Potente de Luthier',
    qBottomLeft: 'Doce de Estudo',
    qBottomRight: 'Aberto de Estudo',
  },
  'contrabaixo-equipamentos': {
    xLeft: 'Orquestral / Profundo',
    xRight: 'Jazz / Definido',
    yBottom: 'Estudo / Prático',
    yTop: 'Palco / Profissional',
    xMetricLabel: 'Definição / Ataque',
    yMetricLabel: 'Nível de Palco',
    qTopLeft: 'Orquestral de Palco',
    qTopRight: 'Definido de Palco',
    qBottomLeft: 'Orquestral de Estudo',
    qBottomRight: 'Definido de Estudo',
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
  sintetico: { id: 'sintetico', label: 'Núcleo Sintético', color: '#2563eb' },
  aco: { id: 'aco', label: 'Núcleo de Aço', color: '#ea580c' },
  tripa: { id: 'tripa', label: 'Tripa / Natural', color: '#ca8a04' },
  composto: { id: 'composto', label: 'Híbrido / Outro', color: '#7c3aed' },
} as const;

const LEVEL_PALETTE: Record<SoundChartItem['level'], LegendCategory> = {
  Estudante: { id: 'Estudante', label: 'Estudante', color: '#16a34a' },
  Intermediário: { id: 'Intermediário', label: 'Intermediário', color: '#0284c7' },
  Profissional: { id: 'Profissional', label: 'Profissional', color: '#ea580c' },
  Solista: { id: 'Solista', label: 'Solista', color: '#be123c' },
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

function matchesPricePreset(item: SoundChartItem, key: PricePresetKey): boolean {
  if (key === 'all') return true;
  if (key === 'under150') return item.priceMin <= 150;
  if (key === '150to400') return item.priceMax >= 150 && item.priceMin <= 400;
  if (key === '400to800') return item.priceMax >= 400 && item.priceMin <= 800;
  return item.priceMax > 800;
}

function getSaveKey(item: SoundChartItem): string {
  return item.catalogId && item.catalogId.trim() !== '' ? item.catalogId.trim() : item.id;
}

function parseCommunityScore(value: string | number | null | undefined): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    return Math.round(value * 10) / 10;
  }
  if (typeof value === 'string') {
    const parsed = Number.parseFloat(value.replace(',', '.'));
    if (Number.isFinite(parsed) && parsed > 0) {
      return Math.round(parsed * 10) / 10;
    }
  }
  return undefined;
}

function deriveShortCode(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9À-ÿ\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && !['de', 'da', 'do', 'e', 'for', 'the'].includes(w.toLowerCase()));
  if (words.length === 0) return 'NKL';
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return (words[0][0] + words[1][0] + (words[2]?.[0] ?? words[1][1] ?? '')).slice(0, 3).toUpperCase();
}

function resolveCategoryStyle(item: SoundChartItem): LegendCategory {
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

function resolveAccentColor(item: SoundChartItem): string {
  if (item.accentColor && item.accentColor.trim() !== '') {
    return item.accentColor.trim();
  }
  return resolveCategoryStyle(item).color;
}

function resolveVisualShape(item: SoundChartItem): VisualShapeKind {
  if (item.visualShape) return item.visualShape;
  const tabMeta = EQUIPMENT_TABS.find((t) => t.key === item.tab);
  return tabMeta?.defaultShape ?? 'pack';
}

function resolveSoundColorLabel(item: SoundChartItem): string {
  if (item.soundColorLabel && item.soundColorLabel.trim() !== '') {
    return item.soundColorLabel.trim();
  }
  const axis = AXIS_CONFIG[item.tab];
  if (item.x >= 50 && item.y >= 50) return axis.qTopRight;
  if (item.x < 50 && item.y >= 50) return axis.qTopLeft;
  if (item.x >= 50 && item.y < 50) return axis.qBottomRight;
  return axis.qBottomLeft;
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

/* -------------------------------------------------------------------------- */
/* Personal 0-10 ratings store (localStorage: nkl_user_music_ratings_v1)       */
/* -------------------------------------------------------------------------- */

function subscribeUserRatings(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === USER_RATINGS_STORAGE_KEY) {
      callback();
    }
  };
  const handleCustom = () => callback();
  window.addEventListener('storage', handleStorage);
  window.addEventListener(USER_RATINGS_EVENT, handleCustom);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(USER_RATINGS_EVENT, handleCustom);
  };
}

function getUserRatingsSnapshot(): string {
  if (typeof window === 'undefined') return EMPTY_RATINGS_RAW;
  try {
    return window.localStorage.getItem(USER_RATINGS_STORAGE_KEY) ?? EMPTY_RATINGS_RAW;
  } catch {
    return EMPTY_RATINGS_RAW;
  }
}

function getUserRatingsServerSnapshot(): string {
  return EMPTY_RATINGS_RAW;
}

function parseRatingsMap(raw: string): Record<string, number> {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const result: Record<string, number> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 10) {
        result[key] = Math.round(value);
      }
    }
    return result;
  } catch {
    return {};
  }
}

function writeUserRating(itemId: string, score: number | null): void {
  if (typeof window === 'undefined') return;
  try {
    const current = parseRatingsMap(
      window.localStorage.getItem(USER_RATINGS_STORAGE_KEY) ?? EMPTY_RATINGS_RAW,
    );
    if (score === null) {
      delete current[itemId];
    } else {
      current[itemId] = clamp(Math.round(score), 0, 10);
    }
    window.localStorage.setItem(USER_RATINGS_STORAGE_KEY, JSON.stringify(current));
    window.dispatchEvent(new CustomEvent(USER_RATINGS_EVENT));
  } catch {
    // Storage unavailable (private mode or restricted quota)
  }
}

function useUserMusicRatings() {
  const raw = useSyncExternalStore(
    subscribeUserRatings,
    getUserRatingsSnapshot,
    getUserRatingsServerSnapshot,
  );
  const ratings = useMemo(() => parseRatingsMap(raw), [raw]);

  const setRating = useCallback((itemId: string, score: number | null) => {
    writeUserRating(itemId, score);
  }, []);

  return { ratings, setRating };
}

/* -------------------------------------------------------------------------- */
/* Custom Product Package & Equipment Tile Art (fallback & non-photo items)   */
/* -------------------------------------------------------------------------- */

function ProductShapeSvg({
  shape,
  accent,
  shortCode,
}: {
  shape: VisualShapeKind;
  accent: string;
  shortCode: string;
}) {
  const code = shortCode.slice(0, 4).toUpperCase();

  if (shape === 'rosin') {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#1e293b" />
        <circle cx="24" cy="24" r="18" fill={accent} />
        <circle cx="24" cy="24" r="14.5" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
        <path
          d="M12 16a14 14 0 0 1 16-7"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect x="8" y="18" width="32" height="12" rx="3" fill="rgba(15,23,42,0.58)" />
        <text
          x="24"
          y="27"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.8"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
          letterSpacing="0.4"
        >
          {code}
        </text>
      </svg>
    );
  }

  if (shape === 'bridge') {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="44" height="44" rx="7" fill="#f8fafc" stroke={accent} strokeWidth="2" />
        <path
          d="M9 36h8l2-5h10l2 5h8l-4-16c-1.5-5-6.2-8-11-8s-9.5 3-11 8z"
          fill="#d9a566"
          stroke="#8a5a2b"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M24 18l-2 3.2h4z" fill="#f8fafc" />
        <ellipse cx="17.5" cy="25.5" rx="2.4" ry="3.2" fill="#f8fafc" />
        <ellipse cx="30.5" cy="25.5" rx="2.4" ry="3.2" fill="#f8fafc" />
        <rect x="6" y="37" width="36" height="7" rx="2" fill={accent} />
        <text
          x="24"
          y="42.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="5.8"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          {code}
        </text>
      </svg>
    );
  }

  if (shape === 'shoulder-rest') {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="44" height="44" rx="7" fill="#0f172a" stroke={accent} strokeWidth="2" />
        <path
          d="M8 27c6-10 24-12 32-3"
          fill="none"
          stroke={accent}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M11 26c5-7.5 21-9 26-1.5"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect x="9" y="27" width="3.5" height="7" rx="1.2" fill="#e2e8f0" />
        <rect x="35.5" y="24" width="3.5" height="8" rx="1.2" fill="#e2e8f0" />
        <text
          x="24"
          y="41.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.2"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          {code}
        </text>
      </svg>
    );
  }

  if (shape === 'chinrest') {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="44" height="44" rx="7" fill="#f8fafc" stroke={accent} strokeWidth="2" />
        <path
          d="M10 22c0-7 7-11 16-11 8 0 12 4.5 12 9.5 0 4.8-4.5 8-12 8h-5c-6.5 0-11-2-11-6.5z"
          fill={accent}
          stroke="#1e293b"
          strokeWidth="1.4"
        />
        <ellipse cx="22" cy="19.5" rx="8.5" ry="4.5" fill="rgba(15,23,42,0.28)" />
        <rect x="16" y="29" width="2.4" height="6" rx="1" fill="#475569" />
        <rect x="28" y="29" width="2.4" height="6" rx="1" fill="#475569" />
        <rect x="6" y="36" width="36" height="8" rx="2" fill="#0f172a" />
        <text
          x="24"
          y="42"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="6.6"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          {code}
        </text>
      </svg>
    );
  }

  if (shape === 'bow') {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="44" height="44" rx="7" fill="#0f172a" stroke={accent} strokeWidth="2" />
        <line x1="8" y1="33" x2="40" y2="10" stroke={accent} strokeWidth="3.2" strokeLinecap="round" />
        <line x1="11" y1="34.5" x2="39.5" y2="14" stroke="#f8fafc" strokeWidth="1.5" />
        <rect x="8" y="31" width="5.5" height="4.8" rx="1" transform="rotate(-35 10.5 33.4)" fill="#e2e8f0" />
        <rect x="6" y="37" width="36" height="7" rx="2" fill={accent} />
        <text
          x="24"
          y="42.4"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="6.4"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          {code}
        </text>
      </svg>
    );
  }

  if (shape === 'case') {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="44" height="44" rx="7" fill="#f1f5f9" stroke={accent} strokeWidth="2" />
        <rect x="6" y="13" width="36" height="21" rx="5" fill={accent} stroke="#0f172a" strokeWidth="1.4" />
        <path d="M18 13v-2.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2V13" fill="none" stroke="#0f172a" strokeWidth="2" />
        <line x1="14" y1="13" x2="14" y2="34" stroke="rgba(255,255,255,0.35)" strokeWidth="1.6" />
        <line x1="34" y1="13" x2="34" y2="34" stroke="rgba(255,255,255,0.35)" strokeWidth="1.6" />
        <text
          x="24"
          y="26.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.8"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          {code}
        </text>
        <text
          x="24"
          y="42"
          textAnchor="middle"
          fill="#334155"
          fontSize="5.8"
          fontWeight="700"
          fontFamily="Arial, sans-serif"
        >
          CASE
        </text>
      </svg>
    );
  }

  if (shape === 'violin') {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="44" height="44" rx="7" fill="#1e293b" stroke={accent} strokeWidth="2" />
        <line x1="24" y1="5" x2="24" y2="21" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M24 14c-6 0-8 4-7 7.5 1 2.2 0 3.5-1.5 5-2 2-2.5 5.5-1 8.5 1.8 3.5 5.5 4.8 9.5 4.8s7.7-1.3 9.5-4.8c1.5-3 1-6.5-1-8.5-1.5-1.5-2.5-2.8-1.5-5 1-3.5-1-7.5-7-7.5z"
          fill={accent}
          stroke="#fef3c7"
          strokeWidth="1.1"
        />
        <line x1="24" y1="14" x2="24" y2="38" stroke="#0f172a" strokeWidth="1.2" />
        <rect x="8" y="34" width="32" height="10" rx="2.5" fill="rgba(15,23,42,0.82)" />
        <text
          x="24"
          y="41.4"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="7.5"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          {code}
        </text>
      </svg>
    );
  }

  if (shape === 'bass-gear') {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="44" height="44" rx="7" fill="#0f172a" stroke={accent} strokeWidth="2" />
        <rect x="2" y="2" width="44" height="11" rx="5" fill={accent} />
        <path
          d="M24 14c-7 0-10 5-8 9.5 1.5 2.6-2 4.5-2 8.5 0 4.2 3.8 6.8 10 6.8s10-2.6 10-6.8c0-4-3.5-5.9-2-8.5 2-4.5-1-9.5-8-9.5z"
          fill="rgba(255,255,255,0.14)"
          stroke={accent}
          strokeWidth="1.8"
        />
        <text
          x="24"
          y="10.2"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="6"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          BASS
        </text>
        <text
          x="24"
          y="30.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          {code}
        </text>
      </svg>
    );
  }

  // Default: square string envelope ('pack') inspired by Grafico de Cordas.pdf
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
      <rect x="1.5" y="1.5" width="45" height="45" rx="6" fill="#ffffff" stroke={accent} strokeWidth="2.5" />
      <rect x="3" y="3" width="42" height="12" rx="3.5" fill={accent} />
      <circle cx="38" cy="9" r="3" fill="rgba(255,255,255,0.85)" />
      <line x1="7" y1="20" x2="41" y2="20" stroke={accent} strokeOpacity="0.28" strokeWidth="1.2" />
      <line x1="7" y1="36" x2="41" y2="36" stroke={accent} strokeOpacity="0.28" strokeWidth="1.2" />
      <path d="M3 39h42v3.5a2.5 2.5 0 0 1-2.5 2.5h-37A2.5 2.5 0 0 1 3 42.5z" fill={accent} fillOpacity="0.16" />
      <text
        x="24"
        y="32"
        textAnchor="middle"
        fill="#0f172a"
        fontSize="11.5"
        fontWeight="900"
        fontFamily="Arial, sans-serif"
        letterSpacing="0.4"
      >
        {code}
      </text>
    </svg>
  );
}

function ProductTileArt({
  item,
  imageFailed,
  onImageError,
}: {
  item: SoundChartItem;
  imageFailed: boolean;
  onImageError: (itemId: string) => void;
}) {
  const accent = resolveAccentColor(item);
  const shape = resolveVisualShape(item);
  const shortCode = item.shortCode?.trim() || deriveShortCode(item.name);
  const hasImage = Boolean(item.imageUrl && item.imageUrl.trim() !== '') && !imageFailed;

  if (hasImage && item.imageUrl) {
    return (
      <span
        className="flex h-full w-full items-center justify-center overflow-hidden rounded-md bg-white p-0.5"
        style={{
          boxShadow: `inset 0 0 0 1.5px ${accent}`,
        }}
      >
        <img
          src={item.imageUrl}
          alt={item.name}
          loading="lazy"
          draggable={false}
          onError={() => onImageError(item.id)}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return <ProductShapeSvg shape={shape} accent={accent} shortCode={shortCode} />;
}

/* -------------------------------------------------------------------------- */
/* Deterministic Repulsion-Relaxed Tile Layout (<= 16.7% max overlap)         */
/* -------------------------------------------------------------------------- */

type PositionedChartItem = {
  item: SoundChartItem;
  plotX: number;
  plotY: number;
  categoryLabel: string;
  accent: string;
};

function layoutChartTiles(items: ReadonlyArray<SoundChartItem>): PositionedChartItem[] {
  const sorted = [...items].sort((a, b) => a.id.localeCompare(b.id));
  const minX = CANVAS_PAD;
  const maxX = CANVAS_W - CANVAS_PAD;
  const minY = CANVAS_PAD;
  const maxY = CANVAS_H - CANVAS_PAD;
  const spanX = maxX - minX;
  const spanY = maxY - minY;

  const nodes = sorted.map((item) => {
    const targetX = clamp(minX + (item.x / 100) * spanX, minX, maxX);
    const targetY = clamp(minY + ((100 - item.y) / 100) * spanY, minY, maxY);
    return {
      item,
      x: targetX,
      y: targetY,
      targetX,
      targetY,
    };
  });

  const maxPasses = 80;
  for (let pass = 0; pass < maxPasses; pass += 1) {
    let moved = false;

    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);

        if (dist < MIN_CENTER_DIST) {
          let nx: number;
          let ny: number;
          if (dist < 0.001) {
            const angle = ((i * 137.508 + j * 47.1) % 360) * (Math.PI / 180);
            nx = Math.cos(angle);
            ny = Math.sin(angle);
          } else {
            nx = dx / dist;
            ny = dy / dist;
          }
          const push = (MIN_CENTER_DIST - dist) * 0.52;
          a.x -= nx * push;
          a.y -= ny * push;
          b.x += nx * push;
          b.y += ny * push;
          moved = true;
        }
      }
    }

    for (let i = 0; i < nodes.length; i += 1) {
      const n = nodes[i];
      const pullX = (n.targetX - n.x) * 0.08;
      const pullY = (n.targetY - n.y) * 0.08;
      if (Math.abs(pullX) > 0.05 || Math.abs(pullY) > 0.05) {
        n.x += pullX;
        n.y += pullY;
        moved = true;
      }
      n.x = clamp(n.x, minX, maxX);
      n.y = clamp(n.y, minY, maxY);
    }

    if (!moved) break;
  }

  // Final pure repulsion pass so gentle attraction never leaves center distance < MIN_CENTER_DIST
  for (let pass = 0; pass < 16; pass += 1) {
    let adjusted = false;
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        if (dist < MIN_CENTER_DIST) {
          let nx: number;
          let ny: number;
          if (dist < 0.001) {
            const angle = ((i * 137.508 + j * 47.1) % 360) * (Math.PI / 180);
            nx = Math.cos(angle);
            ny = Math.sin(angle);
          } else {
            nx = dx / dist;
            ny = dy / dist;
          }
          const push = (MIN_CENTER_DIST - dist) * 0.52;
          a.x = clamp(a.x - nx * push, minX, maxX);
          a.y = clamp(a.y - ny * push, minY, maxY);
          b.x = clamp(b.x + nx * push, minX, maxX);
          b.y = clamp(b.y + ny * push, minY, maxY);
          adjusted = true;
        }
      }
    }
    if (!adjusted) break;
  }

  return nodes.map((n) => ({
    item: n.item,
    plotX: n.x,
    plotY: n.y,
    categoryLabel: resolveCategoryStyle(n.item).label,
    accent: resolveAccentColor(n.item),
  }));
}

/* -------------------------------------------------------------------------- */
/* Compact 0-10 Rating Control                                                */
/* -------------------------------------------------------------------------- */

function RatingControl({
  itemId,
  value,
  onChange,
}: {
  itemId: string;
  value: number | undefined;
  onChange: (id: string, score: number | null) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-80">
          <Star className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
          Sua avaliação (0–10)
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-neon tabular-nums">
            {value !== undefined ? `Nota ${value}/10` : 'Sem nota ainda'}
          </span>
          {value !== undefined && (
            <button
              type="button"
              onClick={() => onChange(itemId, null)}
              className="text-[11px] font-semibold opacity-70 underline hover:opacity-100 hover:text-neon cursor-pointer"
            >
              Limpar
            </button>
          )}
        </div>
      </div>
      <div
        role="radiogroup"
        aria-label="Avaliar este item de 0 a 10"
        className="flex flex-wrap gap-1"
      >
        {Array.from({ length: 11 }, (_, score) => {
          const isSelected = value === score;
          return (
            <button
              key={score}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(itemId, isSelected ? null : score)}
              className={`h-8 min-w-[2rem] rounded-md border text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                isSelected
                  ? 'border-neon bg-neon text-white dark:text-slate-950'
                  : 'border-border bg-background text-foreground/85 hover:border-neon hover:text-neon'
              }`}
            >
              {score}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Studio Component                                                      */
/* -------------------------------------------------------------------------- */

export function SoundChartStudio({ violinStrings }: SoundChartStudioProps) {
  const searchParams = useSearchParams();
  const detailPanelRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const viewStateRef = useRef<{ zoom: number; panX: number; panY: number }>({
    zoom: 1,
    panX: 0,
    panY: 0,
  });
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
    moved: number;
    capturedPointerId: number | null;
  } | null>(null);
  const pinchStateRef = useRef<{
    startDist: number;
    startZoom: number;
    worldMidX: number;
    worldMidY: number;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const { isSaved, toggleSaved } = useSavedStrings();
  const { ratings, setRating } = useUserMusicRatings();

  const allItems = useMemo<SoundChartItem[]>(() => {
    const parsedViolins = parseViolinCatalogToChartItems(violinStrings).map((item) => {
      // Attach communityScore from DB input if parseViolinCatalogToChartItems did not already populate it
      if (item.communityScore !== undefined) return item;
      const matched = violinStrings.find((row) => item.catalogId === row.id || item.id === row.id);
      const parsedScore = matched ? parseCommunityScore(matched.communityScore) : undefined;
      return parsedScore !== undefined ? { ...item, communityScore: parsedScore } : item;
    });

    const parsedNames = new Set(
      parsedViolins.map((item) => item.name.trim().toLowerCase()),
    );
    const extraRecentViolins = RECENT_VIOLIN_STRINGS.filter(
      (item) =>
        !parsedNames.has(item.name.trim().toLowerCase()) &&
        !parsedViolins.some((v) =>
          v.name.toLowerCase().includes(item.id.replace('violino-pirastro-', '').replace('violino-thomastik-', '')),
        ),
    );

    return [
      ...parsedViolins,
      ...extraRecentViolins,
      ...NON_VIOLIN_STRINGS,
      ...ROSIN_CHART_ITEMS,
      ...BRIDGE_CHART_ITEMS,
      ...SHOULDER_REST_CHART_ITEMS,
      ...CHINREST_CHART_ITEMS,
      ...BOW_CHART_ITEMS,
      ...CASE_CHART_ITEMS,
      ...VIOLIN_TYPE_CHART_ITEMS,
      ...BASS_EQUIPMENT_CHART_ITEMS,
    ];
  }, [violinStrings]);

  const tabCounts = useMemo<Record<MusicEquipmentTab, number>>(() => {
    const counts: Record<MusicEquipmentTab, number> = {
      cordas: 0,
      breus: 0,
      cavaletes: 0,
      espaleiras: 0,
      queixeiras: 0,
      arcos: 0,
      estojos: 0,
      'tipos-violino': 0,
      'contrabaixo-equipamentos': 0,
    };
    for (const item of allItems) {
      if (item.tab in counts) {
        counts[item.tab] += 1;
      }
    }
    return counts;
  }, [allItems]);

  const getAvailableSubtabs = useCallback(
    (tab: MusicEquipmentTab): InstrumentFilter[] => {
      const tabItems = allItems.filter((item) => item.tab === tab);
      const present = new Set<StringInstrumentTab>();
      for (const item of tabItems) {
        if (item.instrument !== 'todos') present.add(item.instrument);
        for (const inst of item.instruments) {
          present.add(inst);
        }
      }
      const ordered = INSTRUMENT_ORDER.filter((inst) => present.has(inst));
      if (ordered.length === 0) {
        return ['violino'];
      }
      return ordered;
    },
    [allItems],
  );

  // Initialize from URL query parameters (?tab=...&instrument=...)
  const initialSelection = useMemo<{ tab: MusicEquipmentTab; instrument: InstrumentFilter }>(() => {
    const urlTab = parseTabParam(searchParams.get('tab')) ?? 'cordas';
    const validSubtabs = getAvailableSubtabs(urlTab);
    const urlInstrument = parseInstrumentParam(searchParams.get('instrument'));
    if (urlInstrument && validSubtabs.includes(urlInstrument)) {
      return { tab: urlTab, instrument: urlInstrument };
    }
    return {
      tab: urlTab,
      instrument: validSubtabs[0] ?? 'violino',
    };
  }, [searchParams, getAvailableSubtabs]);

  const [activeTab, setActiveTab] = useState<MusicEquipmentTab>(initialSelection.tab);
  const [activeInstrument, setActiveInstrument] = useState<InstrumentFilter>(
    initialSelection.instrument,
  );

  // Collapsed by default: 100% focus on the 2D visual chart
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [listOpen, setListOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [pricePreset, setPricePreset] = useState<PricePresetKey>('all');
  const [priceRange, setPriceRange] = useState<[number, number] | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<string>('todos');
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>('todos');
  const [selectedQuality, setSelectedQuality] = useState<string>('todos');
  const [selectedBrand, setSelectedBrand] = useState<string>('todos');
  const [onlyHighClimate, setOnlyHighClimate] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);

  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenSheetOpen, setFullscreenSheetOpen] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareExpanded, setCompareExpanded] = useState(false);
  const [compareLimitNotice, setCompareLimitNotice] = useState(false);
  const [failedImageIds, setFailedImageIds] = useState<ReadonlySet<string>>(() => new Set());

  const applyView = useCallback((nextZoom: number, nextPanX: number, nextPanY: number) => {
    const clampedZoom = clamp(nextZoom, MIN_ZOOM, MAX_ZOOM);
    viewStateRef.current = { zoom: clampedZoom, panX: nextPanX, panY: nextPanY };
    setZoom(clampedZoom);
    setPan({ x: nextPanX, y: nextPanY });
  }, []);

  const centerCanvas = useCallback(
    (customZoom?: number) => {
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const defaultZoom = rect.width < 640 ? 0.85 : rect.width < 1024 ? 0.92 : 1.0;
      const nextZoom = clamp(customZoom ?? defaultZoom, MIN_ZOOM, MAX_ZOOM);
      const nextPanX = (rect.width - CANVAS_W * nextZoom) / 2;
      const nextPanY = (rect.height - CANVAS_H * nextZoom) / 2;
      applyView(nextZoom, nextPanX, nextPanY);
    },
    [applyView],
  );

  const zoomAtViewportPoint = useCallback(
    (targetZoom: number, vx: number, vy: number) => {
      const nextZoom = clamp(targetZoom, MIN_ZOOM, MAX_ZOOM);
      const curr = viewStateRef.current;
      const worldX = (vx - curr.panX) / curr.zoom;
      const worldY = (vy - curr.panY) / curr.zoom;
      applyView(nextZoom, vx - worldX * nextZoom, vy - worldY * nextZoom);
    },
    [applyView],
  );

  const zoomByFactor = useCallback(
    (factor: number) => {
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      zoomAtViewportPoint(viewStateRef.current.zoom * factor, rect.width / 2, rect.height / 2);
    },
    [zoomAtViewportPoint],
  );

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      centerCanvas();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [centerCanvas, activeTab, activeInstrument, isFullscreen]);

  useEffect(() => {
    if (!isFullscreen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsFullscreen(false);
      }
    };
    const handleResize = () => {
      centerCanvas();
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isFullscreen, centerCanvas]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const handleWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const vx = event.clientX - rect.left;
      const vy = event.clientY - rect.top;
      const factor = event.deltaY < 0 ? 1.1 : 0.9;
      zoomAtViewportPoint(viewStateRef.current.zoom * factor, vx, vy);
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
    };
  }, [zoomAtViewportPoint]);

  const handleViewportPointerDown = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    const pointers = activePointersRef.current;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 1) {
      suppressClickRef.current = false;
      pinchStateRef.current = null;
      dragStateRef.current = {
        startX: event.clientX,
        startY: event.clientY,
        startPanX: viewStateRef.current.panX,
        startPanY: viewStateRef.current.panY,
        moved: 0,
        capturedPointerId: null,
      };
    } else if (pointers.size === 2) {
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const [p1, p2] = [...pointers.values()];
      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      const midX = (p1.x + p2.x) / 2 - rect.left;
      const midY = (p1.y + p2.y) / 2 - rect.top;
      const curr = viewStateRef.current;
      pinchStateRef.current = {
        startDist: Math.max(dist, 1),
        startZoom: curr.zoom,
        worldMidX: (midX - curr.panX) / curr.zoom,
        worldMidY: (midY - curr.panY) / curr.zoom,
      };
      dragStateRef.current = null;
      suppressClickRef.current = true;
    }
  }, []);

  const handleViewportPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const pointers = activePointersRef.current;
      if (!pointers.has(event.pointerId)) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

      if (pointers.size >= 2 && pinchStateRef.current) {
        const el = viewportRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const [p1, p2] = [...pointers.values()];
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        const midX = (p1.x + p2.x) / 2 - rect.left;
        const midY = (p1.y + p2.y) / 2 - rect.top;
        const pinch = pinchStateRef.current;
        const nextZoom = clamp(pinch.startZoom * (dist / pinch.startDist), MIN_ZOOM, MAX_ZOOM);
        applyView(nextZoom, midX - pinch.worldMidX * nextZoom, midY - pinch.worldMidY * nextZoom);
        suppressClickRef.current = true;
        return;
      }

      const drag = dragStateRef.current;
      if (!drag) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));

      if (drag.moved >= 6) {
        suppressClickRef.current = true;
        if (drag.capturedPointerId === null) {
          try {
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.capturedPointerId = event.pointerId;
          } catch {
            // Pointer capture unsupported or already released
          }
        }
        applyView(viewStateRef.current.zoom, drag.startPanX + dx, drag.startPanY + dy);
      }
    },
    [applyView],
  );

  const handleViewportPointerEnd = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const pointers = activePointersRef.current;
    pointers.delete(event.pointerId);

    const drag = dragStateRef.current;
    if (drag && drag.capturedPointerId === event.pointerId) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Already released
      }
      drag.capturedPointerId = null;
    }

    if (pointers.size === 1) {
      const [remaining] = [...pointers.values()];
      pinchStateRef.current = null;
      dragStateRef.current = {
        startX: remaining.x,
        startY: remaining.y,
        startPanX: viewStateRef.current.panX,
        startPanY: viewStateRef.current.panY,
        moved: 6,
        capturedPointerId: null,
      };
      return;
    }

    if (pointers.size === 0) {
      pinchStateRef.current = null;
      dragStateRef.current = null;
      if (suppressClickRef.current) {
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }
    }
  }, []);

  const syncUrlQuery = useCallback((nextTab: MusicEquipmentTab, nextInstrument: InstrumentFilter) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('tab', nextTab);
    if (nextInstrument === 'todos') {
      url.searchParams.delete('instrument');
    } else {
      url.searchParams.set('instrument', serializeInstrumentParam(nextInstrument));
    }
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  }, []);

  useEffect(() => {
    if (!compareLimitNotice) return;
    const timer = window.setTimeout(() => setCompareLimitNotice(false), 3000);
    return () => window.clearTimeout(timer);
  }, [compareLimitNotice]);

  const handleImageError = useCallback((itemId: string) => {
    setFailedImageIds((prev) => {
      if (prev.has(itemId)) return prev;
      const next = new Set(prev);
      next.add(itemId);
      return next;
    });
  }, []);

  const subtabs = useMemo(() => getAvailableSubtabs(activeTab), [getAvailableSubtabs, activeTab]);

  // Items matching active equipment tab + instrument sub-tab
  const scopedItems = useMemo(() => {
    return allItems.filter((item) => {
      if (item.tab !== activeTab) return false;
      if (activeInstrument === 'todos') return true;
      return item.instrument === activeInstrument || item.instruments.includes(activeInstrument);
    });
  }, [allItems, activeTab, activeInstrument]);

  const maxCatalogPrice = useMemo(() => {
    let highest = 200;
    for (const item of scopedItems) {
      if (item.priceMax > highest) highest = item.priceMax;
    }
    return Math.ceil(highest / 100) * 100;
  }, [scopedItems]);

  const minCatalogPrice = useMemo(() => {
    if (scopedItems.length === 0) return 0;
    let lowest = Infinity;
    for (const item of scopedItems) {
      if (item.priceMin < lowest) lowest = item.priceMin;
    }
    return Number.isFinite(lowest) ? Math.floor(lowest / 50) * 50 : 0;
  }, [scopedItems]);

  const priceStep = maxCatalogPrice > 2000 ? 50 : 10;

  const effectivePriceRange = useMemo<[number, number]>(() => {
    if (priceRange === null) return [minCatalogPrice, maxCatalogPrice];
    const low = clamp(priceRange[0], minCatalogPrice, maxCatalogPrice);
    const high = clamp(priceRange[1], low, maxCatalogPrice);
    return [low, high];
  }, [priceRange, minCatalogPrice, maxCatalogPrice]);

  const isPriceRangeActive =
    priceRange !== null &&
    (effectivePriceRange[0] > minCatalogPrice || effectivePriceRange[1] < maxCatalogPrice);

  // Dynamic smart filter options strictly derived from scopedItems (zero dead options)
  const availableMaterials = useMemo(() => {
    const set = new Set<string>();
    for (const item of scopedItems) {
      if (item.coreOrMaterial.trim()) set.add(item.coreOrMaterial.trim());
    }
    return [...set].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [scopedItems]);

  const availableLevels = useMemo(() => {
    const order: SoundChartItem['level'][] = ['Estudante', 'Intermediário', 'Profissional', 'Solista'];
    const present = new Set<SoundChartItem['level']>();
    for (const item of scopedItems) {
      present.add(item.level);
    }
    return order.filter((level) => present.has(level));
  }, [scopedItems]);

  const availableQualities = useMemo(() => {
    const set = new Set<string>();
    for (const item of scopedItems) {
      if (item.qualityGrade && item.qualityGrade.trim() !== '') {
        set.add(item.qualityGrade.trim());
      }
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

  const availablePricePresets = useMemo(() => {
    return PRICE_PRESETS.filter(
      (preset) => preset.key === 'all' || scopedItems.some((item) => matchesPricePreset(item, preset.key)),
    );
  }, [scopedItems]);

  const climateFilterCounts = useMemo(() => {
    let high = 0;
    let nonHigh = 0;
    for (const item of scopedItems) {
      if (item.climateStability === 'Alta') high += 1;
      else nonHigh += 1;
    }
    return { high, nonHigh };
  }, [scopedItems]);

  const savedInScopeCount = useMemo(() => {
    let count = 0;
    for (const item of scopedItems) {
      if (isSaved(getSaveKey(item))) count += 1;
    }
    return count;
  }, [scopedItems, isSaved]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return scopedItems.filter((item) => {
      if (normalizedQuery) {
        const haystack = `${item.name} ${item.brand} ${item.coreOrMaterial} ${
          item.soundColorLabel ?? ''
        } ${item.qualityGrade ?? ''} ${item.summary}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      if (selectedMaterial !== 'todos' && item.coreOrMaterial.trim() !== selectedMaterial) {
        return false;
      }

      if (selectedLevel !== 'todos' && item.level !== selectedLevel) {
        return false;
      }

      if (selectedQuality !== 'todos' && (item.qualityGrade ?? '').trim() !== selectedQuality) {
        return false;
      }

      if (selectedBrand !== 'todos' && item.brand.trim() !== selectedBrand) {
        return false;
      }

      if (onlyHighClimate && item.climateStability !== 'Alta') {
        return false;
      }

      if (onlySaved && !isSaved(getSaveKey(item))) {
        return false;
      }

      if (pricePreset !== 'all' && !matchesPricePreset(item, pricePreset)) {
        return false;
      }

      if (isPriceRangeActive) {
        if (item.priceMax < effectivePriceRange[0] || item.priceMin > effectivePriceRange[1]) {
          return false;
        }
      }

      return true;
    });
  }, [
    scopedItems,
    searchQuery,
    selectedMaterial,
    selectedLevel,
    selectedQuality,
    selectedBrand,
    onlyHighClimate,
    onlySaved,
    pricePreset,
    isPriceRangeActive,
    effectivePriceRange,
    isSaved,
  ]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim() !== '') count += 1;
    if (pricePreset !== 'all') count += 1;
    if (isPriceRangeActive) count += 1;
    if (selectedMaterial !== 'todos') count += 1;
    if (selectedLevel !== 'todos') count += 1;
    if (selectedQuality !== 'todos') count += 1;
    if (selectedBrand !== 'todos') count += 1;
    if (onlyHighClimate) count += 1;
    if (onlySaved) count += 1;
    return count;
  }, [
    searchQuery,
    pricePreset,
    isPriceRangeActive,
    selectedMaterial,
    selectedLevel,
    selectedQuality,
    selectedBrand,
    onlyHighClimate,
    onlySaved,
  ]);

  const plottedTiles = useMemo(() => layoutChartTiles(filteredItems), [filteredItems]);

  const activeLegend = useMemo<LegendCategory[]>(() => {
    const seen = new Map<string, LegendCategory>();
    for (const tile of plottedTiles) {
      const style = resolveCategoryStyle(tile.item);
      if (!seen.has(style.id)) {
        seen.set(style.id, style);
      }
    }
    return [...seen.values()];
  }, [plottedTiles]);

  const selectedItem = useMemo(() => {
    if (!selectedItemId) return null;
    return allItems.find((item) => item.id === selectedItemId) ?? null;
  }, [allItems, selectedItemId]);

  const compareItems = useMemo(() => {
    const byId = new Map(allItems.map((item) => [item.id, item]));
    return compareIds
      .map((id) => byId.get(id))
      .filter((item): item is SoundChartItem => Boolean(item));
  }, [allItems, compareIds]);

  const axis = AXIS_CONFIG[activeTab];
  const activeTabMeta = EQUIPMENT_TABS.find((t) => t.key === activeTab) ?? EQUIPMENT_TABS[0];

  function resetFilterValues() {
    setSearchQuery('');
    setPricePreset('all');
    setPriceRange(null);
    setSelectedMaterial('todos');
    setSelectedLevel('todos');
    setSelectedQuality('todos');
    setSelectedBrand('todos');
    setOnlyHighClimate(false);
    setOnlySaved(false);
  }

  function handleTabChange(nextTab: MusicEquipmentTab) {
    const nextSubtabs = getAvailableSubtabs(nextTab);
    const nextInstrument = nextSubtabs[0] ?? 'violino';
    setActiveTab(nextTab);
    setActiveInstrument(nextInstrument);
    resetFilterValues();
    setHoveredItemId(null);
    setSelectedItemId(null);
    syncUrlQuery(nextTab, nextInstrument);
  }

  function handleInstrumentChange(nextInstrument: InstrumentFilter) {
    setActiveInstrument(nextInstrument);
    resetFilterValues();
    setHoveredItemId(null);
    setSelectedItemId(null);
    syncUrlQuery(activeTab, nextInstrument);
  }

  function selectItem(item: SoundChartItem, scrollToPanel = true) {
    setSelectedItemId(item.id);
    setFullscreenSheetOpen(true);
    if (scrollToPanel && !isFullscreen) {
      window.requestAnimationFrame(() => {
        detailPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  }

  function handleViewDetailFromFullscreen() {
    setIsFullscreen(false);
    window.setTimeout(() => {
      detailPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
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
      className="flex flex-col gap-4 pb-24"
    >
      {/* 9 Equipment Chart Tabs + Instrument Sub-Tabs */}
      <div className="rounded-2xl border border-border bg-surface p-3 md:p-4">
        <div
          role="tablist"
          aria-label="Categorias de equipamentos musicais"
          className="flex flex-wrap gap-2"
        >
          {EQUIPMENT_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            const count = tabCounts[tab.key];
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab.key)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'border-neon bg-neon text-white dark:text-slate-950 shadow-sm'
                    : 'border-border bg-background/70 text-foreground hover:border-neon/70'
                }`}
              >
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                    isActive
                      ? 'bg-white/20 text-white dark:bg-slate-950/15 dark:text-slate-950'
                      : 'bg-surface border border-border text-neon'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Instrument Sub-Tabs */}
        {subtabs.length > 1 && (
          <div className="mt-3 pt-3 border-t border-border flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider opacity-70 mr-1">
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
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-neon bg-neon/15 text-neon font-bold'
                        : 'border-border bg-background/60 text-foreground/80 hover:border-neon/60 hover:text-foreground'
                    }`}
                  >
                    {INSTRUMENT_LABELS[instrument]}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Collapsible Smart Filter Toggle Bar (Closed by Default) */}
      <div className="rounded-2xl border border-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="sound-chart-smart-filters"
            onClick={() => setFiltersOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 text-sm font-bold text-foreground hover:text-neon transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4 text-neon" aria-hidden="true" />
            <span>Filtro inteligente</span>
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-neon px-2 py-0.5 text-[11px] font-bold text-white dark:text-slate-950 tabular-nums">
                {activeFilterCount}
              </span>
            )}
            <ChevronDown
              className={`h-4 w-4 opacity-70 transition-transform ${filtersOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-bold text-neon tabular-nums">
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'itens'}
            </span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilterValues}
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-semibold text-foreground hover:border-neon hover:text-neon transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Limpar
              </button>
            )}
          </div>
        </div>

        {filtersOpen && (
          <div
            id="sound-chart-smart-filters"
            className="border-t border-border px-4 py-4 space-y-4"
          >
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
                    placeholder="Modelo, marca ou característica..."
                    className="w-full rounded-lg border border-border bg-background pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-foreground/45 focus:border-neon focus:outline-none"
                  />
                </span>
              </label>

              {availableMaterials.length > 1 && (
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
                    Núcleo / Material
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
              )}

              {availableLevels.length > 1 && (
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
                    Nível
                  </span>
                  <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value as LevelFilter)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-neon focus:outline-none"
                  >
                    <option value="todos">Todos os níveis</option>
                    {availableLevels.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              {availableQualities.length > 1 && (
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
                    Qualidade
                  </span>
                  <select
                    value={selectedQuality}
                    onChange={(e) => setSelectedQuality(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-neon focus:outline-none"
                  >
                    <option value="todos">Todas as notas</option>
                    {availableQualities.map((grade) => (
                      <option key={grade} value={grade}>
                        {grade}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              {availableBrands.length > 1 && (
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
              )}
            </div>

            {/* Price Range + Smart Toggles */}
            <div className="pt-2 border-t border-border/70 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 flex-1 min-w-0">
                {maxCatalogPrice > minCatalogPrice && (
                  <div className="flex flex-col gap-1.5 min-w-[230px] sm:max-w-[300px] flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
                      Faixa de preço
                    </span>
                    <DualRangeSlider
                      min={minCatalogPrice}
                      max={maxCatalogPrice}
                      step={priceStep}
                      value={effectivePriceRange}
                      onChange={(next) => {
                        setPricePreset('all');
                        if (next[0] <= minCatalogPrice && next[1] >= maxCatalogPrice) {
                          setPriceRange(null);
                        } else {
                          setPriceRange(next);
                        }
                      }}
                      formatValue={(v) => BRL_FORMATTER.format(v)}
                      ariaLabelMin="Preço mínimo em reais"
                      ariaLabelMax="Preço máximo em reais"
                    />
                  </div>
                )}

                {availablePricePresets.length > 2 && (
                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Faixas de preço">
                    {availablePricePresets.map((preset) => {
                      const isActive = pricePreset === preset.key;
                      return (
                        <button
                          key={preset.key}
                          type="button"
                          onClick={() => {
                            setPricePreset(preset.key);
                            setPriceRange(null);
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
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {(climateFilterCounts.high > 0 && climateFilterCounts.nonHigh > 0) && (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={onlyHighClimate}
                    onClick={() => setOnlyHighClimate((prev) => !prev)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      onlyHighClimate
                        ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                        : 'border-border bg-background/60 text-foreground/85 hover:border-neon/60'
                    }`}
                  >
                    <Droplets className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Clima estável</span>
                  </button>
                )}

                {(savedInScopeCount > 0 || onlySaved) && (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={onlySaved}
                    onClick={() => setOnlySaved((prev) => !prev)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      onlySaved
                        ? 'border-neon bg-neon/15 text-neon'
                        : 'border-border bg-background/60 text-foreground/85 hover:border-neon/60'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Somente salvos ({savedInScopeCount})</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Visual 2D Sound Chart (Pannable, Zoomable & Fullscreen) */}
      <div
        className={
          isFullscreen
            ? 'fixed inset-0 z-[100] bg-background flex flex-col p-3 sm:p-4 gap-2.5'
            : 'rounded-2xl border border-border bg-surface p-3.5 sm:p-5 md:p-6 space-y-3.5'
        }
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-2.5 ${
            isFullscreen ? 'shrink-0 border-b border-border pb-2.5' : ''
          }`}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                className={`font-playfair font-bold text-foreground ${
                  isFullscreen ? 'text-lg sm:text-xl' : 'text-xl md:text-2xl'
                }`}
              >
                {activeTabMeta.label}
                {activeInstrument !== 'todos' ? ` — ${INSTRUMENT_LABELS[activeInstrument]}` : ''}
              </h2>
              {isFullscreen && (
                <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-bold text-neon tabular-nums">
                  {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'itens'}
                </span>
              )}
            </div>
            {!isFullscreen && (
              <p className="text-xs md:text-sm opacity-75 mt-0.5">
                {activeTabMeta.description} Clique em qualquer produto no gráfico para ver ficha,
                avaliação e onde comprar.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Zoom & Center Controls */}
            <div
              role="group"
              aria-label="Controles de zoom do gráfico"
              className="inline-flex items-center rounded-xl border border-border bg-background p-0.5"
            >
              <button
                type="button"
                onClick={() => zoomByFactor(0.8)}
                aria-label="Reduzir zoom"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-foreground hover:bg-surface hover:text-neon transition-colors cursor-pointer"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                aria-live="polite"
                className="min-w-[3.2rem] text-center text-xs font-bold text-foreground tabular-nums"
              >
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => zoomByFactor(1.25)}
                aria-label="Aumentar zoom"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-foreground hover:bg-surface hover:text-neon transition-colors cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => centerCanvas()}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-bold text-foreground hover:border-neon hover:text-neon transition-colors cursor-pointer"
            >
              <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Centralizar</span>
            </button>

            <button
              type="button"
              onClick={() => setIsFullscreen((prev) => !prev)}
              aria-pressed={isFullscreen}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-neon px-3.5 text-xs font-bold text-white dark:text-slate-950 hover:opacity-90 transition-opacity cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sair da tela cheia</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tela cheia</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Legend & Subtle Pan/Zoom Hint */}
        {!isFullscreen && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            {activeLegend.length > 0 ? (
              <div
                aria-label="Legenda de cores"
                className="flex flex-wrap items-center gap-2.5 rounded-xl border border-border bg-background/70 px-3 py-1.5"
              >
                {activeLegend.map((entry) => (
                  <span
                    key={entry.id}
                    className="inline-flex items-center gap-1.5 text-xs font-medium"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-sm ring-1 ring-black/20 dark:ring-white/30"
                      style={{ backgroundColor: entry.color }}
                      aria-hidden="true"
                    />
                    {entry.label}
                  </span>
                ))}
              </div>
            ) : (
              <span />
            )}

            <p className="text-[11px] font-medium opacity-65">
              Arraste para explorar · pinça ou botões para zoom
            </p>
          </div>
        )}

        {/* Interactive Pannable / Zoomable Viewport */}
        <div
          ref={viewportRef}
          onPointerDown={handleViewportPointerDown}
          onPointerMove={handleViewportPointerMove}
          onPointerUp={handleViewportPointerEnd}
          onPointerCancel={handleViewportPointerEnd}
          role="region"
          aria-label={`Mapa 2D interativo comparando ${axis.xLeft} até ${axis.xRight} no eixo horizontal, e ${axis.yBottom} até ${axis.yTop} no eixo vertical`}
          className={`relative w-full overflow-hidden touch-none cursor-grab active:cursor-grabbing rounded-xl border border-border bg-background select-none ${
            isFullscreen
              ? 'flex-1 min-h-0'
              : 'h-[430px] sm:h-[520px] lg:h-[600px]'
          }`}
        >
          {/* Fixed 1080x720 Canvas */}
          <div
            className="relative"
            style={{
              width: CANVAS_W,
              height: CANVAS_H,
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transformOrigin: '0 0',
              willChange: 'transform',
            }}
          >
            {/* Crisp 4-Way Directional Arrow Axes & Background Rings */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="nklVisualChartGlow" cx="50%" cy="50%" r="58%">
                  <stop offset="0%" stopColor="var(--neon)" stopOpacity="0.11" />
                  <stop offset="100%" stopColor="var(--neon)" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect x="0" y="0" width={CANVAS_W} height={CANVAS_H} fill="url(#nklVisualChartGlow)" />
              {/* Minor dashed quadrant guides */}
              {[0.25, 0.75].map((ratio) => (
                <g key={ratio}>
                  <line
                    x1={CANVAS_W * ratio}
                    y1={36}
                    x2={CANVAS_W * ratio}
                    y2={CANVAS_H - 36}
                    stroke="currentColor"
                    strokeOpacity="0.09"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <line
                    x1={36}
                    y1={CANVAS_H * ratio}
                    x2={CANVAS_W - 36}
                    y2={CANVAS_H * ratio}
                    stroke="currentColor"
                    strokeOpacity="0.09"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                </g>
              ))}
              {/* Main crosshair stems */}
              <line
                x1={CANVAS_W / 2}
                y1={28}
                x2={CANVAS_W / 2}
                y2={CANVAS_H - 28}
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="2.2"
              />
              <line
                x1={28}
                y1={CANVAS_H / 2}
                x2={CANVAS_W - 28}
                y2={CANVAS_H / 2}
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="2.2"
              />
              {/* Subtle focus rings */}
              <circle
                cx={CANVAS_W / 2}
                cy={CANVAS_H / 2}
                r={150}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.08"
                strokeWidth="1.5"
              />
              <circle
                cx={CANVAS_W / 2}
                cy={CANVAS_H / 2}
                r={290}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.06"
                strokeWidth="1.5"
              />
              {/* Crisp 4-way directional arrowheads */}
              <polygon
                points={`${CANVAS_W / 2},12 ${CANVAS_W / 2 - 8},30 ${CANVAS_W / 2 + 8},30`}
                fill="var(--neon)"
              />
              <polygon
                points={`${CANVAS_W / 2},${CANVAS_H - 12} ${CANVAS_W / 2 - 8},${CANVAS_H - 30} ${CANVAS_W / 2 + 8},${CANVAS_H - 30}`}
                fill="var(--neon)"
              />
              <polygon
                points={`12,${CANVAS_H / 2} 30,${CANVAS_H / 2 - 8} 30,${CANVAS_H / 2 + 8}`}
                fill="var(--neon)"
              />
              <polygon
                points={`${CANVAS_W - 12},${CANVAS_H / 2} ${CANVAS_W - 30},${CANVAS_H / 2 - 8} ${CANVAS_W - 30},${CANVAS_H / 2 + 8}`}
                fill="var(--neon)"
              />
            </svg>

            {/* 4-Way Axis Labels Inside Canvas */}
            <span className="pointer-events-none absolute top-9 left-1/2 -translate-x-1/2 rounded-full border border-border bg-surface/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-neon shadow-xs whitespace-nowrap">
              {axis.yTop}
            </span>
            <span className="pointer-events-none absolute bottom-9 left-1/2 -translate-x-1/2 rounded-full border border-border bg-surface/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-neon shadow-xs whitespace-nowrap">
              {axis.yBottom}
            </span>
            <span className="pointer-events-none absolute left-9 top-1/2 -translate-y-1/2 rounded-lg border border-border bg-surface/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground/90 shadow-xs max-w-[140px] leading-tight">
              {axis.xLeft}
            </span>
            <span className="pointer-events-none absolute right-9 top-1/2 -translate-y-1/2 rounded-lg border border-border bg-surface/95 px-2.5 py-1 text-right text-[11px] font-bold uppercase tracking-wider text-foreground/90 shadow-xs max-w-[140px] leading-tight">
              {axis.xRight}
            </span>

            {/* Corner Quadrant Hints */}
            <span className="pointer-events-none absolute left-5 top-4 text-[11px] font-semibold uppercase tracking-wide opacity-45">
              {axis.qTopLeft}
            </span>
            <span className="pointer-events-none absolute right-5 top-4 text-right text-[11px] font-semibold uppercase tracking-wide opacity-45">
              {axis.qTopRight}
            </span>
            <span className="pointer-events-none absolute left-5 bottom-4 text-[11px] font-semibold uppercase tracking-wide opacity-45">
              {axis.qBottomLeft}
            </span>
            <span className="pointer-events-none absolute right-5 bottom-4 text-right text-[11px] font-semibold uppercase tracking-wide opacity-45">
              {axis.qBottomRight}
            </span>

            {/* Interactive Product Tiles */}
            {plottedTiles.map((tile) => {
              const { item } = tile;
              const isHovered = hoveredItemId === item.id;
              const isSelected = selectedItemId === item.id;
              const isPinned = compareIds.includes(item.id);
              const itemSaved = isSaved(getSaveKey(item));
              const userScore = ratings[item.id];
              const tooltipLeftSide = tile.plotX > CANVAS_W * 0.62;
              const tooltipBelow = tile.plotY < CANVAS_H * 0.3;
              const isRound = resolveVisualShape(item) === 'rosin';

              return (
                <div
                  key={item.id}
                  style={{ left: tile.plotX, top: tile.plotY }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                    isHovered ? 'z-40' : isSelected ? 'z-30' : isPinned ? 'z-20' : 'z-10'
                  }`}
                >
                  <button
                    type="button"
                    style={{ width: TILE_SIZE, height: TILE_SIZE }}
                    onClick={(event) => {
                      if (suppressClickRef.current) {
                        suppressClickRef.current = false;
                        event.preventDefault();
                        return;
                      }
                      selectItem(item, !isFullscreen);
                    }}
                    onMouseEnter={() => setHoveredItemId(item.id)}
                    onMouseLeave={() =>
                      setHoveredItemId((curr) => (curr === item.id ? null : curr))
                    }
                    onFocus={() => setHoveredItemId(item.id)}
                    onBlur={() =>
                      setHoveredItemId((curr) => (curr === item.id ? null : curr))
                    }
                    aria-pressed={isSelected}
                    aria-label={`${item.name} — Marca: ${item.brand}, ${formatPriceRange(
                      item.priceMin,
                      item.priceMax,
                    )}, Nível: ${item.level}. Clique para ver ficha completa e lojas.`}
                    className={`group relative block transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange ${
                      isRound ? 'rounded-full' : 'rounded-md'
                    } ${
                      isSelected
                        ? 'scale-120 ring-2 ring-neon shadow-[0_0_0_4px_rgba(56,189,248,0.28)]'
                        : isHovered
                          ? 'scale-115 shadow-lg ring-2 ring-orange'
                          : isPinned
                            ? 'ring-2 ring-orange shadow-md'
                            : 'shadow-md hover:scale-115'
                    }`}
                  >
                    <ProductTileArt
                      item={item}
                      imageFailed={failedImageIds.has(item.id)}
                      onImageError={handleImageError}
                    />

                    {/* Tiny status badge for saved items */}
                    {itemSaved && (
                      <span
                        aria-hidden="true"
                        className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-neon text-white dark:text-slate-950 shadow-sm"
                      >
                        <Bookmark className="h-2 w-2 fill-current" />
                      </span>
                    )}

                    {/* Tiny score badge if rated by user */}
                    {userScore !== undefined && (
                      <span
                        aria-hidden="true"
                        className="absolute -left-1 -bottom-1 flex h-4 min-w-[16px] items-center justify-center rounded bg-slate-950 px-0.5 text-[9px] font-bold text-amber-400 shadow-sm tabular-nums"
                      >
                        {userScore}
                      </span>
                    )}
                  </button>

                  {/* Hover / Focus Tooltip Preview (Desktop only) */}
                  {isHovered && (
                    <div
                      role="tooltip"
                      className={`pointer-events-none hidden sm:block absolute w-60 rounded-xl border border-neon/50 bg-surface p-3 shadow-xl ${
                        tooltipLeftSide ? 'right-full mr-3' : 'left-full ml-3'
                      } ${tooltipBelow ? 'top-0' : 'bottom-0'}`}
                    >
                      <p className="font-playfair text-sm font-bold leading-snug text-foreground">
                        {item.name}
                      </p>
                      <p className="text-[11px] font-semibold text-foreground/75 mt-0.5">
                        Marca: {item.brand}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        <span className="rounded border border-border bg-background px-1.5 py-0.5 text-[10px] font-bold text-foreground">
                          Nível: {item.level}
                        </span>
                        {item.qualityGrade && (
                          <span className="rounded border border-neon/40 bg-neon/10 px-1.5 py-0.5 text-[10px] font-bold text-neon">
                            Qualidade: {item.qualityGrade}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-bold text-neon mt-1.5 tabular-nums">
                        {formatPriceRange(item.priceMin, item.priceMax)}
                      </p>
                      <p className="text-[11px] opacity-80 mt-0.5 truncate">
                        {resolveSoundColorLabel(item)} · {item.coreOrMaterial}
                      </p>
                      {item.communityScore !== undefined && item.communityScore > 0 && (
                        <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                          <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                          Comunidade: {item.communityScore.toFixed(1)}/10
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Empty state overlay inside viewport */}
          {plottedTiles.length === 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/85 p-6 text-center backdrop-blur-[1px]">
              <p className="font-playfair text-lg font-bold text-foreground">
                Nenhum modelo encontrado neste recorte
              </p>
              <p className="text-sm opacity-75 mt-1 max-w-sm">
                Ajuste ou limpe os filtros inteligentes para exibir todos os produtos deste
                mapa.
              </p>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilterValues}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-neon px-4 py-2 text-xs font-bold text-white dark:text-slate-950 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Limpar filtros
                </button>
              )}
            </div>
          )}

          {/* Fullscreen compact dismissible bottom quick-sheet */}
          {isFullscreen && selectedItem && fullscreenSheetOpen && (
            <div
              role="region"
              aria-label={`Resumo rápido de ${selectedItem.name}`}
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-neon/60 bg-surface/95 p-3 shadow-2xl backdrop-blur-sm"
            >
              <div className="flex items-start gap-3">
                <div className="h-12 w-12 shrink-0 rounded-lg border border-border bg-white p-1 overflow-hidden">
                  <ProductTileArt
                    item={selectedItem}
                    imageFailed={failedImageIds.has(selectedItem.id)}
                    onImageError={handleImageError}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-playfair text-sm sm:text-base font-bold leading-snug text-foreground truncate">
                    {selectedItem.name}
                  </p>
                  <p className="text-[11px] font-medium text-foreground/75 truncate">
                    Marca: {selectedItem.brand} · Nível: {selectedItem.level}
                  </p>
                  <p className="text-xs font-bold text-neon mt-0.5 tabular-nums">
                    {formatPriceRange(selectedItem.priceMin, selectedItem.priceMax)}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleViewDetailFromFullscreen}
                    className="inline-flex items-center gap-1 rounded-lg bg-neon px-3 py-1.5 text-xs font-bold text-white dark:text-slate-950 hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Ver ficha
                  </button>
                  <button
                    type="button"
                    onClick={() => setFullscreenSheetOpen(false)}
                    aria-label="Fechar resumo rápido"
                    className="rounded-lg border border-border bg-background p-1.5 text-foreground hover:border-neon hover:text-neon cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {isFullscreen && (
          <p className="shrink-0 text-center text-[11px] font-medium opacity-65">
            Arraste para explorar · pinça ou botões para zoom · pressione Esc para sair
          </p>
        )}
      </div>

      {/* Selected Item Detailed Panel (Directly Below Chart) */}
      {selectedItem && (
        <article
          ref={detailPanelRef}
          aria-label={`Detalhes de ${selectedItem.name}`}
          className="rounded-2xl border-2 border-neon/70 bg-surface p-4 sm:p-6 shadow-lg space-y-5"
        >
          <div className="space-y-3 border-b border-border pb-4">
            {/* Row 1: Photo + Name first + Brand + Price + Close button */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3.5 min-w-0 flex-1">
                <div className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-lg border border-border bg-white p-1 shadow-sm overflow-hidden">
                  <ProductTileArt
                    item={selectedItem}
                    imageFailed={failedImageIds.has(selectedItem.id)}
                    onImageError={handleImageError}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-playfair text-xl sm:text-2xl font-bold leading-tight text-foreground">
                    {selectedItem.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-foreground/75 mt-0.5">
                    Marca: {selectedItem.brand}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-neon mt-1 tabular-nums">
                    {formatPriceRange(selectedItem.priceMin, selectedItem.priceMax)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItemId(null)}
                aria-label="Fechar detalhes do produto"
                className="shrink-0 rounded-lg border border-border bg-background p-2 text-foreground hover:border-neon hover:text-neon cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Row 2: Separated labeled metadata pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-md border border-border bg-background px-2.5 py-1 text-[11px] font-bold text-foreground">
                Nível: {selectedItem.level}
              </span>
              {selectedItem.qualityGrade && (
                <span className="rounded-md border border-neon/40 bg-neon/10 px-2.5 py-1 text-[11px] font-bold text-neon">
                  Qualidade: {selectedItem.qualityGrade}
                </span>
              )}
              {selectedItem.communityScore !== undefined && selectedItem.communityScore > 0 && (
                <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300 tabular-nums">
                  <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                  Nota: {selectedItem.communityScore.toFixed(1)}/10
                </span>
              )}
            </div>

            {/* Row 3: Clean mobile-first action bar */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              <button
                type="button"
                onClick={() => toggleSaved(getSaveKey(selectedItem))}
                aria-pressed={isSaved(getSaveKey(selectedItem))}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  isSaved(getSaveKey(selectedItem))
                    ? 'border-neon bg-neon text-white dark:text-slate-950'
                    : 'border-border bg-background text-foreground hover:border-neon hover:text-neon'
                }`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${isSaved(getSaveKey(selectedItem)) ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                {isSaved(getSaveKey(selectedItem)) ? 'Salva' : 'Salvar'}
              </button>

              <button
                type="button"
                onClick={() => toggleCompare(selectedItem.id)}
                aria-pressed={compareIds.includes(selectedItem.id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  compareIds.includes(selectedItem.id)
                    ? 'border-orange bg-orange/15 text-orange'
                    : 'border-border bg-background text-foreground hover:border-neon hover:text-neon'
                }`}
              >
                {compareIds.includes(selectedItem.id) ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ArrowRightLeft className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {compareIds.includes(selectedItem.id) ? 'Na comparação' : 'Comparar'}
              </button>
            </div>
          </div>

          <p className="text-sm opacity-90 leading-relaxed">{selectedItem.summary}</p>

          {/* Acoustic Progress Bars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                <span className="text-orange tabular-nums">{Math.round(selectedItem.y)}/100</span>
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

          {/* Complete Specifications Grid */}
          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
            <div className="rounded-lg border border-border bg-background/50 p-3">
              <dt className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                Cor do Som
              </dt>
              <dd className="font-semibold text-foreground mt-0.5">
                {resolveSoundColorLabel(selectedItem)}
              </dd>
            </div>
            <div className="rounded-lg border border-border bg-background/50 p-3">
              <dt className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                Projeção
              </dt>
              <dd className="font-semibold text-foreground mt-0.5">{selectedItem.projection}</dd>
            </div>
            <div className="rounded-lg border border-border bg-background/50 p-3">
              <dt className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                Durabilidade
              </dt>
              <dd className="font-semibold text-foreground mt-0.5">{selectedItem.durability}</dd>
            </div>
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
                Clima Brasil
              </dt>
              <dd className="mt-0.5">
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

          {/* Personal Rating + Catalog Link */}
          <div className="rounded-xl border border-border bg-background/60 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <RatingControl
              itemId={selectedItem.id}
              value={ratings[selectedItem.id]}
              onChange={setRating}
            />

            {selectedItem.catalogId && (
              <Link
                href={`/catalogo/${selectedItem.catalogId}`}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-neon px-4 py-2.5 text-sm font-bold text-white dark:text-slate-950 hover:opacity-90 transition-opacity"
              >
                Ver ficha completa e avaliar
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>

          {/* 4 Marketplaces + 5th Store Option */}
          <div className="space-y-2.5">
            <h4 className="font-playfair text-lg font-bold text-foreground">
              Onde encontrar
            </h4>
            <StorePurchaseGrid
              stores={selectedItem.stores}
              itemName={selectedItem.name}
              layout="grid"
            />
          </div>
        </article>
      )}

      {/* Collapsed Full List Toggle Below the Chart */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            aria-expanded={listOpen}
            aria-controls="sound-chart-full-list"
            onClick={() => setListOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-bold text-foreground hover:border-neon hover:text-neon transition-colors cursor-pointer"
          >
            <span>
              {listOpen
                ? 'Recolher lista'
                : `Ver lista completa (${filteredItems.length} ${
                    filteredItems.length === 1 ? 'item' : 'itens'
                  })`}
            </span>
            {listOpen ? (
              <ChevronUp className="h-4 w-4 text-neon" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-neon" aria-hidden="true" />
            )}
          </button>

          {compareLimitNotice && (
            <p
              role="status"
              className="rounded-lg border border-orange/50 bg-orange/15 px-3 py-1 text-xs font-bold text-orange"
            >
              Limite atingido: compare até 3 itens por vez.
            </p>
          )}
        </div>

        {listOpen && (
          <div id="sound-chart-full-list">
            {filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
                <p className="font-playfair text-lg font-bold text-foreground">
                  Nenhum resultado para os filtros selecionados
                </p>
                <p className="text-sm opacity-75 mt-1">
                  Tente ampliar o preço máximo ou remover algum filtro para explorar todo o acervo.
                </p>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetFilterValues}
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
                  const saveKey = getSaveKey(item);
                  const itemSaved = isSaved(saveKey);
                  const userScore = ratings[item.id];
                  const isPinned = compareIds.includes(item.id);
                  const isSelected = selectedItemId === item.id;

                  return (
                    <article
                      key={item.id}
                      className={`flex flex-col rounded-2xl border bg-surface p-4 sm:p-5 transition-colors ${
                        isSelected
                          ? 'border-neon ring-1 ring-neon/50'
                          : isPinned
                            ? 'border-orange'
                            : 'border-border hover:border-neon/60'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md border border-border bg-white p-0.5 shadow-xs">
                          <ProductTileArt
                            item={item}
                            imageFailed={failedImageIds.has(item.id)}
                            onImageError={handleImageError}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-playfair text-base sm:text-lg font-bold leading-snug text-foreground">
                            {item.name}
                          </h4>
                          <p className="text-[11px] font-semibold text-foreground/75 mt-0.5">
                            Marca: {item.brand}
                          </p>
                        </div>
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px]">
                        <span className="rounded-md border border-border bg-background px-2 py-0.5 font-bold text-foreground">
                          Nível: {item.level}
                        </span>
                        {item.qualityGrade && (
                          <span className="rounded-md border border-neon/40 bg-neon/10 px-2 py-0.5 font-bold text-neon">
                            Qualidade: {item.qualityGrade}
                          </span>
                        )}
                      </div>

                      <p className="mt-2.5 text-xs opacity-75 line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>

                      {/* Badges */}
                      <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                        <span className="rounded-md border border-border bg-background/70 px-2 py-0.5 font-medium">
                          {resolveSoundColorLabel(item)}
                        </span>
                        <span className="rounded-md border border-border bg-background/70 px-2 py-0.5 font-medium">
                          Proj.: {item.projection}
                        </span>
                        <span className="rounded-md border border-border bg-background/70 px-2 py-0.5 font-medium">
                          Dur.: {item.durability}
                        </span>
                        {item.communityScore !== undefined && item.communityScore > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 font-bold text-amber-800 dark:text-amber-300 tabular-nums">
                            <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                            {item.communityScore.toFixed(1)}
                          </span>
                        )}
                      </div>

                      {/* Quick Rating Row */}
                      <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-border/70 bg-background/60 px-2.5 py-1.5 text-xs">
                        <span className="font-semibold opacity-75">Sua nota (0–10):</span>
                        <div className="flex items-center gap-1.5">
                          <select
                            aria-label={`Sua nota para ${item.name}`}
                            value={userScore === undefined ? '' : String(userScore)}
                            onChange={(e) => {
                              const raw = e.target.value;
                              setRating(item.id, raw === '' ? null : Number(raw));
                            }}
                            className="rounded border border-border bg-surface px-2 py-0.5 text-xs font-bold text-foreground focus:border-neon focus:outline-none tabular-nums"
                          >
                            <option value="">—</option>
                            {Array.from({ length: 11 }, (_, n) => (
                              <option key={n} value={String(n)}>
                                {n}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => toggleSaved(saveKey)}
                            aria-pressed={itemSaved}
                            aria-label={itemSaved ? `Remover ${item.name} dos salvos` : `Salvar ${item.name}`}
                            className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-bold transition-colors cursor-pointer ${
                              itemSaved
                                ? 'border-neon bg-neon text-white dark:text-slate-950'
                                : 'border-border bg-surface text-foreground hover:border-neon hover:text-neon'
                            }`}
                          >
                            <Bookmark
                              className={`h-3 w-3 ${itemSaved ? 'fill-current' : ''}`}
                              aria-hidden="true"
                            />
                            {itemSaved ? 'Salva' : 'Salvar'}
                          </button>
                        </div>
                      </div>

                      {/* Footer Price + Actions */}
                      <div className="mt-auto pt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-border/70">
                        <div>
                          <span className="block text-[10px] uppercase tracking-wider opacity-60">
                            Faixa estimada
                          </span>
                          <span className="text-sm font-bold text-neon tabular-nums">
                            {formatPriceRange(item.priceMin, item.priceMax)}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleCompare(item.id)}
                            aria-pressed={isPinned}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                              isPinned
                                ? 'border-orange bg-orange/15 text-orange'
                                : 'border-border bg-background text-foreground hover:border-neon/60'
                            }`}
                          >
                            {isPinned ? (
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <ArrowRightLeft className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{isPinned ? 'Na lista' : 'Comparar'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => selectItem(item)}
                            className="inline-flex items-center gap-1 rounded-lg bg-neon px-3 py-1.5 text-xs font-bold text-white dark:text-slate-950 hover:opacity-90 transition-opacity cursor-pointer"
                          >
                            Ver detalhes
                          </button>
                        </div>
                      </div>

                      {item.catalogId && (
                        <Link
                          href={`/catalogo/${item.catalogId}`}
                          className="mt-2.5 inline-flex items-center justify-center gap-1 rounded-lg border border-neon/40 bg-neon/5 px-3 py-1.5 text-xs font-bold text-neon hover:bg-neon/15 transition-colors"
                        >
                          Ver ficha completa e avaliar
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Store Invitation Banner Below List Toggle */}
      <div className="rounded-2xl border border-dashed border-neon/50 bg-surface p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neon/40 bg-neon/10 text-neon">
            <Store className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-playfair text-lg font-bold text-foreground">
              Sua loja de música aqui
            </h3>
            <p className="text-xs sm:text-sm opacity-75">
              Quer ver sua loja nesta lista junto às 4 principais plataformas de compra?
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/musica/parceria-lojas"
            className="inline-flex items-center gap-1.5 rounded-xl bg-neon px-4 py-2 text-xs sm:text-sm font-bold text-white dark:text-slate-950 hover:opacity-90 transition-opacity"
          >
            Anunciar minha loja
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/musica/parceria-lojas/contrato"
            className="inline-flex items-center gap-1 rounded-xl border border-border bg-background px-3 py-2 text-xs sm:text-sm font-semibold text-foreground hover:border-neon hover:text-neon transition-colors"
          >
            Ler contrato
          </Link>
        </div>
      </div>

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
                <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-border bg-surface">
                      <th className="p-3 font-bold uppercase tracking-wider opacity-70 w-36">
                        Atributo
                      </th>
                      {compareItems.map((item) => (
                        <th key={item.id} className="p-3 font-playfair text-sm font-bold text-foreground">
                          <div className="flex items-center gap-2">
                            <span className="h-8 w-8 shrink-0 overflow-hidden rounded">
                              <ProductTileArt
                                item={item}
                                imageFailed={failedImageIds.has(item.id)}
                                onImageError={handleImageError}
                              />
                            </span>
                            <div className="min-w-0">
                              <span className="block leading-tight">{item.name}</span>
                              <span className="block text-[10px] font-sans font-semibold text-foreground/70 mt-0.5">
                                Marca: {item.brand}
                              </span>
                            </div>
                          </div>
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
                      <td className="p-3 font-bold opacity-75">Cor do Som</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3">
                          {resolveSoundColorLabel(item)}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-border/70">
                      <td className="p-3 font-bold opacity-75">Projeção / Durabilidade</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3">
                          {item.projection} · {item.durability}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-border/70">
                      <td className="p-3 font-bold opacity-75">Nível / Qualidade</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3">
                          {item.qualityGrade ? `${item.level} (${item.qualityGrade})` : item.level}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-border/70">
                      <td className="p-3 font-bold opacity-75">Comunidade / Sua nota</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3 tabular-nums">
                          {item.communityScore !== undefined && item.communityScore > 0
                            ? `${item.communityScore.toFixed(1)}/10`
                            : '—'}{' '}
                          /{' '}
                          {ratings[item.id] !== undefined ? `${ratings[item.id]}/10` : '—'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 font-bold opacity-75 align-top">Onde comprar</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3 align-top">
                          <div className="flex flex-wrap gap-1.5">
                            {getOrderedStores(item.stores).map((store) => (
                              <a
                                key={store.store}
                                href={store.url}
                                target="_blank"
                                rel="noopener noreferrer sponsored"
                                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-semibold text-foreground hover:border-neon hover:text-neon"
                              >
                                <StoreBrandIcon store={store.store} className="h-4 w-4" />
                                <span>{store.label}</span>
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
