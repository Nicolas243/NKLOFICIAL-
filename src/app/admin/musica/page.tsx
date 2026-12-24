import { redirect } from 'next/navigation';
import { eq } from 'drizzle-orm';
import { db } from '@/db';
import { userProfiles } from '@/db/schema';
import { createClient } from '@/lib/supabase/server';
import { getMusicAdminData } from '@/actions/admin-music';
import { AdminAreaNav } from '@/components/admin/admin-area-nav';
import { MusicModerationQueue } from '@/components/admin/music-moderation-queue';
import { MusicAdminManager } from '@/components/admin/music-admin-manager';

export const metadata = {
  title: 'NKL Musical | Admin Portal NKL',
};

export default async function AdminMusicPage() {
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
  const data = isAdmin ? await getMusicAdminData() : null;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="border-b border-border pb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-neon">
          Administração · NKL Musical
        </p>
        <h1 className="mt-1 font-playfair text-3xl font-bold">
          Catálogo de Cordas, Lojas &amp; Luthiers
        </h1>
        <p className="mt-1 text-sm opacity-75">
          Gerencie especificações técnicas, links de afiliados, núcleos canônicos e cadastros de parceiros musicais.
        </p>
      </div>

      <AdminAreaNav active="musica" />

      {!isAdmin || !data ? (
        <div className="rounded-xl border border-border bg-surface p-8 text-center">
          <p className="font-medium text-red-400">Acesso restrito a administradores.</p>
          <p className="mt-2 text-sm opacity-70">
            Esta área exige permissão administrativa para editar o catálogo musical e o diretório de parceiros.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <MusicAdminManager strings={data.strings} directories={data.directories} />
          <MusicModerationQueue
            suggestions={data.suggestions}
            communityChartSummary={data.communityChartSummary}
            pendingMigration={data.pendingMigration}
          />
        </div>
      )}
    </div>
  );
}
