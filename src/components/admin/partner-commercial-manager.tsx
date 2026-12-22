'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Search } from 'lucide-react';
import {
  markPartnerProgramVerified,
  updatePartnerProgram,
  type PartnerAdminProgram,
  type PartnerAdminSummary,
} from '@/actions/partner-programs';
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

type FilterMode =
  | 'all'
  | 'commercial'
  | 'organic_unpaid'
  | 'affiliate_pilot'
  | 'affiliate_active'
  | 'sponsored_paid'
  | 'missing_affiliate';

type Props = {
  programs: PartnerAdminProgram[];
  summary: PartnerAdminSummary;
};

function toDateInputValue(value: Date | string | null | undefined): string {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

export function PartnerCommercialManager({ programs, summary }: Props) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(() => {
    const pilot = programs.find((p) => p.commercialStatus === 'affiliate_pilot');
    return pilot?.id ?? null;
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [placementDrafts, setPlacementDrafts] = useState<Record<string, string>>({});

  const filteredPrograms = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('pt-BR');
    return programs
      .filter((program) => {
        const status = normalizeCommercialStatus(program.commercialStatus);
        if (filter === 'commercial' && status === 'organic_unpaid') return false;
        if (filter === 'organic_unpaid' && status !== 'organic_unpaid') return false;
        if (filter === 'affiliate_pilot' && status !== 'affiliate_pilot') return false;
        if (filter === 'affiliate_active' && status !== 'affiliate_active') return false;
        if (filter === 'sponsored_paid' && status !== 'sponsored_paid') return false;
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

  async function copyTrackingUrl(url: string, key: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore clipboard errors in restricted browsers
    }
  }

  const filterButtons: Array<{ id: FilterMode; label: string; count: number }> = [
    { id: 'all', label: 'Todas', count: summary.totalPrograms },
    { id: 'commercial', label: 'Comercial / Pagando', count: summary.commercialCount },
    { id: 'affiliate_pilot', label: 'Piloto 30d', count: summary.pilotCount },
    { id: 'sponsored_paid', label: 'Patrocinada', count: summary.sponsoredCount },
    { id: 'affiliate_active', label: 'Afiliado Ativo', count: summary.affiliateActiveCount },
    { id: 'organic_unpaid', label: 'Sem acordo / Orgânica', count: summary.organicCount },
    { id: 'missing_affiliate', label: 'Sem link de afiliado', count: summary.missingAffiliateCount },
  ];

  return (
    <div className="space-y-8">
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

      <div className="space-y-3 rounded-2xl border border-border bg-surface p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filtrar empresa por nome, slug ou categoria..."
            className="min-h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm outline-none focus:border-neon"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filterButtons.map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                filter === btn.id
                  ? 'border-neon bg-neon text-black'
                  : 'border-border bg-background/70 hover:border-neon'
              }`}
            >
              {btn.label} ({btn.count})
            </button>
          ))}
        </div>
      </div>

      <section className="space-y-4">
        {filteredPrograms.map((program) => {
          const commercialStatus = normalizeCommercialStatus(program.commercialStatus);
          const meta = COMMERCIAL_STATUS_META[commercialStatus];
          const commissionLabel = formatCommissionLabel({
            commissionValue: program.commissionValue,
            commissionCurrency: program.commissionCurrency,
            commissionModel: program.commissionModel,
          });
          const placementSubidsMap = parsePlacementSubids(program.placementSubids);
          const isExpanded = expandedId === program.id;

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
                    {program.commercialBadge && (
                      <span className="inline-flex rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold">
                        Selo: {program.commercialBadge}
                      </span>
                    )}
                    {!program.affiliateUrl && (
                      <span className="inline-flex rounded-full border border-red-500/40 bg-red-500/10 px-2.5 py-0.5 text-[11px] font-bold text-red-500">
                        Sem link de afiliado
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-baseline gap-2">
                    <h2 className="font-playfair text-2xl font-bold">{program.name}</h2>
                    <code className="rounded bg-background px-2 py-0.5 text-xs opacity-70">{program.slug}</code>
                    <Link href={`/programas/${program.slug}`} className="text-xs font-bold text-neon hover:underline">
                      Ver ficha pública ↗
                    </Link>
                  </div>

                  <p className="text-xs opacity-70">
                    {program.category} · Nota {program.editorialRating}/10 · {program.reviewCount} avaliações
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
                    className="rounded-xl border border-neon px-4 py-2 text-xs font-bold text-neon hover:bg-neon hover:text-black"
                  >
                    {isExpanded ? 'Fechar edição' : 'Editar parceria & SubIDs'}
                  </button>
                </div>
              </div>

              {program.clicksByPlacement.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2 border-t border-border/60 pt-3">
                  {program.clicksByPlacement.map((stat) => (
                    <span
                      key={`${stat.placement}-${stat.subid ?? 'none'}`}
                      className="rounded-lg border border-border bg-background/75 px-2.5 py-1 text-[11px]"
                    >
                      <strong>{stat.placement}</strong>
                      {stat.subid ? ` (${stat.subid})` : ''}: {stat.totalClicks} cliques ({stat.clicks30d} em 30d)
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-3 flex flex-wrap gap-2 border-t border-border/60 pt-3">
                {(['whatsapp_pdf', 'paid_pdf'] as const).map((pdfPlacement) => {
                  const goPath = buildProgramGoUrl(program.slug, pdfPlacement);
                  const copyId = `${program.id}-quick-${pdfPlacement}`;
                  const label = pdfPlacement === 'whatsapp_pdf' ? 'Link PDF grátis' : 'Link PDF pago';
                  return (
                    <button
                      key={copyId}
                      type="button"
                      onClick={() => { void copyTrackingUrl(goPath, copyId); }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-neon/40 bg-neon/5 px-2.5 py-1 text-[11px] font-semibold hover:border-neon"
                      title={goPath}
                    >
                      {copiedKey === copyId ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                      <span>{label} ({pdfPlacement})</span>
                    </button>
                  );
                })}
                {Object.entries(placementSubidsMap)
                  .filter(([placementKey]) => placementKey !== 'whatsapp_pdf' && placementKey !== 'paid_pdf')
                  .map(([placementKey, subidVal]) => {
                    const goPath = buildProgramGoUrl(program.slug, placementKey);
                    const copyId = `${program.id}-${placementKey}`;
                    return (
                      <button
                        key={copyId}
                        type="button"
                        onClick={() => { void copyTrackingUrl(goPath, copyId); }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-medium hover:border-neon"
                        title={goPath}
                      >
                        {copiedKey === copyId ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                        <span>
                          {placementKey} -&gt; <code>{subidVal}</code>
                        </span>
                      </button>
                    );
                  })}
              </div>

              {isExpanded && (
                <div className="mt-5 space-y-4 border-t border-border pt-4">
                  <form action={updatePartnerProgram} className="space-y-4">
                    <input type="hidden" name="id" value={program.id} />

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                      <label className="text-xs font-bold uppercase tracking-wide">
                        Status comercial
                        <select
                          name="commercialStatus"
                          defaultValue={commercialStatus}
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        >
                          {COMMERCIAL_STATUSES.map((statusOption: CommercialStatus) => (
                            <option key={statusOption} value={statusOption}>
                              {COMMERCIAL_STATUS_META[statusOption].label}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="text-xs font-bold uppercase tracking-wide">
                        Selo / Badge público
                        <input
                          name="commercialBadge"
                          defaultValue={program.commercialBadge ?? ''}
                          placeholder="Ex.: NKL Aprova ou Patrocinado Oficial"
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        />
                      </label>

                      <label className="text-xs font-bold uppercase tracking-wide">
                        Status de publicação
                        <select
                          name="status"
                          defaultValue={program.status}
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        >
                          <option value="published">Publicado</option>
                          <option value="draft">Rascunho</option>
                        </select>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-[2fr_0.8fr]">
                      <label className="text-xs font-bold uppercase tracking-wide">
                        Link oficial de afiliado / parceria (aceita placeholder <code>{'{subid}'}</code> na rota)
                        <input
                          name="affiliateUrl"
                          type="text"
                          defaultValue={program.affiliateUrl ?? ''}
                          placeholder="https://... ou https://exemplo.com/rota/{subid}/pt_BR"
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        />
                      </label>

                      <label className="text-xs font-bold uppercase tracking-wide">
                        Nota editorial (6 a 9)
                        <input
                          name="editorialRating"
                          type="number"
                          min="6"
                          max="9"
                          defaultValue={program.editorialRating}
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
                      <label className="text-xs font-bold uppercase tracking-wide">
                        Comissão (valor)
                        <input
                          name="commissionValue"
                          defaultValue={program.commissionValue ?? ''}
                          placeholder="0.60"
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        />
                      </label>
                      <label className="text-xs font-bold uppercase tracking-wide">
                        Moeda
                        <input
                          name="commissionCurrency"
                          defaultValue={program.commissionCurrency ?? ''}
                          placeholder="EUR / USD / BRL"
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        />
                      </label>
                      <label className="text-xs font-bold uppercase tracking-wide">
                        Modelo
                        <input
                          name="commissionModel"
                          defaultValue={program.commissionModel ?? ''}
                          placeholder="CPL DOI / CPA / Fixo"
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        />
                      </label>
                      <label className="text-xs font-bold uppercase tracking-wide">
                        Início piloto
                        <input
                          name="pilotStartsAt"
                          type="date"
                          defaultValue={toDateInputValue(program.pilotStartsAt)}
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        />
                      </label>
                      <label className="text-xs font-bold uppercase tracking-wide">
                        Fim piloto
                        <input
                          name="pilotEndsAt"
                          type="date"
                          defaultValue={toDateInputValue(program.pilotEndsAt)}
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <label className="text-xs font-bold uppercase tracking-wide">
                        Benefício exclusivo do link NKL (destaque no card)
                        <input
                          name="exclusiveBenefit"
                          defaultValue={program.exclusiveBenefit ?? ''}
                          placeholder="+1.200 pontos de boas-vindas no cadastro..."
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        />
                      </label>
                      <label className="text-xs font-bold uppercase tracking-wide">
                        Aviso próximo ao CTA (ex.: confirmar e-mail)
                        <input
                          name="ctaHint"
                          defaultValue={program.ctaHint ?? ''}
                          placeholder="Importante: confirme seu e-mail para liberar o bônus."
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-[0.35fr_0.65fr]">
                      <label className="text-xs font-bold uppercase tracking-wide">
                        Parâmetro query do SubID
                        <input
                          name="subidParamName"
                          defaultValue={program.subidParamName || 'subid'}
                          placeholder="subid"
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                        />
                      </label>
                      <div className="text-xs font-bold uppercase tracking-wide">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label htmlFor={`placement-subids-${program.id}`}>
                            SubIDs por posicionamento (1 por linha: placement=subid)
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setPlacementDrafts((prev) => ({
                                ...prev,
                                [program.id]: formatPlacementSubidsText(DEFAULT_PLACEMENT_SUBIDS),
                              }));
                            }}
                            className="rounded-md border border-neon/50 bg-neon/10 px-2.5 py-1 text-[11px] font-semibold normal-case tracking-normal text-foreground hover:bg-neon/20"
                          >
                            Preencher 7 SubIDs padrão (Site + PDFs + Threads)
                          </button>
                        </div>
                        <textarea
                          id={`placement-subids-${program.id}`}
                          name="placementSubids"
                          rows={7}
                          value={placementDrafts[program.id] ?? formatPlacementSubidsText(placementSubidsMap)}
                          onChange={(event) => {
                            const nextValue = event.target.value;
                            setPlacementDrafts((prev) => ({ ...prev, [program.id]: nextValue }));
                          }}
                          placeholder={PARTNER_PLACEMENTS.slice(0, 3).map((p) => `${p.key}=${DEFAULT_PLACEMENT_SUBIDS[p.key]}`).join('\n')}
                          className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-xs font-normal normal-case"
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
                        className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal normal-case"
                      />
                    </label>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <button
                        type="submit"
                        className="rounded-md bg-neon px-5 py-2.5 text-sm font-bold text-black hover:opacity-90"
                      >
                        Salvar parceria e SubIDs
                      </button>
                    </div>
                  </form>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-xs opacity-70">
                    <p>
                      {program.lastVerifiedAt
                        ? `Verificado em ${new Date(program.lastVerifiedAt).toLocaleDateString('pt-BR')}.`
                        : 'Sem data de verificação editorial.'}
                    </p>
                    <form action={markPartnerProgramVerified}>
                      <input type="hidden" name="id" value={program.id} />
                      <button
                        type="submit"
                        className="rounded-md border border-neon px-3 py-1.5 font-bold text-neon hover:bg-neon hover:text-black"
                      >
                        Marcar verificado hoje
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
}
