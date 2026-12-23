import { redirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { eq } from 'drizzle-orm';
import { createClient } from '@/lib/supabase/server';
import { db } from '@/db';
import {
  businessDirectory,
  entityReports,
  pushSubscriptions,
  teacherReviews,
  userProfiles,
} from '@/db/schema';
import { getNewsFeed } from '@/actions/news';
import {
  approveNewsSuggestion,
  deleteNews,
  getPendingNewsSuggestions,
  publishNews,
  rejectNewsSuggestion,
} from '@/actions/news-admin';
import { dispatchSubAppNotification } from '@/actions/admin-push';
import {
  setEntitySuspensionStateAction,
  updateEntityReportStatusAction,
} from '@/actions/moderation-and-reviews';
import { getServerPushConfiguration } from '@/lib/notifications/push';
import { AdminAreaNav } from '@/components/admin/admin-area-nav';

export const metadata = {
  title: 'Comunidade, Notícias & Push | Admin Portal NKL',
};

export default async function AdminComunidadePage() {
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
  const pushConfig = getServerPushConfiguration();

  const [
    news,
    pendingSuggestions,
    reports,
    confidentialReviews,
    suspendedProfiles,
    suspendedDirectories,
    pushSubRows,
  ] = await Promise.all([
    isAdmin ? getNewsFeed() : Promise.resolve([]),
    isAdmin ? getPendingNewsSuggestions() : Promise.resolve([]),
    isAdmin
      ? db.select().from(entityReports).orderBy(entityReports.createdAt)
      : Promise.resolve([]),
    isAdmin
      ? db.select().from(teacherReviews).where(eq(teacherReviews.visibility, 'admin_only'))
      : Promise.resolve([]),
    isAdmin
      ? db
          .select({
            id: userProfiles.id,
            name: userProfiles.fullName,
            count: userProfiles.resolvedReportsCount,
            suspendedAt: userProfiles.suspendedAt,
          })
          .from(userProfiles)
          .where(eq(userProfiles.isSuspended, true))
      : Promise.resolve([]),
    isAdmin
      ? db
          .select({
            id: businessDirectory.id,
            name: businessDirectory.businessName,
            count: businessDirectory.resolvedReportsCount,
            suspendedAt: businessDirectory.suspendedAt,
          })
          .from(businessDirectory)
          .where(eq(businessDirectory.isSuspended, true))
      : Promise.resolve([]),
    isAdmin
      ? db.select({ appScope: pushSubscriptions.appScope }).from(pushSubscriptions)
      : Promise.resolve([]),
  ]);

  const scopeCounts: Record<string, number> = {
    portal: 0,
    'renda-extra': 0,
    musica: 0,
    idiomas: 0,
    ia: 0,
  };
  for (const row of pushSubRows) {
    const scope = row.appScope || 'portal';
    scopeCounts[scope] = (scopeCounts[scope] ?? 0) + 1;
  }

  const suspendedEntities = [
    ...suspendedProfiles.map((item) => ({ ...item, type: 'user' as const })),
    ...suspendedDirectories.map((item) => ({ ...item, type: 'directory' as const })),
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-neon">
            Administração · Editorial e Segurança
          </p>
          <h1 className="mt-1 font-playfair text-3xl font-bold">
            Comunidade, Notícias &amp; Push
          </h1>
          <p className="mt-1 text-sm opacity-75">
            Notificações segmentadas por app instalado, publicação de notícias, fila de aprovação, denúncias e reabilitação de entidades.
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
            Esta área exige perfil de administrador para enviar notificações, publicar notícias e moderar denúncias.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          <AdminAreaNav active="comunidade" />

          <section
            aria-label="Apps Instalados e Notificações por Área"
            className="space-y-5 rounded-xl border border-border bg-surface p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-playfair text-xl font-bold">
                  Apps Instalados e Notificações por Área
                </h2>
                <p className="mt-1 text-sm opacity-70">
                  Envie comunicados segmentados por sub-app instalado (Portal NKL, Renda Extra, Música, Idiomas ou IA).
                </p>
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-bold ${
                  pushConfig.enabled
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                    : 'border-orange/40 bg-orange/10 text-orange'
                }`}
              >
                {pushConfig.enabled
                  ? 'Web Push VAPID ativo'
                  : 'In-app ativo (adicione VAPID para Push OS)'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {Object.entries(scopeCounts).map(([scope, total]) => (
                <div key={scope} className="rounded-lg border border-border bg-background p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider opacity-60">
                    {scope}
                  </p>
                  <p className="mt-1 font-playfair text-2xl font-bold text-neon">{total}</p>
                </div>
              ))}
            </div>

            <form action={dispatchSubAppNotification} className="space-y-3 border-t border-border pt-4">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-[0.35fr_0.65fr]">
                <select
                  name="appScope"
                  defaultValue="all"
                  className="rounded-md border border-border bg-background p-3 text-sm"
                >
                  <option value="all">Todos os apps instalados</option>
                  <option value="portal">Portal NKL (Geral)</option>
                  <option value="renda-extra">Renda Extra</option>
                  <option value="musica">Música</option>
                  <option value="idiomas">Idiomas</option>
                  <option value="ia">IA na Prática</option>
                </select>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="Título da notificação"
                  className="rounded-md border border-border bg-background p-3 text-sm"
                />
              </div>
              <textarea
                name="message"
                rows={3}
                required
                placeholder="Mensagem clara para os usuários dessa área..."
                className="w-full rounded-md border border-border bg-background p-3 text-sm"
              />
              <button
                type="submit"
                className="rounded-md bg-neon px-5 py-2.5 text-sm font-bold text-black hover:opacity-90"
              >
                Enviar notificação segmentada
              </button>
            </form>
          </section>

          <section className="rounded-xl border border-border bg-surface p-6">
            <h2 className="mb-6 font-playfair text-xl font-bold">Publicar Nova Notícia</h2>
            <form action={publishNews} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="Título"
                  className="rounded-md border border-border bg-background p-3 text-sm"
                />
                <input
                  type="text"
                  name="tags"
                  placeholder="Tags (vírgula)"
                  className="rounded-md border border-border bg-background p-3 text-sm"
                />
              </div>
              <textarea
                name="content"
                rows={4}
                required
                placeholder="Conteúdo..."
                className="w-full rounded-md border border-border bg-background p-3 text-sm"
              />
              <input
                type="file"
                name="image"
                accept="image/png, image/jpeg, image/webp"
                required
                className="w-full rounded-md border border-border p-2 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-md bg-neon py-3 font-bold text-black hover:opacity-90"
              >
                Publicar Notícia
              </button>
            </form>
          </section>

          <section className="rounded-xl border border-border bg-surface p-6">
            <h2 className="mb-6 font-playfair text-xl font-bold">
              Fila de Aprovação de Sugestões de Notícias ({pendingSuggestions.length})
            </h2>
            {pendingSuggestions.length === 0 ? (
              <p className="text-sm opacity-60">Nenhuma sugestão de notícia pendente.</p>
            ) : (
              <div className="flex flex-col gap-4">
                {pendingSuggestions.map((suggestion) => (
                  <article
                    key={suggestion.id}
                    className="flex flex-col gap-2 rounded-lg border border-border p-4"
                  >
                    <h3 className="text-sm font-bold">{suggestion.title}</h3>
                    <p className="line-clamp-2 text-xs opacity-70">{suggestion.contentOrLink}</p>
                    <div className="text-xs opacity-50">
                      Sugerido por: {suggestion.suggestedBy ?? 'Anônimo'} ·{' '}
                      {new Date(suggestion.createdAt).toLocaleDateString('pt-BR')}
                    </div>
                    <div className="mt-1 flex items-center gap-3">
                      <form action={approveNewsSuggestion}>
                        <input type="hidden" name="suggestionId" value={suggestion.id} />
                        <button
                          type="submit"
                          className="rounded-md bg-neon px-4 py-1.5 text-xs font-bold text-black hover:opacity-90"
                        >
                          Aprovar
                        </button>
                      </form>
                      <form action={rejectNewsSuggestion}>
                        <input type="hidden" name="suggestionId" value={suggestion.id} />
                        <button
                          type="submit"
                          className="rounded-md border border-red-500/50 px-4 py-1.5 text-xs text-red-400 hover:bg-red-500/10"
                        >
                          Rejeitar
                        </button>
                      </form>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="space-y-4">
            <h2 className="font-playfair text-xl font-bold">
              Notícias Publicadas ({news.length})
            </h2>
            {news.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border p-5 text-sm opacity-70">
                Nenhuma notícia publicada ainda.
              </p>
            ) : (
              news.map((item) => (
                <article
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-lg border border-border bg-surface p-4"
                >
                  <div className="flex items-center gap-4">
                    {item.imageUrl && (
                      <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded bg-background">
                        <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
                      </div>
                    )}
                    <div>
                      <h3 className="text-sm font-bold">{item.title}</h3>
                      <p className="text-xs opacity-60">
                        {new Date(item.createdAt).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                  <form action={deleteNews}>
                    <input type="hidden" name="newsId" value={item.id} />
                    <button
                      type="submit"
                      className="rounded-md border border-red-500/50 px-3 py-1 text-xs text-red-400 hover:bg-red-500/10"
                    >
                      Excluir
                    </button>
                  </form>
                </article>
              ))
            )}
          </section>

          <section className="space-y-4">
            <h2 className="font-playfair text-xl font-bold">
              Moderação, Denúncias &amp; Avaliações Confidenciais
            </h2>
            <div className="space-y-3">
              {reports.length === 0 ? (
                <p className="rounded-xl border border-dashed border-border p-5 text-sm opacity-70">
                  Nenhuma denúncia registrada.
                </p>
              ) : (
                reports.map((report) => (
                  <article
                    key={report.id}
                    className="rounded-xl border border-border bg-surface p-5"
                  >
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="font-bold">
                        {report.targetType} · {report.reason}
                      </p>
                      <span className="text-xs uppercase text-neon">{report.status}</span>
                    </div>
                    <p className="mt-2 text-sm opacity-80">{report.details}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(['under_review', 'resolved', 'dismissed'] as const).map((status) => (
                        <form key={status} action={updateEntityReportStatusAction}>
                          <input type="hidden" name="reportId" value={report.id} />
                          <input type="hidden" name="status" value={status} />
                          <button
                            type="submit"
                            className="rounded-md border border-border px-3 py-1.5 text-xs hover:border-neon"
                          >
                            {status}
                          </button>
                        </form>
                      ))}
                    </div>
                  </article>
                ))
              )}
            </div>
            <div className="space-y-3">
              <h3 className="font-bold">Avaliações confidenciais</h3>
              {confidentialReviews.length === 0 ? (
                <p className="text-sm opacity-70">Nenhuma avaliação confidencial.</p>
              ) : (
                confidentialReviews.map((review) => (
                  <article
                    key={review.id}
                    className="rounded-xl border border-border bg-surface p-5"
                  >
                    <p className="font-bold text-neon">{review.rating}/5</p>
                    <p className="mt-2 text-sm">{review.comment}</p>
                  </article>
                ))
              )}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-playfair text-xl font-bold">
              Entidades Suspensas Aguardando Análise ({suspendedEntities.length})
            </h2>
            {suspendedEntities.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border p-5 text-sm opacity-70">
                Nenhuma conta ou perfil suspenso no momento.
              </p>
            ) : (
              suspendedEntities.map((item) => (
                <article
                  key={`${item.type}-${item.id}`}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-5"
                >
                  <div>
                    <p className="font-bold">{item.name ?? 'Sem nome'}</p>
                    <p className="text-xs opacity-70">
                      {item.type} · {item.count} denúncias procedentes ·{' '}
                      {item.suspendedAt?.toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <form action={setEntitySuspensionStateAction}>
                    <input type="hidden" name="entityType" value={item.type} />
                    <input type="hidden" name="entityId" value={item.id} />
                    <input type="hidden" name="suspend" value="false" />
                    <button
                      type="submit"
                      className="rounded-md border border-neon px-3 py-2 text-sm font-bold text-neon hover:bg-neon/10"
                    >
                      Reabilitar Conta/Perfil
                    </button>
                  </form>
                </article>
              ))
            )}
          </section>
        </div>
      )}
    </div>
  );
}
