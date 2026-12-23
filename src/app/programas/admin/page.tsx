import type { Metadata } from 'next';
import Link from 'next/link';
import { getPartnerAdminData } from '@/actions/partner-programs';
import { AdminAreaNav } from '@/components/admin/admin-area-nav';
import { PartnerCommercialManager } from '@/components/admin/partner-commercial-manager';

export const metadata: Metadata = {
  title: 'Administração de Programas | Portal NKL',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function PartnerProgramsAdminPage() {
  const { programs, suggestions, summary } = await getPartnerAdminData();

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-[120px]">
      <AdminAreaNav active="programas" />

      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-neon">Administração Comercial</p>
          <h1 className="font-playfair text-4xl font-bold">Gestão de Cards, Parcerias e SubIDs</h1>
          <p className="mt-2 opacity-75">
            Crie e edite oportunidades, configure dispositivos, selo Melhor para Começar, SubIDs padrão, subtrabalhos e acompanhe cliques de saída.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin" className="rounded-lg border border-border px-4 py-2 text-sm font-bold hover:border-neon">
            Voltar para Admin Geral
          </Link>
          <Link href="/programas" className="rounded-lg bg-neon px-4 py-2 text-sm font-bold text-white hover:opacity-90 dark:text-slate-950">
            Ver catálogo público
          </Link>
        </div>
      </div>

      <PartnerCommercialManager
        programs={programs}
        summary={summary}
        suggestions={suggestions}
      />
    </div>
  );
}
