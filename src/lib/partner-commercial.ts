export const COMMERCIAL_STATUSES = [
  'sponsored_paid',
  'affiliate_active',
  'affiliate_pilot',
  'organic_unpaid',
] as const;

export type CommercialStatus = (typeof COMMERCIAL_STATUSES)[number];

export type CommercialStatusMeta = {
  label: string;
  shortLabel: string;
  isCommercial: boolean;
  priority: number;
  badgeClass: string;
  cardBorderClass: string;
};

export const COMMERCIAL_STATUS_META: Record<CommercialStatus, CommercialStatusMeta> = {
  sponsored_paid: {
    label: 'Patrocinada · Destaque pago',
    shortLabel: 'Patrocinada',
    isCommercial: true,
    priority: 0,
    badgeClass: 'border-emerald-500/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
    cardBorderClass: 'border-emerald-500/50 bg-emerald-500/5',
  },
  affiliate_active: {
    label: 'Afiliado Ativo · Comissionado',
    shortLabel: 'Afiliado Ativo',
    isCommercial: true,
    priority: 1,
    badgeClass: 'border-neon/50 bg-neon/15 text-foreground dark:text-neon',
    cardBorderClass: 'border-neon/35 bg-surface',
  },
  affiliate_pilot: {
    label: 'Piloto 30 dias · NKL Aprova',
    shortLabel: 'NKL Aprova',
    isCommercial: true,
    priority: 2,
    badgeClass: 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    cardBorderClass: 'border-emerald-500/50 bg-emerald-500/5',
  },
  organic_unpaid: {
    label: 'Orgânica · Sem parceria paga',
    shortLabel: 'Sem acordo / Orgânica',
    isCommercial: false,
    priority: 3,
    badgeClass: 'border-border bg-background/70 text-foreground/65',
    cardBorderClass: 'border-amber-500/45 bg-amber-500/5',
  },
};

export const PARTNER_PLACEMENTS = [
  { key: 'renda_extra_pesquisas', label: 'Hub Pesquisas Remuneradas (/programas/pesquisas-remuneradas)' },
  { key: 'trilha_iniciantes', label: 'Trilha de Iniciantes (/programas/iniciantes)' },
  { key: 'renda_extra_catalogo', label: 'Catálogo Geral (/programas)' },
  { key: 'renda_extra_ficha', label: 'Ficha da Plataforma (/programas/[slug])' },
  { key: 'whatsapp_pdf', label: 'Guia PDF Compartilhável / WhatsApp' },
  { key: 'paid_pdf', label: 'Guia PDF Pago (Clube NKL / Venda)' },
  { key: 'threads', label: 'Threads / Redes Sociais' },
] as const;

export type PartnerPlacementKey = (typeof PARTNER_PLACEMENTS)[number]['key'];

export const DEFAULT_PLACEMENT_SUBIDS: Record<PartnerPlacementKey, string> = {
  renda_extra_pesquisas: 'nkl_pesquisas',
  trilha_iniciantes: 'nkl_iniciantes',
  renda_extra_catalogo: 'nkl_catalogo',
  renda_extra_ficha: 'nkl_ficha',
  whatsapp_pdf: 'nkl_pdf_whatsapp',
  paid_pdf: 'nkl_pdf_pago',
  threads: 'nkl_threads',
};

export function buildProgramGoUrl(slug: string, placement: PartnerPlacementKey | string): string {
  return `https://nkloficial.com.br/api/programs/go/${encodeURIComponent(slug)}?placement=${encodeURIComponent(placement)}`;
}

export function normalizeCommercialStatus(value: string | null | undefined): CommercialStatus {
  if (
    value === 'sponsored_paid'
    || value === 'affiliate_active'
    || value === 'affiliate_pilot'
    || value === 'organic_unpaid'
  ) {
    return value;
  }
  return 'organic_unpaid';
}

export function sanitizeSubidToken(value: string | null | undefined): string | null {
  if (!value) return null;
  const cleaned = value.trim().replace(/[^a-zA-Z0-9_-]/g, '');
  return cleaned.length > 0 ? cleaned.slice(0, 80) : null;
}

export function parsePlacementSubids(raw: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  if (!raw) return result;

  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return result;
    if (trimmed.startsWith('{')) {
      try {
        return parsePlacementSubids(JSON.parse(trimmed));
      } catch {
        return result;
      }
    }
    for (const line of trimmed.split(/\r?\n/u)) {
      const separatorIdx = line.indexOf('=');
      if (separatorIdx <= 0) continue;
      const key = sanitizeSubidToken(line.slice(0, separatorIdx));
      const val = sanitizeSubidToken(line.slice(separatorIdx + 1));
      if (key && val) {
        result[key] = val;
      }
    }
    return result;
  }

  if (typeof raw === 'object' && !Array.isArray(raw)) {
    for (const [rawKey, rawVal] of Object.entries(raw as Record<string, unknown>)) {
      if (typeof rawVal !== 'string') continue;
      const key = sanitizeSubidToken(rawKey);
      const val = sanitizeSubidToken(rawVal);
      if (key && val) {
        result[key] = val;
      }
    }
  }

  return result;
}

export function formatPlacementSubidsText(map: Record<string, string> | null | undefined): string {
  if (!map) return '';
  return Object.entries(map)
    .map(([key, val]) => `${key}=${val}`)
    .join('\n');
}

export function buildPartnerOutboundUrl(input: {
  baseUrl: string;
  subidParamName?: string | null;
  placementSubids?: Record<string, string> | null;
  placement: string;
  fallbackSubid?: string | null;
}): { url: string; subid: string | null } {
  const base = input.baseUrl.trim();
  const subidParam = sanitizeSubidToken(input.subidParamName) ?? 'subid';
  const configuredMap = input.placementSubids ?? {};
  const resolvedSubid =
    sanitizeSubidToken(configuredMap[input.placement])
    ?? sanitizeSubidToken(input.fallbackSubid);

  if (/\{subid\}|%7Bsubid%7D/iu.test(base)) {
    const effectiveSubid =
      resolvedSubid
      ?? sanitizeSubidToken(configuredMap.renda_extra_catalogo)
      ?? 'nkl_catalogo';
    const replaced = base.replace(/\{subid\}|%7Bsubid%7D/giu, encodeURIComponent(effectiveSubid));
    return { url: replaced, subid: effectiveSubid };
  }

  if (!resolvedSubid) {
    return { url: base, subid: null };
  }

  try {
    const parsed = new URL(base);
    parsed.searchParams.set(subidParam, resolvedSubid);
    return { url: parsed.toString(), subid: resolvedSubid };
  } catch {
    return { url: base, subid: resolvedSubid };
  }
}

export function getCommercialPriority(status: CommercialStatus): number {
  return COMMERCIAL_STATUS_META[status].priority;
}

export function formatCommissionLabel(input: {
  commissionValue: string | number | null | undefined;
  commissionCurrency: string | null | undefined;
  commissionModel: string | null | undefined;
}): string | null {
  const rawValue = input.commissionValue;
  const numericValue =
    typeof rawValue === 'number'
      ? rawValue
      : typeof rawValue === 'string' && rawValue.trim().length > 0
        ? Number(rawValue)
        : Number.NaN;
  const currency = input.commissionCurrency?.trim().toUpperCase() || '';
  const model = input.commissionModel?.trim() || '';

  const parts: string[] = [];
  if (Number.isFinite(numericValue) && numericValue > 0) {
    const symbol = currency === 'EUR' ? '€' : currency === 'USD' ? 'US$' : currency === 'BRL' ? 'R$' : currency;
    parts.push(`${symbol ? `${symbol} ` : ''}${numericValue.toFixed(2).replace('.', ',')}`);
  }
  if (model) {
    parts.push(model);
  }
  return parts.length > 0 ? parts.join(' · ') : null;
}
