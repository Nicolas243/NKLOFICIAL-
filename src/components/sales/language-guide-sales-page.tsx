import type { Metadata } from 'next';
import Link from 'next/link';
import { AffiliateDisclaimer } from '@/components/affiliate-disclaimer';
import { LanguageAiAndPlanner } from '@/components/sales/language-ai-and-planner';
import { LanguageDecoyOffer } from '@/components/sales/language-decoy-offer';
import { absoluteSiteUrl } from '@/lib/site';
import { getLanguageEbookByOffer } from '@/lib/guide-offer';

export type LanguageGuideSlug =
  | 'italiano'
  | 'frances'
  | 'alemao'
  | 'espanhol'
  | 'chines'
  | 'russo'
  | 'japones'
  | 'coreano'
  | 'arabe';

const CONTENT: Record<LanguageGuideSlug, {
  offerVariant: string;
  title: string;
  description: string;
  topics: string[];
}> = {
  italiano: { offerVariant: 'italian-ebook-sales-page', title: 'Italiano para ganhar possibilidades', description: 'Um caminho prático para estudar italiano no celular, entender frases reais e abrir novas possibilidades culturais e profissionais.', topics: ['pronúncia e leitura sem complicação', 'frases para viagens, trabalho e rotina', 'gramática essencial em passos curtos', 'diálogos e exercícios de produção', 'plano de 90 dias com rastreador visual', 'áudio, IA e templates para continuar praticando'] },
  frances: { offerVariant: 'french-ebook-sales-page', title: 'Francês para ganhar possibilidades', description: 'Aprenda francês com situações reais, tradução em português e uma rotina que transforma pequenas sessões em progresso consistente.', topics: ['sons, acentos e leitura guiada', 'frases úteis para vida real', 'gramática que você realmente usa', 'diálogos de estudo e trabalho', 'plano de 90 dias com revisão', 'links de áudio e feedback com IA'] },
  alemao: { offerVariant: 'german-ebook-sales-page', title: 'Alemão para ganhar possibilidades', description: 'Um guia claro para construir frases em alemão, reconhecer padrões e praticar com confiança mesmo começando do zero.', topics: ['pronúncia e combinações de letras', 'ordem das palavras e casos essenciais', 'vocabulário de rotina e carreira', 'diálogos profissionais contextualizados', 'plano de 90 dias', 'templates e prompts de correção'] },
  espanhol: { offerVariant: 'spanish-ebook-sales-page', title: 'Espanhol para ganhar possibilidades', description: 'Estude espanhol com frases naturais, diferenças importantes do português e prática orientada para situações do dia a dia.', topics: ['falsos cognatos e pronúncia', 'conversas de viagem e trabalho', 'gramática essencial sem excesso', 'role-plays de situações reais', 'plano de 90 dias', 'áudios, IA e modelos prontos'] },
  chines: { offerVariant: 'mandarin-ebook-sales-page', title: 'Mandarim para ganhar possibilidades', description: 'Comece no mandarim com pinyin, tons, caracteres essenciais e diálogos curtos que você consegue repetir e revisar.', topics: ['tons, pinyin e memorização', 'frases de apresentação e rotina', 'estrutura de perguntas e respostas', 'diálogos com contexto profissional', 'plano de 90 dias', 'áudio, IA e templates de prática'] },
  russo: { offerVariant: 'russian-ebook-sales-page', title: 'Russo para ganhar possibilidades', description: 'Destrave o alfabeto cirílico em poucos dias e avance com frases reais para estudo, tecnologia, tradução e projetos internacionais.', topics: ['alfabeto cirílico e sons sem trauma', 'frases de apresentação, rotina e trabalho', 'casos essenciais em exemplos curtos', 'diálogos reais com transliteração guiada', 'plano de 90 dias com revisão espaçada', 'áudio, prompts de IA e checklists práticos'] },
  japones: { offerVariant: 'japanese-ebook-sales-page', title: 'Japonês para ganhar possibilidades', description: 'Domine hiragana, katakana e estruturas naturais do japonês cotidiano com rotina de 15 minutos por dia e apoio de IA.', topics: ['hiragana, katakana e primeiros kanji', 'níveis de polidez no trabalho e dia a dia', 'partículas essenciais sem decoreba', 'diálogos de viagem, cultura e carreira', 'plano de 90 dias com metas curtas', 'áudio nativo, prompts de IA e exercícios'] },
  coreano: { offerVariant: 'korean-ebook-sales-page', title: 'Coreano para ganhar possibilidades', description: 'Aprenda a ler hangul já na primeira semana e construa frases naturais para cultura, tecnologia, estudos e trabalho global.', topics: ['leitura completa do hangul em passos simples', 'frases do cotidiano e apresentações', 'partículas e verbos essenciais em contexto', 'diálogos reais com nível de formalidade', 'plano de 90 dias com revisões guiadas', 'áudio, IA de conversação e templates'] },
  arabe: { offerVariant: 'arabic-ebook-sales-page', title: 'Árabe para ganhar possibilidades', description: 'Comece no árabe moderno padrão com leitura guiada da direita para a esquerda, transliteração clara e foco em comunicação prática.', topics: ['alfabeto árabe e conexões de letras', 'pronúncia guiada com transliteração', 'cumprimentos, rotina e negócios internacionais', 'estruturas essenciais de frases e perguntas', 'plano de 90 dias para celular', 'áudio, prompts de IA e prática diária'] },
};

export function getLanguageGuideMetadata(slug: LanguageGuideSlug): Metadata {
  const content = CONTENT[slug];
  return {
    title: `${content.title} — E-book`,
    description: content.description,
    alternates: { canonical: absoluteSiteUrl(`/guias/${slug}`) },
  };
}

export function LanguageGuideSalesPage({
  slug,
  comingSoon,
}: {
  slug: LanguageGuideSlug;
  comingSoon?: boolean;
}) {
  const content = CONTENT[slug];
  const offer = getLanguageEbookByOffer(content.offerVariant);
  const isComingSoon = comingSoon ?? offer?.comingSoon ?? false;

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-8 md:pt-14">
      <section>
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange">E-book NKL · leitura no celular</p>
          {isComingSoon && (
            <span className="rounded-full border border-orange/40 bg-orange/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange">
              Em breve
            </span>
          )}
        </div>
        <h1 className="mt-4 font-playfair text-5xl font-bold leading-[1.02] md:text-7xl">{content.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground/75">{content.description}</p>
        <div className="mt-7 rounded-2xl border border-border bg-income-surface p-5">
          <p className="font-bold">{isComingSoon ? 'O que está sendo preparado na edição completa:' : 'Você vai encontrar:'}</p>
          <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            {content.topics.map((topic) => <li key={topic} className="flex gap-3"><span className="text-orange">✓</span><span>{topic}</span></li>)}
          </ul>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-foreground/65">
          {isComingSoon
            ? 'A edição completa paga com 100 lições autorais e 500 exemplos traduzidos por cores está atualmente em produção editorial. Enquanto finalizamos o material completo, você já pode estudar gratuitamente pelo guia interativo do Portal NKL.'
            : 'São 100 lições, 500 exemplos traduzidos por cores, links de pronúncia, diálogos e ferramentas práticas. O material ensina possibilidades, não garante renda ou contratação.'}
        </p>
      </section>

      {isComingSoon ? (
        <aside className="mt-8 rounded-2xl border border-orange/30 bg-income-surface p-6 shadow-[var(--card-shadow)] md:p-8">
          <div className="inline-flex items-center rounded-full border border-orange/40 bg-orange/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange">
            Em breve · Em produção editorial
          </div>
          <p className="mt-4 font-playfair text-3xl font-bold">Edição completa de 100 lições em preparação</p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/75">
            A edição paga de {offer?.language ?? slug} com 100 lições inéditas está passando por revisão editorial. O checkout permanece desativado até a publicação final.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={`/blog/aprender/${slug}`}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-orange px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-orange-dark"
            >
              Estudar agora na página gratuita de {offer?.language ?? slug}
            </Link>
            <Link
              href={`/guias/${slug}/ebook`}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-5 py-3 text-center text-sm font-bold transition hover:border-orange hover:text-orange"
            >
              Ver prévia do formato do e-book
            </Link>
          </div>
        </aside>
      ) : (
        <LanguageDecoyOffer
          language={offer?.language ?? slug}
          slug={slug}
          offerVariant={content.offerVariant}
          previewHref={`/guias/${slug}/ebook`}
          previewLabel="Abrir prévia paginada"
        />
      )}

      <LanguageAiAndPlanner language={offer?.language ?? slug} slug={slug} />
      <div className="mt-10"><AffiliateDisclaimer /></div>
      {offer === undefined && <p className="sr-only">Oferta indisponível.</p>}
    </main>
  );
}
