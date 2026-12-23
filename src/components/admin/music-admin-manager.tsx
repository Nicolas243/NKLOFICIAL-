'use client';

import { useMemo, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, ChevronDown, ChevronUp, ExternalLink, Plus, Search, XCircle } from 'lucide-react';
import {
  createStringCatalogAction,
  updateBusinessDirectoryAdminAction,
  updateStringCatalogAction,
  type AdminBusinessDirectoryItem,
  type AdminStringItem,
  type MusicAdminActionResult,
} from '@/actions/admin-music';
import { normalizeStringCoreCategory, type CanonicalStringCore } from '@/lib/music-sound-charts-data';

type TabId = 'cordas' | 'diretorio';

type Props = {
  strings: AdminStringItem[];
  directories: AdminBusinessDirectoryItem[];
};

const CANONICAL_CORES: readonly CanonicalStringCore[] = [
  'Sintético',
  'Aço',
  'Aço Trançado',
  'Tripa Natural',
  'Híbrido (Aço / Sintético)',
];

const QUICK_LINKS = [
  { label: 'Parceria Lojas', href: '/musica/parceria-lojas' },
  { label: 'Contrato Parceria', href: '/musica/parceria-lojas/contrato' },
  { label: 'Guia de Cordas', href: '/guia-de-cordas' },
  { label: 'Catálogo Público', href: '/catalogo' },
  { label: 'PDF Guia Violino', href: '/guias/guia-violino-cordas-breus-cavaletes-nkl.pdf' },
] as const;

type ToastState = {
  type: 'success' | 'error';
  text: string;
  savedAt?: string;
} | null;

const inputClass =
  'min-h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-neon';
const labelClass = 'mb-1 block text-[11px] font-bold uppercase tracking-wider opacity-70';

function StringEditorFields({ item }: { item?: AdminStringItem }) {
  const defaultCore = item ? normalizeStringCoreCategory(item.coreMaterial) : 'Sintético';
  const links = item?.affiliateLinks ?? {};

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor={`name-${item?.id ?? 'new'}`}>
            Nome da Corda *
          </label>
          <input
            id={`name-${item?.id ?? 'new'}`}
            name="name"
            type="text"
            required
            defaultValue={item?.name ?? ''}
            placeholder="Ex.: Thomastik Dominant Violino 4/4"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`core-${item?.id ?? 'new'}`}>
            Núcleo Canônico *
          </label>
          <select
            id={`core-${item?.id ?? 'new'}`}
            name="coreMaterial"
            defaultValue={defaultCore}
            className={inputClass}
          >
            {CANONICAL_CORES.map((core) => (
              <option key={core} value={core}>
                {core}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor={`quality-${item?.id ?? 'new'}`}>
            Nível de Qualidade *
          </label>
          <input
            id={`quality-${item?.id ?? 'new'}`}
            name="qualityLevel"
            type="text"
            required
            defaultValue={item?.qualityLevel ?? ''}
            placeholder="Ex.: Profissional"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className={labelClass} htmlFor={`projection-${item?.id ?? 'new'}`}>
            Projeção *
          </label>
          <input
            id={`projection-${item?.id ?? 'new'}`}
            name="projection"
            type="text"
            required
            defaultValue={item?.projection ?? ''}
            placeholder="Ex.: Alta"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`soundColor-${item?.id ?? 'new'}`}>
            Cor Sonora *
          </label>
          <input
            id={`soundColor-${item?.id ?? 'new'}`}
            name="soundColor"
            type="text"
            required
            defaultValue={item?.soundColor ?? ''}
            placeholder="Ex.: W: 60 | F: 55"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`responseSpeed-${item?.id ?? 'new'}`}>
            Resposta
          </label>
          <input
            id={`responseSpeed-${item?.id ?? 'new'}`}
            name="responseSpeed"
            type="text"
            defaultValue={item?.responseSpeed ?? ''}
            placeholder="Ex.: Rápida"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`durability-${item?.id ?? 'new'}`}>
            Durabilidade
          </label>
          <input
            id={`durability-${item?.id ?? 'new'}`}
            name="durability"
            type="text"
            defaultValue={item?.durability ?? ''}
            placeholder="Ex.: Alta"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className={labelClass} htmlFor={`priceMin-${item?.id ?? 'new'}`}>
            Preço Mínimo (R$)
          </label>
          <input
            id={`priceMin-${item?.id ?? 'new'}`}
            name="priceMin"
            type="text"
            inputMode="decimal"
            defaultValue={item?.priceMin ?? ''}
            placeholder="0.00"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`priceMax-${item?.id ?? 'new'}`}>
            Preço Máximo (R$)
          </label>
          <input
            id={`priceMax-${item?.id ?? 'new'}`}
            name="priceMax"
            type="text"
            inputMode="decimal"
            defaultValue={item?.priceMax ?? ''}
            placeholder="0.00"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`realPrice-${item?.id ?? 'new'}`}>
            Preço Real Referência (R$)
          </label>
          <input
            id={`realPrice-${item?.id ?? 'new'}`}
            name="realPrice"
            type="text"
            inputMode="decimal"
            defaultValue={item?.realPrice ?? ''}
            placeholder="0.00"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className={labelClass} htmlFor={`climate-${item?.id ?? 'new'}`}>
            Sensib. Climática
          </label>
          <input
            id={`climate-${item?.id ?? 'new'}`}
            name="climateSensitivity"
            type="text"
            defaultValue={item?.climateSensitivity ?? ''}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`coating-${item?.id ?? 'new'}`}>
            Revestimento
          </label>
          <input
            id={`coating-${item?.id ?? 'new'}`}
            name="coating"
            type="text"
            defaultValue={item?.coating ?? ''}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`env-${item?.id ?? 'new'}`}>
            Ambiente
          </label>
          <input
            id={`env-${item?.id ?? 'new'}`}
            name="environment"
            type="text"
            defaultValue={item?.environment ?? ''}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`fixation-${item?.id ?? 'new'}`}>
            Fixação
          </label>
          <input
            id={`fixation-${item?.id ?? 'new'}`}
            name="fixation"
            type="text"
            defaultValue={item?.fixation ?? ''}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`arc-${item?.id ?? 'new'}`}>
            Tolerância Arco
          </label>
          <input
            id={`arc-${item?.id ?? 'new'}`}
            name="arcTolerance"
            type="text"
            defaultValue={item?.arcTolerance ?? ''}
            className={inputClass}
          />
        </div>
      </div>

      <div className="rounded-xl border border-border/80 bg-background/50 p-3">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-neon">
          Links de Afiliados (JSONB)
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor={`amazon-${item?.id ?? 'new'}`}>
              Amazon
            </label>
            <input
              id={`amazon-${item?.id ?? 'new'}`}
              name="affiliate_amazon"
              type="url"
              defaultValue={links.amazon ?? ''}
              placeholder="https://..."
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor={`ml-${item?.id ?? 'new'}`}>
              Mercado Livre
            </label>
            <input
              id={`ml-${item?.id ?? 'new'}`}
              name="affiliate_mercado_livre"
              type="url"
              defaultValue={links.mercado_livre ?? ''}
              placeholder="https://..."
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor={`shopee-${item?.id ?? 'new'}`}>
              Shopee
            </label>
            <input
              id={`shopee-${item?.id ?? 'new'}`}
              name="affiliate_shopee"
              type="url"
              defaultValue={links.shopee ?? ''}
              placeholder="https://..."
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor={`ebay-${item?.id ?? 'new'}`}>
              eBay
            </label>
            <input
              id={`ebay-${item?.id ?? 'new'}`}
              name="affiliate_ebay"
              type="url"
              defaultValue={links.ebay ?? ''}
              placeholder="https://..."
              className={inputClass}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function MusicAdminManager({ strings, directories }: Props) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>('cordas');
  const [query, setQuery] = useState('');
  const [coreFilter, setCoreFilter] = useState<'all' | CanonicalStringCore>('all');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [expandedStringId, setExpandedStringId] = useState<string | null>(null);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);

  const coreCounts = useMemo(() => {
    const counts = new Map<CanonicalStringCore, number>();
    for (const core of CANONICAL_CORES) counts.set(core, 0);
    for (const item of strings) {
      const normalized = normalizeStringCoreCategory(item.coreMaterial);
      counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
    }
    return counts;
  }, [strings]);

  const filteredStrings = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('pt-BR');
    return strings.filter((item) => {
      const normalizedCore = normalizeStringCoreCategory(item.coreMaterial);
      if (coreFilter !== 'all' && normalizedCore !== coreFilter) return false;
      if (!term) return true;
      return (
        item.name.toLocaleLowerCase('pt-BR').includes(term)
        || item.qualityLevel.toLocaleLowerCase('pt-BR').includes(term)
        || item.coreMaterial.toLocaleLowerCase('pt-BR').includes(term)
        || normalizedCore.toLocaleLowerCase('pt-BR').includes(term)
      );
    });
  }, [strings, query, coreFilter]);

  function applyResult(result: MusicAdminActionResult, onSuccess?: () => void) {
    if (result.ok) {
      setToast({ type: 'success', text: result.message, savedAt: result.savedAt });
      onSuccess?.();
      router.refresh();
    } else {
      setToast({ type: 'error', text: result.error });
    }
  }

  async function handleCreateString(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSavingKey('create-string');
    setToast(null);
    try {
      const result = await createStringCatalogAction(formData);
      applyResult(result, () => {
        form.reset();
        setShowCreateForm(false);
      });
    } catch {
      setToast({ type: 'error', text: 'Falha de comunicação ao criar corda.' });
    } finally {
      setSavingKey(null);
    }
  }

  async function handleUpdateString(event: FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set('id', id);
    setSavingKey(`string-${id}`);
    setToast(null);
    try {
      const result = await updateStringCatalogAction(formData);
      applyResult(result);
    } catch {
      setToast({ type: 'error', text: 'Falha de comunicação ao salvar corda.' });
    } finally {
      setSavingKey(null);
    }
  }

  async function handleUpdateDirectory(event: FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set('id', id);
    setSavingKey(`dir-${id}`);
    setToast(null);
    try {
      const result = await updateBusinessDirectoryAdminAction(formData);
      applyResult(result);
    } catch {
      setToast({ type: 'error', text: 'Falha de comunicação ao atualizar cadastro.' });
    } finally {
      setSavingKey(null);
    }
  }

  return (
    <div className="space-y-6">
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

      <div className="flex flex-wrap gap-2 border-b border-border pb-4">
        <button
          type="button"
          onClick={() => setActiveTab('cordas')}
          className={`rounded-lg border px-4 py-2 text-sm font-bold transition-colors ${
            activeTab === 'cordas'
              ? 'border-neon bg-neon text-black'
              : 'border-border bg-surface text-foreground hover:border-neon'
          }`}
        >
          Cordas no Catálogo ({strings.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('diretorio')}
          className={`rounded-lg border px-4 py-2 text-sm font-bold transition-colors ${
            activeTab === 'diretorio'
              ? 'border-neon bg-neon text-black'
              : 'border-border bg-surface text-foreground hover:border-neon'
          }`}
        >
          Lojas, Luthiers &amp; Parcerias ({directories.length})
        </button>
      </div>

      {activeTab === 'cordas' && (
        <section aria-label="Gestão de Cordas no Catálogo" className="space-y-5">
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Buscar corda por nome, núcleo ou nível..."
                  className="min-h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm outline-none focus:border-neon"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowCreateForm((prev) => !prev)}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-neon bg-neon px-4 text-sm font-bold text-black transition-opacity hover:opacity-90"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                {showCreateForm ? 'Fechar Formulário' : 'Nova Corda'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCoreFilter('all')}
                className={`rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                  coreFilter === 'all'
                    ? 'border-neon bg-neon text-black'
                    : 'border-border bg-background/70 hover:border-neon'
                }`}
              >
                Todos ({strings.length})
              </button>
              {CANONICAL_CORES.map((core) => (
                <button
                  key={core}
                  type="button"
                  onClick={() => setCoreFilter(core)}
                  className={`rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                    coreFilter === core
                      ? 'border-neon bg-neon text-black'
                      : 'border-border bg-background/70 hover:border-neon'
                  }`}
                >
                  {core} ({coreCounts.get(core) ?? 0})
                </button>
              ))}
            </div>
          </div>

          {showCreateForm && (
            <form
              onSubmit={handleCreateString}
              className="space-y-4 rounded-2xl border border-neon/40 bg-surface p-5"
            >
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="font-playfair text-xl font-bold">Cadastrar Nova Corda</h2>
                <span className="text-xs opacity-65">Campos com * são obrigatórios</span>
              </div>
              <StringEditorFields />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="rounded-lg border border-border px-4 py-2 text-xs font-bold hover:border-neon"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={savingKey === 'create-string'}
                  className="rounded-lg border border-neon bg-neon px-5 py-2 text-xs font-bold text-black disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {savingKey === 'create-string' ? 'Salvando...' : 'Criar Corda'}
                </button>
              </div>
            </form>
          )}

          {filteredStrings.length === 0 ? (
            <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm opacity-70">
              Nenhuma corda encontrada com os filtros atuais.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredStrings.map((item) => {
                const isExpanded = expandedStringId === item.id;
                const normalizedCore = normalizeStringCoreCategory(item.coreMaterial);
                const isSaving = savingKey === `string-${item.id}`;
                return (
                  <article key={item.id} className="rounded-xl border border-border bg-surface">
                    <button
                      type="button"
                      onClick={() => setExpandedStringId(isExpanded ? null : item.id)}
                      className="flex w-full flex-wrap items-center justify-between gap-3 p-4 text-left"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-foreground">{item.name}</span>
                          <span className="rounded-full border border-neon/40 bg-neon/10 px-2 py-0.5 text-[11px] font-bold text-neon">
                            {normalizedCore}
                          </span>
                          <span className="rounded-full border border-border px-2 py-0.5 text-[11px] opacity-80">
                            {item.qualityLevel}
                          </span>
                        </div>
                        <p className="text-xs opacity-70">
                          Projeção: {item.projection} · Cor: {item.soundColor}
                          {item.realPrice ? ` · Ref.: R$ ${item.realPrice}` : ''}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-neon">
                        {isExpanded ? 'Recolher' : 'Editar'}
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isExpanded && (
                      <form
                        onSubmit={(event) => handleUpdateString(event, item.id)}
                        className="space-y-4 border-t border-border p-4"
                      >
                        <StringEditorFields item={item} />
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                          <Link
                            href={`/catalogo/${item.id}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-neon hover:underline"
                          >
                            Ver página pública
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          <button
                            type="submit"
                            disabled={isSaving}
                            className="rounded-lg border border-neon bg-neon px-5 py-2 text-xs font-bold text-black disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isSaving ? 'Salvando...' : 'Salvar Alterações'}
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
      )}

      {activeTab === 'diretorio' && (
        <section aria-label="Gestão de Lojas, Luthiers e Parcerias" className="space-y-5">
          <div className="rounded-2xl border border-border bg-surface p-4">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-wider opacity-70">
              Atalhos de Parceria e Materiais Musicais
            </p>
            <div className="flex flex-wrap gap-2">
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
          </div>

          {directories.length === 0 ? (
            <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm opacity-70">
              Nenhuma loja ou luthier cadastrado no diretório até o momento.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {directories.map((dir) => {
                const isSaving = savingKey === `dir-${dir.id}`;
                return (
                  <form
                    key={dir.id}
                    onSubmit={(event) => handleUpdateDirectory(event, dir.id)}
                    className={`space-y-3 rounded-xl border p-4 ${
                      dir.isSuspended
                        ? 'border-red-500/40 bg-red-500/5'
                        : 'border-border bg-surface'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                      <div>
                        <p className="font-bold text-foreground">{dir.businessName}</p>
                        <p className="text-xs opacity-65">
                          {dir.city}/{dir.state} · Criado em{' '}
                          {new Date(dir.createdAt).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[11px] font-bold ${
                            dir.planType === 'premium'
                              ? 'border-neon/50 bg-neon/10 text-neon'
                              : 'border-border opacity-75'
                          }`}
                        >
                          {dir.planType === 'premium' ? 'Premium' : 'Gratuito'}
                        </span>
                        {dir.isSuspended && (
                          <span className="rounded-full border border-red-500/40 bg-red-500/10 px-2 py-0.5 text-[11px] font-bold text-red-500">
                            Suspenso
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label className={labelClass} htmlFor={`biz-${dir.id}`}>
                          Nome do Negócio
                        </label>
                        <input
                          id={`biz-${dir.id}`}
                          name="businessName"
                          type="text"
                          required
                          defaultValue={dir.businessName}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor={`city-${dir.id}`}>
                          Cidade
                        </label>
                        <input
                          id={`city-${dir.id}`}
                          name="city"
                          type="text"
                          required
                          defaultValue={dir.city}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor={`state-${dir.id}`}>
                          UF
                        </label>
                        <input
                          id={`state-${dir.id}`}
                          name="state"
                          type="text"
                          maxLength={2}
                          required
                          defaultValue={dir.state}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor={`whatsapp-${dir.id}`}>
                          WhatsApp
                        </label>
                        <input
                          id={`whatsapp-${dir.id}`}
                          name="whatsapp"
                          type="text"
                          defaultValue={dir.whatsapp ?? ''}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor={`plan-${dir.id}`}>
                          Plano
                        </label>
                        <select
                          id={`plan-${dir.id}`}
                          name="planType"
                          defaultValue={dir.planType === 'premium' ? 'premium' : 'free'}
                          className={inputClass}
                        >
                          <option value="free">Gratuito (free)</option>
                          <option value="premium">Premium (premium)</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelClass} htmlFor={`instruments-${dir.id}`}>
                          Instrumentos
                        </label>
                        <input
                          id={`instruments-${dir.id}`}
                          name="instrumentTypes"
                          type="text"
                          defaultValue={dir.instrumentTypes ?? ''}
                          placeholder="Ex.: Violino, Viola, Cello"
                          className={inputClass}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelClass} htmlFor={`repairs-${dir.id}`}>
                          Serviços / Reparos
                        </label>
                        <input
                          id={`repairs-${dir.id}`}
                          name="repairTypes"
                          type="text"
                          defaultValue={dir.repairTypes ?? ''}
                          placeholder="Ex.: Ajuste de alma, cavalete, envernizamento"
                          className={inputClass}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelClass} htmlFor={`suspended-${dir.id}`}>
                          Status de Exibição
                        </label>
                        <select
                          id={`suspended-${dir.id}`}
                          name="isSuspended"
                          defaultValue={dir.isSuspended ? 'true' : 'false'}
                          className={inputClass}
                        >
                          <option value="false">Ativo no diretório</option>
                          <option value="true">Suspenso (oculto)</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="rounded-lg border border-neon bg-neon px-4 py-2 text-xs font-bold text-black disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSaving ? 'Salvando...' : 'Salvar Cadastro'}
                      </button>
                    </div>
                  </form>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
