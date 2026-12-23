'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Layers,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  approvePartnerSuggestionAction,
  createPartnerProgramAction,
  markPartnerProgramVerifiedAction,
  rejectPartnerSuggestionAction,
  updatePartnerProgramFullAction,
  type AdminActionResult,
  type PartnerAdminProgram,
  type PartnerAdminSummary,
} from '@/actions/partner-programs';
import {
  buildSubProjectGoUrl,
  getDefaultSubProjectsForAdmin,
  type AdminSubProjectItem,
  type AdminSubProjectsConfig,
} from '@/lib/multi-project-programs';
import {
  COMMERCIAL_STATUSES,
  COMMERCIAL_STATUS_META,
  DEFAULT_PLACEMENT_SUBIDS,
  PARTNER_PLACEMENTS,
  buildProgramGoUrl,
  formatCommissionLabel,
  formatPlacementSubidsText,
  normalizeCommercialStatus,
  parsePlacementSubids,
  type CommercialStatus,
} from '@/lib/partner-commercial';
import {
  DEVICE_FILTER_OPTIONS,
  getProgramDeviceProfile,
  type ProgramDeviceKey,
} from '@/lib/partner-program-catalog';

type TopTab = 'cards' | 'pdfs' | 'suggestions';

type EditorSubTab = 'content' | 'partnership' | 'subprojects' | 'analytics';

type FilterMode =
  | 'all'
  | 'commercial'
  | 'affiliate_pilot'
  | 'sponsored_paid'
  | 'affiliate_active'
  | 'organic_unpaid'
  | 'beginner'
  | 'subprojects'
  | 'draft'
  | 'missing_affiliate';

type SuggestionItem = {
  id: string;
  name: string;
  websiteUrl: string | null;
  reason: string;
  createdAt?: Date | string;
};

type Props = {
  programs: PartnerAdminProgram[];
  summary: PartnerAdminSummary;
  suggestions: SuggestionItem[];
};

type ToastState =
  | { kind: 'success'; message: string; savedAt: string }
  | { kind: 'error'; message: string };

const DEVICE_LABEL_MAP: Record<ProgramDeviceKey, string> = {
  iphone: 'iPhone',
  android: 'Android',
  computador: 'Computador',
};

const EMPTY_SUB_PROJECTS: AdminSubProjectsConfig = {
  heading: '',
  cardHint: '',
  items: [],
};

const DEFAULT_SUBIDS_TEXT = formatPlacementSubidsText(DEFAULT_PLACEMENT_SUBIDS);

function toDateInputValue(value: Date | string | null | undefined): string {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

function formatSavedTime(savedAt: string): string {
  const parsed = new Date(savedAt);
  if (Number.isNaN(parsed.getTime())) return savedAt;
  return parsed.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function slugifyName(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function countWords(text: string): number {
  return text.trim().split(/\s+/u).filter(Boolean).length;
}

function toStringList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : [];
}

function resolveInitialSubProjects(program: PartnerAdminProgram): AdminSubProjectsConfig {
  if (program.subProjects && Array.isArray(program.subProjects.items)) {
    return {
      heading: program.subProjects.heading ?? '',
      cardHint: program.subProjects.cardHint ?? '',
      items: program.subProjects.items.map((item) => ({ ...item })),
    };
  }
  const fallback = getDefaultSubProjectsForAdmin(program.slug);
  return {
    heading: fallback.heading ?? '',
    cardHint: fallback.cardHint ?? '',
    items: (fallback.items ?? []).map((item) => ({ ...item })),
  };
}

function getSubProjectsCount(program: PartnerAdminProgram): number {
  if (program.subProjects && Array.isArray(program.subProjects.items)) {
    return program.subProjects.items.length;
  }
  return getDefaultSubProjectsForAdmin(program.slug).items.length;
}

function resolvePlacementSubidsText(raw: unknown): string {
  const parsed = parsePlacementSubids(raw);
  if (Object.keys(parsed).length > 0) {
    return formatPlacementSubidsText(parsed);
  }
  return DEFAULT_SUBIDS_TEXT;
}

function resolveInitialDevices(program: PartnerAdminProgram): {
  devices: ProgramDeviceKey[];
  iphonePriority: boolean;
} {
  const profile = program.deviceProfile ?? getProgramDeviceProfile(program.slug);
  return {
    devices: [...profile.devices],
    iphonePriority: Boolean(profile.iphonePriority),
  };
}

function createEmptySubProjectItem(slugPrefix: string, index: number): AdminSubProjectItem {
  const safeSlug = slugifyName(slugPrefix || 'item') || 'item';
  return {
    id: `${safeSlug}-${index + 1}`,
    summaryPtBr: '',
    payLabel: '',
    href: '',
    trackingId: `${safeSlug}-${index + 1}`,
    subid: '',
    shareUrl: '',
  };
}

type SubProjectsBuilderProps = {
  slug: string;
  value: AdminSubProjectsConfig;
  onChange: (next: AdminSubProjectsConfig) => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  keyPrefix: string;
};

function SubProjectsBuilder({
  slug,
  value,
  onChange,
  copiedKey,
  onCopy,
  keyPrefix,
}: SubProjectsBuilderProps) {
  function updateField(field: 'heading' | 'cardHint', nextValue: string) {
    onChange({ ...value, [field]: nextValue });
  }

  function updateItem(index: number, patch: Partial<AdminSubProjectItem>) {
    const nextItems = value.items.map((item, idx) => (idx === index ? { ...item, ...patch } : item));
    onChange({ ...value, items: nextItems });
  }

  function addItem() {
    const nextItems = [...value.items, createEmptySubProjectItem(slug, value.items.length)];
    onChange({ ...value, items: nextItems });
  }

  function removeItem(index: number) {
    onChange({ ...value, items: value.items.filter((_, idx) => idx !== index) });
  }

  function moveItem(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= value.items.length) return;
    const nextItems = [...value.items];
    const [moved] = nextItems.splice(index, 1);
    nextItems.splice(target, 0, moved);
    onChange({ ...value, items: nextItems });
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <label className="text-xs font-bold uppercase tracking-wide">
          Título do bloco na ficha
          <input
            type="text"
            value={value.heading}
            onChange={(event) => updateField('heading', event.target.value)}
            placeholder="Ex.: Projetos e frentes disponíveis"
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
          />
        </label>
        <label className="text-xs font-bold uppercase tracking-wide">
          Dica exibida no card
          <input
            type="text"
            value={value.cardHint}
            onChange={(event) => updateField('cardHint', event.target.value)}
            placeholder="Ex.: 4 frentes disponíveis neste programa"
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs opacity-75">
          {value.items.length} {value.items.length === 1 ? 'subtrabalho configurado' : 'subtrabalhos configurados'}.
        </p>
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1.5 rounded-lg border border-neon bg-neon/10 px-3 py-1.5 text-xs font-bold text-foreground hover:bg-neon hover:text-black"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Adicionar subtrabalho</span>
        </button>
      </div>

      {value.items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-background/40 p-4 text-center text-xs opacity-70">
          Nenhum subtrabalho configurado. Clique em &quot;Adicionar subtrabalho&quot; para cadastrar multi-links neste card.
        </div>
      ) : (
        <div className="space-y-3">
          {value.items.map((item, idx) => {
            const words = countWords(item.summaryPtBr);
            const trackedUrl = slug.trim() && item.id.trim()
              ? buildSubProjectGoUrl(slug.trim(), item.id.trim(), 'subprojeto')
              : '';
            const copyKey = `${keyPrefix}-sub-${idx}-${item.id}`;

            return (
              <div
                key={`${keyPrefix}-row-${idx}`}
                className="space-y-3 rounded-xl border border-border bg-background/70 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2">
                  <span className="text-xs font-bold text-neon">
                    Subtrabalho #{idx + 1}
                    {item.id ? ` (${item.id})` : ''}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveItem(idx, -1)}
                      className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-semibold hover:border-neon disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowUp className="h-3 w-3" aria-hidden="true" />
                      <span>Subir</span>
                    </button>
                    <button
                      type="button"
                      disabled={idx === value.items.length - 1}
                      onClick={() => moveItem(idx, 1)}
                      className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-semibold hover:border-neon disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowDown className="h-3 w-3" aria-hidden="true" />
                      <span>Descer</span>
                    </button>
                    <button
                      type="button"
                      disabled={!trackedUrl}
                      onClick={() => {
                        if (trackedUrl) onCopy(trackedUrl, copyKey);
                      }}
                      title={trackedUrl || 'Preencha o slug do card e o ID do subtrabalho'}
                      className="inline-flex items-center gap-1 rounded-md border border-neon/40 bg-neon/5 px-2 py-1 text-[11px] font-semibold hover:border-neon disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {copiedKey === copyKey ? (
                        <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span>{copiedKey === copyKey ? 'Copiado' : 'Copiar link rastreado'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(idx)}
                      className="inline-flex items-center gap-1 rounded-md border border-red-500/40 bg-red-500/10 px-2 py-1 text-[11px] font-semibold text-red-600 hover:bg-red-500/20 dark:text-red-300"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      <span>Remover</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <label className="text-[11px] font-bold uppercase tracking-wide">
                    ID
                    <input
                      type="text"
                      value={item.id}
                      onChange={(event) => updateItem(idx, { id: event.target.value })}
                      placeholder="ex.: aligner-coding"
                      className="mt-1 w-full rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-xs font-normal normal-case outline-none focus:border-neon"
                    />
                  </label>
                  <label className="text-[11px] font-bold uppercase tracking-wide md:col-span-2">
                    <span className="flex items-center justify-between gap-2">
                      <span>Resumo em PT-BR (máx. 7 palavras)</span>
                      <span className={`font-mono text-[10px] normal-case ${words > 7 ? 'text-red-500' : 'opacity-60'}`}>
                        {words}/7 palavras
                      </span>
                    </span>
                    <input
                      type="text"
                      value={item.summaryPtBr}
                      onChange={(event) => updateItem(idx, { summaryPtBr: event.target.value })}
                      placeholder="Avaliar textos e respostas em português"
                      className="mt-1 w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs font-normal normal-case outline-none focus:border-neon"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <label className="text-[11px] font-bold uppercase tracking-wide">
                    Valor / Pagamento
                    <input
                      type="text"
                      value={item.payLabel}
                      onChange={(event) => updateItem(idx, { payLabel: event.target.value })}
                      placeholder="US$ 15-40/hora"
                      className="mt-1 w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs font-normal normal-case outline-none focus:border-neon"
                    />
                  </label>
                  <label className="text-[11px] font-bold uppercase tracking-wide">
                    URL de destino
                    <input
                      type="text"
                      value={item.href}
                      onChange={(event) => updateItem(idx, { href: event.target.value })}
                      placeholder="https://..."
                      className="mt-1 w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs font-normal normal-case outline-none focus:border-neon"
                    />
                  </label>
                  <label className="text-[11px] font-bold uppercase tracking-wide">
                    SubID rastreável
                    <input
                      type="text"
                      value={item.subid ?? item.trackingId ?? ''}
                      onChange={(event) => updateItem(idx, {
                        subid: event.target.value,
                        trackingId: event.target.value,
                      })}
                      placeholder="ex.: aligner_pt"
                      className="mt-1 w-full rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-xs font-normal normal-case outline-none focus:border-neon"
                    />
                  </label>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

type CreateCardFormProps = {
  isSaving: boolean;
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  onCancel: () => void;
  onSubmitForm: (formData: FormData) => Promise<void>;
};

function CreateCardForm({
  isSaving,
  copiedKey,
  onCopy,
  onCancel,
  onSubmitForm,
}: CreateCardFormProps) {
  const [subTab, setSubTab] = useState<EditorSubTab>('content');
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [devices, setDevices] = useState<ProgramDeviceKey[]>(['iphone', 'android', 'computador']);
  const [iphonePriority, setIphonePriority] = useState(false);
  const [zeroInvestmentRequired, setZeroInvestmentRequired] = useState(true);
  const [isBeginnerRecommended, setIsBeginnerRecommended] = useState(false);
  const [placementSubidsText, setPlacementSubidsText] = useState(DEFAULT_SUBIDS_TEXT);
  const [subProjects, setSubProjects] = useState<AdminSubProjectsConfig>({ ...EMPTY_SUB_PROJECTS, items: [] });

  function toggleDevice(key: ProgramDeviceKey) {
    setDevices((prev) => (prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const deviceProfilePayload = devices.length > 0
      ? (iphonePriority ? { devices, iphonePriority: true } : { devices })
      : null;
    formData.set('zeroInvestmentRequired', String(zeroInvestmentRequired));
    formData.set('isBeginnerRecommended', String(isBeginnerRecommended));
    formData.set('deviceProfileJson', JSON.stringify(deviceProfilePayload));
    formData.set('subProjectsJson', JSON.stringify(subProjects));
    await onSubmitForm(formData);
  }

  const subTabs: Array<{ id: Exclude<EditorSubTab, 'analytics'>; label: string }> = [
    { id: 'content', label: 'Card & Conteúdo' },
    { id: 'partnership', label: 'Parceria & SubIDs' },
    { id: 'subprojects', label: `Subtrabalhos (${subProjects.items.length})` },
  ];

  return (
    <form
      noValidate
      onSubmit={(event) => { void handleSubmit(event); }}
      className="space-y-4 rounded-2xl border-2 border-neon/60 bg-surface p-5 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-neon">Novo Card</p>
          <h2 className="font-playfair text-2xl font-bold">Cadastrar oportunidade no catálogo</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving}
            className="rounded-lg border border-border px-3.5 py-2 text-xs font-bold hover:border-neon disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-neon px-4 py-2 text-xs font-bold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:text-slate-950"
          >
            {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Save className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{isSaving ? 'Salvando...' : 'Criar card'}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {subTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
              subTab === tab.id
                ? 'border-neon bg-neon text-white dark:text-slate-950'
                : 'border-border bg-background hover:border-neon'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <input type="hidden" name="subProjectsJson" value={JSON.stringify(subProjects)} />

      <div className={subTab === 'content' ? 'space-y-4' : 'hidden'}>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <label className="text-xs font-bold uppercase tracking-wide">
            Nome da plataforma *
            <input
              name="name"
              required
              value={name}
              onChange={(event) => {
                const nextName = event.target.value;
                setName(nextName);
                if (!slugTouched) {
                  setSlug(slugifyName(nextName));
                }
              }}
              placeholder="Ex.: Nova Plataforma IA"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Slug (URL) *
            <input
              name="slug"
              required
              value={slug}
              onChange={(event) => {
                setSlugTouched(true);
                setSlug(slugifyName(event.target.value));
              }}
              placeholder="nova-plataforma-ia"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Categoria *
            <input
              name="category"
              required
              defaultValue="IA & Dados"
              placeholder="Ex.: Pesquisas Remuneradas"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <label className="text-xs font-bold uppercase tracking-wide">
            Dificuldade
            <select
              name="difficulty"
              defaultValue="fácil"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            >
              <option value="fácil">Fácil</option>
              <option value="médio">Médio</option>
              <option value="difícil">Difícil</option>
            </select>
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Status
            <select
              name="status"
              defaultValue="published"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            >
              <option value="published">Publicado</option>
              <option value="draft">Rascunho</option>
            </select>
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Nota editorial (6 a 9)
            <input
              name="editorialRating"
              type="number"
              min="6"
              max="9"
              defaultValue={8}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Ganho médio / potencial
            <input
              name="earningPotential"
              placeholder="Ex.: R$ 150 a R$ 500/mês"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-background/60 p-3.5 md:grid-cols-2">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wide opacity-70">Sinais editoriais</p>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={zeroInvestmentRequired}
                onChange={(event) => setZeroInvestmentRequired(event.target.checked)}
                className="h-4 w-4 accent-neon"
              />
              <span>Sem investimento inicial</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={isBeginnerRecommended}
                onChange={(event) => setIsBeginnerRecommended(event.target.checked)}
                className="h-4 w-4 accent-neon"
              />
              <span>Melhor para Começar</span>
            </label>
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wide opacity-70">Dispositivos compatíveis</p>
            <div className="flex flex-wrap gap-3">
              {DEVICE_FILTER_OPTIONS.map((opt) => (
                <label key={opt.key} className="flex cursor-pointer items-center gap-1.5 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={devices.includes(opt.key)}
                    onChange={() => toggleDevice(opt.key)}
                    className="h-4 w-4 accent-neon"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
              <label className="flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-neon">
                <input
                  type="checkbox"
                  checked={iphonePriority}
                  onChange={(event) => setIphonePriority(event.target.checked)}
                  className="h-4 w-4 accent-neon"
                />
                <span>Prioridade iPhone</span>
              </label>
            </div>
          </div>
        </div>

        <label className="block text-xs font-bold uppercase tracking-wide">
          Descrição curta *
          <textarea
            name="shortDescription"
            required
            rows={2}
            placeholder="Resumo direto de 1 a 2 frases exibido no card."
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
          />
        </label>

        <label className="block text-xs font-bold uppercase tracking-wide">
          Descrição completa
          <textarea
            name="longDescription"
            rows={4}
            placeholder="Explicação completa de como funciona, como recebe e dicas práticas."
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
          />
        </label>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-xs font-bold uppercase tracking-wide">
            Tags (separadas por vírgula)
            <input
              name="tags"
              placeholder="pesquisas, dólar, celular, sem investimento"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Meios de pagamento (separados por vírgula)
            <input
              name="paymentMethods"
              placeholder="Pix, PayPal, Wise"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <label className="text-xs font-bold uppercase tracking-wide">
            Prós (1 por linha)
            <textarea
              name="pros"
              rows={3}
              placeholder="Cadastro gratuito&#10;Pagamento pontual"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Contras (1 por linha)
            <textarea
              name="cons"
              rows={3}
              placeholder="Vagas limitadas por região"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Requisitos (1 por linha)
            <textarea
              name="requirements"
              rows={3}
              placeholder="Ser maior de 18 anos&#10;Acesso à internet"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-xs font-bold uppercase tracking-wide">
            YouTube Video ID
            <input
              name="youtubeVideoId"
              placeholder="Ex.: dQw4w9WgXcQ"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            TikTok Video ID
            <input
              name="tiktokVideoId"
              placeholder="Ex.: 7391234567890123456"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>
      </div>

      <div className={subTab === 'partnership' ? 'space-y-4' : 'hidden'}>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-xs font-bold uppercase tracking-wide">
            Site oficial *
            <input
              name="websiteUrl"
              type="url"
              required
              placeholder="https://exemplo.com"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Link de afiliado (aceita {'{subid}'})
            <input
              name="affiliateUrl"
              type="text"
              placeholder="https://exemplo.com/r/{subid}"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-xs font-bold uppercase tracking-wide">
            Status comercial
            <select
              name="commercialStatus"
              defaultValue="organic_unpaid"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            >
              {COMMERCIAL_STATUSES.map((statusOption: CommercialStatus) => (
                <option key={statusOption} value={statusOption}>
                  {COMMERCIAL_STATUS_META[statusOption].label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Selo público
            <input
              name="commercialBadge"
              placeholder="Ex.: NKL Aprova ou Patrocinado Oficial"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          <label className="text-xs font-bold uppercase tracking-wide">
            Comissão
            <input
              name="commissionValue"
              placeholder="0.60"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Moeda
            <input
              name="commissionCurrency"
              placeholder="BRL / USD / EUR"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Modelo
            <input
              name="commissionModel"
              placeholder="CPL / CPA / Fixo"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Início piloto
            <input
              name="pilotStartsAt"
              type="date"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Fim piloto
            <input
              name="pilotEndsAt"
              type="date"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-xs font-bold uppercase tracking-wide">
            Benefício exclusivo do link NKL
            <input
              name="exclusiveBenefit"
              placeholder="Ex.: Bônus de boas-vindas no cadastro"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Aviso próximo ao CTA
            <input
              name="ctaHint"
              placeholder="Ex.: Confirme seu e-mail para liberar o acesso."
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-[0.35fr_0.65fr]">
          <label className="text-xs font-bold uppercase tracking-wide">
            Parâmetro SubID
            <input
              name="subidParamName"
              defaultValue="subid"
              placeholder="subid"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <div className="text-xs font-bold uppercase tracking-wide">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="create-placement-subids">
                SubIDs por posicionamento (7 padrão pré-preenchidos)
              </label>
              <button
                type="button"
                onClick={() => setPlacementSubidsText(DEFAULT_SUBIDS_TEXT)}
                className="inline-flex items-center gap-1 rounded-md border border-neon/50 bg-neon/10 px-2.5 py-1 text-[11px] font-semibold normal-case tracking-normal text-foreground hover:bg-neon/20"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Restaurar 7 SubIDs padrão</span>
              </button>
            </div>
            <textarea
              id="create-placement-subids"
              name="placementSubids"
              rows={7}
              value={placementSubidsText}
              onChange={(event) => setPlacementSubidsText(event.target.value)}
              placeholder={PARTNER_PLACEMENTS.slice(0, 3).map((p) => `${p.key}=${DEFAULT_PLACEMENT_SUBIDS[p.key]}`).join('\n')}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-xs font-normal normal-case outline-none focus:border-neon"
            />
          </div>
        </div>

        <label className="block text-xs font-bold uppercase tracking-wide">
          Observações comerciais internas
          <textarea
            name="commercialNotes"
            rows={2}
            placeholder="Condições combinadas, contato do gerente de parcerias..."
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
          />
        </label>
      </div>

      <div className={subTab === 'subprojects' ? 'space-y-4' : 'hidden'}>
        <SubProjectsBuilder
          slug={slug}
          value={subProjects}
          onChange={setSubProjects}
          copiedKey={copiedKey}
          onCopy={onCopy}
          keyPrefix="create-card"
        />
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          className="rounded-lg border border-border px-4 py-2 text-xs font-bold hover:border-neon disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-1.5 rounded-lg bg-neon px-5 py-2 text-xs font-bold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:text-slate-950"
        >
          {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Save className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>{isSaving ? 'Salvando...' : 'Criar card'}</span>
        </button>
      </div>
    </form>
  );
}

type ProgramEditorProps = {
  program: PartnerAdminProgram;
  isSaving: boolean;
  isVerifying: boolean;
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  onSave: (formData: FormData) => Promise<void>;
  onVerify: (id: string) => Promise<void>;
};

function ProgramFullEditor({
  program,
  isSaving,
  isVerifying,
  copiedKey,
  onCopy,
  onSave,
  onVerify,
}: ProgramEditorProps) {
  const [subTab, setSubTab] = useState<EditorSubTab>('content');
  const [slugDraft, setSlugDraft] = useState(program.slug);
  const initialDevices = useMemo(() => resolveInitialDevices(program), [program]);
  const [devices, setDevices] = useState<ProgramDeviceKey[]>(initialDevices.devices);
  const [iphonePriority, setIphonePriority] = useState(initialDevices.iphonePriority);
  const [zeroInvestmentRequired, setZeroInvestmentRequired] = useState(program.zeroInvestmentRequired ?? true);
  const [isBeginnerRecommended, setIsBeginnerRecommended] = useState(program.isBeginnerEffective);
  const [placementSubidsText, setPlacementSubidsText] = useState(() => resolvePlacementSubidsText(program.placementSubids));
  const [subProjects, setSubProjects] = useState<AdminSubProjectsConfig>(() => resolveInitialSubProjects(program));
  const commercialStatus = normalizeCommercialStatus(program.commercialStatus);

  function toggleDevice(key: ProgramDeviceKey) {
    setDevices((prev) => (prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const deviceProfilePayload = devices.length > 0
      ? (iphonePriority ? { devices, iphonePriority: true } : { devices })
      : null;
    formData.set('zeroInvestmentRequired', String(zeroInvestmentRequired));
    formData.set('isBeginnerRecommended', String(isBeginnerRecommended));
    formData.set('deviceProfileJson', JSON.stringify(deviceProfilePayload));
    formData.set('subProjectsJson', JSON.stringify(subProjects));
    await onSave(formData);
  }

  const subTabs: Array<{ id: EditorSubTab; label: string }> = [
    { id: 'content', label: 'Card & Conteúdo' },
    { id: 'partnership', label: 'Parceria & SubIDs' },
    { id: 'subprojects', label: `Subtrabalhos / Multi-Links (${subProjects.items.length})` },
    { id: 'analytics', label: `Cliques & Verificação (${program.totalClicks})` },
  ];

  return (
    <form
      noValidate
      onSubmit={(event) => { void handleSubmit(event); }}
      className="mt-5 space-y-4 border-t border-border pt-4"
    >
      <input type="hidden" name="id" value={program.id} />
      <input type="hidden" name="subProjectsJson" value={JSON.stringify(subProjects)} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {subTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                subTab === tab.id
                  ? 'border-neon bg-neon text-white dark:text-slate-950'
                  : 'border-border bg-background hover:border-neon'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-1.5 rounded-lg bg-neon px-4 py-2 text-xs font-bold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:text-slate-950"
        >
          {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Save className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>{isSaving ? 'Salvando...' : 'Salvar alterações'}</span>
        </button>
      </div>

      <div className={subTab === 'content' ? 'space-y-4' : 'hidden'}>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <label className="text-xs font-bold uppercase tracking-wide">
            Nome
            <input
              name="name"
              required
              defaultValue={program.name}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Slug
            <input
              name="slug"
              required
              value={slugDraft}
              onChange={(event) => setSlugDraft(event.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Categoria
            <input
              name="category"
              required
              defaultValue={program.category}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <label className="text-xs font-bold uppercase tracking-wide">
            Dificuldade
            <select
              name="difficulty"
              defaultValue={program.difficulty || 'fácil'}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            >
              <option value="fácil">Fácil</option>
              <option value="médio">Médio</option>
              <option value="difícil">Difícil</option>
            </select>
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Status
            <select
              name="status"
              defaultValue={program.status}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            >
              <option value="published">Publicado</option>
              <option value="draft">Rascunho</option>
            </select>
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Nota editorial (6 a 9)
            <input
              name="editorialRating"
              type="number"
              min="6"
              max="9"
              defaultValue={program.editorialRating}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Ganho médio / potencial
            <input
              name="earningPotential"
              defaultValue={program.earningPotential ?? ''}
              placeholder="Ex.: R$ 100 a R$ 400/mês"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-background/60 p-3.5 md:grid-cols-2">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wide opacity-70">Sinais editoriais</p>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={zeroInvestmentRequired}
                onChange={(event) => setZeroInvestmentRequired(event.target.checked)}
                className="h-4 w-4 accent-neon"
              />
              <span>Sem investimento inicial</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={isBeginnerRecommended}
                onChange={(event) => setIsBeginnerRecommended(event.target.checked)}
                className="h-4 w-4 accent-neon"
              />
              <span>Melhor para Começar</span>
            </label>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wide opacity-70">Dispositivos compatíveis</p>
            <div className="flex flex-wrap gap-3">
              {DEVICE_FILTER_OPTIONS.map((opt) => (
                <label key={opt.key} className="flex cursor-pointer items-center gap-1.5 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={devices.includes(opt.key)}
                    onChange={() => toggleDevice(opt.key)}
                    className="h-4 w-4 accent-neon"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
              <label className="flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-neon">
                <input
                  type="checkbox"
                  checked={iphonePriority}
                  onChange={(event) => setIphonePriority(event.target.checked)}
                  className="h-4 w-4 accent-neon"
                />
                <span>Prioridade iPhone</span>
              </label>
            </div>
          </div>
        </div>

        <label className="block text-xs font-bold uppercase tracking-wide">
          Descrição curta
          <textarea
            name="shortDescription"
            rows={2}
            defaultValue={program.shortDescription}
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
          />
        </label>

        <label className="block text-xs font-bold uppercase tracking-wide">
          Descrição completa
          <textarea
            name="longDescription"
            rows={4}
            defaultValue={program.longDescription}
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
          />
        </label>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-xs font-bold uppercase tracking-wide">
            Tags (separadas por vírgula)
            <input
              name="tags"
              defaultValue={toStringList(program.tags).join(', ')}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Meios de pagamento (separados por vírgula)
            <input
              name="paymentMethods"
              defaultValue={toStringList(program.paymentMethods).join(', ')}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <label className="text-xs font-bold uppercase tracking-wide">
            Prós (1 por linha)
            <textarea
              name="pros"
              rows={3}
              defaultValue={toStringList(program.pros).join('\n')}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Contras (1 por linha)
            <textarea
              name="cons"
              rows={3}
              defaultValue={toStringList(program.cons).join('\n')}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Requisitos (1 por linha)
            <textarea
              name="requirements"
              rows={3}
              defaultValue={toStringList(program.requirements).join('\n')}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-xs font-bold uppercase tracking-wide">
            YouTube Video ID
            <input
              name="youtubeVideoId"
              defaultValue={program.youtubeVideoId ?? ''}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            TikTok Video ID
            <input
              name="tiktokVideoId"
              defaultValue={program.tiktokVideoId ?? ''}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>
      </div>

      <div className={subTab === 'partnership' ? 'space-y-4' : 'hidden'}>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-xs font-bold uppercase tracking-wide">
            Site oficial
            <input
              name="websiteUrl"
              type="url"
              required
              defaultValue={program.websiteUrl}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Link de afiliado (aceita placeholder <code>{'{subid}'}</code>)
            <input
              name="affiliateUrl"
              type="text"
              defaultValue={program.affiliateUrl ?? ''}
              placeholder="https://... ou https://exemplo.com/rota/{subid}/pt_BR"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-xs font-bold uppercase tracking-wide">
            Status comercial
            <select
              name="commercialStatus"
              defaultValue={commercialStatus}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            >
              {COMMERCIAL_STATUSES.map((statusOption: CommercialStatus) => (
                <option key={statusOption} value={statusOption}>
                  {COMMERCIAL_STATUS_META[statusOption].label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Selo público
            <input
              name="commercialBadge"
              defaultValue={program.commercialBadge ?? ''}
              placeholder="Ex.: NKL Aprova ou Patrocinado Oficial"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          <label className="text-xs font-bold uppercase tracking-wide">
            Comissão
            <input
              name="commissionValue"
              defaultValue={program.commissionValue ?? ''}
              placeholder="0.60"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Moeda
            <input
              name="commissionCurrency"
              defaultValue={program.commissionCurrency ?? ''}
              placeholder="EUR / USD / BRL"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Modelo
            <input
              name="commissionModel"
              defaultValue={program.commissionModel ?? ''}
              placeholder="CPL DOI / CPA / Fixo"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Início piloto
            <input
              name="pilotStartsAt"
              type="date"
              defaultValue={toDateInputValue(program.pilotStartsAt)}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Fim piloto
            <input
              name="pilotEndsAt"
              type="date"
              defaultValue={toDateInputValue(program.pilotEndsAt)}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-xs font-bold uppercase tracking-wide">
            Benefício exclusivo do link NKL
            <input
              name="exclusiveBenefit"
              defaultValue={program.exclusiveBenefit ?? ''}
              placeholder="+1.200 pontos de boas-vindas no cadastro..."
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wide">
            Aviso próximo ao CTA
            <input
              name="ctaHint"
              defaultValue={program.ctaHint ?? ''}
              placeholder="Importante: confirme seu e-mail para liberar o bônus."
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-[0.35fr_0.65fr]">
          <label className="text-xs font-bold uppercase tracking-wide">
            Parâmetro SubID
            <input
              name="subidParamName"
              defaultValue={program.subidParamName || 'subid'}
              placeholder="subid"
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm font-normal normal-case outline-none focus:border-neon"
            />
          </label>
          <div className="text-xs font-bold uppercase tracking-wide">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor={`placement-subids-${program.id}`}>
                SubIDs por posicionamento (1 por linha: placement=subid)
              </label>
              <button
                type="button"
                onClick={() => setPlacementSubidsText(DEFAULT_SUBIDS_TEXT)}
                className="inline-flex items-center gap-1 rounded-md border border-neon/50 bg-neon/10 px-2.5 py-1 text-[11px] font-semibold normal-case tracking-normal text-foreground hover:bg-neon/20"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Restaurar 7 SubIDs padrão</span>
              </button>
            </div>
            <textarea
              id={`placement-subids-${program.id}`}
              name="placementSubids"
              rows={7}
              value={placementSubidsText}
              onChange={(event) => setPlacementSubidsText(event.target.value)}
              placeholder={PARTNER_PLACEMENTS.slice(0, 3).map((p) => `${p.key}=${DEFAULT_PLACEMENT_SUBIDS[p.key]}`).join('\n')}
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-xs font-normal normal-case outline-none focus:border-neon"
            />
          </div>
        </div>

        <label className="block text-xs font-bold uppercase tracking-wide">
          Observações comerciais internas
          <textarea
            name="commercialNotes"
            rows={2}
            defaultValue={program.commercialNotes ?? ''}
            placeholder="Condições combinadas, contato do gerente de parcerias, observações do piloto..."
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case outline-none focus:border-neon"
          />
        </label>
      </div>

      <div className={subTab === 'subprojects' ? 'space-y-4' : 'hidden'}>
        <SubProjectsBuilder
          slug={slugDraft}
          value={subProjects}
          onChange={setSubProjects}
          copiedKey={copiedKey}
          onCopy={onCopy}
          keyPrefix={program.id}
        />
      </div>

      <div className={subTab === 'analytics' ? 'space-y-4' : 'hidden'}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-border bg-background/70 p-3">
            <p className="text-[11px] font-bold uppercase opacity-60">Cliques 30d</p>
            <p className="mt-1 text-2xl font-extrabold text-neon">{program.clicks30d}</p>
          </div>
          <div className="rounded-xl border border-border bg-background/70 p-3">
            <p className="text-[11px] font-bold uppercase opacity-60">Cliques totais</p>
            <p className="mt-1 text-2xl font-extrabold">{program.totalClicks}</p>
          </div>
          <div className="rounded-xl border border-border bg-background/70 p-3">
            <p className="text-[11px] font-bold uppercase opacity-60">Avaliações</p>
            <p className="mt-1 text-2xl font-extrabold">{program.reviewCount}</p>
          </div>
          <div className="rounded-xl border border-border bg-background/70 p-3">
            <p className="text-[11px] font-bold uppercase opacity-60">Verificação</p>
            <p className="mt-1 text-sm font-bold">
              {program.lastVerifiedAt
                ? new Date(program.lastVerifiedAt).toLocaleDateString('pt-BR')
                : 'Pendente'}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wide opacity-75">
            Breakdown por posicionamento / SubID
          </h3>
          {program.clicksByPlacement.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border bg-background/40 p-4 text-xs opacity-70">
              Nenhum clique de saída registrado para este programa até o momento.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-background/80 uppercase tracking-wide opacity-70">
                  <tr>
                    <th className="px-3 py-2 font-bold">Posicionamento</th>
                    <th className="px-3 py-2 font-bold">SubID</th>
                    <th className="px-3 py-2 text-right font-bold">30 dias</th>
                    <th className="px-3 py-2 text-right font-bold">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {program.clicksByPlacement.map((stat) => (
                    <tr key={`${stat.placement}-${stat.subid ?? 'none'}`} className="bg-surface/60">
                      <td className="px-3 py-2 font-semibold">{stat.placement}</td>
                      <td className="px-3 py-2 font-mono opacity-80">{stat.subid ?? '-'}</td>
                      <td className="px-3 py-2 text-right font-bold text-neon">{stat.clicks30d}</td>
                      <td className="px-3 py-2 text-right font-bold">{stat.totalClicks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background/60 p-3.5 text-xs">
          <p className="opacity-75">
            {program.lastVerifiedAt
              ? `Última verificação editorial em ${new Date(program.lastVerifiedAt).toLocaleDateString('pt-BR')}.`
              : 'Este card ainda não possui data de verificação editorial.'}
          </p>
          <button
            type="button"
            disabled={isVerifying}
            onClick={() => { void onVerify(program.id); }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neon px-3.5 py-2 font-bold text-neon hover:bg-neon hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isVerifying ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{isVerifying ? 'Salvando...' : 'Marcar verificado hoje'}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
        <p className="text-[11px] opacity-65">
          As alterações das 4 abas internas são salvas juntas ao clicar em Salvar alterações.
        </p>
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-1.5 rounded-lg bg-neon px-5 py-2.5 text-xs font-bold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:text-slate-950"
        >
          {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Save className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>{isSaving ? 'Salvando...' : 'Salvar alterações'}</span>
        </button>
      </div>
    </form>
  );
}

export function PartnerCommercialManager({ programs, summary, suggestions }: Props) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TopTab>('cards');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [query, setQuery] = useState('');
  const [pdfQuery, setPdfQuery] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(() => {
    const pilot = programs.find((p) => p.commercialStatus === 'affiliate_pilot');
    return pilot?.id ?? null;
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [pendingKey, setPendingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showResultToast = useCallback((result: AdminActionResult) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }

    if (result.ok) {
      setToast({
        kind: 'success',
        message: result.message,
        savedAt: result.savedAt,
      });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, 6500);
    } else {
      setToast({
        kind: 'error',
        message: result.error,
      });
    }
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const copyTrackingUrl = useCallback(async (url: string, key: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setToast({
        kind: 'error',
        message: 'Não foi possível copiar o link automaticamente neste navegador.',
      });
    }
  }, []);

  const handleCreate = useCallback(async (formData: FormData) => {
    setPendingKey('create');
    try {
      const result = await createPartnerProgramAction(formData);
      showResultToast(result);
      if (result.ok) {
        setIsCreateOpen(false);
        if (result.programId) {
          setExpandedId(result.programId);
        }
        router.refresh();
      }
    } catch (error) {
      showResultToast({
        ok: false,
        error: error instanceof Error ? error.message : 'Erro inesperado ao criar card.',
      });
    } finally {
      setPendingKey(null);
    }
  }, [router, showResultToast]);

  const handleUpdate = useCallback(async (programId: string, formData: FormData) => {
    setPendingKey(`save:${programId}`);
    try {
      const result = await updatePartnerProgramFullAction(formData);
      showResultToast(result);
      if (result.ok) {
        router.refresh();
      }
    } catch (error) {
      showResultToast({
        ok: false,
        error: error instanceof Error ? error.message : 'Erro inesperado ao salvar alterações.',
      });
    } finally {
      setPendingKey(null);
    }
  }, [router, showResultToast]);

  const handleVerify = useCallback(async (programId: string) => {
    setPendingKey(`verify:${programId}`);
    try {
      const result = await markPartnerProgramVerifiedAction(programId);
      showResultToast(result);
      if (result.ok) {
        router.refresh();
      }
    } catch (error) {
      showResultToast({
        ok: false,
        error: error instanceof Error ? error.message : 'Erro inesperado ao verificar card.',
      });
    } finally {
      setPendingKey(null);
    }
  }, [router, showResultToast]);

  const handleApproveSuggestion = useCallback(async (id: string) => {
    setPendingKey(`approve:${id}`);
    try {
      const result = await approvePartnerSuggestionAction(id);
      showResultToast(result);
      if (result.ok) {
        router.refresh();
      }
    } catch (error) {
      showResultToast({
        ok: false,
        error: error instanceof Error ? error.message : 'Erro inesperado ao aprovar sugestão.',
      });
    } finally {
      setPendingKey(null);
    }
  }, [router, showResultToast]);

  const handleRejectSuggestion = useCallback(async (id: string) => {
    setPendingKey(`reject:${id}`);
    try {
      const result = await rejectPartnerSuggestionAction(id);
      showResultToast(result);
      if (result.ok) {
        router.refresh();
      }
    } catch (error) {
      showResultToast({
        ok: false,
        error: error instanceof Error ? error.message : 'Erro inesperado ao arquivar sugestão.',
      });
    } finally {
      setPendingKey(null);
    }
  }, [router, showResultToast]);

  const beginnerCount = useMemo(
    () => programs.filter((program) => program.isBeginnerEffective).length,
    [programs],
  );
  const subProjectsProgramCount = useMemo(
    () => programs.filter((program) => getSubProjectsCount(program) > 0).length,
    [programs],
  );
  const draftCount = useMemo(
    () => programs.filter((program) => program.status === 'draft').length,
    [programs],
  );

  const filteredPrograms = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('pt-BR');
    return programs
      .filter((program) => {
        const status = normalizeCommercialStatus(program.commercialStatus);
        if (filter === 'commercial' && status === 'organic_unpaid') return false;
        if (filter === 'affiliate_pilot' && status !== 'affiliate_pilot') return false;
        if (filter === 'sponsored_paid' && status !== 'sponsored_paid') return false;
        if (filter === 'affiliate_active' && status !== 'affiliate_active') return false;
        if (filter === 'organic_unpaid' && status !== 'organic_unpaid') return false;
        if (filter === 'beginner' && !program.isBeginnerEffective) return false;
        if (filter === 'subprojects' && getSubProjectsCount(program) === 0) return false;
        if (filter === 'draft' && program.status !== 'draft') return false;
        if (filter === 'missing_affiliate' && Boolean(program.affiliateUrl)) return false;

        if (!normalizedQuery) return true;
        return (
          program.name.toLocaleLowerCase('pt-BR').includes(normalizedQuery)
          || program.slug.toLocaleLowerCase('pt-BR').includes(normalizedQuery)
          || program.category.toLocaleLowerCase('pt-BR').includes(normalizedQuery)
        );
      })
      .sort((left, right) => {
        const leftMeta = COMMERCIAL_STATUS_META[normalizeCommercialStatus(left.commercialStatus)];
        const rightMeta = COMMERCIAL_STATUS_META[normalizeCommercialStatus(right.commercialStatus)];
        if (leftMeta.priority !== rightMeta.priority) return leftMeta.priority - rightMeta.priority;
        if (right.clicks30d !== left.clicks30d) return right.clicks30d - left.clicks30d;
        return left.name.localeCompare(right.name, 'pt-BR');
      });
  }, [filter, programs, query]);

  const pdfPrograms = useMemo(() => {
    const normalized = pdfQuery.trim().toLocaleLowerCase('pt-BR');
    return [...programs]
      .filter((program) => {
        if (!normalized) return true;
        return (
          program.name.toLocaleLowerCase('pt-BR').includes(normalized)
          || program.slug.toLocaleLowerCase('pt-BR').includes(normalized)
          || program.category.toLocaleLowerCase('pt-BR').includes(normalized)
        );
      })
      .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  }, [pdfQuery, programs]);

  const filterButtons: Array<{ id: FilterMode; label: string; count: number }> = [
    { id: 'all', label: 'Todas', count: summary.totalPrograms },
    { id: 'commercial', label: 'Comercial / Pagando', count: summary.commercialCount },
    { id: 'affiliate_pilot', label: 'Piloto 30d', count: summary.pilotCount },
    { id: 'sponsored_paid', label: 'Patrocinada', count: summary.sponsoredCount },
    { id: 'affiliate_active', label: 'Afiliado Ativo', count: summary.affiliateActiveCount },
    { id: 'organic_unpaid', label: 'Orgânica', count: summary.organicCount },
    { id: 'beginner', label: 'Melhor para Começar', count: beginnerCount },
    { id: 'subprojects', label: 'Com Subtrabalhos', count: subProjectsProgramCount },
    { id: 'draft', label: 'Rascunhos', count: draftCount },
    { id: 'missing_affiliate', label: 'Sem Afiliado', count: summary.missingAffiliateCount },
  ];

  const topTabs: Array<{ id: TopTab; label: string }> = [
    { id: 'cards', label: `Cards & Oportunidades (${programs.length})` },
    { id: 'pdfs', label: 'Central de PDFs & Links' },
    { id: 'suggestions', label: `Sugestões Pendentes (${suggestions.length})` },
  ];

  return (
    <div className="space-y-6">
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-4 top-24 z-50 flex max-w-md items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-2xl backdrop-blur ${
            toast.kind === 'success'
              ? 'border-emerald-500/60 bg-emerald-50/95 text-emerald-950 dark:bg-emerald-950/95 dark:text-emerald-100'
              : 'border-red-500/60 bg-red-50/95 text-red-950 dark:bg-red-950/95 dark:text-red-100'
          }`}
        >
          {toast.kind === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
          )}
          <div className="min-w-0 flex-1">
            <p className="font-bold leading-snug">{toast.message}</p>
            {toast.kind === 'success' && (
              <p className="mt-0.5 text-[11px] opacity-80">
                Salvo às {formatSavedTime(toast.savedAt)}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Fechar aviso"
            className="rounded-md p-0.5 opacity-70 hover:opacity-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider opacity-60">Total catalogadas</p>
          <p className="mt-1 font-playfair text-3xl font-bold">{summary.totalPrograms}</p>
        </div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            Pagando / Parceria
          </p>
          <p className="mt-1 font-playfair text-3xl font-bold text-emerald-700 dark:text-emerald-300">
            {summary.commercialCount}
          </p>
        </div>
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            Sem acordo (Orgânica)
          </p>
          <p className="mt-1 font-playfair text-3xl font-bold text-amber-700 dark:text-amber-300">
            {summary.organicCount}
          </p>
        </div>
        <div className="rounded-xl border border-neon/40 bg-surface p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider opacity-60">Cliques (30 dias)</p>
          <p className="mt-1 font-playfair text-3xl font-bold text-neon">{summary.totalClicks30d}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider opacity-60">Cliques totais</p>
          <p className="mt-1 font-playfair text-3xl font-bold">{summary.totalClicksAll}</p>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Seções de gestão de programas"
        className="flex flex-wrap gap-2 border-b border-border pb-3"
      >
        {topTabs.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl border px-4 py-2 text-sm font-bold transition-colors ${
                isSelected
                  ? 'border-neon bg-neon text-white dark:text-slate-950'
                  : 'border-border bg-surface text-foreground/80 hover:border-neon hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'cards' && (
        <div className="space-y-5">
          <div className="space-y-3 rounded-2xl border border-border bg-surface p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Filtrar empresa por nome, slug ou categoria..."
                  className="min-h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm outline-none focus:border-neon"
                />
              </div>
              <button
                type="button"
                onClick={() => setIsCreateOpen((prev) => !prev)}
                className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-neon px-4 py-2 text-sm font-bold text-white hover:opacity-90 dark:text-slate-950"
              >
                {isCreateOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                <span>{isCreateOpen ? 'Fechar novo card' : 'Novo Card'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {filterButtons.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                    filter === btn.id
                      ? 'border-neon bg-neon text-white dark:text-slate-950'
                      : 'border-border bg-background/70 hover:border-neon'
                  }`}
                >
                  {btn.label} ({btn.count})
                </button>
              ))}
            </div>
          </div>

          {isCreateOpen && (
            <CreateCardForm
              isSaving={pendingKey === 'create'}
              copiedKey={copiedKey}
              onCopy={(url, key) => { void copyTrackingUrl(url, key); }}
              onCancel={() => setIsCreateOpen(false)}
              onSubmitForm={handleCreate}
            />
          )}

          <section className="space-y-4">
            {filteredPrograms.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm opacity-70">
                Nenhum card encontrado com os filtros atuais.
              </div>
            ) : filteredPrograms.map((program) => {
              const commercialStatus = normalizeCommercialStatus(program.commercialStatus);
              const meta = COMMERCIAL_STATUS_META[commercialStatus];
              const commissionLabel = formatCommissionLabel({
                commissionValue: program.commissionValue,
                commissionCurrency: program.commissionCurrency,
                commissionModel: program.commissionModel,
              });
              const isExpanded = expandedId === program.id;
              const subLinksCount = getSubProjectsCount(program);
              const profile = program.deviceProfile ?? getProgramDeviceProfile(program.slug);

              return (
                <article
                  key={program.id}
                  className={`rounded-2xl border p-5 transition-colors ${meta.cardBorderClass}`}
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}>
                          {meta.label}
                        </span>
                        {program.isBeginnerEffective && (
                          <span className="inline-flex rounded-full border border-emerald-500/50 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                            Melhor para Começar
                          </span>
                        )}
                        {program.status === 'draft' && (
                          <span className="inline-flex rounded-full border border-amber-500/50 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                            Rascunho
                          </span>
                        )}
                        {subLinksCount > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-neon/40 bg-neon/10 px-2.5 py-0.5 text-[11px] font-bold text-foreground dark:text-neon">
                            <Layers className="h-3 w-3" aria-hidden="true" />
                            <span>Sub-links: {subLinksCount}</span>
                          </span>
                        )}
                        {program.commercialBadge && (
                          <span className="inline-flex rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold">
                            Selo: {program.commercialBadge}
                          </span>
                        )}
                        {!program.affiliateUrl && (
                          <span className="inline-flex rounded-full border border-red-500/40 bg-red-500/10 px-2.5 py-0.5 text-[11px] font-bold text-red-600 dark:text-red-400">
                            Sem afiliado
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-baseline gap-2">
                        <h2 className="font-playfair text-2xl font-bold">{program.name}</h2>
                        <code className="rounded bg-background px-2 py-0.5 text-xs opacity-70">{program.slug}</code>
                        <Link
                          href={`/programas/${program.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-neon hover:underline"
                        >
                          <span>Ver ficha pública</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>

                      <p className="text-xs opacity-75">
                        {program.category} · Nota {program.editorialRating}/10 · {program.reviewCount} avaliações
                        {` · Dispositivos: ${profile.devices.map((key) => DEVICE_LABEL_MAP[key]).join(', ')}`}
                        {profile.iphonePriority ? ' (Prioridade iPhone)' : ''}
                        {commissionLabel ? ` · Acordo: ${commissionLabel}` : ''}
                        {program.pilotEndsAt ? ` · Fim do piloto: ${new Date(program.pilotEndsAt).toLocaleDateString('pt-BR')}` : ''}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="rounded-xl border border-border bg-background/80 px-3.5 py-2 text-center">
                        <span className="block text-[10px] font-bold uppercase opacity-60">Cliques 30d</span>
                        <span className="text-lg font-extrabold text-neon">{program.clicks30d}</span>
                      </div>
                      <div className="rounded-xl border border-border bg-background/80 px-3.5 py-2 text-center">
                        <span className="block text-[10px] font-bold uppercase opacity-60">Total</span>
                        <span className="text-lg font-extrabold">{program.totalClicks}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : program.id)}
                        className="rounded-xl border border-neon px-4 py-2 text-xs font-bold text-neon transition-colors hover:bg-neon hover:text-black"
                      >
                        {isExpanded ? 'Fechar edição' : 'Editar card'}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <ProgramFullEditor
                      key={`${program.id}-${String(program.updatedAt ?? '')}`}
                      program={program}
                      isSaving={pendingKey === `save:${program.id}`}
                      isVerifying={pendingKey === `verify:${program.id}`}
                      copiedKey={copiedKey}
                      onCopy={(url, key) => { void copyTrackingUrl(url, key); }}
                      onSave={(formData) => handleUpdate(program.id, formData)}
                      onVerify={handleVerify}
                    />
                  )}
                </article>
              );
            })}
          </section>
        </div>
      )}

      {activeTab === 'pdfs' && (
        <section className="space-y-4">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl space-y-1.5">
                <h2 className="font-playfair text-2xl font-bold">Central de PDFs & Links Rastreáveis</h2>
                <p className="text-sm leading-relaxed opacity-80">
                  Estes links permanentes redirecionam pelo Portal NKL (<code>/api/programs/go/&lt;slug&gt;</code>) aplicando os SubIDs configurados. Use-os ao montar PDFs gratuitos ou pagos futuros: quando ativar ou trocar um link de afiliado aqui no admin, os PDFs já publicados passam a direcionar para o novo link automaticamente.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/guias/guia-renda-extra-nkl.pdf"
                  target="_blank"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-neon bg-neon/10 px-3.5 py-2 text-xs font-bold text-foreground hover:bg-neon hover:text-black"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Abrir Guia PDF</span>
                </Link>
                <Link
                  href="/guias/renda-extra"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-bold hover:border-neon"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Página /guias/renda-extra</span>
                </Link>
              </div>
            </div>

            <div className="relative mt-4">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" aria-hidden="true" />
              <input
                type="search"
                value={pdfQuery}
                onChange={(event) => setPdfQuery(event.target.value)}
                placeholder="Buscar plataforma para copiar links de PDF ou ficha..."
                className="min-h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm outline-none focus:border-neon"
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
            <table className="w-full min-w-[720px] text-left text-xs">
              <thead className="border-b border-border bg-background/70 uppercase tracking-wider opacity-70">
                <tr>
                  <th className="px-4 py-3 font-bold">Plataforma</th>
                  <th className="px-4 py-3 font-bold">PDF Grátis (whatsapp_pdf)</th>
                  <th className="px-4 py-3 font-bold">PDF Pago (paid_pdf)</th>
                  <th className="px-4 py-3 font-bold">Catálogo / Ficha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {pdfPrograms.map((program) => {
                  const freeUrl = buildProgramGoUrl(program.slug, 'whatsapp_pdf');
                  const paidUrl = buildProgramGoUrl(program.slug, 'paid_pdf');
                  const catalogUrl = buildProgramGoUrl(program.slug, 'renda_extra_ficha');
                  const freeKey = `pdf-free-${program.id}`;
                  const paidKey = `pdf-paid-${program.id}`;
                  const catKey = `pdf-cat-${program.id}`;

                  return (
                    <tr key={program.id} className="hover:bg-background/40">
                      <td className="px-4 py-3">
                        <p className="font-bold text-foreground">{program.name}</p>
                        <p className="font-mono text-[11px] opacity-60">{program.slug}</p>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => { void copyTrackingUrl(freeUrl, freeKey); }}
                          title={freeUrl}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-neon/40 bg-neon/5 px-3 py-1.5 font-semibold hover:border-neon"
                        >
                          {copiedKey === freeKey ? (
                            <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{copiedKey === freeKey ? 'Copiado' : 'Copiar link'}</span>
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => { void copyTrackingUrl(paidUrl, paidKey); }}
                          title={paidUrl}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/5 px-3 py-1.5 font-semibold hover:border-emerald-500"
                        >
                          {copiedKey === paidKey ? (
                            <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{copiedKey === paidKey ? 'Copiado' : 'Copiar link'}</span>
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => { void copyTrackingUrl(catalogUrl, catKey); }}
                            title={catalogUrl}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 font-semibold hover:border-neon"
                          >
                            {copiedKey === catKey ? (
                              <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{copiedKey === catKey ? 'Copiado' : 'Copiar Go URL'}</span>
                          </button>
                          <Link
                            href={`/programas/${program.slug}`}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-neon hover:underline"
                          >
                            <span>Ficha</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeTab === 'suggestions' && (
        <section className="space-y-4">
          {suggestions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center text-sm opacity-70">
              Nenhuma sugestão aguardando análise.
            </div>
          ) : suggestions.map((suggestion) => {
            const approving = pendingKey === `approve:${suggestion.id}`;
            const rejecting = pendingKey === `reject:${suggestion.id}`;
            const busy = approving || rejecting;

            return (
              <article key={suggestion.id} className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <h3 className="font-playfair text-xl font-bold">{suggestion.name}</h3>
                    {suggestion.websiteUrl && (
                      <a
                        href={suggestion.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-neon hover:underline"
                      >
                        <span>{suggestion.websiteUrl}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  {suggestion.createdAt && (
                    <span className="shrink-0 text-xs opacity-60">
                      Enviada em {new Date(suggestion.createdAt).toLocaleDateString('pt-BR')}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed opacity-80">{suggestion.reason}</p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => { void handleApproveSuggestion(suggestion.id); }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-neon px-4 py-2 text-sm font-bold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:text-slate-950"
                  >
                    {approving && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
                    <span>{approving ? 'Salvando...' : 'Marcar analisada'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => { void handleRejectSuggestion(suggestion.id); }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/50 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:text-red-400"
                  >
                    {rejecting && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
                    <span>{rejecting ? 'Salvando...' : 'Arquivar'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
