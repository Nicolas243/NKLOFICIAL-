'use server';

import { asc, desc, eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { db } from '@/db';
import {
  businessDirectory,
  musicChartPositionVotes,
  musicItemSuggestions,
  stringsCatalog,
  userProfiles,
} from '@/db/schema';
import { normalizeStringCoreCategory } from '@/lib/music-sound-charts-data';
import { createClient } from '@/lib/supabase/server';
import { sql } from 'drizzle-orm';

export type MusicAdminActionResult =
  | { ok: true; message: string; savedAt: string }
  | { ok: false; error: string };

export type AdminStringItem = {
  id: string;
  name: string;
  projection: string;
  soundColor: string;
  coreMaterial: string;
  priceMin: string | null;
  priceMax: string | null;
  realPrice: string | null;
  responseSpeed: string | null;
  environment: string | null;
  qualityLevel: string;
  communityScore: string | null;
  durability: string | null;
  climateSensitivity: string | null;
  coating: string | null;
  fixation: string | null;
  arcTolerance: string | null;
  affiliateLinks: Record<string, string>;
  updatedAt: string;
};

export type AdminBusinessDirectoryItem = {
  id: string;
  userId: string;
  businessName: string;
  city: string;
  state: string;
  planType: string;
  whatsapp: string | null;
  imageUrl: string | null;
  instrumentTypes: string | null;
  repairTypes: string | null;
  isSuspended: boolean;
  suspendedAt: string | null;
  suspensionReason: string | null;
  resolvedReportsCount: number;
  createdAt: string;
};

export type AdminMusicItemSuggestion = {
  id: string;
  tab: string;
  instrument: string;
  itemName: string;
  brand: string | null;
  estimatedPrice: string | null;
  referenceUrl: string | null;
  notes: string | null;
  createdAt: string;
};

export type AdminMusicChartSummary = {
  tab: string;
  instrument: string;
  itemId: string;
  avgX: number;
  avgY: number;
  voteCount: number;
};

export type MusicAdminData = {
  strings: AdminStringItem[];
  directories: AdminBusinessDirectoryItem[];
  suggestions: AdminMusicItemSuggestion[];
  communityChartSummary: AdminMusicChartSummary[];
  pendingMigration: boolean;
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const AFFILIATE_KEYS = ['amazon', 'mercado_livre', 'shopee', 'ebay'] as const;

async function requireAdmin(): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.id) {
    throw new Error('Sessão inválida. Faça login novamente.');
  }

  const [profile] = await db
    .select({ role: userProfiles.role })
    .from(userProfiles)
    .where(eq(userProfiles.id, user.id))
    .limit(1);

  if (profile?.role !== 'admin') {
    throw new Error('Acesso restrito a administradores.');
  }
}

function nowLabel(): string {
  return new Date().toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function getTrimmed(formData: FormData, key: string): string {
  const raw = formData.get(key);
  return typeof raw === 'string' ? raw.trim() : '';
}

function getNullableText(formData: FormData, key: string): string | null {
  const value = getTrimmed(formData, key);
  return value.length > 0 ? value : null;
}

function parseOptionalNumeric(raw: string, label: string): { ok: true; value: string | null } | { ok: false; error: string } {
  if (!raw) return { ok: true, value: null };
  const normalized = raw.replace(/\s+/g, '').replace(',', '.');
  const parsed = Number.parseFloat(normalized);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return { ok: false, error: `${label} deve ser um número válido maior ou igual a zero.` };
  }
  return { ok: true, value: parsed.toFixed(2) };
}

function buildAffiliateLinks(
  formData: FormData,
): { ok: true; value: Record<string, string> } | { ok: false; error: string } {
  const links: Record<string, string> = {};

  for (const key of AFFILIATE_KEYS) {
    const raw = getTrimmed(formData, `affiliate_${key}`);
    if (!raw) continue;
    try {
      const parsed = new URL(raw);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return { ok: false, error: `Link de afiliado (${key}) deve iniciar com http:// ou https://.` };
      }
      links[key] = parsed.toString();
    } catch {
      return { ok: false, error: `Link de afiliado (${key}) possui URL inválida.` };
    }
  }

  return { ok: true, value: links };
}

function extractPgCode(error: unknown): string | null {
  if (!error || typeof error !== 'object') return null;
  const direct = (error as { code?: unknown }).code;
  if (typeof direct === 'string') return direct;
  const cause = (error as { cause?: unknown }).cause;
  if (cause && typeof cause === 'object') {
    const nested = (cause as { code?: unknown }).code;
    if (typeof nested === 'string') return nested;
  }
  return null;
}

async function queryWithMissingTableFallback<T>(
  query: Promise<T>,
): Promise<{ value: T | null; missingTable: boolean }> {
  try {
    return { value: await query, missingTable: false };
  } catch (error) {
    if (extractPgCode(error) === '42P01') {
      return { value: null, missingTable: true };
    }
    throw error;
  }
}

function toSafeAffiliateMap(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (typeof v === 'string' && v.trim()) {
      result[k] = v.trim();
    }
  }
  return result;
}

export async function getMusicAdminData(): Promise<MusicAdminData> {
  await requireAdmin();

  const [stringRows, directoryRows, suggestionsResult, chartSummaryResult] = await Promise.all([
    db.select().from(stringsCatalog).orderBy(asc(stringsCatalog.name)),
    db.select().from(businessDirectory).orderBy(desc(businessDirectory.createdAt)),
    queryWithMissingTableFallback(
      db
        .select({
          id: musicItemSuggestions.id,
          tab: musicItemSuggestions.tab,
          instrument: musicItemSuggestions.instrument,
          itemName: musicItemSuggestions.itemName,
          brand: musicItemSuggestions.brand,
          estimatedPrice: musicItemSuggestions.estimatedPrice,
          referenceUrl: musicItemSuggestions.referenceUrl,
          notes: musicItemSuggestions.notes,
          createdAt: musicItemSuggestions.createdAt,
        })
        .from(musicItemSuggestions)
        .where(eq(musicItemSuggestions.status, 'pending'))
        .orderBy(asc(musicItemSuggestions.createdAt))
        .limit(100),
    ),
    queryWithMissingTableFallback(
      db
        .select({
          tab: musicChartPositionVotes.tab,
          instrument: musicChartPositionVotes.instrument,
          itemId: musicChartPositionVotes.itemId,
          avgX: sql<string>`avg(${musicChartPositionVotes.x})`,
          avgY: sql<string>`avg(${musicChartPositionVotes.y})`,
          voteCount: sql<number>`count(*)::int`,
        })
        .from(musicChartPositionVotes)
        .groupBy(
          musicChartPositionVotes.tab,
          musicChartPositionVotes.instrument,
          musicChartPositionVotes.itemId,
        )
        .orderBy(desc(sql`count(*)`))
        .limit(20),
    ),
  ]);
  const suggestionRows = suggestionsResult.value ?? [];
  const chartSummaryRows = chartSummaryResult.value ?? [];

  return {
    strings: stringRows.map((row) => ({
      id: row.id,
      name: row.name,
      projection: row.projection,
      soundColor: row.soundColor,
      coreMaterial: row.coreMaterial,
      priceMin: row.priceMin,
      priceMax: row.priceMax,
      realPrice: row.realPrice,
      responseSpeed: row.responseSpeed,
      environment: row.environment,
      qualityLevel: row.qualityLevel,
      communityScore: row.communityScore,
      durability: row.durability,
      climateSensitivity: row.climateSensitivity,
      coating: row.coating,
      fixation: row.fixation,
      arcTolerance: row.arcTolerance,
      affiliateLinks: toSafeAffiliateMap(row.affiliateLinks),
      updatedAt: row.updatedAt.toISOString(),
    })),
    directories: directoryRows.map((row) => ({
      id: row.id,
      userId: row.userId,
      businessName: row.businessName,
      city: row.city,
      state: row.state,
      planType: row.planType,
      whatsapp: row.whatsapp,
      imageUrl: row.imageUrl,
      instrumentTypes: row.instrumentTypes,
      repairTypes: row.repairTypes,
      isSuspended: row.isSuspended,
      suspendedAt: row.suspendedAt ? row.suspendedAt.toISOString() : null,
      suspensionReason: row.suspensionReason,
      resolvedReportsCount: row.resolvedReportsCount,
      createdAt: row.createdAt.toISOString(),
    })),
    suggestions: suggestionRows.map((row) => ({
      ...row,
      createdAt: row.createdAt.toISOString(),
    })),
    communityChartSummary: chartSummaryRows.map((row) => ({
      tab: row.tab,
      instrument: row.instrument,
      itemId: row.itemId,
      avgX: Number(row.avgX),
      avgY: Number(row.avgY),
      voteCount: Number(row.voteCount),
    })),
    pendingMigration: suggestionsResult.missingTable || chartSummaryResult.missingTable,
  };
}

export async function moderateMusicItemSuggestionAction(
  id: string,
  status: 'approved' | 'rejected',
): Promise<MusicAdminActionResult> {
  await requireAdmin();

  if (!UUID_REGEX.test(id)) {
    return { ok: false, error: 'Identificador de sugestão inválido.' };
  }
  if (status !== 'approved' && status !== 'rejected') {
    return { ok: false, error: 'Status de moderação inválido.' };
  }

  try {
    const updated = await db
      .update(musicItemSuggestions)
      .set({ status, reviewedAt: new Date() })
      .where(eq(musicItemSuggestions.id, id))
      .returning({ id: musicItemSuggestions.id });

    if (updated.length === 0) {
      return { ok: false, error: 'Sugestão musical não encontrada.' };
    }
  } catch (error) {
    if (extractPgCode(error) === '42P01') {
      return { ok: false, error: 'A fila de sugestões estará disponível após a migração do banco.' };
    }
    return { ok: false, error: 'Não foi possível atualizar a sugestão musical.' };
  }

  revalidatePath('/admin/musica');
  return {
    ok: true,
    message: status === 'approved' ? 'Sugestão aprovada.' : 'Sugestão rejeitada.',
    savedAt: nowLabel(),
  };
}

export async function createStringCatalogAction(formData: FormData): Promise<MusicAdminActionResult> {
  await requireAdmin();

  const name = getTrimmed(formData, 'name');
  const rawCore = getTrimmed(formData, 'coreMaterial');
  const qualityLevel = getTrimmed(formData, 'qualityLevel');
  const projection = getTrimmed(formData, 'projection');
  const soundColor = getTrimmed(formData, 'soundColor');

  if (!name) return { ok: false, error: 'Informe o nome da corda.' };
  if (!qualityLevel) return { ok: false, error: 'Informe o nível de qualidade.' };
  if (!projection) return { ok: false, error: 'Informe a projeção sonora.' };
  if (!soundColor) return { ok: false, error: 'Informe a cor sonora.' };

  const priceMin = parseOptionalNumeric(getTrimmed(formData, 'priceMin'), 'Preço mínimo');
  if (!priceMin.ok) return priceMin;
  const priceMax = parseOptionalNumeric(getTrimmed(formData, 'priceMax'), 'Preço máximo');
  if (!priceMax.ok) return priceMax;
  const realPrice = parseOptionalNumeric(getTrimmed(formData, 'realPrice'), 'Preço real');
  if (!realPrice.ok) return realPrice;

  if (
    priceMin.value !== null &&
    priceMax.value !== null &&
    Number.parseFloat(priceMin.value) > Number.parseFloat(priceMax.value)
  ) {
    return { ok: false, error: 'O preço mínimo não pode ser maior que o preço máximo.' };
  }

  const affiliateLinks = buildAffiliateLinks(formData);
  if (!affiliateLinks.ok) return affiliateLinks;

  const coreMaterial = normalizeStringCoreCategory(rawCore);

  try {
    await db.insert(stringsCatalog).values({
      name,
      coreMaterial,
      qualityLevel,
      projection,
      soundColor,
      priceMin: priceMin.value,
      priceMax: priceMax.value,
      realPrice: realPrice.value,
      responseSpeed: getNullableText(formData, 'responseSpeed'),
      durability: getNullableText(formData, 'durability'),
      climateSensitivity: getNullableText(formData, 'climateSensitivity'),
      coating: getNullableText(formData, 'coating'),
      environment: getNullableText(formData, 'environment'),
      fixation: getNullableText(formData, 'fixation'),
      arcTolerance: getNullableText(formData, 'arcTolerance'),
      affiliateLinks: affiliateLinks.value,
      updatedAt: new Date(),
    });
  } catch (error) {
    if (extractPgCode(error) === '23505') {
      return { ok: false, error: `Já existe uma corda cadastrada com o nome "${name}".` };
    }
    return { ok: false, error: 'Não foi possível criar a corda no catálogo.' };
  }

  revalidatePath('/catalogo');
  revalidatePath('/guia-de-cordas');
  revalidatePath('/admin/musica');

  return {
    ok: true,
    message: `Corda "${name}" criada com núcleo ${coreMaterial}.`,
    savedAt: nowLabel(),
  };
}

export async function updateStringCatalogAction(formData: FormData): Promise<MusicAdminActionResult> {
  await requireAdmin();

  const id = getTrimmed(formData, 'id');
  if (!UUID_REGEX.test(id)) {
    return { ok: false, error: 'Identificador de corda inválido.' };
  }

  const name = getTrimmed(formData, 'name');
  const rawCore = getTrimmed(formData, 'coreMaterial');
  const qualityLevel = getTrimmed(formData, 'qualityLevel');
  const projection = getTrimmed(formData, 'projection');
  const soundColor = getTrimmed(formData, 'soundColor');

  if (!name) return { ok: false, error: 'Informe o nome da corda.' };
  if (!qualityLevel) return { ok: false, error: 'Informe o nível de qualidade.' };
  if (!projection) return { ok: false, error: 'Informe a projeção sonora.' };
  if (!soundColor) return { ok: false, error: 'Informe a cor sonora.' };

  const priceMin = parseOptionalNumeric(getTrimmed(formData, 'priceMin'), 'Preço mínimo');
  if (!priceMin.ok) return priceMin;
  const priceMax = parseOptionalNumeric(getTrimmed(formData, 'priceMax'), 'Preço máximo');
  if (!priceMax.ok) return priceMax;
  const realPrice = parseOptionalNumeric(getTrimmed(formData, 'realPrice'), 'Preço real');
  if (!realPrice.ok) return realPrice;

  if (
    priceMin.value !== null &&
    priceMax.value !== null &&
    Number.parseFloat(priceMin.value) > Number.parseFloat(priceMax.value)
  ) {
    return { ok: false, error: 'O preço mínimo não pode ser maior que o preço máximo.' };
  }

  const affiliateLinks = buildAffiliateLinks(formData);
  if (!affiliateLinks.ok) return affiliateLinks;

  const coreMaterial = normalizeStringCoreCategory(rawCore);

  try {
    const updated = await db
      .update(stringsCatalog)
      .set({
        name,
        coreMaterial,
        qualityLevel,
        projection,
        soundColor,
        priceMin: priceMin.value,
        priceMax: priceMax.value,
        realPrice: realPrice.value,
        responseSpeed: getNullableText(formData, 'responseSpeed'),
        durability: getNullableText(formData, 'durability'),
        climateSensitivity: getNullableText(formData, 'climateSensitivity'),
        coating: getNullableText(formData, 'coating'),
        environment: getNullableText(formData, 'environment'),
        fixation: getNullableText(formData, 'fixation'),
        arcTolerance: getNullableText(formData, 'arcTolerance'),
        affiliateLinks: affiliateLinks.value,
        updatedAt: new Date(),
      })
      .where(eq(stringsCatalog.id, id))
      .returning({ id: stringsCatalog.id });

    if (updated.length === 0) {
      return { ok: false, error: 'Corda não encontrada para atualização.' };
    }
  } catch (error) {
    if (extractPgCode(error) === '23505') {
      return { ok: false, error: `Já existe outra corda cadastrada com o nome "${name}".` };
    }
    return { ok: false, error: 'Erro ao salvar alterações da corda.' };
  }

  revalidatePath('/catalogo');
  revalidatePath(`/catalogo/${id}`);
  revalidatePath('/guia-de-cordas');
  revalidatePath('/admin/musica');

  return {
    ok: true,
    message: `Corda "${name}" atualizada com sucesso.`,
    savedAt: nowLabel(),
  };
}

export async function updateBusinessDirectoryAdminAction(
  formData: FormData,
): Promise<MusicAdminActionResult> {
  await requireAdmin();

  const id = getTrimmed(formData, 'id');
  if (!UUID_REGEX.test(id)) {
    return { ok: false, error: 'Identificador de loja/luthier inválido.' };
  }

  const businessName = getTrimmed(formData, 'businessName');
  const city = getTrimmed(formData, 'city');
  const state = getTrimmed(formData, 'state').toUpperCase();
  const planRaw = getTrimmed(formData, 'planType');
  const planType = planRaw === 'premium' ? 'premium' : 'free';
  const isSuspendedRaw = getTrimmed(formData, 'isSuspended');
  const isSuspended = isSuspendedRaw === 'true' || isSuspendedRaw === 'on';

  if (!businessName) return { ok: false, error: 'Informe o nome do negócio.' };
  if (!city) return { ok: false, error: 'Informe a cidade.' };
  if (!state || state.length > 2) return { ok: false, error: 'Informe a sigla do estado (UF com 2 letras).' };

  try {
    const updated = await db
      .update(businessDirectory)
      .set({
        businessName,
        city,
        state,
        whatsapp: getNullableText(formData, 'whatsapp'),
        planType,
        instrumentTypes: getNullableText(formData, 'instrumentTypes'),
        repairTypes: getNullableText(formData, 'repairTypes'),
        isSuspended,
        suspendedAt: isSuspended ? new Date() : null,
      })
      .where(eq(businessDirectory.id, id))
      .returning({ id: businessDirectory.id });

    if (updated.length === 0) {
      return { ok: false, error: 'Cadastro de loja/luthier não encontrado.' };
    }
  } catch {
    return { ok: false, error: 'Erro ao atualizar cadastro no diretório.' };
  }

  revalidatePath('/lojas');
  revalidatePath('/luthiers');
  revalidatePath('/admin/musica');

  return {
    ok: true,
    message: `Cadastro "${businessName}" atualizado (${planType === 'premium' ? 'Premium' : 'Gratuito'}${isSuspended ? ', suspenso' : ''}).`,
    savedAt: nowLabel(),
  };
}
