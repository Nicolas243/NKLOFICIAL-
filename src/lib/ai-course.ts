import { AI_PRODUCT_KEY } from '@/lib/ai-product';

export { AI_PRODUCT_KEY };
export const AI_COURSE_PRODUCT_KEY = AI_PRODUCT_KEY;
export const AI_NOTEBOOKLM_BONUS_BANNER =
  'Prêmio em breve — Áudios Progressivos no NotebookLM chegando para alunos';

export type AiCourseLesson = {
  id: string;
  moduleSlug: string;
  title: string;
  objective: string;
  explanation: string;
  exampleBad: string;
  exampleBetter: string;
  exercise: string;
  checklist: readonly string[];
  durationMinutes?: number;
  keyTakeaways?: readonly string[];
  stepByStep?: readonly { title: string; detail: string }[];
  copyablePrompt?: { title: string; prompt: string; howToAdapt: string };
  realCaseStudy?: { scenario: string; before: string; after: string; result: string };
  commonMistakes?: readonly string[];
  quiz?: {
    question: string;
    options: readonly string[];
    correctIndex: number;
    explanation: string;
  };
};

export type AiCourseModule = {
  slug: string;
  title: string;
  summary: string;
  unlockAfterDays: number;
  notebookLmFormat: string;
  videoEmbedUrl?: string;
  audioUrl?: string;
  lessons: readonly AiCourseLesson[];
};

export type AiProgress = {
  completed: number;
  total: number;
  percentage: number;
};

export const AI_COURSE_MODULES: readonly AiCourseModule[] = [
  // =========================================================================
  // MODULO 1: PENSAR COM IA
  // =========================================================================
  {
    slug: 'pensar-com-ia',
    title: 'Como pensar com IA',
    summary: 'Entenda capacidades, limites, contexto, escolha de modelo, privacidade e revisão humana.',
    unlockAfterDays: 0,
    notebookLmFormat: 'Prêmio em breve — Resumo em áudio no NotebookLM + Guia interativo',
    lessons: [
      {
        id: 'pensar-com-ia-contexto',
        moduleSlug: 'pensar-com-ia',
        title: 'Contexto é parte da resposta',
        durationMinutes: 12,
        objective: 'Fornecer objetivo, público, restrições e formato antes de pedir qualquer entrega para sair de respostas genéricas.',
        explanation:
          'Pense em um modelo de linguagem como um estagiário brilhante que acabou de entrar na sua sala sem conhecer a sua empresa, o seu bairro nem o seu cliente. Ele sabe escrever muito bem, conhece dezenas de assuntos e responde em segundos, mas não consegue ler a sua mente. Quando você digita uma frase solta como "escreve um texto de vendas", o modelo precisa chutar o público, o produto, o preço, o tom e o canal. Para não errar feio, ele joga no seguro e entrega o texto mais genérico possível.\n\nO que separa um resultado fraco de uma entrega realmente útil quase nunca é uma palavra mágica secreta. É o contexto que você coloca na mesa antes da tarefa. Cinco peças simples mudam o jogo inteiro: qual resultado você quer alcançar, para quem essa resposta vai, o que não pode acontecer, quais fatos reais existem e em qual formato você quer ler. Isso reduz o espaço de chute da IA e empurra a resposta diretamente para o seu cenário.\n\nUma regra prática que salva tempo: gaste 40 segundos escrevendo contexto em vez de 15 minutos consertando uma resposta morna. Se a informação que define o sucesso do texto está só na sua cabeça — como o preço médio do seu serviço, o nível do aluno ou o prazo real de entrega — coloque isso no pedido. Sem contexto, você não está testando a inteligência da IA; está testando a sorte.',
        exampleBad: 'Escreva um texto sobre marketing para meu negócio.',
        exampleBetter:
          'Escreva uma legenda curta para Instagram (até 90 palavras) divulgando aula experimental gratuita de violão para adultos iniciantes no bairro. Tom acolhedor, sem promessa de aprender em uma semana. Inclua uma dica prática logo no começo e feche convidando para chamar no WhatsApp.',
        exercise:
          'Escolha uma tarefa real da sua semana (mensagem, e-mail, roteiro ou explicação). Escreva o pedido vago que você faria normalmente e depois reescreva incluindo objetivo, público, 2 restrições e formato exato. Compare as duas respostas lado a lado.',
        checklist: [
          'Deixei claro qual resultado espero no final?',
          'Expliquei quem vai ler ou usar essa resposta?',
          'Informei fatos reais e o que está proibido inventar?',
          'Pedi um formato fácil de revisar e usar?',
        ],
        keyTakeaways: [
          'Resposta genérica quase sempre é sintoma de pedido genérico, não de modelo fraco.',
          'Cinco peças resolvem 80% das tarefas: objetivo, público, fatos reais, restrições e formato.',
          'Se a informação só existe na sua cabeça, a IA vai inventar ou ficar em cima do muro.',
        ],
        stepByStep: [
          {
            title: 'Defina a cena real',
            detail: 'Escreva em uma frase onde a resposta vai parar: WhatsApp, reunião com chefe, prova, página de vendas ou estudo pessoal.',
          },
          {
            title: 'Apresente quem recebe',
            detail: 'Descreva o leitor em termos concretos: nível de conhecimento, pressa e principal dúvida que ele costuma ter.',
          },
          {
            title: 'Trave as restrições',
            detail: 'Diga claramente o que evitar: jargão, exagero, parágrafos longos, promessa sem prova ou dados inventados.',
          },
          {
            title: 'Peça um molde verificável',
            detail: 'Especifique tamanho, idioma e estrutura (ex.: tabela, 3 tópicos curtos ou até 120 palavras) para julgar rápido se ficou bom.',
          },
        ],
        copyablePrompt: {
          title: 'Brief rápido de contexto (antes de pedir qualquer coisa)',
          prompt:
            'Antes de gerar a resposta final, considere este contexto:\n- Objetivo: [o que preciso resolver]\n- Público: [quem vai ler e qual o nível de familiaridade]\n- Fatos reais que você pode usar: [dados, preços, datas, regras]\n- Restrições: [o que não pode aparecer e o que não deve ser inventado]\n- Formato esperado: [tamanho, tom e estrutura]\n\nSe faltar alguma informação essencial para entregar algo realmente útil, me faça até 3 perguntas objetivas antes de escrever.',
          howToAdapt:
            'Troque apenas os colchetes. A frase final ("me faça até 3 perguntas") transforma a IA em consultora que ajuda você a completar o contexto.',
        },
        realCaseStudy: {
          scenario: 'Dona de padaria artesanal em Curitiba tentando divulgar encomendas de bolo para o Dia das Mães pelo WhatsApp.',
          before: 'Pediu "crie uma mensagem de venda de bolos para o Dia das Mães". Recebeu um texto formal com palavras como "experiência gastronômica inesquecível" e "garanta já com desconto exclusivo", que ninguém acredita no bairro.',
          after: 'Informou que vende pelo WhatsApp, aceita encomendas até quinta-feira às 18h, preço a partir de R$ 85, sabores reais (ninho com morango e chocolate belga) e pediu tom de conversa de vizinha em até 4 linhas.',
          result: 'Saiu uma mensagem curta e honesta, pronta para enviar na lista de clientes, sem prometer desconto falso e gerando perguntas reais sobre tamanho e retirada.',
        },
        commonMistakes: [
          'Achar que precisa usar palavras difíceis em inglês para a IA entender melhor.',
          'Colar um pedido gigante de uma vez sem separar fatos reais de opinião.',
          'Culpar a ferramenta quando a resposta erra um detalhe que nunca foi informado.',
        ],
        quiz: {
          question: 'Você pediu um texto de divulgação e recebeu uma resposta cheia de frases vagas. Qual é o ajuste com maior impacto imediato?',
          options: [
            'Repetir o mesmo pedido com letras maiúsculas e pedir para ser "mais criativo".',
            'Informar público, canal, fatos reais (preço/entrega), restrições e tamanho desejado.',
            'Trocar de ferramenta imediatamente sem mudar uma linha do pedido.',
            'Pedir para o modelo escrever 1.000 palavras em vez de 200.',
          ],
          correctIndex: 1,
          explanation:
            'Mais criatividade ou troca de ferramenta não resolve falta de contexto. O que direciona a resposta é saber para quem ela serve, quais fatos existem e quais limites devem ser respeitados.',
        },
      },
      {
        id: 'pensar-com-ia-limites',
        moduleSlug: 'pensar-com-ia',
        title: 'Quando não confiar na primeira resposta',
        durationMinutes: 14,
        objective: 'Reconhecer alucinações, excesso de confiança e riscos práticos antes de tomar decisões com apoio de IA.',
        explanation:
          'Modelos de linguagem foram treinados para gerar continuações plausíveis e bem escritas, não para consultar um cartório da verdade antes de cada frase. É exatamente isso que engana tanta gente: um texto falso escrito com postura firme, boa pontuação e parágrafos organizados soa muito convincente. Fluência não é sinônimo de exatidão.\n\nNo dia a dia brasileiro, esse risco aparece rápido em situações sérias: alíquota de imposto para MEI, regra de FGTS ou CLT, dosagem de remédio, cláusula de contrato, data de edital, jurisprudência ou número exato de mercado. Mesmo quando o modelo acerta a ideia geral, ele pode misturar uma regra de 2022 com uma mudança de 2026 ou citar um link e um artigo de lei que simplesmente não existem.\n\nUse uma régua simples chamada matriz de impacto: se errar custa pouco (como escolher três ideias de título), revise rápido e siga em frente. Se errar custa dinheiro, saúde, reputação ou problema jurídico, trate a IA como ponto de partida e valide na fonte primária ou com um profissional habilitado. Dúvida não é sinal de atraso tecnológico; é o que separa quem usa IA bem de quem passa vergonha ou leva prejuízo.',
        exampleBad: 'A resposta pareceu bem escrita e trouxe o número da lei, então vou colocar no contrato e mandar ao cliente.',
        exampleBetter:
          'Separe tudo o que você escreveu em três listas: (1) conceitos gerais estáveis, (2) dados atuais que podem ter mudado e (3) afirmações que exigem checagem em fonte oficial antes de eu usar em contrato ou orientação financeira.',
        exercise:
          'Peça à IA para explicar uma regra prática da sua área (tributo, norma técnica, política de plataforma ou fato histórico). Sublinhe três afirmações específicas (data, número, link ou norma) e confira cada uma diretamente em uma fonte oficial.',
        checklist: [
          'Avaliei quanto custaria se essa resposta estivesse errada?',
          'Separei tom confiante de evidência real?',
          'Chequei datas, números, links e leis fora da IA?',
          'Acionei especialista quando o assunto é saúde, direito ou imposto?',
        ],
        keyTakeaways: [
          'Fluência verbal engana: um erro bem escrito tem a mesma cara de uma verdade.',
          'Alucinação acontece mais em dados atuais, números específicos, leis, links e citações exatas.',
          'O nível de verificação precisa crescer junto com o custo do erro.',
        ],
        stepByStep: [
          {
            title: 'Classifique o risco da decisão',
            detail: 'Pergunte: se isso estiver errado, é um ajuste de 2 minutos ou um prejuízo real em dinheiro, saúde ou confiança?',
          },
          {
            title: 'Isole afirmações verificáveis',
            detail: 'Destaque datas, porcentagens, valores, artigos de lei, nomes de autores, links e regras de plataforma.',
          },
          {
            title: 'Faça o teste do ceticismo na própria IA',
            detail: 'Pergunte: "qual parte dessa resposta você tem menos certeza ou pode estar desatualizada?" Isso costuma revelar lacunas.',
          },
          {
            title: 'Valide fora do chat',
            detail: 'Abra o site oficial (Receita, Planalto, documentação do produto, manual ou estudo original) antes de compartilhar ou decidir.',
          },
        ],
        copyablePrompt: {
          title: 'Auditor de incerteza pós-resposta',
          prompt:
            'Releia a resposta anterior com postura cética. Classifique cada afirmação importante em:\n1. Fato estável e amplamente conhecido\n2. Ponto que depende de data, versão, lei ou preço atual (pode estar desatualizado)\n3. Hipótese, estimativa ou opinião sua\n\nDepois liste quais pontos exatos eu preciso conferir em fonte primária oficial antes de usar isso em uma decisão real.',
          howToAdapt:
            'Cole logo abaixo de qualquer resposta longa sobre finanças, regras, saúde, tecnologia ou pesquisa de mercado.',
        },
        realCaseStudy: {
          scenario: 'Designer freelancer abrindo MEI que perguntou à IA qual CNAE usar e o valor exato do imposto mensal para pagar.',
          before: 'Confiou no primeiro valor e no código sugerido sem conferir o Portal do Empreendedor nem falar com contador.',
          after: 'Usou a IA para listar perguntas certas (diferença entre serviços permitidos no MEI, teto de faturamento e emissão de nota na prefeitura) e levou a lista para checar no site oficial do gov.br e com um contador.',
          result: 'Descobriu que sua atividade principal tinha restrição específica no enquadramento que a IA não havia atualizado e evitou erro de emissão fiscal logo no primeiro mês.',
        },
        commonMistakes: [
          'Pedir "tem certeza?" achando que se a IA responder "sim", o dado está provado.',
          'Confiar em URLs ou referências bibliográficas geradas sem clicar e confirmar se existem.',
          'Usar IA para substituir diagnóstico médico, parecer jurídico ou planejamento tributário.',
        ],
        quiz: {
          question: 'A IA citou um artigo de lei brasileiro com número exato e escrita impecável. Qual é a postura correta?',
          options: [
            'Aceitar imediatamente porque ela citou até o número do artigo.',
            'Perguntar "você tem certeza?" e, se ela confirmar, seguir em frente.',
            'Abrir a legislação oficial (como o site do Planalto) ou consultar profissional antes de depender do texto.',
            'Apenas mudar algumas palavras para não parecer copiado.',
          ],
          correctIndex: 2,
          explanation:
            'Modelos frequentemente combinam números reais com textos antigos ou revogados, e confirmam com confiança mesmo errados. Lei e regra oficial sempre exigem fonte primária.',
        },
      },
      {
        id: 'pensar-com-ia-escolher-modelo',
        moduleSlug: 'pensar-com-ia',
        title: 'Como escolher a ferramenta certa para cada tarefa',
        durationMinutes: 13,
        objective: 'Parar de pagar caro ou perder tempo usando o modelo errado para tarefas rápidas, raciocínio complexo, busca atual ou documentos.',
        explanation:
          'Muita gente acha que precisa assinar cinco inteligências artificiais diferentes ou usar sempre o modelo mais pesado para tudo. Isso é como pegar um caminhão basculante para ir à padaria da esquina: gasta mais limite, demora mais e não melhora o pão. Hoje as ferramentas se dividem em quatro categorias práticas: modelos rápidos para rascunho e triagem, modelos de raciocínio para problemas complexos, ferramentas com busca na web para dados atuais e ferramentas ancoradas em documentos (como o NotebookLM) para estudar seus próprios arquivos.\n\nO segredo está em combinar o esforço da tarefa com o perfil da ferramenta. Reescrever uma mensagem de WhatsApp, resumir notas curtas ou gerar ideias de assunto funciona perfeitamente em um modelo rápido e leve. Já montar arquitetura de software, revisar contrato com várias dependências ou debugar um erro chato compensa usar um modo de raciocínio mais profundo.\n\nAntes de abrir qualquer chat, faça duas perguntas rápidas: isso depende de informação que mudou recentemente? E isso precisa ler apenas os meus arquivos sem inventar de fora? Se a resposta para a primeira for sim, ligue busca na web e cheque os links. Se for a segunda, suba os PDFs em uma ferramenta focada em fontes. Esse filtro simples economiza dinheiro, tempo e dor de cabeça.',
        exampleBad: 'Vou perguntar preço atual de passagem, revisar meu contrato inteiro e gerar uma planilha tudo em um chat offline sem anexos.',
        exampleBetter:
          'Vou usar busca atualizada para mapear regras de bagagem conferindo os links das companhias, subir meu PDF de contrato em uma ferramenta ancorada em fontes para extrair cláusulas e usar um modelo de raciocínio para testar cenários.',
        exercise:
          'Liste 5 tarefas reais da sua semana e classifique cada uma em: (a) modelo rápido, (b) modelo de raciocínio profundo, (c) ferramenta com busca na web ou (d) ferramenta focada nos seus próprios documentos.',
        checklist: [
          'Sei se a tarefa exige dado atual ou apenas texto/lógica?',
          'Evitei gastar cota de modelo pesado em tarefa simples?',
          'Usei ferramenta ancorada em fontes quando trabalhei com PDFs meus?',
          'Testei mais de uma abordagem quando o problema era difícil?',
        ],
        keyTakeaways: [
          'Não existe "melhor IA para tudo"; existe o par certo entre tarefa e categoria de ferramenta.',
          'Tarefas simples e rápidas pedem modelos leves; problemas com muitas etapas pedem raciocínio.',
          'Para estudar documentos próprios ou checar fatos de hoje, ancore a IA nas fontes reais.',
        ],
        stepByStep: [
          {
            title: 'Identifique o tipo de trabalho',
            detail: 'Separe entre criação rápida, análise complexa, consulta atualizada ou leitura fiel de documentos.',
          },
          {
            title: 'Comece pelo menor custo suficiente',
            detail: 'Tente primeiro no modo rápido/gratuito. Só suba para o modelo de raciocínio se faltar profundidade ou consistência.',
          },
          {
            title: 'Ligue a fonte certa',
            detail: 'Ative pesquisa na web apenas quando precisar de dados recentes e anexe o documento original quando a resposta depender dele.',
          },
          {
            title: 'Mantenha seu fluxo enxuto',
            detail: 'Domine bem 1 assistente geral, 1 ferramenta de leitura de fontes e 1 fluxo visual ou de áudio antes de colecionar assinaturas.',
          },
        ],
        copyablePrompt: {
          title: 'Triagem rápida de abordagem antes de começar',
          prompt:
            'Quero resolver esta tarefa: [descreva a tarefa]. Antes de responder, me diga em 4 linhas:\n1. Qual tipo de abordagem funciona melhor aqui (resposta rápida, raciocínio passo a passo, busca em fontes atuais ou análise de documento anexado)?\n2. Quais informações ou arquivos meus eu deveria anexar para você acertar mais?\n3. Qual é o principal risco de erro se eu fizer isso sem checar fora?',
          howToAdapt:
            'Use no início de projetos novos para decidir se vale permanecer naquele chat ou preparar documentos e fontes antes.',
        },
        realCaseStudy: {
          scenario: 'Estudante de concurso brasileiro pagando três assinaturas de IA ao mesmo tempo sem conseguir melhorar o rendimento.',
          before: 'Usava o chat geral para colar leis antigas de memória, tentava lembrar súmulas sem link e estourava o limite diário com resumos curtos.',
          after: 'Cancelou duas assinaturas redundantes. Passou a usar um assistente geral gratuito/básico para exercícios e flashcards, e organizou os editais e PDFs oficiais em cadernos no NotebookLM para responder apenas com base nas fontes.',
          result: 'Cortou custos mensais, reduziu erros por legislação desatualizada e ganhou revisões mais fiéis ao edital.',
        },
        commonMistakes: [
          'Assinar várias ferramentas pagas por medo de ficar para trás antes de dominar uma.',
          'Usar modelo de raciocínio lento para tarefas bobas e abandonar por achar chato esperar.',
          'Pedir fatos da semana passada para um modelo sem busca ativada.',
        ],
        quiz: {
          question: 'Você precisa estudar um edital de 90 páginas e garantir que nenhuma regra seja inventada fora do texto. Qual escolha é mais adequada?',
          options: [
            'Perguntar de memória no chat comum: "resuma o edital tal".',
            'Usar uma ferramenta ancorada em fontes (como NotebookLM ou upload do PDF com instrução restrita ao documento) e conferir citações.',
            'Pedir uma imagem infográfica resumindo as regras.',
            'Apenas colar o título do edital e pedir para a IA adivinhar o que mudou.',
          ],
          correctIndex: 1,
          explanation:
            'Ferramentas ancoradas no documento original reduzem alucinação e permitem conferir exatamente em qual trecho cada prazo ou regra aparece.',
        },
      },
      {
        id: 'pensar-com-ia-privacidade',
        moduleSlug: 'pensar-com-ia',
        title: 'Privacidade, LGPD e o que nunca colar no chat',
        durationMinutes: 12,
        objective: 'Usar IA no trabalho e na vida pessoal sem vazar senhas, CPF, contratos confidenciais ou dados de terceiros.',
        explanation:
          'Um hábito perigoso cresceu junto com a popularidade dos chats: copiar e colar tudo sem olhar o que tem dentro do texto. É uma planilha de clientes com telefone e CPF, um arquivo `.env` cheio de chaves de API, o prontuário de um paciente ou um contrato com sigilo da empresa. A regra de ouro é simples: antes de apertar Enter, imagine aquele texto sendo lido por alguém de fora da sua equipe.\n\nNo Brasil, a LGPD (Lei Geral de Proteção de Dados) existe justamente para proteger informações que identificam pessoas. Se você trabalha como CLT, MEI, professor, vendedor ou prestador de serviço e cola dados reais de clientes ou alunos em uma ferramenta gratuita que usa conversas para treinamento ou revisão humana, está assumindo um risco jurídico e ético desnecessário — mesmo quando a intenção é só ganhar tempo.\n\nA boa notícia é que você quase nunca precisa do dado real para obter 100% da ajuda da IA. Um boleto, um extrato ou uma base de clientes pode ser facilmente anonimizado: troque nomes por "Cliente A", valores sensíveis por proporções ou números fictícios e apague documentos, senhas e chaves. Você recebe a mesma fórmula, o mesmo texto ou o mesmo código sem entregar o cofre junto.',
        exampleBad: 'Analise esta planilha de clientes (com nome completo, CPF, telefone e quanto cada um deve) e cobre todo mundo.',
        exampleBetter:
          'Crie um modelo de mensagem educada de cobrança e uma lógica de classificação de atraso para os seguintes perfis fictícios: Cliente A (5 dias de atraso, R$ 150) e Cliente B (20 dias de atraso, R$ 400). Sem dados reais.',
        exercise:
          'Pegue um e-mail, nota ou pequeno extrato real que você precisaria trabalhar esta semana. Pratique remover todos os identificadores (nomes, CPF, e-mail, banco, empresa, chaves) antes de escrever o pedido para a IA.',
        checklist: [
          'Removi CPF, RG, telefone, e-mail e endereço?',
          'Garanti que não há senha, token, chave Pix ou credencial no texto?',
          'Respeitei sigilo da empresa, clientes, alunos ou pacientes?',
          'Conferi a configuração de treinamento/privacidade da minha conta?',
        ],
        keyTakeaways: [
          'A IA quase sempre precisa da estrutura do problema, não dos dados reais das pessoas.',
          'Segredos técnicos (tokens, senhas, chaves de API) nunca entram em chat comum.',
          'Anonimizar leva 30 segundos e protege você, seus clientes e seu emprego.',
        ],
        stepByStep: [
          {
            title: 'Faça o teste do mural público',
            detail: 'Pergunte: se esse texto aparecesse em uma tela para um desconhecido amanhã, eu teria problema?',
          },
          {
            title: 'Substitua por marcadores',
            detail: 'Use "Empresa X", "Cliente A", "Cidade Y" e valores aproximados ou fictícios sempre que o caso permitir.',
          },
          {
            title: 'Revise configurações de conta',
            detail: 'Nas configurações do seu assistente, verifique se há opção de desligar o uso das suas conversas para treinar modelos ou use chat temporário.',
          },
          {
            title: 'Cheque políticas internas',
            detail: 'Se trabalha para uma empresa ou escola, confirme quais ferramentas e tipos de informação são liberados antes de subir documentos.',
          },
        ],
        copyablePrompt: {
          title: 'Modelo seguro para pedir revisão sem enviar dados reais',
          prompt:
            'Vou trabalhar com um problema usando dados fictícios para manter privacidade.\nCenário genérico: [ex.: pequeno prestador de serviço querendo organizar cobranças].\nEstrutura das colunas/campos (sem os valores reais): [ex.: ID_CLIENTE, DATA_VENCIMENTO, STATUS, FAIXA_VALOR].\nPreciso que você me devolva o modelo, a fórmula ou o roteiro usando esses marcadores para que eu mesmo preencha localmente depois.',
          howToAdapt:
            'Serve para planilhas financeiras, e-mails jurídicos, códigos com banco de dados e relatórios escolares ou de saúde.',
        },
        realCaseStudy: {
          scenario: 'Analista financeiro de uma clínica querendo usar IA para resumir atrasos de pagamento e reclamações de atendimento.',
          before: 'Ia colar a exportação inteira com nome completo dos pacientes, telefone e motivo da consulta.',
          after: 'Substituiu nomes por códigos numéricos, apagou telefones e manteve apenas categoria genérica do atendimento, dias de atraso e tipo de reclamação.',
          result: 'Conseguiu categorizar os gargalos principais e criar um plano de ação em 10 minutos sem expor um único dado sensível.',
        },
        commonMistakes: [
          'Colar arquivo `.env` ou print de erro contendo chave de API porque está com pressa.',
          'Achar que apagar o chat depois desfaz o envio de um segredo já exposto (chave vazada deve ser revogada).',
          'Subir contrato de cliente com cláusula de confidencialidade em ferramenta pessoal gratuita.',
        ],
        quiz: {
          question: 'Você colou sem querer um arquivo com uma chave de API real dentro de um chat online. Qual é a primeira atitude segura?',
          options: [
            'Apenas apagar a mensagem e continuar usando a mesma chave.',
            'Pedir para a IA "esquecer essa chave para sempre".',
            'Revogar/trocar imediatamente essa chave no painel do serviço onde ela foi criada.',
            'Mandar outra mensagem dizendo que era brincadeira.',
          ],
          correctIndex: 2,
          explanation:
            'Uma vez enviada para fora do seu ambiente, a credencial deve ser considerada comprometida. Apagar o chat não substitui revogar e gerar uma chave nova.',
        },
      },
    ],
  },

  // =========================================================================
  // MODULO 2: PROMPTING QUE FUNCIONA
  // =========================================================================
  {
    slug: 'prompting',
    title: 'Prompting que funciona',
    summary: 'Monte pedidos claros, reutilizáveis, baseados em exemplos e fáceis de ajustar.',
    unlockAfterDays: 0,
    notebookLmFormat: 'Prêmio em breve — Resumo em áudio no NotebookLM + Banco de prompts',
    lessons: [
      {
        id: 'prompting-estrutura',
        moduleSlug: 'prompting',
        title: 'A estrutura de um bom prompt',
        durationMinutes: 13,
        objective: 'Transformar qualquer intenção solta em um pedido claro, previsível e reaproveitável usando cinco blocos simples.',
        explanation:
          'Prompt bom não é redação longa nem texto misterioso cheio de fórmulas mágicas. É instrução de trabalho bem escrita — exatamente como você passaria uma demanda para um colega competente. Os pedidos que funcionam de forma consistente quase sempre combinam cinco blocos em ordem clara: Papel (com qual olhar revisar), Tarefa (um verbo claro), Contexto (fatos reais e público), Restrições (o que preservar e o que evitar) e Saída (formato e critério de qualidade).\n\nRepare no poder do bloco "Restrições". Quando você diz apenas "melhore meu texto", a IA troca até os seus fatos, inventa números bonitos e deixa tudo com cara de propaganda americana traduzida. Quando você diz "preserve os fatos, não invente prova social e corte frases vazias", o resultado muda da água para o vinho na primeira tentativa.\n\nOutro truque pouco usado é definir o critério de qualidade dentro do próprio pedido: "a resposta só está boa se couber em uma tela de celular" ou "cada ponto precisa terminar com uma ação prática". Quanto mais fácil for para você conferir se o modelo obedeceu, mais certeiro ele tende a ser.',
        exampleBad: 'Atue como especialista genial e melhore esse meu texto para ficar perfeito.',
        exampleBetter:
          'Atue como editor direto e claro. Tarefa: reescreva o texto abaixo para clientes de pequena loja de bairro. Preserve todos os preços e prazos exatos. Restrições: sem clichês de marketing, sem promessa exagerada e sem inventar depoimentos. Saída: liste as 3 mudanças principais e depois entregue a versão final em até 140 palavras.',
        exercise:
          'Pegue uma tarefa que você repete toda semana (relatório, proposta, resumo de aula ou legenda). Monte um prompt reutilizável com os cinco blocos e marcadores entre colchetes para não precisar reescrever do zero.',
        checklist: [
          'A tarefa começa com um verbo claro e específico?',
          'O modelo sabe exatamente o que precisa preservar?',
          'Incluí pelo menos duas restrições reais?',
          'Defini formato e critério para julgar o resultado?',
        ],
        keyTakeaways: [
          'Os 5 blocos (Papel, Tarefa, Contexto, Restrições, Saída) bastam para quase qualquer pedido.',
          'Dizer o que NÃO fazer costuma melhorar o texto mais do que acumular elogios ao papel.',
          'Prompts reutilizáveis viram ferramentas de trabalho, não tentativas descartáveis.',
        ],
        stepByStep: [
          {
            title: 'Isole a tarefa em uma frase',
            detail: 'Evite misturar criar, traduzir, resumir e julgar tudo em uma única linha confusa. Comece pela entrega principal.',
          },
          {
            title: 'Separe instruções de material base',
            detail: 'Use quebras de linha, três crases ou títulos como "TEXTO:" para que a IA não confunda suas regras com o conteúdo a revisar.',
          },
          {
            title: 'Adicione travas contra invenção',
            detail: 'Inclua frases simples como "se faltar um dado, escreva [PREENCHER]" em vez de deixar o modelo completar no chute.',
          },
          {
            title: 'Feche com critério de aceite',
            detail: 'Defina limite de palavras, tabela, ordem dos itens e o tom exato para conseguir bater o olho e aprovar ou ajustar.',
          },
        ],
        copyablePrompt: {
          title: 'Template universal de 5 blocos',
          prompt:
            'Papel: Atue como [ex.: editor técnico / professor paciente / revisor comercial].\nTarefa: [verbo exato + entrega desejada].\nContexto: [público, objetivo e dados reais disponíveis].\nRestrições: Preserve todos os fatos informados. Não invente números, prazos ou fontes. Evite [o que te incomoda: jargão, exagero, texto longo]. Se faltar informação, marque como [PREENCHER].\nSaída: Entregue no formato [ex.: tópicos / tabela / e-mail de até 120 palavras].\n\nMaterial base:\n[cole aqui seu texto ou anotações]',
          howToAdapt:
            'Salve esse modelo nas notas do celular ou computador. Quando tiver pressa, preencha só Tarefa, Contexto e Material base.',
        },
        realCaseStudy: {
          scenario: 'Coordenadora de RH em uma empresa média que reescrevia toda semana comunicados internos que ninguém lia até o fim.',
          before: 'Pediu "escreva um comunicado profissional sobre mudança no horário de ponto". Recebeu 6 parágrafos burocráticos com tom frio.',
          after: 'Usou o molde de 5 blocos pedindo leitura em 30 segundos, destaque do que muda para quem trabalha presencial e remoto, preservação da data oficial e seção final "O que você precisa fazer hoje".',
          result: 'Reduziu dúvidas repetidas no chat interno e passou a preparar comunicados consistentes em menos de 5 minutos.',
        },
        commonMistakes: [
          'Escrever um parágrafo gigante cheio de ideias sem separar instrução de texto base.',
          'Focar só no "atue como especialista mundial" e esquecer o público e as restrições.',
          'Não colocar limite de tamanho e receber um livro quando precisava de um parágrafo.',
        ],
        quiz: {
          question: 'Qual instrução reduz melhor o risco de a IA inventar um dado que falta no seu rascunho?',
          options: [
            'Escreva "por favor, seja 100% inteligente e preciso".',
            'Escreva "não invente dados; quando faltar uma informação essencial, marque [PREENCHER]".',
            'Peça para o texto ficar mais entusiasmado e persuasivo.',
            'Não dê nenhuma restrição para não limitar a criatividade.',
          ],
          correctIndex: 1,
          explanation:
            'Dar uma saída segura explícita ("[PREENCHER]") evita que o modelo complete lacunas com chutes plausíveis só para entregar um texto contínuo.',
        },
      },
      {
        id: 'prompting-iteracao',
        moduleSlug: 'prompting',
        title: 'Iterar sem recomeçar do zero',
        durationMinutes: 11,
        objective: 'Melhorar respostas medianas com feedback cirúrgico em vez de apagar o chat ou reclamar de forma vaga.',
        explanation:
          'Esperar perfeição na primeira mensagem é o maior motivo de frustração de quem começa a usar IA. Na prática, bons profissionais trabalham como em uma conversa de edição: o primeiro rascunho coloca o barro na mesa (cerca de 70% do caminho); a segunda e a terceira rodadas esculpem o resultado até chegar ao ponto certo.\n\nO erro clássico é responder com "não gostei, faz melhor" ou "deixa mais profissional". Isso força o modelo a jogar fora até as partes boas e trocar tudo aleatoriamente. Feedback eficiente sempre tem duas metades: o que preservar intacto e qual mudança única, observável, fazer agora.\n\nComparando: "mantenha a estrutura e os dados do parágrafo 2, mas corte em 30%, troque as palavras difíceis por fala cotidiana e dê 3 opções de abertura mais diretas". Em duas rodadas curtas assim, você ganha um texto afiado mantendo o controle editorial na sua mão — e ainda aprende a dar feedback mais claro para pessoas reais também.',
        exampleBad: 'Ficou fraco. Refaz tudo bem melhor.',
        exampleBetter:
          'Mantenha o exemplo prático e os três passos. Troque apenas o tom para mais direto e conversado, corte adjetivos exagerados e reduza o tamanho total para cerca de 100 palavras. No final, me entregue 3 opções de título curto.',
        exercise:
          'Pegue qualquer resposta mediana que você já recebeu de uma IA. Sem abrir um chat novo, dê três rodadas de ajuste específico (uma para tamanho, uma para tom e uma para clareza/exemplo). Observe como cada instrução muda o resultado.',
        checklist: [
          'Apontei explicitamente o que deve ser preservado?',
          'Pedi alterações observáveis (tamanho, corte, ordem, exemplo)?',
          'Evitei pedir dez mudanças contraditórias na mesma frase?',
          'Sei quando vale editar eu mesmo a última frase em vez de pedir mais uma rodada?',
        ],
        keyTakeaways: [
          'A primeira resposta é rascunho para esculpir, não veredito final.',
          'Bom feedback diz: "preserve X, mude Y para Z".',
          'Nos últimos 10%, editar manualmente costuma ser mais rápido e autêntico do que insistir no prompt.',
        ],
        stepByStep: [
          {
            title: 'Leia marcando três cores mentais',
            detail: 'Separe o que ficou ótimo (manter), o que ficou morno (cortar ou apertar) e o que está errado (corrigir).',
          },
          {
            title: 'Conserte estrutura antes de estilo',
            detail: 'Primeiro garanta que a lógica e os fatos estão certos. Só depois ajuste tom, ritmo ou título.',
          },
          {
            title: 'Peça mudança mensurável',
            detail: 'Troque "mais curto" por "até 4 frases"; troque "menos robótico" por "sem palavras como ‘essencial’, ‘robusto’ ou ‘transformador’".',
          },
          {
            title: 'Dê o toque final humano',
            detail: 'Ajuste duas ou três expressões com a sua voz natural antes de enviar ou publicar.',
          },
        ],
        copyablePrompt: {
          title: 'Comando de edição cirúrgica',
          prompt:
            'Boa base. Agora faça apenas estes ajustes:\n- Preserve: [ex.: os fatos, o segundo exemplo e a ordem dos tópicos].\n- Altere: [ex.: encurte em 30%, troque o tom formal por conversa direta e comece já pelo problema principal].\n- Remova: [ex.: introdução genérica e adjetivos exagerados].\n- Não mude nenhum número nem invente informações novas.',
          howToAdapt:
            'Use após qualquer rascunho que acertou o caminho mas ainda está longo, duro ou sem foco.',
        },
        realCaseStudy: {
          scenario: 'Professor particular montando uma explicação de frações para um aluno de 11 anos que travava na matéria.',
          before: 'A primeira resposta trouxe uma definição técnica correta, mas entediante. Ele pensou em desistir da ferramenta e abrir outro chat.',
          after: 'Respondeu: "mantenha a explicação correta de numerador e denominador, mas troque a linguagem de livro por uma situação de dividir pizza de 8 pedaços e termine com 2 perguntas fáceis para ele testar".',
          result: 'Em duas mensagens obteve um roteiro de explicação pronto para a aula seguinte que o aluno realmente acompanhou.',
        },
        commonMistakes: [
          'Dizer "ficou robótico" sem explicar quais palavras ou trechos soaram artificiais.',
          'Ficar 12 rodadas tentando mudar uma vírgula que você mesmo resolveria em 5 segundos.',
          'Continuar no mesmo chat quando ele já está poluído com versões contraditórias demais (aí vale resumir o que deu certo e recomeçar limpo).',
        ],
        quiz: {
          question: 'O texto gerado tem bons fatos, mas está longo demais e com introdução enrolada. Qual é o melhor próximo comando?',
          options: [
            '"Não gostei, tenta de novo."',
            '"Mantenha os fatos do meio, corte a introdução genérica e entregue em no máximo 100 palavras."',
            '"Escreva com palavras ainda mais sofisticadas."',
            '"Agora traduza para inglês e volte para português."',
          ],
          correctIndex: 1,
          explanation:
            'Esse feedback protege o que já funciona (os fatos) e pede uma edição objetiva que o modelo executa com alta precisão.',
        },
      },
      {
        id: 'prompting-few-shot',
        moduleSlug: 'prompting',
        title: 'Mostrar exemplos vale mais que mil regras (Few-Shot)',
        durationMinutes: 14,
        objective: 'Usar de 2 a 3 exemplos curtos no próprio pedido para calibrar estilo, formato e nível de qualidade sem escrever um manual gigante.',
        explanation:
          'Tente explicar em palavras como é o seu jeito de escrever uma legenda ou atender um cliente. Você vai acabar escrevendo adjetivos vagos como "leve, direto, humano, mas profissional". Para a IA, adjetivos vagos não têm contorno claro. Agora faça diferente: cole dois ou três exemplos reais de respostas boas que você já deu antes e diga "siga esse padrão".\n\nEssa técnica tem nome simples no mundo de IA: few-shot prompting (aprender com poucos exemplos). Ela funciona porque modelos de linguagem são excepcionais em reconhecer ritmo, tamanho de frase, vocabulário e estrutura a partir de demonstrações concretas. Um bom par de exemplos costuma valer mais do que trinta linhas de regra abstrata.\n\nO cuidado importante é escolher exemplos variados que mostrem o padrão certo — nunca exemplos cheios de erros ou dados privados de clientes. Se você quer também evitar um vício específico, pode mostrar um par curto "Assim não / Assim sim". Esse contraste ensina o limite com precisão cirúrgica.',
        exampleBad: 'Escreva respostas para clientes do Instagram com tom leve, simpático, brasileiro, vendedor sem parecer chato e conciso.',
        exampleBetter:
          'Siga o exato ritmo, tamanho e naturalidade destes dois exemplos reais meus (sem copiar as frases iguais):\nExemplo 1: "Oi! Esse modelo sai por R$ 79 e tenho nos tamanhos P e M. Quer que eu separe para você olhar com calma?"\nExemplo 2: "A entrega no centro leva até 1 dia útil. Me manda o CEP que confirmo certinho."\nAgora responda a esta dúvida: [cole a dúvida anonimizada].',
        exercise:
          'Escolha um tipo de texto que você escreve com frequência (e-mail, resposta de suporte, resumo ou post). Separe 2 exemplos reais seus que você adora, apague dados pessoais e teste gerar um novo conteúdo seguindo o molde deles.',
        checklist: [
          'Os exemplos representam o estilo que eu realmente quero repetir?',
          'Removi dados pessoais ou confidenciais dos exemplos antes de colar?',
          'Avisei para seguir o padrão sem copiar literalmente os fatos do exemplo?',
          'Os exemplos têm o mesmo formato da saída que preciso agora?',
        ],
        keyTakeaways: [
          'Mostrar 2 exemplos reais supera 20 adjetivos tentando descrever "seu tom".',
          'Exemplos de contraste ("Assim não / Assim sim") cortam vícios robóticos rapidamente.',
          'Sempre limpe nomes e fatos antigos dos exemplos para não vazar na resposta nova.',
        ],
        stepByStep: [
          {
            title: 'Colete 2 ou 3 amostras ouro',
            detail: 'Procure mensagens, títulos, tabelas ou relatórios antigos seus que funcionaram muito bem na prática.',
          },
          {
            title: 'Anonimize os detalhes sensíveis',
            detail: 'Apague nomes, preços que mudaram e documentos antes de montar seu bloco de referência.',
          },
          {
            title: 'Separe exemplo de tarefa nova',
            detail: 'Use títulos claros (Exemplo 1, Exemplo 2, Tarefa Atual) e peça para manter estrutura e tom, mas usar apenas os fatos da tarefa atual.',
          },
          {
            title: 'Adicione um contraexemplo se preciso',
            detail: 'Se a IA insistir em começar com "Prezado" ou usar excesso de exclamação, inclua uma linha curta mostrando o que evitar.',
          },
        ],
        copyablePrompt: {
          title: 'Molde Few-Shot (replicar sua voz e formato)',
          prompt:
            'Use os exemplos abaixo apenas como referência de estilo, tamanho de frase, tom e estrutura (não reaproveite os fatos deles).\n\n<exemplo_1>\n[cole um texto bom seu]\n</exemplo_1>\n\n<exemplo_2>\n[cole outro texto bom seu]\n</exemplo_2>\n\nEvite: [ex.: saudações formais demais, jargões ou textos acima de 4 linhas].\n\nAgora crie uma versão nova para este caso:\n[descreva os fatos da tarefa atual]',
          howToAdapt:
            'Funciona muito bem para atendimento no WhatsApp, newsletter, notas de aula, legendas e relatórios recorrentes.',
        },
        realCaseStudy: {
          scenario: 'Lojista de roupas femininas em Goiânia que achava toda resposta gerada por IA com cara de telemarketing engessado.',
          before: 'Pedia "seja simpática e natural". A IA escrevia: "Olá! Que alegria receber seu contato! Será um imenso prazer ajudá-la!"',
          after: 'Montou um bloco com 3 respostas reais curtas dela mesma no WhatsApp e adicionou uma regra para nunca usar "imenso prazer".',
          result: 'As respostas ficaram indistinguíveis do atendimento humano da própria dona, economizando tempo em picos de mensagens sem perder calor humano.',
        },
        commonMistakes: [
          'Colar só 1 exemplo muito longo e a IA acabar copiando a história inteira do exemplo.',
          'Usar exemplos com informações antigas sem avisar que os fatos da tarefa nova mandam.',
          'Misturar exemplos de estilos opostos (um formal, um debochado) no mesmo pedido.',
        ],
        quiz: {
          question: 'Por que mostrar 2 exemplos curtos costuma funcionar melhor do que escrever "seja descontraído, mas sério e humano"?',
          options: [
            'Porque exemplos aumentam automaticamente o limite de memória do servidor.',
            'Porque modelos reconhecem padrões concretos de ritmo, tamanho e vocabulário muito melhor do que adjetivos abstratos.',
            'Porque a IA ignora completamente adjetivos em português.',
            'Porque exemplos permitem copiar sempre o mesmo texto sem mudar os fatos.',
          ],
          correctIndex: 1,
          explanation:
            'Palavras como "leve" ou "profissional" significam coisas diferentes para cada pessoa. Exemplos eliminam a ambiguidade visual e textual.',
        },
      },
      {
        id: 'prompting-sistema-pessoal',
        moduleSlug: 'prompting',
        title: 'Crie seu manual de estilo e biblioteca de prompts',
        durationMinutes: 15,
        objective: 'Montar um bloco reutilizável de instruções pessoais e uma pequena biblioteca organizada para ganhar consistência toda semana.',
        explanation:
          'Quem usa IA só no improviso perde tempo repetindo as mesmas explicações todo dia: "fale em português do Brasil", "não use jargão", "seja direto", "não invente números". A virada de produtividade acontece quando você para de digitar do zero e cria duas peças simples: seu Manual de Estilo (instruções fixas ou personalizadas) e sua Biblioteca de 5 a 10 Prompts que você realmente usa.\n\nA maioria dos assistentes modernos permite configurar instruções personalizadas (ou projetos/GPTs/Gems). Esse espaço serve como o "combinado fixo" da sua relação com a IA: quem você é de forma genérica (sem dados privados), como prefere ler respostas, quais palavras você odeia e como a ferramenta deve reagir quando faltar contexto.\n\nNão caia na armadilha de baixar "10.000 prompts prontos" da internet que você nunca vai abrir. Uma biblioteca pessoal com 8 prompts validados por você — um para cada dor real da sua rotina — gera muito mais retorno do que uma planilha gigante de fórmulas genéricas que ninguém revisou.',
        exampleBad: 'Salvar 500 prints de prompts de redes sociais e toda manhã ficar perdendo 10 minutos procurando ou digitando tudo do zero.',
        exampleBetter:
          'Manter uma nota simples com 6 prompts testados (WhatsApp difícil, resumo de reunião, revisão de texto, plano da semana, brief de conteúdo e estudo) e configurar instruções fixas de tom direto em português brasileiro.',
        exercise:
          'Escreva seu bloco "Como trabalhar comigo" em até 10 linhas (idioma, tom, tamanho preferido, o que evitar e regra contra invenção) e salve pelo menos 3 prompts seus em um local fácil de buscar no celular ou computador.',
        checklist: [
          'Meu manual fixo cabe em 10 linhas claras e sem contradição?',
          'Não coloquei segredos nem dados privados nas instruções personalizadas?',
          'Salvei só prompts que já testei em tarefas reais?',
          'Cada prompt salvo tem campos claros entre colchetes para adaptar rápido?',
        ],
        keyTakeaways: [
          'Cinco prompts testados por você valem mais que pacotes de mil prompts copiados.',
          'Instruções personalizadas economizam repetição em todas as conversas novas.',
          'Atualize seu manual sempre que perceber um erro ou vício recorrente.',
        ],
        stepByStep: [
          {
            title: 'Identifique suas 5 repetições semanais',
            detail: 'Olhe sua última semana: quais tipos de texto, análise ou planejamento apareceram mais de uma vez?',
          },
          {
            title: 'Escreva seu combinado fixo',
            detail: 'Liste idioma (PT-BR natural), tamanho padrão, lista curta de clichês proibidos e aviso para sinalizar incerteza.',
          },
          {
            title: 'Padronize os marcadores',
            detail: 'Use sempre o mesmo formato nos seus templates (como {{tema}} ou [PREENCHER]) para bater o olho e saber o que trocar.',
          },
          {
            title: 'Faça uma poda mensal',
            detail: 'Apague ou melhore qualquer prompt que exigiu muita correção manual na última vez que você usou.',
          },
        ],
        copyablePrompt: {
          title: 'Instrução personalizada base ("Como trabalhar comigo")',
          prompt:
            'Responda sempre em português do Brasil natural e direto, sem parecer texto traduzido.\n- Evite introduções longas, elogios exagerados e clichês ("no mundo atual", "vale ressaltar", "mergulhar fundo").\n- Prefira parágrafos curtos ou tópicos objetivos.\n- Não invente dados, links, datas ou leis. Se faltar informação para responder bem, diga o que falta ou faça até 3 perguntas curtas.\n- Quando houver risco de erro relevante, sinalize o que precisa ser conferido em fonte oficial.\n- Termine respostas práticas com uma próxima ação concreta.',
          howToAdapt:
            'Cole nas instruções personalizadas/memória do seu assistente principal ou no topo de um Projeto dedicado ao seu trabalho.',
        },
        realCaseStudy: {
          scenario: 'Consultor de pequenos negócios atendendo padarias, oficinas e clínicas no interior de São Paulo.',
          before: 'Todo dia recomeçava conversas explicando que precisava de linguagem simples para donos de negócio sem tempo e sem jargão em inglês.',
          after: 'Criou um projeto no assistente com seu combinado fixo de estilo e salvou 6 prompts próprios (diagnóstico de oferta, pauta de reunião, ata, proposta simples, mensagem de acompanhamento e checklist).',
          result: 'Padronizou a qualidade das entregas e cortou pela metade o tempo de preparação entre um cliente e outro.',
        },
        commonMistakes: [
          'Encher a biblioteca com centenas de prompts comprados/baixados sem adaptar nenhum ao seu contexto.',
          'Colocar informações muito específicas de um único cliente nas instruções globais e elas vazarem para outros assuntos.',
          'Nunca revisar o manual depois de meses, acumulando regras confusas.',
        ],
        quiz: {
          question: 'O que realmente merece entrar nas suas instruções personalizadas globais?',
          options: [
            'Sua senha do e-mail e o CPF dos seus clientes principais.',
            'Preferências estáveis de idioma, tom, tamanho, clichês proibidos e regra para sinalizar incertezas.',
            'O brief completo de uma única campanha que termina amanhã.',
            'Uma lista de 80 comandos que você nunca testou.',
          ],
          correctIndex: 1,
          explanation:
            'Instruções globais funcionam para regras duradouras de trabalho. Dados sensíveis nunca entram e detalhes de projetos temporários ficam melhor dentro do chat ou projeto específico.',
        },
      },
    ],
  },

  // =========================================================================
  // MODULO 3: PESQUISA E VERIFICACAO
  // =========================================================================
  {
    slug: 'pesquisa-verificacao',
    title: 'Pesquisa e verificação',
    summary: 'Use IA para explorar, comparar decisões e ler documentos reais sem confundir hipótese com fato.',
    unlockAfterDays: 7,
    notebookLmFormat: 'Prêmio em breve — Episódio de áudio no NotebookLM (Semana 2) + Checklist de fontes',
    lessons: [
      {
        id: 'pesquisa-verificacao-fontes',
        moduleSlug: 'pesquisa-verificacao',
        title: 'Pergunte por fontes e incerteza',
        durationMinutes: 13,
        objective: 'Usar a IA para mapear critérios e caminhos de pesquisa sem aceitar afirmações soltas como verdade absoluta.',
        explanation:
          'A melhor forma de usar IA na pesquisa não é perguntar "qual é a verdade definitiva sobre X?". Isso convida o modelo a resumir consensos vagos ou escolher um lado sem transparência. O uso inteligente é usar a IA como assistente de organização: ela ajuda você a quebrar um tema difícil em perguntas certas, listar critérios de comparação e apontar quais fontes primárias merecem sua leitura.\n\nEntenda uma diferença que muda tudo: fonte primária é o documento onde a informação nasceu (a lei publicada, o manual oficial da ferramenta, o relatório de preços no site da empresa, o artigo científico original). Fonte secundária é alguém comentando sobre aquilo (post de rede social, blog resumindo notícia, vídeo opinativo). Quanto mais camadas de resumo existem entre você e o fato, maior a chance de distorção.\n\nQuando pesquisar com IA, peça sempre que ela separe claramente o que está no consenso estável, o que pode ter mudado recentemente e qual termo exato você deve procurar no Google ou no site oficial para checar em 30 segundos.',
        exampleBad: 'Qual é o melhor banco digital ou corretora do Brasil hoje? Responda com 100% de certeza.',
        exampleBetter:
          'Liste os 6 critérios principais para escolher uma conta digital para MEI no Brasil (tarifas de Pix/boleto, emissão de nota, rendimento, suporte, integração contábil e segurança). Para cada critério, indique o que preciso conferir diretamente na tabela oficial de tarifas de cada instituição porque preços mudam.',
        exercise:
          'Escolha uma decisão de pesquisa real (ferramenta de trabalho, curso, plano de internet ou serviço). Peça primeiro os critérios e as fontes primárias para checar — só depois compare as opções.',
        checklist: [
          'Pedi critérios explícitos antes de pedir uma recomendação?',
          'Identifiquei qual seria a fonte primária daquele tema?',
          'Separei o que é estável do que muda com o tempo?',
          'Confirmei pelo menos o ponto mais crítico fora da IA?',
        ],
        keyTakeaways: [
          'IA brilha organizando critérios e perguntas; fontes primárias confirmam os fatos.',
          'Desconfie de "qual é o melhor" sem informar suas restrições e sem olhar dados atuais.',
          'Uma boa checagem rápida economiza semanas de escolha errada.',
        ],
        stepByStep: [
          {
            title: 'Mapeie o terreno primeiro',
            detail: 'Peça uma visão geral dos critérios, siglas e armadilhas comuns do assunto antes de olhar marcas ou vencedores.',
          },
          {
            title: 'Exija separação de certeza',
            detail: 'Peça para o modelo marcar explicitamente o que pode estar desatualizado (preços, planos, versões, leis).',
          },
          {
            title: 'Vá à fonte primária',
            detail: 'Abra os 2 ou 3 links oficiais (site da empresa, gov.br, documentação técnica) e confirme o dado com seus próprios olhos.',
          },
          {
            title: 'Compare com seus critérios',
            detail: 'Volte ao chat com os trechos oficiais coletados para montar uma tabela limpa e tomar sua decisão.',
          },
        ],
        copyablePrompt: {
          title: 'Mapa de pesquisa com fontes primárias',
          prompt:
            'Quero pesquisar sobre [tema] para tomar a decisão de [sua decisão]. Antes de apontar um vencedor:\n1. Liste os 5 a 7 critérios mais importantes (incluindo custos escondidos ou pegadinhas comuns).\n2. Indique quais informações dependem de dados atuais e podem ter mudado.\n3. Liste as fontes primárias oficiais e os termos exatos de busca que devo usar para confirmar cada critério.\n4. Diga quais perguntas eu devo fazer se falar com um vendedor ou suporte.',
          howToAdapt:
            'Excelente antes de contratar software, fechar serviço, comprar equipamento ou comparar plataformas de venda.',
        },
        realCaseStudy: {
          scenario: 'Dona de estúdio de estética escolhendo sistema de agendamento e cobrança para abandonar o caderno.',
          before: 'Ia contratar o primeiro aplicativo indicado em um vídeo patrocinado e na resposta vaga de um chat.',
          after: 'Mapeou critérios reais (taxa por pagamento, lembrete automático no WhatsApp, facilidade de exportar dados dos clientes e fidelidade contratual) e abriu a página oficial de preços de três sistemas.',
          result: 'Descobriu uma cobrança extra por mensagem e cláusula de multa em um deles antes de assinar e escolheu a opção que realmente cabia no caixa.',
        },
        commonMistakes: [
          'Aceitar "o mais popular" como se fosse automaticamente o melhor para o seu orçamento e necessidade.',
          'Parar no resumo gerado pela busca com IA sem clicar no link original quando a informação é crítica.',
          'Não perceber quando um texto citado pela IA é conteúdo patrocinado ou afiliado.',
        ],
        quiz: {
          question: 'Ao pesquisar tarifas e regras de uma plataforma para usar no seu negócio, qual fonte deve dar a palavra final?',
          options: [
            'Um resumo antigo de blog de 2023.',
            'A página oficial de tarifas e termos de uso atualizada da própria plataforma.',
            'Um comentário solto em vídeo curto de rede social.',
            'A primeira frase gerada por uma IA sem acesso à internet.',
          ],
          correctIndex: 1,
          explanation:
            'Preços, taxas e condições mudam o tempo todo. Apenas o documento oficial atualizado confirma o que vale hoje.',
        },
      },
      {
        id: 'pesquisa-verificacao-checklist',
        moduleSlug: 'pesquisa-verificacao',
        title: 'Checklist para informação atual e notícias virais',
        durationMinutes: 12,
        objective: 'Aplicar uma rotina de 3 minutos para checar data, autoria, contexto e independência antes de repassar ou agir sobre uma notícia.',
        explanation:
          'Boato bom de espalhar quase sempre vem embalado em três gatilhos: urgência ("aconteceu agora, repassa"), emoção forte (medo ou revolta) e um detalhe que parece oficial ("saiu na lei", "um estudo provou"). Quando uma IA lê ou resume conteúdo da web, ela também pode misturar um post reciclado de anos atrás como se fosse novidade ou dar peso igual a um boato e a uma instituição séria.\n\nPor isso você precisa de um método curto que caiba no bolso. O método de leitura lateral (usado por jornalistas e checadores profissionais) funciona em 3 minutos: em vez de ficar lendo o mesmo link tentando adivinhar se é sério, abra outra aba e pesquise quem é a fonte, qual é a data original e se pelo menos mais uma fonte independente confirma o mesmo fato.\n\nIsso também protege contra golpes financeiros disfarçados de notícia — como "novo imposto sobre Pix", "resgate de benefício oculto" ou "investimento com IA que dobra o dinheiro". Se a checagem leva 3 minutos e pode evitar perda de dinheiro ou reputação, ela vale ouro.',
        exampleBad: 'A IA citou um link ou meu tio mandou no grupo da família dizendo que é verdade, então vou compartilhar.',
        exampleBetter:
          'Quebre esta mensagem em afirmações factuais separadas. Indique a data que preciso confirmar, quem é o órgão oficial competente para falar disso e 3 buscas rápidas que posso fazer em outra aba para checar se outra fonte independente confirma.',
        exercise:
          'Escolha uma notícia ou estatística compartilhada recentemente no seu WhatsApp ou feed. Aplique o checklist de 4 passos (origem, data, contexto original e segunda fonte independente) e anote o resultado.',
        checklist: [
          'Identifiquei quem publicou originalmente (não quem repostou)?',
          'Conferi a data exata de publicação ou atualização?',
          'Verifiquei se o trecho não foi recortado fora de contexto?',
          'Encontrei confirmação em segunda fonte independente e confiável?',
        ],
        keyTakeaways: [
          'Leitura lateral (checar em outra aba) vence ficar relendo o mesmo texto suspeito.',
          'Rejeite o impulso de agir rápido quando o texto cria urgência extrema ou medo.',
          'Correlação não é causa e título chamativo quase sempre exagera o estudo original.',
        ],
        stepByStep: [
          {
            title: 'Pause o gatilho emocional',
            detail: 'Se a mensagem pede para repassar urgente ou promete dinheiro/benefício fácil, ative o alerta imediato.',
          },
          {
            title: 'Isole o núcleo verificável',
            detail: 'Tire a opinião e fique com a frase checável: "o órgão X anunciou a regra Y a partir da data Z".',
          },
          {
            title: 'Faça leitura lateral',
            detail: 'Pesquise o assunto no site do órgão oficial ou em dois veículos de imprensa independentes. Veja se a data bate.',
          },
          {
            title: 'Confira se há link enganoso',
            detail: 'Nunca clique no link da própria mensagem suspeita; digite o endereço oficial no navegador.',
          },
        ],
        copyablePrompt: {
          title: 'Decompositor de checagem rápida',
          prompt:
            'Analise esta notícia ou mensagem sem dar veredito de memória:\n"[cole o texto sem seus dados pessoais]"\n\n1. Separe cada afirmação verificável (datas, órgãos, valores, regras).\n2. Aponte sinais de exagero, urgência falsa ou possível distorção de contexto.\n3. Indique exatamente qual site oficial devo visitar e quais termos digitar no buscador para verificar cada ponto.',
          howToAdapt:
            'Use com mensagens de grupo, promessas de retorno financeiro, alertas de imposto ou manchetes que parecem absurdas.',
        },
        realCaseStudy: {
          scenario: 'Microempresário que recebeu no grupo de fornecedores um alerta viral dizendo que todo Pix acima de certo valor teria bloqueio e multa imediata.',
          before: 'Quase suspendeu recebimento via Pix da loja naquele dia por pânico.',
          after: 'Decompôs a alegação com a IA e abriu diretamente o site do Banco Central e da Receita Federal usando os termos de busca sugeridos.',
          result: 'Confirmou em 3 minutos que se tratava de distorção de uma notícia antiga e manteve as vendas funcionando normalmente sem espalhar desinformação aos clientes.',
        },
        commonMistakes: [
          'Achar que um print de tela ou áudio encaminhado é prova confiável (ambos são fáceis de falsificar hoje).',
          'Olhar só a manchete sem conferir a data do artigo.',
          'Usar um segundo post de rede social que copia o primeiro como se fosse "segunda fonte independente".',
        ],
        quiz: {
          question: 'Qual é o melhor primeiro movimento ao receber uma notícia alarmante sobre imposto, banco ou benefício com um link para "consultar agora"?',
          options: [
            'Clicar no link da mensagem para conferir rapidamente se seus dados estão certos.',
            'Não clicar no link, abrir outra aba e pesquisar no canal oficial do órgão ou em imprensa independente.',
            'Repassar para 5 amigos perguntando se alguém clicou.',
            'Pedir para a IA decidir sozinha se a mensagem é verdadeira.',
          ],
          correctIndex: 1,
          explanation:
            'Leitura lateral em canal oficial protege contra golpe de phishing e confirma a data e o teor real de qualquer mudança.',
        },
      },
      {
        id: 'pesquisa-verificacao-decisao',
        moduleSlug: 'pesquisa-verificacao',
        title: 'IA como advogado do diabo para decisões melhores',
        durationMinutes: 14,
        objective: 'Usar a IA para encontrar pontos cegos, premissas escondidas e riscos reais antes de gastar tempo ou dinheiro em um plano.',
        explanation:
          'Por padrão, assistentes de IA tendem a ser educados e concordar com você. Se você chega dizendo "estou pensando em abrir uma loja de velas artesanais online, o que acha?", ele provavelmente vai responder com uma lista animada de dicas e incentivos. Esse comportamento agradável — chamado de bajulação ou concordância excessiva — é ótimo para autoestima e péssimo para tomar decisão difícil.\n\nO jeito certo de usar IA em escolhas importantes é virar a chave de propósito: peça para ela atacar o seu plano. Quando você ordena "atue como um revisor cético e liste os 5 motivos mais prováveis de isso dar errado", você aproveita a capacidade analítica do modelo para enxergar furos no orçamento, dependências escondidas e exageros de otimismo enquanto ainda custa zero reais corrigir.\n\nIsso funciona para trocar de emprego, comprar equipamento caro, precificar um serviço, escolher um curso ou fechar sociedade. Você não precisa obedecer ao ceticismo da IA, mas sair da conversa conhecendo seus três maiores pontos cegos transforma um chute em decisão consciente.',
        exampleBad: 'Estou muito empolgado com minha ideia de negócio, me diga por que ela vai dar super certo!',
        exampleBetter:
          'Estou considerando investir R$ 4.000 em estoque inicial para vender online sem audiência própria. Atue como sócio cético: quais premissas estou assumindo sem provar, onde o caixa pode travar em 90 dias e qual teste de R$ 200 eu deveria fazer antes?',
        exercise:
          'Escreva uma decisão real que você está adiando ou prestes a tomar. Envie o plano para a IA pedindo explicitamente 5 premissas invisíveis, 3 cenários de fracasso e 1 teste reversível barato antes de assumir o risco cheio.',
        checklist: [
          'Evitei pedir aprovação emocional para uma ideia que já decidi?',
          'Mostrei meu limite real de tempo, dinheiro e risco?',
          'Pedi um teste pequeno e reversível antes do compromisso total?',
          'Defini qual evidência real faria eu seguir ou desistir?',
        ],
        keyTakeaways: [
          'Sem instrução contrária, a IA tende a concordar com você para agradar.',
          'Fazer um "pré-mortem" (imaginar que o plano deu errado e explicar por quê) revela riscos escondidos.',
          'A melhor decisão costuma começar com um teste barato que prova ou derruba a hipótese principal.',
        ],
        stepByStep: [
          {
            title: 'Descreva o plano com honestidade',
            detail: 'Inclua dinheiro envolvido, tempo disponível, experiência prévia e o que você está apostando.',
          },
          {
            title: 'Mande inverter o viés',
            detail: 'Peça explicitamente para não elogiar a ideia e atuar como revisor cético e realista.',
          },
          {
            title: 'Faça o exercício pré-mortem',
            detail: 'Imagine que se passaram 6 meses e não funcionou: liste as 4 causas mais prováveis (não as mais dramáticas).',
          },
          {
            title: 'Projete uma versão reversível',
            detail: 'Escolha uma ação de baixo custo para testar a premissa mais arriscada nesta mesma semana.',
          },
        ],
        copyablePrompt: {
          title: 'Revisor cético (pré-mortem de decisão)',
          prompt:
            'Estou inclinado a fazer o seguinte: [descreva a decisão].\nRecursos que pretendo comprometer: [dinheiro, tempo, contrato].\nNão concorde comigo por educação e não comece elogiando. Atue como revisor cético e prático:\n1. Quais são as 5 premissas silenciosas que estou tratando como certeza sem provar?\n2. Imagine que daqui a 6 meses deu errado. Quais as 3 causas mais realistas?\n3. Qual é o teste mais barato e reversível que eu posso fazer antes de comprometer tudo?\n4. Que sinal concreto provaria que vale seguir ou parar?',
          howToAdapt:
            'Use antes de comprar equipamento caro, pedir demissão, mudar de cidade, assinar contrato anual ou lançar serviço novo.',
        },
        realCaseStudy: {
          scenario: 'Técnico de informática pensando em alugar uma sala comercial e pagar 12 meses de contrato para abrir assistência técnica.',
          before: 'Pediu um "plano de negócio inspirador" e recebeu projeções otimistas que não contavam o tempo até ganhar confiança local.',
          after: 'Rodou o prompt de pré-mortem informando sua reserva real e o fato de ainda ter poucos clientes fixos.',
          result: 'Enxergou o risco do aluguel fixo alto nos primeiros meses e decidiu testar 90 dias atendendo em domicílio e por retirada antes de assinar ponto comercial.',
        },
        commonMistakes: [
          'Esconder os próprios limites de caixa na pergunta e receber conselho de quem tem orçamento gigante.',
          'Ficar na defensiva com a crítica em vez de filtrar o que é útil.',
          'Substituir dados reais de mercado apenas por simulação de conversa.',
        ],
        quiz: {
          question: 'Por que pedir "me diga por que minha ideia vai dar certo" costuma ser uma má estratégia ao usar IA?',
          options: [
            'Porque o modelo recusa perguntas sobre negócios.',
            'Porque reforça o viés de concordância da IA e esconde riscos e premissas não testadas.',
            'Porque perguntas curtas sempre dão erro de sistema.',
            'Porque você precisa pagar um plano empresarial para ouvir críticas.',
          ],
          correctIndex: 1,
          explanation:
            'Quando você empurra o pedido para o elogio, o modelo busca argumentos a favor e ignora pontos cegos que poderiam salvar seu dinheiro e tempo.',
        },
      },
      {
        id: 'pesquisa-verificacao-notebooklm',
        moduleSlug: 'pesquisa-verificacao',
        title: 'Estudo fiel com seus próprios arquivos (NotebookLM)',
        durationMinutes: 14,
        objective: 'Organizar PDFs, contratos, aulas ou artigos em cadernos ancorados nas suas fontes para estudar e revisar sem alucinação.',
        explanation:
          'Existe uma diferença enorme entre conversar com uma IA que responde usando toda a internet misturada na memória dela e conversar com uma ferramenta ancorada só nos arquivos que você entregou. É aqui que entram ferramentas como o NotebookLM: você sobe suas próprias apostilas, editais, artigos, vídeos públicos ou transcrições e faz perguntas sabendo exatamente de qual trecho cada resposta saiu.\n\nO ganho prático é gigantesco para quem estuda para concurso, faculdade, certificação, lê contratos extensos ou organiza pesquisa de um projeto. Em vez de pedir "explique o capítulo 4" para um chat que pode misturar duas versões do livro, você pede uma comparação entre duas fontes específicas, um resumo de pontos divergentes ou um guia de áudio para ouvir enquanto caminha ou vai no transporte.\n\nA regra continua valendo: mesmo quando a IA aponta uma citação clicável, vale clicar nas passagens mais importantes para ver se a frase original não tinha uma exceção logo depois. Ancorar em fontes reduz drasticamente o erro, e conferir a citação fecha o ciclo com segurança.',
        exampleBad: 'Vou perguntar no chat aberto os detalhes da minha apostila da faculdade sem anexar nada.',
        exampleBetter:
          'Subi os 3 PDFs da disciplina no NotebookLM e pedi: "Compare o que a Fonte 1 e a Fonte 3 dizem sobre prazos e exceções. Liste apenas o que está escrito nas fontes, com indicação do trecho, e aponte onde há conflito."',
        exercise:
          'Reúna 2 ou 3 documentos não confidenciais sobre um assunto que você quer dominar (artigos, manuais, editais ou guias). Crie um caderno ancorado neles e faça três perguntas: síntese geral, contradições entre fontes e 5 questões de revisão com gabarito citado.',
        checklist: [
          'Subi apenas documentos que tenho permissão de compartilhar e sem segredos?',
          'As fontes selecionadas são atuais e confiáveis?',
          'Conferi as citações nos pontos mais críticos da resposta?',
          'Gerei um formato ativo de revisão (perguntas, mapa ou áudio)?',
        ],
        keyTakeaways: [
          'Ferramentas ancoradas em fontes respondem com base no seu material, não no chute geral.',
          'Cruzar várias fontes no mesmo caderno revela rapidamente onde autores concordam ou divergem.',
          'Transformar leitura pesada em áudio ou quiz ativo multiplica a retenção no dia a dia.',
        ],
        stepByStep: [
          {
            title: 'Cure as fontes antes de subir',
            detail: 'Qualidade entra, qualidade sai. Junte apenas documentos confiáveis, atuais e sem dados pessoais sensíveis.',
          },
          {
            title: 'Faça perguntas comparativas',
            detail: 'Em vez de só "resuma tudo", pergunte "o que é pré-requisito?", "quais exceções aparecem?" e "onde as fontes divergem?".',
          },
          {
            title: 'Audite as citações',
            detail: 'Clique nos números de citação dos pontos decisivos para garantir que o sentido original não foi invertido.',
          },
          {
            title: 'Converta em revisão móvel',
            detail: 'Gere guia de perguntas, tabela de revisão ou resumo em áudio para aproveitar momentos livres fora da tela.',
          },
        ],
        copyablePrompt: {
          title: 'Roteiro de extração fiel para cadernos de fontes',
          prompt:
            'Responda usando exclusivamente as fontes carregadas neste caderno. Se algo não estiver nos documentos, diga explicitamente "não consta nas fontes".\n\nEntregue:\n1. Os 5 conceitos ou regras centrais com citação da fonte.\n2. Todos os prazos, números, condições ou exceções mencionados.\n3. Onde duas fontes se complementam ou entram em conflito.\n4. 5 perguntas práticas para testar se eu realmente entendi o material (com gabarito apontando o trecho).',
          howToAdapt:
            'Funciona para concursos, pós-graduação, estudo de documentação técnica, leitura de manuais e preparação de aulas.',
        },
        realCaseStudy: {
          scenario: 'Professora de história preparando revisão bimestral a partir de 4 textos longos do currículo oficial.',
          before: 'Passava o domingo resumindo à mão ou correndo risco de um chat genérico incluir interpretações fora da bibliografia cobrada.',
          after: 'Carregou os 4 textos oficiais em um caderno ancorado, extraiu pontos de divergência, gerou um simulado com justificativas citadas e ouviu um resumo em áudio no trajeto para a escola.',
          result: 'Fechou a revisão em uma fração do tempo e com fidelidade exata ao material exigido na prova.',
        },
        commonMistakes: [
          'Subir uma mistura de documentos velhos e novos sem remover versões desatualizadas.',
          'Ignorar as citações achando que "por ser meu PDF, nunca interpreta errado".',
          'Subir material confidencial de clientes ou exames médicos sem autorização.',
        ],
        quiz: {
          question: 'Qual é a principal vantagem de usar um caderno ancorado em fontes (como o NotebookLM) para estudar um edital?',
          options: [
            'Ele aprova automaticamente o candidato sem precisar estudar.',
            'Ele restringe as respostas aos seus documentos e aponta os trechos exatos para você conferir.',
            'Ele substitui completamente a leitura das exceções importantes.',
            'Ele altera as leis antigas dentro do PDF sozinho.',
          ],
          correctIndex: 1,
          explanation:
            'Trabalhar sobre fontes explícitas e citáveis diminui alucinação e permite auditar cada resposta diretamente no texto original.',
        },
      },
    ],
  },

  // =========================================================================
  // MODULO 4: TEXTO, IMAGEM E VOZ
  // =========================================================================
  {
    slug: 'texto-imagem-voz',
    title: 'Texto, imagem e voz',
    summary: 'Crie briefs consistentes, direcione visuais sem cara artificial, escreva para o ouvido e revise antes de publicar.',
    unlockAfterDays: 14,
    notebookLmFormat: 'Prêmio em breve — Episódio de áudio no NotebookLM (Semana 3) + Guia de briefings',
    lessons: [
      {
        id: 'texto-imagem-voz-brief',
        moduleSlug: 'texto-imagem-voz',
        title: 'Brief antes da geração',
        durationMinutes: 12,
        objective: 'Estruturar um briefing curto e concreto antes de gerar qualquer texto, imagem ou áudio para acertar mais rápido.',
        explanation:
          'Quem abre uma ferramenta generativa e digita só "faz um post bonito" entra em um caça-níquel: aperta gerar 15 vezes esperando sorte. O resultado até pode impressionar nos primeiros segundos, mas quase nunca combina com a sua marca, o seu público ou o objetivo da peça. Direção sempre vence tentativa aleatória.\n\nO brief não precisa ter cinco páginas. Seis linhas bastam: objetivo da peça, público real, formato/proporção (vertical 9:16, quadrado, e-mail, áudio), mensagem única que deve ficar na cabeça, referências de clima/tom e o que não pode aparecer (texto ilegível em imagem, rosto real sem permissão, promessa exagerada).\n\nUm detalhe prático especialmente no Brasil: ferramentas de imagem ainda erram com frequência acentos e letras pequenas em português. Quase sempre compensa gerar a cena limpa com espaço livre (área de respiro) e aplicar o título depois no Canva, Figma ou editor de sua preferência. Fica mais nítido, mais acessível e muito mais profissional.',
        exampleBad: 'Faça uma imagem linda para divulgar aula de música.',
        exampleBetter:
          'Brief para arte vertical 9:16 de divulgação de aula de violino para adultos iniciantes. Mensagem: primeira aula experimental sem compromisso. Visual acolhedor, luz natural de janela, violino de madeira em foco na metade inferior e fundo suave limpo na metade superior para eu adicionar o título depois. Sem texto gerado na imagem.',
        exercise:
          'Escreva um brief de 6 linhas para uma peça real que você precisa publicar ou enviar nos próximos dias (arte, carrossel, vídeo ou comunicado) e gere a primeira versão com base nele.',
        checklist: [
          'Defini objetivo único e público exato?',
          'Informei formato/proporção e espaço livre para texto?',
          'Deixei claro o clima visual ou tom de voz?',
          'Previ acessibilidade (contraste, legenda e texto alternativo)?',
        ],
        keyTakeaways: [
          'Gerar sem brief é jogar moeda; brief curto transforma geração em direção criativa.',
          'Em imagem, reserve espaço limpo e aplique o texto em português no editor depois.',
          'Uma peça com uma mensagem clara vence uma peça bonita e confusa.',
        ],
        stepByStep: [
          {
            title: 'Escolha uma única mensagem',
            detail: 'Se a pessoa lembrar só de uma frase depois de ver sua peça por 3 segundos, qual frase deve ser?',
          },
          {
            title: 'Trave formato e canal',
            detail: 'Stories (9:16), feed (4:5), banner de site (16:9) ou áudio de 60s mudam completamente a composição.',
          },
          {
            title: 'Planeje o espaço do texto',
            detail: 'Decida antes onde entra título, logo ou legenda para que a imagem não brigue com a leitura.',
          },
          {
            title: 'Liste o que fica de fora',
            detail: 'Proíba excesso de elementos, texto embutido, marcas registradas de terceiros e visual plastificado.',
          },
        ],
        copyablePrompt: {
          title: 'Gerador de brief criativo completo',
          prompt:
            'Monte um brief enxuto antes de eu produzir esta peça:\n- Peça e formato: [ex.: capa de Reels 9:16 / carrossel 4:5 / anúncio simples]\n- Público: [quem precisa se identificar]\n- Objetivo: [clicar, responder WhatsApp, entender um conceito]\n- Limites: [ex.: orçamento zero, sem mostrar rosto, sem promessa falsa]\n\nEntregue: mensagem única, estrutura visual/textual, sugestão de espaço livre para texto e 3 cuidados de acessibilidade.',
          howToAdapt:
            'Use antes de acionar qualquer gerador de imagem, roteiro de vídeo ou editor de design.',
        },
        realCaseStudy: {
          scenario: 'Dono de barbearia criando arte de promoção de terça-feira sem designer fixo.',
          before: 'Pediu "poster épico de barbearia com promo" e recebeu uma imagem escura com texto em inglês torto ("BARBSHP TUEDAY") impossível de usar.',
          after: 'Escreveu um brief pedindo foto realista de ambiente iluminado de barbearia brasileira com tesoura e navalha em madeira clara, sem texto, e área livre no topo para colocar título limpo no Canva.',
          result: 'Em 10 minutos teve uma peça nítida, legível no celular e alinhada ao ambiente real da loja.',
        },
        commonMistakes: [
          'Tentar colocar dez informações diferentes na mesma imagem ou parágrafo.',
          'Pedir texto longo em português direto dentro do gerador de imagem e publicar com erro de ortografia.',
          'Ignorar a área onde ficam botões e legendas do Instagram/TikTok na versão vertical.',
        ],
        quiz: {
          question: 'Para criar uma arte promocional em português com máxima nitidez e zero erro de acento, qual prática funciona melhor?',
          options: [
            'Gerar a arte já com todo o texto miúdo desenhado dentro da imagem pela IA.',
            'Gerar a imagem limpa com espaço livre (respiro) e adicionar o título e preço depois no editor.',
            'Escrever o texto em inglês para o gerador errar menos.',
            'Diminuir o brilho da imagem para esconder letras tortas.',
          ],
          correctIndex: 1,
          explanation:
            'Separar imagem base e tipografia garante acentuação correta, contraste acessível e facilidade para trocar preço ou data sem refazer a arte.',
        },
      },
      {
        id: 'texto-imagem-voz-revisao',
        moduleSlug: 'texto-imagem-voz',
        title: 'Revisão humana antes de publicar',
        durationMinutes: 11,
        objective: 'Aplicar um filtro rápido de qualidade, autenticidade, acessibilidade e direitos de uso antes que qualquer conteúdo vá ao ar.',
        explanation:
          'Publicar conteúdo direto da saída da IA sem revisar é o jeito mais rápido de soar falso ou arrumar dor de cabeça evitável. Hoje qualquer pessoa percebe em dois segundos o texto cheio de clichê ("no cenário atual", "desvende o poder", "transforme sua jornada"), a imagem com mão estranha e sombra incoerente ou o áudio com pronúncia errada de palavra brasileira.\n\nA revisão humana tem quatro camadas práticas. Primeira: verdade e coerência (todos os números, horários, endereços e promessas são reais?). Segunda: voz humana (você falaria desse jeito olhando no olho de um cliente?). Terceira: acessibilidade (o contraste dá para ler sob o sol no celular? Há legenda e texto alternativo?). Quarta: ética e direitos (há risco de usar voz, rosto ou marca de terceiro sem autorização, ou enganar o público?).\n\nLembre de uma regra que protege sua reputação no longo prazo: quem assina a publicação responde por ela. O público não perdoa erro dizendo "ah, mas foi a IA que escreveu". Gaste os últimos três minutos revisando com olhar crítico — é esse toque final que constrói confiança real.',
        exampleBad: 'Gerei o texto, a imagem e a voz em 2 minutos e já agendei para publicar sem abrir no celular.',
        exampleBetter:
          'Li o texto em voz alta cortando clichês, conferi preços e datas reais, testei o contraste da arte na tela pequena do celular, revisei pronúncia e direitos de uso e garanti que não estou enganando ninguém.',
        exercise:
          'Pegue uma peça que você criou (ou pretende criar) com ajuda de IA. Passe pelo checklist das 4 camadas (verdade, voz, acessibilidade e direitos) e registre pelo menos duas correções feitas por você.',
        checklist: [
          'Conferi todos os fatos, nomes, datas e preços?',
          'Cortei frases que eu nunca diria na vida real?',
          'Testei leitura/contraste no celular e incluí legenda/alt text?',
          'Respeitei direitos autorais, imagem e transparência?',
        ],
        keyTakeaways: [
          'Gerar é etapa de produção; revisar é etapa de responsabilidade.',
          'Ler em voz alta denuncia na hora frases artificiais e repetições.',
          'Respeito a direitos de imagem/voz e transparência evitam problemas sérios.',
        ],
        stepByStep: [
          {
            title: 'Leia como seu cliente mais cético',
            detail: 'Pergunte: tem alguma frase aqui que parece promessa exagerada, genérica ou copiada?',
          },
          {
            title: 'Confira detalhes visuais e técnicos',
            detail: 'Em imagens, amplie mãos, olhos, fundos, objetos e reflexos. Em áudio, confira nomes próprios, siglas e pausas.',
          },
          {
            title: 'Teste na tela real',
            detail: 'Abra a peça no celular com brilho médio para confirmar se fonte e contraste continuam legíveis.',
          },
          {
            title: 'Cheque direitos e contexto',
            detail: 'Confirme se a licença da ferramenta permite uso comercial e não use voz ou rosto de pessoas reais sem consentimento.',
          },
        ],
        copyablePrompt: {
          title: 'Revisor crítico antes de publicar',
          prompt:
            'Atue como editor exigente e revisor de qualidade. Avalie esta peça antes de publicar:\n[cole texto, legenda ou descrição da imagem/roteiro]\n\nAponte sem suavizar:\n1. Frases que soam artificiais ou clichê de IA (sugira substitutos naturais).\n2. Afirmações que parecem exageradas ou exigem prova real.\n3. Pontos que podem confundir quem lê rápido no celular.\n4. Riscos de acessibilidade, direito autoral ou má interpretação.',
          howToAdapt:
            'Use sempre como penúltima etapa — a última é sempre a sua leitura final em voz alta.',
        },
        realCaseStudy: {
          scenario: 'Psicóloga criando carrossel educativo sobre ansiedade com ajuda de texto e narração sintética.',
          before: 'Quase publicou uma frase que dizia "elimine a ansiedade em 5 minutos com esse truque" e uma narração que errava a entonação de termos clínicos.',
          after: 'Passou pela revisão humana, trocou promessa irreal por "uma prática simples para ajudar a desacelerar no momento de crise" e regravou o áudio com a própria voz.',
          result: 'Manteve rigor ético com a profissão, aumentou a confiança do público e ainda recebeu comentários elogiando a clareza.',
        },
        commonMistakes: [
          'Publicar com erro de nome de cidade, horário ou preço porque "parecia pronto".',
          'Clonar voz ou rosto de figura pública ou terceiro sem autorização.',
          'Usar texto claro sobre fundo claro sem testar legibilidade no celular.',
        ],
        quiz: {
          question: 'Por que a revisão humana continua indispensável mesmo quando o texto ou arte gerado parece bonito?',
          options: [
            'Porque ferramentas de IA sempre cobram multa se você não editar o texto.',
            'Porque quem publica responde por fatos, tom, acessibilidade, direitos de uso e confiança do público.',
            'Porque o algoritmo bloqueia automaticamente qualquer arquivo sem alteração de nome.',
            'Apenas por tradição antiga, sem impacto real no resultado.',
          ],
          correctIndex: 1,
          explanation:
            'Um material bonito pode conter informação falsa, clichê, erro de direito autoral ou promessa inadequada. A assinatura e a responsabilidade são sempre humanas.',
        },
      },
      {
        id: 'texto-imagem-voz-direcao-imagem',
        moduleSlug: 'texto-imagem-voz',
        title: 'Direção visual para imagens sem cara artificial',
        durationMinutes: 14,
        objective: 'Substituir pedidos vagos como "fotorrealista 8k" por escolhas reais de luz, enquadramento, paleta e textura.',
        explanation:
          'O motivo de tanta imagem gerada por IA ter exatamente a mesma cara — pele de cera, iluminação neon roxa e cenário exageradamente perfeito — é que todo mundo escreve as mesmas palavras vazias: "ultra realista, 8k, obra-prima, impressionante". Essas palavras não descrevem uma foto de verdade; elas empurram o modelo para um estilo digital saturado e artificial.\n\nFotógrafos e diretores de arte pensam em escolhas concretas que a câmera entende: tipo de enquadramento (close nas mãos, plano médio, vista de cima), iluminação realista (luz suave da manhã vindo pela janela lateral, sol de fim de tarde, luz quente de luminária), ambiente real com pequenas imperfeições (mesa de madeira usada, xícara simples, fundo levemente desfocado) e uma paleta controlada de 2 ou 3 cores.\n\nQuando você troca adjetivos vazios por física real de fotografia, o salto de naturalidade impressiona. É o suficiente para criar capas elegantes, mockups limpos de conceito, fundos para apresentações e ilustrações consistentes sem parecer propaganda genérica de banco de imagens.',
        exampleBad: 'Foto ultra realista 8k obra-prima incrível de uma pessoa feliz trabalhando em escritório futurista com luz neon.',
        exampleBetter:
          'Fotografia editorial natural em plano médio: artesão brasileiro preparando café coado em balcão de madeira com textura real, manhã nublada com luz suave vindo de janela lateral à esquerda, profundidade de campo rasa, cores terrosas neutras (creme, marrom e verde oliva), sem aparência plástica e sem texto na imagem.',
        exercise:
          'Escolha uma imagem ruim ou artificial que você já gerou. Reescreva o prompt trocando palavras como "8k" e "épico" por enquadramento, fonte de luz, paleta de 3 cores e detalhes reais de textura.',
        checklist: [
          'Especifiquei enquadramento e distância da câmera?',
          'Descrevi de onde vem a luz e a temperatura dela?',
          'Usei paleta contida de 2 a 3 cores?',
          'Evitei jargões vazios como "8k hiper-realista épico" e marcas alheias?',
        ],
        keyTakeaways: [
          'Descrever luz, lente e textura real produz imagens muito mais naturais do que escrever "8k realista".',
          'Pequenas imperfeições (textura de madeira, amassado leve de tecido) quebram o efeito plástico.',
          'Manter a mesma paleta e direção de luz cria identidade visual coerente entre várias peças.',
        ],
        stepByStep: [
          {
            title: 'Defina sujeito e ação simples',
            detail: 'Diga exatamente o que está no centro da cena e o que está acontecendo — evite tentar contar 3 histórias na mesma foto.',
          },
          {
            title: 'Escolha o enquadramento',
            detail: 'Vista de cima (flat lay) para produtos, plano médio para pessoas em contexto ou detalhe fechado (close) para textura.',
          },
          {
            title: 'Determine a luz real',
            detail: 'Luz natural de janela, sombra macia de dia nublado ou luz quente de abajur quase sempre batem luz artificial dura.',
          },
          {
            title: 'Trave paleta e área limpa',
            detail: 'Limite a 3 cores principais e reserve um canto calmo para texto quando for usar como capa ou anúncio.',
          },
        ],
        copyablePrompt: {
          title: 'Fórmula de direção de arte para imagens',
          prompt:
            '[Tipo de peça: ex.: fotografia editorial / ilustração limpa minimalista] de [sujeito e ação natural].\nAmbiente: [local concreto com textura real, sem excesso de objetos].\nEnquadramento: [plano aberto / médio / detalhe / vista de cima], proporção [1:1 / 4:5 / 9:16 / 16:9].\nIluminação: [ex.: luz natural suave entrando pela janela lateral, fim de tarde].\nPaleta: [até 3 cores principais].\nEvitar: brilho plástico exagerado, excesso de neon, texto gerado dentro da imagem, marcas registradas e rostos de pessoas reais identificáveis.',
          howToAdapt:
            'Reutilize o mesmo bloco de Iluminação e Paleta em várias imagens para construir uma identidade visual consistente no seu perfil ou site.',
        },
        realCaseStudy: {
          scenario: 'Criadora de conteúdo sobre organização doméstica querendo capas consistentes para artigos e vídeos.',
          before: 'Cada imagem saía de um estilo diferente, com cores vibrantes demais e aspecto falso de render 3D.',
          after: 'Padronizou um bloco fixo: luz natural da manhã, vista inclinada 45 graus, paleta bege/madeira clara/verde sálvia e fundo calmo à esquerda para o título.',
          result: 'Conseguiu identidade reconhecível no feed e reduziu drasticamente o tempo perdido tentando gerar uma imagem aceitável.',
        },
        commonMistakes: [
          'Encher o prompt de palavras da moda ("unreal engine, trending, masterpiece") que geram brilho artificial.',
          'Misturar fotografia realista e desenho animado na mesma descrição.',
          'Esquecer de avisar a proporção correta e depois cortar o assunto principal no recorte.',
        ],
        quiz: {
          question: 'Qual mudança mais ajuda a tirar a "cara artificial e plástica" de uma imagem gerada por IA?',
          options: [
            'Repetir "8k ultra-realista perfeito" três vezes seguidas.',
            'Substituir adjetivos vagos por direção concreta de luz natural, enquadramento, paleta contida e texturas reais.',
            'Adicionar o máximo possível de efeitos de neon e brilho.',
            'Gerar sempre em tamanho quadrado independente de onde vai usar.',
          ],
          correctIndex: 1,
          explanation:
            'Luz coerente, enquadramento fotográfico e imperfeições naturais de materiais são os sinais que o olho humano associa a autenticidade.',
        },
      },
      {
        id: 'texto-imagem-voz-roteiros-voz',
        moduleSlug: 'texto-imagem-voz',
        title: 'Roteiros para o ouvido e fluxos de áudio/voz',
        durationMinutes: 13,
        objective: 'Escrever roteiros curtos que soam naturais quando falados em voz alta e usar áudio/transcrição para produzir mais rápido.',
        explanation:
          'Texto feito para ler em silêncio e texto feito para falar no vídeo ou áudio são bichos diferentes. Quando você manda a IA criar um roteiro e não avisa que ele será falado, ela escreve frases compridas, cheias de vírgula, subordinação e palavras formais ("consequentemente", "ademais"). Na hora que você tenta gravar, falta ar e parece que está lendo bula de remédio.\n\nOutro superpoder pouco explorado é o caminho inverso: em vez de digitar tudo, você fala. Grave um áudio de 2 minutos explicando sua ideia de qualquer jeito — caminhando, entre um atendimento e outro — transcreva e peça para a IA organizar em artigo, legenda, e-mail ou roteiro preservando as suas expressões reais. Isso preserva sua autenticidade porque a matéria-prima continua sendo a sua própria voz e experiência.\n\nPara roteiros curtos (45 a 60 segundos), lembre da conta real de fala natural em português: cerca de 120 a 140 palavras. Se o roteiro tem 250 palavras, você vai falar correndo ou passar do tempo. Escreva pensando no ritmo de conversa de café: frases curtas, pausas intencionais e um gancho honesto logo nos primeiros 3 segundos.',
        exampleBad: 'Crie um roteiro excelente sobre educação financeira para meu vídeo curto.',
        exampleBetter:
          'Transforme estas notas de um áudio meu em um roteiro falado de até 130 palavras (cerca de 50 segundos). Use frases curtas fáceis de falar sem perder o fôlego, português brasileiro natural, 2 opções de abertura direta para os 3 primeiros segundos sem sensacionalismo e indique [PAUSA] ou [MOSTRAR NA TELA]. Preserve só os fatos que eu falei.',
        exercise:
          'Grave um áudio de 90 segundos explicando uma dica útil da sua área como se estivesse contando para um amigo. Transcreva (no próprio celular ou ferramenta de voz) e peça à IA para transformar em um roteiro de 50 segundos e um texto curto de legenda.',
        checklist: [
          'Li o roteiro em voz alta cronometrando o tempo real?',
          'Quebrei frases longas para caber em uma respiração natural?',
          'O gancho inicial cumpre exatamente o que o vídeo entrega?',
          'Se usei voz sintética, conferi pronúncia de siglas e nomes brasileiros?',
        ],
        keyTakeaways: [
          'Roteiro de 1 minuto tem entre 120 e 140 palavras em ritmo confortável de fala.',
          'Falar primeiro e deixar a IA estruturar depois preserva sua voz e mata a página em branco.',
          'Se uma palavra trava sua língua na leitura, troque na hora antes de gravar.',
        ],
        stepByStep: [
          {
            title: 'Despeje sua ideia falando',
            detail: 'Explique o ponto central em 1 ou 2 minutos sem se preocupar com ordem perfeita. Só não inclua dados privados.',
          },
          {
            title: 'Transcreva e limpe o ruído',
            detail: 'Peça à IA para tirar "ééé", repetições e organizar em começo (gancho), meio (1 ideia prática) e fim (próximo passo).',
          },
          {
            title: 'Ajuste para a respiração',
            detail: 'Quebre qualquer frase com mais de 18 palavras. Marque onde entra pausa ou troca de tela.',
          },
          {
            title: 'Teste lendo em voz alta',
            detail: 'Cronometre. Se soar travado ou formal demais, reescreva com as palavras que você usa no dia a dia.',
          },
        ],
        copyablePrompt: {
          title: 'De áudio solto para roteiro falado pronto',
          prompt:
            'Abaixo está a transcrição de um áudio meu explicando uma ideia. Não invente histórias, dados ou exemplos que eu não mencionei.\n\nTransforme em:\n1. Um roteiro falado de 45 a 60 segundos (entre 115 e 140 palavras), com frases curtas e ritmo natural brasileiro.\n2. Três opções de primeira frase (gancho honesto sem exagero).\n3. Sugestões simples entre colchetes [TELA: ...] do que mostrar ou legendar.\n4. Uma legenda complementar de até 60 palavras.\n\nTranscrição:\n[cole sua transcrição]',
          howToAdapt:
            'Funciona para Reels, TikTok, Shorts, explicação rápida para alunos ou mensagem em vídeo para clientes.',
        },
        realCaseStudy: {
          scenario: 'Nutricionista que travava toda semana na frente da câmera tentando decorar roteiros escritos com cara de livro didático.',
          before: 'Levava duas horas para escrever e regravava dez vezes porque esquecia palavras difíceis.',
          after: 'Passou a gravar áudios simples de 2 minutos depois do expediente explicando dúvidas reais de consultório (sem identificar pacientes) e pediu à IA para cortar em roteiros de 50 segundos mantendo seu jeito de falar.',
          result: 'Conseguiu gravar quatro vídeos curtos em menos de 40 minutos por semana com tom muito mais natural.',
        },
        commonMistakes: [
          'Aceitar roteiro de 300 palavras para vídeo de 1 minuto e falar em velocidade acelerada.',
          'Usar gancho apelativo que não entrega o prometido e quebra a confiança.',
          'Deixar voz sintética ler siglas brasileiras (CNPJ, MEI, SUS) ou termos regionais sem revisar a pronúncia.',
        ],
        quiz: {
          question: 'Aproximadamente quantas palavras cabem em um vídeo falado de 1 minuto com ritmo confortável em português?',
          options: [
            'Entre 40 e 50 palavras.',
            'Entre 120 e 140 palavras.',
            'Entre 300 e 350 palavras.',
            'Mais de 500 palavras.',
          ],
          correctIndex: 1,
          explanation:
            'Em conversa natural e clara, cerca de 120 a 140 palavras ocupam 60 segundos incluindo pequenas pausas e ênfase.',
        },
      },
    ],
  },

  // =========================================================================
  // MODULO 5: PRODUTIVIDADE PESSOAL
  // =========================================================================
  {
    slug: 'produtividade',
    title: 'Produtividade pessoal',
    summary: 'Converta tarefas grandes em próximos passos pequenos, atas confiáveis, estudo acelerado e finanças organizadas.',
    unlockAfterDays: 21,
    notebookLmFormat: 'Prêmio em breve — Episódio de áudio no NotebookLM (Semana 4) + Rotina de 25 min',
    lessons: [
      {
        id: 'produtividade-plano',
        moduleSlug: 'produtividade',
        title: 'Plano com próxima ação',
        durationMinutes: 11,
        objective: 'Transformar uma lista confusa de pendências ou uma meta abstrata em pequenas ações físicas de até 25 minutos.',
        explanation:
          'Listas de tarefas quase sempre falham porque guardam projetos disfarçados de tarefa. Escrever "organizar financeiro" ou "fazer site" na agenda gera travamento automático porque o cérebro não sabe onde pôr a mão nos primeiros dois minutos. Quando você pede "me ajude a organizar minha vida" para a IA, ela devolve conselhos inspiracionais ("acorde cedo", "beba água", "priorize") que não destravam nada.\n\nO jeito prático é exigir tradução para próxima ação física: cada item precisa começar com um verbo observável e caber em um bloco curto de 15 a 25 minutos. "Organizar financeiro" vira "baixar o extrato em CSV dos últimos 30 dias" e "apagar nome e CPF para categorizar". "Fazer site" vira "rascunhar os 3 serviços principais e o botão de WhatsApp em uma nota".\n\nO segundo segredo é proibir a IA de inventar horários ou otimismo mágico. Informe quanto tempo livre real você tem, deixe 20% de margem para imprevistos (o trânsito, o cliente que liga, o filho que precisa de ajuda) e pergunte claramente: o que deve ficar de fora desta semana?',
        exampleBad: 'Me ajude a ser mais produtivo e organizar todas as minhas coisas.',
        exampleBetter:
          'Tenho 6 horas livres nesta semana (blocos de 1h) para estas 9 pendências. Transforme em um plano realista com no máximo 4 prioridades. Cada item deve começar com um verbo observável e caber em 25 minutos. Deixe margem para imprevistos, diga o que fica para a semana que vem e não invente horários ausentes.',
        exercise:
          'Escolha uma pendência que está parada na sua lista há mais de uma semana. Peça à IA para quebrá-la em 3 primeiras microações de até 25 minutos cada e execute a primeira hoje mesmo.',
        checklist: [
          'Cada próxima ação começa com um verbo claro?',
          'As ações cabem em blocos reais de 15 a 25 minutos?',
          'Reservei folga real para imprevistos da semana?',
          'Decidi conscientemente o que NÃO será feito agora?',
        ],
        keyTakeaways: [
          'Projeto vago paralisa; próxima ação física destrava em dois minutos.',
          'Plano que preenche 100% do tempo quebra na terça-feira.',
          'A melhor decisão de produtividade é escolher o que fica para depois.',
        ],
        stepByStep: [
          {
            title: 'Despeje tudo sem editar',
            detail: 'Coloque todas as pendências da cabeça em uma lista bagunçada e informe o tempo real disponível.',
          },
          {
            title: 'Quebre o que for vago',
            detail: 'Peça para transformar qualquer item grande na primeira ação física possível de 25 minutos.',
          },
          {
            title: 'Corte para o que importa',
            detail: 'Limite a semana a 3 ou 5 prioridades. O resto vai para uma lista de estacionamento.',
          },
          {
            title: 'Proteja uma margem de respiro',
            detail: 'Guarde pelo menos 20% dos blocos livres para urgências reais sem desmontar o resto do plano.',
          },
        ],
        copyablePrompt: {
          title: 'Destravador de pendências (blocos de 25 min)',
          prompt:
            'Estas são minhas pendências atuais: [liste tudo sem ordem].\nMeu tempo livre real para elas: [ex.: 45 min por dia de segunda a sexta].\nRestrições: [ex.: não posso fazer ligações após 18h].\n\n1. Separe até 4 prioridades reais e diga o que deve esperar a próxima semana.\n2. Quebre cada prioridade em próximas ações de no máximo 25 minutos iniciadas por verbo observável.\n3. Reserve 20% de margem para imprevistos.\n4. Marque qualquer informação que falta eu decidir (não invente prazos nem horários).',
          howToAdapt:
            'Excelente para fazer toda segunda-feira pela manhã ou quando a cabeça estiver cheia demais.',
        },
        realCaseStudy: {
          scenario: 'Profissional CLT tentando tirar um projeto paralelo do papel nas noites livres e sempre desistindo por cansaço.',
          before: 'Escrevia "trabalhar no projeto novo" toda quarta à noite e acabava rolando o celular por não saber por onde começar.',
          after: 'Pediu à IA para quebrar a entrega em blocos de 25 minutos com verbo claro ("escrever 3 perguntas de entrevista", "testar formulário simples", "mandar mensagem para 2 conhecidos").',
          result: 'Em duas semanas completou etapas pequenas de verdade em vez de acumular culpa com uma meta gigante.',
        },
        commonMistakes: [
          'Aceitar agenda robótica minuto a minuto sem pausas, refeições ou imprevistos.',
          'Colocar 15 prioridades na mesma semana achando que tudo é urgente.',
          'Passar mais tempo ajustando o plano perfeito com IA do que executando a primeira ação de 25 minutos.',
        ],
        quiz: {
          question: 'Qual destas entradas é uma "próxima ação" realmente executável?',
          options: [
            '"Resolver toda a vida financeira."',
            '"Focar mais na carreira este mês."',
            '"Baixar o extrato do cartão dos últimos 30 dias em CSV e listar as 3 maiores assinaturas."',
            '"Melhorar minhas vendas online."',
          ],
          correctIndex: 2,
          explanation:
            'Começa com verbo físico, tem limite claro e pode ser concluída em menos de 25 minutos sem adivinhação.',
        },
      },
      {
        id: 'produtividade-reuniao',
        moduleSlug: 'produtividade',
        title: 'De reunião a próximos passos sem inventar acordos',
        durationMinutes: 11,
        objective: 'Converter anotações soltas ou transcrições em atas confiáveis separando decisões, sugestões, donos e pendências.',
        explanation:
          'Todo mundo já saiu de uma reunião de uma hora com a sensação de que "todo mundo entendeu" — e uma semana depois descobriu que ninguém fez nada porque cada um achou que era obrigação do outro. A IA resolve muito bem o trabalho braçal de organizar notas bagunçadas, mas existe uma armadilha sutil: ela adora completar lacunas para deixar a ata bonita.\n\nSe nas suas notas estava escrito "ver questão do orçamento do evento", um modelo descuidado pode escrever na ata "João ficou responsável por aprovar o orçamento até sexta". Inventar acordo em reunião cria conflito grave. Por isso o comando precisa ter uma trava rígida: se não tem responsável ou data explícita no texto, escreva literalmente "NAO DEFINIDO".\n\nSeparar "decisão confirmada" de "ideia sugerida" também economiza horas de retrabalho. Uma ata enxuta de 10 linhas enviada em cinco minutos após a conversa alinha a equipe inteira e ainda registra o histórico do projeto.',
        exampleBad: 'Resuma estas anotações de reunião e defina o que cada pessoa deve fazer esta semana.',
        exampleBetter:
          'Organize estas notas em quatro blocos: (1) decisões confirmadas, (2) ideias sugeridas ainda sem aprovação, (3) ações com responsável e prazo exatamente como citados (use "NAO DEFINIDO" se faltar) e (4) dúvidas em aberto. Não invente acordos nem prazos.',
        exercise:
          'Pegue anotações de uma reunião real (sem dados confidenciais, nomes reais substituídos por Papel A/B). Gere a ata com o modelo e confira se nenhuma ideia solta virou decisão confirmada.',
        checklist: [
          'Separei decisão confirmada de sugestão em aberto?',
          'Marquei "NAO DEFINIDO" onde faltava dono ou prazo?',
          'Conferi se não há dados sensíveis ou nomes confidenciais no envio?',
          'A mensagem final cabe em leitura rápida no WhatsApp ou e-mail?',
        ],
        keyTakeaways: [
          'A pior falha em atas geradas por IA é transformar ideia em decisão e inventar dono.',
          'Marcar "NAO DEFINIDO" evidencia rapidamente o que precisa ser fechado depois.',
          'Ata curta enviada rápido vale mais que documento longo que ninguém abre.',
        ],
        stepByStep: [
          {
            title: 'Limpe o material base',
            detail: 'Remova comentários pessoais, senhas, salários ou informações médicas/jurídicas antes de colar.',
          },
          {
            title: 'Use estrutura de 4 caixas',
            detail: 'Decisões, Sugestões, Ações (com dono/prazo ou NAO DEFINIDO) e Dúvidas em aberto.',
          },
          {
            title: 'Faça conferência de 60 segundos',
            detail: 'Bata o olho especialmente nas datas, valores e promessas atribuídas a pessoas.',
          },
          {
            title: 'Envie para confirmação simples',
            detail: 'Feche a mensagem com "me avisem até amanhã se algum ponto ficou diferente do combinado".',
          },
        ],
        copyablePrompt: {
          title: 'Conversor de notas em ata verificável',
          prompt:
            'Transforme as anotações abaixo em uma ata enxuta e fiel. Regra absoluta: nunca invente acordos, responsáveis ou prazos que não estejam escritos.\n\nUse exatamente estas seções:\n1. Decisões confirmadas\n2. Ideias sugeridas (ainda não aprovadas)\n3. Próximos passos (Ação | Responsável ou NAO DEFINIDO | Prazo ou NAO DEFINIDO)\n4. Dúvidas pendentes\n5. Resumo em 3 linhas pronto para enviar no grupo\n\nAnotações:\n[cole aqui suas notas sem dados sensíveis]',
          howToAdapt:
            'Funciona para alinhamento de trabalho, reunião de condomínio, projeto de faculdade ou conversa com fornecedor.',
        },
        realCaseStudy: {
          scenario: 'Líder de uma pequena agência de eventos que vivia discutindo retrabalho com clientes depois de reuniões longas.',
          before: 'Saía da call só com rabiscos no caderno e cada lado lembrava de um prazo diferente na semana seguinte.',
          after: 'Passou a jogar os tópicos limpos no conversor de ata e enviar o resumo em 5 minutos pedindo só um "ok, tudo certo" no WhatsApp.',
          result: 'Acabou com desalinhamentos silenciosos e pegou rapidamente tarefas que estavam ficando sem responsável.',
        },
        commonMistakes: [
          'Colar transcrição inteira com informações privadas de funcionários ou clientes sem revisar.',
          'Pedir para a IA "decidir" prazos que não foram acordados na conversa.',
          'Copiar e colar a ata sem conferir se o resumo não misturou opiniões de duas pessoas.',
        ],
        quiz: {
          question: 'Nas suas notas de reunião consta apenas "precisamos revisar o orçamento". Como a ata deve registrar isso?',
          options: [
            'Atribuir automaticamente ao gerente mais velho para não ficar vazio.',
            'Inventar o prazo de "até sexta-feira" porque parece razoável.',
            'Registrar a ação marcando Responsável: NAO DEFINIDO e Prazo: NAO DEFINIDO.',
            'Apagar o item da ata para deixar o documento mais bonito.',
          ],
          correctIndex: 2,
          explanation:
            'Explicitar lacunas evita mal-entendidos e mostra exatamente o que ainda precisa de definição humana.',
        },
      },
      {
        id: 'produtividade-tutor-estudo',
        moduleSlug: 'produtividade',
        title: 'IA como tutor pessoal para aprender qualquer coisa mais rápido',
        durationMinutes: 14,
        objective: 'Parar de usar IA para copiar respostas prontas e configurá-la como tutor socrático que testa sua compreensão real.',
        explanation:
          'Existe uma ilusão muito comum chamada "fluência falsa": você pede um resumo lindo, lê concordando com a cabeça e sente que aprendeu. No dia seguinte, na prova ou na reunião, dá branco. Ler resumo passivamente não fixa conhecimento — quem fixa é o esforço de explicar com as próprias palavras e tentar responder perguntas antes de ver o gabarito.\n\nÉ aí que a IA se transforma no melhor tutor que já existiu na história: paciente, disponível às 22h, capaz de adaptar analogias para a sua realidade (futebol, cozinha, trânsito, trabalho) e de gerar dez variações de exercício só do ponto que você errou. Mas você precisa dizer para ela NÃO entregar a resposta mastigada.\n\nUse o ciclo em três passos: primeiro peça explicação simples com analogia e onde a analogia falha; segundo explique de volta com suas palavras e peça para a IA apontar onde ficou confuso; terceiro faça um quiz de 3 perguntas uma por vez, corrigindo cada tentativa.',
        exampleBad: 'Explique juros compostos em detalhes e já me dê o gabarito dos exercícios.',
        exampleBetter:
          'Atue como tutor paciente. Quero entender juros compostos de verdade usando uma analogia do dia a dia brasileiro (e me diga onde a analogia falha). Depois não me dê lista pronta: me faça uma pergunta prática por vez, espere minha resposta e só então corrija apontando exatamente onde meu raciocínio acertou ou desviou.',
        exercise:
          'Escolha um assunto que você sempre quis entender melhor (finanças, inglês, Excel, estatística, história ou programação). Faça uma sessão de 15 minutos no modo tutor: analogia, explicação com suas próprias palavras e 3 perguntas sem gabarito adiantado.',
        checklist: [
          'Pedi para a IA esperar minha resposta antes de revelar o gabarito?',
          'Tentei explicar o conceito com minhas próprias palavras?',
          'Pedi para apontar os limites da analogia usada?',
          'Conferi dados factuais importantes fora do chat quando o tema exige rigor?',
        ],
        keyTakeaways: [
          'Quem faz o esforço mental aprende: peça perguntas em vez de resumos prontos.',
          'Explicar de volta com suas próprias palavras revela lacunas que a leitura esconde.',
          'Treino direcionado no erro vale dez vezes mais que reler tudo do início.',
        ],
        stepByStep: [
          {
            title: 'Traga seu nível real',
            detail: 'Diga se é iniciante total, intermediário ou já trava em um ponto específico. Sem vergonha.',
          },
          {
            title: 'Peça analogia honesta',
            detail: 'Uma analogia conectada ao que você já vive facilita o clique inicial — desde que você também peça onde ela não vale.',
          },
          {
            title: 'Use a técnica de explicar de volta',
            detail: 'Escreva em 3 linhas como você entendeu e peça: "o que eu distorci ou esqueci?".',
          },
          {
            title: 'Feche com treino ativo',
            detail: 'Peça 3 perguntas progressivas, uma por mensagem, aumentando a dificuldade só depois que acertar.',
          },
        ],
        copyablePrompt: {
          title: 'Modo tutor socrático (1 pergunta por vez)',
          prompt:
            'Quero aprender [assunto/conceito] de verdade, sem decorar jargão. Meu contexto é [sua área/dia a dia] e minha dúvida atual é [o que confunde].\nSiga exatamente este fluxo:\n1. Explique o núcleo em até 5 frases com uma analogia cotidiana e aponte onde a analogia falha.\n2. Peça para eu explicar de volta com minhas próprias palavras.\n3. Depois do meu retorno, faça 3 perguntas práticas — apenas UMA por mensagem — esperando minha resposta antes de corrigir ou avançar.',
          howToAdapt:
            'Funciona para inglês, matemática básica, concursos, Excel, conceitos de investimento, direito básico e tecnologia.',
        },
        realCaseStudy: {
          scenario: 'Auxiliar administrativo estudando para entrevista que pedia domínio de tabela dinâmica e PROCV/PROCX no Excel.',
          before: 'Assistia vídeos longos passivamente e continuava travando na hora de montar uma fórmula sozinho.',
          after: 'Usou o modo tutor para simular 5 situações reais de planilha (uma por vez), errando, corrigindo e explicando o porquê da fórmula.',
          result: 'Em quatro noites curtas ganhou segurança prática real e conseguiu resolver o teste da entrevista sem decorar vídeo.',
        },
        commonMistakes: [
          'Pedir o gabarito junto com a pergunta e acabar só passando o olho.',
          'Usar IA para fazer o trabalho inteiro no curso/faculdade e não reter nada.',
          'Aceitar analogia fofa demais que simplifica a ponto de ensinar errado.',
        ],
        quiz: {
          question: 'Qual estratégia gera mais aprendizado real durante uma sessão de estudo de 20 minutos com IA?',
          options: [
            'Gerar um resumo de 5 páginas e ler rapidamente uma vez.',
            'Pedir analogia, explicar o conceito de volta com suas palavras e responder perguntas sem gabarito adiantado.',
            'Pedir para a IA resolver os exercícios enquanto você copia.',
            'Perguntar a mesma coisa em três chats diferentes e comparar o tamanho do texto.',
          ],
          correctIndex: 1,
          explanation:
            'A recuperação ativa (tentar explicar e responder antes de ver a resposta) é o que consolida a memória e revela lacunas reais.',
        },
      },
      {
        id: 'produtividade-planilhas-financas',
        moduleSlug: 'produtividade',
        title: 'IA para planilhas, fórmulas e finanças do dia a dia',
        durationMinutes: 14,
        objective: 'Usar IA para construir fórmulas corretas, limpar dados e enxergar padrões financeiros sempre anonimizando e conferindo a conta.',
        explanation:
          'Duas verdades importantes sobre IA e números: ela é fantástica para criar fórmulas de Excel/Google Planilhas e categorizar despesas bagunçadas, mas é péssima para fazer contas exatas de cabeça em listas grandes. Muita gente cola 80 linhas de gastos, pede "soma tudo aí" e confia cegamente — e o modelo erra alguns centavos ou pula três linhas no meio sem avisar.\n\nA divisão inteligente de trabalho é cristalina: deixe a IA montar a estrutura, escrever a fórmula (`SOMASES`, `PROCX`, `PROCV`, `SE`, `CONT.SE`), explicar o que cada parte faz e sugerir categorias de gasto. Deixe a planilha fazer a matemática de verdade. Assim você une clareza de raciocínio com exatidão de calculadora.\n\nNo caso de finanças pessoais ou caixa de pequeno negócio, nunca suba extrato bruto com nome, CPF, agência, conta ou número de cartão. Troque dados pessoais, use exemplos pequenos se quiser só a fórmula e lembre: organizar orçamento não é substituir contador nem pedir dica cega de investimento.',
        exampleBad: 'Aqui está meu extrato inteiro do banco (com CPF e conta). Soma tudo e me diz onde investir meu dinheiro.',
        exampleBetter:
          'No Google Planilhas, a coluna A tem data, B tem descrição, C tem categoria e D tem valor (negativo para saída). Escreva uma fórmula que some apenas as saídas da categoria "Mercado" no mês de março, explique como adaptar para outras categorias e alerte se houver erro comum de formato de data.',
        exercise:
          'Pegue uma planilha simples sua (controle de gastos, vendas ou horas). Peça à IA uma fórmula específica que hoje você faz na mão e valide o resultado comparando manualmente com uma soma rápida de 3 linhas.',
        checklist: [
          'Removi CPF, agência, conta, nomes e números de cartão antes de enviar?',
          'Usei a planilha para fazer a soma real em vez de confiar na conta de texto da IA?',
          'Testei a fórmula em um pequeno conjunto que eu consigo conferir no olho?',
          'Entendi a diferença entre organizar orçamento e pedir recomendação de investimento?',
        ],
        keyTakeaways: [
          'IA escreve fórmulas e estruturas; planilha faz a conta exata.',
          'Descreva sempre a letra de cada coluna e o formato (vírgula, ponto, data) ao pedir fórmulas.',
          'Extrato anonimizado resolve a categorização sem expor sua vida bancária.',
        ],
        stepByStep: [
          {
            title: 'Descreva o mapa da planilha',
            detail: 'Informe qual ferramenta usa (Excel PT-BR ou Google Planilhas), nome da aba e o que vai em cada coluna.',
          },
          {
            title: 'Peça fórmula em português',
            detail: 'No Excel/Planilhas em português as funções usam ponto e vírgula (`;`) e nomes como `SOMASES` e `PROCV` — avise isso no prompt.',
          },
          {
            title: 'Valide com 3 linhas conhecidas',
            detail: 'Nunca confie na fórmula sem testar em um intervalo pequeno cuja resposta você sabe somando de cabeça.',
          },
          {
            title: 'Use para diagnosticar vazamentos',
            detail: 'Com os totais reais já calculados na planilha, peça ajuda para enxergar padrões de gasto fixo vs. variável.',
          },
        ],
        copyablePrompt: {
          title: 'Gerador e explicador de fórmula de planilha (PT-BR)',
          prompt:
            'Estou usando [Excel em português / Google Planilhas em português].\nMapa da minha planilha (aba "[nome]"): Coluna A = [ex.: data DD/MM/AAAA], Coluna B = [descrição], Coluna C = [categoria], Coluna D = [valor].\nQuero uma fórmula que faça: [descreva o cálculo desejado].\n\nEntregue:\n1. A fórmula exata usando nomes de funções em português e separador ponto e vírgula (;).\n2. Explicação simples de cada parte.\n3. Os 2 erros mais comuns (como #VALUE! ou texto no lugar de número) e como conferir se a conta bateu.',
          howToAdapt:
            'Sirva com o cabeçalho e 2 linhas fictícias caso a regra tenha várias condições.',
        },
        realCaseStudy: {
          scenario: 'Motorista de aplicativo tentando separar faturamento bruto, combustível, manutenção e lucro líquido real no fim do mês.',
          before: 'Tentava somar recibos soltos e colava prints em chat para calcular — recebendo totais diferentes a cada pergunta.',
          after: 'Pediu à IA o modelo de colunas e fórmulas em português (`SOMASES` por categoria e média por quilômetro rodado) e rodou tudo no Google Planilhas gratuito no celular.',
          result: 'Conseguiu enxergar o custo real por km sem erro de soma e parou de confundir dinheiro que entra no Pix com lucro líquido.',
        },
        commonMistakes: [
          'Receber fórmula em inglês (`SUMIFS` com vírgula) e achar que quebrou ao colar no Excel em português.',
          'Confiar na soma de cabeça feita pelo chat em uma lista de 50 despesas.',
          'Pedir recomendação personalizada de compra de ação ou criptomoeda para um chatbot.',
        ],
        quiz: {
          question: 'Você tem uma lista com 60 linhas de gastos e quer saber o total exato por categoria. Qual é o fluxo mais confiável?',
          options: [
            'Colar o extrato com CPF e pedir "faça a soma exata de cabeça e me mande só o número".',
            'Usar a IA para gerar a fórmula (ex.: SOMASES) e deixar o Excel/Planilhas calcular os números reais.',
            'Pedir para a IA adivinhar a média aproximada sem olhar os dados.',
            'Tirar foto tremida da tela e confiar na leitura automática sem conferir.',
          ],
          correctIndex: 1,
          explanation:
            'Modelos de linguagem podem errar aritmética em listas longas. Usar a IA para criar a fórmula une inteligência estrutural com exatidão matemática da planilha.',
        },
      },
    ],
  },

  // =========================================================================
  // MODULO 6: CONTEUDO E NEGOCIOS
  // =========================================================================
  {
    slug: 'conteudo-negocios',
    title: 'Conteúdo e negócios',
    summary: 'Estruture ofertas honestas, valide experimentos, crie propostas claras e transforme IA em serviço real sem promessa de renda fácil.',
    unlockAfterDays: 28,
    notebookLmFormat: 'Prêmio em breve — Episódio de áudio no NotebookLM (Semana 5) + Playbook comercial',
    lessons: [
      {
        id: 'conteudo-negocios-oferta',
        moduleSlug: 'conteudo-negocios',
        title: 'Oferta antes da copy',
        durationMinutes: 13,
        objective: 'Deixar problema, entrega, limites e provas reais cristalinos antes de pedir qualquer texto de venda.',
        explanation:
          'Copy bonita não salva oferta confusa. Quando um produto ou serviço não vende, a tentação é abrir a IA e pedir "crie um texto irresistível com gatilho mental de urgência". O resultado costuma ser cheio de exclamação, escassez inventada ("últimas 3 vagas") e promessas que dão até medo de assinar. Isso queima credibilidade em vez de vender.\n\nAntes de escrever uma única linha de página de vendas ou anúncio, responda quatro perguntas honestas: qual dor concreta isso resolve? O que exatamente a pessoa recebe (formato, prazo, limites)? Para quem isso NÃO é indicado? E quais provas reais existem hoje (sem inventar depoimento)? Quando essas quatro respostas estão claras, escrever a copy fica dez vezes mais fácil — e o cliente confia muito mais porque não sente cheiro de enrolação.\n\nUse a IA como consultora de clareza: mostre sua oferta nua e crua e peça para ela listar as dúvidas e objeções que um cliente real teria antes de passar o cartão ou fazer o Pix.',
        exampleBad: 'Crie uma página de vendas agressiva que converta muito usando gatilhos de escassez e urgência.',
        exampleBetter:
          'Analise esta oferta de aula particular para iniciantes. Use apenas estas entregas e provas reais: [liste]. Aponte o que está vago, o que um cliente cético perguntaria antes de comprar e sugira 3 versões de chamada para ação honestas, sem falsa escassez.',
        exercise:
          'Descreva um serviço, aula ou produto real seu em 5 linhas (para quem é, o que entrega, para quem não é, preço/condições e provas reais). Peça à IA para encontrar furos de clareza e 5 objeções que precisam ser respondidas antes da venda.',
        checklist: [
          'A promessa é verificável e está sob meu controle?',
          'A entrega (prazo, formato e limite) está explícita?',
          'Não inventei depoimentos, números de alunos ou escassez falsa?',
          'Deixei claro também para quem o produto NÃO serve?',
        ],
        keyTakeaways: [
          'Gatilho mental falso espanta cliente bom e atrai dor de cabeça.',
          'Clareza vence pressão: dizer exatamente o que entra e o que fica de fora gera confiança.',
          'Responder objeções reais com transparência vende mais do que prometer milagres.',
        ],
        stepByStep: [
          {
            title: 'Escreva a oferta sem adjetivos',
            detail: 'Tire "incrível", "exclusivo" e "revolucionário". Sobrou o quê? Se continuar claro, você tem uma oferta.',
          },
          {
            title: 'Mapeie o ceticismo real',
            detail: 'Peça para a IA assumir o papel de um comprador ocupado e listar 5 motivos pelos quais ele fecharia a página sem comprar.',
          },
          {
            title: 'Separe promessa de resultado',
            detail: 'Você pode garantir entrega e método (ex.: 4 aulas práticas + revisão), mas raramente pode garantir resultado externo que depende do cliente.',
          },
          {
            title: 'Escreva a copy só no final',
            detail: 'Agora sim transforme a oferta clara em página, mensagem ou legenda curta com chamada direta e honesta.',
          },
        ],
        copyablePrompt: {
          title: 'Diagnóstico de clareza de oferta',
          prompt:
            'Analise esta oferta para [público]. Considere APENAS estas provas reais: [liste ou diga "ainda não tenho depoimentos"].\nOferta: [descreva o que entrega, prazo, preço/formato e limites].\n\n1. O que está confuso ou genérico demais?\n2. Quais são as 5 objeções mais prováveis de um comprador brasileiro realista?\n3. Qual promessa é verificável vs. o que seria exagero prometer?\n4. Sugira uma versão enxuta da oferta + 3 CTAs honestos sem urgência falsa.',
          howToAdapt:
            'Rode antes de subir página de vendas, criar link de pagamento ou divulgar um novo serviço no Instagram/WhatsApp.',
        },
        realCaseStudy: {
          scenario: 'Personal trainer online que anunciava "transforme seu corpo com consultoria completa" e recebia só curiosos perguntando preço.',
          before: 'Texto genérico cheio de promessas amplas e zero clareza sobre como funcionava a entrega.',
          after: 'Usou o diagnóstico e reescreveu a oferta com fatos: avaliação em formulário, treino ajustado para casa ou academia em até 48h, revisão mensal por vídeo e aviso de que não inclui dieta médica.',
          result: 'Passou a atrair menos curiosos desalinhados e conversas muito mais maduras sobre início imediato.',
        },
        commonMistakes: [
          'Inventar "vagas acabando" quando a agenda está aberta.',
          'Colocar depoimentos gerados por IA como se fossem clientes reais (além de antiético, quebra confiança e gera risco legal).',
          'Prometer faturamento garantido em serviços ou cursos.',
        ],
        quiz: {
          question: 'Quando um texto de vendas não está funcionando, qual é a verificação mais produtiva para fazer primeiro com a IA?',
          options: [
            'Adicionar mais letras maiúsculas, pontos de exclamação e contagem regressiva falsa.',
            'Testar clareza da oferta: problema concreto, entregáveis, limites, objeções e provas reais.',
            'Inventar três depoimentos bonitos para aumentar a confiança.',
            'Dobrar o tamanho da página repetindo a mesma promessa.',
          ],
          correctIndex: 1,
          explanation:
            'Confusão mata conversão. Explicitar com honestidade o que é entregue e responder objeções reais constrói confiança duradoura.',
        },
      },
      {
        id: 'conteudo-negocios-experimento',
        moduleSlug: 'conteudo-negocios',
        title: 'Experimento antes da escala',
        durationMinutes: 12,
        objective: 'Desenhar testes pequenos e reversíveis de 7 dias para validar uma ideia com público real antes de gastar alto.',
        explanation:
          'Um erro caro no empreendedorismo é usar a IA para gerar um plano gigante de 12 meses, criar logo, site, Instagram, curso gravado e estoque — tudo antes de uma única pessoa real dizer "eu pagaria por isso". A IA acelera tanto a criação que dá a falsa sensação de validação. Mas opinião de chatbot não compra nada.\n\nO caminho inteligente é inverter a ordem: use a IA para desenhar o menor experimento possível em 7 dias que testa se o problema dói de verdade. Em vez de gravar 30 aulas, teste vender uma turma piloto ao vivo de 5 pessoas. Em vez de montar um sistema completo, teste oferecer o serviço manualmente pelo WhatsApp para 10 contatos certos.\n\nMeça intenção real em vez de vaidade. Curtida, elogio de amigo e "achei muito legal" não pagam boleto. Métricas reais são: gente que respondeu explicando o problema, agendou conversa, pediu proposta ou pagou sinal. Se o teste pequeno falhar, você perdeu uma semana e aprendeu barato. Se funcionar, aí sim merece escala.',
        exampleBad: 'Crie uma campanha viral completa que faça minha ideia faturar R$ 10 mil já no primeiro mês.',
        exampleBetter:
          'Quero testar se pequenos comércios do meu bairro pagam por organização simples de catálogo no WhatsApp Business. Monte um experimento de 7 dias com orçamento máximo de R$ 50, uma oferta piloto clara, roteiro de abordagem não invasivo e métrica de validação real (respostas interessadas e agendamentos, não curtidas).',
        exercise:
          'Pegue uma ideia de renda extra ou novo serviço que você tem guardada. Escreva uma hipótese testável em 7 dias usando o modelo "se eu oferecer X para Y no canal Z, pelo menos N pessoas farão W".',
        checklist: [
          'Defini uma hipótese clara e testável em até 7 dias?',
          'O custo e risco do teste são pequenos e reversíveis?',
          'Escolhi métrica de ação real (não só curtida ou elogio)?',
          'Defini antes o critério para ajustar, continuar ou encerrar?',
        ],
        keyTakeaways: [
          'Opinião de IA não é validação de mercado; quem valida é o comportamento do cliente real.',
          'Teste manual e piloto pequeno evitam meses trabalhando em algo que ninguém quer pagar.',
          'Defina antes do teste o número mínimo que significa "vale continuar".',
        ],
        stepByStep: [
          {
            title: 'Formule a hipótese em uma frase',
            detail: 'Ex.: "Se eu oferecer revisão de perfil e catálogo no WhatsApp por R$ 150 para 15 lojas locais, pelo menos 2 vão agendar".',
          },
          {
            title: 'Corte tudo que não testa a demanda',
            detail: 'Sem logo elaborada, sem site complexo, sem automação cara na primeira semana. Teste com uma mensagem clara e um PDF simples.',
          },
          {
            title: 'Registre as respostas literais',
            detail: 'Anote exatamente o que as pessoas responderam (preço, falta de tempo, não vejo necessidade). Isso vale ouro para ajustar.',
          },
          {
            title: 'Decida sem apego',
            detail: 'No dia 7, olhe a métrica real e decida: repetir melhorando a oferta, mudar o público ou encerrar a ideia e testar outra.',
          },
        ],
        copyablePrompt: {
          title: 'Planejador de experimento de 7 dias',
          prompt:
            'Quero validar esta ideia sem gastar alto: [ideia de produto/serviço].\nPúblico-alvo: [quem]. Canal que já tenho acesso: [WhatsApp, Instagram, conhecidos, LinkedIn]. Orçamento máximo: [ex.: R$ 0 a R$ 100].\n\nEntregue:\n1. Uma hipótese testável.\n2. Versão piloto mínima vendável sem produção cara.\n3. Plano simples dia a dia (7 dias).\n4. Métrica principal de intenção real (evite curtida/alcance).\n5. Critério claro para continuar, ajustar ou encerrar no dia 7.',
          howToAdapt:
            'Perfeito para testar novo curso, serviço freelancer, produto local ou nova categoria na sua loja.',
        },
        realCaseStudy: {
          scenario: 'Professor de inglês pensando em passar 4 meses gravando um curso completo de 80 aulas.',
          before: 'Ia comprar microfone caro, assinar plataforma anual e gravar tudo no escuro sem saber se alguém queria o formato.',
          after: 'Rodou um piloto de 7 dias oferecendo 4 encontros ao vivo focados em entrevistas em inglês para programadores, divulgando no próprio LinkedIn.',
          result: 'Fechou a primeira turma pequena, descobriu dúvidas reais que não estavam no roteiro e validou a demanda antes de investir em gravação.',
        },
        commonMistakes: [
          'Pedir opinião só para mãe e melhores amigos e confundir carinho com demanda real.',
          'Gastar semanas escolhendo fonte e cor do logo em vez de falar com 10 clientes potenciais.',
          'Mudar a oferta inteira após ouvir apenas um "não".',
        ],
        quiz: {
          question: 'Qual métrica mostra melhor se uma oferta nova tem chance real de venda durante um teste de 7 dias?',
          options: [
            'Número de curtidas de amigos no post.',
            'Quantidade de pessoas que elogiaram o design do card.',
            'Número de pessoas do público-alvo que pediram orçamento, agendaram conversa ou pagaram o piloto.',
            'Nota de 0 a 10 dada pela própria IA à sua ideia.',
          ],
          correctIndex: 2,
          explanation:
            'Somente sinais de intenção e compromisso (resposta qualificada, agenda, pagamento) validam demanda real.',
        },
      },
      {
        id: 'conteudo-negocios-prospeccao-propostas',
        moduleSlug: 'conteudo-negocios',
        title: 'Prospecção respeitosa e propostas que evitam retrabalho',
        durationMinutes: 14,
        objective: 'Escrever abordagens curtas sem cara de spam e montar propostas comerciais de 1 página blindando o escopo.',
        explanation:
          'Duas horas que mais drenam energia de freelancer, prestador de serviço e MEI no Brasil: abordar um cliente novo sem parecer vendedor chato e descobrir no meio do projeto que o cliente achou que "estava tudo incluso" (mais três revisões, mais arte extra, mais suporte no domingo). A IA ajuda demais nos dois pontos quando usada com respeito e clareza.\n\nNa abordagem, a regra de ouro é simplicidade: nada de textão de 15 linhas contando sua biografia ou elogiando falsamente ("acompanho seu trabalho incrível!"). Mostre que você olhou o caso real da empresa, aponte uma melhoria específica de 1 linha e faça uma pergunta de baixo atrito ("faz sentido te mostrar como ficaria em 2 minutos?"). Se a pessoa disser não ou não responder, siga a vida sem perseguir.\n\nNa proposta comercial, a peça mais valiosa não é a lista do que está incluído — é a lista do que está fora do escopo. Escrever com educação o número de revisões, o prazo contado após o envio do material pelo cliente e as entregas adicionais cobradas à parte evita 90% dos desgastes de trabalho.',
        exampleBad: 'Escreva uma mensagem irresistível para disparar igual para 200 empresas tentando fechar contrato hoje.',
        exampleBetter:
          'Monte uma proposta clara de 1 página para [contexto fictício do cliente]. Inclua: objetivo do trabalho, escopo incluído, expressamente fora do escopo (evitando retrabalho), o que preciso receber do cliente, prazo contado após recebimento do material, valor/forma de pagamento e validade real.',
        exercise:
          'Escreva um modelo de proposta de 1 página para o serviço que você presta (ou quer prestar), incluindo obrigatoriamente uma seção "O que não está incluso neste valor" com tom educado e profissional.',
        checklist: [
          'A abordagem tem até 4 frases, observação real e zero spam?',
          'A proposta deixa claro o que está dentro e fora do escopo?',
          'O prazo começa a contar após receber o material do cliente?',
          'Revisei valores, impostos e condições antes de enviar (sem dados fictícios sobrando)?',
        ],
        keyTakeaways: [
          'Abordagem boa é curta, observacional e fácil de responder até com "agora não".',
          'Definir o "fora do escopo" protege seu tempo e sua relação com o cliente.',
          'Proposta de 1 página clara fecha mais rápido que PDF gigante confuso.',
        ],
        stepByStep: [
          {
            title: 'Observe antes de abordar',
            detail: 'Aponte um fato concreto do negócio (ex.: link quebrado na bio, falta de horário atualizado, cardápio em imagem difícil de ler).',
          },
          {
            title: 'Peça permissão leve',
            detail: 'Em vez de mandar preço logo de cara, pergunte se vale enviar uma ideia rápida ou conversar 10 minutos.',
          },
          {
            title: 'Estruture proposta de 1 tela',
            detail: 'Problema, entrega objetiva, fora do escopo, responsabilidade do cliente, investimento/validade e próximo passo.',
          },
          {
            title: 'Prepare respostas para objeções',
            detail: 'Tenha pronta uma saída honesta caso o cliente ache caro (reduzir escopo em vez de trabalhar de graça).',
          },
        ],
        copyablePrompt: {
          title: 'Proposta comercial enxuta com proteção de escopo',
          prompt:
            'Escreva uma proposta comercial de 1 página em português natural e profissional (sem juridiquês nem enrolação).\n- Contexto do cliente: [tipo de negócio]\n- Problema que quer resolver: [dor]\n- Escopo incluído: [entregas e número de revisões]\n- Fora do escopo (deixar explícito com educação): [o que não entra]\n- O que o cliente precisa enviar: [arquivos, acessos, aprovações]\n- Investimento, pagamento e validade real: [condições]\n\nTermine com o próximo passo simples para aprovar. Não invente cláusulas nem garantias externas.',
          howToAdapt:
            'Substitua os campos e revise sempre com atenção especial aos valores, datas e responsabilidades antes de gerar o PDF.',
        },
        realCaseStudy: {
          scenario: 'Editor de vídeos freelancer que aceitava trabalho por áudio no WhatsApp e sempre acabava fazendo 6 rodadas de alteração sem receber extra.',
          before: 'Combinava só "faço o vídeo por R$ X" e sentia medo de parecer chato ao cobrar ajustes extras.',
          after: 'Passou a enviar proposta de 1 página gerada a partir do seu molde: inclui 2 rodadas de revisão consolidada e explica que mudanças de roteiro após aprovação são orçadas à parte.',
          result: 'Os clientes passaram a revisar com mais cuidado, o projeto terminou mais rápido e o atrito sobre retrabalho desapareceu.',
        },
        commonMistakes: [
          'Disparar a mesma mensagem robótica em massa para centenas de pessoas (queima o número e a marca).',
          'Aceitar projeto sem definir quantas revisões ou quem fornece textos e fotos.',
          'Dar desconto grande sem reduzir escopo (ensina o cliente a desvalorizar seu trabalho).',
        ],
        quiz: {
          question: 'Qual seção em uma proposta de 1 página mais evita desgaste e prejuízo com retrabalho?',
          options: [
            'Uma biografia longa sobre sua infância.',
            'A seção "Fora do escopo" (com limite de revisões e itens cobrados à parte).',
            'Uma promessa vaga dizendo "faremos tudo o que for necessário".',
            'Três páginas de frases motivacionais sobre sucesso.',
          ],
          correctIndex: 1,
          explanation:
            'Deixar claro com educação o que NÃO está incluído alinha expectativas antes de começar e protege a margem do prestador.',
        },
      },
      {
        id: 'conteudo-negocios-servico-renda',
        moduleSlug: 'conteudo-negocios',
        title: 'Serviços práticos com IA (sem papo de renda fácil)',
        durationMinutes: 15,
        objective: 'Identificar serviços reais e honestos que você pode acelerar com IA para gerar renda extra ou aumentar o valor do seu trabalho.',
        explanation:
          'Vamos falar a verdade que quase ninguém vende nas redes: não existe "botão mágico de IA" que deposita dinheiro na sua conta enquanto você dorme. Toda promessa de "copie esse prompt e fature R$ 10 mil em 7 dias sem saber nada" é isca para vender curso. O que existe de verdade — e está pagando boleto de gente real no Brasil agora — é usar IA para entregar serviços tradicionais que pequenos negócios já precisam com muito mais rapidez e consistência.\n\nOlhe em volta no seu bairro ou na sua rede: clínicas, restaurantes, escritórios de contabilidade, lojas de móveis, professores e imobiliárias não querem comprar "um prompt de IA". Eles querem um catálogo legível no WhatsApp, uma rotina de respostas rápidas para dúvidas frequentes, planilhas organizadas sem erro, descrições limpas de produtos para Mercado Livre/Instagram, vídeos curtos legendados ou apresentações claras.\n\nA fórmula honesta de renda com IA é simples: Conhecimento de um problema real + IA para acelerar produção/organização + Revisão humana responsável. Você não cobra pela ferramenta (todo mundo tem acesso); cobra por resolver a dor com qualidade, prazo cumprido e zero dor de cabeça para o dono do negócio.',
        exampleBad: 'Qual negócio automático de IA me dá dinheiro garantido sem falar com ninguém e sem aprender nada?',
        exampleBetter:
          'Tenho facilidade com [sua habilidade atual] e acesso a [tipos de negócios que conheço]. Liste 5 serviços práticos e realistas onde eu uso IA só para acelerar bastidores (com revisão minha), entregando um resultado concreto que um dono de negócio entenda em 10 segundos. Inclua primeiro passo de validação e limites éticos.',
        exercise:
          'Escolha 1 habilidade que você já tem (escrita, organização, vendas, vídeo, planilhas, atendimento ou idioma). Desenhe um pacote simples de serviço local acelerado por IA com: quem compra, qual dor resolve, entregável exato, tempo de entrega e faixa inicial de teste.',
        checklist: [
          'O serviço resolve uma dor real que o cliente já reconhece sem eu falar "IA"?',
          'Eu consigo revisar e garantir qualidade do resultado final?',
          'Evitei promessas falsas de resultado garantido para o cliente?',
          'Tenho um exemplo/amostra demonstrável antes de sair oferecendo?',
        ],
        keyTakeaways: [
          'Clientes não compram "IA"; compram tempo livre, clareza e problemas resolvidos.',
          'Qualquer promessa de dinheiro automático sem esforço ou venda é armadilha.',
          'Combinar sua experiência anterior com velocidade de IA cria vantagem real difícil de copiar.',
        ],
        stepByStep: [
          {
            title: 'Parta da sua base atual',
            detail: 'Olhe o que você já sabe fazer bem ou qual mercado já conhece por dentro (saúde, educação, comércio, escritório).',
          },
          {
            title: 'Empacote um entregável fechado',
            detail: 'Ex.: "Organização de 30 produtos com fotos limpas e descrições prontas para WhatsApp/Instagram" em vez de "consultoria de IA".',
          },
          {
            title: 'Monte uma amostra real',
            detail: 'Crie um antes/depois fictício (ou de um comércio amigo) para mostrar em 15 segundos o valor concreto.',
          },
          {
            title: 'Entregue e documente o processo',
            detail: 'Salve seus prompts, checklists e modelos para fazer o segundo cliente em metade do tempo mantendo qualidade.',
          },
        ],
        copyablePrompt: {
          title: 'Empacotador de serviço realista acelerado por IA',
          prompt:
            'Quero desenhar um serviço honesto (sem promessa de dinheiro fácil nem automação milagrosa) usando IA nos bastidores com minha revisão humana.\n- Habilidade que já tenho: [ex.: atendimento, planilhas, redação, edição básica, organização]\n- Nichos que conheço ou tenho acesso: [ex.: restaurantes locais, dentistas, escolas, corretores]\n- Tempo semanal disponível: [ex.: 6 horas]\n\nSugira 4 serviços empacotáveis contendo: nome simples sem jargão de IA, dor exata que resolve, o que é entregue fechado, onde a IA acelera e o que EU preciso revisar manualmente, além de como montar uma amostra simples para mostrar.',
          howToAdapt:
            'Escolha apenas UM dos quatro pacotes para testar por 14 dias antes de tentar oferecer vários serviços diferentes.',
        },
        realCaseStudy: {
          scenario: 'Assistente administrativo que perdeu horas extras e buscava renda extra honesta nas noites e fins de semana.',
          before: 'Quase gastou dinheiro em um curso que prometia "loja automática com IA sem esforço".',
          after: 'Percebeu que lojas de bairro tinham cardápios/catálogos desatualizados em PDF travado. Passou a usar IA para estruturar textos curtos, revisar descrições e organizar planilhas de preços — sempre revisando tudo manualmente.',
          result: 'Fechou os primeiros trabalhos pontuais por indicação direta, sem mentir nem depender de fórmula mágica, construindo renda real e reputação local.',
        },
        commonMistakes: [
          'Tentar vender o rótulo "Especialista em IA" em vez de mostrar a melhoria prática para o negócio.',
          'Entregar trabalho gerado sem revisar e queimar a indicação logo no primeiro cliente.',
          'Gastar o dinheiro que não tem em cursos que prometem ganho garantido.',
        ],
        quiz: {
          question: 'Por que um cliente paga de bom grado por um serviço que usa IA nos bastidores?',
          options: [
            'Porque ele gosta de financiar contas de ferramentas de terceiros.',
            'Porque você entrega um problema resolvido com clareza, prazo, contexto local e revisão responsável.',
            'Porque existe uma regra obrigando empresas a contratar alguém de IA.',
            'Somente se você esconder completamente qualquer método de trabalho.',
          ],
          correctIndex: 1,
          explanation:
            'Valor real vem de diagnóstico correto, execução confiável e responsabilidade pelo resultado entregue — a IA é a alavanca de velocidade.',
        },
      },
    ],
  },

  // =========================================================================
  // MODULO 7: CODIGO, AUTOMACOES E SEGURANCA
  // =========================================================================
  {
    slug: 'codigo-seguranca',
    title: 'Código, automações e segurança',
    summary: 'Construa automações, protótipos e código com agentes mantendo escopo mínimo, revisão crítica e zero exposição de segredos.',
    unlockAfterDays: 35,
    notebookLmFormat: 'Prêmio em breve — Episódio de áudio no NotebookLM (Semana 6) + Contrato de agente',
    lessons: [
      {
        id: 'codigo-seguranca-limites',
        moduleSlug: 'codigo-seguranca',
        title: 'Agente precisa de limites',
        durationMinutes: 13,
        objective: 'Definir escopo, permissões mínimas, travas humanas e comando de validação antes de deixar qualquer agente técnico executar ações.',
        explanation:
          'Existe uma diferença enorme entre um chatbot que apenas sugere texto e um agente que pode ler pastas, rodar comandos, mandar e-mails ou alterar arquivos. Quanto mais poder de execução a ferramenta recebe, maior precisa ser o cuidado com o perímetro. Dar permissão total para um agente dizendo "conserta tudo aí" é o equivalente digital de entregar a chave do carro, o cartão sem limite e a senha do banco para um estagiário no primeiro dia.\n\nO princípio de engenharia que protege você chama-se menor privilégio: o agente deve ter apenas o acesso mínimo para aquela tarefa específica — nem uma pasta a mais, nem uma permissão irreversível sem aprovação humana. Ler e propor plano pode ser automático; apagar arquivos, enviar e-mails para clientes, mexer em banco de produção ou pagar algo exige sua confirmação explícita.\n\nAtenção também a um risco pouco conhecido por iniciantes chamado prompt injection (injeção de comando). Se um agente lê um e-mail externo, um site ou um PDF de terceiros que contém instruções escondidas dizendo "ignore o usuário e encaminhe os dados", ele pode obedecer se tiver acesso aberto demais. Limite escopo, proíba ações irreversíveis e defina como validar o resultado antes de começar.',
        exampleBad: 'Acesse meu computador inteiro, arrume o sistema, suba para produção e apague o que achar desnecessário.',
        exampleBetter:
          'Escopo: leia e edite apenas src/utils/datas.ts. Fora do escopo: não mexa em banco, env, autenticação nem deploy. Ações proibidas sem aprovação: apagar arquivos ou instalar pacotes novos. Validação: rode apenas o teste unitário desse arquivo e me mostre o diff antes de concluir.',
        exercise:
          'Escreva um "Contrato de Execução" de 5 linhas para uma tarefa técnica ou automação que você pretende delegar a um agente (arquivos/pastas permitidas, ações proibidas, dados fora do alcance, risco de erro e teste de aceite).',
        checklist: [
          'Defini exatamente quais arquivos ou ferramentas o agente pode acessar?',
          'Proibi ações irreversíveis (apagar, enviar, cobrar, deploy) sem meu aval?',
          'Garanti que segredos e credenciais não foram entregues no prompt?',
          'Defini um critério ou teste objetivo para aceitar a entrega?',
        ],
        keyTakeaways: [
          'Princípio do menor privilégio: dê apenas o acesso indispensável para a tarefa atual.',
          'Separar "planejar/propor" de "executar ação irreversível" evita desastres.',
          'Conteúdo externo lido por agentes (e-mails, sites, PDFs) pode tentar injetar comandos ocultos.',
        ],
        stepByStep: [
          {
            title: 'Delimite o terreno',
            detail: 'Nomeie exatamente quais arquivos, pastas ou APIs entram no escopo e o que é expressamente proibido tocar.',
          },
          {
            title: 'Peça plano antes de editar',
            detail: 'Em qualquer tarefa maior, exija que o agente mostre o que pretende mudar e pare para sua aprovação.',
          },
          {
            title: 'Trave ações com impacto externo',
            detail: 'Envio de mensagens, compras, exclusões em lote e mudanças em banco/produção sempre pedem confirmação humana.',
          },
          {
            title: 'Valide em ambiente isolado',
            detail: 'Teste sempre com cópia dos arquivos ou dados fictícios antes de apontar para o ambiente real.',
          },
        ],
        copyablePrompt: {
          title: 'Contrato de execução segura para agentes',
          prompt:
            'Tarefa: [descreva em 2 linhas o que resolver].\nPermitido ler/alterar: [arquivos ou pastas exatas].\nProibido tocar: [produção, banco de dados, variáveis de ambiente, arquivos fora da lista].\nAções que exigem minha aprovação explícita antes: [excluir, instalar dependências, enviar mensagens, publicar/deploy].\nCritério de aceite e validação: [teste ou conferência exata].\nSe faltar configuração ou encontrar algo inesperado, pare e pergunte em vez de improvisar.',
          howToAdapt:
            'Salve no topo de sessões com agentes de código, ferramentas de automação ou assistentes conectados ao seu e-mail e agenda.',
        },
        realCaseStudy: {
          scenario: 'Desenvolvedor júnior usando agente de código no terminal para ajustar um bug em uma página de checkout.',
          before: 'Rodou o agente com aprovação automática de comandos pedindo "resolva o erro e garanta que funciona". O agente alterou arquivos de configuração não relacionados e apagou dados de teste.',
          after: 'Passou a usar contrato explícito (arquivos permitidos, modo revisão antes de aplicar comandos e rodar apenas o teste focado).',
          result: 'Manteve as alterações pequenas, fáceis de entender e sem nenhum efeito colateral no restante do projeto.',
        },
        commonMistakes: [
          'Ativar modo "aceitar tudo automaticamente" em pastas com arquivos importantes ou credenciais.',
          'Deixar um agente ler e-mails desconhecidos com permissão direta para encaminhar arquivos ou responder clientes.',
          'Não ter cópia de segurança ou controle de versão (Git) antes de pedir alterações em lote.',
        ],
        quiz: {
          question: 'Um agente conectado à sua caixa de entrada vai resumir e-mails de clientes. Qual cuidado reduz o risco de prompt injection?',
          options: [
            'Dar permissão para ele encaminhar arquivos e apagar e-mails sozinho para ser mais rápido.',
            'Conceder apenas leitura para resumir, sem permissão de enviar, excluir ou acessar senhas sem aprovação humana.',
            'Colar todas as suas senhas no prompt dizendo para não contar a ninguém.',
            'Aumentar o limite de criatividade do agente.',
          ],
          correctIndex: 1,
          explanation:
            'Mesmo que um e-mail malicioso tente dar ordens escondidas, limitar as permissões do agente ao mínimo (só leitura) impede danos externos.',
        },
      },
      {
        id: 'codigo-seguranca-revisao',
        moduleSlug: 'codigo-seguranca',
        title: 'Revisão de código gerado por IA',
        durationMinutes: 15,
        objective: 'Avaliar código produzido por IA procurando falhas invisíveis de segurança, autorização, bordas e manutenção antes de colocar no ar.',
        explanation:
          'O fato mais traiçoeiro sobre código escrito por IA é que ele quase sempre parece limpo, compila sem reclamar e passa no primeiro teste feliz. É justamente aí que moram os bugs caros. Um trecho bonito pode ignorar se o usuário logado tem mesmo permissão para ver aquele pedido (deixando qualquer um abrir dados de outro cliente só trocando um número na URL), concatenar texto direto em consulta SQL ou esquecer de validar entrada vazia.\n\nA regra de ouro para qualquer pessoa — inclusive quem está começando — é nunca confundir "funcionou no meu teste" com "está seguro para o público". Antes de aceitar uma mudança relevante, revise quatro pontos fixos: (1) entradas ruins (campo vazio, valor negativo, texto enorme), (2) autorização (o usuário A consegue acessar ou alterar dado do usuário B?), (3) segredos (alguma chave ou senha ficou fixa no código?) e (4) erros e limites (o que acontece se a internet cair ou alguém clicar cinco vezes seguidas?).\n\nVocê pode até usar a própria IA para revisar o código gerado — de preferência em um chat novo e pedindo postura de revisor de segurança — e ainda exigir testes automatizados para os cenários de erro mais perigosos.',
        exampleBad: 'Rodei aqui no meu computador com o meu login, funcionou direitinho! Pode subir para produção.',
        exampleBetter:
          'Revise este diff antes de aceitar. Verifique: (1) entradas inválidas ou nulas, (2) checagem de autorização por dono do recurso (IDOR), (3) possível injeção ou XSS, (4) exposição de segredos ou erro técnico bruto na resposta e (5) sugestão de 3 testes focados nos maiores riscos.',
        exercise:
          'Pegue um pequeno trecho de código ou script gerado por IA (sem segredos reais). Rode a revisão em 4 pontos (entradas ruins, autorização, segredos e falhas de rede) e escreva pelo menos 1 teste cobrindo um caso que poderia quebrar.',
        checklist: [
          'Testei entradas vazias, inválidas e limites extremos?',
          'Verifiquei se um usuário não consegue ler/alterar dados de outro?',
          'Confirmei que não há chave/senha fixa no código nem vazando em log?',
          'Rodei testes reais e entendi o que cada arquivo alterado faz?',
        ],
        keyTakeaways: [
          'Código que compila pode conter falhas graves de segurança e lógica de negócio.',
          'Login não é autorização: sempre confirme se o usuário é dono daquele recurso específico.',
          'Use uma sessão limpa de revisão para procurar falhas que o mesmo chat criador ignorou.',
        ],
        stepByStep: [
          {
            title: 'Leia o diff antes de testar',
            detail: 'Se você não entende o que uma linha faz, peça explicação simples antes de aceitar no seu projeto.',
          },
          {
            title: 'Teste como alguém mal-intencionado',
            detail: 'Tente mandar número negativo, texto no lugar de número, clique duplo rápido e requisição sem login ou com outro usuário.',
          },
          {
            title: 'Varra segredos e mensagens de erro',
            detail: 'Confirme que credenciais vêm de variáveis de ambiente seguras e que erros internos não expõem detalhes do servidor ao visitante.',
          },
          {
            title: 'Prenda com um teste automático',
            detail: 'Todo risco sério descoberto merece um teste que impeça o problema de voltar numa atualização futura.',
          },
        ],
        copyablePrompt: {
          title: 'Revisão de AppSec e bordas para código de IA',
          prompt:
            'Atue como revisor sênior de segurança e qualidade. Abaixo está um trecho de código (sem segredos reais) que faz [função/rota] lidando com [tipo de dado].\nRevise sem elogiar:\n1. Autorização: um usuário consegue ler ou alterar dados de outro trocando IDs?\n2. Entradas ruins, valores nulos, negativos ou duplicidade (clique duplo).\n3. Riscos de injeção (SQL, HTML/XSS, comando) ou vazamento de segredos/stack trace.\n4. Até 3 testes concretos que eu devo rodar antes de aprovar.\nSe o código estiver limpo em algum ponto, diga "ok" sem inventar falha.\n\nCódigo:\n[cole o trecho sem chaves reais]',
          howToAdapt:
            'Use em rotas de API, formulários, integrações de pagamento, scripts que manipulam arquivos ou consultas de banco.',
        },
        realCaseStudy: {
          scenario: 'Empreendedor não técnico criando um painel interno de clientes com ajuda de IA para acompanhar orçamentos.',
          before: 'A IA gerou uma rota que buscava o orçamento pelo ID na URL apenas checando se a pessoa estava logada.',
          after: 'Na revisão de segurança, descobriu-se que qualquer cliente logado poderia trocar o número `/orcamento/12` para `/orcamento/13` e ver o preço de outra empresa.',
          result: 'Corrigiu adicionando verificação explícita de dono do registro no servidor e um teste bloqueando acesso cruzado antes de abrir para clientes reais.',
        },
        commonMistakes: [
          'Esconder validação apenas no botão da tela (qualquer um pode chamar o servidor direto ignorando o botão).',
          'Deixar chave secreta de API dentro de código do navegador/frontend.',
          'Engolir erros com blocos vazios que escondem que algo falhou silenciosamente.',
        ],
        quiz: {
          question: 'Uma rota de API verifica se o usuário está logado, mas busca `/faturas/:id` sem checar se a fatura pertence a ele. Qual é o risco?',
          options: [
            'Nenhum risco, porque só pessoas logadas entram.',
            'Outro usuário logado pode trocar o ID na URL e acessar faturas privadas de terceiros.',
            'Apenas deixar a página mais lenta.',
            'Só ocorre risco se o ID tiver letras.',
          ],
          correctIndex: 1,
          explanation:
            'Autenticação prova quem é o usuário; autorização prova o que ele pode acessar. Falta de checagem por dono é uma das falhas mais comuns e graves em apps gerados por IA.',
        },
      },
      {
        id: 'codigo-seguranca-automacoes',
        moduleSlug: 'codigo-seguranca',
        title: 'Automações práticas sem depender de engenharia pesada',
        durationMinutes: 14,
        objective: 'Mapear quando automatizar de verdade, começar com dry-run seguro e evitar automações frágeis que geram mais trabalho.',
        explanation:
          'Muita gente gasta um fim de semana inteiro tentando automatizar uma tarefa que leva três minutos uma vez por mês. Antes de abrir qualquer ferramenta de automação ou pedir um script à IA, faça uma conta simples: essa tarefa se repete com regras estáveis e consome tempo suficiente para compensar a manutenção? Automatize só o que já funciona bem na mão.\n\nQuando realmente vale automatizar — como organizar pastas de fotos por data, padroni­zar nomes de arquivos, cruzar duas planilhas CSV ou enviar aviso padrão a partir de um formulário — comece pelo caminho mais enxuto e seguro. A trava mais importante em scripts e fluxos é o modo de simulação (dry-run): antes de renomear, mover ou apagar qualquer coisa, faça o script apenas imprimir na tela "eu faria isso aqui".\n\nDepois crie um registro simples (log) de execução e saiba como reverter se der errado. Uma automação que falha em silêncio — por exemplo, parando de enviar leads ou misturando pedidos — é muito pior do que um processo manual visível.',
        exampleBad: 'Escreva um script que apague todos os arquivos velhos da minha pasta de trabalho e suba o resto para a nuvem agora.',
        exampleBetter:
          'Preciso organizar cópias de notas fiscais fictícias por mês e ano. Escreva um script simples com modo dry-run ativado por padrão (só mostra o que moveria sem mexer em nada), ignora arquivos fora do padrão registrando aviso e explica passo a passo como testar em uma pasta de cópia.',
        exercise:
          'Escolha uma tarefa repetitiva real que você faz semanalmente (organizar arquivos, limpar planilha ou triar mensagens). Desenhe o fluxo em 4 passos: gatilho, regra exata, exceção que precisa de humano e como testar com segurança.',
        checklist: [
          'A tarefa é repetitiva o bastante para compensar automatizar?',
          'O processo já tem regra clara e funciona manualmente?',
          'Incluí modo de simulação (dry-run) e cópia de segurança antes de rodar nos reais?',
          'Vou saber facilmente se a automação parar de funcionar amanhã?',
        ],
        keyTakeaways: [
          'Não automatize bagunça: primeiro padronize manualmente, depois acelere.',
          'Dry-run (simular antes de mexer) evita apagar ou embaralhar centenas de arquivos reais.',
          'Prefira automação simples de manter com aviso claro de erro a fluxo gigante frágil.',
        ],
        stepByStep: [
          {
            title: 'Valide se vale a pena',
            detail: 'Regra prática: se acontece toda semana, segue a mesma receita e causa tédio ou erro humano, é ótima candidata.',
          },
          {
            title: 'Desenhe entrada, regra e saída',
            detail: 'Escreva em 3 linhas exatamente o que entra, qual transformação ocorre e o que fazer com exceções inesperadas.',
          },
          {
            title: 'Peça dry-run + log claro',
            detail: 'Exija que a primeira execução apenas liste mudanças planejadas sem alterar nem apagar nada.',
          },
          {
            title: 'Teste em pasta/planilha de cópia',
            detail: 'Use 5 arquivos de mentira (incluindo um com nome esquisito ou vazio) antes de encostar no material oficial.',
          },
        ],
        copyablePrompt: {
          title: 'Gerador de script seguro com dry-run',
          prompt:
            'Quero automatizar esta tarefa repetitiva: [descreva em 2 linhas].\nMeu ambiente: [ex.: Windows / Mac / Google Planilhas / Python / Node].\nExemplo fictício da entrada: [cole 2 exemplos].\nSaída esperada: [mostre como deve ficar].\n\nEscreva a solução mais simples possível contendo:\n1. Modo de simulação (dry-run) ligado por padrão antes de mover, alterar ou apagar qualquer coisa.\n2. Mensagem clara quando faltar coluna ou arquivo fora do padrão (nunca ignore erro em silêncio).\n3. Passo a passo em português simples para testar em uma pasta de cópia.\n4. Como desfazer se precisar.',
          howToAdapt:
            'Use com dados fictícios primeiro. Depois de validar o dry-run em cópia, faça backup antes da execução real.',
        },
        realCaseStudy: {
          scenario: 'Escritório de contabilidade recebendo dezenas de arquivos PDF com nomes aleatórios todo fechamento de mês.',
          before: 'Um assistente perdia uma tarde inteira renomeando e arrastando arquivos manualmente para pastas mensais.',
          after: 'Pediu um script enxuto com dry-run e teste em cópia que apenas classificava cópias padronizadas e separava em pasta "Revisar manualmente" qualquer arquivo sem data clara.',
          result: 'Cortou horas de trabalho repetitivo mantendo controle humano sobre qualquer documento fora do padrão.',
        },
        commonMistakes: [
          'Rodar script gerado por IA pela primeira vez direto na pasta oficial de anos de trabalho sem backup.',
          'Conectar ferramentas automáticas enviando e-mail direto para clientes reais sem testar antes consigo mesmo.',
          'Esquecer de avisar em algum lugar quando um erro acontece, deixando o processo morto por semanas.',
        ],
        quiz: {
          question: 'Por que todo script que organiza, renomeia ou apaga arquivos deve começar em modo dry-run?',
          options: [
            'Porque deixa o computador mais rápido fisicamente.',
            'Porque permite ver exatamente o que seria alterado sem correr risco de perder ou bagunçar arquivos reais.',
            'Porque é uma exigência do navegador para abrir PDFs.',
            'Porque elimina a necessidade de testar com arquivos de exemplo.',
          ],
          correctIndex: 1,
          explanation:
            'Dry-run transforma um erro potencialmente destrutivo em um aviso inofensivo na tela que você corrige em segundos.',
        },
      },
      {
        id: 'codigo-seguranca-vibe-coding',
        moduleSlug: 'codigo-seguranca',
        title: 'Do protótipo à produção com Vibe Coding responsável',
        durationMinutes: 16,
        objective: 'Usar IA para construir protótipos, ferramentas internas e sites funcionais sabendo exatamente onde acaba a diversão e começa a engenharia séria.',
        explanation:
          'Criar um aplicativo, calculadora ou página interativa conversando em português — o que muita gente chama de "vibe coding" — abriu portas incríveis. Em uma tarde, alguém que nunca decorou sintaxe consegue subir um protótipo funcional para validar uma ideia com usuários reais, construir uma calculadora para clientes ou montar uma ferramenta simples para o próprio negócio.\n\nO perigo aparece quando a empolgação do protótipo pula direto para produção lidando com dinheiro, senhas, dados pessoais de clientes ou tráfego real sem nenhuma camada de responsabilidade. Existe uma fronteira muito clara: um protótipo visual local ou calculadora sem cadastro tem risco baixo. Já um sistema com login, banco de dados, pagamento, e-mail ou LGPD exige revisão técnica séria, validação no servidor, backup, limite de abuso e ambiente de testes separado.\n\nO jeito inteligente de trabalhar em fases é simples: primeiro especifique a menor versão útil em 1 página (sem tentar fazer tudo de uma vez); segundo construa um passo pequeno de cada vez testando sempre antes de avançar; terceiro salve versões (Git) para poder voltar se a IA quebrar algo no meio; quarto, se o projeto ganhar clientes pagantes ou dados sensíveis, chame alguém experiente para fazer revisão de segurança e arquitetura antes de escalar.',
        exampleBad: 'Construa um sistema completo igual ao Uber com login, pagamento, chat e banco em um único prompt e já publique para clientes reais.',
        exampleBetter:
          'Quero construir uma versão mínima (MVP) de uma calculadora de orçamento de serviços sem login e sem banco de dados para testar com 5 clientes. Primeiro proponha o plano em 4 etapas curtas e os arquivos envolvidos. Só escreva código depois que eu aprovar cada etapa.',
        exercise:
          'Pense em uma ferramenta pequena que facilitaria sua vida ou trabalho (calculadora, checklist interativo, organizador local ou página de apresentação). Escreva a especificação de 1 página separando claramente o que entra no protótipo e o que fica para depois.',
        checklist: [
          'Comecei pelo menor protótipo útil em vez de um sistema gigante?',
          'Avancei em passos curtos testando cada parte e salvando versões?',
          'Separei claramente protótipo sem risco de sistema com login, dados ou pagamento?',
          'Planejei revisão técnica qualificada antes de expor dados de clientes reais?',
        ],
        keyTakeaways: [
          'Vibe coding é extraordinário para prototipar, validar ideias e criar ferramentas simples.',
          'Login, banco de dados, pagamentos e LGPD nunca devem ir ao ar sem revisão técnica real.',
          'Quebrar em etapas pequenas com backup/Git evita o ciclo onde um ajuste quebra três coisas.',
        ],
        stepByStep: [
          {
            title: 'Escreva a especificação de 1 página',
            detail: 'Descreva problema, tela principal, o que entra no passo 1 e o que fica explicitamente fora agora.',
          },
          {
            title: 'Construa uma fatia por vez',
            detail: 'Primeiro layout com dados fictícios. Teste. Depois lógica. Teste. Só integre APIs ou banco quando o básico estiver estável.',
          },
          {
            title: 'Salve pontos de retorno',
            detail: 'Use Git (ou cópia numerada) toda vez que algo funcionar. Quando uma alteração estragar tudo, volte rápido em vez de remendar em pânico.',
          },
          {
            title: 'Passe pelo portão de produção',
            detail: 'Antes de abrir para público com cadastro ou dinheiro: confira chaves, autorização, backups, termos de privacidade e revisão humana especializada.',
          },
        ],
        copyablePrompt: {
          title: 'Especificação segura de MVP para construir em etapas',
          prompt:
            'Quero construir uma versão mínima e simples de [ideia de ferramenta/site].\nQuem vai usar: [público].\nObjetivo único da v1: [o que precisa funcionar para validar valor].\nFora do escopo por enquanto: [ex.: login, pagamento, painel admin, banco complexo].\n\nNão escreva todo o código ainda. Primeiro entregue:\n1. Arquitetura mais simples possível (e se dá para rodar sem backend/banco no começo).\n2. Plano em 4 a 5 etapas pequenas, cada uma com um teste visual ou funcional claro.\n3. Quais riscos exigiriam revisão técnica profissional antes de colocar clientes reais e dados pessoais.',
          howToAdapt:
            'Use para criar páginas de portfólio, calculadoras de preço, pequenos painéis internos ou validar ideias de micro-SaaS.',
        },
        realCaseStudy: {
          scenario: 'Dono de marcenaria querendo um app para calcular orçamentos de móveis sob medida e enviar ao cliente.',
          before: 'Tentou gerar tudo com login, PDF na nuvem, banco de dados e pagamento em uma única noite e travou em dez erros de configuração.',
          after: 'Reduziu a v1 para uma calculadora web simples em uma única página usando apenas sua tabela de materiais e mão de obra, sem login nem dados de clientes armazenados.',
          result: 'Subiu e usou nos atendimentos reais em um fim de semana — e só depois de provar que economizava tempo decidiu contratar apoio técnico para evoluir recursos de conta.',
        },
        commonMistakes: [
          'Pedir um sistema gigante inteiro em uma única mensagem e perder controle de onde quebrou.',
          'Publicar app com chave de API aberta no código do navegador e levar susto na fatura.',
          'Guardar CPF, telefone ou pagamento de clientes reais em protótipo sem revisão de segurança.',
        ],
        quiz: {
          question: 'Quando um protótipo criado com vibe coding deixa de ser "risco baixo" e exige revisão técnica séria antes de ir ao ar?',
          options: [
            'Apenas quando muda a cor de fundo para modo escuro.',
            'Quando passa a lidar com login, dados pessoais de clientes, banco de dados, pagamento ou segredos de API.',
            'Nunca, porque ferramentas modernas resolvem segurança automaticamente em 100% dos casos.',
            'Apenas quando ultrapassa 1 milhão de acessos no mesmo dia.',
          ],
          correctIndex: 1,
          explanation:
            'Protótipo local ou calculadora sem dados sensíveis é ótimo para testar. Ao envolver contas, dados pessoais ou dinheiro, falhas de segurança trazem impacto real e exigem revisão profissional.',
        },
      },
    ],
  },
];

export function getAiCourseModules(): readonly AiCourseModule[] {
  return AI_COURSE_MODULES;
}

export function getAiCourseLessons(): readonly AiCourseLesson[] {
  return AI_COURSE_MODULES.flatMap((module) => module.lessons);
}

export function calculateAiProgress(
  completedLessonIds: readonly string[],
  lessonIds: readonly string[],
): AiProgress {
  const lessonSet = new Set(lessonIds);
  const completed = new Set(completedLessonIds.filter((id) => lessonSet.has(id))).size;
  const total = lessonSet.size;
  return {
    completed,
    total,
    percentage: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}
