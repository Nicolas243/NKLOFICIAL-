import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAiLearningAccess } from '@/actions/ai-learning';
import { hasProductEntitlement } from '@/lib/entitlements';

export const metadata = { title: 'Playbook e ferramentas | IA na Prática NKL' };

const checklists = [
  {
    title: 'Antes de enviar um prompt',
    items: [
      'Defina o resultado esperado em uma frase objetiva',
      'Remova dados pessoais, senhas, CPF e contratos confidenciais',
      'Explique público, contexto, restrições e o que NÃO deve ser inventado',
      'Peça um formato verificável (tabela, tópicos curtos ou JSON)',
    ],
  },
  {
    title: 'Antes de acreditar na resposta',
    items: [
      'Classifique cada trecho como fato, hipótese ou recomendação',
      'Confira data e fonte primária oficial quando envolver dinheiro ou lei',
      'Avalie o impacto financeiro ou reputacional de um possível erro',
      'Peça uma segunda opinião independente para decisões irreversíveis',
    ],
  },
  {
    title: 'Antes de publicar ou executar',
    items: [
      'Revise tom, clareza, acessibilidade e direitos de uso',
      'Teste sempre um caso pequeno e reversível antes de escalar',
      'Confirme que nenhum número, depoimento ou link foi inventado',
      'Registre a decisão final e a próxima ação observável',
    ],
  },
];

const MODEL_MATRIX = [
  {
    tool: 'ChatGPT',
    bestFor: 'Versatilidade diária, voz em tempo real no celular, criação de rascunhos e ideias rápidas',
    avoidFor: 'Confiar sem checar links/números em temas recentes sem modo busca ativo',
    freeTier: 'Bom para começar com limite diário nos modelos mais fortes',
  },
  {
    tool: 'Claude',
    bestFor: 'Textos naturais com menos cara de robô, revisão profunda de documentos longos e código/estruturas complexas',
    avoidFor: 'Pesquisa web em tempo real quando precisa de múltiplos preços locais do dia',
    freeTier: 'Cota diária enxuta; excelente quando você escreve prompts completos de uma vez',
  },
  {
    tool: 'Gemini',
    bestFor: 'Integração nativa com Google Docs/Gmail/Drive, vídeos do YouTube e leitura multimodal de imagens',
    avoidFor: 'Copiar recomendações técnicas sem revisar detalhes específicos do seu contexto',
    freeTier: 'Generoso no uso diário com conta Google pessoal',
  },
  {
    tool: 'NotebookLM',
    bestFor: 'Estudar PDFs, apostilas, leis e contratos usando EXCLUSIVAMENTE suas próprias fontes + resumos em áudio',
    avoidFor: 'Perguntar fatos gerais da internet fora dos documentos enviados',
    freeTier: 'Excelente plano gratuito para estudantes e concurseiros',
  },
  {
    tool: 'Perplexity',
    bestFor: 'Pesquisas com citações clicáveis em tempo real e comparação rápida de plataformas e ferramentas',
    avoidFor: 'Redação criativa longa ou desenvolvimento de código complexo',
    freeTier: 'Ótimo para checagem rápida com fontes primárias',
  },
];

const WORKFLOWS_15MIN = [
  {
    title: '1. Aprender qualquer tema difícil em 15 minutos',
    steps: [
      'Min 1–3: Peça uma analogia do cotidiano brasileiro e os 3 conceitos que sustentam 80% do tema.',
      'Min 4–8: Explique com suas palavras e peça para a IA apontar exatamente onde seu raciocínio falhou.',
      'Min 9–15: Resolva 3 perguntas práticas criadas pela IA e salve os erros para revisar em 3 dias.',
    ],
  },
  {
    title: '2. Montar proposta freelancer que fecha cliente (PT-BR ou Inglês)',
    steps: [
      'Min 1–4: Cole a descrição do projeto e peça para a IA listar a dor principal do cliente e 2 riscos ocultos.',
      'Min 5–10: Gere uma proposta curta (até 120 palavras) mostrando solução, prazo e uma amostra concreta.',
      'Min 11–15: Revise para remover frases genéricas e leia em voz alta antes de enviar.',
    ],
  },
  {
    title: '3. Planejar 7 dias de conteúdo útil sem cara de robô',
    steps: [
      'Min 1–5: Forneça 3 dúvidas reais que seu público faz no WhatsApp, comentários ou atendimento.',
      'Min 6–10: Transforme cada dúvida em 1 gancho honesto, 3 pontos práticos e 1 chamada clara.',
      'Min 11–15: Reescreva os inícios com o seu vocabulário natural para manter autenticidade.',
    ],
  },
  {
    title: '4. Organizar semana corrida e finanças pessoais',
    steps: [
      'Min 1–5: Despeje tarefas e contas (sem CPF, senha ou número de cartão) em texto corrido.',
      'Min 6–10: Peça agrupamento por impacto financeiro, urgência real e próxima ação de até 25 minutos.',
      'Min 11–15: Corte metade da lista e agende apenas 3 prioridades inegociáveis.',
    ],
  },
  {
    title: '5. Auditar uma oportunidade antes de investir tempo ou dinheiro',
    steps: [
      'Min 1–5: Cole a promessa da oferta ou site e peça lista de afirmações que exigem prova independente.',
      'Min 6–10: Verifique domínio, reclamações recentes e saque mínimo em fontes fora da página oficial.',
      'Min 11–15: Calcule o ganho real POR HORA e compare com as alternativas do catálogo Portal NKL.',
    ],
  },
];

export default async function AiToolsPage() {
  const access = await getAiLearningAccess();
  const hasEntitlement = await hasProductEntitlement(access.userId, 'curso-ia-pratica');
  if (!access.hasAccess && !hasEntitlement) redirect('/ia/oferta');

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <Link href="/ia/curso" className="text-sm font-semibold text-neon hover:underline">← Voltar ao curso</Link>
      <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-neon">Playbook operacional</p>
      <h1 className="mt-2 font-playfair text-4xl font-bold md:text-5xl">Qual IA usar, em qual ordem e com segurança</h1>
      <p className="mt-4 max-w-3xl leading-relaxed opacity-75">
        Use este playbook como referência rápida no dia a dia. Ele combina matriz de escolha de modelos, 5 fluxos de 15 minutos e listas de conferência para evitar erro bobo ou vazamento de dados.
      </p>

      <section className="mt-10" aria-labelledby="matrix-heading">
        <h2 id="matrix-heading" className="font-playfair text-3xl font-bold">Matriz de decisão: qual IA escolher</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-surface/70">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider opacity-70">
                <th className="p-4">Ferramenta</th>
                <th className="p-4">Onde brilha</th>
                <th className="p-4">Cuidado principal</th>
                <th className="p-4">Plano gratuito</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {MODEL_MATRIX.map((row) => (
                <tr key={row.tool}>
                  <td className="p-4 font-bold text-neon">{row.tool}</td>
                  <td className="p-4 leading-relaxed opacity-90">{row.bestFor}</td>
                  <td className="p-4 leading-relaxed opacity-75">{row.avoidFor}</td>
                  <td className="p-4 leading-relaxed opacity-80">{row.freeTier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="workflows-heading">
        <h2 id="workflows-heading" className="font-playfair text-3xl font-bold">5 fluxos prontos de 15 minutos</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {WORKFLOWS_15MIN.map((flow) => (
            <article key={flow.title} className="rounded-2xl border border-border bg-surface/70 p-5">
              <h3 className="text-lg font-bold">{flow.title}</h3>
              <ol className="mt-3 space-y-2 text-sm leading-relaxed opacity-85">
                {flow.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="checklists-heading">
        <h2 id="checklists-heading" className="font-playfair text-3xl font-bold">Checklists de conferência</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {checklists.map((checklist) => (
            <article key={checklist.title} className="rounded-2xl border border-border bg-surface/70 p-5">
              <h3 className="text-lg font-bold">{checklist.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed opacity-80">
                {checklist.items.map((item) => <li key={item}>□ {item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-neon/30 bg-neon/5 p-6">
        <h2 className="font-playfair text-3xl font-bold">Regra de ouro para guardar</h2>
        <p className="mt-3 max-w-3xl leading-relaxed opacity-85">
          Quanto maior o impacto da decisão (dinheiro, saúde, trabalho, reputação ou contrato), menor deve ser sua tolerância a respostas sem fonte primária, sem teste pequeno ou sem revisão humana.
        </p>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/ia/prompts" className="inline-flex min-h-11 items-center rounded-lg bg-neon px-5 py-3 font-bold text-black hover:opacity-90">
          Abrir biblioteca de prompts
        </Link>
        <Link href="/ia/guia-ferramentas" className="inline-flex min-h-11 items-center rounded-lg border border-border px-5 py-3 font-bold hover:border-neon">
          Ver catálogo de 16 ferramentas de IA
        </Link>
      </div>
    </main>
  );
}
