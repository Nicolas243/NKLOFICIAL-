import { redirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { asc, eq } from 'drizzle-orm';
import { createClient } from '@/lib/supabase/server';
import { db } from '@/db';
import { adCampaigns, userProfiles } from '@/db/schema';
import { getOfferExperimentSummaries, getPlatformMetrics } from '@/actions/admin-analytics';
import { approveAdCampaign, rejectAdCampaign } from '@/actions/ad-campaigns';
import { GUIDE_ASSETS } from '@/lib/guide-assets';
import { AdminAreaNav } from '@/components/admin/admin-area-nav';

export const metadata = {
  title: 'Vendas, Ofertas & Anúncios | Admin Portal NKL',
};

export default async function AdminVendasPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.id) {
    redirect('/');
  }

  const [profile] = await db
    .select({ role: userProfiles.role })
    .from(userProfiles)
    .where(eq(userProfiles.id, user.id))
    .limit(1);

  const isAdmin = profile?.role === 'admin';

  const [metrics, pendingAdCampaigns, experimentSummaries] = await Promise.all([
    isAdmin ? getPlatformMetrics() : Promise.resolve(null),
    isAdmin
      ? db
          .select({
            id: adCampaigns.id,
            businessName: adCampaigns.businessName,
            contactEmail: adCampaigns.contactEmail,
            responsibleName: adCampaigns.responsibleName,
            whatsapp: adCampaigns.whatsapp,
            businessCategory: adCampaigns.businessCategory,
            offerDescription: adCampaigns.offerDescription,
            campaignObjective: adCampaigns.campaignObjective,
            targetAudience: adCampaigns.targetAudience,
            socialUrl: adCampaigns.socialUrl,
            destinationUrl: adCampaigns.destinationUrl,
            assetUrl: adCampaigns.assetUrl,
            assetAltText: adCampaigns.assetAltText,
            slotCount: adCampaigns.slotCount,
            monthlyAmountCents: adCampaigns.monthlyAmountCents,
            billingStatus: adCampaigns.billingStatus,
            createdAt: adCampaigns.createdAt,
          })
          .from(adCampaigns)
          .where(eq(adCampaigns.status, 'pending_review'))
          .orderBy(asc(adCampaigns.createdAt))
      : Promise.resolve([]),
    isAdmin ? getOfferExperimentSummaries() : Promise.resolve([]),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-neon">
            Administração · Receita e Conversão
          </p>
          <h1 className="mt-1 font-playfair text-3xl font-bold">
            Vendas, Ofertas &amp; Anúncios
          </h1>
          <p className="mt-1 text-sm opacity-75">
            Receita Stripe, marketplace de aulas, assinaturas de guias/IA, experimentos A/B, revisão de anúncios e diretório de entregáveis.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs">
            Perfil: <strong className="text-neon">{profile?.role ?? 'user'}</strong>
          </span>
          <Link
            href="/admin"
            className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-bold hover:border-neon"
          >
            Voltar ao Hub
          </Link>
        </div>
      </div>

      {!isAdmin ? (
        <div className="rounded-xl border border-border bg-surface p-8 text-center">
          <p className="font-medium text-red-400">Acesso restrito a administradores.</p>
          <p className="mt-2 text-sm opacity-70">
            Esta área exige perfil de administrador para visualizar métricas financeiras e revisar campanhas.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          <AdminAreaNav active="vendas" />

          <section aria-label="Marketplace de Aulas">
            <h2 className="mb-4 font-playfair text-xl font-bold">Marketplace de Aulas</h2>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                ['Professores conectados', metrics?.connectedTeachers ?? 0],
                ['Planos ativos', metrics?.activePlans ?? 0],
                ['GMV', `R$ ${((metrics?.marketplaceGmvCents ?? 0) / 100).toFixed(2)}`],
                ['Receita da plataforma', `R$ ${((metrics?.marketplaceFeesCents ?? 0) / 100).toFixed(2)}`],
              ].map(([label, value]) => (
                <div key={String(label)} className="rounded-xl border border-border bg-surface p-5">
                  <span className="text-xs uppercase tracking-wide opacity-60">{label}</span>
                  <strong className="mt-2 block text-2xl text-neon">{value}</strong>
                </div>
              ))}
            </div>
          </section>

          <section aria-label="Produtos Digitais e Parcerias">
            <h2 className="mb-4 font-playfair text-xl font-bold">Produtos Digitais, IA e Parcerias</h2>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                ['Compras de Guias/E-books', metrics?.approvedGuidePurchases ?? 0],
                ['Receita Guias/E-books', `R$ ${((metrics?.guideRevenueCents ?? 0) / 100).toFixed(2)}`],
                ['Assinaturas IA + Guias', `${(metrics?.activeAiGrants ?? 0) + (metrics?.activeGuideSubscriptions ?? 0)}`],
                ['Anúncios Ativos no Mural', metrics?.activeAdCampaigns ?? 0],
              ].map(([label, value]) => (
                <div key={String(label)} className="rounded-xl border border-border bg-surface p-5">
                  <span className="text-xs uppercase tracking-wide opacity-60">{label}</span>
                  <strong className="mt-2 block text-2xl text-orange">{value}</strong>
                </div>
              ))}
            </div>
          </section>

          <section aria-label="Desempenho de CTAs Adaptativos" className="space-y-4">
            <div>
              <h2 className="font-playfair text-xl font-bold">
                Desempenho de CTAs Adaptativos (Experimentos A/B)
              </h2>
              <p className="text-xs opacity-70">
                Comparação em tempo real entre variações de chamada, CTR e conversão por experimento.
              </p>
            </div>
            {experimentSummaries.length === 0 ? (
              <p className="rounded-xl border border-border bg-surface p-4 text-sm opacity-70">
                Nenhum evento de experimento registrado ainda nesta base.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {experimentSummaries.map((summary) => (
                  <article
                    key={summary.experiment}
                    className="space-y-3 rounded-xl border border-border bg-surface p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                      <div>
                        <p className="text-sm font-bold">{summary.experiment}</p>
                        <p className="text-xs opacity-70">
                          Impressões: {summary.totalImpressions} · Conversões: {summary.totalConversions}
                        </p>
                      </div>
                      <span className="rounded-full border border-neon/40 bg-neon/10 px-2.5 py-0.5 text-[11px] font-bold text-neon">
                        Vencedora: {summary.winningVariant ?? 'N/D'}
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="opacity-60">
                          <tr>
                            <th className="py-1 pr-2">Var</th>
                            <th className="py-1 pr-2">Impr.</th>
                            <th className="py-1 pr-2">Cliques</th>
                            <th className="py-1 pr-2">Checkouts</th>
                            <th className="py-1 pr-2">Conv.</th>
                            <th className="py-1 pr-2">CTR</th>
                            <th className="py-1">Conv%</th>
                          </tr>
                        </thead>
                        <tbody>
                          {summary.variants.map((variant) => (
                            <tr key={variant.variant} className="border-t border-border/60">
                              <td className="py-1.5 pr-2 font-mono font-bold">{variant.variant}</td>
                              <td className="py-1.5 pr-2">{variant.impressions}</td>
                              <td className="py-1.5 pr-2">{variant.clicks}</td>
                              <td className="py-1.5 pr-2">{variant.checkouts}</td>
                              <td className="py-1.5 pr-2">{variant.conversions}</td>
                              <td className="py-1.5 pr-2">{variant.ctrPercent}%</td>
                              <td className="py-1.5 font-bold text-neon">{variant.conversionPercent}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section aria-label="Materiais de anúncios aguardando análise" className="space-y-4">
            <div>
              <h2 className="font-playfair text-xl font-bold">
                Materiais de anúncios aguardando análise ({pendingAdCampaigns.length})
              </h2>
              <p className="mt-1 text-sm opacity-70">
                Revise cada criativo, destino e contexto após a assinatura Stripe antes de aprovar ou cancelar.
              </p>
            </div>
            {pendingAdCampaigns.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border p-5 text-sm opacity-70">
                Nenhuma campanha aguardando revisão.
              </p>
            ) : (
              pendingAdCampaigns.map((campaign) => (
                <article
                  key={campaign.id}
                  className="grid gap-5 rounded-xl border border-orange/30 bg-surface p-5 lg:grid-cols-[7rem_1fr_auto] lg:items-center"
                >
                  <div className="aspect-square overflow-hidden rounded-lg border border-border bg-background">
                    {campaign.assetUrl ? (
                      campaign.assetUrl.endsWith('.webm') ? (
                        <video
                          src={campaign.assetUrl}
                          className="h-full w-full object-cover"
                          muted
                          loop
                          autoPlay
                          playsInline
                        />
                      ) : (
                        <Image
                          src={campaign.assetUrl}
                          alt={campaign.assetAltText}
                          width={112}
                          height={112}
                          className="h-full w-full object-cover"
                        />
                      )
                    ) : (
                      <span className="flex h-full items-center justify-center p-2 text-center text-xs opacity-60">
                        Aguardando envio
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold">{campaign.businessName}</h3>
                      <span className="rounded-full border border-neon/40 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-neon">
                        {campaign.billingStatus}
                      </span>
                    </div>
                    <p className="mt-1 text-sm opacity-70">
                      {campaign.contactEmail} · {campaign.slotCount}{' '}
                      {campaign.slotCount === 1 ? 'cota' : 'cotas'} ·{' '}
                      {(campaign.monthlyAmountCents / 100).toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                      /mês
                    </p>
                    <p className="mt-2 text-sm">
                      <strong>Contato:</strong> {campaign.responsibleName ?? 'Não informado'} ·{' '}
                      {campaign.whatsapp ?? 'WhatsApp não informado'}
                    </p>
                    <p className="mt-1 text-sm">
                      <strong>Categoria:</strong> {campaign.businessCategory ?? 'Não informada'} ·{' '}
                      <strong>Objetivo:</strong> {campaign.campaignObjective ?? 'Não informado'}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed">
                      <strong>Oferta:</strong> {campaign.offerDescription ?? 'Não informada'}
                    </p>
                    {campaign.targetAudience && (
                      <p className="mt-1 text-xs opacity-70">
                        <strong>Público:</strong> {campaign.targetAudience}
                      </p>
                    )}
                    {campaign.socialUrl && (
                      <a
                        href={campaign.socialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block truncate text-xs text-neon hover:underline"
                      >
                        Perfil institucional: {campaign.socialUrl}
                      </a>
                    )}
                    <a
                      href={campaign.destinationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block truncate text-sm text-neon hover:underline"
                    >
                      {campaign.destinationUrl}
                    </a>
                    <p className="mt-2 text-xs opacity-55">
                      Recebido em {campaign.createdAt.toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 lg:flex-col">
                    <form action={approveAdCampaign}>
                      <input type="hidden" name="campaignId" value={campaign.id} />
                      <button
                        type="submit"
                        className="w-full rounded-md bg-neon px-4 py-2 text-sm font-bold text-black hover:opacity-90"
                      >
                        Aprovar e publicar
                      </button>
                    </form>
                    <form action={rejectAdCampaign} className="space-y-2">
                      <input type="hidden" name="campaignId" value={campaign.id} />
                      <input
                        name="reviewNotes"
                        placeholder="Motivo da reprovação"
                        className="min-h-9 w-full rounded-md border border-border bg-background px-2 text-xs"
                      />
                      <button
                        type="submit"
                        className="w-full rounded-md border border-red-500/50 px-4 py-2 text-sm font-bold text-red-400 hover:bg-red-500/10"
                      >
                        Reprovar e cancelar
                      </button>
                    </form>
                  </div>
                </article>
              ))
            )}
          </section>

          <section aria-label="Diretório Completo de Entregáveis" className="space-y-4">
            <div>
              <h2 className="font-playfair text-xl font-bold">
                Diretório Completo de Entregáveis (Onde Ver Cada Material)
              </h2>
              <p className="text-xs opacity-70">
                Mapa oficial de entrega para conferência rápida após compras, assinaturas e envios gratuitos.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2 rounded-xl border border-border bg-surface p-4 text-xs">
                <p className="text-sm font-bold text-neon">Fluxos de Acesso do Usuário</p>
                <p>
                  <strong>Área do Membro:</strong> <code>/minha-conta</code> (e apps dedicados em{' '}
                  <code>/app/[slug]</code>)
                </p>
                <p>
                  <strong>PDFs Gratuitos (Música e Renda):</strong> <code>POST /api/materials</code> +{' '}
                  <code>public/guias/guia-renda-extra-nkl.pdf</code>
                </p>
                <p>
                  <strong>Edição Amazon KDP:</strong>{' '}
                  <code>private-assets/amazon-book/50-formas-renda-extra-impresso-6x9.html</code> e{' '}
                  <code>50-formas-renda-extra-kindle.html</code>
                </p>
                <p>
                  <strong>Checklist Mestre de Ações:</strong> <code>docs/CHECKLIST-MESTRE-NKL.md</code>
                </p>
              </div>
              <div className="space-y-2 rounded-xl border border-border bg-surface p-4 text-xs">
                <p className="text-sm font-bold text-orange">
                  {GUIDE_ASSETS.length} Ativos Pagos no Bucket Privado (guide-assets-private)
                </p>
                <p className="opacity-70">
                  Entrega autenticada com marca d&apos;água de CPF e limite de 2 downloads por ativo:
                </p>
                <ul className="max-h-48 space-y-1 overflow-y-auto pr-1">
                  {GUIDE_ASSETS.map((asset) => (
                    <li key={asset.id} className="flex flex-col border-t border-border/50 pt-1">
                      <span className="font-semibold">{asset.label}</span>
                      <code className="text-[11px] opacity-70">{asset.storagePath}</code>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
