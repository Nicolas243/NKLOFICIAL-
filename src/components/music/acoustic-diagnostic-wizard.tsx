'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  getMusicInstrumentMeta,
  normalizeMusicInstrument,
} from '@/lib/music-instrument-context';
import {
  setSelectedMusicInstrument,
  useSelectedMusicInstrument,
} from './use-selected-instrument';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Copy,
  Droplets,
  ExternalLink,
  Gauge,
  Music,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { MusicStoreLink, StoreKey } from '@/lib/music-affiliate-links';
import {
  BRIDGE_CHART_ITEMS,
  EQUIPMENT_CHART_ITEMS,
  NON_VIOLIN_STRINGS,
  parseViolinCatalogToChartItems,
  ROSIN_CHART_ITEMS,
  type SoundChartItem,
  type StringInstrumentTab,
} from '@/lib/music-sound-charts-data';

export type DiagnosticViolinRowInput = {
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

export type AcousticDiagnosticWizardProps = {
  violinStrings: ReadonlyArray<DiagnosticViolinRowInput>;
};

type VoiceKey =
  | 'estridente'
  | 'abafado'
  | 'sem_projecao'
  | 'sem_calor_graves'
  | 'maxima_potencia';

type BudgetKey = 'under150' | '150to400' | '400to800' | 'over800';
type ClimateKey = 'umido' | 'seco' | 'variavel';
type ContextKey = 'orquestra' | 'solista' | 'palco' | 'estudo';

type WizardAnswers = {
  instrument: StringInstrumentTab | null;
  voice: VoiceKey | null;
  budget: BudgetKey | null;
  climate: ClimateKey | null;
  context: ContextKey | null;
};

type OptionDef<T extends string> = {
  value: T;
  label: string;
  description: string;
  tag?: string;
};

type VoiceOption = OptionDef<VoiceKey> & {
  targetX: number;
  targetY: number;
  goalLabel: string;
};

type BudgetOption = OptionDef<BudgetKey> & {
  min: number;
  max: number;
};

type ScoredItem = {
  item: SoundChartItem;
  matchPercent: number;
  reason: string;
  withinBudget: boolean;
  compatibilityNote?: string;
};

const STORE_ORDER: ReadonlyArray<StoreKey> = ['amazon', 'mercado_livre', 'shopee', 'ebay'];

const INSTRUMENT_OPTIONS: ReadonlyArray<OptionDef<StringInstrumentTab>> = [
  {
    value: 'violino',
    label: 'Violino',
    description: 'Violino acústico 4/4 com o catálogo completo de núcleos e tensões.',
    tag: 'Mais comum',
  },
  {
    value: 'viola',
    label: 'Viola',
    description: 'Equilíbrio entre calor nos médios e clareza na corda Dó.',
  },
  {
    value: 'cello',
    label: 'Violoncelo',
    description: 'Profundidade nos graves, definição no arco e projeção de concerto.',
  },
  {
    value: 'contrabaixo',
    label: 'Contrabaixo',
    description: 'Opções para arco, pizzicato e estabilidade em clima brasileiro.',
  },
  {
    value: 'violino-eletrico',
    label: 'Violino Elétrico',
    description: 'Compatibilidade com captadores piezo e magnéticos em palco.',
  },
];

const VOICE_OPTIONS: ReadonlyArray<VoiceOption> = [
  {
    value: 'estridente',
    label: 'Estridente / metálico demais',
    description: 'O som incomoda nos agudos ou soa áspero perto do ouvido.',
    tag: 'Aquecer',
    targetX: 18,
    targetY: 42,
    goalLabel: 'Aquecer e arredondar os agudos',
  },
  {
    value: 'abafado',
    label: 'Abafado / pouco brilho',
    description: 'Instrumento fechado, com pouca resposta nas harmônicas e som opaco.',
    tag: 'Abrir',
    targetX: 82,
    targetY: 58,
    goalLabel: 'Despertar brilho e abertura',
  },
  {
    value: 'sem_projecao',
    label: 'Equilibrado, mas sem projeção',
    description: 'O timbre agrada de perto, mas desaparece no meio de outros instrumentos.',
    tag: 'Projetar',
    targetX: 64,
    targetY: 78,
    goalLabel: 'Ganhar foco e alcance sonoro',
  },
  {
    value: 'sem_calor_graves',
    label: 'Falta calor e corpo nos graves',
    description: 'As cordas graves soam rasas, secas ou sem sustentação aveludada.',
    tag: 'Encorpar',
    targetX: 26,
    targetY: 30,
    goalLabel: 'Ampliar corpo e riqueza harmônica',
  },
  {
    value: 'maxima_potencia',
    label: 'Quero máxima potência de solista',
    description: 'Preciso de volume máximo, ataque firme e destaque em salas amplas.',
    tag: 'Solista',
    targetX: 74,
    targetY: 85,
    goalLabel: 'Maximizar potência e projeção',
  },
];

const BUDGET_OPTIONS: ReadonlyArray<BudgetOption> = [
  {
    value: 'under150',
    label: 'Até R$ 150',
    description: 'Foco em economia, estudo diário e boa durabilidade.',
    min: 0,
    max: 150,
  },
  {
    value: '150to400',
    label: 'R$ 150 a R$ 400',
    description: 'Excelente faixa intermediária para evoluir o timbre sem exagero.',
    min: 150,
    max: 400,
  },
  {
    value: '400to800',
    label: 'R$ 400 a R$ 800',
    description: 'Cordas profissionais com resposta rápida e maior controle dinâmico.',
    min: 400,
    max: 800,
  },
  {
    value: 'over800',
    label: 'Acima de R$ 800 (Solista)',
    description: 'Encordoamentos de referência para concertos, recitais e gravações.',
    min: 800,
    max: 99999,
  },
];

const CLIMATE_OPTIONS: ReadonlyArray<OptionDef<ClimateKey>> = [
  {
    value: 'umido',
    label: 'Litoral / Úmido',
    description: 'Regiões costeiras, verões úmidos ou salas sem desumidificação.',
    tag: 'Prioriza estabilidade',
  },
  {
    value: 'seco',
    label: 'Seco / Ar-condicionado',
    description: 'Interior seco ou uso frequente em ambientes climatizados.',
  },
  {
    value: 'variavel',
    label: 'Temperado / Variável',
    description: 'Alternância entre dias quentes, frios e chuvas ao longo do ano.',
  },
];

const CONTEXT_OPTIONS: ReadonlyArray<OptionDef<ContextKey>> = [
  {
    value: 'orquestra',
    label: 'Orquestra / Conjunto',
    description: 'Fusão com o naipe, afinação firme e resposta previsível.',
  },
  {
    value: 'solista',
    label: 'Solista / Recital',
    description: 'Projeção de longo alcance, cor variada e riqueza harmônica.',
  },
  {
    value: 'palco',
    label: 'Igreja / Palco / Popular',
    description: 'Resistência a calor, suor e mudanças rápidas de ambiente.',
  },
  {
    value: 'estudo',
    label: 'Estudo / Conservatório',
    description: 'Conforto para horas de prática e ótimo custo por mês de uso.',
  },
];

const STEP_META = [
  { number: 1, title: 'Qual é o seu instrumento?', subtitle: 'A recomendação considera o catálogo específico do seu instrumento.' },
  { number: 2, title: 'Como soa o seu instrumento hoje?', subtitle: 'Escolha o ponto acústico que você mais deseja corrigir ou potencializar.' },
  { number: 3, title: 'Qual é o orçamento estimado?', subtitle: 'Priorizamos modelos dentro da sua faixa em reais, sem perder qualidade acústica.' },
  { number: 4, title: 'Onde você mais toca?', subtitle: 'A umidade e a temperatura do Brasil afetam diretamente a afinação e a vida útil da corda.' },
  { number: 5, title: 'Qual é o contexto principal?', subtitle: 'Ajustamos o equilíbrio entre projeção, durabilidade e resposta ao arco.' },
] as const;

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
  return `${BRL_FORMATTER.format(safeMin)} - ${BRL_FORMATTER.format(safeMax)}`;
}

function getOrderedStores(stores: ReadonlyArray<MusicStoreLink>): MusicStoreLink[] {
  const byKey = new Map<StoreKey, MusicStoreLink>();
  for (const store of stores) {
    byKey.set(store.store, store);
  }
  const ordered: MusicStoreLink[] = [];
  for (const key of STORE_ORDER) {
    const match = byKey.get(key);
    if (match) ordered.push(match);
  }
  for (const store of stores) {
    if (!ordered.some((entry) => entry.store === store.store)) {
      ordered.push(store);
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

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function budgetScoreAndStatus(
  item: SoundChartItem,
  budget: BudgetOption,
): { score: number; withinBudget: boolean } {
  const avgPrice = item.priceMin > 0 ? (item.priceMin + item.priceMax) / 2 : item.priceMax;
  if (avgPrice <= 0) {
    return { score: 12, withinBudget: true };
  }

  const overlaps = item.priceMin <= budget.max && item.priceMax >= budget.min;
  if (overlaps) {
    return { score: 24, withinBudget: true };
  }

  if (avgPrice > budget.max) {
    const ratio = (avgPrice - budget.max) / Math.max(budget.max, 150);
    return { score: clamp(20 - ratio * 16, 2, 18), withinBudget: false };
  }

  const ratio = (budget.min - avgPrice) / Math.max(budget.min, 150);
  return { score: clamp(20 - ratio * 10, 8, 19), withinBudget: false };
}

function climateScore(stability: SoundChartItem['climateStability'], climate: ClimateKey): number {
  if (climate === 'umido') {
    if (stability === 'Alta') return 16;
    if (stability === 'Média') return 6;
    return -10;
  }
  if (climate === 'seco') {
    if (stability === 'Alta') return 14;
    if (stability === 'Média') return 10;
    return 5;
  }
  if (stability === 'Alta') return 15;
  if (stability === 'Média') return 11;
  return 6;
}

function contextScore(item: SoundChartItem, context: ContextKey): number {
  const coreLower = item.coreOrMaterial.toLowerCase();
  const durLower = item.durability.toLowerCase();
  const isLongLife = durLower.includes('longa') || durLower.includes('9-') || durLower.includes('8-') || durLower.includes('12');

  if (context === 'solista') {
    const levelPts = item.level === 'Solista' ? 10 : item.level === 'Profissional' ? 7 : item.level === 'Intermediário' ? 4 : 1;
    const projPts = item.y >= 65 ? 2 : 0;
    return levelPts + projPts;
  }
  if (context === 'orquestra') {
    const levelPts = item.level === 'Profissional' ? 10 : item.level === 'Intermediário' ? 8 : item.level === 'Solista' ? 6 : 4;
    const stabilityPts = item.climateStability === 'Alta' ? 2 : 0;
    return levelPts + stabilityPts;
  }
  if (context === 'palco') {
    const corePts = coreLower.includes('aço') || coreLower.includes('aco') || coreLower.includes('sint') ? 5 : 1;
    const lifePts = isLongLife ? 4 : 2;
    const climPts = item.climateStability === 'Alta' ? 3 : 0;
    return corePts + lifePts + climPts;
  }
  // estudo
  const levelPts = item.level === 'Estudante' ? 9 : item.level === 'Intermediário' ? 8 : item.level === 'Profissional' ? 4 : 2;
  const lifePts = isLongLife ? 3 : 1;
  return levelPts + lifePts;
}

function buildStringReason(
  item: SoundChartItem,
  voice: VoiceOption,
  climate: ClimateKey,
  context: ContextKey,
  withinBudget: boolean,
): string {
  const parts: string[] = [];

  if (voice.value === 'estridente') {
    parts.push(
      item.x <= 38
        ? 'Perfil quente e aveludado que suaviza agudos metálicos e arredonda a emissão.'
        : 'Mantém equilíbrio tonal para conter excesso de estridência sem matar a definição.',
    );
  } else if (voice.value === 'abafado') {
    parts.push(
      item.x >= 62
        ? 'Resposta brilhante e aberta que desperta instrumentos fechados e libera harmônicos.'
        : 'Ajuda a clarear o som do instrumento com emissão mais leve ao arco.',
    );
  } else if (voice.value === 'sem_projecao') {
    parts.push(
      item.y >= 64
        ? 'Foco direto e alta projeção para fazer o instrumento atravessar a sala.'
        : 'Boa presença e clareza para destacar a linha melódica no conjunto.',
    );
  } else if (voice.value === 'sem_calor_graves') {
    parts.push(
      item.y <= 52
        ? 'Entrega corpo e riqueza harmônica para aprofundar as cordas graves.'
        : 'Soma sustentação e volume controlado para encorpar o registro grave.',
    );
  } else {
    parts.push(
      'Construída para alta potência, ataque rápido e sustentação firme em nível solista.',
    );
  }

  if (climate === 'umido') {
    parts.push(
      item.climateStability === 'Alta'
        ? 'Alta estabilidade frente à umidade litorânea.'
        : 'Requer cuidado extra com umidade e limpeza após o uso.',
    );
  } else if (climate === 'seco') {
    parts.push('Responde com segurança em ambientes secos e climatizados.');
  }

  if (context === 'palco') {
    parts.push('Indicada para rotina de palco e apresentações amplificadas.');
  } else if (context === 'estudo') {
    parts.push('Combina facilidade de estudo e durabilidade consistente.');
  } else if (context === 'orquestra') {
    parts.push('Boa integração tonal com o naipe e estabilidade de afinação.');
  } else if (context === 'solista') {
    parts.push('Amplitude dinâmica pensada para repertório de destaque.');
  }

  if (!withinBudget) {
    parts.push('Acima da faixa inicial escolhida, mas incluída pela forte aderência acústica.');
  }

  return parts.join(' ');
}

function getRosinTargets(voice: VoiceKey, climate: ClimateKey): { x: number; y: number } {
  const base =
    voice === 'estridente'
      ? { x: 42, y: 62 }
      : voice === 'abafado'
        ? { x: 56, y: 36 }
        : voice === 'sem_projecao'
          ? { x: 70, y: 68 }
          : voice === 'sem_calor_graves'
            ? { x: 66, y: 80 }
            : { x: 76, y: 76 };

  if (climate === 'umido') {
    return { x: clamp(base.x - 10, 20, 88), y: clamp(base.y - 12, 20, 88) };
  }
  return base;
}

function getBridgeTargets(voice: VoiceKey, context: ContextKey): { x: number; y: number } {
  const x =
    voice === 'estridente' || voice === 'sem_calor_graves'
      ? 38
      : voice === 'abafado'
        ? 72
        : 60;
  const y =
    context === 'solista' || voice === 'maxima_potencia'
      ? 86
      : context === 'orquestra' || voice === 'sem_projecao'
        ? 70
        : context === 'estudo'
          ? 34
          : 60;
  return { x, y };
}

function computeMatchPercent(rawPoints: number): number {
  return Math.round(clamp(rawPoints, 28, 99));
}

function StoreButtonsGrid({
  stores,
}: {
  stores: ReadonlyArray<MusicStoreLink>;
}) {
  const ordered = getOrderedStores(stores);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {ordered.map((store) => (
        <a
          key={store.store}
          href={store.url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="group flex items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-neon hover:text-neon"
        >
          <div className="min-w-0 flex flex-col">
            <span className="truncate font-bold">{store.label}</span>
            <span
              className={`mt-0.5 inline-flex w-fit rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                store.isDirectAffiliate
                  ? 'bg-neon/15 text-neon'
                  : 'bg-foreground/10 text-foreground/75'
              }`}
            >
              {store.isDirectAffiliate ? 'Parceiro NKL' : 'Busca direta'}
            </span>
          </div>
          <ExternalLink
            className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100 group-hover:text-neon transition-opacity"
            aria-hidden="true"
          />
        </a>
      ))}
    </div>
  );
}

function AcousticMetricBar({
  label,
  value,
  leftHint,
  rightHint,
}: {
  label: string;
  value: number;
  leftHint: string;
  rightHint: string;
}) {
  const clamped = Math.round(clamp(value, 0, 100));
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[11px] font-bold">
        <span className="uppercase tracking-wider opacity-70">{label}</span>
        <span className="tabular-nums text-neon">{clamped}/100</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-background border border-border">
        <div
          className="h-full rounded-full bg-neon transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>
      <div className="flex items-center justify-between text-[10px] opacity-60">
        <span>{leftHint}</span>
        <span>{rightHint}</span>
      </div>
    </div>
  );
}

export function AcousticDiagnosticWizard({ violinStrings }: AcousticDiagnosticWizardProps) {
  const allStrings = useMemo<SoundChartItem[]>(() => {
    const parsedViolins = parseViolinCatalogToChartItems(violinStrings);
    return [...parsedViolins, ...NON_VIOLIN_STRINGS];
  }, [violinStrings]);

  const { instrument: globalInstrument, meta: globalInstrumentMeta } =
    useSelectedMusicInstrument();
  const [stepIndex, setStepIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [copied, setCopied] = useState(false);
  const [answers, setAnswers] = useState<WizardAnswers>({
    instrument: globalInstrumentMeta.soundChartKey,
    voice: null,
    budget: null,
    climate: null,
    context: null,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const fromUrl = normalizeMusicInstrument(params.get('instrument'));
    if (fromUrl) {
      setSelectedMusicInstrument(fromUrl);
      const mapped = getMusicInstrumentMeta(fromUrl).soundChartKey;
      const rafId = window.requestAnimationFrame(() => {
        setAnswers((prev) =>
          prev.instrument === mapped ? prev : { ...prev, instrument: mapped },
        );
      });
      return () => window.cancelAnimationFrame(rafId);
    }
    const rafId = window.requestAnimationFrame(() => {
      setAnswers((prev) =>
        prev.instrument === globalInstrumentMeta.soundChartKey
          ? prev
          : { ...prev, instrument: globalInstrumentMeta.soundChartKey },
      );
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [globalInstrument, globalInstrumentMeta.soundChartKey]);

  const currentStepKey: keyof WizardAnswers =
    stepIndex === 0
      ? 'instrument'
      : stepIndex === 1
        ? 'voice'
        : stepIndex === 2
          ? 'budget'
          : stepIndex === 3
            ? 'climate'
            : 'context';

  const currentAnswer = answers[currentStepKey];
  const progressPercent = showResult ? 100 : ((stepIndex + 1) / 5) * 100;

  const diagnosticResult = useMemo(() => {
    if (
      !showResult ||
      !answers.instrument ||
      !answers.voice ||
      !answers.budget ||
      !answers.climate ||
      !answers.context
    ) {
      return null;
    }

    const instrument = answers.instrument;
    const voice = VOICE_OPTIONS.find((v) => v.value === answers.voice)!;
    const budget = BUDGET_OPTIONS.find((b) => b.value === answers.budget)!;
    const climate = CLIMATE_OPTIONS.find((c) => c.value === answers.climate)!;
    const context = CONTEXT_OPTIONS.find((c) => c.value === answers.context)!;
    const instrumentLabel =
      INSTRUMENT_OPTIONS.find((i) => i.value === instrument)?.label ?? instrument;

    // 1. Score Top 3 Strings for the chosen instrument
    const instrumentStrings = allStrings.filter(
      (item) => item.instrument === instrument || item.instruments.includes(instrument),
    );

    const scoredStrings: ScoredItem[] = instrumentStrings
      .map((item) => {
        const dx = item.x - voice.targetX;
        const dy = item.y - voice.targetY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const acousticPts = clamp(48 * (1 - dist / 115), 0, 48);
        const { score: budgetPts, withinBudget } = budgetScoreAndStatus(item, budget);
        const climPts = climateScore(item.climateStability, climate.value);
        const ctxPts = contextScore(item, context.value);
        const matchPercent = computeMatchPercent(acousticPts + budgetPts + climPts + ctxPts);

        return {
          item,
          matchPercent,
          withinBudget,
          reason: buildStringReason(item, voice, climate.value, context.value, withinBudget),
        };
      })
      .sort((a, b) => {
        if (b.matchPercent !== a.matchPercent) return b.matchPercent - a.matchPercent;
        return a.item.priceMin - b.item.priceMin;
      })
      .slice(0, 3);

    // 2. Score Best Rosin
    const rosinExact = ROSIN_CHART_ITEMS.filter((item) => item.instruments.includes(instrument));
    const rosinPool =
      rosinExact.length > 0
        ? rosinExact
        : ROSIN_CHART_ITEMS.filter((item) => item.instruments.includes('violino'));
    const rosinCompatNote =
      rosinExact.length === 0
        ? 'Violinos elétricos utilizam o mesmo arco do violino 4/4. Sugerimos um breu de violino com baixa dispersão de poeira.'
        : undefined;
    const rosinTarget = getRosinTargets(voice.value, climate.value);

    const bestRosin: ScoredItem | null =
      rosinPool
        .map((item) => {
          const dist = Math.sqrt((item.x - rosinTarget.x) ** 2 + (item.y - rosinTarget.y) ** 2);
          const acousticPts = clamp(52 * (1 - dist / 100), 0, 52);
          const climPts = climateScore(item.climateStability, climate.value) * 1.4;
          const levelPts =
            context.value === 'solista' && item.level === 'Solista'
              ? 18
              : context.value === 'estudo' && item.level === 'Intermediário'
                ? 14
                : 10;
          const priceBias =
            budget.value === 'under150' && item.priceMax <= 180 ? 12 : budget.value === 'over800' ? 8 : 6;
          return {
            item,
            matchPercent: computeMatchPercent(acousticPts + climPts + levelPts + priceBias),
            withinBudget: true,
            compatibilityNote: rosinCompatNote,
            reason:
              climate.value === 'umido' && item.climateStability === 'Alta'
                ? 'Fórmula limpa e estável para climas úmidos, ajudando na articulação sem emplastar a crina.'
                : 'Aderência calibrada para complementar a resposta das cordas indicadas ao seu timbre alvo.',
          };
        })
        .sort((a, b) => b.matchPercent - a.matchPercent)[0] ?? null;

    // 3. Score Best Bridge (strictly Violino / Viola / Cello)
    const supportsStandardBridge =
      instrument === 'violino' || instrument === 'viola' || instrument === 'cello';
    const bridgeTarget = getBridgeTargets(voice.value, context.value);
    const bestBridge: ScoredItem | null = supportsStandardBridge
      ? (BRIDGE_CHART_ITEMS.filter((item) => item.instruments.includes(instrument))
          .map((item) => {
            const dist = Math.sqrt((item.x - bridgeTarget.x) ** 2 + (item.y - bridgeTarget.y) ** 2);
            const acousticPts = clamp(55 * (1 - dist / 105), 0, 55);
            const { score: budgetPts } = budgetScoreAndStatus(item, budget);
            const climPts = climateScore(item.climateStability, climate.value);
            return {
              item,
              matchPercent: computeMatchPercent(acousticPts + budgetPts + climPts + 6),
              withinBudget: true,
              reason:
                'Cavalete em branco de ácer selecionado; exige ajuste e corte final por um luthier para o máximo rendimento acústico.',
            };
          })
          .sort((a, b) => b.matchPercent - a.matchPercent)[0] ?? null)
      : null;

    // 4. Score Best Complementary Equipment
    const equipExact = EQUIPMENT_CHART_ITEMS.filter((item) =>
      item.instruments.includes(instrument),
    );
    const equipPool =
      equipExact.length > 0
        ? equipExact
        : EQUIPMENT_CHART_ITEMS.filter((item) => item.instruments.includes('violino'));
    const equipCompatNote =
      equipExact.length === 0
        ? 'Exibimos um acessório padrão 4/4 compatível com a maioria dos violinos elétricos. Confirme o formato do corpo antes da compra.'
        : undefined;

    const bestEquipment: ScoredItem | null =
      equipPool
        .map((item) => {
          const isPickup = item.name.toLowerCase().includes('captador');
          const isBow = item.name.toLowerCase().includes('arco');
          const isShoulder = item.name.toLowerCase().includes('espaleira');
          const isMute = item.name.toLowerCase().includes('surdina');

          let pts = 55;
          if (instrument === 'violino-eletrico' || context.value === 'palco') {
            if (isPickup) pts += 28;
            else if (isShoulder) pts += 14;
            else if (isBow) pts += 10;
          } else if (context.value === 'solista') {
            if (isBow && item.level !== 'Estudante') pts += 28;
            else if (isShoulder) pts += 12;
          } else if (context.value === 'orquestra') {
            if (isShoulder) pts += 26;
            else if (isBow) pts += 18;
          } else if (context.value === 'estudo') {
            if (isMute) pts += 26;
            else if (isBow && item.level === 'Estudante') pts += 24;
            else if (isShoulder) pts += 20;
          }

          if (climate.value === 'umido' && item.climateStability === 'Alta') {
            pts += 8;
          }
          if (budget.value === 'under150' && item.priceMax <= 250) {
            pts += 10;
          } else if (budget.value === '150to400' && item.priceMin <= 450) {
            pts += 8;
          } else if (budget.value === 'over800' && item.level === 'Solista') {
            pts += 8;
          }

          return {
            item,
            matchPercent: computeMatchPercent(pts),
            withinBudget: true,
            compatibilityNote: equipCompatNote,
            reason: item.summary,
          };
        })
        .sort((a, b) => b.matchPercent - a.matchPercent)[0] ?? null;

    return {
      instrument,
      instrumentLabel,
      voice,
      budget,
      climate,
      context,
      scoredStrings,
      bestRosin,
      bestBridge,
      supportsStandardBridge,
      bestEquipment,
      bridgeUnavailableNote:
        instrument === 'contrabaixo'
          ? 'Cavaletes de contrabaixo possuem medidas e blanks específicos de luteria que não seguem a tabela de violino/viola/violoncelo. Recomendamos encomendar a madeira diretamente com seu luthier.'
          : instrument === 'violino-eletrico'
            ? 'Violinos elétricos utilizam cavaletes adaptados ao captador piezo/elétrico de fábrica. A troca deve ser avaliada por um luthier para evitar perda de sinal.'
            : null,
    };
  }, [allStrings, answers, showResult]);

  function handleSelectOption<K extends keyof WizardAnswers>(key: K, value: WizardAnswers[K]) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (key === 'instrument' && typeof value === 'string') {
      const normalized = normalizeMusicInstrument(value);
      if (normalized) {
        setSelectedMusicInstrument(normalized);
      }
    }
  }

  function handleNext() {
    if (!currentAnswer) return;
    if (stepIndex < 4) {
      setStepIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  }

  function handleBack() {
    if (showResult) {
      setShowResult(false);
      setStepIndex(4);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  }

  function handleRestart() {
    setAnswers({
      instrument: null,
      voice: null,
      budget: null,
      climate: null,
      context: null,
    });
    setStepIndex(0);
    setShowResult(false);
    setCopied(false);
  }

  async function handleCopyWhatsApp() {
    if (!diagnosticResult) return;

    const lines: string[] = [
      'RECEITA ACÚSTICA PERSONALIZADA - PORTAL NKL',
      '',
      `Instrumento: ${diagnosticResult.instrumentLabel}`,
      `Voz atual: ${diagnosticResult.voice.label}`,
      `Meta sonora: ${diagnosticResult.voice.goalLabel} (Timbre ${diagnosticResult.voice.targetX}/100 | Foco ${diagnosticResult.voice.targetY}/100)`,
      `Orçamento: ${diagnosticResult.budget.label}`,
      `Clima: ${diagnosticResult.climate.label}`,
      `Contexto: ${diagnosticResult.context.label}`,
      '',
      'TOP 3 CORDAS RECOMENDADAS:',
    ];

    diagnosticResult.scoredStrings.forEach((entry, index) => {
      const amazon = entry.item.stores.find((s) => s.store === 'amazon');
      lines.push(
        `${index + 1}. ${entry.item.name} (${entry.matchPercent}% de aderência) - ${formatPriceRange(entry.item.priceMin, entry.item.priceMax)}`,
      );
      if (amazon) lines.push(`   Comprar: ${amazon.url}`);
    });

    if (diagnosticResult.bestRosin) {
      lines.push(
        '',
        `BREU IDEAL: ${diagnosticResult.bestRosin.item.name} (${formatPriceRange(diagnosticResult.bestRosin.item.priceMin, diagnosticResult.bestRosin.item.priceMax)})`,
      );
    }

    if (diagnosticResult.bestBridge) {
      lines.push(
        `CAVALETE IDEAL: ${diagnosticResult.bestBridge.item.name} (${formatPriceRange(diagnosticResult.bestBridge.item.priceMin, diagnosticResult.bestBridge.item.priceMax)})`,
      );
    } else if (diagnosticResult.bridgeUnavailableNote) {
      lines.push(`CAVALETE: ${diagnosticResult.bridgeUnavailableNote}`);
    }

    if (diagnosticResult.bestEquipment) {
      lines.push(
        `EQUIPAMENTO COMPLEMENTAR: ${diagnosticResult.bestEquipment.item.name} (${formatPriceRange(diagnosticResult.bestEquipment.item.priceMin, diagnosticResult.bestEquipment.item.priceMax)})`,
      );
    }

    lines.push('', 'Faça seu diagnóstico gratuito: https://nkloficial.com.br/musica/diagnostico');

    const text = lines.join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', 'true');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }

    window.setTimeout(() => setCopied(false), 2600);
  }

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Progress Bar Card */}
      <div className="rounded-2xl border border-border bg-surface p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-neon" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider text-neon">
              {showResult ? 'Diagnóstico concluído' : `Etapa ${stepIndex + 1} de 5`}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold tabular-nums opacity-75">
              {Math.round(progressPercent)}%
            </span>
            {(showResult || stepIndex > 0) && (
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-semibold text-foreground hover:border-neon hover:text-neon transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Refazer
              </button>
            )}
          </div>
        </div>
        <div
          role="progressbar"
          aria-valuenow={Math.round(progressPercent)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progresso do diagnóstico acústico"
          className="h-2.5 w-full overflow-hidden rounded-full border border-border bg-background"
        >
          <div
            className="h-full rounded-full bg-neon transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Interactive Question Steps */}
      {!showResult && (
        <section className="rounded-2xl border border-border bg-surface p-5 md:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground leading-tight">
              {STEP_META[stepIndex].title}
            </h2>
            <p className="text-sm md:text-base opacity-80 leading-relaxed">
              {STEP_META[stepIndex].subtitle}
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label={STEP_META[stepIndex].title}
            className={`grid gap-3 ${
              stepIndex === 0 || stepIndex === 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            {stepIndex === 0 &&
              INSTRUMENT_OPTIONS.map((option) => {
                const selected = answers.instrument === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleSelectOption('instrument', option.value)}
                    className={`flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-neon bg-neon/10 ring-1 ring-neon'
                        : 'border-border bg-background/60 hover:border-neon/70'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-playfair text-lg font-bold text-foreground">
                        {option.label}
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {option.tag && (
                          <span className="rounded-full border border-neon/40 bg-neon/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-neon">
                            {option.tag}
                          </span>
                        )}
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-neon bg-neon text-white dark:text-slate-950'
                              : 'border-border bg-surface'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                      </span>
                    </div>
                    <span className="text-xs md:text-sm opacity-75 leading-relaxed">
                      {option.description}
                    </span>
                  </button>
                );
              })}

            {stepIndex === 1 &&
              VOICE_OPTIONS.map((option) => {
                const selected = answers.voice === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleSelectOption('voice', option.value)}
                    className={`flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-neon bg-neon/10 ring-1 ring-neon'
                        : 'border-border bg-background/60 hover:border-neon/70'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-playfair text-lg font-bold text-foreground">
                        {option.label}
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {option.tag && (
                          <span className="rounded-full border border-orange/40 bg-orange/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-orange">
                            {option.tag}
                          </span>
                        )}
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-neon bg-neon text-white dark:text-slate-950'
                              : 'border-border bg-surface'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                      </span>
                    </div>
                    <span className="text-xs md:text-sm opacity-75 leading-relaxed">
                      {option.description}
                    </span>
                  </button>
                );
              })}

            {stepIndex === 2 &&
              BUDGET_OPTIONS.map((option) => {
                const selected = answers.budget === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleSelectOption('budget', option.value)}
                    className={`flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-neon bg-neon/10 ring-1 ring-neon'
                        : 'border-border bg-background/60 hover:border-neon/70'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-playfair text-lg font-bold text-foreground">
                        {option.label}
                      </span>
                      <span
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-neon bg-neon text-white dark:text-slate-950'
                            : 'border-border bg-surface'
                        }`}
                      >
                        {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                      </span>
                    </div>
                    <span className="text-xs md:text-sm opacity-75 leading-relaxed">
                      {option.description}
                    </span>
                  </button>
                );
              })}

            {stepIndex === 3 &&
              CLIMATE_OPTIONS.map((option) => {
                const selected = answers.climate === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleSelectOption('climate', option.value)}
                    className={`flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-neon bg-neon/10 ring-1 ring-neon'
                        : 'border-border bg-background/60 hover:border-neon/70'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-playfair text-lg font-bold text-foreground">
                        {option.label}
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {option.tag && (
                          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                            {option.tag}
                          </span>
                        )}
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-neon bg-neon text-white dark:text-slate-950'
                              : 'border-border bg-surface'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                      </span>
                    </div>
                    <span className="text-xs md:text-sm opacity-75 leading-relaxed">
                      {option.description}
                    </span>
                  </button>
                );
              })}

            {stepIndex === 4 &&
              CONTEXT_OPTIONS.map((option) => {
                const selected = answers.context === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleSelectOption('context', option.value)}
                    className={`flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-neon bg-neon/10 ring-1 ring-neon'
                        : 'border-border bg-background/60 hover:border-neon/70'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-playfair text-lg font-bold text-foreground">
                        {option.label}
                      </span>
                      <span
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-neon bg-neon text-white dark:text-slate-950'
                            : 'border-border bg-surface'
                        }`}
                      >
                        {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                      </span>
                    </div>
                    <span className="text-xs md:text-sm opacity-75 leading-relaxed">
                      {option.description}
                    </span>
                  </button>
                );
              })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
            <button
              type="button"
              onClick={handleBack}
              disabled={stepIndex === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-bold text-foreground transition-colors hover:border-neon hover:text-neon disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Voltar
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!currentAnswer}
              className="inline-flex items-center gap-2 rounded-xl bg-neon px-6 py-2.5 text-sm font-bold text-white dark:text-slate-950 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <span>{stepIndex === 4 ? 'Gerar receita acústica' : 'Próxima etapa'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* Results View */}
      {showResult && diagnosticResult && (
        <div className="space-y-8">
          {/* Summary Header */}
          <section className="rounded-2xl border border-neon/50 bg-surface p-5 md:p-8 space-y-5">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="space-y-2">
                <p className="inline-flex items-center gap-1.5 rounded-full border border-neon/40 bg-neon/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-neon">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Receita Acústica Personalizada
                </p>
                <h2 className="font-playfair text-2xl md:text-4xl font-bold text-foreground leading-tight">
                  Configuração ideal para seu {diagnosticResult.instrumentLabel}
                </h2>
                <p className="text-sm md:text-base opacity-80">
                  Objetivo principal:{' '}
                  <strong className="text-foreground">{diagnosticResult.voice.goalLabel}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyWhatsApp}
                  className="inline-flex items-center gap-2 rounded-xl bg-neon px-4 py-2.5 text-sm font-bold text-white dark:text-slate-950 transition-opacity hover:opacity-90 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Receita copiada!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copiar receita para WhatsApp
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-bold text-foreground hover:border-neon hover:text-neon transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Ajustar respostas
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              <div className="rounded-xl border border-border bg-background/70 p-3">
                <span className="block text-[10px] font-bold uppercase tracking-wider opacity-65">
                  Voz atual
                </span>
                <span className="mt-1 block text-xs md:text-sm font-bold text-foreground leading-snug">
                  {diagnosticResult.voice.label}
                </span>
              </div>
              <div className="rounded-xl border border-border bg-background/70 p-3">
                <span className="block text-[10px] font-bold uppercase tracking-wider opacity-65">
                  Orçamento
                </span>
                <span className="mt-1 block text-xs md:text-sm font-bold text-foreground leading-snug">
                  {diagnosticResult.budget.label}
                </span>
              </div>
              <div className="rounded-xl border border-border bg-background/70 p-3">
                <span className="block text-[10px] font-bold uppercase tracking-wider opacity-65">
                  Clima
                </span>
                <span className="mt-1 block text-xs md:text-sm font-bold text-foreground leading-snug">
                  {diagnosticResult.climate.label}
                </span>
              </div>
              <div className="rounded-xl border border-border bg-background/70 p-3">
                <span className="block text-[10px] font-bold uppercase tracking-wider opacity-65">
                  Contexto
                </span>
                <span className="mt-1 block text-xs md:text-sm font-bold text-foreground leading-snug">
                  {diagnosticResult.context.label}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl border border-border bg-background/60 p-4">
              <AcousticMetricBar
                label="Coordenada alvo - Timbre"
                value={diagnosticResult.voice.targetX}
                leftHint="Quente / Escuro"
                rightHint="Brilhante / Aberto"
              />
              <AcousticMetricBar
                label="Coordenada alvo - Foco / Projeção"
                value={diagnosticResult.voice.targetY}
                leftHint="Complexo / Harmônicos"
                rightHint="Focado / Direto"
              />
            </div>
          </section>

          {/* Top 3 Recommended Strings */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h3 className="font-playfair text-2xl font-bold text-foreground">
                  Top 3 Cordas Recomendadas
                </h3>
                <p className="text-sm opacity-75">
                  Ranqueadas por aderência acústica, orçamento, clima brasileiro e contexto de uso.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {diagnosticResult.scoredStrings.map((entry, idx) => (
                <article
                  key={entry.item.id}
                  className={`flex flex-col rounded-2xl border bg-surface p-5 gap-4 ${
                    idx === 0 ? 'border-neon shadow-sm' : 'border-border'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                          idx === 0
                            ? 'bg-neon text-white dark:text-slate-950'
                            : 'border border-border bg-background text-foreground'
                        }`}
                      >
                        {idx === 0 ? '1ª Escolha' : `${idx + 1}ª Opção`}
                      </span>
                      <span className="rounded-full border border-neon/40 bg-neon/10 px-2.5 py-0.5 text-xs font-bold tabular-nums text-neon">
                        {entry.matchPercent}% de aderência
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-orange">
                        {entry.item.brand}
                      </span>
                      <h4 className="font-playfair text-xl font-bold text-foreground leading-snug">
                        {entry.item.name}
                      </h4>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <span className="text-sm font-bold text-neon tabular-nums">
                        {formatPriceRange(entry.item.priceMin, entry.item.priceMax)}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-bold ${climateBadgeClasses(
                          entry.item.climateStability,
                        )}`}
                      >
                        <Droplets className="h-3 w-3" aria-hidden="true" />
                        Clima: {entry.item.climateStability}
                      </span>
                      <span className="rounded border border-border bg-background px-2 py-0.5 text-[11px] font-semibold">
                        {entry.item.level}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs md:text-sm leading-relaxed opacity-85 border-l-2 border-neon pl-3">
                    {entry.reason}
                  </p>

                  <div className="space-y-3 rounded-xl border border-border bg-background/50 p-3">
                    <AcousticMetricBar
                      label="Timbre"
                      value={entry.item.x}
                      leftHint="Quente"
                      rightHint="Brilhante"
                    />
                    <AcousticMetricBar
                      label="Foco / Projeção"
                      value={entry.item.y}
                      leftHint="Complexo"
                      rightHint="Direto"
                    />
                  </div>

                  <div className="text-[11px] opacity-75 space-y-1">
                    <p>
                      <strong className="text-foreground">Núcleo:</strong>{' '}
                      {entry.item.coreOrMaterial}
                    </p>
                    <p>
                      <strong className="text-foreground">Resposta / Durabilidade:</strong>{' '}
                      {entry.item.responseSpeed} | {entry.item.durability}
                    </p>
                  </div>

                  <div className="mt-auto pt-3 border-t border-border space-y-2">
                    <span className="block text-[10px] font-bold uppercase tracking-wider opacity-65">
                      Onde comprar (4 lojas)
                    </span>
                    <StoreButtonsGrid stores={entry.item.stores} />
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Complementary Kit: Rosin, Bridge, Equipment */}
          <section className="space-y-4">
            <div>
              <h3 className="font-playfair text-2xl font-bold text-foreground">
                Complementos da Receita
              </h3>
              <p className="text-sm opacity-75">
                Breu, cavalete e equipamento selecionados para trabalhar em conjunto com as cordas.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Breu Ideal */}
              <article className="flex flex-col rounded-2xl border border-border bg-surface p-5 gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-neon">
                    Breu Ideal
                  </span>
                  {diagnosticResult.bestRosin && (
                    <span className="rounded-full border border-neon/40 bg-neon/10 px-2 py-0.5 text-[11px] font-bold tabular-nums text-neon">
                      {diagnosticResult.bestRosin.matchPercent}%
                    </span>
                  )}
                </div>

                {diagnosticResult.bestRosin ? (
                  <>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-orange">
                        {diagnosticResult.bestRosin.item.brand}
                      </span>
                      <h4 className="font-playfair text-xl font-bold text-foreground leading-snug">
                        {diagnosticResult.bestRosin.item.name}
                      </h4>
                      <p className="mt-1 text-sm font-bold text-neon tabular-nums">
                        {formatPriceRange(
                          diagnosticResult.bestRosin.item.priceMin,
                          diagnosticResult.bestRosin.item.priceMax,
                        )}
                      </p>
                    </div>
                    {diagnosticResult.bestRosin.compatibilityNote && (
                      <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-2.5 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                        {diagnosticResult.bestRosin.compatibilityNote}
                      </p>
                    )}
                    <p className="text-xs md:text-sm opacity-80 leading-relaxed">
                      {diagnosticResult.bestRosin.item.summary}
                    </p>
                    <p className="text-xs opacity-75 border-l-2 border-neon pl-3">
                      {diagnosticResult.bestRosin.reason}
                    </p>
                    <div className="mt-auto pt-3 border-t border-border space-y-2">
                      <span className="block text-[10px] font-bold uppercase tracking-wider opacity-65">
                        Onde comprar
                      </span>
                      <StoreButtonsGrid stores={diagnosticResult.bestRosin.item.stores} />
                    </div>
                  </>
                ) : (
                  <p className="text-sm opacity-75">
                    Nenhum breu específico encontrado para este instrumento.
                  </p>
                )}
              </article>

              {/* Cavalete Ideal */}
              <article className="flex flex-col rounded-2xl border border-border bg-surface p-5 gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-neon">
                    Cavalete Ideal
                  </span>
                  {diagnosticResult.bestBridge && (
                    <span className="rounded-full border border-neon/40 bg-neon/10 px-2 py-0.5 text-[11px] font-bold tabular-nums text-neon">
                      {diagnosticResult.bestBridge.matchPercent}%
                    </span>
                  )}
                </div>

                {diagnosticResult.bestBridge ? (
                  <>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-orange">
                        {diagnosticResult.bestBridge.item.brand}
                      </span>
                      <h4 className="font-playfair text-xl font-bold text-foreground leading-snug">
                        {diagnosticResult.bestBridge.item.name}
                      </h4>
                      <p className="mt-1 text-sm font-bold text-neon tabular-nums">
                        {formatPriceRange(
                          diagnosticResult.bestBridge.item.priceMin,
                          diagnosticResult.bestBridge.item.priceMax,
                        )}
                      </p>
                    </div>
                    <p className="text-xs md:text-sm opacity-80 leading-relaxed">
                      {diagnosticResult.bestBridge.item.summary}
                    </p>
                    <p className="text-xs opacity-75 border-l-2 border-orange pl-3">
                      {diagnosticResult.bestBridge.reason}
                    </p>
                    <div className="mt-auto pt-3 border-t border-border space-y-2">
                      <span className="block text-[10px] font-bold uppercase tracking-wider opacity-65">
                        Onde comprar
                      </span>
                      <StoreButtonsGrid stores={diagnosticResult.bestBridge.item.stores} />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col gap-3 rounded-xl border border-border bg-background/70 p-4 text-sm opacity-85 leading-relaxed">
                    <div className="flex items-center gap-2 font-bold text-foreground">
                      <Wrench className="h-4 w-4 text-orange shrink-0" aria-hidden="true" />
                      <span>Ajuste específico com luthier</span>
                    </div>
                    <p>{diagnosticResult.bridgeUnavailableNote}</p>
                    <Link
                      href="/luthiers"
                      className="inline-flex w-fit items-center gap-1.5 text-xs font-bold text-neon hover:underline"
                    >
                      Encontrar luthier na minha região
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </article>

              {/* Equipamento Complementar */}
              <article className="flex flex-col rounded-2xl border border-border bg-surface p-5 gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-neon">
                    Equipamento Complementar
                  </span>
                  {diagnosticResult.bestEquipment && (
                    <span className="rounded-full border border-neon/40 bg-neon/10 px-2 py-0.5 text-[11px] font-bold tabular-nums text-neon">
                      {diagnosticResult.bestEquipment.matchPercent}%
                    </span>
                  )}
                </div>

                {diagnosticResult.bestEquipment ? (
                  <>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-orange">
                        {diagnosticResult.bestEquipment.item.brand}
                      </span>
                      <h4 className="font-playfair text-xl font-bold text-foreground leading-snug">
                        {diagnosticResult.bestEquipment.item.name}
                      </h4>
                      <p className="mt-1 text-sm font-bold text-neon tabular-nums">
                        {formatPriceRange(
                          diagnosticResult.bestEquipment.item.priceMin,
                          diagnosticResult.bestEquipment.item.priceMax,
                        )}
                      </p>
                    </div>
                    {diagnosticResult.bestEquipment.compatibilityNote && (
                      <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-2.5 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                        {diagnosticResult.bestEquipment.compatibilityNote}
                      </p>
                    )}
                    <p className="text-xs md:text-sm opacity-80 leading-relaxed">
                      {diagnosticResult.bestEquipment.item.summary}
                    </p>
                    <p className="text-xs opacity-75 border-l-2 border-neon pl-3">
                      Material: {diagnosticResult.bestEquipment.item.coreOrMaterial} | Nível:{' '}
                      {diagnosticResult.bestEquipment.item.level}
                    </p>
                    <div className="mt-auto pt-3 border-t border-border space-y-2">
                      <span className="block text-[10px] font-bold uppercase tracking-wider opacity-65">
                        Onde comprar
                      </span>
                      <StoreButtonsGrid
                        stores={diagnosticResult.bestEquipment.item.stores}
                      />
                    </div>
                  </>
                ) : (
                  <p className="text-sm opacity-75">
                    Nenhum equipamento complementar cadastrado para este instrumento.
                  </p>
                )}
              </article>
            </div>
          </section>

          {/* Bottom Navigation CTAs */}
          <section className="rounded-2xl border border-border bg-surface p-5 md:p-6">
            <h3 className="font-playfair text-xl font-bold text-foreground mb-4">
              Próximos passos recomendados
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Link
                href="/guia-de-cordas"
                className="group flex items-start gap-3 rounded-xl border border-border bg-background/70 p-4 transition-colors hover:border-neon"
              >
                <Compass className="h-5 w-5 text-neon shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block font-bold text-sm text-foreground group-hover:text-neon">
                    Sound Chart completo
                  </span>
                  <span className="block text-xs opacity-75 mt-0.5 leading-snug">
                    Explore e compare todos os modelos no mapa acústico 2D.
                  </span>
                </div>
              </Link>

              <Link
                href="/musica/ferramentas"
                className="group flex items-start gap-3 rounded-xl border border-border bg-background/70 p-4 transition-colors hover:border-neon"
              >
                <Gauge className="h-5 w-5 text-neon shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block font-bold text-sm text-foreground group-hover:text-neon">
                    Afinador e Metrônomo
                  </span>
                  <span className="block text-xs opacity-75 mt-0.5 leading-snug">
                    Afine o instrumento e teste a resposta após a troca de cordas.
                  </span>
                </div>
              </Link>

              <Link
                href="/luthiers"
                className="group flex items-start gap-3 rounded-xl border border-border bg-background/70 p-4 transition-colors hover:border-neon"
              >
                <Music className="h-5 w-5 text-orange shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block font-bold text-sm text-foreground group-hover:text-orange">
                    Ajuste profissional com luthier
                  </span>
                  <span className="block text-xs opacity-75 mt-0.5 leading-snug">
                    Regulagem de alma, cavalete e pestana para liberar o potencial total.
                  </span>
                </div>
              </Link>
            </div>
          </section>

          <p className="text-center text-xs opacity-60">
            Links externos abrem em nova aba. Preços estimados em reais podem variar conforme loja e
            câmbio.
          </p>
        </div>
      )}
    </div>
  );
}
