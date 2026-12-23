import { redirect } from 'next/navigation';
import { eq } from 'drizzle-orm';
import { db } from '@/db';
import { userProfiles } from '@/db/schema';
import { createClient } from '@/lib/supabase/server';
import { getCoursesAdminData } from '@/actions/admin-courses';
import { AdminAreaNav } from '@/components/admin/admin-area-nav';
import { BusinessProfilesManager } from '@/components/admin/business-profiles-manager';

export const metadata = {
  title: 'Cursos IA, Idiomas e Bússola | Admin Portal NKL',
};

export default async function AdminCoursesPage() {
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
  const data = isAdmin ? await getCoursesAdminData() : null;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="border-b border-border pb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-neon">
          Administração · Cursos IA, Idiomas &amp; Bússola
        </p>
        <h1 className="mt-1 font-playfair text-3xl font-bold">
          Perfis de Negócio, Leads &amp; Produtos Educacionais
        </h1>
        <p className="mt-1 text-sm opacity-75">
          Acompanhe indicadores de IA e idiomas, gerencie o catálogo de perfis do Quiz Bússola e consulte leads recentes.
        </p>
      </div>

      <AdminAreaNav active="cursos" />

      {!isAdmin || !data ? (
        <div className="rounded-xl border border-border bg-surface p-8 text-center">
          <p className="font-medium text-red-400">Acesso restrito a administradores.</p>
          <p className="mt-2 text-sm opacity-70">
            Esta área exige permissão administrativa para gerenciar perfis de negócio e visualizar leads.
          </p>
        </div>
      ) : (
        <BusinessProfilesManager
          profiles={data.profiles}
          recentLeads={data.recentLeads}
          totalLeads={data.totalLeads}
          aiAccessGrantsCount={data.aiAccessGrantsCount}
          userEntitlementsCount={data.userEntitlementsCount}
          overview={data.overview}
        />
      )}
    </div>
  );
}
