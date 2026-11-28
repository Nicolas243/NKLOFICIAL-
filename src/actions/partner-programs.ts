'use server';

import { createHash } from 'node:crypto';
import { cookies } from 'next/headers';
import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { INCOME_PORTAL_ROUTES } from '@/lib/income-portal';
import { and, asc, count, desc, eq } from 'drizzle-orm';
import { createClient } from '@/lib/supabase/server';
import { db } from '@/db';
import { partnerProgramReviews, partnerPrograms, partnerReferralLeads, partnerSuggestions, userProfiles } from '@/db/schema';
import { enforcePublicRateLimit } from '@/lib/upstash/ratelimit';
import { editorialProgramRating, editorialProgramTags } from '@/lib/partner-program-editorial';
import { submitIndexNowUrls } from '@/lib/seo/indexnow';
import { absoluteSiteUrl } from '@/lib/site';

const REVIEWER_COOKIE = 'nkl_partner_reviewer';
const MIN_REASON_WORDS = 20;
const REVIEW_TAGS = [
  'fácil',
  'médio',
  'difícil',
  'boa remuneração',
  'flexível',
  'exige experiência',
  'pagamento pontual',
  'suporte eficiente',
  'cadastro simples',
  'tarefas interessantes',
  'boa oferta de tarefas',
  'baixa remuneração',
  'poucas tarefas disponíveis',
  'pagamento atrasado',
  'suporte ruim',
  'cadastro demorado',
  'requisitos confusos',
  'tarefas repetitivas',
];
const REVIEW_CURRENCIES = ['BRL', 'USD', 'EUR'] as const;
const REVIEW_PERIODS = ['hora', 'dia', 'semana', 'trabalho'] as const;
type ProgramRow = typeof partnerPrograms.$inferSelect;
type ProgramCardRow = Pick<
  ProgramRow,
  'id' | 'slug' | 'name' | 'shortDescription' | 'longDescription' | 'category' | 'difficulty'
  | 'tags' | 'websiteUrl' | 'affiliateUrl' | 'editorialRating' | 'editorialSource'
> & Partial<Pick<ProgramRow, 'pros' | 'cons' | 'requirements' | 'paymentMethods' | 'earningPotential' | 'lastVerifiedAt' | 'youtubeVideoId' | 'tiktokVideoId' | 'zeroInvestmentRequired'>>;

const PROGRAM_BASE_SELECTION = {
  id: partnerPrograms.id,
  slug: partnerPrograms.slug,
  name: partnerPrograms.name,
  shortDescription: partnerPrograms.shortDescription,
  longDescription: partnerPrograms.longDescription,
  category: partnerPrograms.category,
  difficulty: partnerPrograms.difficulty,
  tags: partnerPrograms.tags,
  websiteUrl: partnerPrograms.websiteUrl,
  affiliateUrl: partnerPrograms.affiliateUrl,
  editorialRating: partnerPrograms.editorialRating,
  editorialSource: partnerPrograms.editorialSource,
  pros: partnerPrograms.pros,
  cons: partnerPrograms.cons,
  requirements: partnerPrograms.requirements,
  paymentMethods: partnerPrograms.paymentMethods,
  earningPotential: partnerPrograms.earningPotential,
  lastVerifiedAt: partnerPrograms.lastVerifiedAt,
};

const PROGRAM_SOCIAL_SELECTION = {
  id: partnerPrograms.id,
  youtubeVideoId: partnerPrograms.youtubeVideoId,
  tiktokVideoId: partnerPrograms.tiktokVideoId,
  zeroInvestmentRequired: partnerPrograms.zeroInvestmentRequired,
};

function stringArray(value: unknown): string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string') ? value : [];
}

function wordCount(value: string): number {
  return value.trim().split(/\s+/u).filter(Boolean).length;
}

function isMissingEditorialColumnsError(error: unknown): boolean {
  if (!(error instanceof Error) || !('cause' in error)) return false;
  const cause = error.cause;
  return typeof cause === 'object'
    && cause !== null
    && 'code' in cause
    && cause.code === '42703';
}

const HIGH_QUALITY_LOGOS: Record<string, string> = {
  billo: '/partner-logos/billo.png',
  'claru-ia': '/partner-logos/claru-ai.png',
  apphub: 'https://app.hub.xyz/favicon.ico',
  crowdato: '/partner-logos/crowdato.png',
  oneforma: '/partner-logos/oneforma.png',
  'outlier-ai': '/partner-logos/outlier.webp',
  utest: 'https://utest.com/favicon.ico',
  dataannotation: '/partner-logos/dataannotation.png',
  'marketplaces-afiliados': '/partner-logos/marketplaces.png',
  'tiktok-shop': '/NKL/tiktoklogo.png',
  'serp-raters-welocalize-telus': 'https://www.google.com/s2/favicons?domain=welocalize.com&sz=256',
  'babel-audio': 'https://www.google.com/s2/favicons?domain=babel.audio&sz=256',
  grass: 'https://www.google.com/s2/favicons?domain=getgrass.io&sz=256',
  'micro-saas-vibe-coding': 'https://www.google.com/s2/favicons?domain=lovable.dev&sz=256',
  'otimizacao-google-meu-negocio': 'https://www.google.com/s2/favicons?domain=google.com&sz=256',
  'milhas-cashback-pontos': 'https://www.google.com/s2/favicons?domain=livelo.com.br&sz=256',
  'sourcing-importacao-revenda': 'https://www.google.com/s2/favicons?domain=alibaba.com&sz=256',
};

const PROGRAM_EDITORIAL_META: Record<string, { averageEarning: string; languages: string[] }> = {
  fluencify: { averageEarning: 'R$ 80 ±', languages: ['Português'] },
  prolific: { averageEarning: 'US$ 40 ±', languages: ['Português', 'Inglês'] },
  dscout: { averageEarning: 'US$ 50 ± por estudo', languages: ['Português', 'Inglês'] },
  'mercado-pago': { averageEarning: 'R$ 50 ±', languages: ['Português'] },
  honeygain: { averageEarning: 'US$ 20 ±', languages: ['Português', 'Inglês'] },
  grass: { averageEarning: 'US$ 10 a US$ 45/mês', languages: ['Português', 'Inglês'] },
  'babel-audio': { averageEarning: 'US$ 15 a US$ 35/hora', languages: ['Português', 'Inglês'] },
  'micro-saas-vibe-coding': { averageEarning: 'R$ 800 a R$ 5.000+/mês', languages: ['Português', 'Inglês'] },
  'otimizacao-google-meu-negocio': { averageEarning: 'R$ 500 a R$ 2.500/mês', languages: ['Português'] },
  'milhas-cashback-pontos': { averageEarning: 'R$ 150 a R$ 800/mês', languages: ['Português'] },
  'sourcing-importacao-revenda': { averageEarning: 'R$ 600 a R$ 4.000+/mês', languages: ['Português', 'Inglês'] },
  'nyte-x': { averageEarning: 'US$ 100 ± por projeto', languages: ['Português', 'Inglês'] },
  micro1: { averageEarning: 'US$ 30 ± por hora', languages: ['Português', 'Inglês'] },
  mindrift: { averageEarning: 'US$ 20 ± por hora', languages: ['Inglês'] },
  bilibili: { averageEarning: 'Variável', languages: ['Chinês', 'Inglês'] },
  elevenlabs: { averageEarning: 'Variável (USD)', languages: ['Português', 'Inglês'] },
  fiverr: { averageEarning: 'US$ 5 a US$ 500+ ±', languages: ['Português', 'Inglês'] },
  jumptask: { averageEarning: 'US$ 0,05 a US$ 5 ±', languages: ['Português', 'Inglês'] },
  'amazon-influencer': { averageEarning: 'Comissão em R$/USD', languages: ['Português', 'Inglês'] },
  mercor: { averageEarning: 'US$ 20 a US$ 120/h', languages: ['Português', 'Inglês'] },
  goodwall: { averageEarning: 'US$ 50 a US$ 1.000/desafio', languages: ['Português', 'Inglês'] },
  'clipping-videos-remunerado': { averageEarning: 'US$ 1–5 por 1.000 views', languages: ['Português', 'Inglês'] },
  'guia-ferramentas-ia': { averageEarning: 'Acelera renda com IA', languages: ['Português'] },
  apphub: { averageEarning: 'US$ 50 ±', languages: ['Português', 'Inglês'] },
  'quintoandar-indica-ai': { averageEarning: 'R$ 100 + comissão', languages: ['Português'] },
  billo: { averageEarning: 'US$ 50 ±', languages: ['Inglês'] },
  'claru-ia': { averageEarning: 'US$ 30 ±', languages: ['Português', 'Inglês'] },
  crowdato: { averageEarning: 'US$ 40 ±', languages: ['Português', 'Inglês'] },
  oneforma: { averageEarning: 'US$ 100 ±', languages: ['Português', 'Inglês'] },
  'outlier-ai': { averageEarning: 'US$ 300 ±', languages: ['Português', 'Inglês'] },
  utest: { averageEarning: 'US$ 50 ±', languages: ['Português', 'Inglês'] },
  dataannotation: { averageEarning: 'US$ 200 ±', languages: ['Português', 'Inglês'] },
  aligner: { averageEarning: 'US$ 100 ±', languages: ['Português', 'Inglês'] },
  'marketplaces-afiliados': { averageEarning: 'R$ 300 ±', languages: ['Português'] },
  'tiktok-shop': { averageEarning: 'R$ 150 ±', languages: ['Português'] },
  'ugc-roster': { averageEarning: 'US$ 300 ± por vídeo', languages: ['Português', 'Inglês'] },
  'creator-space': { averageEarning: 'US$ 100 ± por campanha', languages: ['Português', 'Inglês'] },
  'canal-dark-youtube-notebooklm': { averageEarning: 'R$ 300 ± por mês', languages: ['Português'] },
  'pawns-app': { averageEarning: 'US$ 25 ±', languages: ['Português', 'Inglês'] },
  attapoll: { averageEarning: 'US$ 30 ±', languages: ['Português', 'Inglês', 'Espanhol'] },
  'testes-ux-narrados': { averageEarning: 'US$ 60 ±', languages: ['Português', 'Inglês'] },
  'comunidades-pagas-skool-systeme': { averageEarning: 'US$ 150 ±', languages: ['Inglês', 'Português'] },
  'montink-embaixador': { averageEarning: 'R$ 450 ±', languages: ['Português', 'Inglês'] },
  'serp-raters-welocalize-telus': { averageEarning: 'US$ 180 ±', languages: ['Português', 'Inglês'] },
  'entrevistas-b2b-respondent-user-interviews': { averageEarning: 'US$ 120 ±', languages: ['Inglês', 'Português'] },
  'afiliados-b2b-tubebuddy-make': { averageEarning: 'US$ 100 ±', languages: ['Inglês', 'Português'] },
  'redes-cpa-affiliaxe': { averageEarning: 'R$ 250 ±', languages: ['Português', 'Inglês'] },
  'monetizacao-atencao-web': { averageEarning: 'US$ 80 ±', languages: ['Inglês', 'Português'] },
  'walmart-marketplace-revenda': { averageEarning: 'US$ 500+ / mês', languages: ['Inglês'] },
  'amazon-kdp-ebooks': { averageEarning: 'R$ 150 a R$ 2.500+', languages: ['Português', 'Inglês'] },
  'producao-videos-ia': { averageEarning: 'R$ 400 a R$ 3.000+', languages: ['Português', 'Inglês'] },
  'printful-print-on-demand': { averageEarning: 'US$ 100 a US$ 1.200+', languages: ['Inglês', 'Português'] },
  'loja-templates-etsy-gumroad': { averageEarning: 'R$ 200 a R$ 2.000+', languages: ['Português', 'Inglês'] },
  'automacao-ia-negocios-locais': { averageEarning: 'R$ 800 a R$ 4.000+', languages: ['Português'] },
  'trafego-pago-negocios-locais': { averageEarning: 'R$ 600 a R$ 2.000/mês', languages: ['Português'] },
  'edicao-cortes-virais-ia': { averageEarning: 'R$ 400 a R$ 1.800/mês', languages: ['Português', 'Inglês'] },
  'learn-to-earn-bolsas-digitais': { averageEarning: 'US$ 25 a US$ 1.000+', languages: ['Inglês', 'Português'] },
  'ia-remunerada-curadoria-dados': { averageEarning: 'US$ 5 a US$ 45/mês', languages: ['Inglês', 'Português'] },
};

function editorialProgramName(slug: string, name: string): string {
  if (slug === 'crowdato') return 'Crowtado';
  if (slug === 'aligner') return 'Alligner';
  return name;
}

function logoUrl(slug: string, websiteUrl: string): string {
  const highQualityLogo = HIGH_QUALITY_LOGOS[slug];
  if (highQualityLogo) return highQualityLogo;

  try {
    const hostname = new URL(websiteUrl).hostname.replace(/^www\./u, '');
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=256`;
  } catch {
    return '';
  }
}

async function reviewerHash(): Promise<string> {
  const cookieStore = await cookies();
  let token = cookieStore.get(REVIEWER_COOKIE)?.value;

  if (!token) {
    token = crypto.randomUUID();
    cookieStore.set(REVIEWER_COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 365,
      path: '/',
    });
  }

  return createHash('sha256')
    .update(`${token}:${process.env.SUPABASE_REVIEW_SALT ?? 'portal-nkl-review'}`)
    .digest('hex');
}

async function requestIdentifier(): Promise<string> {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwardedFor || requestHeaders.get('x-real-ip')?.trim() || 'unknown';
}

async function requireAdmin(): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user?.id) {
    throw new Error('Sessão expirada. Faça login novamente.');
  }

  const [profile] = await db
    .select({ role: userProfiles.role })
    .from(userProfiles)
    .where(eq(userProfiles.id, user.id))
    .limit(1);

  if (profile?.role !== 'admin') {
    throw new Error('Acesso negado. Apenas administradores podem executar esta ação.');
  }
}

export type PartnerProgramCard = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  category: string;
  difficulty: string;
  tags: string[];
  websiteUrl: string;
  logoUrl: string;
  affiliateUrl: string | null;
  editorialRating: number;
  editorialSource: string;
  pros: string[];
  cons: string[];
  requirements: string[];
  paymentMethods: string[];
  earningPotential: string | null;
  lastVerifiedAt: string | null;
  youtubeVideoId: string | null;
  tiktokVideoId: string | null;
  zeroInvestmentRequired: boolean;
  averageEarning: string;
  languages: string[];
  finalRating: number;
  communityRating: number | null;
  communityReviewCount: number;
  communityTags: string[];
};

function toProgramCard(program: ProgramCardRow, programReviews: Array<{ rating: number; tags: unknown }>): PartnerProgramCard {
  const communityTags = programReviews.length >= 5
    ? Array.from(new Set(programReviews.flatMap((review) => stringArray(review.tags))))
    : [];
  const communityRating = programReviews.length > 0
    ? Number((programReviews.reduce((total, review) => total + review.rating, 0) / programReviews.length).toFixed(1))
    : null;

  return {
    id: program.id,
    slug: program.slug,
    name: editorialProgramName(program.slug, program.name),
    shortDescription: program.shortDescription,
    longDescription: program.longDescription,
    category: program.category,
    difficulty: program.difficulty,
    tags: editorialProgramTags(program.slug, stringArray(program.tags)),
    websiteUrl: program.websiteUrl,
    logoUrl: logoUrl(program.slug, program.websiteUrl),
    affiliateUrl: program.affiliateUrl,
    editorialRating: editorialProgramRating(program.slug, program.editorialRating),
    editorialSource: program.editorialSource,
    pros: stringArray(program.pros),
    cons: stringArray(program.cons),
    requirements: stringArray(program.requirements),
    paymentMethods: stringArray(program.paymentMethods),
    earningPotential: program.earningPotential ?? null,
    lastVerifiedAt: program.lastVerifiedAt?.toISOString() ?? null,
    youtubeVideoId: program.youtubeVideoId ?? null,
    tiktokVideoId: program.tiktokVideoId ?? null,
    zeroInvestmentRequired: program.zeroInvestmentRequired ?? true,
    averageEarning: program.earningPotential ?? PROGRAM_EDITORIAL_META[program.slug]?.averageEarning ?? 'R$ 100 ±',
    languages: PROGRAM_EDITORIAL_META[program.slug]?.languages ?? ['Português', 'Inglês'],
    communityRating,
    finalRating: communityRating === null
      ? editorialProgramRating(program.slug, program.editorialRating)
      : Math.min(10, Math.max(0, Number(((editorialProgramRating(program.slug, program.editorialRating) + communityRating) / 2).toFixed(1)))),
    communityReviewCount: programReviews.length,
    communityTags,
  };
}

export async function getPartnerPrograms(): Promise<PartnerProgramCard[]> {
  const programs = await db
    .select(PROGRAM_BASE_SELECTION)
    .from(partnerPrograms)
    .where(eq(partnerPrograms.status, 'published'))
    .orderBy(asc(partnerPrograms.name));

  if (programs.length === 0) {
    return [];
  }

  let socialFields: Array<{ id: string; youtubeVideoId: string | null; tiktokVideoId: string | null; zeroInvestmentRequired: boolean | null }> = [];
  try {
    socialFields = await db
      .select(PROGRAM_SOCIAL_SELECTION)
      .from(partnerPrograms);
  } catch (error) {
    if (!isMissingEditorialColumnsError(error)) throw error;
    console.warn('[partner-programs] Migração social 0029 ainda não aplicada; usando investimento zero como padrão.');
  }
  const socialByProgram = new Map(socialFields.map((fields) => [fields.id, fields]));

  const reviews = await db
    .select({
      programId: partnerProgramReviews.programId,
      rating: partnerProgramReviews.rating,
      tags: partnerProgramReviews.tags,
    })
    .from(partnerProgramReviews)
    .where(eq(partnerProgramReviews.status, 'published'));

  const reviewByProgram = new Map<string, typeof reviews>();
  for (const review of reviews) {
    const current = reviewByProgram.get(review.programId) ?? [];
    current.push(review);
    reviewByProgram.set(review.programId, current);
  }

  return programs.map((program) => toProgramCard({
    ...program,
    ...socialByProgram.get(program.id),
    zeroInvestmentRequired: socialByProgram.get(program.id)?.zeroInvestmentRequired ?? true,
  }, reviewByProgram.get(program.id) ?? []));
}

export async function getPartnerProgramBySlug(slug: string): Promise<PartnerProgramCard | null> {
  const [program] = await db
    .select(PROGRAM_BASE_SELECTION)
    .from(partnerPrograms)
    .where(and(eq(partnerPrograms.slug, slug), eq(partnerPrograms.status, 'published')))
    .limit(1);

  if (!program) return null;

  let editorialFields: Partial<Pick<ProgramRow, 'pros' | 'cons' | 'requirements' | 'paymentMethods' | 'earningPotential' | 'lastVerifiedAt'>> = {};
  try {
    const [fields] = await db
      .select({
        pros: partnerPrograms.pros,
        cons: partnerPrograms.cons,
        requirements: partnerPrograms.requirements,
        paymentMethods: partnerPrograms.paymentMethods,
        earningPotential: partnerPrograms.earningPotential,
        lastVerifiedAt: partnerPrograms.lastVerifiedAt,
      })
      .from(partnerPrograms)
      .where(eq(partnerPrograms.id, program.id))
      .limit(1);
    editorialFields = fields ?? {};
  } catch (error) {
    if (!isMissingEditorialColumnsError(error)) throw error;
    console.warn('[partner-programs] Migração editorial 0027 ainda não aplicada; usando metadados legados.');
  }

  let socialFields: Partial<Pick<ProgramRow, 'youtubeVideoId' | 'tiktokVideoId' | 'zeroInvestmentRequired'>> = {};
  try {
    const [fields] = await db
      .select(PROGRAM_SOCIAL_SELECTION)
      .from(partnerPrograms)
      .where(eq(partnerPrograms.id, program.id))
      .limit(1);
    socialFields = fields ?? {};
  } catch (error) {
    if (!isMissingEditorialColumnsError(error)) throw error;
    console.warn('[partner-programs] Migração social 0029 ainda não aplicada; omitindo vídeo e mantendo selo padrão.');
  }

  const reviews = await db
    .select({
      rating: partnerProgramReviews.rating,
      tags: partnerProgramReviews.tags,
    })
    .from(partnerProgramReviews)
    .where(and(eq(partnerProgramReviews.programId, program.id), eq(partnerProgramReviews.status, 'published')));

  return toProgramCard({ ...program, ...editorialFields, ...socialFields }, reviews);
}

export async function submitPartnerReview(formData: FormData): Promise<void> {
  await enforcePublicRateLimit('partner-review', await requestIdentifier());

  const programId = typeof formData.get('programId') === 'string' ? formData.get('programId') as string : '';
  const reason = typeof formData.get('reason') === 'string' ? (formData.get('reason') as string).trim() : '';
  const rating = Number(formData.get('rating'));
  const tags = formData.getAll('tags')
    .filter((tag): tag is string => typeof tag === 'string')
    .filter((tag) => REVIEW_TAGS.includes(tag));

  const payAmountRaw = typeof formData.get('payAmount') === 'string' ? (formData.get('payAmount') as string).trim().replace(',', '.') : '';
  const payCurrency = typeof formData.get('payCurrency') === 'string' ? formData.get('payCurrency') as string : '';
  const payPeriod = typeof formData.get('payPeriod') === 'string' ? formData.get('payPeriod') as string : '';
  const payAmount = payAmountRaw ? Number(payAmountRaw) : null;

  if (!programId || !Number.isInteger(rating) || rating < 0 || rating > 10) {
    throw new Error('Programa ou nota inválida.');
  }

  if (payAmountRaw && (!Number.isFinite(payAmount) || payAmount === null || payAmount <= 0 || !REVIEW_CURRENCIES.includes(payCurrency as typeof REVIEW_CURRENCIES[number]) || !REVIEW_PERIODS.includes(payPeriod as typeof REVIEW_PERIODS[number]))) {
    throw new Error('Informe valor, moeda e período válidos para a remuneração.');
  }

  if (wordCount(reason) < MIN_REASON_WORDS) {
    throw new Error(`Explique sua experiência com pelo menos ${MIN_REASON_WORDS} palavras.`);
  }

  const [program] = await db
    .select({ id: partnerPrograms.id })
    .from(partnerPrograms)
    .where(and(eq(partnerPrograms.id, programId), eq(partnerPrograms.status, 'published')))
    .limit(1);

  if (!program) {
    throw new Error('Programa não encontrado.');
  }

  await db.insert(partnerProgramReviews).values({
    programId,
    reviewerKeyHash: await reviewerHash(),
    rating,
    payAmount: payAmount === null ? null : payAmount.toFixed(2),
    payCurrency: payAmount === null ? null : payCurrency,
    payPeriod: payAmount === null ? null : payPeriod,
    reason,
    tags,
  }).onConflictDoUpdate({
    target: [partnerProgramReviews.programId, partnerProgramReviews.reviewerKeyHash],
    set: {
      rating,
      payAmount: payAmount === null ? null : payAmount.toFixed(2),
      payCurrency: payAmount === null ? null : payCurrency,
      payPeriod: payAmount === null ? null : payPeriod,
      reason,
      tags,
      status: 'published',
    },
  });

  revalidatePath('/programas');
  revalidatePath(INCOME_PORTAL_ROUTES.legacyCatalog);
}

export type PartnerSuggestionResult =
  | { ok: true }
  | { ok: false; message: string };

export async function submitPartnerSuggestion(formData: FormData): Promise<PartnerSuggestionResult> {
  try {
    await enforcePublicRateLimit('partner-suggestion', await requestIdentifier());
  } catch (error) {
    console.error(
      '[PARTNER_SUGGESTION] Rate limit indisponível:',
      error instanceof Error ? error.message : 'erro desconhecido',
    );
    return {
      ok: false,
      message: error instanceof Error && error.message.includes('Muitas tentativas')
        ? error.message
        : 'Não foi possível validar o envio agora. Tente novamente em instantes.',
    };
  }

  const name = typeof formData.get('name') === 'string' ? (formData.get('name') as string).trim() : '';
  const websiteUrl = typeof formData.get('websiteUrl') === 'string' ? (formData.get('websiteUrl') as string).trim() : '';
  const reason = typeof formData.get('reason') === 'string' ? (formData.get('reason') as string).trim() : '';

  if (!name || wordCount(reason) < 10) {
    return { ok: false, message: 'Informe o nome e explique a sugestão com pelo menos 10 palavras.' };
  }

  try {
    await db.insert(partnerSuggestions).values({
      name,
      websiteUrl: websiteUrl || null,
      reason,
    });
  } catch (error) {
    console.error(
      '[PARTNER_SUGGESTION] Falha ao salvar sugestão:',
      error instanceof Error ? error.message : 'erro desconhecido',
    );
    return { ok: false, message: 'Não foi possível salvar a sugestão agora. Tente novamente.' };
  }

  revalidatePath('/programas/admin');
  return { ok: true };
}

export async function submitPartnerReferralLead(formData: FormData): Promise<void> {
  await enforcePublicRateLimit('partner-referral-lead', await requestIdentifier());

  const programId = typeof formData.get('programId') === 'string' ? formData.get('programId') as string : '';
  const contactName = typeof formData.get('contactName') === 'string' ? (formData.get('contactName') as string).trim() : '';
  const phone = typeof formData.get('phone') === 'string' ? (formData.get('phone') as string).trim() : '';
  const consentConfirmed = formData.get('consentConfirmed') === 'on';

  if (!programId || contactName.length < 2 || contactName.length > 180) {
    throw new Error('Informe um nome válido.');
  }

  if (!/^[0-9+()\s-]{8,30}$/u.test(phone)) {
    throw new Error('Informe um telefone válido.');
  }

  if (!consentConfirmed) {
    throw new Error('Confirme que a pessoa autorizou o uso dos dados.');
  }

  const [program] = await db
    .select({ id: partnerPrograms.id })
    .from(partnerPrograms)
    .where(and(eq(partnerPrograms.id, programId), eq(partnerPrograms.slug, 'quintoandar-indica-ai'), eq(partnerPrograms.status, 'published')))
    .limit(1);

  if (!program) {
    throw new Error('Programa de indicação não encontrado.');
  }

  await db.insert(partnerReferralLeads).values({
    programId,
    contactName,
    phone,
    consentConfirmed: true,
  });

  revalidatePath('/programas');
  revalidatePath(INCOME_PORTAL_ROUTES.legacyCatalog);
}

export type PartnerAdminProgram = ProgramRow & {
  reviewCount: number;
};

export async function getPartnerAdminData(): Promise<{
  programs: PartnerAdminProgram[];
  suggestions: typeof partnerSuggestions.$inferSelect[];
}> {
  await requireAdmin();

  const [programs, suggestions, reviewCounts] = await Promise.all([
    db.select().from(partnerPrograms).orderBy(asc(partnerPrograms.name)),
    db.select().from(partnerSuggestions).where(eq(partnerSuggestions.status, 'pending')).orderBy(desc(partnerSuggestions.createdAt)),
    db
      .select({ programId: partnerProgramReviews.programId, value: count() })
      .from(partnerProgramReviews)
      .groupBy(partnerProgramReviews.programId),
  ]);

  const counts = new Map(reviewCounts.map((item) => [item.programId, item.value]));
  return {
    programs: programs.map((program) => ({ ...program, reviewCount: counts.get(program.id) ?? 0 })),
    suggestions,
  };
}

export async function updatePartnerProgram(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = typeof formData.get('id') === 'string' ? formData.get('id') as string : '';
  const affiliateUrl = typeof formData.get('affiliateUrl') === 'string' ? (formData.get('affiliateUrl') as string).trim() : '';
  const status = typeof formData.get('status') === 'string' ? formData.get('status') as string : 'published';
  const editorialRating = Number(formData.get('editorialRating'));

  if (!id || !['published', 'draft'].includes(status) || !Number.isInteger(editorialRating) || editorialRating < 6 || editorialRating > 9) {
    throw new Error('Dados administrativos inválidos.');
  }

  const [updated] = await db.update(partnerPrograms).set({
    affiliateUrl: affiliateUrl || null,
    editorialRating,
    status,
    updatedAt: new Date(),
  }).where(eq(partnerPrograms.id, id)).returning({ slug: partnerPrograms.slug });

  revalidatePath('/programas');
  revalidatePath(INCOME_PORTAL_ROUTES.legacyCatalog);
  revalidatePath('/programas/admin');

  if (updated?.slug && status === 'published') {
    void submitIndexNowUrls([
      absoluteSiteUrl(`/programas/${updated.slug}`),
      absoluteSiteUrl('/programas'),
      absoluteSiteUrl('/sitemap.xml'),
    ]);
  }
}

export async function markPartnerProgramVerified(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = typeof formData.get('id') === 'string' ? formData.get('id') as string : '';

  if (!id) {
    throw new Error('Programa inválido.');
  }

  const [updated] = await db.update(partnerPrograms).set({
    lastVerifiedAt: new Date(),
    updatedAt: new Date(),
  }).where(eq(partnerPrograms.id, id)).returning({ slug: partnerPrograms.slug });

  revalidatePath('/programas');
  revalidatePath('/programas/admin');

  if (updated?.slug) {
    void submitIndexNowUrls([
      absoluteSiteUrl(`/programas/${updated.slug}`),
      absoluteSiteUrl('/programas'),
      absoluteSiteUrl('/sitemap.xml'),
    ]);
  }
}

export async function approvePartnerSuggestion(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = typeof formData.get('id') === 'string' ? formData.get('id') as string : '';

  if (!id) {
    throw new Error('Sugestão inválida.');
  }

  await db.update(partnerSuggestions).set({ status: 'approved' }).where(eq(partnerSuggestions.id, id));
  revalidatePath('/programas/admin');
}

export async function rejectPartnerSuggestion(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = typeof formData.get('id') === 'string' ? formData.get('id') as string : '';

  if (!id) {
    throw new Error('Sugestão inválida.');
  }

  await db.update(partnerSuggestions).set({ status: 'rejected' }).where(eq(partnerSuggestions.id, id));
  revalidatePath('/programas/admin');
}
