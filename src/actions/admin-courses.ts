'use server';

import { asc, count, desc, eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { db } from '@/db';
import {
  aiAccessGrants,
  businessProfiles,
  quizLeads,
  userEntitlements,
  userProfiles,
  type PersistedQuizProfile,
} from '@/db/schema';
import { createClient } from '@/lib/supabase/server';

export type CoursesAdminActionResult =
  | { ok: true; message: string; savedAt: string }
  | { ok: false; error: string };

export type AdminBusinessProfileItem = {
  id: string;
  name: string;
  minCapital: string;
  minTimeHours: number;
  techLevel: 'low' | 'medium' | 'high';
  riskLevel: 'low' | 'medium' | 'high';
};

export type AdminQuizLeadItem = {
  id: string;
  email: string;
  createdAt: string;
  calculatedProfile: PersistedQuizProfile;
};

export type CoursesAdminData = {
  profiles: AdminBusinessProfileItem[];
  recentLeads: AdminQuizLeadItem[];
  totalLeads: number;
  aiAccessGrantsCount: number;
  userEntitlementsCount: number;
  overview: {
    iaLessons: number;
    iaTools: number;
    languagesCount: number;
  };
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const VALID_LEVELS = new Set(['low', 'medium', 'high']);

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

function parseLevel(raw: string): 'low' | 'medium' | 'high' | null {
  return VALID_LEVELS.has(raw) ? (raw as 'low' | 'medium' | 'high') : null;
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

function parseBusinessProfileForm(formData: FormData):
  | {
      ok: true;
      data: {
        name: string;
        minCapital: string;
        minTimeHours: number;
        techLevel: 'low' | 'medium' | 'high';
        riskLevel: 'low' | 'medium' | 'high';
      };
    }
  | { ok: false; error: string } {
  const name = getTrimmed(formData, 'name');
  if (!name) return { ok: false, error: 'Informe o nome do perfil de negócio.' };

  const capitalRaw = getTrimmed(formData, 'minCapital').replace(/\s+/g, '').replace(',', '.');
  const capitalNum = capitalRaw === '' ? 0 : Number.parseFloat(capitalRaw);
  if (!Number.isFinite(capitalNum) || capitalNum < 0) {
    return { ok: false, error: 'Capital mínimo deve ser um número maior ou igual a zero.' };
  }

  const timeRaw = getTrimmed(formData, 'minTimeHours');
  const timeNum = timeRaw === '' ? 0 : Number.parseInt(timeRaw, 10);
  if (!Number.isFinite(timeNum) || timeNum < 0 || !Number.isInteger(timeNum)) {
    return { ok: false, error: 'Tempo mínimo semanal deve ser um número inteiro >= 0.' };
  }

  const techLevel = parseLevel(getTrimmed(formData, 'techLevel'));
  if (!techLevel) return { ok: false, error: 'Nível técnico inválido (use low, medium ou high).' };

  const riskLevel = parseLevel(getTrimmed(formData, 'riskLevel'));
  if (!riskLevel) return { ok: false, error: 'Nível de risco inválido (use low, medium ou high).' };

  return {
    ok: true,
    data: {
      name,
      minCapital: capitalNum.toFixed(2),
      minTimeHours: timeNum,
      techLevel,
      riskLevel,
    },
  };
}

function revalidateCoursePaths(): void {
  revalidatePath('/quiz-negocios');
  revalidatePath('/ofertas/bussola-negocios');
  revalidatePath('/admin/cursos');
}

export async function getCoursesAdminData(): Promise<CoursesAdminData> {
  await requireAdmin();

  const [profiles, leads, totalLeadsRow, aiGrantsRow, entitlementsRow] = await Promise.all([
    db.select().from(businessProfiles).orderBy(asc(businessProfiles.name)),
    db.select().from(quizLeads).orderBy(desc(quizLeads.createdAt)).limit(15),
    db.select({ value: count() }).from(quizLeads),
    db.select({ value: count() }).from(aiAccessGrants),
    db.select({ value: count() }).from(userEntitlements),
  ]);

  return {
    profiles: profiles.map((row) => ({
      id: row.id,
      name: row.name,
      minCapital: row.minCapital,
      minTimeHours: row.minTimeHours,
      techLevel: row.techLevel,
      riskLevel: row.riskLevel,
    })),
    recentLeads: leads.map((lead) => ({
      id: lead.id,
      email: lead.email,
      createdAt: lead.createdAt.toISOString(),
      calculatedProfile: lead.calculatedProfile,
    })),
    totalLeads: totalLeadsRow[0]?.value ?? 0,
    aiAccessGrantsCount: aiGrantsRow[0]?.value ?? 0,
    userEntitlementsCount: entitlementsRow[0]?.value ?? 0,
    overview: {
      iaLessons: 28,
      iaTools: 16,
      languagesCount: 10,
    },
  };
}

export async function createBusinessProfileAction(
  formData: FormData,
): Promise<CoursesAdminActionResult> {
  await requireAdmin();

  const parsed = parseBusinessProfileForm(formData);
  if (!parsed.ok) return parsed;

  try {
    await db.insert(businessProfiles).values(parsed.data);
  } catch (error) {
    if (extractPgCode(error) === '23505') {
      return { ok: false, error: `Já existe um perfil chamado "${parsed.data.name}".` };
    }
    return { ok: false, error: 'Não foi possível criar o perfil de negócio.' };
  }

  revalidateCoursePaths();
  return {
    ok: true,
    message: `Perfil "${parsed.data.name}" criado com sucesso.`,
    savedAt: nowLabel(),
  };
}

export async function updateBusinessProfileAction(
  formData: FormData,
): Promise<CoursesAdminActionResult> {
  await requireAdmin();

  const id = getTrimmed(formData, 'id');
  if (!UUID_REGEX.test(id)) {
    return { ok: false, error: 'Identificador de perfil inválido.' };
  }

  const parsed = parseBusinessProfileForm(formData);
  if (!parsed.ok) return parsed;

  try {
    const updated = await db
      .update(businessProfiles)
      .set(parsed.data)
      .where(eq(businessProfiles.id, id))
      .returning({ id: businessProfiles.id });

    if (updated.length === 0) {
      return { ok: false, error: 'Perfil não encontrado para atualização.' };
    }
  } catch (error) {
    if (extractPgCode(error) === '23505') {
      return { ok: false, error: `Já existe outro perfil chamado "${parsed.data.name}".` };
    }
    return { ok: false, error: 'Erro ao atualizar o perfil de negócio.' };
  }

  revalidateCoursePaths();
  return {
    ok: true,
    message: `Perfil "${parsed.data.name}" atualizado.`,
    savedAt: nowLabel(),
  };
}

export async function deleteBusinessProfileAction(id: string): Promise<CoursesAdminActionResult> {
  await requireAdmin();

  if (!id || !UUID_REGEX.test(id)) {
    return { ok: false, error: 'Identificador de perfil inválido.' };
  }

  try {
    const deleted = await db
      .delete(businessProfiles)
      .where(eq(businessProfiles.id, id))
      .returning({ name: businessProfiles.name });

    if (deleted.length === 0) {
      return { ok: false, error: 'Perfil não encontrado para exclusão.' };
    }

    revalidateCoursePaths();
    return {
      ok: true,
      message: `Perfil "${deleted[0].name}" removido.`,
      savedAt: nowLabel(),
    };
  } catch {
    return { ok: false, error: 'Erro ao remover o perfil de negócio.' };
  }
}
