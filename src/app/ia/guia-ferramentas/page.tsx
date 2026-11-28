import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Compass, ExternalLink, Sparkles } from 'lucide-react';
import {
  AI_TOOL_CATEGORIES,
  AI_TOOLS_CATALOG,
  resolveAiToolHref,
} from '@/lib/ai-tools-catalog';
import { absoluteSiteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Guia de Ferramentas de IA para Renda Extra e Dia a Dia',
  description:
    'Descubra qual IA usar para cada objetivo: dia a dia, criar sites sem programar, agentes autônomos, vídeos, clipping e como transformar IA em renda extra real.',
  alternates: { canonical: absoluteSiteUrl('/ia/guia-ferramentas') },
};

export default function AiToolsGuidePage() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl space-y-10 px-4 py-8 sm:px-6 md:py-12">
      <header className="rounded-3xl border border-border bg-surface/95 p-6 shadow-sm backdrop-blur-md sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-neon/40 bg-neon/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-neon">
            <Sparkles size={13} aria-hidden="true" />
            <span>Guia Prático Portal NKL</span>
          </span>
          <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground/75">
            Gratuito · Atualizado 2026
          </span>
        </div>

        <h1 className="mt-4 max-w-3xl font-playfair text-3xl font-bold leading-tight text-foreground sm:text-5xl">
          Qual IA usar para o dia a dia, criar sites e gerar renda extra — sem complicação.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
          Você não precisa dominar 50 ferramentas. Separamos as melhores IAs por objetivo real para você escolher uma, testar de graça hoje e usar para economizar tempo ou vender serviços digitais.
        </p>

        <nav aria-label="Categorias de ferramentas de IA" className="mt-6 flex flex-wrap gap-2">
          {AI_TOOL_CATEGORIES.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="inline-flex min-h-10 items-center rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-bold text-foreground/85 transition hover:border-neon hover:text-neon"
            >
              {category.title}
            </a>
          ))}
        </nav>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-6">
          <Link
            href="/programas"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-neon px-5 py-2.5 text-sm font-bold text-black transition hover:opacity-90"
          >
            <span>Ver todas as oportunidades de renda extra</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link
            href="/ofertas/bussola-negocios"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-bold text-foreground transition hover:border-neon hover:text-neon"
          >
            <Compass size={15} aria-hidden="true" />
            <span>Não sabe qual caminho escolher? Simular na Bússola IA</span>
          </Link>
        </div>
      </header>

      <section className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-5 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
          Regra simples para iniciantes (zero medo)
        </p>
        <div className="mt-3 grid gap-4 md:grid-cols-3">
          {[
            '1. Escolha apenas 1 categoria abaixo que resolva um problema real hoje.',
            '2. Comece sempre no plano gratuito — nunca pague assinatura antes de testar.',
            '3. Transforme o resultado em entrega simples (1 site, 10 cortes ou 1 automação) antes de escalar.',
          ].map((tip) => (
            <p key={tip} className="flex items-start gap-2 text-sm font-medium leading-relaxed text-foreground/85">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{tip}</span>
            </p>
          ))}
        </div>
      </section>

      <div className="space-y-12">
        {AI_TOOL_CATEGORIES.map((category) => {
          const tools = AI_TOOLS_CATALOG.filter((tool) => tool.category === category.id);
          return (
            <section
              key={category.id}
              id={category.id}
              className="scroll-mt-24 space-y-5"
              aria-labelledby={`heading-${category.id}`}
            >
              <div className="border-b border-border pb-3">
                <h2 id={`heading-${category.id}`} className="font-playfair text-2xl font-bold sm:text-3xl">
                  {category.title}
                </h2>
                <p className="mt-1 text-sm text-foreground/75">{category.subtitle}</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {tools.map((tool) => {
                  const href = resolveAiToolHref(tool);
                  const isSponsored = Boolean(tool.affiliateUrl);
                  return (
                    <article
                      key={tool.id}
                      className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                        tool.highlight
                          ? 'border-neon/50 bg-surface/95 shadow-sm'
                          : 'border-border bg-surface/80'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-playfair text-xl font-bold text-foreground">
                            {tool.name}
                          </h3>
                          <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-bold text-foreground/75">
                            Grátis: {tool.freePlan}
                          </span>
                        </div>
                        <p className="mt-2 text-sm font-semibold text-foreground/90">{tool.tagline}</p>
                        <p className="mt-2 text-xs leading-relaxed text-foreground/70">
                          <strong className="text-foreground">Melhor uso:</strong> {tool.bestFor}
                        </p>
                        <div className="mt-3 rounded-xl border border-orange/25 bg-orange/5 p-3">
                          <p className="text-xs leading-relaxed text-foreground/85">
                            <strong className="text-orange-700 dark:text-orange-300">Como gerar renda extra:</strong>{' '}
                            {tool.howToMakeMoney}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3 pt-2">
                        <a
                          href={href}
                          target="_blank"
                          rel={isSponsored ? 'noopener noreferrer sponsored' : 'noopener noreferrer'}
                          className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-neon px-4 py-2 text-xs font-bold text-black transition hover:opacity-90"
                        >
                          <span>Abrir {tool.name.split(' ')[0]}</span>
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                        <Link
                          href="/programas"
                          className="text-xs font-bold text-foreground/70 underline underline-offset-2 hover:text-neon"
                        >
                          Ver vagas relacionadas
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <section className="rounded-3xl border border-orange/35 bg-income-surface p-6 text-center sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange">Próximo passo prático</p>
        <h2 className="mt-2 font-playfair text-2xl font-bold sm:text-3xl">
          Quer aprender IA na prática ou descobrir qual negócio combina com você?
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-foreground/75">
          Combine as ferramentas acima com um plano simples de 7 dias para sair apenas da curiosidade e colocar seu primeiro projeto no ar.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/ia"
            className="inline-flex min-h-11 items-center rounded-xl bg-orange px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-dark"
          >
            Conhecer IA na Prática NKL
          </Link>
          <Link
            href="/ofertas/bussola-negocios"
            className="inline-flex min-h-11 items-center rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-bold text-foreground transition hover:border-neon hover:text-neon"
          >
            Testar a Bússola de Negócios IA
          </Link>
        </div>
      </section>
    </div>
  );
}
