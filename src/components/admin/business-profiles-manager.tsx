'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, ExternalLink, Pencil, Plus, Trash2, XCircle } from 'lucide-react';
import {
  createBusinessProfileAction,
  deleteBusinessProfileAction,
  updateBusinessProfileAction,
  type AdminBusinessProfileItem,
  type AdminQuizLeadItem,
  type CoursesAdminActionResult,
} from '@/actions/admin-courses';
import type { PersistedQuizProfile } from '@/db/schema';

type Props = {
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

type ToastState = {
  type: 'success' | 'error';
  text: string;
  savedAt?: string;
} | null;

const LEVEL_LABELS: Record<'low' | 'medium' | 'high', string> = {
  low: 'Baixo',
  medium: 'Médio',
  high: 'Alto',
};

const QUICK_LINKS = [
  { label: 'Curso IA', href: '/ia/curso' },
  { label: 'Guia de Ferramentas IA', href: '/ia/guia-ferramentas' },
  { label: 'Hub de Idiomas', href: '/idiomas' },
  { label: 'Quiz Bússola', href: '/quiz-negocios' },
  { label: 'Oferta Bússola', href: '/ofertas/bussola-negocios' },
] as const;

const inputClass =
  'min-h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-neon';
const labelClass = 'mb-1 block text-[11px] font-bold uppercase tracking-wider opacity-70';

function formatProfileLabel(profile: PersistedQuizProfile): string {
  if (profile.archetype && profile.archetype.trim()) {
    return profile.archetype;
  }
  return `Cap:${profile.capital} | Tempo:${profile.time} | Risco:${profile.risk} | Tec:${profile.tech}`;
}

export function BusinessProfilesManager({
  profiles,
  recentLeads,
  totalLeads,
  aiAccessGrantsCount,
  userEntitlementsCount,
  overview,
}: Props) {
  const router = useRouter();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);

  function applyResult(result: CoursesAdminActionResult, onSuccess?: () => void) {
    if (result.ok) {
      setToast({ type: 'success', text: result.message, savedAt: result.savedAt });
      onSuccess?.();
      router.refresh();
    } else {
      setToast({ type: 'error', text: result.error });
    }
  }

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSavingKey('create');
    setToast(null);
    try {
      const result = await createBusinessProfileAction(formData);
      applyResult(result, () => {
        form.reset();
        setShowCreateForm(false);
      });
    } catch {
      setToast({ type: 'error', text: 'Falha de comunicação ao criar perfil.' });
    } finally {
      setSavingKey(null);
    }
  }

  async function handleUpdate(event: FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set('id', id);
    setSavingKey(`edit-${id}`);
    setToast(null);
    try {
      const result = await updateBusinessProfileAction(formData);
      applyResult(result, () => {
        setEditingId(null);
      });
    } catch {
      setToast({ type: 'error', text: 'Falha de comunicação ao atualizar perfil.' });
    } finally {
      setSavingKey(null);
    }
  }

  async function handleDelete(id: string) {
    setSavingKey(`delete-${id}`);
    setToast(null);
    try {
      const result = await deleteBusinessProfileAction(id);
      applyResult(result, () => {
        setConfirmDeleteId(null);
        if (editingId === id) setEditingId(null);
      });
    } catch {
      setToast({ type: 'error', text: 'Falha de comunicação ao remover perfil.' });
    } finally {
      setSavingKey(null);
    }
  }

  const kpis = [
    { label: 'Aulas de IA', value: String(overview.iaLessons) },
    { label: 'Ferramentas IA', value: String(overview.iaTools) },
    { label: 'Idiomas Ativos', value: String(overview.languagesCount) },
    {
      label: 'Acessos IA / Entitlements',
      value: `${aiAccessGrantsCount} / ${userEntitlementsCount}`,
    },
    { label: 'Leads Bússola', value: String(totalLeads) },
  ];

  return (
    <div className="space-y-8">
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
            toast.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
              : 'border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              <strong>{toast.text}</strong>
              {toast.savedAt ? ` (${toast.savedAt})` : ''}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-xs font-bold uppercase tracking-wider opacity-75 hover:opacity-100"
          >
            Fechar
          </button>
        </div>
      )}

      <section aria-label="Indicadores de Cursos e Idiomas" className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="rounded-xl border border-border bg-surface p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider opacity-60">
                {kpi.label}
              </p>
              <p className="mt-1 font-playfair text-2xl font-bold text-neon">{kpi.value}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 rounded-xl border border-border bg-surface p-3">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-bold hover:border-neon hover:text-neon"
            >
              {link.label}
              <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Perfis de Negócio da Bússola" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-playfair text-xl font-bold">
              Perfis de Negócio (business_profiles · {profiles.length})
            </h2>
            <p className="text-xs opacity-70">
              Modelos usados pelo motor do Quiz Bússola para ranquear recomendações ao visitante.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCreateForm((prev) => !prev)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-neon bg-neon px-4 text-sm font-bold text-black hover:opacity-90"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {showCreateForm ? 'Fechar Formulário' : 'Novo Perfil'}
          </button>
        </div>

        {showCreateForm && (
          <form
            onSubmit={handleCreate}
            className="space-y-4 rounded-2xl border border-neon/40 bg-surface p-5"
          >
            <h3 className="font-playfair text-lg font-bold">Adicionar Perfil de Negócio</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <label className={labelClass} htmlFor="new-bp-name">
                  Nome *
                </label>
                <input
                  id="new-bp-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Ex.: Automação com IA para PMEs"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="new-bp-capital">
                  Capital Mín. (R$)
                </label>
                <input
                  id="new-bp-capital"
                  name="minCapital"
                  type="text"
                  inputMode="decimal"
                  defaultValue="0"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="new-bp-time">
                  Horas/Semana
                </label>
                <input
                  id="new-bp-time"
                  name="minTimeHours"
                  type="number"
                  min={0}
                  step={1}
                  defaultValue={5}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={labelClass} htmlFor="new-bp-tech">
                    Técnica
                  </label>
                  <select id="new-bp-tech" name="techLevel" defaultValue="medium" className={inputClass}>
                    <option value="low">Baixo</option>
                    <option value="medium">Médio</option>
                    <option value="high">Alto</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="new-bp-risk">
                    Risco
                  </label>
                  <select id="new-bp-risk" name="riskLevel" defaultValue="low" className={inputClass}>
                    <option value="low">Baixo</option>
                    <option value="medium">Médio</option>
                    <option value="high">Alto</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="rounded-lg border border-border px-4 py-2 text-xs font-bold hover:border-neon"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={savingKey === 'create'}
                className="rounded-lg border border-neon bg-neon px-5 py-2 text-xs font-bold text-black disabled:cursor-not-allowed disabled:opacity-60"
              >
                {savingKey === 'create' ? 'Salvando...' : 'Criar Perfil'}
              </button>
            </div>
          </form>
        )}

        {profiles.length === 0 ? (
          <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm opacity-70">
            Nenhum perfil de negócio cadastrado. Clique em &ldquo;Novo Perfil&rdquo; para criar o primeiro.
          </div>
        ) : (
          <div className="space-y-3">
            {profiles.map((profile) => {
              const isEditing = editingId === profile.id;
              const isConfirmingDelete = confirmDeleteId === profile.id;
              const isSaving = savingKey === `edit-${profile.id}`;
              const isDeleting = savingKey === `delete-${profile.id}`;

              return (
                <article key={profile.id} className="rounded-xl border border-border bg-surface p-4">
                  {!isEditing ? (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1">
                        <p className="font-bold text-foreground">{profile.name}</p>
                        <p className="text-xs opacity-75">
                          Capital mín.: R$ {Number(profile.minCapital).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          {' · '}
                          Tempo mín.: {profile.minTimeHours} h/sem
                          {' · '}
                          Nível técnico: {LEVEL_LABELS[profile.techLevel]}
                          {' · '}
                          Risco: {LEVEL_LABELS[profile.riskLevel]}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(profile.id);
                            setConfirmDeleteId(null);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-bold hover:border-neon hover:text-neon"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          Editar
                        </button>

                        {isConfirmingDelete ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => handleDelete(profile.id)}
                              className="rounded-lg border border-red-500 bg-red-500 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-60"
                            >
                              {isDeleting ? 'Salvando...' : 'Confirmar Exclusão'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-lg border border-border px-2.5 py-1.5 text-xs font-bold"
                            >
                              Cancelar
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(profile.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-500/40 px-3 py-1.5 text-xs font-bold text-red-500 hover:bg-red-500/10"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Excluir
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={(event) => handleUpdate(event, profile.id)}
                      className="space-y-3"
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        <div className="lg:col-span-2">
                          <label className={labelClass} htmlFor={`edit-name-${profile.id}`}>
                            Nome *
                          </label>
                          <input
                            id={`edit-name-${profile.id}`}
                            name="name"
                            type="text"
                            required
                            defaultValue={profile.name}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass} htmlFor={`edit-cap-${profile.id}`}>
                            Capital Mín. (R$)
                          </label>
                          <input
                            id={`edit-cap-${profile.id}`}
                            name="minCapital"
                            type="text"
                            inputMode="decimal"
                            defaultValue={profile.minCapital}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass} htmlFor={`edit-time-${profile.id}`}>
                            Horas/Semana
                          </label>
                          <input
                            id={`edit-time-${profile.id}`}
                            name="minTimeHours"
                            type="number"
                            min={0}
                            step={1}
                            defaultValue={profile.minTimeHours}
                            className={inputClass}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className={labelClass} htmlFor={`edit-tech-${profile.id}`}>
                              Técnica
                            </label>
                            <select
                              id={`edit-tech-${profile.id}`}
                              name="techLevel"
                              defaultValue={profile.techLevel}
                              className={inputClass}
                            >
                              <option value="low">Baixo</option>
                              <option value="medium">Médio</option>
                              <option value="high">Alto</option>
                            </select>
                          </div>
                          <div>
                            <label className={labelClass} htmlFor={`edit-risk-${profile.id}`}>
                              Risco
                            </label>
                            <select
                              id={`edit-risk-${profile.id}`}
                              name="riskLevel"
                              defaultValue={profile.riskLevel}
                              className={inputClass}
                            >
                              <option value="low">Baixo</option>
                              <option value="medium">Médio</option>
                              <option value="high">Alto</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="rounded-lg border border-border px-4 py-2 text-xs font-bold hover:border-neon"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          disabled={isSaving}
                          className="rounded-lg border border-neon bg-neon px-5 py-2 text-xs font-bold text-black disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {isSaving ? 'Salvando...' : 'Salvar Perfil'}
                        </button>
                      </div>
                    </form>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section aria-label="Leads Recentes da Bússola" className="space-y-3">
        <div>
          <h2 className="font-playfair text-xl font-bold">Leads Recentes da Bússola</h2>
          <p className="text-xs opacity-70">
            Últimos {recentLeads.length} registros de um total de {totalLeads} respostas no quiz.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-background/60 text-[11px] uppercase tracking-wider opacity-70">
                <th className="px-4 py-3 font-bold">E-mail</th>
                <th className="px-4 py-3 font-bold">Data</th>
                <th className="px-4 py-3 font-bold">Perfil Calculado</th>
              </tr>
            </thead>
            <tbody>
              {recentLeads.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 py-6 text-center text-sm opacity-65">
                    Nenhum lead registrado no Quiz Bússola até o momento.
                  </td>
                </tr>
              ) : (
                recentLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-border/60 last:border-b-0">
                    <td className="px-4 py-3 font-medium">{lead.email}</td>
                    <td className="px-4 py-3 text-xs opacity-75">
                      {new Date(lead.createdAt).toLocaleString('pt-BR')}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <span className="rounded-full border border-neon/40 bg-neon/10 px-2.5 py-0.5 font-bold text-neon">
                        {formatProfileLabel(lead.calculatedProfile)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
