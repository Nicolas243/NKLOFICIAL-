import type { Metadata } from 'next';
import { Suspense, type ReactNode } from 'react';
import { SoundChartStudio } from '@/components/music/sound-chart-studio';
import { getAllStringsCatalog } from '@/lib/seo/string-catalog-all';
import { absoluteSiteUrl } from '@/lib/site';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Guia e Mapas de Timbre de Cordas e Equipamentos',
  description:
    'Explore 12 mapas interativos 2D de cordas, breus, cavaletes, espaleiras, queixeiras, arcos, estojos, tipos de instrumento, acessórios, surdinas, estandartes e espigões com avaliações e links para lojas.',
  alternates: { canonical: absoluteSiteUrl('/guia-de-cordas') },
};

function SoundChartLoadingFallback() {
  return (
    <div
      aria-busy="true"
      aria-label="Carregando mapas interativos de timbre"
      className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 md:p-6"
    >
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 12 }).map((_, idx) => (
          <div
            key={idx}
            className="h-9 w-28 animate-pulse rounded-xl border border-border bg-background/80"
          />
        ))}
      </div>
      <div className="h-[420px] w-full animate-pulse rounded-xl border border-border bg-background/70" />
    </div>
  );
}

export default async function GuiaDeCordasPage() {
  const allStrings = await getAllStringsCatalog().catch(() => []);

  const violinStrings = allStrings.map((row) => ({
    id: row.id,
    name: row.name,
    realPrice: row.realPrice,
    priceMin: row.priceMin,
    priceMax: row.priceMax,
    coreMaterial: row.coreMaterial,
    soundColor: row.soundColor,
    projection: row.projection,
    qualityLevel: row.qualityLevel,
    communityScore: row.communityScore,
    responseSpeed: row.responseSpeed,
    durability: row.durability,
    climateSensitivity: row.climateSensitivity,
    affiliateLinks:
      row.affiliateLinks &&
      typeof row.affiliateLinks === 'object' &&
      !Array.isArray(row.affiliateLinks)
        ? (row.affiliateLinks as Record<string, string>)
        : null,
  }));

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl px-4 py-8 flex flex-col gap-10">
      <header className="text-center max-w-3xl mx-auto space-y-3">
        <p className="inline-flex items-center rounded-full border border-neon/40 bg-surface px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-neon">
          Estúdio Técnico NKL Cordas
        </p>
        <h1 className="font-playfair text-3xl md:text-5xl font-bold leading-tight text-foreground">
          O Guia Definitivo e Mapas de Timbre
        </h1>
        <p className="text-sm md:text-base opacity-80 leading-relaxed">
          Compare 12 equipamentos em mapas visuais: cordas, breus, cavaletes, espaleiras,
          queixeiras, arcos, estojos, tipos de instrumento, acessórios, surdinas, estandartes
          e espigões, com filtros sob demanda, favoritos sincronizados e avaliações pessoais.
        </p>
      </header>

      <Suspense fallback={<SoundChartLoadingFallback />}>
        <SoundChartStudio violinStrings={violinStrings} />
      </Suspense>

      <div className="mx-auto w-full max-w-4xl flex flex-col gap-8 pt-2">
        {/* 1. Vocabulario do Timbre */}
        <section className="p-6 md:p-10 bg-surface border border-border rounded-xl hover:border-neon/60 transition-colors">
          <h2 className="font-playfair text-2xl font-bold text-neon border-b border-border pb-3 mb-5">
            1. O Vocabulário do Timbre
          </h2>
          <p className="leading-relaxed opacity-90 mb-4">
            Quando os luthiers e solistas conversam sobre som, eles usam palavras que parecem
            abstratas. Vamos traduzir o que essas cores significam na prática para o seu ouvido:
          </p>
          <ul className="space-y-4">
            {[
              {
                tag: 'Temperatura Grave',
                title: 'Som Quente',
                term: 'warm',
                desc: 'É um som redondo, macio e aveludado, parecido com o conforto de uma voz humana mais grave. Excelente para acalmar violinos de fábrica que vieram com som muito estridente ou fanhoso.',
              },
              {
                tag: 'Temperatura Aguda',
                title: 'Som Brilhante',
                term: 'brilliant',
                desc: 'É um som claro, agudo e vibrante que soa como um sino de cristal. Ele corta o ar. Perfeito para acordar violinos mais antigos ou de madeiras muito grossas que soam abafados.',
              },
              {
                tag: 'Projeção Direta',
                title: 'Som Focado',
                term: 'focused',
                desc: 'É um som direto, limpo e sem distrações. A nota sai exatamente como você tocou, sem muita ressonância sobrando no ar. Ótimo para gravar em estúdios ou para passagens rápidas de arco.',
              },
              {
                tag: 'Riqueza Harmônica',
                title: 'Som Complexo',
                term: 'complex',
                desc: 'O favorito dos solistas experientes. Uma única nota soa cheia de cores (harmônicos), parecendo que várias cordas estão vibrando ao mesmo tempo. É um som rico e cheio de textura.',
              },
            ].map((item) => (
              <li
                key={item.term}
                className="p-4 bg-background/70 border border-border/60 border-l-4 border-l-neon rounded-r-md"
              >
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <strong className="text-lg text-foreground">
                    {item.title}{' '}
                    <em className="italic text-base font-normal opacity-65">({item.term})</em>
                  </strong>
                  <span className="rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-neon">
                    {item.tag}
                  </span>
                </div>
                <span className="text-sm opacity-85 leading-relaxed block">{item.desc}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 2. Ciencia das Tensoes */}
        <section className="p-6 md:p-10 bg-surface border border-border rounded-xl hover:border-neon/60 transition-colors">
          <h2 className="font-playfair text-2xl font-bold text-neon border-b border-border pb-3 mb-5">
            2. A Ciência das Tensões{' '}
            <em className="italic text-base font-normal opacity-70">tension</em>
          </h2>
          <p className="leading-relaxed opacity-90 mb-4">
            A tensão é literalmente a força com que a corda é puxada. A maioria dos músicos passa a
            vida toda usando tensão Média, mas mudar isso pode ser a chave que faltava:
          </p>
          <ul className="space-y-4">
            {[
              {
                title: 'Tensão Baixa',
                term: 'Weich / Light',
                desc: 'A corda é mais fina. Fica super macia para os dedos (ótima para quem tem dor) e responde rápido a qualquer toque leve do arco. O som fica mais aberto, porém o violino perde volume máximo.',
              },
              {
                title: 'Tensão Média',
                term: 'Mittel / Medium',
                desc: 'O padrão que funciona na maioria dos instrumentos. É o ponto de equilíbrio desenhado pela fábrica. Se você não sabe o que o seu violino precisa, comece pela Média.',
              },
              {
                title: 'Tensão Alta',
                term: 'Stark / Heavy',
                desc: 'A corda é mais grossa. Exige que sua mão esquerda aperte com mais força e o arco precisa pesar mais. Em troca, entrega um volume elevado. Cuidado: em violinos antigos ou muito finos, o excesso de pressão pode sufocar o som em vez de aumentá-lo.',
              },
            ].map((item) => (
              <li
                key={item.term}
                className="p-4 bg-background/70 border border-border/60 border-l-4 border-l-neon rounded-r-md"
              >
                <strong className="block text-lg mb-1 text-foreground">
                  {item.title}{' '}
                  <em className="italic text-base font-normal opacity-65">({item.term})</em>
                </strong>
                <span className="text-sm opacity-85 leading-relaxed block">{item.desc}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. Metais do Revestimento */}
        <section className="p-6 md:p-10 bg-surface border border-border rounded-xl hover:border-neon/60 transition-colors">
          <h2 className="font-playfair text-2xl font-bold text-neon border-b border-border pb-3 mb-5">
            3. Os Metais do Revestimento{' '}
            <em className="italic text-base font-normal opacity-70">winding metals</em>
          </h2>
          <ul className="space-y-4">
            {(
              [
                {
                  symbol: 'Al',
                  title: 'Alumínio',
                  term: 'aluminium',
                  desc: 'O metal mais popular do mundo das cordas. Acessível, leve e com brilho alegre. Muito comum em cordas de estudo, mas oxida mais rápido com suor ácido.',
                },
                {
                  symbol: 'Ag',
                  title: 'Prata',
                  term: 'silver',
                  desc: 'Aquece e adoça o som. É a escolha clássica para as cordas Sol (G) e Ré (D) de linhas profissionais, dando timbre encorpado de concerto.',
                },
                {
                  symbol: 'Cr',
                  title: 'Cromo',
                  term: 'chrome steel',
                  desc: 'Muito duro e suave ao deslize. Usado em cordas de aço porque reduz bastante o ruído do dedo deslizando. Som direto e objetivo.',
                },
                {
                  symbol: 'W',
                  title: 'Tungstênio',
                  term: 'tungsten',
                  desc: 'O metal mais denso dessa indústria. Permite uma corda mais fina sem perder massa, abrindo espaço de vibração e entregando resposta imediata ao arco.',
                },
                {
                  symbol: 'Au',
                  title: 'Ouro',
                  term: 'gold / Goldbrokat',
                  desc: (
                    <>
                      Resistente à oxidação do suor. Ajuda a reduzir o apito{' '}
                      <em className="italic">(whistling)</em> da corda Mi solta, mantendo agudos
                      doces, puros e estáveis.
                    </>
                  ),
                },
              ] as Array<{ symbol: string; title: string; term: string; desc: ReactNode }>
            ).map((item) => (
              <li
                key={item.term}
                className="p-4 bg-background/70 border border-border/60 border-l-4 border-l-neon rounded-r-md flex gap-3 items-start"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-neon/40 bg-surface font-mono text-xs font-bold text-neon mt-0.5"
                >
                  {item.symbol}
                </span>
                <div className="min-w-0">
                  <strong className="block text-lg mb-1 text-foreground">
                    {item.title}{' '}
                    <em className="italic text-base font-normal opacity-65">({item.term})</em>
                  </strong>
                  <span className="text-sm opacity-85 leading-relaxed block">{item.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Bolinha ou Laco? */}
        <section className="p-6 md:p-10 bg-surface border border-border rounded-xl hover:border-neon/60 transition-colors">
          <h2 className="font-playfair text-2xl font-bold text-neon border-b border-border pb-3 mb-5">
            4. Bolinha ou Laço?{' '}
            <em className="italic text-base font-normal opacity-70">ball-end vs loop-end</em>
          </h2>
          <div className="overflow-x-auto rounded-lg border border-border bg-background/70">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th className="p-4 text-sm font-bold text-neon border-b border-border">
                    Finalização
                  </th>
                  <th className="p-4 text-sm font-bold text-neon border-b border-border">
                    Como usar
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="p-4 font-bold text-foreground whitespace-nowrap">
                    Bolinha <em className="italic font-normal opacity-65">ball-end</em>
                  </td>
                  <td className="p-4 text-sm opacity-85">
                    Cilindro de metal na ponta. É o padrão para 95% dos violinos de estudo e encaixa
                    em afinadores de duas garras.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-foreground whitespace-nowrap">
                    Laço <em className="italic font-normal opacity-65">loop-end</em>
                  </td>
                  <td className="p-4 text-sm opacity-85">
                    Ponta vazada em forma de anel, exclusiva para micro-afinadores de gancho simples.{' '}
                    <strong className="text-neon">Dica técnica:</strong> se você tentar encaixar uma
                    corda de laço num afinador de garra dupla, o anel vai arrebentar.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Anatomia Interna */}
        <section className="p-6 md:p-10 bg-surface border border-border rounded-xl hover:border-neon/60 transition-colors">
          <h2 className="font-playfair text-2xl font-bold text-neon border-b border-border pb-3 mb-5">
            5. A Anatomia Interna{' '}
            <em className="italic text-base font-normal opacity-70">the core</em>
          </h2>
          <p className="leading-relaxed opacity-90 mb-4">
            O que fica escondido por baixo do revestimento metálico é o esqueleto da corda. O
            material do núcleo dita o comportamento geral da sua afinação e do seu timbre.
          </p>
          <div className="overflow-x-auto rounded-lg border border-border bg-background/70">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th className="p-4 text-sm font-bold text-neon border-b border-border">Núcleo</th>
                  <th className="p-4 text-sm font-bold text-neon border-b border-border">
                    Comportamento
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    title: 'Tripa Natural',
                    term: 'gut core',
                    desc: 'Aveludada e histórica, o som dos mestres barrocos. Exige um toque sensível e sofre com mudanças de clima e umidade.',
                  },
                  {
                    title: 'Aço Sólido / Trançado',
                    term: 'solid / rope steel core',
                    desc: 'Estabilidade total de afinação. Responde rápido e oferece alta durabilidade. Muito indicada para estudo e clima úmido.',
                  },
                  {
                    title: 'Sintéticos / Perlon',
                    term: 'synthetic core',
                    desc: 'Une a estabilidade do aço com a riqueza de timbre da tripa. É o padrão moderno de linhas como Thomastik e Pirastro.',
                  },
                ].map((item) => (
                  <tr key={item.term} className="border-b border-border last:border-b-0">
                    <td className="p-4 font-bold text-foreground">
                      {item.title}{' '}
                      <em className="italic text-sm font-normal opacity-65 block sm:inline">
                        ({item.term})
                      </em>
                    </td>
                    <td className="p-4 text-sm opacity-85">{item.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
