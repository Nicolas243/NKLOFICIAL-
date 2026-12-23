import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { db } from '@/db';
import {
  adCampaigns,
  aiCourseLessons,
  businessDirectory,
  businessProfiles,
  entityReports,
  newsFeed,
  newsSuggestions,
  partnerProgramClicks,
  partnerPrograms,
  partnerSuggestions,
  pushSubscriptions,
  quizLeads,
  stringsCatalog,
  userProfiles,
} from '@/db/schema';
import { count, eq, gte, inArray } from 'drizzle-orm';
import { getPlatformMetrics } from '@/actions/admin-analytics';
import { GUIDE_ASSETS } from '@/lib/guide-assets';
import { AdminPromoteForm } from '@/components/admin-promote-form';
import { AdminAreaNav } from '@/components/admin/admin-area-nav';

export const metadata = { title: 'Central Admin | Portal NKL' };

async function safeCount(query: Promise<Array<{ value: number }>>): Promise<number> {
  const rows = await query.catch(() => [] as Array<{ value: number }>);
  return Number(rows[0]?.value ?? 0);
}

async function getPartnerClicksLast30DaysTotal(): Promise<number> {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  return safeCount(
    db
      .select({ value: count() })
      .from(partnerProgramClicks)
      .where(gte(partnerProgramClicks.createdAt, thirtyDaysAgo)),
  );
}

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user?.id) redirect('/');

  const [[profile], [{ value: adminCount }]] = await Promise.all([
    db
      .select({ role: userProfiles.role })
      .from(userProfiles)
      .where(eq(userProfiles.id, user.id))
      .limit(1),
    db.select({ value: count() }).from(userProfiles).where(eq(userProfiles.role, 'admin')),
  ]);

  const isAdmin = profile?.role === 'admin';

  const [
    metrics,
    partnerStatusRows,
    totalPartnerClicks30d,
    stringsCount,
    directoriesCount,
    pendingAdsCount,
    pendingReportsCount,
    pendingNewsSuggestionsCount,
    pendingPartnerSuggestionsCount,
    newsCount,
    pushSubsCount,
    suspendedProfilesCount,
    suspendedDirectoriesCount,
    aiLessonsCount,
    businessProfilesCount,
    quizLeadsCount,
  ] = await Promise.all([
    isAdmin ? getPlatformMetrics() : Promise.resolve(null),
    isAdmin
      ? db
          .select({ commercialStatus: partnerPrograms.commercialStatus })
          .from(partnerPrograms)
          .catch(() => [] as Array<{ commercialStatus: string }>)
      : Promise.resolve([]),
    isAdmin ? getPartnerClicksLast30DaysTotal() : Promise.resolve(0),
    isAdmin ? safeCount(db.select({ value: count() }).from(stringsCatalog)) : Promise.resolve(0),
    isAdmin ? safeCount(db.select({ value: count() }).from(businessDirectory)) : Promise.resolve(0),
    isAdmin
      ? safeCount(db.select({ value: count() }).from(adCampaigns).where(eq(adCampaigns.status, 'pending_review')))
      : Promise.resolve(0),
    isAdmin
      ? safeCount(
          db
            .select({ value: count() })
            .from(entityReports)
            .where(inArray(entityReports.status, ['open', 'under_review'])),
        )
      : Promise.resolve(0),
    isAdmin
      ? safeCount(db.select({ value: count() }).from(newsSuggestions).where(eq(newsSuggestions.status, 'pending')))
      : Promise.resolve(0),
    isAdmin
      ? safeCount(db.select({ value: count() }).from(partnerSuggestions).where(eq(partnerSuggestions.status, 'pending')))
      : Promise.resolve(0),
    isAdmin ? safeCount(db.select({ value: count() }).from(newsFeed)) : Promise.resolve(0),
    isAdmin ? safeCount(db.select({ value: count() }).from(pushSubscriptions)) : Promise.resolve(0),
    isAdmin
      ? safeCount(db.select({ value: count() }).from(userProfiles).where(eq(userProfiles.isSuspended, true)))
      : Promise.resolve(0),
    isAdmin
      ? safeCount(db.select({ value: count() }).from(businessDirectory).where(eq(businessDirectory.isSuspended, true)))
      : Promise.resolve(0),
    isAdmin ? safeCount(db.select({ value: count() }).from(aiCourseLessons)) : Promise.resolve(0),
    isAdmin ? safeCount(db.select({ value: count() }).from(businessProfiles)) : Promise.resolve(0),
    isAdmin ? safeCount(db.select({ value: count() }).from(quizLeads)) : Promise.resolve(0),
  ]);

  const partnerCount = partnerStatusRows.length;
  const partnerPaidCount = partnerStatusRows.filter((row) => row.commercialStatus !== 'organic_unpaid').length;
  const pendingSuggestionsCount = pendingNewsSuggestionsCount + pendingPartnerSuggestionsCount;
  const suspendedCount = suspendedProfilesCount + suspendedDirectoriesCount;

  const formattedMrr = (metrics?.mrr ?? 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  const executiveKpis = [
    {
      label: 'Membros',
      value: String(metrics?.totalUsers ?? 0),
      detail: `${metrics?.activePremiumLuthiers ?? 0} assinantes premium`,
      accent: 'text-neon',
    },
    {
      label: 'MRR Estimado',
      value: formattedMrr,
      detail: `${metrics?.activePlans ?? 0} planos ativos de aulas`,
      accent: 'text-neon',
    },
    {
      label: 'Renda Extra',
      value: `${partnerCount} programas`,
      detail: `${totalPartnerClicks30d} cliques nos últimos 30d`,
      accent: 'text-emerald-400',
    },
    {
      label: 'NKL Musical',
      value: `${stringsCount} cordas`,
      detail: `${directoriesCount} lojas e luthiers`,
      accent: 'text-neon',
    },
    {
      label: 'Vendas / Anúncios Pendentes',
      value: String(pendingAdsCount),
      detail: `${metrics?.activeAdCampaigns ?? 0} anúncios ativos · ${metrics?.approvedGuidePurchases ?? 0} guias pagos`,
      accent: pendingAdsCount > 0 ? 'text-orange' : 'text-foreground',
    },
    {
      label: 'Moderação / Sugestões',
      value: `${pendingReportsCount} denúncias`,
      detail: `${pendingSuggestionsCount} sugestões pendentes`,
      accent: pendingReportsCount > 0 || pendingSuggestionsCount > 0 ? 'text-orange' : 'text-foreground',
    },
  ] as const;

  const areaCards = [
    {
      title: 'Renda Extra',
      href: '/programas/admin',
      description:
        'Cards completos, selo Melhor para Começar, dispositivos (iPhone/Android/Computador), SubIDs padrão, subtrabalhos multi-link, Central de PDFs e sugestões.',
      metrics: `${partnerCount} programas · ${partnerPaidCount} monetizados · ${totalPartnerClicks30d} cliques 30d`,
      badge: pendingPartnerSuggestionsCount > 0 ? `${pendingPartnerSuggestionsCount} sugestões` : null,
    },
    {
      title: 'NKL Musical',
      href: '/admin/musica',
      description:
        'Catálogo de cordas, 5 núcleos canônicos, preços, links de afiliados das 4 lojas, lojas/luthiers e parceria paga de lojas.',
      metrics: `${stringsCount} cordas · ${directoriesCount} lojas/luthiers`,
      badge: null,
    },
    {
      title: 'Vendas, Ofertas & Anúncios',
      href: '/admin/vendas',
      description:
        'Receita Stripe, assinaturas de guias/IA, marketplace de aulas, experimentos A/B, aprovação de anúncios e diretório de entregáveis.',
      metrics: `${metrics?.activeAdCampaigns ?? 0} ativos · ${GUIDE_ASSETS.length} entregáveis privados`,
      badge: pendingAdsCount > 0 ? `${pendingAdsCount} para revisar` : null,
    },
    {
      title: 'Cursos IA, Idiomas & Bússola',
      href: '/admin/cursos',
      description:
        'CRUD de perfis da Bússola de Negócios, leads do quiz, 28 aulas de IA, 10 idiomas e acessos liberados.',
      metrics: `${aiLessonsCount} aulas IA · ${businessProfilesCount} perfis · ${quizLeadsCount} leads`,
      badge: `${metrics?.activeAiGrants ?? 0} acessos IA`,
    },
    {
      title: 'Comunidade, Notícias & Push',
      href: '/admin/comunidade',
      description:
        'Notificações segmentadas por app instalado (Portal/Renda/Música/Idiomas/IA), notícias, fila de aprovação, denúncias e entidades suspensas.',
      metrics: `${newsCount} notícias · ${pushSubsCount} dispositivos push · ${suspendedCount} suspensos`,
      badge: pendingReportsCount + pendingNewsSuggestionsCount > 0 ? `${pendingReportsCount + pendingNewsSuggestionsCount} pendências` : null,
    },
    {
      title: 'Publicador Multiplataforma',
      href: '/admin/publicador',
      description:
        'Geração de copy via 9router e publicação em 12 canais sociais com validação de limites e geração de job.json.',
      metrics: '12 canais sociais configuráveis · CLI em simulação ou envio real',
      badge: null,
    },
  ] as const;

  const siteAtlasAreas = [
    { area: 'Portal Principal', route: '/', role: 'Entrada interativa com fluido e trilhas centrais' },
    { area: 'Guia de Cordas', route: '/guia-de-cordas', role: 'Comparador técnico com filtros por núcleo e timbre' },
    { area: 'Catálogo Musical', route: '/catalogo', role: 'Vitrine de cordas e busca de lojas/luthiers' },
    { area: 'Parceria de Lojas', route: '/musica/parceria-lojas', role: 'Página comercial de parceria paga para lojas' },
    { area: 'Renda Extra', route: '/programas', role: `${partnerCount || 65} programas, recursos e anúncios in-feed` },
    { area: 'Hub de Idiomas', route: '/idiomas', role: '10 idiomas com guias grátis e e-books digitais' },
    { area: 'Oferta de IA', route: '/ia/oferta', role: 'Curso IA na Prática com 3 planos e Estúdio' },
    { area: 'Bússola de Negócios', route: '/ofertas/bussola-negocios', role: 'Quiz adaptativo para o negócio ideal' },
    { area: 'Mural de Parceiros', route: '/mural-de-parceiros', role: 'Vitrine pública dos anunciantes ativos' },
    { area: 'Sugerir Recurso', route: '/sugerir', role: 'Formulário para indicar novos sites e links' },
  ] as const;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-neon">
            Administração · Hub Central
          </p>
          <h1 className="mt-1 font-playfair text-3xl font-bold">Painel de Administração</h1>
          <p className="mt-1 text-sm opacity-70">
            Central multi-área do ecossistema Portal NKL com indicadores globais e acesso direto às operações.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs">
            Perfil: <strong className="text-neon">{profile?.role ?? 'user'}</strong>
          </span>
          {!isAdmin && <AdminPromoteForm isBootstrap={adminCount === 0} />}
        </div>
      </div>

      {!isAdmin ? (
        <div className="rounded-xl border border-border bg-surface p-8 text-center">
          <p className="font-medium text-red-400">Acesso restrito a administradores.</p>
          <p className="mt-2 text-sm opacity-70">
            O primeiro admin é concedido por bootstrap; em seguida, apenas com o segredo de administrador.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          <AdminAreaNav active="hub" />

          <section aria-label="KPIs Executivos Globais" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="font-playfair text-xl font-bold">KPIs Executivos Globais</h2>
                <p className="text-xs opacity-70">
                  Resumo consolidado de crescimento, receita, catálogo e pendências operacionais.
                </p>
              </div>
              <Link
                href="/minha-conta"
                className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-bold text-neon hover:border-neon"
              >
                Abrir Área do Membro (/minha-conta)
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {executiveKpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="flex flex-col gap-1 rounded-xl border border-border bg-surface p-5"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wide opacity-60">
                    {kpi.label}
                  </span>
                  <span className={`font-playfair text-2xl font-bold ${kpi.accent}`}>
                    {kpi.value}
                  </span>
                  <span className="text-xs opacity-70">{kpi.detail}</span>
                </div>
              ))}
            </div>
          </section>

          <section aria-label="Áreas Dedicadas de Administração" className="space-y-4">
            <div>
              <h2 className="font-playfair text-xl font-bold">Áreas de Administração</h2>
              <p className="text-xs opacity-70">
                Selecione uma frente para gerenciar catálogos, finanças, conteúdo, moderação ou publicação.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {areaCards.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-neon"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-playfair text-lg font-bold text-foreground group-hover:text-neon">
                        {card.title}
                      </h3>
                      {card.badge && (
                        <span className="rounded-full border border-orange/40 bg-orange/10 px-2.5 py-0.5 text-[11px] font-bold text-orange">
                          {card.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed opacity-75">{card.description}</p>
                  </div>

                  <div className="space-y-3 border-t border-border/70 pt-3">
                    <p className="text-xs font-medium text-foreground/85">{card.metrics}</p>
                    <div className="flex items-center justify-between text-xs">
                      <code className="rounded bg-background px-2 py-0.5 text-[11px] opacity-70">
                        {card.href}
                      </code>
                      <span className="font-bold text-neon group-hover:underline">
                        Gerenciar área
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section aria-label="Atlas Visual do Site" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-playfair text-xl font-bold">
                  Atlas Visual das Áreas &amp; Páginas do Site
                </h2>
                <p className="text-xs opacity-70">
                  Atalhos diretos para revisar layout, contraste, fluidez e conversão das rotas públicas.
                </p>
              </div>
              <Link
                href="/programas/anuncie"
                className="rounded-lg border border-border px-3 py-1.5 text-xs font-bold hover:border-neon"
              >
                Checkout de Anúncios (/programas/anuncie)
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {siteAtlasAreas.map((item) => (
                <Link
                  key={item.route}
                  href={item.route}
                  className="group rounded-xl border border-border bg-surface p-3.5 transition-colors hover:border-neon"
                >
                  <p className="text-sm font-bold text-foreground group-hover:text-neon">
                    {item.area}
                  </p>
                  <code className="mt-1 block truncate rounded bg-background px-1.5 py-0.5 text-[10px] text-foreground/70">
                    {item.route}
                  </code>
                  <p className="mt-2 text-[11px] leading-relaxed opacity-70">{item.role}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
