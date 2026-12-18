import type { Metadata } from 'next';
import Link from 'next/link';
import {
  approvePartnerSuggestion,
  getPartnerAdminData,
  rejectPartnerSuggestion,
} from '@/actions/partner-programs';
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
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-neon">Administração Comercial</p>
          <h1 className="font-playfair text-4xl font-bold">Gestão de Parcerias, Status e Cliques</h1>
          <p className="mt-2 opacity-75">
            Separe empresas que pagam ou estão em piloto das orgânicas, configure SubIDs por espaço e acompanhe cliques de saída.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin" className="rounded-lg border border-border px-4 py-2 text-sm font-bold hover:border-neon">
            ← Voltar para Admin Geral
          </Link>
          <Link href="/programas" className="rounded-lg bg-neon px-4 py-2 text-sm font-bold text-black hover:opacity-90">
            Ver catálogo público
          </Link>
        </div>
      </div>

      <PartnerCommercialManager programs={programs} summary={summary} />

      <section className="mt-14 space-y-4">
        <h2 className="font-playfair text-2xl font-bold">Sugestões pendentes ({suggestions.length})</h2>
        {suggestions.length === 0 ? (
          <p className="opacity-60">Nenhuma sugestão aguardando análise.</p>
        ) : suggestions.map((suggestion) => (
          <article key={suggestion.id} className="rounded-xl border border-border bg-surface p-5">
            <h3 className="font-bold">{suggestion.name}</h3>
            {suggestion.websiteUrl && (
              <a href={suggestion.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-neon hover:underline">
                {suggestion.websiteUrl}
              </a>
            )}
            <p className="mt-3 text-sm opacity-75">{suggestion.reason}</p>
            <div className="mt-4 flex gap-3">
              <form action={approvePartnerSuggestion}>
                <input type="hidden" name="id" value={suggestion.id} />
                <button type="submit" className="rounded-md bg-neon px-4 py-2 text-sm font-bold text-black">
                  Marcar analisada
                </button>
              </form>
              <form action={rejectPartnerSuggestion}>
                <input type="hidden" name="id" value={suggestion.id} />
                <button type="submit" className="rounded-md border border-red-500/50 px-4 py-2 text-sm font-bold text-red-400">
                  Arquivar
                </button>
              </form>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
