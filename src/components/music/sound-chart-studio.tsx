'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { createPortal } from 'react-dom';
import {
  Fragment,
  type FormEvent,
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
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  Store,
  Tag,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { MusicStoreLink, StoreKey } from '@/lib/music-affiliate-links';
import {
  BOW_CHART_ITEMS,
  BRIDGE_CHART_ITEMS,
  buildDynamicPricePresets,
  CASE_CHART_ITEMS,
  CHINREST_CHART_ITEMS,
  ACCESSORY_CHART_ITEMS,
  ENDPIN_CHART_ITEMS,
  MUTE_CHART_ITEMS,
  TAILPIECE_CHART_ITEMS,
  buildInstrumentTypeStoreLinks,
  INSTRUMENT_TYPE_CHART_ITEMS,
  NON_VIOLIN_STRINGS,
  parseViolinCatalogToChartItems,
  RECENT_VIOLIN_STRINGS,
  resolveItemPriceRange,
  ROSIN_CHART_ITEMS,
  SHOULDER_REST_CHART_ITEMS,
  type MusicEquipmentTab,
  type SoundChartItem,
  type SoundChartPricePreset,
  type StringInstrumentTab,
  type VisualShapeKind,
} from '@/lib/music-sound-charts-data';
import { createClient as createSupabaseBrowserClient } from '@/lib/supabase/client';
import { DualRangeSlider } from './dual-range-slider';
import {
  CompactStoreRow,
  StoreBrandIcon,
  StorePurchaseGrid,
} from './music-store-links';
import { useSavedStrings } from './sortable-specs-table';
import {
  setSelectedMusicInstrument,
  useSelectedMusicInstrument,
} from './use-selected-instrument';
import {
  getMusicInstrumentMeta,
  normalizeMusicInstrument,
} from '@/lib/music-instrument-context';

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
type PricePresetKey = string;
type LevelFilter = 'todos' | SoundChartItem['level'];
type ChartPosition = { x: number; y: number };
type ChartListSortKey = 'item' | 'level' | 'material' | 'profile' | 'price' | 'score';

const CANVAS_W = 1640;
const CANVAS_H = 1180;
const TILE_SIZE = 83;
const MIN_AXIS_SEP_X = TILE_SIZE + 18;
const MIN_AXIS_SEP_Y = TILE_SIZE + 32;
const CANVAS_PAD = 84;
const MIN_ZOOM = 0.35;
const MAX_ZOOM = 2.8;
const MOBILE_GESTURE_SEEN_KEY = 'nkl_chart_mobile_gesture_seen_v1';

const USER_RATINGS_STORAGE_KEY = 'nkl_user_music_ratings_v1';
const USER_RATINGS_EVENT = 'nkl:user-music-ratings-changed';
const EMPTY_RATINGS_RAW = '{}';
const USER_REVIEWS_STORAGE_KEY = 'nkl_user_music_reviews_v2';
const USER_REVIEWS_EVENT = 'nkl:user-music-reviews-changed';
const EMPTY_REVIEWS_RAW = '{}';

type AxisReviewPosition = 'lower' | 'correct' | 'higher';
type HorizontalReviewPosition = 'left' | 'correct' | 'right';

type UserMusicReview = {
  score?: number;
  xPosition?: HorizontalReviewPosition;
  yPosition?: AxisReviewPosition;
  projection?: number;
  durability?: number;
  valueForMoney?: number;
  comment?: string;
  updatedAt: string;
};

type UserMusicReviewDraft = {
  score: number | null;
  xPosition: HorizontalReviewPosition | '';
  yPosition: AxisReviewPosition | '';
  projection: number | null;
  durability: number | null;
  valueForMoney: number | null;
  comment: string;
};

const EMPTY_USER_MUSIC_REVIEW_DRAFT: UserMusicReviewDraft = {
  score: null,
  xPosition: '',
  yPosition: '',
  projection: null,
  durability: null,
  valueForMoney: null,
  comment: '',
};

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
      key: 'tipos-instrumento',
      label: 'Tipos de Instrumento',
      shortLabel: 'Tipos',
      description:
        'Da fábrica e madeiras não tradicionais até oficina, acabados no branco e luthiers de autor (referência para violino, viola, cello e baixo).',
      defaultShape: 'violin',
    },
    {
      key: 'acessorios',
      label: 'Acessórios',
      shortLabel: 'Acessórios',
      description: 'Cuidado, estudo e upgrades para instrumentos de cordas.',
      defaultShape: 'accessory',
    },
    {
      key: 'surdinas',
      label: 'Surdinas',
      shortLabel: 'Surdinas',
      description: 'Redução sonora para estudo, ensaio e orquestra.',
      defaultShape: 'mute',
    },
    {
      key: 'estandartes',
      label: 'Estandartes',
      shortLabel: 'Estandartes',
      description: 'Materiais e perfis de estandartes para cello e contrabaixo.',
      defaultShape: 'tailpiece',
    },
    {
      key: 'espigoes',
      label: 'Espigões',
      shortLabel: 'Espigões',
      description: 'Apoio e ergonomia para violoncelo e contrabaixo.',
      defaultShape: 'endpin',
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
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'tipos-violino') return 'tipos-instrumento';
  if (normalized === 'contrabaixo-equipamentos') return 'cordas';
  const candidate = normalized as MusicEquipmentTab;
  return VALID_TAB_KEYS.has(candidate) ? candidate : null;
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
  'tipos-instrumento': {
    xLeft: 'Tradicional / Clássico',
    xRight: 'Alternativo / Moderno / Elétrico',
    yBottom: 'Fábrica / Entrada',
    yTop: 'Autor / Master',
    xMetricLabel: 'Perfil Construtivo',
    yMetricLabel: 'Nível de Construção',
    qTopLeft: 'Clássico de Autor',
    qTopRight: 'Moderno / Elétrico Pro',
    qBottomLeft: 'Clássico de Entrada',
    qBottomRight: 'Fábrica / Alternativo',
  },
  acessorios: {
    xLeft: 'Cuidado / Proteção',
    xRight: 'Performance / Estudo',
    yBottom: 'Essencial / Dia a Dia',
    yTop: 'Luxo / Especializado',
    xMetricLabel: 'Uso / Aplicação',
    yMetricLabel: 'Nível de Especialização',
    qTopLeft: 'Cuidado Premium',
    qTopRight: 'Upgrade de Palco',
    qBottomLeft: 'Cuidado Essencial',
    qBottomRight: 'Estudo / Prático',
  },
  surdinas: {
    xLeft: 'Orquestra / Suave',
    xRight: 'Estudo / Máxima Redução',
    yBottom: 'Estudante / Simples',
    yTop: 'Profissional / Especializada',
    xMetricLabel: 'Redução Sonora',
    yMetricLabel: 'Nível de Especialização',
    qTopLeft: 'Orquestra Profissional',
    qTopRight: 'Estudo Especializado',
    qBottomLeft: 'Orquestra Essencial',
    qBottomRight: 'Estudo Simples',
  },
  estandartes: {
    xLeft: 'Tradicional / Madeira',
    xRight: 'Moderno / Compósito / Metal',
    yBottom: 'Estudante / Entrada',
    yTop: 'Acústico / Luthier / Titânio',
    xMetricLabel: 'Material',
    yMetricLabel: 'Nível Construtivo',
    qTopLeft: 'Madeira de Luthier',
    qTopRight: 'Compósito / Titânio',
    qBottomLeft: 'Madeira de Entrada',
    qBottomRight: 'Moderno Essencial',
  },
  espigoes: {
    xLeft: 'Básico / Fixo',
    xRight: 'Leve / Ergonômico / Curvo',
    yBottom: 'Essencial / Apoio',
    yTop: 'Profissional / Solista',
    xMetricLabel: 'Ergonomia / Peso',
    yMetricLabel: 'Nível de Construção',
    qTopLeft: 'Apoio Profissional',
    qTopRight: 'Ergonomia de Solista',
    qBottomLeft: 'Apoio Essencial',
    qBottomRight: 'Ergonomia Básica',
  },
};

const STORE_ORDER: ReadonlyArray<{ key: StoreKey; fallbackLabel: string }> = [
  { key: 'amazon', fallbackLabel: 'Amazon Brasil' },
  { key: 'mercado_livre', fallbackLabel: 'Mercado Livre' },
  { key: 'shopee', fallbackLabel: 'Shopee Brasil' },
  { key: 'ebay', fallbackLabel: 'eBay' },
  { key: 'aliexpress', fallbackLabel: 'AliExpress' },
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

const LEVEL_BADGE_SHORT: Record<SoundChartItem['level'], string> = {
  Estudante: 'EST',
  Intermediário: 'INT',
  Profissional: 'PRO',
  Solista: 'SOL',
};

function formatCompactAvgPrice(min: number, max: number): string {
  const safeMin = Number.isFinite(min) ? Math.max(0, min) : 0;
  const safeMax = Number.isFinite(max) ? Math.max(safeMin, max) : safeMin;
  const avg = (safeMin + safeMax) / 2;
  if (avg <= 0) return '—';
  if (avg >= 1000) {
    const k = avg / 1000;
    return `R$${k >= 10 ? Math.round(k) : k.toFixed(1).replace('.', ',')}k`;
  }
  return `R$${Math.round(avg)}`;
}

function removeNamePhrases(value: string, phrases: ReadonlyArray<string>): string {
  let result = value;
  const orderedPhrases = [...phrases].sort((a, b) => b.length - a.length);
  for (const phrase of orderedPhrases) {
    const escaped = phrase
      .split(/\s+/)
      .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('\\s+');
    result = result.replace(
      new RegExp(`(^|[^A-Za-z0-9À-ÿ])${escaped}(?=$|[^A-Za-z0-9À-ÿ])`, 'gi'),
      ' ',
    );
  }
  return result;
}

function cleanCompactName(value: string): string {
  return value
    .replace(/[()[\],.;:—–-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function compactNameKey(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .replace(/[^a-z0-9]+/g, '');
}

const INSTRUMENT_NAME_PHRASES = [
  'Violino Elétrico',
  'Violino Eletrico',
  'Electric Violin',
  'Double Bass',
  'Contrabaixo',
  'Violoncelo',
  'Violin',
  'Violino',
  'Viola',
  'Cello',
  'Bass',
];

const EQUIPMENT_NAME_PHRASES: Partial<Record<MusicEquipmentTab, ReadonlyArray<string>>> = {
  acessorios: ['Acessórios', 'Acessório', 'Accessories', 'Accessory'],
  cavaletes: ['Cavaletes', 'Cavalete', 'Bridges', 'Bridge'],
  surdinas: ['Surdinas', 'Surdina', 'Mutes', 'Mute'],
  estandartes: ['Estandartes', 'Estandarte', 'Tailpieces', 'Tailpiece'],
  espigoes: ['Espigões', 'Espigão', 'Endpins', 'Endpin'],
  espaleiras: ['Espaleiras', 'Espaleira', 'Shoulder Rests', 'Shoulder Rest'],
  queixeiras: ['Queixeiras', 'Queixeira', 'Chin Rests', 'Chin Rest'],
  arcos: ['Arcos', 'Arco', 'Bows', 'Bow'],
  estojos: ['Estojos', 'Estojo', 'Cases', 'Case'],
};

export function buildUniqueCompactTileNames(
  items: ReadonlyArray<SoundChartItem>,
  tab: MusicEquipmentTab,
): Map<string, string> {
  const sortedItems = [...items].sort((a, b) => a.id.localeCompare(b.id));
  const candidates = sortedItems.map((item) => {
    let name = item.name;
    const compactBrand =
      tab === 'cordas' ? abbreviateStringBrand(item.brand) : abbreviateBrand(item.brand);

    if (tab === 'breus') {
      name = name.replace(/^\s*Breu(?:s)?\b/i, ' ');
      const suffixes = [
        'Double Bass',
        'Contrabaixo',
        'Rosin',
        'Violin',
        'Viola',
        'Cello',
        'Bass',
      ];
      let previousName = '';
      while (name !== previousName) {
        previousName = name;
        name = removeNamePhrasesAtEnd(name, suffixes);
      }
      name = removeNamePhrases(name, [item.brand.trim()]);
      name = cleanCompactName(name);
      if (compactBrand && name) name = `${name} · ${compactBrand}`;
    } else if (tab === 'cordas') {
      name = name
        .replace(/\(\s*A\s*\/\s*D\s*\/\s*G\s*\/\s*C\s*\)/gi, ' ')
        .replace(/\b4\s*\/\s*4\b/gi, ' ');
      name = removeNamePhrases(name, [
        'Electric Violin Strings',
        'Violino Eletrico',
        'Violino Elétrico',
        'Violin Strings',
        'Double Bass',
        'Contrabaixo',
        'Violoncelo',
        'Strings',
        'Violin',
        'Violino',
        'Viola',
        'Cello',
        'Bass',
      ]);
      if (item.brand.trim()) {
        const brandPhrases = item.brand
          .trim()
          .split(/[^A-Za-z0-9À-ÿ]+/)
          .filter((word) => word.length > 2);
        name = removeNamePhrases(name, [item.brand.trim(), ...brandPhrases]);
      }
      if (compactBrand && !new RegExp(`^${compactBrand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s`, 'i').test(name)) {
        name = `${compactBrand} ${name}`;
      }
    } else if (tab === 'tipos-instrumento') {
      const number = item.name.match(/^\s*(\d+)/)?.[1];
      const level = item.chartLabel?.trim() ?? cleanCompactName(item.name);
      name = number ? `${number} · ${level}` : level;
    } else {
      name = removeNamePhrases(name, [
        ...(EQUIPMENT_NAME_PHRASES[tab] ?? []),
        ...INSTRUMENT_NAME_PHRASES,
      ]);
    }

    return { item, name: cleanCompactName(name), compactBrand };
  });

  const candidateCounts = new Map<string, number>();
  for (const candidate of candidates) {
    const key = compactNameKey(candidate.name);
    candidateCounts.set(key, (candidateCounts.get(key) ?? 0) + 1);
  }

  const names = new Map<string, string>();
  const usedNames = new Set<string>();
  for (const [index, candidate] of candidates.entries()) {
    let name = candidate.name || candidate.item.brand.trim() || `Item ${index + 1}`;
    const key = compactNameKey(name);
    if ((candidateCounts.get(key) ?? 0) > 1) {
      if (tab === 'breus' && candidate.compactBrand && !name.includes(candidate.compactBrand)) {
        name = `${name} · ${candidate.compactBrand}`;
      } else if (tab !== 'cordas') {
        const brand = tab === 'breus' ? '' : cleanCompactName(candidate.item.brand);
        name = brand ? `${brand} ${name}` : `${name} ${index + 1}`;
      }
    }

    const baseName = name;
    let suffix = 2;
    while (usedNames.has(compactNameKey(name))) {
      name = `${baseName} ${suffix}`;
      suffix += 1;
    }
    usedNames.add(compactNameKey(name));
    names.set(candidate.item.id, name);
  }
  return names;
}

function abbreviateBrand(brand: string): string {
  const normalized = brand.trim();
  if (!normalized) return '';
  if (/^pirastro$/i.test(normalized)) return 'Pir.';
  if (/^thomastik(?:-infeld)?$/i.test(normalized)) return 'Thom.';
  if (/^d['’]addario$/i.test(normalized)) return "D'Ad.";
  if (/^super-sens(?:itive)?$/i.test(normalized)) return 'S-S.';
  const firstWord = normalized.split(/[\s-]+/)[0];
  return firstWord ? `${firstWord[0].toLocaleUpperCase('pt-BR')}.` : '';
}

function abbreviateStringBrand(brand: string): string {
  const initial = brand.trim().match(/[A-Za-z0-9À-ÿ]/)?.[0];
  return initial ? `${initial.toLocaleUpperCase('pt-BR')}.` : '';
}

function removeNamePhrasesAtEnd(value: string, phrases: ReadonlyArray<string>): string {
  let result = value;
  const orderedPhrases = [...phrases].sort((a, b) => b.length - a.length);
  for (const phrase of orderedPhrases) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    result = result.replace(new RegExp(`(?:^|\\s)${escaped}\\s*$`, 'i'), ' ');
  }
  return result;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function matchesPricePreset(
  item: SoundChartItem,
  preset: SoundChartPricePreset,
): boolean {
  if (preset.key === 'all') return true;
  if (preset.min !== undefined && item.priceMax < preset.min) return false;
  if (preset.max !== undefined && item.priceMin > preset.max) return false;
  return true;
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
  if (typeof window === 'undefined') return () => { };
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

function useUserMusicRatings() {
  const raw = useSyncExternalStore(
    subscribeUserRatings,
    getUserRatingsSnapshot,
    getUserRatingsServerSnapshot,
  );
  const ratings = useMemo(() => parseRatingsMap(raw), [raw]);

  return ratings;
}

function subscribeUserReviews(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => { };
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === USER_REVIEWS_STORAGE_KEY) {
      callback();
    }
  };
  const handleCustom = () => callback();
  window.addEventListener('storage', handleStorage);
  window.addEventListener(USER_REVIEWS_EVENT, handleCustom);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(USER_REVIEWS_EVENT, handleCustom);
  };
}

function getUserReviewsSnapshot(): string {
  if (typeof window === 'undefined') return EMPTY_REVIEWS_RAW;
  try {
    return window.localStorage.getItem(USER_REVIEWS_STORAGE_KEY) ?? EMPTY_REVIEWS_RAW;
  } catch {
    return EMPTY_REVIEWS_RAW;
  }
}

function getUserReviewsServerSnapshot(): string {
  return EMPTY_REVIEWS_RAW;
}

function parseUserReviews(raw: string): Record<string, UserMusicReview> {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const result: Record<string, UserMusicReview> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
      const source = value as Record<string, unknown>;
      const review: UserMusicReview = {
        updatedAt: typeof source.updatedAt === 'string' ? source.updatedAt : '',
      };
      if (typeof source.score === 'number' && source.score >= 0 && source.score <= 10) {
        review.score = Math.round(source.score);
      }
      if (source.xPosition === 'left' || source.xPosition === 'correct' || source.xPosition === 'right') {
        review.xPosition = source.xPosition;
      }
      if (source.yPosition === 'lower' || source.yPosition === 'correct' || source.yPosition === 'higher') {
        review.yPosition = source.yPosition;
      }
      if (typeof source.projection === 'number' && source.projection >= 1 && source.projection <= 5) {
        review.projection = Math.round(source.projection);
      }
      if (typeof source.durability === 'number' && source.durability >= 1 && source.durability <= 5) {
        review.durability = Math.round(source.durability);
      }
      if (typeof source.valueForMoney === 'number' && source.valueForMoney >= 1 && source.valueForMoney <= 5) {
        review.valueForMoney = Math.round(source.valueForMoney);
      }
      if (typeof source.comment === 'string') {
        review.comment = source.comment.slice(0, 2000);
      }
      result[key] = review;
    }
    return result;
  } catch {
    return {};
  }
}

function useUserMusicReviews() {
  const raw = useSyncExternalStore(
    subscribeUserReviews,
    getUserReviewsSnapshot,
    getUserReviewsServerSnapshot,
  );
  return useMemo(() => parseUserReviews(raw), [raw]);
}

function writeUserMusicReview(itemId: string, draft: UserMusicReviewDraft): boolean {
  if (typeof window === 'undefined') return false;

  const review: UserMusicReview = { updatedAt: new Date().toISOString() };
  if (draft.score !== null) review.score = clamp(Math.round(draft.score), 0, 10);
  if (draft.xPosition) review.xPosition = draft.xPosition;
  if (draft.yPosition) review.yPosition = draft.yPosition;
  if (draft.projection !== null) review.projection = clamp(Math.round(draft.projection), 1, 5);
  if (draft.durability !== null) review.durability = clamp(Math.round(draft.durability), 1, 5);
  if (draft.valueForMoney !== null) review.valueForMoney = clamp(Math.round(draft.valueForMoney), 1, 5);
  const comment = draft.comment.trim().slice(0, 2000);
  if (comment) review.comment = comment;

  try {
    const reviews = parseUserReviews(
      window.localStorage.getItem(USER_REVIEWS_STORAGE_KEY) ?? EMPTY_REVIEWS_RAW,
    );
    reviews[itemId] = review;
    window.localStorage.setItem(USER_REVIEWS_STORAGE_KEY, JSON.stringify(reviews));

    const ratings = parseRatingsMap(
      window.localStorage.getItem(USER_RATINGS_STORAGE_KEY) ?? EMPTY_RATINGS_RAW,
    );
    if (review.score === undefined) {
      delete ratings[itemId];
    } else {
      ratings[itemId] = review.score;
    }
    window.localStorage.setItem(USER_RATINGS_STORAGE_KEY, JSON.stringify(ratings));
    window.dispatchEvent(new CustomEvent(USER_REVIEWS_EVENT));
    window.dispatchEvent(new CustomEvent(USER_RATINGS_EVENT));
    return true;
  } catch (error) {
    if (
      error instanceof Error &&
      (error.name === 'SecurityError' || error.name === 'QuotaExceededError')
    ) {
      return false;
    }
    throw error;
  }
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

  if (shape === 'accessory') {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="44" height="44" rx="8" fill="#f8fafc" stroke={accent} strokeWidth="2" />
        <path
          d="M14 12h20a3 3 0 0 1 3 3v19H11V15a3 3 0 0 1 3-3z"
          fill={accent}
          fillOpacity="0.2"
          stroke={accent}
          strokeWidth="1.8"
        />
        <path d="M17 12v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" fill="none" stroke={accent} strokeWidth="2" />
        <path d="M17 21h14M17 26h10" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        <text
          x="24"
          y="39"
          textAnchor="middle"
          fill={accent}
          fontSize="7"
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
  const categoryColor = resolveCategoryStyle(item).color;
  const shape = resolveVisualShape(item);
  const shortCode = item.shortCode?.trim() || deriveShortCode(item.name);
  const hasImage = Boolean(item.imageUrl && item.imageUrl.trim() !== '') && !imageFailed;
  const imageSrc = item.imageUrl
    ? `${item.imageUrl}${item.imageUrl.includes('?') ? '&' : '?'}v=4`
    : '';

  if (hasImage && item.imageUrl) {
    return (
      <span
        className="flex h-full w-full items-center justify-center overflow-hidden rounded-md border-[3px] bg-white p-0"
        style={{
          borderColor: categoryColor,
          boxShadow: '0 0 0 1px var(--background)',
        }}
      >
        <img
          src={imageSrc}
          alt={item.name}
          loading="lazy"
          draggable={false}
          onError={() => onImageError(item.id)}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className="flex h-full w-full items-center justify-center overflow-hidden rounded-md border-[3px] bg-background p-0"
      style={{
        borderColor: categoryColor,
        boxShadow: '0 0 0 1px var(--background)',
      }}
    >
      <ProductShapeSvg shape={shape} accent={accent} shortCode={shortCode} />
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Deterministic AABB Separation Layout (0% tile overlap, neat clusters)      */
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
  const midX = CANVAS_W / 2;
  const midY = CANVAS_H / 2;
  const spanX = maxX - minX;
  const spanY = maxY - minY;

  const hasChartLabels = sorted.some(
    (item) => item.tab === 'tipos-instrumento' && Boolean(item.chartLabel),
  );
  const minSepX = MIN_AXIS_SEP_X + (hasChartLabels ? 36 : 0);
  const minSepY = MIN_AXIS_SEP_Y + (hasChartLabels ? 26 : 0);

  const nodes = sorted.map((item) => {
    const targetX = clamp(minX + (item.x / 100) * spanX, minX, maxX);
    const targetY = clamp(minY + ((100 - item.y) / 100) * spanY, minY, maxY);
    const qLeft = item.x < 50;
    const qTop = item.y >= 50;
    return {
      item,
      x: targetX,
      y: targetY,
      targetX,
      targetY,
      qMinX: qLeft ? minX : midX + TILE_SIZE * 0.65,
      qMaxX: qLeft ? midX - TILE_SIZE * 0.65 : maxX,
      qMinY: qTop ? minY : midY + TILE_SIZE * 0.65,
      qMaxY: qTop ? midY - TILE_SIZE * 0.65 : maxY,
    };
  });

  // Main AABB separation passes with decaying attraction + quadrant preservation
  const maxPasses = 140;
  for (let pass = 0; pass < maxPasses; pass += 1) {
    let moved = false;
    const attract = 0.06 * (1 - pass / (maxPasses * 1.15));
    const keepQuadrant = pass < 100;

    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);

        if (absX < minSepX && absY < minSepY) {
          const overlapX = minSepX - absX;
          const overlapY = minSepY - absY;
          if (absX < 0.01 && absY < 0.01) {
            const angle = ((i * 137.508 + j * 47.1) % 360) * (Math.PI / 180);
            a.x -= Math.cos(angle) * minSepX * 0.52;
            a.y -= Math.sin(angle) * minSepY * 0.52;
            b.x += Math.cos(angle) * minSepX * 0.52;
            b.y += Math.sin(angle) * minSepY * 0.52;
          } else if (overlapX <= overlapY) {
            const dir = dx >= 0 ? 1 : -1;
            const push = overlapX * 0.52;
            a.x -= dir * push;
            b.x += dir * push;
          } else {
            const dir = dy >= 0 ? 1 : -1;
            const push = overlapY * 0.52;
            a.y -= dir * push;
            b.y += dir * push;
          }
          moved = true;
        }
      }
    }

    for (let i = 0; i < nodes.length; i += 1) {
      const n = nodes[i];
      if (attract > 0.002) {
        const pullX = (n.targetX - n.x) * attract;
        const pullY = (n.targetY - n.y) * attract;
        if (Math.abs(pullX) > 0.05 || Math.abs(pullY) > 0.05) {
          n.x += pullX;
          n.y += pullY;
          moved = true;
        }
      }
      if (keepQuadrant) {
        n.x = clamp(n.x, n.qMinX, n.qMaxX);
        n.y = clamp(n.y, n.qMinY, n.qMaxY);
      } else {
        n.x = clamp(n.x, minX, maxX);
        n.y = clamp(n.y, minY, maxY);
      }
    }

    if (!moved && pass > 40) break;
  }

  // Final strict pure-AABB sweep (zero attraction) guaranteeing no stacked tiles
  for (let pass = 0; pass < 80; pass += 1) {
    let adjusted = false;
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        if (absX < minSepX && absY < minSepY) {
          const overlapX = minSepX - absX;
          const overlapY = minSepY - absY;
          if (overlapX <= overlapY) {
            const dir = dx >= 0 ? 1 : -1;
            const push = overlapX * 0.52;
            a.x = clamp(a.x - dir * push, minX, maxX);
            b.x = clamp(b.x + dir * push, minX, maxX);
          } else {
            const dir = dy >= 0 ? 1 : -1;
            const push = overlapY * 0.52;
            a.y = clamp(a.y - dir * push, minY, maxY);
            b.y = clamp(b.y + dir * push, minY, maxY);
          }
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
/* Main Studio Component                                                      */
/* -------------------------------------------------------------------------- */

export function SoundChartStudio({ violinStrings }: SoundChartStudioProps) {
  const searchParams = useSearchParams();
  const detailPanelRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const tileDragRef = useRef<{ itemId: string; pointerId: number } | null>(null);
  const plottedTilesRef = useRef<PositionedChartItem[]>([]);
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
  const reviewDialogRef = useRef<HTMLDivElement | null>(null);
  const { isSaved, toggleSaved } = useSavedStrings();
  const ratings = useUserMusicRatings();
  const reviews = useUserMusicReviews();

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
      ...INSTRUMENT_TYPE_CHART_ITEMS,
      ...ACCESSORY_CHART_ITEMS,
      ...MUTE_CHART_ITEMS,
      ...TAILPIECE_CHART_ITEMS,
      ...ENDPIN_CHART_ITEMS,
    ];
  }, [violinStrings]);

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

  const { instrument: globalInstrument, meta: globalInstrumentMeta } =
    useSelectedMusicInstrument();
  const urlTabParam = searchParams.get('tab');
  const urlInstrumentParam = searchParams.get('instrument');

  // Initialize from URL query parameters (?tab=...&instrument=...), falling back to global instrument
  const initialSelection = useMemo<{ tab: MusicEquipmentTab; instrument: InstrumentFilter }>(() => {
    const urlTab = parseTabParam(urlTabParam) ?? 'cordas';
    const validSubtabs = getAvailableSubtabs(urlTab);
    const urlInstrument = parseInstrumentParam(urlInstrumentParam);
    if (urlInstrument && validSubtabs.includes(urlInstrument)) {
      return { tab: urlTab, instrument: urlInstrument };
    }
    if (validSubtabs.includes(globalInstrumentMeta.soundChartKey)) {
      return { tab: urlTab, instrument: globalInstrumentMeta.soundChartKey };
    }
    return {
      tab: urlTab,
      instrument: validSubtabs[0] ?? 'violino',
    };
  }, [urlTabParam, urlInstrumentParam, getAvailableSubtabs, globalInstrumentMeta.soundChartKey]);

  const [activeTab, setActiveTab] = useState<MusicEquipmentTab>(initialSelection.tab);
  const [activeInstrument, setActiveInstrument] = useState<InstrumentFilter>(
    initialSelection.instrument,
  );
  const lastAppliedGlobalRef = useRef(globalInstrument);
  const lastSeenUrlRef = useRef(`${urlTabParam ?? ''}|${urlInstrumentParam ?? ''}`);
  const lastAppliedUrlRef = useRef(`${urlTabParam ?? ''}|${urlInstrumentParam ?? ''}`);

  // Collapsed by default: 100% focus on the 2D visual chart
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [listOpen, setListOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [pricePreset, setPricePreset] = useState<PricePresetKey>('all');
  const [priceRange, setPriceRange] = useState<[number, number] | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<string>('todos');
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>('todos');
  const [minimumScore, setMinimumScore] = useState<number | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string>('todos');
  const [onlyHighClimate, setOnlyHighClimate] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);

  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [purchaseOpenId, setPurchaseOpenId] = useState<string | null>(null);
  const [reviewItemId, setReviewItemId] = useState<string | null>(null);
  const [reviewDraft, setReviewDraft] = useState<UserMusicReviewDraft>(
    EMPTY_USER_MUSIC_REVIEW_DRAFT,
  );
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [communityAverages, setCommunityAverages] = useState<
    Record<string, { avgX: number; avgY: number; count: number }>
  >({});
  const [draftPositions, setDraftPositions] = useState<Record<string, ChartPosition>>({});
  const [isReorganizing, setIsReorganizing] = useState(false);
  const [voteMessage, setVoteMessage] = useState<string | null>(null);
  const [voteLoginRequired, setVoteLoginRequired] = useState(false);
  const [isSavingVotes, setIsSavingVotes] = useState(false);
  const [suggestionModalOpen, setSuggestionModalOpen] = useState(false);
  const [suggestionSubmitting, setSuggestionSubmitting] = useState(false);
  const [suggestionMessage, setSuggestionMessage] = useState<string | null>(null);
  const [suggestionForm, setSuggestionForm] = useState({
    tab: initialSelection.tab,
    instrument: initialSelection.instrument,
    itemName: '',
    brand: '',
    estimatedPrice: '',
    referenceUrl: '',
    notes: '',
  });
  const [showMobileGestureTutorial, setShowMobileGestureTutorial] = useState(false);
  const dismissMobileGestureTutorial = useCallback(() => {
    if (!showMobileGestureTutorial) return;
    setShowMobileGestureTutorial(false);
    try {
      window.localStorage.setItem(MOBILE_GESTURE_SEEN_KEY, '1');
    } catch {
      return;
    }
  }, [showMobileGestureTutorial]);

  const tabCounts = useMemo<Record<MusicEquipmentTab, number>>(() => {
    const counts: Record<MusicEquipmentTab, number> = {
      cordas: 0,
      breus: 0,
      cavaletes: 0,
      espaleiras: 0,
      queixeiras: 0,
      arcos: 0,
      estojos: 0,
      'tipos-instrumento': 0,
      acessorios: 0,
      surdinas: 0,
      estandartes: 0,
      espigoes: 0,
    };
    for (const item of allItems) {
      if (!(item.tab in counts)) continue;
      if (
        activeInstrument === 'todos' ||
        item.instrument === activeInstrument ||
        item.instruments.includes(activeInstrument)
      ) {
        counts[item.tab] += 1;
      }
    }
    return counts;
  }, [allItems, activeInstrument]);

  useEffect(() => {
    const controller = new AbortController();
    const query = new URLSearchParams({
      tab: activeTab,
      instrument: serializeInstrumentParam(activeInstrument),
    });

    void fetch(`/api/music/chart-votes?${query.toString()}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) {
          setCommunityAverages({});
          return;
        }
        const payload: unknown = await response.json();
        if (!payload || typeof payload !== 'object') {
          setCommunityAverages({});
          return;
        }
        const data = payload as {
          ok?: unknown;
          pendingMigration?: unknown;
          averages?: unknown;
        };
        if (
          data.ok !== true ||
          data.pendingMigration === true ||
          !data.averages ||
          typeof data.averages !== 'object'
        ) {
          setCommunityAverages({});
          return;
        }
        const nextAverages: Record<string, { avgX: number; avgY: number; count: number }> = {};
        for (const [itemId, value] of Object.entries(data.averages)) {
          if (!value || typeof value !== 'object') continue;
          const average = value as { avgX?: unknown; avgY?: unknown; count?: unknown };
          if (
            typeof average.avgX === 'number' &&
            Number.isFinite(average.avgX) &&
            typeof average.avgY === 'number' &&
            Number.isFinite(average.avgY) &&
            typeof average.count === 'number' &&
            Number.isFinite(average.count)
          ) {
            nextAverages[itemId] = {
              avgX: average.avgX,
              avgY: average.avgY,
              count: average.count,
            };
          }
        }
        setCommunityAverages(nextAverages);
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === 'AbortError') return;
      });

    return () => controller.abort();
  }, [activeTab, activeInstrument]);

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth >= 768) return;
    const frame = window.requestAnimationFrame(() => {
      try {
        setShowMobileGestureTutorial(!window.localStorage.getItem(MOBILE_GESTURE_SEEN_KEY));
      } catch {
        setShowMobileGestureTutorial(true);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!showMobileGestureTutorial) return;
    const timer = window.setTimeout(() => dismissMobileGestureTutorial(), 4500);
    return () => window.clearTimeout(timer);
  }, [showMobileGestureTutorial, dismissMobileGestureTutorial]);

  // Sync when header links navigate inside /guia-de-cordas (?tab=...&instrument=...)
  useEffect(() => {
    const signature = `${urlTabParam ?? ''}|${urlInstrumentParam ?? ''}`;
    if (signature === lastSeenUrlRef.current) return;
    lastSeenUrlRef.current = signature;
    if (signature === lastAppliedUrlRef.current) return;
    lastAppliedUrlRef.current = signature;

    const nextTab = parseTabParam(urlTabParam) ?? 'cordas';
    const validSubtabs = getAvailableSubtabs(nextTab);
    const parsedUrlInst = parseInstrumentParam(urlInstrumentParam);
    const normalizedGlobal = normalizeMusicInstrument(urlInstrumentParam);
    if (normalizedGlobal) {
      setSelectedMusicInstrument(normalizedGlobal);
      lastAppliedGlobalRef.current = normalizedGlobal;
    }

    const nextInstrument =
      parsedUrlInst && validSubtabs.includes(parsedUrlInst)
        ? parsedUrlInst
        : validSubtabs.includes(globalInstrumentMeta.soundChartKey)
          ? globalInstrumentMeta.soundChartKey
          : (validSubtabs[0] ?? 'violino');

    const rafId = window.requestAnimationFrame(() => {
      setActiveTab(nextTab);
      setActiveInstrument(nextInstrument);
      setHoveredItemId(null);
      setSelectedItemId(null);
      setDraftPositions({});
      setIsReorganizing(false);
      setVoteMessage(null);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [urlTabParam, urlInstrumentParam, getAvailableSubtabs, globalInstrumentMeta.soundChartKey]);

  // Sync when user changes instrument directly from the global header
  useEffect(() => {
    if (globalInstrument === lastAppliedGlobalRef.current) return;
    lastAppliedGlobalRef.current = globalInstrument;
    const validSubtabs = getAvailableSubtabs(activeTab);
    const mapped = getMusicInstrumentMeta(globalInstrument).soundChartKey;
    if (!validSubtabs.includes(mapped) || activeInstrument === mapped) return;

    const rafId = window.requestAnimationFrame(() => {
      setActiveInstrument(mapped);
      setHoveredItemId(null);
      setSelectedItemId(null);
      setDraftPositions({});
      setIsReorganizing(false);
      setVoteMessage(null);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [globalInstrument, activeTab, activeInstrument, getAvailableSubtabs]);
  const [legendPanelOpen, setLegendPanelOpen] = useState(false);
  const [showNameBadge, setShowNameBadge] = useState(true);
  const [showPriceBadge, setShowPriceBadge] = useState(true);
  const [showLevelBadge, setShowLevelBadge] = useState(false);
  const [showScoreBadge, setShowScoreBadge] = useState(true);
  const [listSortKey, setListSortKey] = useState<ChartListSortKey>('item');
  const [listSortDirection, setListSortDirection] = useState<'asc' | 'desc'>('asc');
  const activeBadgeCount =
    (showNameBadge ? 1 : 0) +
    (showPriceBadge ? 1 : 0) +
    (showLevelBadge ? 1 : 0) +
    (showScoreBadge ? 1 : 0);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const frameId = window.requestAnimationFrame(() => {
      if (desktopQuery.matches) setLegendPanelOpen(true);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const [zoom, setZoom] = useState(0.72);
  const [fitZoom, setFitZoom] = useState(0.72);
  const fitZoomRef = useRef(0.72);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareExpanded, setCompareExpanded] = useState(false);
  const [compareLimitNotice, setCompareLimitNotice] = useState(false);
  const [failedImageIds, setFailedImageIds] = useState<ReadonlySet<string>>(() => new Set());

  const applyView = useCallback((nextZoom: number, nextPanX: number, nextPanY: number) => {
    const effectiveMinZoom = Math.max(MIN_ZOOM, fitZoomRef.current);
    const clampedZoom = clamp(nextZoom, effectiveMinZoom, MAX_ZOOM);

    let clampedPanX = nextPanX;
    let clampedPanY = nextPanY;
    const el = viewportRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const scaledW = CANVAS_W * clampedZoom;
        const scaledH = CANVAS_H * clampedZoom;
        const edgeMargin = 24;

        if (scaledW <= rect.width - edgeMargin * 2) {
          clampedPanX = (rect.width - scaledW) / 2;
        } else {
          clampedPanX = clamp(nextPanX, rect.width - scaledW - edgeMargin, edgeMargin);
        }

        if (scaledH <= rect.height - edgeMargin * 2) {
          clampedPanY = (rect.height - scaledH) / 2;
        } else {
          clampedPanY = clamp(nextPanY, rect.height - scaledH - edgeMargin, edgeMargin);
        }
      }
    }

    viewStateRef.current = { zoom: clampedZoom, panX: clampedPanX, panY: clampedPanY };
    setZoom(clampedZoom);
    setPan({ x: clampedPanX, y: clampedPanY });
  }, []);

  const centerCanvas = useCallback(
    (customZoom?: number) => {
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const desktopFit = rect.width >= 768 && plottedTilesRef.current.length > 0;
      let minX = 0;
      let maxX = CANVAS_W;
      let minY = 0;
      let maxY = CANVAS_H;
      if (desktopFit) {
        minX = Math.min(...plottedTilesRef.current.map((tile) => tile.plotX - 65));
        maxX = Math.max(...plottedTilesRef.current.map((tile) => tile.plotX + 65));
        minY = Math.min(...plottedTilesRef.current.map((tile) => tile.plotY - 75));
        maxY = Math.max(...plottedTilesRef.current.map((tile) => tile.plotY + 75));
      }
      const boundsWidth = Math.max(1, maxX - minX);
      const boundsHeight = Math.max(1, maxY - minY);
      const computedFit = desktopFit
        ? clamp(
            Math.min((rect.width - 32) / boundsWidth, (rect.height - 32) / boundsHeight),
            0.5,
            1.55,
          )
        : clamp(
            Math.min((rect.width - 16) / CANVAS_W, (rect.height - 16) / CANVAS_H),
            MIN_ZOOM,
            1.15,
          );
      fitZoomRef.current = computedFit;
      setFitZoom(computedFit);
      const defaultZoom = rect.width < 768 ? Math.max(computedFit, 0.42) : computedFit;
      const nextZoom = clamp(customZoom ?? defaultZoom, Math.max(MIN_ZOOM, computedFit), MAX_ZOOM);
      const nextPanX = desktopFit
        ? rect.width / 2 - ((minX + maxX) / 2) * nextZoom
        : (rect.width - CANVAS_W * nextZoom) / 2;
      const nextPanY = desktopFit
        ? rect.height / 2 - ((minY + maxY) / 2) * nextZoom
        : (rect.height - CANVAS_H * nextZoom) / 2;
      applyView(nextZoom, nextPanX, nextPanY);
    },
    [applyView],
  );

  const zoomAtViewportPoint = useCallback(
    (targetZoom: number, vx: number, vy: number) => {
      const effectiveMinZoom = Math.max(MIN_ZOOM, fitZoomRef.current);
      const nextZoom = clamp(targetZoom, effectiveMinZoom, MAX_ZOOM);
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
    const el = viewportRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    let lastW = 0;
    let lastH = 0;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.round(entry.contentRect.width);
      const h = Math.round(entry.contentRect.height);
      if (Math.abs(w - lastW) > 4 || Math.abs(h - lastH) > 4) {
        lastW = w;
        lastH = h;
        centerCanvas();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [centerCanvas]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const handleWheel = (event: WheelEvent) => {
      const rect = el.getBoundingClientRect();
      event.preventDefault();
      if (!event.ctrlKey && !event.metaKey) {
        const current = viewStateRef.current;
        const scaledW = CANVAS_W * current.zoom;
        const scaledH = CANVAS_H * current.zoom;
        const canPanX = scaledW > rect.width - 48;
        const canPanY = scaledH > rect.height - 48;

        if (event.shiftKey) {
          if (!canPanX) return;
          const horizontalDelta = event.deltaX !== 0 ? event.deltaX : event.deltaY;
          applyView(current.zoom, current.panX - horizontalDelta, current.panY);
        } else {
          if (!canPanX && !canPanY) return;
          applyView(
            current.zoom,
            current.panX - event.deltaX,
            current.panY - event.deltaY,
          );
        }
        return;
      }
      const vx = event.clientX - rect.left;
      const vy = event.clientY - rect.top;
      const factor = event.deltaY < 0 ? 1.1 : 0.9;
      zoomAtViewportPoint(viewStateRef.current.zoom * factor, vx, vy);
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
    };
  }, [applyView, zoomAtViewportPoint]);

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
        const effectiveMinZoom = Math.max(MIN_ZOOM, fitZoomRef.current);
        const nextZoom = clamp(pinch.startZoom * (dist / pinch.startDist), effectiveMinZoom, MAX_ZOOM);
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
    return allItems
      .filter((item) => {
        if (item.tab !== activeTab) return false;
        if (activeInstrument === 'todos') return true;
        return item.instrument === activeInstrument || item.instruments.includes(activeInstrument);
      })
      .map((item) => {
        const [priceMin, priceMax] = resolveItemPriceRange(item, activeInstrument);
        return { ...item, priceMin, priceMax };
      });
  }, [allItems, activeTab, activeInstrument]);

  function getStoreLinksForItem(item: SoundChartItem): MusicStoreLink[] {
    return item.tab === 'tipos-instrumento'
      ? buildInstrumentTypeStoreLinks(item, activeInstrument)
      : item.stores;
  }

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

  const availableBrands = useMemo(() => {
    const set = new Set<string>();
    for (const item of scopedItems) {
      if (item.brand.trim()) set.add(item.brand.trim());
    }
    return [...set].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [scopedItems]);

  const availablePricePresets = useMemo(() => {
    return buildDynamicPricePresets(scopedItems);
  }, [scopedItems]);
  const selectedPricePreset =
    availablePricePresets.find((preset) => preset.key === pricePreset) ??
    availablePricePresets[0];
  const selectedPricePresetKey = selectedPricePreset?.key ?? 'all';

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
        const haystack = `${item.name} ${item.brand} ${item.coreOrMaterial} ${item.soundColorLabel ?? ''
          } ${item.qualityGrade ?? ''} ${item.summary}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      if (selectedMaterial !== 'todos' && item.coreOrMaterial.trim() !== selectedMaterial) {
        return false;
      }

      if (selectedLevel !== 'todos' && item.level !== selectedLevel) {
        return false;
      }

      if (minimumScore !== null && (item.communityScore ?? 0) < minimumScore) {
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

      if (
        selectedPricePreset &&
        selectedPricePresetKey !== 'all' &&
        !matchesPricePreset(item, selectedPricePreset)
      ) {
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
    minimumScore,
    selectedBrand,
    onlyHighClimate,
    onlySaved,
    selectedPricePreset,
    selectedPricePresetKey,
    isPriceRangeActive,
    effectivePriceRange,
    isSaved,
  ]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim() !== '') count += 1;
    if (selectedPricePresetKey !== 'all') count += 1;
    if (isPriceRangeActive) count += 1;
    if (selectedMaterial !== 'todos') count += 1;
    if (selectedLevel !== 'todos') count += 1;
    if (minimumScore !== null) count += 1;
    if (selectedBrand !== 'todos') count += 1;
    if (onlyHighClimate) count += 1;
    if (onlySaved) count += 1;
    return count;
  }, [
    searchQuery,
    selectedPricePresetKey,
    isPriceRangeActive,
    selectedMaterial,
    selectedLevel,
    minimumScore,
    selectedBrand,
    onlyHighClimate,
    onlySaved,
  ]);

  const sortedListItems = useMemo(() => {
    const items = [...filteredItems].sort((a, b) => {
      let comparison = 0;
      switch (listSortKey) {
        case 'item':
          comparison = a.name.localeCompare(b.name, 'pt-BR');
          break;
        case 'level':
          comparison = a.level.localeCompare(b.level, 'pt-BR');
          break;
        case 'material':
          comparison = a.coreOrMaterial.localeCompare(b.coreOrMaterial, 'pt-BR');
          break;
        case 'profile':
          comparison = resolveSoundColorLabel(a).localeCompare(resolveSoundColorLabel(b), 'pt-BR');
          break;
        case 'price':
          comparison = (a.priceMin + a.priceMax) / 2 - (b.priceMin + b.priceMax) / 2;
          break;
        case 'score':
          comparison = (a.communityScore ?? 0) - (b.communityScore ?? 0);
          break;
      }
      return listSortDirection === 'asc' ? comparison : -comparison;
    });
    return items;
  }, [filteredItems, listSortKey, listSortDirection]);

  const basePlottedTiles = useMemo(() => layoutChartTiles(filteredItems), [filteredItems]);
  const plottedTiles = useMemo(
    () =>
      basePlottedTiles.map((tile) => {
        const customPosition = draftPositions[tile.item.id];
        const communityPosition = communityAverages[tile.item.id];
        const position = customPosition ?? (
          communityPosition
            ? { x: communityPosition.avgX, y: communityPosition.avgY }
            : null
        );
        if (!position) return tile;
        return {
          ...tile,
          plotX: CANVAS_PAD + (position.x / 100) * (CANVAS_W - CANVAS_PAD * 2),
          plotY: CANVAS_PAD + ((100 - position.y) / 100) * (CANVAS_H - CANVAS_PAD * 2),
        };
      }),
    [basePlottedTiles, draftPositions, communityAverages],
  );
  useEffect(() => {
    plottedTilesRef.current = plottedTiles;
  }, [plottedTiles]);

  useEffect(() => {
    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => centerCanvas());
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
    };
  }, [centerCanvas, activeTab, activeInstrument, filteredItems, communityAverages]);

  const compactTileNames = useMemo(
    () =>
      buildUniqueCompactTileNames(
        plottedTiles.map((tile) => tile.item),
        activeTab,
      ),
    [plottedTiles, activeTab],
  );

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

  const reviewItem = useMemo(() => {
    if (!reviewItemId) return null;
    return allItems.find((item) => item.id === reviewItemId) ?? null;
  }, [allItems, reviewItemId]);

  const compareItems = useMemo(() => {
    const byId = new Map(allItems.map((item) => [item.id, item]));
    return compareIds
      .map((id) => byId.get(id))
      .filter((item): item is SoundChartItem => Boolean(item));
  }, [allItems, compareIds]);

  const axis = AXIS_CONFIG[activeTab];
  const activeTabMeta = EQUIPMENT_TABS.find((t) => t.key === activeTab) ?? EQUIPMENT_TABS[0];

  function openReview(item: SoundChartItem) {
    const saved = reviews[item.id];
    setReviewDraft({
      ...EMPTY_USER_MUSIC_REVIEW_DRAFT,
      ...saved,
      score: saved?.score ?? ratings[item.id] ?? null,
      xPosition: saved?.xPosition ?? '',
      yPosition: saved?.yPosition ?? '',
      projection: saved?.projection ?? null,
      durability: saved?.durability ?? null,
      valueForMoney: saved?.valueForMoney ?? null,
      comment: saved?.comment ?? '',
    });
    setReviewError(null);
    setReviewItemId(item.id);
  }

  function saveReview() {
    if (!reviewItemId) return;
    try {
      if (!writeUserMusicReview(reviewItemId, reviewDraft)) {
        setReviewError('Não foi possível salvar. Verifique o armazenamento do navegador e tente novamente.');
        return;
      }
      setReviewItemId(null);
      setReviewError(null);
    } catch {
      setReviewError('Não foi possível salvar a avaliação e sincronizar a nota. Tente novamente.');
    }
  }

  useEffect(() => {
    if (!reviewItemId) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    document.body.style.overflow = 'hidden';
    const focusFrame = window.requestAnimationFrame(() => {
      reviewDialogRef.current
        ?.querySelector<HTMLElement>('[data-review-initial-focus]')
        ?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setReviewItemId(null);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = reviewDialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [reviewItemId]);

  function resetFilterValues() {
    setSearchQuery('');
    setPricePreset('all');
    setPriceRange(null);
    setSelectedMaterial('todos');
    setSelectedLevel('todos');
    setMinimumScore(null);
    setSelectedBrand('todos');
    setOnlyHighClimate(false);
    setOnlySaved(false);
  }

  function handleTabChange(nextTab: MusicEquipmentTab) {
    const nextSubtabs = getAvailableSubtabs(nextTab);
    const nextInstrument = nextSubtabs.includes(activeInstrument)
      ? activeInstrument
      : nextSubtabs.includes(globalInstrumentMeta.soundChartKey)
        ? globalInstrumentMeta.soundChartKey
        : (nextSubtabs[0] ?? 'violino');
    setActiveTab(nextTab);
    setActiveInstrument(nextInstrument);
    resetFilterValues();
    setHoveredItemId(null);
    setSelectedItemId(null);
    setDraftPositions({});
    setIsReorganizing(false);
    setVoteMessage(null);
    syncUrlQuery(nextTab, nextInstrument);
    lastAppliedUrlRef.current = `${nextTab}|${nextInstrument === 'todos' ? '' : serializeInstrumentParam(nextInstrument)
      }`;
  }

  function handleInstrumentChange(nextInstrument: InstrumentFilter) {
    setActiveInstrument(nextInstrument);
    resetFilterValues();
    setHoveredItemId(null);
    setSelectedItemId(null);
    setDraftPositions({});
    setIsReorganizing(false);
    setVoteMessage(null);
    syncUrlQuery(activeTab, nextInstrument);
    const normalized =
      nextInstrument === 'todos' ? null : normalizeMusicInstrument(nextInstrument);
    if (normalized) {
      lastAppliedGlobalRef.current = normalized;
      setSelectedMusicInstrument(normalized);
    }
    lastAppliedUrlRef.current = `${activeTab}|${nextInstrument === 'todos' ? '' : serializeInstrumentParam(nextInstrument)
      }`;
  }

  function selectItem(item: SoundChartItem) {
    setSelectedItemId(item.id);
    window.requestAnimationFrame(() => {
      detailPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  async function toggleReorganizeMode() {
    if (isReorganizing) {
      setIsReorganizing(false);
      setVoteMessage(null);
      setVoteLoginRequired(false);
      return;
    }

    setVoteMessage('Verificando sua sessão...');
    setVoteLoginRequired(false);
    try {
      const { data, error } = await createSupabaseBrowserClient().auth.getUser();
      if (error) {
        setVoteMessage('Não foi possível verificar sua sessão. Tente novamente.');
        return;
      }
      if (!data.user) {
        setVoteLoginRequired(true);
        setVoteMessage('Entre na sua conta para reorganizar e enviar seu mapa.');
        return;
      }
      setIsReorganizing(true);
      setVoteMessage('Arraste os itens que você conhece para ajustar suas posições.');
    } catch {
      setVoteMessage('Não foi possível verificar sua sessão. Tente novamente.');
    }
  }

  function getDraftPositionFromPointer(clientX: number, clientY: number): ChartPosition | null {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const localX = (clientX - rect.left) / viewStateRef.current.zoom;
    const localY = (clientY - rect.top) / viewStateRef.current.zoom;
    return {
      x: clamp(((localX - CANVAS_PAD) / (CANVAS_W - CANVAS_PAD * 2)) * 100, 0, 100),
      y: clamp(100 - ((localY - CANVAS_PAD) / (CANVAS_H - CANVAS_PAD * 2)) * 100, 0, 100),
    };
  }

  function updateDraftPosition(itemId: string, clientX: number, clientY: number) {
    const position = getDraftPositionFromPointer(clientX, clientY);
    if (!position) return;
    setDraftPositions((current) => ({ ...current, [itemId]: position }));
  }

  async function submitChartVotes() {
    const votes = Object.entries(draftPositions)
      .map(([itemId, position]) => ({ itemId, ...position }))
      .slice(0, 200);
    if (votes.length === 0) {
      setVoteMessage('Mova pelo menos um item antes de enviar sua organização.');
      return;
    }

    setIsSavingVotes(true);
    setVoteMessage(null);
    setVoteLoginRequired(false);
    try {
      const response = await fetch('/api/music/chart-votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tab: activeTab,
          instrument: serializeInstrumentParam(activeInstrument),
          votes,
        }),
      });
      const payload: unknown = await response.json();
      const data =
        payload && typeof payload === 'object'
          ? (payload as { ok?: unknown; error?: unknown; pendingMigration?: unknown })
          : {};
      if (response.status === 401) {
        setVoteLoginRequired(true);
        setVoteMessage('Entre na sua conta para enviar sua organização.');
        return;
      }
      if (!response.ok || data.ok !== true) {
        setVoteMessage(
          typeof data.error === 'string'
            ? data.error
            : 'Não foi possível enviar sua organização. Tente novamente.',
        );
        return;
      }
      if (data.pendingMigration === true) {
        setVoteMessage('O envio de organizações estará disponível após a migração do banco.');
        return;
      }
      setVoteMessage('Sua organização foi enviada.');
      setDraftPositions({});
    } catch {
      setVoteMessage('Não foi possível enviar sua organização. Verifique sua conexão e tente novamente.');
    } finally {
      setIsSavingVotes(false);
    }
  }

  async function submitSuggestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuggestionSubmitting(true);
    setSuggestionMessage(null);
    try {
      const response = await fetch('/api/music/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(suggestionForm),
      });
      const payload: unknown = await response.json();
      const data =
        payload && typeof payload === 'object'
          ? (payload as { ok?: unknown; error?: unknown })
          : {};
      if (!response.ok || data.ok !== true) {
        setSuggestionMessage(
          typeof data.error === 'string'
            ? data.error
            : 'Não foi possível enviar a sugestão. Tente novamente.',
        );
        return;
      }
      setSuggestionMessage('Sugestão enviada para aprovação!');
      setSuggestionForm((current) => ({
        ...current,
        itemName: '',
        brand: '',
        estimatedPrice: '',
        referenceUrl: '',
        notes: '',
      }));
    } catch {
      setSuggestionMessage('Não foi possível enviar a sugestão. Verifique sua conexão e tente novamente.');
    } finally {
      setSuggestionSubmitting(false);
    }
  }

  function sortListBy(key: ChartListSortKey) {
    if (key === listSortKey) {
      setListSortDirection((direction) => (direction === 'asc' ? 'desc' : 'asc'));
      return;
    }
    setListSortKey(key);
    setListSortDirection('asc');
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
      {/* 12 Equipment Chart Tabs + Instrument Sub-Tabs */}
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
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${isActive
                    ? 'border-neon bg-neon text-white dark:text-slate-950 shadow-sm'
                    : count === 0
                      ? 'border-border bg-background/50 text-foreground opacity-55 hover:opacity-100 hover:border-neon/60'
                      : 'border-border bg-background/70 text-foreground hover:border-neon/70'
                  }`}
              >
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${isActive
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
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${isSelected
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

        {activeTab === 'tipos-instrumento' && (
          <p className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
            <strong>Referência de preço:</strong> faixas estimadas por instrumento; contrabaixos referem-se ao modelo acústico 3/4. Acima do nível 15 existem ainda os <strong>instrumentos históricos certificados</strong> (museu e solistas internacionais, acima de R$ 250 mil com laudo dendrocronológico).
          </p>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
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

              <label className="flex flex-col gap-1">
                <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
                  Núcleo / Material
                </span>
                <select
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                  disabled={availableMaterials.length <= 1}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-neon focus:outline-none disabled:opacity-60"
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
                  disabled={availableLevels.length <= 1}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-neon focus:outline-none disabled:opacity-60"
                >
                  <option value="todos">Todos os níveis</option>
                  {availableLevels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
                  Nota mínima
                </span>
                <select
                  value={minimumScore === null ? 'todas' : String(minimumScore)}
                  onChange={(e) =>
                    setMinimumScore(e.target.value === 'todas' ? null : Number(e.target.value))
                  }
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-neon focus:outline-none"
                >
                  <option value="todas">Todas</option>
                  {[7.5, 8, 8.5, 9].map((score) => (
                    <option key={score} value={String(score)}>
                      {score.toFixed(1).replace('.', ',')}+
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
                  disabled={availableBrands.length <= 1}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-neon focus:outline-none disabled:opacity-60"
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
                      const isActive = selectedPricePresetKey === preset.key;
                      return (
                        <button
                          key={preset.key}
                          type="button"
                          onClick={() => {
                            setPricePreset(preset.key);
                            setPriceRange(null);
                          }}
                          className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${isActive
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
                    className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${onlyHighClimate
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
                    className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${onlySaved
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

      {/* Main Visual 2D Sound Chart */}
      <div
        data-chart-card="true"
        className="rounded-2xl border border-border bg-background p-3.5 sm:p-5 md:p-6 space-y-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-playfair text-xl md:text-2xl font-bold text-foreground">
                {activeTabMeta.label}
                {activeInstrument !== 'todos' ? ` — ${INSTRUMENT_LABELS[activeInstrument]}` : ''}
              </h2>
            </div>
            <p className="text-xs md:text-sm opacity-75 mt-0.5">
              {activeTabMeta.description} Clique em qualquer produto no gráfico para ver ficha,
              avaliação e onde comprar.
            </p>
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
                {Math.round((zoom / Math.max(fitZoom, 0.01)) * 100)}%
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
              onClick={() => void toggleReorganizeMode()}
              aria-pressed={isReorganizing}
              className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-colors cursor-pointer ${
                isReorganizing
                  ? 'border-neon bg-neon text-white dark:text-slate-950'
                  : 'border-border bg-background text-foreground hover:border-neon hover:text-neon'
              }`}
            >
              <span>{isReorganizing ? 'Sair de reorganizar' : 'Discorda? Reorganizar mapa'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSuggestionForm((current) => ({
                  ...current,
                  tab: activeTab,
                  instrument: activeInstrument,
                }));
                setSuggestionMessage(null);
                setSuggestionModalOpen(true);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-neon px-3 text-xs font-bold text-white dark:text-slate-950 hover:opacity-90 transition-opacity cursor-pointer"
            >
              Sugerir novo item
            </button>
          </div>
        </div>

        {voteMessage && (
          <div className="flex flex-wrap items-center gap-2 text-xs" role="status">
            <span>{voteMessage}</span>
            {voteLoginRequired && (
              <Link
                href="/login?next=/guia-de-cordas"
                className="font-bold text-neon underline underline-offset-2"
              >
                Entrar
              </Link>
            )}
          </div>
        )}

        <div className="flex justify-end">
          <p className="text-[11px] font-medium opacity-65">
            Arraste para explorar · pinça ou botões para zoom
          </p>
        </div>

        {/* Interactive Pannable / Zoomable Viewport */}
        <div
          ref={viewportRef}
          onPointerDownCapture={dismissMobileGestureTutorial}
          onClickCapture={dismissMobileGestureTutorial}
          onTouchStartCapture={dismissMobileGestureTutorial}
          onPointerDown={handleViewportPointerDown}
          onPointerMove={handleViewportPointerMove}
          onPointerUp={handleViewportPointerEnd}
          onPointerCancel={handleViewportPointerEnd}
          role="region"
          aria-label={`Mapa 2D interativo comparando ${axis.xLeft} até ${axis.xRight} no eixo horizontal, e ${axis.yBottom} até ${axis.yTop} no eixo vertical`}
          className="relative h-[460px] w-full overflow-hidden touch-none cursor-grab active:cursor-grabbing rounded-xl border border-border bg-background select-none sm:h-[580px] lg:h-[720px] xl:h-[780px]"
        >
          {!legendPanelOpen && (
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.stopPropagation();
                setLegendPanelOpen(true);
              }}
              aria-expanded={false}
              aria-controls="nkl-chart-legendas-panel"
              className="absolute right-3 top-3 z-50 inline-flex items-center gap-1.5 rounded-xl border border-neon/40 bg-surface/95 px-3 py-2 text-xs font-bold text-foreground shadow-xl backdrop-blur-sm hover:border-neon cursor-pointer"
            >
              <Tag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Legendas ({activeBadgeCount})</span>
            </button>
          )}

          {legendPanelOpen && (
            <div
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              id="nkl-chart-legendas-panel"
              role="region"
              aria-label="Opções de legendas nos itens do mapa"
              className="absolute right-3 top-3 z-50 w-64 rounded-xl border border-neon/40 bg-surface/95 p-3 shadow-xl backdrop-blur-sm space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
                <span className="text-xs font-bold text-foreground">Legendas</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const next = activeBadgeCount < 4;
                      setShowNameBadge(next);
                      setShowPriceBadge(next);
                      setShowLevelBadge(next);
                      setShowScoreBadge(next);
                    }}
                    className="text-[11px] font-semibold text-neon hover:underline cursor-pointer"
                  >
                    {activeBadgeCount < 4 ? 'Ativar todos' : 'Ocultar todos'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLegendPanelOpen(false)}
                    aria-label="Fechar painel de legendas"
                    className="rounded p-0.5 text-foreground/70 hover:text-neon cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background/70 px-2.5 py-2 text-xs font-medium text-foreground cursor-pointer hover:border-neon/60">
                  <span className="font-bold">Nome</span>
                  <input
                    type="checkbox"
                    checked={showNameBadge}
                    onChange={(e) => setShowNameBadge(e.target.checked)}
                    className="h-4 w-4 accent-sky-500 cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background/70 px-2.5 py-2 text-xs font-medium text-foreground cursor-pointer hover:border-neon/60">
                  <span className="flex flex-col">
                    <span className="font-bold">Preço médio</span>
                    <span className="text-[10px] opacity-65">Canto superior esquerdo</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={showPriceBadge}
                    onChange={(e) => setShowPriceBadge(e.target.checked)}
                    className="h-4 w-4 accent-sky-500 cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background/70 px-2.5 py-2 text-xs font-medium text-foreground cursor-pointer hover:border-neon/60">
                  <span className="flex flex-col">
                    <span className="font-bold">Nível</span>
                    <span className="text-[10px] opacity-65">EST · INT · PRO · SOL</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={showLevelBadge}
                    onChange={(e) => setShowLevelBadge(e.target.checked)}
                    className="h-4 w-4 accent-sky-500 cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background/70 px-2.5 py-2 text-xs font-medium text-foreground cursor-pointer hover:border-neon/60">
                  <span className="flex flex-col">
                    <span className="font-bold">Nota</span>
                    <span className="text-[10px] opacity-65">Canto inferior direito</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={showScoreBadge}
                    onChange={(e) => setShowScoreBadge(e.target.checked)}
                    className="h-4 w-4 accent-sky-500 cursor-pointer"
                  />
                </label>
              </div>

              {activeLegend.length > 0 && (
                <div className="border-t border-border pt-2 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-65">
                    Cores da categoria
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeLegend.map((entry) => (
                      <span
                        key={entry.id}
                        className="inline-flex items-center gap-1 rounded border border-border bg-background/60 px-1.5 py-0.5 text-[10px] font-medium"
                      >
                        <span
                          className="h-2 w-2 rounded-xs ring-1 ring-black/20 dark:ring-white/30"
                          style={{ backgroundColor: entry.color }}
                          aria-hidden="true"
                        />
                        {entry.label}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Fixed 1640x1180 Canvas */}
          <div
            ref={canvasRef}
            className="relative"
            style={{
              width: CANVAS_W * zoom,
              height: CANVAS_H * zoom,
              transform: `translate(${pan.x}px, ${pan.y}px)`,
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
                r={220}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.08"
                strokeWidth="1.5"
              />
              <circle
                cx={CANVAS_W / 2}
                cy={CANVAS_H / 2}
                r={420}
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
                  style={{ left: tile.plotX * zoom, top: tile.plotY * zoom }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center ${isHovered ? 'z-40' : isSelected ? 'z-30' : isPinned ? 'z-20' : 'z-10'
                    }`}
                >
                  <button
                    type="button"
                    style={{
                      width: Math.round(TILE_SIZE * zoom),
                      height: Math.round(TILE_SIZE * zoom),
                    }}
                    onPointerDown={(event) => {
                      if (!isReorganizing) return;
                      event.stopPropagation();
                      tileDragRef.current = { itemId: item.id, pointerId: event.pointerId };
                      event.currentTarget.setPointerCapture(event.pointerId);
                      updateDraftPosition(item.id, event.clientX, event.clientY);
                    }}
                    onPointerMove={(event) => {
                      if (
                        !isReorganizing ||
                        tileDragRef.current?.itemId !== item.id ||
                        tileDragRef.current.pointerId !== event.pointerId
                      ) {
                        return;
                      }
                      event.stopPropagation();
                      updateDraftPosition(item.id, event.clientX, event.clientY);
                    }}
                    onPointerUp={(event) => {
                      if (tileDragRef.current?.pointerId !== event.pointerId) return;
                      event.stopPropagation();
                      tileDragRef.current = null;
                      event.currentTarget.releasePointerCapture(event.pointerId);
                    }}
                    onPointerCancel={() => {
                      tileDragRef.current = null;
                    }}
                    onClick={(event) => {
                      if (isReorganizing) {
                        event.preventDefault();
                        event.stopPropagation();
                        return;
                      }
                      if (suppressClickRef.current) {
                        suppressClickRef.current = false;
                        event.preventDefault();
                        return;
                      }
                      selectItem(item);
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
                    className={`group relative block transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange ${isRound ? 'rounded-full' : 'rounded-md'
                      } ${isSelected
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

                    {/* Optional corner badge: average price (top-left) */}
                    {showPriceBadge && (
                      <span
                        data-badge="price"
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-1.5 -top-2 rounded bg-slate-950/92 px-1 py-[1px] text-[11px] font-bold text-emerald-300 shadow-sm tabular-nums whitespace-nowrap leading-tight"
                      >
                        {formatCompactAvgPrice(item.priceMin, item.priceMax)}
                      </span>
                    )}

                    {/* Optional corner badge: level (top-right) */}
                    {showLevelBadge && (
                      <span
                        data-badge="level"
                        aria-hidden="true"
                        style={{ backgroundColor: LEVEL_PALETTE[item.level].color }}
                        className="pointer-events-none absolute -right-1.5 -top-2 rounded px-1 py-[1px] text-[10px] font-extrabold text-white shadow-sm leading-tight"
                      >
                        {LEVEL_BADGE_SHORT[item.level]}
                      </span>
                    )}

                    {/* Tiny status badge for saved items */}
                    {itemSaved && (
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute flex h-3.5 w-3.5 items-center justify-center rounded-full bg-neon text-white dark:text-slate-950 shadow-sm ${
                          showLevelBadge ? '-left-1.5 -bottom-1.5' : '-right-1 -top-1'
                        }`}
                      >
                        <Bookmark className="h-2 w-2 fill-current" />
                      </span>
                    )}

                    {/* Optional corner badge: score (bottom-right) or user rating */}
                    {showScoreBadge && (
                      <span
                        data-badge="score"
                        aria-hidden="true"
                        className={`pointer-events-none absolute ${
                          showScoreBadge && showNameBadge
                            ? 'bottom-0.5 -right-2'
                            : '-right-1.5 -bottom-2'
                        } flex h-4 min-w-[20px] items-center justify-center rounded px-1 text-[11px] font-bold shadow-sm tabular-nums leading-tight ${
                          userScore !== undefined
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-950/92 text-amber-300'
                        }`}
                      >
                        {userScore !== undefined
                          ? userScore
                          : item.communityScore !== undefined
                            ? item.communityScore.toFixed(1)
                            : '—'}
                      </span>
                    )}
                  </button>

                  {showNameBadge && (
                    <span
                      data-badge="name"
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-full mt-0.5 -translate-x-1/2 max-w-[100px] truncate rounded border border-border/80 bg-surface/95 px-1.5 py-[1px] text-[11px] font-bold leading-tight text-foreground shadow-xs whitespace-nowrap"
                    >
                      {compactTileNames.get(item.id) ?? item.name}
                    </span>
                  )}

                  {!showNameBadge && activeTab === 'tipos-instrumento' && item.chartLabel && (
                    <span
                      data-chart-type-label="true"
                      className="pointer-events-none mt-1 block max-w-[116px] truncate rounded border border-border/80 bg-surface/95 px-1.5 py-0.5 text-center text-[11px] font-bold leading-tight text-foreground shadow-xs whitespace-nowrap"
                    >
                      {item.chartLabel}
                    </span>
                  )}

                  {/* Hover / Focus Tooltip Preview (Desktop only) */}
                  {isHovered && (
                    <div
                      role="tooltip"
                      className={`pointer-events-none hidden sm:block absolute w-60 rounded-xl border border-neon/50 bg-surface p-3 shadow-xl ${tooltipLeftSide ? 'right-full mr-3' : 'left-full ml-3'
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
                        {item.communityScore !== undefined && item.communityScore > 0 && (
                          <span className="rounded border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-300">
                            Nota: {item.communityScore.toFixed(1)}/10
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

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
            <span className="absolute left-1/2 top-2 max-w-[40%] -translate-x-1/2 rounded-full border border-border bg-background/95 px-2.5 py-1 text-center text-[10px] font-bold uppercase tracking-wide text-neon shadow-sm sm:top-3 sm:px-4 sm:text-xs">
              {axis.yTop}
            </span>
            <span className="absolute bottom-2 left-1/2 max-w-[40%] -translate-x-1/2 rounded-full border border-border bg-background/95 px-2.5 py-1 text-center text-[10px] font-bold uppercase tracking-wide text-neon shadow-sm sm:bottom-3 sm:px-4 sm:text-xs">
              {axis.yBottom}
            </span>
            <span className="absolute left-2 top-1/2 max-w-[27%] -translate-y-1/2 rounded-lg border border-border bg-background/95 px-2 py-1 text-[10px] font-bold uppercase leading-tight text-foreground shadow-sm sm:left-3 sm:max-w-[165px] sm:px-3 sm:text-xs">
              {axis.xLeft}
            </span>
            <span className="absolute right-14 top-1/2 max-w-[27%] -translate-y-1/2 rounded-lg border border-border bg-background/95 px-2 py-1 text-right text-[10px] font-bold uppercase leading-tight text-foreground shadow-sm sm:right-14 sm:max-w-[165px] sm:px-3 sm:text-xs">
              {axis.xRight}
            </span>
            <span className="absolute left-3 top-3 max-w-[30%] text-[8px] font-semibold uppercase leading-tight text-foreground/65 sm:left-5 sm:top-5 sm:text-[10px]">
              {axis.qTopLeft}
            </span>
            <span className="absolute right-3 top-3 max-w-[30%] text-right text-[8px] font-semibold uppercase leading-tight text-foreground/65 sm:right-5 sm:top-5 sm:text-[10px]">
              {axis.qTopRight}
            </span>
            <span className="absolute bottom-3 left-3 max-w-[30%] text-[8px] font-semibold uppercase leading-tight text-foreground/65 sm:bottom-5 sm:left-5 sm:text-[10px]">
              {axis.qBottomLeft}
            </span>
            <span className="absolute bottom-3 right-3 max-w-[30%] text-right text-[8px] font-semibold uppercase leading-tight text-foreground/65 sm:bottom-5 sm:right-5 sm:text-[10px]">
              {axis.qBottomRight}
            </span>
          </div>

          <div
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => event.stopPropagation()}
            className="absolute right-3 top-1/2 z-30 flex -translate-y-1/2 items-center gap-1.5"
          >
            <div
              role="group"
              aria-label="Zoom rápido no mapa"
              className="flex flex-col items-center gap-1"
            >
              <button
                type="button"
                aria-label="Aumentar zoom no mapa"
                title="Aumentar zoom"
                onClick={() => zoomByFactor(1.25)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background/95 text-foreground shadow-sm hover:border-neon hover:text-neon cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Reduzir zoom no mapa"
                title="Reduzir zoom"
                onClick={() => zoomByFactor(0.8)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background/95 text-foreground shadow-sm hover:border-neon hover:text-neon cursor-pointer"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

          </div>

          {showMobileGestureTutorial && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center md:hidden"
            >
              <div className="rounded-2xl border border-white/20 bg-slate-950/65 px-5 py-4 text-center text-white shadow-xl backdrop-blur-sm animate-pulse">
                <div className="mb-2 flex items-center justify-center gap-8">
                  <span className="h-4 w-4 rounded-full border-2 border-white bg-neon/70 animate-bounce" />
                  <span className="h-4 w-4 rounded-full border-2 border-white bg-orange/70 animate-bounce [animation-delay:180ms]" />
                </div>
                <p className="text-xs font-semibold">
                  Use 2 dedos para dar zoom e arraste para explorar
                </p>
              </div>
            </div>
          )}

          {isReorganizing && (
            <div
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => event.stopPropagation()}
              className="absolute bottom-3 left-1/2 z-40 flex max-w-[calc(100%-1.5rem)] -translate-x-1/2 flex-wrap items-center justify-center gap-2 rounded-xl border border-neon/40 bg-surface/95 p-2 shadow-xl backdrop-blur-sm"
            >
              <span className="px-1 text-xs font-semibold">
                {Object.keys(draftPositions).length} movidos
              </span>
              <button
                type="button"
                onClick={() => {
                  setDraftPositions({});
                  setVoteMessage('Rascunho local apagado.');
                }}
                className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-semibold hover:border-neon cursor-pointer"
              >
                Resetar
              </button>
              <button
                type="button"
                disabled={isSavingVotes || Object.keys(draftPositions).length === 0}
                onClick={() => void submitChartVotes()}
                className="rounded-lg bg-neon px-2.5 py-1.5 text-xs font-bold text-white dark:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
              >
                {isSavingVotes ? 'Enviando...' : 'Enviar minha organização'}
              </button>
            </div>
          )}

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

        </div>
      </div>

      {/* Evolução dos Tipos de Instrumento + Valorização da Luteria Brasileira */}
      {activeTab === 'tipos-instrumento' && (
        <section
          aria-label="Evolução dos tipos de instrumento"
          className="rounded-2xl border border-border bg-surface p-5 sm:p-6 space-y-5"
        >
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-neon">
              Guia de Construção e Qualidade
            </p>
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-foreground">
              Evolução da Construção: da Fábrica ao Instrumento de Autor
            </h2>
            <p className="text-sm leading-relaxed text-foreground/80 max-w-3xl">
              Os rótulos abaixo de cada imagem neste mapa mostram exatamente onde cada categoria
              se encaixa na escada de construção, acústica e risco de compra — do modelo escolar
              mais simples até instrumentos feitos 100% à mão.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm leading-relaxed">
            <div className="rounded-xl border border-border bg-background/70 p-4 space-y-1.5">
              <h3 className="font-bold text-foreground">
                1. Fábrica — Compensado, Entrada e Comercial
              </h3>
              <p className="text-xs sm:text-sm text-foreground/80">
                <strong>Compensado</strong> usa madeira prensada e verniz grosso: serve para
                primeiro contato e resistência física, mas tem pouca ressonância.{' '}
                <strong>Entrada</strong> já usa madeira maciça simples e melhora muito após uma
                regulagem de luthier. Cuidado com o <strong>Comercial</strong> (&quot;caro de
                fábrica&quot;): muitas linhas enfeitadas cobram preço de oficina ou artesanal
                inicial entregando bem menos projeção e timbre.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background/70 p-4 space-y-1.5">
              <h3 className="font-bold text-foreground">
                2. Madeiras Alternativas — Alternativo e Artesanal
              </h3>
              <p className="text-xs sm:text-sm text-foreground/80">
                <strong>Alternativo</strong> engloba fábricas com madeiras brasileiras ou não
                tradicionais (como Rolim e Nureson), ótimas em resistência climática.{' '}
                <strong>Artesanal</strong> representa luthiers iniciantes esculpindo à mão com
                madeiras alternativas — quase sempre superando modelos de fábrica na mesma faixa
                de preço.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background/70 p-4 space-y-1.5">
              <h3 className="font-bold text-foreground">
                3. Armadilhas e Intermediários — Antigo, Oficina e Finalizado
              </h3>
              <p className="text-xs sm:text-sm text-foreground/80">
                <strong>Antigo</strong> exige laudo: etiqueta famosa quase nunca prova autoria,
                embora o envelhecimento da madeira possa dar timbre doce.{' '}
                <strong>Oficina</strong> (chinesas e europeias sérias) traz graduação mais
                equilibrada para estudo avançado. <strong>Finalizado</strong> é o instrumento
                importado semi-pronto (&quot;no branco&quot;) e montado/envernizado aqui — o
                resultado varia muito conforme quem fez a regraduação interna.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background/70 p-4 space-y-1.5">
              <h3 className="font-bold text-foreground">
                4. Tecnologia e Especialização — Elétrico, Carbono, Híbrido, Oficina Master e Barroco
              </h3>
              <p className="text-xs sm:text-sm text-foreground/80">
                <strong>Elétrico</strong> atende estudo com fone e palco básico.{' '}
                <strong>Carbono</strong> resiste a viagens e umidade extrema.{' '}
                <strong>Híbrido</strong> entrega captação silenciosa de nível profissional para
                shows e efeitos. <strong>Oficina Master</strong> sobe o patamar com verniz a óleo
                e madeiras curadas, enquanto <strong>Barroco</strong> traz braço histórico, tripa
                e afinação frequente em Lá=415 Hz.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-neon/40 border-l-4 border-l-neon bg-neon/5 p-4 sm:p-5 space-y-2">
            <h3 className="font-playfair text-lg font-bold text-foreground">
              Autor BR vs Autor Estrangeiro: por que valorizar a luteria brasileira
            </h3>
            <p className="text-sm leading-relaxed text-foreground/85">
              No mercado brasileiro, muita gente ainda paga pouco por um instrumento nacional ou
              desconfia de quem assina em português enquanto aceita preços inflacionados apenas
              pelo peso do dólar/euro ou por uma etiqueta estrangeira. Na prática, o Brasil conta
              com luthiers premiados que constroem <strong>100% à mão</strong>, selecionando
              madeiras com rigor, graduando tampo e fundo por escuta e resposta acústica e
              aplicando vernizes artesanais no mesmo nível técnico — e muitas vezes superiores —
              aos de <strong>Autor Estrangeiro</strong>.
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-foreground/75">
              Além do custo-benefício incomparável em reais, comprar de um{' '}
              <strong>Autor BR</strong> traz ajuste de alma, cavalete e verniz direto com quem
              construiu o instrumento, fortalecendo uma escola nacional que compete de igual para
              igual nos maiores palcos.
            </p>
          </div>
        </section>
      )}

      {/* Selected Item Detailed Panel (Directly Below Chart) */}
      {selectedItem && (
        <article
          ref={detailPanelRef}
          aria-label={`Detalhes de ${selectedItem.name}`}
          className="rounded-2xl border-2 border-neon/70 bg-surface p-3 sm:p-4 shadow-lg space-y-2.5"
        >
          <div className="space-y-2 border-b border-border pb-2">
            {/* Row 1: Photo + Name first + Brand + Price + Close button */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0 flex-1">
                <div className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-lg border border-border bg-white p-1 shadow-sm overflow-hidden">
                  <ProductTileArt
                    item={selectedItem}
                    imageFailed={failedImageIds.has(selectedItem.id)}
                    onImageError={handleImageError}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-playfair text-lg sm:text-xl font-bold leading-tight text-foreground">
                    {selectedItem.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-foreground/75 mt-0.5">
                    Marca: {selectedItem.brand}
                  </p>
                  <p className="text-sm font-bold text-neon mt-0.5 tabular-nums">
                    {formatPriceRange(
                      ...resolveItemPriceRange(selectedItem, activeInstrument),
                    )}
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
              <span className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-bold text-foreground">
                Nível: {selectedItem.level}
              </span>
              {selectedItem.communityScore !== undefined && selectedItem.communityScore > 0 && (
                <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300 tabular-nums">
                  <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                  Nota: {selectedItem.communityScore.toFixed(1)}/10
                </span>
              )}
            </div>

            {/* Row 3: Clean mobile-first action bar */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => toggleSaved(getSaveKey(selectedItem))}
                aria-pressed={isSaved(getSaveKey(selectedItem))}
                className={`inline-flex items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${isSaved(getSaveKey(selectedItem))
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
                className={`inline-flex items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${compareIds.includes(selectedItem.id)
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

          <p className="text-xs opacity-90 leading-relaxed line-clamp-2">{selectedItem.summary}</p>

          {/* Acoustic Progress Bars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="rounded-lg border border-border bg-background/60 p-2 text-[11px] space-y-1">
              <div className="flex items-center justify-between font-bold">
                <span>{AXIS_CONFIG[selectedItem.tab].xMetricLabel}</span>
                <span className="text-neon tabular-nums">{Math.round(selectedItem.x)}/100</span>
              </div>
              <div className="h-2 w-full rounded-full bg-surface border border-border overflow-hidden">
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

            <div className="rounded-lg border border-border bg-background/60 p-2 text-[11px] space-y-1">
              <div className="flex items-center justify-between font-bold">
                <span>{AXIS_CONFIG[selectedItem.tab].yMetricLabel}</span>
                <span className="text-orange tabular-nums">{Math.round(selectedItem.y)}/100</span>
              </div>
              <div className="h-2 w-full rounded-full bg-surface border border-border overflow-hidden">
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
          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 text-[11px]">
            <div className="rounded-lg border border-border bg-background/50 p-2">
              <dt className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                Cor do Som
              </dt>
              <dd className="font-semibold text-foreground mt-0.5">
                {resolveSoundColorLabel(selectedItem)}
              </dd>
            </div>
            <div className="rounded-lg border border-border bg-background/50 p-2">
              <dt className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                Projeção
              </dt>
              <dd className="font-semibold text-foreground mt-0.5">{selectedItem.projection}</dd>
            </div>
            <div className="rounded-lg border border-border bg-background/50 p-2">
              <dt className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                Durabilidade
              </dt>
              <dd className="font-semibold text-foreground mt-0.5">{selectedItem.durability}</dd>
            </div>
            <div className="rounded-lg border border-border bg-background/50 p-2">
              <dt className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                Material
              </dt>
              <dd className="font-semibold text-foreground mt-0.5">
                {selectedItem.coreOrMaterial}
              </dd>
            </div>
            <div className="rounded-lg border border-border bg-background/50 p-2">
              <dt className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                Resposta
              </dt>
              <dd className="font-semibold text-foreground mt-0.5">
                {selectedItem.responseSpeed}
              </dd>
            </div>
            <div className="rounded-lg border border-border bg-background/50 p-2">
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

          {/* Structured Review + Catalog Link */}
          <div className="rounded-lg border border-border bg-background/60 p-2 flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-bold text-foreground">
                {ratings[selectedItem.id] !== undefined
                  ? `Sua nota: ${ratings[selectedItem.id]}/10`
                  : 'Sua avaliação'}
              </p>
              <p className="text-[11px] opacity-70">
                Compartilhe sua experiência, sem campos obrigatórios.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openReview(selectedItem)}
              className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg bg-neon px-3 py-1.5 text-xs font-bold text-white dark:text-slate-950 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Star className="h-3.5 w-3.5" aria-hidden="true" />
              {reviews[selectedItem.id] ? 'Editar avaliação' : 'Avaliar item'}
            </button>

            {selectedItem.catalogId && (
              <Link
                href={`/catalogo/${selectedItem.catalogId}`}
                className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-bold text-foreground hover:border-neon hover:text-neon transition-colors"
              >
                Ver ficha completa
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>

          {/* 4 Marketplaces + 5th Store Option */}
          <div className="space-y-1">
            <h4 className="font-playfair text-base font-bold text-foreground">
              Onde encontrar
            </h4>
            <StorePurchaseGrid
              stores={getStoreLinksForItem(selectedItem)}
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
                : `Ver lista completa (${filteredItems.length} ${filteredItems.length === 1 ? 'item' : 'itens'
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
              <div className="overflow-x-auto rounded-xl border border-border bg-surface">
                <table className="w-full min-w-[1050px] border-collapse text-left text-xs">
                  <thead className="bg-background/80">
                    <tr className="border-b border-border">
                      {([
                        ['item', 'Item'],
                        ['level', 'Nível'],
                        ['material', 'Material'],
                        ['profile', 'Perfil'],
                        ['price', 'Preço médio'],
                        ['score', 'Nota'],
                      ] as const).map(([key, label]) => (
                        <th key={key} scope="col" className="whitespace-nowrap p-3 font-bold">
                          <button
                            type="button"
                            onClick={() => sortListBy(key)}
                            aria-label={`Ordenar por ${label}`}
                            className="inline-flex items-center gap-1.5 hover:text-neon cursor-pointer"
                          >
                            {label}
                            {listSortKey === key && (
                              listSortDirection === 'asc'
                                ? <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                                : <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </th>
                      ))}
                      <th scope="col" className="whitespace-nowrap p-3 font-bold">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedListItems.map((item) => {
                      const saveKey = getSaveKey(item);
                      const itemSaved = isSaved(saveKey);
                      const isPinned = compareIds.includes(item.id);
                      const isSelected = selectedItemId === item.id;
                      const averagePrice =
                        item.priceMin === 0 && item.priceMax === 0
                          ? 'Consulte lojas'
                          : BRL_FORMATTER.format((item.priceMin + item.priceMax) / 2);

                      return (
                        <Fragment key={item.id}>
                          <tr className={`border-b border-border/70 ${isSelected ? 'bg-neon/5' : ''}`}>
                            <td className="min-w-[240px] p-2.5">
                              <div className="flex items-center gap-2.5">
                                <span className="h-10 w-10 shrink-0 overflow-hidden rounded-md border border-border bg-white">
                                  <ProductTileArt
                                    item={item}
                                    imageFailed={failedImageIds.has(item.id)}
                                    onImageError={handleImageError}
                                  />
                                </span>
                                <span className="min-w-0">
                                  <span className="block truncate font-bold text-foreground">{item.name}</span>
                                  <span className="block truncate text-[10px] opacity-65">{item.brand}</span>
                                </span>
                              </div>
                            </td>
                            <td className="whitespace-nowrap p-3">{item.level}</td>
                            <td className="max-w-[180px] p-3"><span className="line-clamp-2">{item.coreOrMaterial}</span></td>
                            <td className="max-w-[180px] p-3"><span className="line-clamp-2">{resolveSoundColorLabel(item)}</span></td>
                            <td className="whitespace-nowrap p-3 font-semibold tabular-nums">{averagePrice}</td>
                            <td className="whitespace-nowrap p-3 font-semibold tabular-nums">
                              {item.communityScore !== undefined ? `${item.communityScore.toFixed(1)}/10` : '—'}
                            </td>
                            <td className="p-2">
                              <div className="flex min-w-[390px] flex-wrap items-center gap-1">
                                <button
                                  type="button"
                                  aria-expanded={purchaseOpenId === item.id}
                                  aria-controls={`music-store-links-${item.id}`}
                                  onClick={() =>
                                    setPurchaseOpenId((currentId) => currentId === item.id ? null : item.id)
                                  }
                                  className="inline-flex items-center gap-1 rounded-md border border-neon/50 px-2 py-1 font-semibold text-neon hover:bg-neon/10 cursor-pointer"
                                >
                                  Comprar
                                  {purchaseOpenId === item.id
                                    ? <ChevronUp className="h-3 w-3" aria-hidden="true" />
                                    : <ChevronDown className="h-3 w-3" aria-hidden="true" />}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleSaved(saveKey)}
                                  aria-pressed={itemSaved}
                                  className="rounded-md border border-border px-2 py-1 font-semibold hover:border-neon cursor-pointer"
                                >
                                  {itemSaved ? 'Salvo' : 'Salvar'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleCompare(item.id)}
                                  aria-pressed={isPinned}
                                  className={`rounded-md border px-2 py-1 font-semibold cursor-pointer ${
                                    isPinned ? 'border-orange text-orange' : 'border-border hover:border-neon'
                                  }`}
                                >
                                  Comparar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => openReview(item)}
                                  className="rounded-md border border-border px-2 py-1 font-semibold hover:border-neon cursor-pointer"
                                >
                                  Avaliar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => selectItem(item)}
                                  className="rounded-md bg-neon px-2 py-1 font-bold text-white dark:text-slate-950 cursor-pointer"
                                >
                                  Ver ficha
                                </button>
                              </div>
                            </td>
                          </tr>
                          {purchaseOpenId === item.id && (
                            <tr id={`music-store-links-${item.id}`} className="border-b border-border/70 bg-background/50">
                              <td colSpan={7} className="p-2.5">
                                <CompactStoreRow stores={getStoreLinksForItem(item)} />
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>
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
                      <td className="p-3 font-bold opacity-75">Nível</td>
                      {compareItems.map((item) => (
                        <td key={item.id} className="p-3">
                          {item.level}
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
                            {getOrderedStores(getStoreLinksForItem(item)).map((store) => (
                              <div
                                key={store.store}
                                className="inline-flex flex-col items-start gap-0.5"
                              >
                                {store.warningBadge && (
                                  <span
                                    title="Atenção: marca frequentemente falsificada no AliExpress. Confira vendedor oficial e procedência antes de comprar."
                                    className="inline-flex items-center rounded border border-amber-500/50 bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase leading-none tracking-wide text-amber-800 dark:text-amber-300"
                                  >
                                    {store.warningBadge}
                                  </span>
                                )}
                                <a
                                  href={store.url}
                                  target="_blank"
                                  rel={
                                    store.isDirectAffiliate
                                      ? 'noopener noreferrer sponsored'
                                      : 'noopener noreferrer'
                                  }
                                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-semibold text-foreground hover:border-neon hover:text-neon"
                                >
                                  <StoreBrandIcon
                                    store={store.store}
                                    className="h-4 w-4"
                                  />
                                  <span>{store.label}</span>
                                </a>
                              </div>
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

      {suggestionModalOpen && typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[340] flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSuggestionModalOpen(false);
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="sound-chart-suggestion-title"
              className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-neon/50 bg-surface p-4 shadow-2xl sm:p-6"
            >
              <form onSubmit={submitSuggestion} className="space-y-4">
                <div className="flex items-start justify-between gap-3 border-b border-border pb-3">
                  <div>
                    <h2
                      id="sound-chart-suggestion-title"
                      className="font-playfair text-xl font-bold text-foreground"
                    >
                      Sugerir novo item
                    </h2>
                    <p className="mt-1 text-xs opacity-70">
                      A equipe revisará os dados antes de incluir o produto no mapa.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSuggestionModalOpen(false)}
                    aria-label="Fechar sugestão"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background hover:border-neon cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="flex flex-col gap-1 text-xs font-semibold">
                    <span>Categoria</span>
                    <select
                      value={suggestionForm.tab}
                      onChange={(event) =>
                        setSuggestionForm((current) => ({
                          ...current,
                          tab: event.target.value as MusicEquipmentTab,
                        }))
                      }
                      className="min-h-10 rounded-lg border border-border bg-background px-3 text-sm"
                    >
                      {EQUIPMENT_TABS.map((tab) => (
                        <option key={tab.key} value={tab.key}>{tab.label}</option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold">
                    <span>Instrumento</span>
                    <select
                      value={suggestionForm.instrument}
                      onChange={(event) =>
                        setSuggestionForm((current) => ({
                          ...current,
                          instrument: event.target.value as InstrumentFilter,
                        }))
                      }
                      className="min-h-10 rounded-lg border border-border bg-background px-3 text-sm"
                    >
                      <option value="todos">Todos</option>
                      {INSTRUMENT_ORDER.map((instrument) => (
                        <option key={instrument} value={instrument}>
                          {INSTRUMENT_LABELS[instrument]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold sm:col-span-2">
                    <span>Nome do item</span>
                    <input
                      required
                      maxLength={180}
                      value={suggestionForm.itemName}
                      onChange={(event) =>
                        setSuggestionForm((current) => ({ ...current, itemName: event.target.value }))
                      }
                      className="min-h-10 rounded-lg border border-border bg-background px-3 text-sm"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold">
                    <span>Marca</span>
                    <input
                      maxLength={120}
                      value={suggestionForm.brand}
                      onChange={(event) =>
                        setSuggestionForm((current) => ({ ...current, brand: event.target.value }))
                      }
                      className="min-h-10 rounded-lg border border-border bg-background px-3 text-sm"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold">
                    <span>Faixa de preço estimada</span>
                    <input
                      maxLength={80}
                      value={suggestionForm.estimatedPrice}
                      onChange={(event) =>
                        setSuggestionForm((current) => ({
                          ...current,
                          estimatedPrice: event.target.value,
                        }))
                      }
                      placeholder="Ex.: R$ 300–500"
                      className="min-h-10 rounded-lg border border-border bg-background px-3 text-sm"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold sm:col-span-2">
                    <span>Link de referência</span>
                    <input
                      type="url"
                      maxLength={2048}
                      value={suggestionForm.referenceUrl}
                      onChange={(event) =>
                        setSuggestionForm((current) => ({
                          ...current,
                          referenceUrl: event.target.value,
                        }))
                      }
                      className="min-h-10 rounded-lg border border-border bg-background px-3 text-sm"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold sm:col-span-2">
                    <span>Observações</span>
                    <textarea
                      rows={3}
                      maxLength={4000}
                      value={suggestionForm.notes}
                      onChange={(event) =>
                        setSuggestionForm((current) => ({ ...current, notes: event.target.value }))
                      }
                      className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
                    />
                  </label>
                </div>

                {suggestionMessage && (
                  <p
                    role="status"
                    className={`text-xs font-semibold ${
                      suggestionMessage === 'Sugestão enviada para aprovação!'
                        ? 'text-emerald-600'
                        : 'text-red-600'
                    }`}
                  >
                    {suggestionMessage}
                  </p>
                )}

                <div className="flex justify-end gap-2 border-t border-border pt-3">
                  <button
                    type="button"
                    onClick={() => setSuggestionModalOpen(false)}
                    className="rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold hover:border-neon cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={suggestionSubmitting}
                    className="rounded-lg bg-neon px-4 py-2 text-xs font-bold text-white dark:text-slate-950 disabled:opacity-50 cursor-pointer"
                  >
                    {suggestionSubmitting ? 'Enviando...' : 'Enviar sugestão'}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body,
        )}

      {reviewItem && typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[350] flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setReviewItemId(null);
            }}
          >
            <div
              ref={reviewDialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="sound-chart-review-title"
              aria-describedby="sound-chart-review-description"
              className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-neon/50 bg-surface p-4 shadow-2xl sm:p-6"
            >
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  saveReview();
                }}
                className="space-y-5"
              >
                <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
                  <div className="min-w-0">
                    <h2
                      id="sound-chart-review-title"
                      className="font-playfair text-xl font-bold text-foreground sm:text-2xl"
                    >
                      Avaliar item
                    </h2>
                    <p className="mt-1 truncate text-sm font-semibold text-neon">
                      {reviewItem.name}
                    </p>
                    <p
                      id="sound-chart-review-description"
                      className="mt-1 text-xs leading-relaxed opacity-70"
                    >
                      Todos os campos são opcionais. A avaliação fica salva neste navegador.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReviewItemId(null)}
                    aria-label="Fechar avaliação"
                    data-review-initial-focus
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:border-neon hover:text-neon cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <label className="flex flex-col gap-1.5 text-sm font-semibold">
                    <span>Nota (0–10)</span>
                    <select
                      value={reviewDraft.score === null ? '' : String(reviewDraft.score)}
                      onChange={(event) =>
                        setReviewDraft((draft) => ({
                          ...draft,
                          score: event.target.value === '' ? null : Number(event.target.value),
                        }))
                      }
                      className="min-h-11 rounded-lg border border-border bg-background px-3 text-base text-foreground focus:border-neon focus:outline-none sm:text-sm"
                    >
                      <option value="">Sem nota</option>
                      {Array.from({ length: 11 }, (_, score) => (
                        <option key={score} value={String(score)}>
                          {score}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm font-semibold">
                    <span>Posição no eixo X</span>
                    <select
                      value={reviewDraft.xPosition}
                      onChange={(event) =>
                        {
                          const value = event.target.value;
                          setReviewDraft((draft) => ({
                            ...draft,
                            xPosition:
                              value === 'left' || value === 'correct' || value === 'right'
                                ? value
                                : '',
                          }));
                        }
                      }
                      className="min-h-11 rounded-lg border border-border bg-background px-3 text-base text-foreground focus:border-neon focus:outline-none sm:text-sm"
                    >
                      <option value="">Não informado</option>
                      <option value="left">Mais para esquerda</option>
                      <option value="correct">Correta</option>
                      <option value="right">Mais para direita</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm font-semibold">
                    <span>Posição no eixo Y</span>
                    <select
                      value={reviewDraft.yPosition}
                      onChange={(event) =>
                        {
                          const value = event.target.value;
                          setReviewDraft((draft) => ({
                            ...draft,
                            yPosition:
                              value === 'lower' || value === 'correct' || value === 'higher'
                                ? value
                                : '',
                          }));
                        }
                      }
                      className="min-h-11 rounded-lg border border-border bg-background px-3 text-base text-foreground focus:border-neon focus:outline-none sm:text-sm"
                    >
                      <option value="">Não informado</option>
                      <option value="lower">Mais para baixo</option>
                      <option value="correct">Correta</option>
                      <option value="higher">Mais para cima</option>
                    </select>
                  </label>
                </div>

                <fieldset className="space-y-2">
                  <legend className="text-sm font-bold text-foreground">
                    Pontos rápidos (opcionais, de 1 a 5)
                  </legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {([
                      ['projection', 'Projeção'],
                      ['durability', 'Durabilidade'],
                      ['valueForMoney', 'Custo-benefício'],
                    ] as const).map(([key, label]) => (
                      <label key={key} className="flex flex-col gap-1.5 text-sm font-semibold">
                        <span>{label}</span>
                        <select
                          value={reviewDraft[key] === null ? '' : String(reviewDraft[key])}
                          onChange={(event) =>
                            setReviewDraft((draft) => ({
                              ...draft,
                              [key]: event.target.value === '' ? null : Number(event.target.value),
                            }))
                          }
                          className="min-h-11 rounded-lg border border-border bg-background px-3 text-base text-foreground focus:border-neon focus:outline-none sm:text-sm"
                        >
                          <option value="">Não avaliado</option>
                          {[1, 2, 3, 4, 5].map((score) => (
                            <option key={score} value={String(score)}>
                              {score}
                            </option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <label className="flex flex-col gap-1.5 text-sm font-semibold">
                  <span>Comentário livre</span>
                  <textarea
                    value={reviewDraft.comment}
                    onChange={(event) =>
                      setReviewDraft((draft) => ({
                        ...draft,
                        comment: event.target.value.slice(0, 2000),
                      }))
                    }
                    maxLength={2000}
                    rows={4}
                    placeholder="Conte como o item funciona no seu instrumento e contexto."
                    className="resize-y rounded-lg border border-border bg-background px-3 py-2 text-base text-foreground placeholder:text-foreground/45 focus:border-neon focus:outline-none sm:text-sm"
                  />
                  <span className="text-right text-xs font-normal opacity-60">
                    {reviewDraft.comment.length}/2000
                  </span>
                </label>

                {reviewError && (
                  <p role="alert" className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-700 dark:text-rose-300">
                    {reviewError}
                  </p>
                )}

                <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setReviewItemId(null)}
                    className="min-h-11 rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:border-neon hover:text-neon cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="min-h-11 rounded-lg bg-neon px-4 py-2 text-sm font-bold text-white dark:text-slate-950 hover:opacity-90 cursor-pointer"
                  >
                    Salvar avaliação (OK)
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
