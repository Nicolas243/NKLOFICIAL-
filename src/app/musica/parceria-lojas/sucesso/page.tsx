import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, FileText, Mail } from 'lucide-react';
import { MUSIC_STORE_PORTAL_SIGNATORY } from '@/lib/music-store-partnership';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Parceria Recebida — Lojas de Música',
  description:
    'Confirmação de contratação e próximos passos para enviar o catálogo da sua loja parceira ao Portal NKL.',
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function MusicStorePartnershipSuccessPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const sessionId =
    typeof params.session_id === 'string' && params.session_id.trim()
      ? params.session_id.trim()
      : null;

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12 md:py-16">
      <section className="rounded-2xl border border-neon/35 bg-income-surface/95 p-6 md:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-neon/35 bg-neon/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-neon">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Próximos passos</span>
        </div>

        <h1 className="mt-4 font-playfair text-3xl font-bold leading-tight text-foreground md:text-5xl">
          Solicitação de parceria registrada
        </h1>
        <p className="mt-4 text-base leading-relaxed text-foreground/80">
          Obrigado por escolher o Portal NKL para exibir sua loja na 5ª opção{' '}
          <strong className="text-foreground">&ldquo;Comprar em lojas parceiras&rdquo;</strong>.
          Assim que o Stripe concluir a confirmação do pagamento, nossa equipe editorial iniciará a validação do seu cadastro.
        </p>

        {sessionId ? (
          <div className="mt-5 rounded-xl border border-border bg-surface/90 p-4 text-xs text-foreground/75">
            <p className="font-bold uppercase tracking-[0.12em] text-foreground">
              Referência do checkout (inclua no e-mail)
            </p>
            <p className="mt-1 break-all font-mono text-sm text-foreground">{sessionId}</p>
          </div>
        ) : null}

        <div className="mt-7 space-y-4">
          <h2 className="font-playfair text-2xl font-bold text-foreground">
            O que enviar agora
          </h2>
          <ol className="space-y-3 text-sm leading-relaxed text-foreground/80">
            <li className="rounded-xl border border-border bg-surface/80 p-4">
              <strong className="text-foreground">1. Planilha de catálogo ou links de afiliado.</strong>{' '}
              Envie para{' '}
              <a
                href={`mailto:${MUSIC_STORE_PORTAL_SIGNATORY.email}?subject=Catalogo%20Parceria%20Loja%20de%20Musica`}
                className="font-semibold text-neon underline underline-offset-2"
              >
                {MUSIC_STORE_PORTAL_SIGNATORY.email}
              </a>{' '}
              o nome da loja, a referência do checkout acima e a lista de produtos (nome, marca, modelo, URL HTTPS segura e, no modelo afiliado, o link rastreável).
            </li>
            <li className="rounded-xl border border-border bg-surface/80 p-4">
              <strong className="text-foreground">2. Revisão editorial humana.</strong>{' '}
              Nossa equipe confere funcionamento dos links, conformidade com o contrato (incluindo originalidade, nota fiscal e garantia) e compatibilidade com os itens do Guia de Cordas em até 2 a 5 dias úteis após o recebimento completo do catálogo.
            </li>
            <li className="rounded-xl border border-border bg-surface/80 p-4">
              <strong className="text-foreground">3. Publicação na lista compartilhada.</strong>{' '}
              Após aprovação, sua loja passa a aparecer junto às demais lojas parceiras aprovadas na opção &ldquo;Comprar em lojas parceiras&rdquo;. Lembre-se de que o modelo é não exclusivo.
            </li>
          </ol>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/guia-de-cordas"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-neon px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 dark:text-slate-950"
          >
            <span>Ir para o Guia de Cordas</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={`mailto:${MUSIC_STORE_PORTAL_SIGNATORY.email}?subject=Catalogo%20Parceria%20Loja%20de%20Musica`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:border-neon hover:text-neon"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Enviar catálogo por e-mail</span>
          </a>
          <Link
            href="/musica/parceria-lojas/contrato"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground/80 transition hover:border-neon hover:text-foreground"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Ver contrato pré-assinado</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
