import 'dotenv/config';
import { config as loadEnv } from 'dotenv';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import postgres from 'postgres';
import { chromium } from 'playwright';
import { PDFDocument } from 'pdf-lib';
import {
  BRIDGE_CHART_ITEMS,
  EQUIPMENT_CHART_ITEMS,
  ROSIN_CHART_ITEMS,
  parseViolinCatalogToChartItems,
  type SoundChartItem,
} from '../src/lib/music-sound-charts-data';
import type { MusicStoreLink, StoreKey } from '../src/lib/music-affiliate-links';

loadEnv({ path: path.join(process.cwd(), '.env.local'), quiet: true });

const SITE_URL = 'https://nkloficial.com.br';
const PUBLIC_PDF_PATH = path.join(
  process.cwd(),
  'public',
  'guias',
  'guia-violino-cordas-breus-cavaletes-nkl.pdf',
);
const ARCHIVE_PDF_PATH = path.join(
  process.cwd(),
  'private-assets',
  'guias',
  'Guia-Violino-Cordas-Breus-Cavaletes-Portal-NKL-v2.pdf',
);

const LEVEL_ORDER: readonly SoundChartItem['level'][] = [
  'Estudante',
  'Intermediário',
  'Profissional',
  'Solista',
];

const LEVEL_COLORS: Record<SoundChartItem['level'], string> = {
  Estudante: '#059669',
  Intermediário: '#0284c7',
  Profissional: '#4f46e5',
  Solista: '#d97706',
};

const STORE_SHORT_LABELS: Record<StoreKey, string> = {
  amazon: 'Amazon Brasil',
  mercado_livre: 'Mercado Livre',
  shopee: 'Shopee Brasil',
  ebay: 'eBay',
  aliexpress: 'AliExpress',
};

const ICONIC_VIOLIN_KEYWORDS = [
  'dominant',
  'evah pirazzi gold',
  'evah pirazzi',
  'obligato',
  'peter infeld',
  'dynamo',
  'tonica',
  'vision solo',
  'vision',
  'rondo',
  'eudoxa',
  'oliv',
  'passione',
  'perpetual',
  'helicore',
  'zyex',
  'kaplan',
  'prelude',
  'pro-arte',
  'ascente',
  'ascénte',
  'il cannone',
  'tzigane',
  'warchal amber',
  'warchal karneol',
  'warchal brilliant',
  'corelli crystal',
  'corelli cantiga',
  'mauro calixto',
  'paganini',
  'rouxinol',
  'alphayue',
  'superflexible',
  'chromcor',
  'piranito',
  'alice',
  'spirit',
  'fiddlerman',
  'jargar',
  'red label',
];

type RawStringsCatalogRow = {
  id: string;
  name: string;
  real_price: string | number | null;
  price_min: string | number | null;
  price_max: string | number | null;
  core_material: string | null;
  sound_color: string | null;
  projection: string | null;
  quality_level: string | null;
  response_speed: string | null;
  durability: string | null;
  climate_sensitivity: string | null;
  community_score: string | number | null;
  affiliate_links: Record<string, string> | string | null;
};

type RecipeProfile = {
  badge: string;
  title: string;
  subtitle: string;
  strings: string;
  rosin: string;
  bridge: string;
  tip: string;
};

const VIOLIN_RECIPES: readonly RecipeProfile[] = [
  {
    badge: 'Perfil 01',
    title: 'Violino Estridente',
    subtitle: 'Para suavizar agudos metálicos, corda Mi áspera e excesso de brilho.',
    strings: 'Pirastro Obligato, Warchal Amber, Thomastik Dominant (com Mi Goldbrokat 0.26) ou Pirastro Violino.',
    rosin: 'Breu escuro/macio (Pirastro Obligato, Hill Dark ou Liebenzeller Gold) para arredondar o ataque.',
    bridge: 'Cavalete em bordo europeu de densidade média-baixa com alma levemente deslocada para o lado da barra harmônica.',
    tip: 'Evite cordas de aço puro ou tensão alta; prefira núcleo sintético de tensão média e ajuste fino de luthier.',
  },
  {
    badge: 'Perfil 02',
    title: 'Violino Abafado',
    subtitle: 'Para abrir projeção, dar foco e devolver clareza em instrumentos fechados.',
    strings: 'Pirastro Evah Pirazzi, Thomastik Vision Solo, Larsen Il Cannone Soloist ou Thomastik Dynamo.',
    rosin: 'Breu claro/seco (Bernardel, Pirastro Goldflex ou Thomastik Vision) para ataque articulado e limpo.',
    bridge: 'Cavalete em bordo francês bem curado (Aubert Luxe ou Despiau 3 árvores) esculpido mais fino nas janelas.',
    tip: 'Combine cordas de resposta rápida com revisão de alma e altura de espelho antes de trocar todo o arco.',
  },
  {
    badge: 'Perfil 03',
    title: 'Orquestra e Câmara',
    subtitle: 'Para mesclar com o naipe mantendo resposta rápida, estabilidade e controle dinâmico.',
    strings: "Thomastik Dominant, Pirastro Tonica, Thomastik Peter Infeld, D'Addario Kaplan Vivo ou Pirastro Evah Pirazzi Gold.",
    rosin: 'Breu equilibrado de baixa poeira (Gustave Bernardel, Melos Light ou Pirastro Tonica).',
    bridge: 'Ajuste neutro com curvatura precisa para facilitar passagens rápidas entre cordas duplas e pianíssimo.',
    tip: 'Em ensaios diários no clima brasileiro, núcleos sintéticos modernos entregam afinação estável por meses.',
  },
  {
    badge: 'Perfil 04',
    title: 'Solista e Palco Grande',
    subtitle: 'Para atravessar orquestra e preencher salas amplas com harmônicos complexos.',
    strings: 'Thomastik Peter Infeld, Pirastro Evah Pirazzi Gold, Thomastik Dynamo, Pirastro Perpetual ou Larsen Il Cannone.',
    rosin: 'Breu de alta definição e aderência firme (Andrea Solo, Liebenzeller Silver ou Pirastro Evah Pirazzi Gold).',
    bridge: 'Cavalete premium de grão reto e corte acústico sob medida para equilibrar potência na Sol e doçura na Mi.',
    tip: 'Planeje a troca do jogo 7 a 10 dias antes de concertos ou audições para garantir assentamento pleno.',
  },
  {
    badge: 'Perfil 05',
    title: 'Igreja, Eventos e Palco',
    subtitle: 'Para resistência a longas jornadas, ar-condicionado e ótima captação amplificada.',
    strings: "D'Addario Helicore, Thomastik Vision, Thomastik Alphayue, D'Addario Zyex ou Mauro Calixto (excelente custo-benefício).",
    rosin: "Breu seco/limpo com pouco resíduo nas cordas e no tampo (Bernardel ou D'Addario Kaplan ArtCraft Light).",
    bridge: 'Cavalete firme com boa transmissão mecânica; em uso amplificado, verifique compatibilidade com captador piezo.',
    tip: 'Mantenha sempre um jogo reserva e uma corda Mi avulsa na capa, especialmente em locais com ar-condicionado forte.',
  },
];

function escapeHtml(value: string | number | null | undefined): string {
  return String(value ?? '')
    .replace(/&/gu, '&amp;')
    .replace(/</gu, '&lt;')
    .replace(/>/gu, '&gt;')
    .replace(/"/gu, '&quot;');
}

function stripEmojiLike(text: string): string {
  return text
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function truncateClean(text: string, maxLen: number): string {
  const clean = stripEmojiLike(text);
  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, maxLen);
  const lastSpace = slice.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.6 ? slice.slice(0, lastSpace) : slice).replace(/[.,;:\s-]+$/u, '')}...`;
}

function formatDatePtBr(date: Date): string {
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function formatPriceRange(min: number, max: number): string {
  if (min <= 0 && max <= 0) return 'Consultar preço';
  const fmt = (val: number) =>
    val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  if (max <= min || max === 0) return `~${fmt(min)}`;
  return `${fmt(min)} a ${fmt(max)}`;
}

function normalizeAffiliateLinks(
  raw: Record<string, string> | string | null | undefined,
): Record<string, string> | null {
  if (!raw) return null;
  if (typeof raw === 'object' && !Array.isArray(raw)) return raw;
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, string>;
      }
    } catch {
      return null;
    }
  }
  return null;
}

function isViolinCompatible(item: SoundChartItem): boolean {
  return item.instrument === 'violino' || item.instrument === 'todos' || item.instruments.includes('violino');
}

function directAffiliateCount(item: SoundChartItem): number {
  return item.stores.filter((store) => store.isDirectAffiliate).length;
}

function iconicScore(name: string): number {
  const lower = name.toLowerCase();
  const idx = ICONIC_VIOLIN_KEYWORDS.findIndex((kw) => lower.includes(kw));
  return idx === -1 ? 999 : idx;
}

function shortChartLabel(name: string): string {
  const clean = stripEmojiLike(name)
    .replace(/^Thomastik-Infeld\s+/i, '')
    .replace(/^Thomastik\s+/i, '')
    .replace(/^Pirastro\s+/i, '')
    .replace(/^D'Addario\s+/i, '')
    .replace(/^Larsen\s+/i, '')
    .replace(/^Corelli\s+/i, '')
    .replace(/\s*\(Violino\)\s*/gi, '')
    .replace(/\s+Violino$/i, '')
    .trim();
  return truncateClean(clean, 24);
}

function selectMapItems(items: readonly SoundChartItem[], maxCount = 28): SoundChartItem[] {
  const sorted = [...items].sort((a, b) => {
    const scoreDiff = iconicScore(a.name) - iconicScore(b.name);
    if (scoreDiff !== 0) return scoreDiff;
    const affDiff = directAffiliateCount(b) - directAffiliateCount(a);
    if (affDiff !== 0) return affDiff;
    return a.name.localeCompare(b.name, 'pt-BR');
  });

  const picked: SoundChartItem[] = [];
  const usedIds = new Set<string>();
  const usedPositions: Array<{ x: number; y: number }> = [];

  // First pass: iconic strings avoiding extreme overlap
  for (const item of sorted) {
    if (picked.length >= maxCount) break;
    const tooClose = usedPositions.some((pos) => Math.hypot(pos.x - item.x, pos.y - item.y) < 5.5);
    if (tooClose) continue;
    picked.push(item);
    usedIds.add(item.id);
    usedPositions.push({ x: item.x, y: item.y });
  }

  // Second pass: fill up to maxCount if space remained
  for (const item of sorted) {
    if (picked.length >= maxCount) break;
    if (usedIds.has(item.id)) continue;
    picked.push(item);
    usedIds.add(item.id);
  }

  return picked;
}

function selectFeaturedStringsByLevel(
  items: readonly SoundChartItem[],
  perLevelCap = 12,
  totalCap = 48,
): {
  featuredByLevel: Map<SoundChartItem['level'], SoundChartItem[]>;
  featuredIds: Set<string>;
  remaining: SoundChartItem[];
} {
  const featuredByLevel = new Map<SoundChartItem['level'], SoundChartItem[]>();
  const featuredIds = new Set<string>();
  let totalSelected = 0;

  for (const level of LEVEL_ORDER) {
    const candidates = items
      .filter((item) => item.level === level)
      .sort((a, b) => {
        const affDiff = directAffiliateCount(b) - directAffiliateCount(a);
        if (affDiff !== 0) return affDiff;
        const iconDiff = iconicScore(a.name) - iconicScore(b.name);
        if (iconDiff !== 0) return iconDiff;
        return a.name.localeCompare(b.name, 'pt-BR');
      });

    const sliceLimit = Math.min(perLevelCap, Math.max(0, totalCap - totalSelected));
    const chosen = candidates.slice(0, sliceLimit);
    featuredByLevel.set(level, chosen);
    for (const item of chosen) {
      featuredIds.add(item.id);
    }
    totalSelected += chosen.length;
  }

  const remaining = items
    .filter((item) => !featuredIds.has(item.id))
    .sort((a, b) => {
      const levelDiff = LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level);
      if (levelDiff !== 0) return levelDiff;
      return a.name.localeCompare(b.name, 'pt-BR');
    });

  return { featuredByLevel, featuredIds, remaining };
}

function renderAcousticMapSvg(mapItems: readonly SoundChartItem[]): string {
  const width = 720;
  const height = 408;
  const padLeft = 54;
  const padRight = 32;
  const padTop = 30;
  const padBottom = 42;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toSvgX = (x: number) => padLeft + (Math.min(100, Math.max(0, x)) / 100) * plotW;
  const toSvgY = (y: number) => padTop + ((100 - Math.min(100, Math.max(0, y))) / 100) * plotH;

  const midX = toSvgX(50);
  const midY = toSvgY(50);

  const gridLines: string[] = [];
  for (const tick of [20, 40, 60, 80]) {
    const gx = toSvgX(tick).toFixed(1);
    const gy = toSvgY(tick).toFixed(1);
    gridLines.push(
      `<line x1="${gx}" y1="${padTop}" x2="${gx}" y2="${padTop + plotH}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3" />`,
      `<line x1="${padLeft}" y1="${gy}" x2="${padLeft + plotW}" y2="${gy}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3" />`,
    );
  }

  // Slight deterministic jitter when two dots are extremely close
  const placed: Array<{ sx: number; sy: number }> = [];
  const dots = mapItems.map((item, idx) => {
    let sx = Math.min(padLeft + plotW - 14, Math.max(padLeft + 14, toSvgX(item.x)));
    let sy = Math.min(padTop + plotH - 30, Math.max(padTop + 32, toSvgY(item.y)));
    for (let attempt = 0; attempt < 6; attempt++) {
      const conflict = placed.some((p) => Math.hypot(p.sx - sx, p.sy - sy) < 18);
      if (!conflict) break;
      const angle = (attempt * Math.PI) / 3 + idx * 0.6;
      sx = Math.min(padLeft + plotW - 14, Math.max(padLeft + 14, sx + Math.cos(angle) * 14));
      sy = Math.min(padTop + plotH - 30, Math.max(padTop + 32, sy + Math.sin(angle) * 14));
    }
    placed.push({ sx, sy });
    const color = LEVEL_COLORS[item.level];
    const num = idx + 1;

    return `
      <g>
        <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="9.5" fill="${color}" stroke="#ffffff" stroke-width="1.8" />
        <text x="${sx.toFixed(1)}" y="${(sy + 3.2).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-family="Inter, Arial, sans-serif" font-size="8.2" font-weight="800">${num}</text>
      </g>`;
  });

  return `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" style="display:block; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px;">
    <!-- Quadrant tinted backgrounds -->
    <rect x="${padLeft}" y="${padTop}" width="${plotW / 2}" height="${plotH / 2}" fill="#fff7ed" opacity="0.55" />
    <rect x="${midX}" y="${padTop}" width="${plotW / 2}" height="${plotH / 2}" fill="#f0f9ff" opacity="0.55" />
    <rect x="${padLeft}" y="${midY}" width="${plotW / 2}" height="${plotH / 2}" fill="#f5f3ff" opacity="0.45" />
    <rect x="${midX}" y="${midY}" width="${plotW / 2}" height="${plotH / 2}" fill="#ecfdf5" opacity="0.45" />

    <!-- Border and grid -->
    <rect x="${padLeft}" y="${padTop}" width="${plotW}" height="${plotH}" fill="none" stroke="#94a3b8" stroke-width="1.2" />
    ${gridLines.join('\n')}
    <line x1="${midX}" y1="${padTop}" x2="${midX}" y2="${padTop + plotH}" stroke="#081121" stroke-width="1.3" stroke-dasharray="5,4" opacity="0.45" />
    <line x1="${padLeft}" y1="${midY}" x2="${padLeft + plotW}" y2="${midY}" stroke="#081121" stroke-width="1.3" stroke-dasharray="5,4" opacity="0.45" />

    <!-- Quadrant labels -->
    <text x="${padLeft + 10}" y="${padTop + 16}" fill="#9a3412" font-family="Inter, Arial, sans-serif" font-size="8.5" font-weight="800" letter-spacing="0.06em">QUENTE E FOCADO</text>
    <text x="${padLeft + plotW - 10}" y="${padTop + 16}" text-anchor="end" fill="#075985" font-family="Inter, Arial, sans-serif" font-size="8.5" font-weight="800" letter-spacing="0.06em">BRILHANTE E FOCADO</text>
    <text x="${padLeft + 10}" y="${padTop + plotH - 9}" fill="#5b21b6" font-family="Inter, Arial, sans-serif" font-size="8.5" font-weight="800" letter-spacing="0.06em">QUENTE E COMPLEXO</text>
    <text x="${padLeft + plotW - 10}" y="${padTop + plotH - 9}" text-anchor="end" fill="#065f46" font-family="Inter, Arial, sans-serif" font-size="8.5" font-weight="800" letter-spacing="0.06em">BRILHANTE E COMPLEXO</text>

    <!-- Axis titles -->
    <text x="${padLeft}" y="${height - 14}" text-anchor="start" fill="#081121" font-family="Inter, Arial, sans-serif" font-size="9.5" font-weight="800">QUENTE / ESCURO</text>
    <text x="${padLeft + plotW / 2}" y="${height - 14}" text-anchor="middle" fill="#64748b" font-family="Inter, Arial, sans-serif" font-size="8.2" font-weight="700">EIXO DE TIMBRE (0 A 100)</text>
    <text x="${padLeft + plotW}" y="${height - 14}" text-anchor="end" fill="#081121" font-family="Inter, Arial, sans-serif" font-size="9.5" font-weight="800">BRILHANTE / ABERTO</text>

    <text x="${padLeft + plotW / 2}" y="17" text-anchor="middle" fill="#081121" font-family="Inter, Arial, sans-serif" font-size="9.5" font-weight="800" letter-spacing="0.06em">FOCADO / DIRETO (TOPO)</text>
    <text x="16" y="${padTop + plotH / 2}" text-anchor="middle" fill="#475569" font-family="Inter, Arial, sans-serif" font-size="8.2" font-weight="700" transform="rotate(-90 16 ${padTop + plotH / 2})">COMPLEXO / HARMÔNICOS  &lt;--&gt;  FOCADO / DIRETO</text>

    <!-- Plotted string dots -->
    ${dots.join('\n')}
  </svg>`;
}

function renderStoreButtons(stores: readonly MusicStoreLink[], compact = false): string {
  const cls = compact ? 'store-btn store-btn-sm' : 'store-btn';
  return `<div class="${compact ? 'store-row store-row-sm' : 'store-row'}">${stores
    .map((store) => {
      const storeClass = `store-${store.store}`;
      const label = escapeHtml(STORE_SHORT_LABELS[store.store] ?? store.label);
      return `<a class="${cls} ${storeClass}" href="${escapeHtml(store.url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    })
    .join('')}</div>`;
}

function renderMetricBar(labelLeft: string, labelRight: string, value: number, color: string): string {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));
  return `
  <div class="metric-bar-wrap">
    <div class="metric-bar-labels">
      <span>${escapeHtml(labelLeft)}</span>
      <strong>${clamped}/100</strong>
      <span>${escapeHtml(labelRight)}</span>
    </div>
    <div class="metric-track">
      <div class="metric-fill" style="width:${clamped}%; background:${color};"></div>
    </div>
  </div>`;
}

function renderItemCard(
  item: SoundChartItem,
  options: {
    bar1Left: string;
    bar1Right: string;
    bar2Left: string;
    bar2Right: string;
    extraChip?: string;
  },
): string {
  const levelColor = LEVEL_COLORS[item.level];
  const priceText = formatPriceRange(item.priceMin, item.priceMax);
  return `
  <article class="item-card">
    <div class="item-head">
      <div class="item-title-block">
        <div class="item-brand">${escapeHtml(stripEmojiLike(item.brand))}</div>
        <h3 class="item-name">${escapeHtml(stripEmojiLike(item.name))}</h3>
      </div>
      <div class="item-price">${escapeHtml(priceText)}</div>
    </div>
    <div class="chips">
      <span class="chip" style="background:${levelColor}18; border-color:${levelColor}; color:${levelColor};">${escapeHtml(item.level)}</span>
      <span class="chip">${escapeHtml(truncateClean(item.coreOrMaterial, 36))}</span>
      <span class="chip chip-climate">Clima: ${escapeHtml(item.climateStability)}</span>
      ${options.extraChip ? `<span class="chip chip-amber">${escapeHtml(options.extraChip)}</span>` : ''}
    </div>
    <div class="bars-grid">
      ${renderMetricBar(options.bar1Left, options.bar1Right, item.x, '#081121')}
      ${renderMetricBar(options.bar2Left, options.bar2Right, item.y, '#d97706')}
    </div>
    <p class="item-summary">${escapeHtml(truncateClean(item.summary, 185))}</p>
    <div class="item-meta">
      <span><strong>Projeção:</strong> ${escapeHtml(item.projection)}</span>
      <span><strong>Resposta:</strong> ${escapeHtml(item.responseSpeed)}</span>
      <span><strong>Durabilidade:</strong> ${escapeHtml(item.durability)}</span>
    </div>
    ${renderStoreButtons(item.stores)}
  </article>`;
}

const BASE_CSS = `
  @page {
    size: A4 portrait;
    margin: 13mm 12mm 14mm 12mm;
  }
  @page :first {
    margin: 0;
  }
  * {
    box-sizing: border-box;
  }
  html, body {
    margin: 0;
    padding: 0;
    font-family: "Inter", "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
    color: #0f172a;
    background: #ffffff;
    font-size: 9.2pt;
    line-height: 1.44;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  a {
    color: inherit;
    text-decoration: none;
  }
  .cover {
    width: 210mm;
    height: 297mm;
    background:
      radial-gradient(circle at 82% 18%, rgba(245, 158, 11, 0.24) 0%, rgba(245, 158, 11, 0) 44%),
      radial-gradient(circle at 16% 84%, rgba(56, 189, 248, 0.14) 0%, rgba(56, 189, 248, 0) 46%),
      linear-gradient(155deg, #081121 0%, #0d1c36 56%, #13294b 100%);
    color: #f8fafc;
    padding: 20mm 18mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
    page-break-after: always;
  }
  .cover-border {
    position: absolute;
    inset: 10mm;
    border: 1px solid rgba(245, 158, 11, 0.36);
    border-radius: 6px;
    pointer-events: none;
  }
  .cover-top {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(245, 158, 11, 0.35);
    padding-bottom: 12px;
  }
  .brand-lockup {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 10.5pt;
    font-weight: 800;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #f59e0b;
  }
  .brand-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border: 1.5px solid #f59e0b;
    border-radius: 6px;
    color: #f8fafc;
    font-size: 10pt;
    font-weight: 900;
    letter-spacing: 0.04em;
    background: rgba(245, 158, 11, 0.12);
  }
  .cover-edition {
    font-size: 8.2pt;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #e2e8f0;
    border: 1px solid rgba(226, 232, 240, 0.3);
    padding: 4px 10px;
    border-radius: 999px;
  }
  .cover-center {
    position: relative;
    z-index: 2;
    margin: auto 0;
  }
  .cover-kicker {
    display: inline-block;
    font-size: 8.4pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #fbbf24;
    background: rgba(245, 158, 11, 0.14);
    border: 1px solid rgba(245, 158, 11, 0.45);
    padding: 5px 12px;
    border-radius: 999px;
    margin-bottom: 18px;
  }
  .cover-title {
    font-family: "Georgia", "Times New Roman", serif;
    font-size: 38pt;
    line-height: 1.07;
    font-weight: 700;
    margin: 0 0 16px 0;
    color: #ffffff;
  }
  .cover-subtitle {
    font-size: 13pt;
    line-height: 1.5;
    color: #cbd5e1;
    max-width: 158mm;
    margin: 0 0 26px 0;
  }
  .cover-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    margin-top: 10px;
  }
  .cover-stat {
    border: 1px solid rgba(245, 158, 11, 0.32);
    background: rgba(8, 17, 33, 0.68);
    border-radius: 8px;
    padding: 11px 12px;
  }
  .cover-stat strong {
    display: block;
    font-size: 18pt;
    font-weight: 800;
    color: #fbbf24;
    line-height: 1.1;
  }
  .cover-stat span {
    display: block;
    margin-top: 4px;
    font-size: 7.8pt;
    color: #cbd5e1;
  }
  .cover-footer {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    border-top: 1px solid rgba(245, 158, 11, 0.35);
    padding-top: 12px;
    font-size: 8.4pt;
    color: #cbd5e1;
  }
  .page-break {
    page-break-before: always;
  }
  .section-kicker {
    font-size: 7.4pt;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #b45309;
    margin: 0 0 3px 0;
  }
  h1.section-title {
    font-family: "Georgia", "Times New Roman", serif;
    font-size: 18pt;
    line-height: 1.16;
    color: #081121;
    margin: 0 0 7px 0;
    padding-bottom: 5px;
    border-bottom: 2px solid #f59e0b;
  }
  h2.level-title {
    font-family: "Georgia", "Times New Roman", serif;
    font-size: 13pt;
    color: #081121;
    margin: 12px 0 7px 0;
    padding: 5px 10px;
    background: #f1f5f9;
    border-left: 4px solid #081121;
    border-radius: 0 4px 4px 0;
    break-after: avoid;
  }
  p.lead {
    font-size: 9.2pt;
    color: #334155;
    margin: 0 0 9px 0;
  }
  .legend-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 8px 0 6px 0;
    font-size: 7.8pt;
    font-weight: 700;
    color: #334155;
  }
  .legend-dot {
    display: inline-block;
    width: 9px;
    height: 9px;
    border-radius: 999px;
    margin-right: 4px;
    vertical-align: middle;
  }
  .map-legend-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 3.5px 14px;
    margin-top: 8px;
    padding: 9px 11px;
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    background: #ffffff;
  }
  .map-legend-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 7.6pt;
    color: #0f172a;
    line-height: 1.25;
  }
  .map-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 15px;
    height: 15px;
    border-radius: 999px;
    color: #ffffff;
    font-size: 6.9pt;
    font-weight: 800;
    flex-shrink: 0;
  }
  .map-legend-meta {
    margin-left: auto;
    font-size: 6.9pt;
    color: #64748b;
    white-space: nowrap;
  }
  .callout {
    background: #fffbeb;
    border: 1px solid #f59e0b;
    border-left: 4px solid #d97706;
    border-radius: 6px;
    padding: 9px 12px;
    margin: 8px 0 10px 0;
    font-size: 8.4pt;
    color: #1e293b;
    break-inside: avoid;
  }
  .callout-dark {
    background: #081121;
    color: #f8fafc;
    border: 1px solid rgba(245, 158, 11, 0.45);
    border-radius: 8px;
    padding: 13px 15px;
    margin: 12px 0;
    break-inside: avoid;
  }
  .recipe-card {
    border: 1px solid #cbd5e1;
    border-left: 4px solid #f59e0b;
    border-radius: 7px;
    padding: 9px 12px;
    margin-bottom: 9px;
    background: #f8fafc;
    break-inside: avoid;
  }
  .recipe-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    margin-bottom: 3px;
  }
  .recipe-badge {
    font-size: 7.2pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #b45309;
  }
  .recipe-card h3 {
    margin: 0;
    font-family: "Georgia", "Times New Roman", serif;
    font-size: 11.5pt;
    color: #081121;
  }
  .recipe-sub {
    margin: 2px 0 6px 0;
    font-size: 8.2pt;
    color: #475569;
  }
  .recipe-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5px 12px;
    font-size: 7.9pt;
    color: #1e293b;
  }
  .cards-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .item-card {
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    padding: 8px 9.5px;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    gap: 4.5px;
    break-inside: avoid;
  }
  .item-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 6px;
  }
  .item-title-block {
    min-width: 0;
  }
  .item-brand {
    font-size: 6.8pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #64748b;
  }
  .item-name {
    margin: 1px 0 0 0;
    font-size: 9.2pt;
    font-weight: 800;
    color: #081121;
    line-height: 1.2;
  }
  .item-price {
    font-size: 7.6pt;
    font-weight: 800;
    color: #081121;
    background: #fef3c7;
    border: 1px solid #f59e0b;
    padding: 2px 6px;
    border-radius: 5px;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 3.5px;
  }
  .chip {
    display: inline-block;
    font-size: 6.6pt;
    font-weight: 700;
    padding: 1.5px 5px;
    border-radius: 999px;
    border: 1px solid #cbd5e1;
    background: #f8fafc;
    color: #1e293b;
  }
  .chip-climate {
    background: #f1f5f9;
    color: #334155;
  }
  .chip-amber {
    background: #fffbeb;
    border-color: #f59e0b;
    color: #92400e;
  }
  .bars-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 7px;
  }
  .metric-bar-wrap {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .metric-bar-labels {
    display: flex;
    justify-content: space-between;
    font-size: 6.1pt;
    color: #475569;
  }
  .metric-bar-labels strong {
    color: #081121;
    font-weight: 800;
  }
  .metric-track {
    width: 100%;
    height: 4px;
    background: #e2e8f0;
    border-radius: 999px;
    overflow: hidden;
  }
  .metric-fill {
    height: 100%;
    border-radius: 999px;
  }
  .item-summary {
    margin: 0;
    font-size: 7.4pt;
    color: #334155;
    line-height: 1.35;
  }
  .item-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 3px 8px;
    font-size: 6.6pt;
    color: #475569;
    padding-top: 3px;
    border-top: 1px solid #e2e8f0;
  }
  .store-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 3.5px;
    margin-top: auto;
    padding-top: 2px;
  }
  .store-row-sm {
    display: flex;
    flex-wrap: wrap;
    gap: 3px;
  }
  .store-btn {
    display: inline-block;
    text-align: center;
    font-size: 6.3pt;
    font-weight: 800;
    padding: 3.5px 3px;
    border-radius: 4px;
    border: 1px solid #cbd5e1;
    white-space: nowrap;
  }
  .store-btn-sm {
    font-size: 6pt;
    padding: 2px 4.5px;
  }
  .store-amazon {
    background: #081121;
    border-color: #081121;
    color: #fbbf24 !important;
  }
  .store-mercado_livre {
    background: #fef9c3;
    border-color: #eab308;
    color: #081121 !important;
  }
  .store-shopee {
    background: #ffedd5;
    border-color: #f97316;
    color: #9a3412 !important;
  }
  .store-ebay {
    background: #f1f5f9;
    border-color: #64748b;
    color: #0f172a !important;
  }
  .store-aliexpress {
    background: #fee2e2;
    border-color: #e62e04;
    color: #b91c1c !important;
  }
  table.data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.2pt;
    margin: 7px 0 10px 0;
  }
  table.data-table th {
    background: #081121;
    color: #f8fafc;
    text-align: left;
    padding: 4.5px 5.5px;
    font-weight: 700;
    font-size: 6.8pt;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  table.data-table td {
    border-bottom: 1px solid #cbd5e1;
    padding: 3.5px 5.5px;
    color: #1e293b;
    vertical-align: middle;
  }
  table.data-table tr:nth-child(even) td {
    background: #f8fafc;
  }
  table.data-table tr {
    break-inside: avoid;
  }
  .hub-links-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    margin-top: 9px;
  }
  .hub-link-card {
    border: 1px solid rgba(245, 158, 11, 0.45);
    background: rgba(255, 255, 255, 0.06);
    border-radius: 6px;
    padding: 8px 10px;
  }
  .hub-link-card strong {
    display: block;
    font-size: 8.6pt;
    color: #fbbf24;
    margin-bottom: 2px;
  }
  .hub-link-card span {
    display: block;
    font-size: 7.3pt;
    color: #e2e8f0;
  }
  .small-muted {
    font-size: 7.1pt;
    color: #64748b;
  }
`;

function renderViolinGuideHtml(params: {
  violinStrings: readonly SoundChartItem[];
  rosinItems: readonly SoundChartItem[];
  bridgeItems: readonly SoundChartItem[];
  equipmentItems: readonly SoundChartItem[];
  updatedDate: string;
}): string {
  const { violinStrings, rosinItems, bridgeItems, equipmentItems, updatedDate } = params;
  const mapItems = selectMapItems(violinStrings, 28);
  const { featuredByLevel, remaining } = selectFeaturedStringsByLevel(violinStrings, 12, 48);

  const featuredCount = Array.from(featuredByLevel.values()).reduce((sum, arr) => sum + arr.length, 0);

  const mapLegendHtml = mapItems
    .map((item, idx) => {
      const color = LEVEL_COLORS[item.level];
      return `
      <div class="map-legend-item">
        <span class="map-num" style="background:${color};">${idx + 1}</span>
        <span>${escapeHtml(shortChartLabel(item.name))}</span>
        <span class="map-legend-meta">${escapeHtml(item.level)}</span>
      </div>`;
    })
    .join('');

  const recipesHtml = VIOLIN_RECIPES.map(
    (recipe) => `
    <article class="recipe-card">
      <div class="recipe-head">
        <h3>${escapeHtml(recipe.title)}</h3>
        <span class="recipe-badge">${escapeHtml(recipe.badge)}</span>
      </div>
      <p class="recipe-sub">${escapeHtml(recipe.subtitle)}</p>
      <div class="recipe-grid">
        <div><strong>Cordas indicadas:</strong> ${escapeHtml(recipe.strings)}</div>
        <div><strong>Breu (resina):</strong> ${escapeHtml(recipe.rosin)}</div>
        <div><strong>Cavalete e luthieria:</strong> ${escapeHtml(recipe.bridge)}</div>
        <div><strong>Dica prática:</strong> ${escapeHtml(recipe.tip)}</div>
      </div>
    </article>`,
  ).join('');

  const chaptersByLevelHtml = LEVEL_ORDER.map((level) => {
    const levelItems = featuredByLevel.get(level) ?? [];
    if (levelItems.length === 0) return '';
    return `
      <h2 class="level-title">Nível ${escapeHtml(level)} (${levelItems.length} modelos em destaque)</h2>
      <div class="cards-grid-2">
        ${levelItems
          .map((item) =>
            renderItemCard(item, {
              bar1Left: 'Quente',
              bar1Right: 'Brilhante',
              bar2Left: 'Complexo',
              bar2Right: 'Focado',
            }),
          )
          .join('')}
      </div>`;
  }).join('');

  const remainingTableHtml =
    remaining.length > 0
      ? `
      <div class="page-break"></div>
      <p class="section-kicker">Capítulo 2 — Cobertura Completa</p>
      <h1 class="section-title">Demais Cordas de Violino Catalogadas (${remaining.length})</h1>
      <p class="lead">
        Tabela resumida com todos os demais encordoamentos do catálogo NKL para consulta rápida de faixa de preço,
        material do núcleo e acesso direto às 4 lojas.
      </p>
      <table class="data-table">
        <thead>
          <tr>
            <th>Corda</th>
            <th>Nível</th>
            <th>Núcleo</th>
            <th>Preço Estimado</th>
            <th>4 Lojas</th>
          </tr>
        </thead>
        <tbody>
          ${remaining
            .map(
              (item) => `
            <tr>
              <td><strong>${escapeHtml(stripEmojiLike(item.name))}</strong><br /><span class="small-muted">${escapeHtml(item.brand)}</span></td>
              <td>${escapeHtml(item.level)}</td>
              <td>${escapeHtml(truncateClean(item.coreOrMaterial, 28))}</td>
              <td style="white-space:nowrap;">${escapeHtml(formatPriceRange(item.priceMin, item.priceMax))}</td>
              <td>${renderStoreButtons(item.stores, true)}</td>
            </tr>`,
            )
            .join('')}
        </tbody>
      </table>`
      : '';

  const rosinCardsHtml = rosinItems
    .map((item) =>
      renderItemCard(item, {
        bar1Left: 'Aderência Suave',
        bar1Right: 'Aderência Forte',
        bar2Left: 'Limpo / Seco',
        bar2Right: 'Encorpado / Quente',
      }),
    )
    .join('');

  const bridgeCardsHtml = bridgeItems
    .map((item) =>
      renderItemCard(item, {
        bar1Left: 'Macio / Quente',
        bar1Right: 'Denso / Brilhante',
        bar2Left: 'Estudo',
        bar2Right: 'Solista',
        extraChip: 'Ajuste de Luthier',
      }),
    )
    .join('');

  const equipmentCardsHtml = equipmentItems
    .map((item) =>
      renderItemCard(item, {
        bar1Left: 'Quente / Suave',
        bar1Right: 'Brilhante / Claro',
        bar2Left: 'Estudo',
        bar2Right: 'Palco / Solista',
      }),
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>Guia Completo do Violino v2 — Portal NKL</title>
  <style>${BASE_CSS}</style>
</head>
<body>
  <!-- CAPA -->
  <section class="cover">
    <div class="cover-border"></div>
    <div class="cover-top">
      <div class="brand-lockup">
        <span class="brand-badge">NKL</span>
        <span>Portal NKL Cordas</span>
      </div>
      <div class="cover-edition">Edição v2 • ${escapeHtml(updatedDate)}</div>
    </div>

    <div class="cover-center">
      <div class="cover-kicker">Guia Técnico e Mapa Acústico</div>
      <h1 class="cover-title">Guia Completo<br />do Violino v2</h1>
      <p class="cover-subtitle">
        Cordas, Breus, Cavaletes e Equipamentos — Mapa Acústico + Links das 4 Lojas
        (Amazon Brasil, Mercado Livre, Shopee Brasil e eBay).
      </p>

      <div class="cover-stats">
        <div class="cover-stat">
          <strong>${violinStrings.length}</strong>
          <span>Cordas de violino catalogadas</span>
        </div>
        <div class="cover-stat">
          <strong>${rosinItems.length}</strong>
          <span>Breus (resinas) comparados</span>
        </div>
        <div class="cover-stat">
          <strong>${bridgeItems.length}</strong>
          <span>Cavaletes profissionais</span>
        </div>
        <div class="cover-stat">
          <strong>${equipmentItems.length}</strong>
          <span>Equipamentos essenciais</span>
        </div>
      </div>
    </div>

    <div class="cover-footer">
      <div>
        <strong style="color:#fbbf24;">nkloficial.com.br/guia-de-cordas</strong><br />
        Curadoria independente para violinistas, professores e luthiers no Brasil.
      </div>
      <div style="text-align:right;">
        Links clicáveis nas 4 lojas<br />
        Versão digital gratuita
      </div>
    </div>
  </section>

  <!-- PÁGINA 2: MAPA ACÚSTICO SVG -->
  <section>
    <p class="section-kicker">Página 2 • Sound Chart Editorial</p>
    <h1 class="section-title">Mapa Acústico das Principais Cordas de Violino</h1>
    <p class="lead">
      Posicionamento de ${mapItems.length} encordoamentos icônicos nos eixos de <strong>Timbre</strong>
      (Quente/Escuro a Brilhante/Aberto) e <strong>Foco</strong> (Complexo/Harmônicos a Focado/Direto).
      Use este mapa para equilibrar a voz natural do seu instrumento.
    </p>

    <div class="legend-bar">
      <span><i class="legend-dot" style="background:${LEVEL_COLORS.Estudante};"></i>Estudante</span>
      <span><i class="legend-dot" style="background:${LEVEL_COLORS.Intermediário};"></i>Intermediário</span>
      <span><i class="legend-dot" style="background:${LEVEL_COLORS.Profissional};"></i>Profissional</span>
      <span><i class="legend-dot" style="background:${LEVEL_COLORS.Solista};"></i>Solista</span>
      <span style="margin-left:auto; color:#64748b; font-weight:600;">Versão interativa: nkloficial.com.br/guia-de-cordas</span>
    </div>

    ${renderAcousticMapSvg(mapItems)}

    <div class="map-legend-grid">
      ${mapLegendHtml}
    </div>

    <div class="callout" style="margin-top:9px;">
      <strong>Como ler o mapa:</strong> Se o seu violino soa muito estridente ou metálico, procure opções à esquerda
      (região Quente/Escura). Se o instrumento parece abafado ou sem projeção, teste opções à direita ou mais ao topo
      (Brilhante/Focado). Para explorar todas as ${violinStrings.length} cordas de violino além de viola, violoncelo,
      contrabaixo e violino elétrico, acesse <a href="${SITE_URL}/guia-de-cordas" style="text-decoration:underline; font-weight:700;">nkloficial.com.br/guia-de-cordas</a>.
    </div>
  </section>

  <!-- CAPÍTULO 1: 5 RECEITAS PRONTAS -->
  <section class="page-break">
    <p class="section-kicker">Capítulo 1</p>
    <h1 class="section-title">5 Receitas Prontas por Perfil de Violino e Uso</h1>
    <p class="lead">
      Combinações práticas de cordas, breu e ajuste de cavalete para resolver os cinco cenários mais comuns
      de estudantes, músicos de igreja, orquestra e solistas.
    </p>

    ${recipesHtml}

    <div class="callout-dark" style="margin-top:10px;">
      <strong style="color:#fbbf24; font-size:9.5pt;">Prefere recomendação guiada para o seu caso?</strong>
      <p style="margin:4px 0 6px 0; font-size:8.2pt; color:#cbd5e1;">
        Responda 5 perguntas rápidas no Diagnóstico Acústico do Portal NKL e receba uma sugestão filtrada por orçamento,
        estilo musical e clima da sua cidade.
      </p>
      <a href="${SITE_URL}/musica/diagnostico" style="display:inline-block; background:#f59e0b; color:#081121; font-size:8pt; font-weight:800; padding:5px 12px; border-radius:5px;">
        Abrir Diagnóstico Acústico em 5 Passos
      </a>
    </div>
  </section>

  <!-- CAPÍTULO 2: MELHORES CORDAS POR NÍVEL -->
  <section class="page-break">
    <p class="section-kicker">Capítulo 2</p>
    <h1 class="section-title">Melhores Cordas de Violino por Nível (${featuredCount} em Destaque)</h1>
    <p class="lead">
      Seleção editorial organizada de Estudante a Solista com faixas de preço em reais, barras acústicas
      (timbre e foco), estabilidade ao clima brasileiro e links clicáveis nas 4 lojas.
    </p>
    ${chaptersByLevelHtml}
    ${remainingTableHtml}
  </section>

  <!-- CAPÍTULO 3: BREUS -->
  <section class="page-break">
    <p class="section-kicker">Capítulo 3</p>
    <h1 class="section-title">Guia de Breus (Resinas) para Violino (${rosinItems.length} Opções)</h1>
    <p class="lead">
      O breu define o quanto a crina agarra a corda no ataque inicial. Breus mais claros e secos reduzem poeira em dias
      quentes; breus mais escuros e encorpados aquecem instrumentos estridentes.
    </p>
    <div class="cards-grid-2">
      ${rosinCardsHtml}
    </div>
  </section>

  <!-- CAPÍTULO 4: CAVALETES -->
  <section class="page-break">
    <p class="section-kicker">Capítulo 4</p>
    <h1 class="section-title">Guia de Cavaletes para Violino (${bridgeItems.length} Opções)</h1>
    <div class="callout">
      <strong>Aviso de luthieria:</strong> Todo cavalete novo vendido em loja chega em estado bruto (sem pés moldados e
      com curvatura genérica). Jamais instale sem o ajuste profissional de um luthier, que esculpe o contato com o tampo,
      a espessura do coração/janelas e o alinhamento com a barra harmônica e a alma.
    </div>
    <div class="cards-grid-2">
      ${bridgeCardsHtml}
    </div>
  </section>

  <!-- CAPÍTULO 5: EQUIPAMENTOS E FERRAMENTAS -->
  <section class="page-break">
    <p class="section-kicker">Capítulo 5</p>
    <h1 class="section-title">Equipamentos Essenciais e Ferramentas Gratuitas NKL</h1>
    <p class="lead">
      Espaleiras, estojos, arcos, captadores e surdinas selecionados para estudo confortável, segurança do instrumento
      e qualidade de palco, todos com links diretos para comparação de preço.
    </p>
    <div class="cards-grid-2">
      ${equipmentCardsHtml}
    </div>

    <div class="callout-dark" style="margin-top:14px;">
      <p class="section-kicker" style="color:#fbbf24; margin-bottom:2px;">Ecossistema Musical Gratuito</p>
      <h2 style="margin:0 0 6px 0; font-family:'Georgia', serif; font-size:14pt; color:#ffffff;">
        Continue sua evolução direto no Portal NKL
      </h2>
      <div class="hub-links-grid">
        <a class="hub-link-card" href="${SITE_URL}/guia-de-cordas">
          <strong>Sound Charts Interativos</strong>
          <span>Filtros ao vivo para violino, viola, cello, contrabaixo, violino elétrico, breus e cavaletes.</span>
        </a>
        <a class="hub-link-card" href="${SITE_URL}/musica/diagnostico">
          <strong>Diagnóstico Acústico em 5 Passos</strong>
          <span>Recomendação prática conforme o som atual do seu violino e o orçamento desejado.</span>
        </a>
        <a class="hub-link-card" href="${SITE_URL}/musica/ferramentas">
          <strong>Estúdio do Músico (Afinador e Metrônomo)</strong>
          <span>Afinador cromático, metrônomo e nota pedal (drone) gratuitos direto no navegador.</span>
        </a>
        <a class="hub-link-card" href="${SITE_URL}/luthiers">
          <strong>Diretório de Luthiers Verificados</strong>
          <span>Encontre profissionais para ajuste de cavalete, alma, cravelhas e revisão completa.</span>
        </a>
      </div>
      <p style="margin:10px 0 0 0; font-size:7pt; color:#94a3b8; line-height:1.4;">
        Transparência: alguns botões deste guia usam links de afiliados oficiais da Amazon Brasil, Mercado Livre,
        Shopee Brasil e eBay. Você não paga nada a mais por isso e ajuda a manter as ferramentas gratuitas do Portal NKL no ar.
        Os preços exibidos são estimativas de referência sujeitas a variação por loja, câmbio e estoque.
      </p>
    </div>
  </section>
</body>
</html>`;
}

async function renderPdfFromHtml(html: string): Promise<Buffer> {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1240, height: 1754 } });
    await page.setContent(html, { waitUntil: 'load' });
    const pdfBytes = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
    });
    return Buffer.from(pdfBytes);
  } finally {
    await browser.close();
  }
}

function countDirectLinksByStore(items: readonly SoundChartItem[]): Record<StoreKey, number> {
  const counts: Record<StoreKey, number> = {
    amazon: 0,
    mercado_livre: 0,
    shopee: 0,
    ebay: 0,
    aliexpress: 0,
  };
  for (const item of items) {
    for (const store of item.stores) {
      if (store.isDirectAffiliate) {
        counts[store.store] += 1;
      }
    }
  }
  return counts;
}

async function main(): Promise<void> {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    throw new Error('DATABASE_URL ausente no ambiente ou .env.local.');
  }

  const sql = postgres(databaseUrl, { prepare: false, fetch_types: false, connect_timeout: 20 });
  let rawRows: RawStringsCatalogRow[] = [];

  try {
    rawRows = await sql<RawStringsCatalogRow[]>`
      SELECT
        id,
        name,
        real_price,
        price_min,
        price_max,
        core_material,
        sound_color,
        projection,
        quality_level,
        response_speed,
        durability,
        climate_sensitivity,
        community_score,
        affiliate_links
      FROM public.strings_catalog
      ORDER BY name ASC
    `;
  } finally {
    await sql.end({ timeout: 5 });
  }

  if (rawRows.length === 0) {
    throw new Error('Nenhuma corda encontrada em public.strings_catalog.');
  }

  const violinStrings = parseViolinCatalogToChartItems(
    rawRows.map((row) => ({
      id: row.id,
      name: row.name,
      realPrice: row.real_price,
      priceMin: row.price_min,
      priceMax: row.price_max,
      coreMaterial: row.core_material,
      soundColor: row.sound_color,
      projection: row.projection,
      qualityLevel: row.quality_level,
      responseSpeed: row.response_speed,
      durability: row.durability,
      climateSensitivity: row.climate_sensitivity,
      affiliateLinks: normalizeAffiliateLinks(row.affiliate_links),
    })),
  );

  const rosinItems = ROSIN_CHART_ITEMS.filter(isViolinCompatible);
  const bridgeItems = BRIDGE_CHART_ITEMS.filter(isViolinCompatible);
  const equipmentItems = EQUIPMENT_CHART_ITEMS.filter(isViolinCompatible);

  const updatedDate = formatDatePtBr(new Date());
  const html = renderViolinGuideHtml({
    violinStrings,
    rosinItems,
    bridgeItems,
    equipmentItems,
    updatedDate,
  });

  console.log(
    `Gerando Guia Completo do Violino v2: ${violinStrings.length} cordas, ${rosinItems.length} breus, ${bridgeItems.length} cavaletes, ${equipmentItems.length} equipamentos...`,
  );

  const buffer = await renderPdfFromHtml(html);
  const pdfDoc = await PDFDocument.load(buffer);
  const pageCount = pdfDoc.getPageCount();

  await mkdir(path.dirname(PUBLIC_PDF_PATH), { recursive: true });
  await mkdir(path.dirname(ARCHIVE_PDF_PATH), { recursive: true });
  await writeFile(PUBLIC_PDF_PATH, buffer);
  await writeFile(ARCHIVE_PDF_PATH, buffer);

  const allItems = [...violinStrings, ...rosinItems, ...bridgeItems, ...equipmentItems];
  const directCounts = countDirectLinksByStore(allItems);

  console.log(
    `[OK] Guia do Violino PDF v2: ${pageCount} páginas | ${(buffer.byteLength / 1024).toFixed(1)} KB | pdf-lib PASS`,
  );
  console.log(
    `[LINKS DIRETOS] amazon=${directCounts.amazon}/${allItems.length} | mercado_livre=${directCounts.mercado_livre}/${allItems.length} | shopee=${directCounts.shopee}/${allItems.length} | ebay=${directCounts.ebay}/${allItems.length}`,
  );
  console.log(`     -> ${PUBLIC_PDF_PATH}`);
  console.log(`     -> ${ARCHIVE_PDF_PATH}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
