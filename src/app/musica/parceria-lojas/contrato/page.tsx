import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PrintContractButton } from '@/components/music/music-store-partnership-client';
import {
  MUSIC_STORE_CONTRACT_CLAUSES,
  MUSIC_STORE_CONTRACT_VERSION,
  MUSIC_STORE_PLANS,
  MUSIC_STORE_PORTAL_SIGNATORY,
  formatBrlCents,
} from '@/lib/music-store-partnership';
import { absoluteSiteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contrato de Parceria — Lojas de Música',
  description:
    'Contrato pré-assinado para lojas parceiras na 5ª opção "Comprar em lojas parceiras" do Portal NKL, incluindo cláusula de não exclusividade.',
  alternates: { canonical: absoluteSiteUrl('/musica/parceria-lojas/contrato') },
};

export default function MusicStorePartnershipContractPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 md:py-14 print:max-w-none print:p-6 print:text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/musica/parceria-lojas"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-neon hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar para parceria de lojas</span>
        </Link>
        <PrintContractButton />
      </div>

      <article className="mt-6 rounded-2xl border border-border bg-surface/95 p-6 md:p-10 print:mt-0 print:rounded-none print:border-none print:bg-white print:p-0 print:shadow-none">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange print:text-slate-600">
          {MUSIC_STORE_PORTAL_SIGNATORY.brand} · Versão {MUSIC_STORE_CONTRACT_VERSION}
        </p>
        <h1 className="mt-3 font-playfair text-3xl font-bold leading-tight text-foreground md:text-5xl print:text-slate-900">
          Contrato de Parceria Comercial para Lojas de Música
        </h1>
        <p className="mt-4 rounded-xl border border-orange/35 bg-orange/10 p-4 text-sm leading-relaxed text-foreground/85 print:border-slate-400 print:bg-slate-50 print:text-slate-800">
          <strong className="text-foreground print:text-slate-900">Aviso de transparência e não exclusividade:</strong>{' '}
          este instrumento regula a participação na lista compartilhada{' '}
          <strong>&ldquo;Comprar em lojas parceiras&rdquo;</strong>, exibida junto às 4 plataformas tradicionais. Nenhuma modalidade confere exclusividade por produto, corda, marca ou categoria.
        </p>

        <section className="mt-8 rounded-xl border border-border bg-background/50 p-4 print:border-slate-300 print:bg-white">
          <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-foreground print:text-slate-900">
            Quadro resumo de modalidades e valores
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-foreground/80 print:text-slate-800">
            {MUSIC_STORE_PLANS.map((plan) => (
              <li
                key={plan.id}
                className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border/60 pb-2 last:border-b-0 last:pb-0 print:border-slate-200"
              >
                <span className="font-medium text-foreground print:text-slate-900">
                  {plan.name}
                </span>
                <span className="font-bold">
                  {formatBrlCents(plan.amountCents)} ({plan.billingLabel})
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 space-y-6">
          {MUSIC_STORE_CONTRACT_CLAUSES.map((clause) => (
            <section key={clause.title}>
              <h2 className="font-playfair text-xl font-bold text-foreground md:text-2xl print:text-slate-900">
                {clause.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80 print:text-slate-800">
                {clause.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-2 print:border-slate-400">
          <div className="rounded-xl border border-neon/35 bg-neon/5 p-5 print:border-slate-400 print:bg-slate-50">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-neon print:text-slate-700">
              Contratada — Pré-assinado
            </p>
            <p className="mt-4 font-playfair text-2xl italic text-foreground print:text-slate-900">
              {MUSIC_STORE_PORTAL_SIGNATORY.name}
            </p>
            <div className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-foreground/80 print:border-slate-300 print:text-slate-800">
              <p className="font-bold text-foreground print:text-slate-900">
                {MUSIC_STORE_PORTAL_SIGNATORY.brand}
              </p>
              <p>{MUSIC_STORE_PORTAL_SIGNATORY.role}</p>
              <p>{MUSIC_STORE_PORTAL_SIGNATORY.email}</p>
              <p>{MUSIC_STORE_PORTAL_SIGNATORY.city}</p>
              <p className="mt-1 font-semibold">
                Assinado eletronicamente em {MUSIC_STORE_PORTAL_SIGNATORY.signedDateLabel}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background/50 p-5 print:border-slate-400 print:bg-white">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-foreground/70 print:text-slate-700">
              Contratante — Loja Parceira
            </p>
            <div className="mt-10 border-t border-border pt-3 text-xs leading-relaxed text-foreground/80 print:border-slate-400 print:text-slate-800">
              <p>Assinatura do responsável legal / signatário</p>
              <p className="mt-2">Razão social / Nome da loja: ___________________________</p>
              <p className="mt-1">CNPJ / CPF: _________________________________________</p>
              <p className="mt-1">Plano contratado: ____________________________________</p>
              <p className="mt-1">Local e data: ________________________________________</p>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
