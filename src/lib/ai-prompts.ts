export type AiPromptCategory =
  | 'aprender'
  | 'pesquisar'
  | 'escrever'
  | 'criar-conteudo'
  | 'vender'
  | 'organizar'
  | 'programar'
  | 'revisar-seguranca';

export type AiPrompt = {
  id: string;
  category: AiPromptCategory;
  title: string;
  level: 'iniciante' | 'intermediario' | 'avancado';
  fields: readonly string[];
  template: string;
  qualityCriteria: readonly string[];
  safetyNote?: string;
};

export const AI_PROMPTS: readonly AiPrompt[] = [
  // =========================================================================
  // APRENDER (4)
  // =========================================================================
  {
    id: 'aprender-plano',
    category: 'aprender',
    title: 'Plano de estudo com prática',
    level: 'iniciante',
    fields: ['tema', 'nivel', 'tempo_disponivel', 'objetivo'],
    template:
      'Atue como tutor prático. Crie um plano de estudo de {{tema}} para nível {{nivel}}, com {{tempo_disponivel}} por semana e objetivo concreto de {{objetivo}}. Divida em sessões de até 30 minutos contendo: (1) o conceito mínimo do dia, (2) um exercício prático que gere algo visível, (3) um erro comum para evitar e (4) como saber se realmente aprendi antes de avançar. Não invente livros, links ou certificados.',
    qualityCriteria: [
      'Cada sessão termina com prática observável, não apenas leitura',
      'Cabe de verdade no tempo semanal informado',
      'Traz critério objetivo de avanço entre etapas',
    ],
  },
  {
    id: 'aprender-feynman-quiz',
    category: 'aprender',
    title: 'Tutor socrático com analogia e quiz',
    level: 'iniciante',
    fields: ['conceito', 'contexto_pessoal', 'duvida_atual'],
    template:
      'Quero entender {{conceito}} de verdade, sem decorar jargão. Meu contexto do dia a dia é {{contexto_pessoal}} e minha dúvida principal agora é: {{duvida_atual}}. Primeiro, explique em no máximo 5 frases usando uma analogia brasileira cotidiana. Depois, indique onde a analogia falha para não criar erro conceitual. Por fim, me faça 3 perguntas progressivas (uma de cada vez, esperando minha resposta antes de corrigir).',
    qualityCriteria: [
      'Usa analogia fiel ao mecanismo real do conceito',
      'Explica explicitamente os limites da analogia',
      'Espera a resposta do aluno em vez de entregar o gabarito antes',
    ],
  },
  {
    id: 'aprender-ingles-situacional',
    category: 'aprender',
    title: 'Simulador de conversa profissional em inglês',
    level: 'intermediario',
    fields: ['situacao', 'nivel_ingles', 'papel_ia', 'tempo_minutos'],
    template:
      'Simule comigo esta situação real em inglês: {{situacao}}. Meu nível atual é {{nivel_ingles}}. Você assume o papel de {{papel_ia}} e conduz a conversa em turnos curtos durante cerca de {{tempo_minutos}} minutos. Em cada turno: responda naturalmente ao que eu disse (sem corrigir no meio se eu estiver compreensível) e, apenas ao final de cada rodada entre colchetes [Feedback], aponte no máximo 2 melhorias de clareza ou naturalidade em português. Comece com a primeira pergunta da cena.',
    qualityCriteria: [
      'Mantém a simulação realista sem travar a conversa com excesso de correção',
      'Limita o feedback a 2 ajustes práticos por turno',
      'Usa vocabulário útil para a situação escolhida',
    ],
    safetyNote: 'Não compartilhe dados confidenciais da empresa, salários reais ou nomes de clientes durante o treino.',
  },
  {
    id: 'aprender-mapa-erros',
    category: 'aprender',
    title: 'Diagnóstico de lacunas a partir de erros',
    level: 'avancado',
    fields: ['disciplina', 'minha_tentativa', 'enunciado_ou_gabarito'],
    template:
      'Atue como avaliador rigoroso de {{disciplina}}. Compare minha tentativa com o problema abaixo e identifique a causa raiz do meu erro (conceito trocado, leitura apressada, salto lógico ou falta de base). Não reescreva tudo ainda. Entregue: (1) qual premissa quebrou primeiro, (2) a regra correta explicada em 3 linhas, (3) duas variações novas do mesmo problema para eu resolver agora.\n\nEnunciado/referência:\n{{enunciado_ou_gabarito}}\n\nMinha tentativa:\n{{minha_tentativa}}',
    qualityCriteria: [
      'Aponta o ponto exato onde o raciocínio desviou',
      'Separa erro de atenção de lacuna conceitual',
      'Gera treino direcionado ao erro encontrado',
    ],
  },

  // =========================================================================
  // PESQUISAR (4)
  // =========================================================================
  {
    id: 'pesquisar-comparacao',
    category: 'pesquisar',
    title: 'Comparação com critérios e fontes',
    level: 'intermediario',
    fields: ['opcoes', 'objetivo', 'restricoes'],
    template:
      'Compare {{opcoes}} para o objetivo {{objetivo}}, considerando as restrições {{restricoes}}. Monte uma tabela com critérios explícitos e pesos sugeridos. Em seguida, separe: (a) o que costuma ser estável e confiável, (b) o que depende de preço, regra ou versão atual e pode estar desatualizado e (c) quais fontes primárias oficiais eu preciso abrir antes de bater o martelo. Não escolha um vencedor absoluto sem justificar os trade-offs.',
    qualityCriteria: [
      'Explicita critérios antes de dar opinião',
      'Marca claramente dados voláteis (preço, plano, lei, versão)',
      'Indica fontes primárias verificáveis para conferência',
    ],
    safetyNote: 'Não cole dados confidenciais, credenciais ou informações pessoais.',
  },
  {
    id: 'pesquisar-resumo-documento',
    category: 'pesquisar',
    title: 'Leitura crítica de edital, PDF ou documento longo',
    level: 'iniciante',
    fields: ['tipo_documento', 'meu_objetivo', 'trecho_texto'],
    template:
      'Analise este trecho de {{tipo_documento}} pensando no meu objetivo: {{meu_objetivo}}. Extraia apenas o que estiver escrito no texto (não complete lacunas por suposição). Organize em: (1) resumo executivo em 5 tópicos, (2) prazos, valores, taxas e obrigações citados exatamente como aparecem, (3) cláusulas ambíguas ou pontos de atenção que exigem leitura humana/especialista e (4) 5 perguntas que eu deveria fazer ao emissor. Cite o trecho exato para cada ponto crítico.\n\nTexto:\n{{trecho_texto}}',
    qualityCriteria: [
      'Responde estritamente com base no texto fornecido',
      'Destaca prazos, custos, multas e exclusões com citação literal',
      'Sinaliza quando uma cláusula exige advogado, contador ou órgão oficial',
    ],
    safetyNote: 'Apague CPF, RG, endereço, números bancários e assinaturas antes de colar qualquer documento.',
  },
  {
    id: 'pesquisar-advogado-do-diabo',
    category: 'pesquisar',
    title: 'Advogado do diabo para testar uma decisão',
    level: 'intermediario',
    fields: ['decisao', 'argumentos_a_favor', 'pior_cenario_toleravel'],
    template:
      'Estou inclinado a tomar esta decisão: {{decisao}}. Meus argumentos a favor são: {{argumentos_a_favor}}. O pior cenário que consigo tolerar é: {{pior_cenario_toleravel}}. Atue como revisor cético e respeitoso: (1) liste as 5 premissas silenciosas que estou assumindo sem provar, (2) descreva 3 formas realistas de esse plano dar errado nos próximos 90 dias, (3) sugira um teste pequeno e reversível antes do compromisso total e (4) diga qual dado concreto faria você mudar de opinião.',
    qualityCriteria: [
      'Ataca premissas invisíveis em vez de apenas concordar com o usuário',
      'Propõe alternativa reversível de baixo risco',
      'Define critério claro para abandonar ou ajustar o plano',
    ],
  },
  {
    id: 'pesquisar-verificacao-alegacoes',
    category: 'pesquisar',
    title: 'Auditoria de afirmações e notícias virais',
    level: 'avancado',
    fields: ['texto_alegacao', 'contexto_origem', 'impacto_se_for_falso'],
    template:
      'Recebi esta alegação vinda de {{contexto_origem}}: "{{texto_alegacao}}". Se for falsa e eu agir com base nela, o impacto é: {{impacto_se_for_falso}}. Não confirme se é verdade ou mentira usando memória. Em vez disso: (1) quebre o texto em afirmações verificáveis individuais, (2) marque cada uma com o tipo de prova necessária (lei publicada, estudo revisado, balanço oficial, estatística do IBGE, comunicado primário), (3) liste termos exatos de busca para checar em fontes independentes e (4) aponte sinais de manipulação emocional, urgência falsa ou confusão entre correlação e causa.',
    qualityCriteria: [
      'Decompõe frases carregadas em fatos testáveis',
      'Evita veredito inventado sem fonte primária',
      'Mostra exatamente como o leitor pode checar sozinho em poucos minutos',
    ],
  },

  // =========================================================================
  // ESCREVER (4)
  // =========================================================================
  {
    id: 'escrever-revisao',
    category: 'escrever',
    title: 'Revisão com preservação de fatos',
    level: 'iniciante',
    fields: ['texto', 'publico', 'tom', 'limite'],
    template:
      'Atue como editor sênior. Revise o texto abaixo para {{publico}}, mantendo tom {{tom}} e limite de {{limite}}. Regras rígidas: preserve todos os fatos e números originais, não invente dados nem depoimentos, corte clichês robóticos (como "no mundo atual" ou "vale ressaltar") e marque afirmações vagas que precisem de fonte. Entregue primeiro uma lista com as 3 mudanças principais e depois a versão revisada.\n\nTexto:\n{{texto}}',
    qualityCriteria: [
      'Preserva integralmente os fatos originais',
      'Remove excesso de adjetivos e frases genéricas de IA',
      'Respeita o limite de tamanho pedido',
    ],
    safetyNote: 'Remova nomes, documentos, contatos e dados de clientes antes de enviar.',
  },
  {
    id: 'escrever-whatsapp-profissional',
    category: 'escrever',
    title: 'Mensagem de WhatsApp firme e educada',
    level: 'iniciante',
    fields: ['destinatario', 'situacao', 'objetivo', 'limite_firme'],
    template:
      'Escreva 2 versões curtas de mensagem para WhatsApp direcionadas a {{destinatario}} sobre: {{situacao}}. Meu objetivo é {{objetivo}}, deixando claro este limite: {{limite_firme}}. Regras: no máximo 4 frases por versão, português brasileiro natural (sem parecer advogado nem texto traduzido), sem culpar a outra pessoa, terminando com uma pergunta simples ou próximo passo concreto. Versão 1: mais cordial. Versão 2: mais direta.',
    qualityCriteria: [
      'Cabe na tela do celular sem textão',
      'Comunica o limite com clareza e sem agressividade',
      'Termina com pedido ou prazo verificável',
    ],
    safetyNote: 'Troque nomes reais, valores bancários e chaves Pix por marcadores genéricos antes de colar.',
  },
  {
    id: 'escrever-email-decisao',
    category: 'escrever',
    title: 'E-mail executivo direto ao ponto (conclusão primeiro)',
    level: 'intermediario',
    fields: ['para_quem', 'contexto_fatos', 'decisao_pedida', 'prazo'],
    template:
      'Escreva um e-mail profissional usando o método conclusão primeiro (BLUF) para {{para_quem}}. Fatos confirmados: {{contexto_fatos}}. Decisão ou aprovação que preciso: {{decisao_pedida}}. Prazo real: {{prazo}}. Estrutura: Assunto claro (até 8 palavras); primeira linha dizendo o pedido; 3 bullets de contexto e impacto; opções se houver; encerramento com prazo e ação exata. Não invente números nem datas ausentes.',
    qualityCriteria: [
      'O leitor entende o pedido nos primeiros 5 segundos',
      'Separa fato confirmado de risco ou recomendação',
      'Facilita responder com um simples "aprovado" ou "opção B"',
    ],
    safetyNote: 'Não inclua informações confidenciais, senhas ou anexos sensíveis no rascunho.',
  },
  {
    id: 'escrever-artigo-autoridade',
    category: 'escrever',
    title: 'Artigo ou post com voz própria (anti-clichê)',
    level: 'avancado',
    fields: ['tema', 'minha_tese', 'experiencia_real', 'publico', 'formato'],
    template:
      'Ajude a estruturar e rascunhar um {{formato}} para {{publico}} sobre {{tema}}. Minha tese central é: {{minha_tese}}. Use apenas esta vivência/caso real como âncora: {{experiencia_real}}. Proibido usar: frases de efeito genéricas, listas vazias sem exemplo, "vamos mergulhar", "em suma", "game changer", ou inventar estatísticas. Primeiro entregue o esqueleto em 4 blocos com a ideia principal de cada um; depois escreva uma versão enxuta destacando entre colchetes [INSERIR DADO/EXEMPLO REAL] onde minha experiência precisa entrar.',
    qualityCriteria: [
      'Preserva o ponto de vista específico do autor',
      'Sinaliza onde faltam fatos reais em vez de inventar histórias',
      'Lê como texto escrito por gente de verdade, com ritmo variado',
    ],
  },

  // =========================================================================
  // CRIAR CONTEUDO (4)
  // =========================================================================
  {
    id: 'criar-conteudo-brief',
    category: 'criar-conteudo',
    title: 'Brief de conteúdo com revisão',
    level: 'intermediario',
    fields: ['formato', 'publico', 'objetivo', 'referencias', 'limites'],
    template:
      'Crie um brief completo de conteúdo no formato {{formato}} para {{publico}}, com objetivo {{objetivo}}. Referências de tom e estilo: {{referencias}}. Limites obrigatórios: {{limites}}. Entregue: ângulo central, mensagem única que precisa ficar na cabeça, estrutura em blocos, chamada para ação honesta, risco de má interpretação e checklist de acessibilidade (contraste, legenda, texto alternativo). Não invente dados ou depoimentos.',
    qualityCriteria: [
      'Define público, objetivo e uma única mensagem principal',
      'Inclui limites verificáveis e riscos de interpretação',
      'Prevê acessibilidade e revisão humana antes de publicar',
    ],
  },
  {
    id: 'criar-conteudo-roteiro-reels',
    category: 'criar-conteudo',
    title: 'Roteiro de vídeo curto (45 a 60 segundos) com gancho real',
    level: 'iniciante',
    fields: ['assunto', 'publico', 'dor_real', 'acao_final'],
    template:
      'Escreva um roteiro falado de 45 a 60 segundos (entre 110 e 145 palavras) sobre {{assunto}} para {{publico}}, partindo desta dor real: {{dor_real}}. Entregue em 3 colunas conceituais: [Tempo], [O que falar em português natural] e [O que mostrar na tela/legenda curta]. Crie 3 opções de gancho para os primeiros 3 segundos sem sensacionalismo nem mentira. Termine levando para {{acao_final}} de forma simples.',
    qualityCriteria: [
      'Cabe na duração real de leitura em voz alta',
      'Gancho promete exatamente o que o vídeo entrega',
      'Sugere apoio visual simples gravável no celular',
    ],
  },
  {
    id: 'criar-conteudo-carrossel',
    category: 'criar-conteudo',
    title: 'Carrossel educativo enxuto (7 slides)',
    level: 'intermediario',
    fields: ['tema', 'publico', 'transformacao', 'cta'],
    template:
      'Planeje um carrossel de 7 slides sobre {{tema}} para {{publico}}, ajudando a sair de uma confusão comum para {{transformacao}}. Regras: capa com no máximo 9 palavras; slides 2 a 6 com até 35 palavras cada, uma única ideia por tela; inclua uma instrução curta de composição visual/hierarquia para cada slide; slide 7 com resumo prático e chamada para ação {{cta}}. Depois escreva uma legenda complementar que não apenas repita os slides.',
    qualityCriteria: [
      'Texto enxuto e legível em tela de celular',
      'Progressão lógica entre capa, problema, passo prático e síntese',
      'Legenda acrescenta contexto em vez de duplicar o carrossel',
    ],
  },
  {
    id: 'criar-conteudo-direcao-imagem',
    category: 'criar-conteudo',
    title: 'Direção de arte para imagem sem cara de IA',
    level: 'avancado',
    fields: ['peca_uso', 'assunto_visual', 'clima', 'proporcao', 'espaco_texto'],
    template:
      'Atue como diretor de arte. Transforme a ideia "{{assunto_visual}}" em 2 briefings prontos para gerar imagem para {{peca_uso}} na proporção {{proporcao}}. Clima desejado: {{clima}}. Preciso de espaço limpo para texto em: {{espaco_texto}}. Inclua: sujeito principal, ação natural, enquadramento/lente, iluminação realista, paleta de até 3 cores, textura real (sem brilho plástico exagerado) e lista explícita do que evitar (sem texto gerado dentro da imagem, sem logotipos de terceiros, sem pessoas reais identificáveis).',
    qualityCriteria: [
      'Especifica luz, enquadramento, paleta e espaço negativo',
      'Evita texto ilegível gerado pela ferramenta',
      'Previne uso indevido de marcas ou rostos reais',
    ],
    safetyNote: 'Confira direitos de uso comercial da ferramenta escolhida e não gere imagem enganosa de pessoas reais.',
  },

  // =========================================================================
  // VENDER (4)
  // =========================================================================
  {
    id: 'vender-analisar-oferta',
    category: 'vender',
    title: 'Análise de oferta sem promessa falsa',
    level: 'intermediario',
    fields: ['oferta', 'publico', 'provas_reais', 'restricoes'],
    template:
      'Analise esta oferta: {{oferta}} para o público {{publico}}. Considere apenas estas provas reais: {{provas_reais}} e estas restrições: {{restricoes}}. Liste: promessa verificável (o que depende de nós vs. o que depende do cliente), entregáveis claros, 5 objeções prováveis, riscos de interpretação ou decepção, melhorias de clareza na oferta e três CTAs honestos. Não invente urgência, escassez, depoimentos ou garantia de ganho.',
    qualityCriteria: [
      'Separa promessa verificável de resultado que não pode ser garantido',
      'Expõe objeções e limitações antes do cliente reclamar',
      'Evita escassez falsa, pressão e prova social inventada',
    ],
  },
  {
    id: 'vender-proposta-servico',
    category: 'vender',
    title: 'Proposta comercial enxuta de 1 página',
    level: 'intermediario',
    fields: ['cliente_contexto', 'problema_dor', 'escopo_entrega', 'fora_escopo', 'valor_condicoes'],
    template:
      'Escreva uma proposta comercial clara de 1 página para enviar em PDF ou mensagem. Contexto do cliente: {{cliente_contexto}}. Problema que ele quer resolver: {{problema_dor}}. Escopo incluído: {{escopo_entrega}}. Expressamente fora do escopo (para evitar retrabalho sem custo): {{fora_escopo}}. Investimento, forma de pagamento e validade real da proposta: {{valor_condicoes}}. Inclua cronograma em etapas, o que precisamos receber do cliente e próximo passo simples para aprovar. Tom profissional, transparente e sem enrolação.',
    qualityCriteria: [
      'Delimita claramente o que está dentro e fora do escopo',
      'Explicita responsabilidades do cliente para cumprir prazo',
      'Tem valor, condições e próximo passo fáceis de entender',
    ],
    safetyNote: 'Use dados fictícios enquanto rascunha. Revise cláusulas de prazo, pagamento e direitos com orientação adequada para contratos maiores.',
  },
  {
    id: 'vender-objecoes-whatsapp',
    category: 'vender',
    title: 'Respostas consultivas para objeções no WhatsApp',
    level: 'iniciante',
    fields: ['produto_servico', 'objecao_recebida', 'diferencial_real', 'alternativa_menor'],
    template:
      'Um potencial cliente disse o seguinte sobre {{produto_servico}}: "{{objecao_recebida}}". Meu diferencial real é {{diferencial_real}}. Se o orçamento/tempo for o problema, posso oferecer esta alternativa menor ou honesta: {{alternativa_menor}}. Crie 2 respostas curtas para WhatsApp (até 4 frases cada) que: (1) reconheçam o ponto sem discutir, (2) respondam com clareza factual sem manipular e (3) façam uma pergunta aberta para entender o que pesa mais para ele. Inclua também quando é melhor agradecer e não insistir.',
    qualityCriteria: [
      'Respeita a decisão do cliente sem pressão psicológica',
      'Oferece saída digna quando não houver encaixe',
      'Mantém linguagem natural de atendimento humano',
    ],
  },
  {
    id: 'vender-experimento-7-dias',
    category: 'vender',
    title: 'Teste rápido de validação comercial em 7 dias',
    level: 'avancado',
    fields: ['ideia_oferta', 'publico_alvo', 'orcamento_maximo', 'canal_acesso'],
    template:
      'Quero validar esta ideia antes de construir tudo: {{ideia_oferta}}. Público: {{publico_alvo}}. Orçamento máximo para o teste: {{orcamento_maximo}}. Canal que já tenho acesso: {{canal_acesso}}. Monte um experimento reversível de 7 dias com: (1) hipótese clara no formato "se eu oferecer X para Y no canal Z, pelo menos N pessoas farão W", (2) entregável mínimo vendável sem código ou produção cara, (3) roteiro diário simples, (4) métrica principal de intenção real (ex.: resposta, agendamento ou sinal pago — não só curtida) e (5) critérios objetivos para seguir, ajustar ou encerrar.',
    qualityCriteria: [
      'Prioriza sinal real de demanda sobre métrica de vaidade',
      'Mantém custo e risco dentro do orçamento máximo',
      'Define critério de desistência antes do teste começar',
    ],
  },

  // =========================================================================
  // ORGANIZAR (4)
  // =========================================================================
  {
    id: 'organizar-proxima-acao',
    category: 'organizar',
    title: 'Próximas ações sem inventar',
    level: 'iniciante',
    fields: ['pendencias', 'tempo', 'restricoes'],
    template:
      'Organize estas pendências: {{pendencias}} em um plano realista para {{tempo}}, respeitando {{restricoes}}. Para cada item, comece a próxima ação com um verbo observável (ex.: "enviar", "rascunhar", "ligar"), estime esforço em blocos de 25 minutos, aponte dependência, risco de atraso e marque o que ainda falta decidir. Não invente horários, responsáveis ou compromissos ausentes.',
    qualityCriteria: [
      'Toda tarefa termina em ação física/observável iniciada por verbo',
      'Marca claramente lacunas e decisões em aberto',
      'Cabe dentro da capacidade real de tempo informada',
    ],
  },
  {
    id: 'organizar-ata-reuniao',
    category: 'organizar',
    title: 'De notas bagunçadas a ata verificável',
    level: 'iniciante',
    fields: ['anotacoes', 'participantes_citados', 'formato_saida'],
    template:
      'Transforme estas anotações soltas em uma ata limpa no formato {{formato_saida}}. Participantes/papéis informados: {{participantes_citados}}. Separe rigorosamente em: (1) decisões confirmadas, (2) sugestões ainda em aberto (não trate como decisão), (3) ações com responsável e prazo explicitamente citados (marque "NAO DEFINIDO" quando faltar), (4) dúvidas pendentes e (5) resumo em 3 linhas para enviar no grupo. Nunca invente acordos.\n\nAnotações:\n{{anotacoes}}',
    qualityCriteria: [
      'Separa com rigor decisão confirmada de ideia sugerida',
      'Usa "NAO DEFINIDO" em vez de inventar dono ou data',
      'Pronta para envio imediato sem confusão de responsabilidade',
    ],
    safetyNote: 'Não cole transcrições com dados médicos, jurídicos, senhas, salários ou conflitos disciplinares identificáveis.',
  },
  {
    id: 'organizar-planilha-gastos',
    category: 'organizar',
    title: 'Classificação de gastos e alertas financeiros (anonimizado)',
    level: 'intermediario',
    fields: ['linhas_extrato_anonimizado', 'categorias', 'objetivo_mensal'],
    template:
      'Analise estas linhas de extrato já anonimizadas (sem nome, CPF, banco ou conta) considerando as categorias {{categorias}} e meu objetivo {{objetivo_mensal}}. Entregue: (1) tabela categorizada com indicação de gasto fixo, variável ou duvidoso para eu confirmar, (2) soma por categoria mostrando claramente a conta feita (e alertando se precisar conferir no Excel/Planilhas), (3) 3 maiores vazamentos prováveis e (4) 3 ações práticas para o próximo mês. Não dê recomendação de investimento nem invente linhas faltantes.\n\nDados:\n{{linhas_extrato_anonimizado}}',
    qualityCriteria: [
      'Mostra cada agrupamento e pede conferência dos cálculos em planilha',
      'Marca lançamentos ambíguos em vez de chutar categoria',
      'Evita recomendação financeira personalizada fora do escopo',
    ],
    safetyNote: 'Remova nome completo, CPF, CNPJ, agência, conta, número do cartão e descrições sensíveis antes de colar.',
  },
  {
    id: 'organizar-rotina-semanal',
    category: 'organizar',
    title: 'Semana realista com blocos de foco e margem de erro',
    level: 'avancado',
    fields: ['compromissos_fixos', 'prioridades_semana', 'energia_por_periodo', 'imprevistos_comuns'],
    template:
      'Monte um desenho de semana realista. Compromissos fixos inegociáveis: {{compromissos_fixos}}. Prioridades (máximo 5): {{prioridades_semana}}. Quando minha energia costuma ser melhor: {{energia_por_periodo}}. Imprevistos que quase sempre acontecem: {{imprevistos_comuns}}. Regras: proteja pelo menos 20% do tempo livre como folga para imprevistos; coloque tarefas criativas/difíceis nos horários de maior energia; aponte o que NÃO vai caber nesta semana e deve ser negociado ou cortado. Não lote cada minuto como um robô.',
    qualityCriteria: [
      'Reserva margem real para atrasos e imprevistos',
      'Diz explicitamente o que precisa ficar para depois',
      'Alinha esforço mental aos horários de energia do usuário',
    ],
  },

  // =========================================================================
  // PROGRAMAR (4)
  // =========================================================================
  {
    id: 'programar-especificacao',
    category: 'programar',
    title: 'Especificação técnica testável',
    level: 'avancado',
    fields: ['problema', 'arquivos_permitidos', 'fora_escopo', 'comando_validacao'],
    template:
      'Atue como engenheiro principal. Transforme este problema em uma especificação mínima executável: {{problema}}. Arquivos permitidos para edição: {{arquivos_permitidos}}. Fora do escopo (não tocar): {{fora_escopo}}. Critério de aceite e comando de validação: {{comando_validacao}}. Liste contratos afetados, riscos de regressão, casos de borda e ordem dos passos antes de escrever código. Não execute ações irreversíveis nem invente APIs ou variáveis de ambiente.',
    qualityCriteria: [
      'Define escopo e limites de arquivo com precisão',
      'Prevê casos de borda e critérios de aceite testáveis',
      'Inclui comando objetivo para validar a entrega',
    ],
    safetyNote: 'Nunca inclua segredos, tokens, strings de conexão ou permissões de produção.',
  },
  {
    id: 'programar-debug-causa-raiz',
    category: 'programar',
    title: 'Diagnóstico de bug pela causa raiz',
    level: 'intermediario',
    fields: ['stack_linguagem', 'erro_exato', 'comportamento_esperado', 'trecho_relevante'],
    template:
      'Estou investigando um bug em {{stack_linguagem}}. Erro exato observado: {{erro_exato}}. Comportamento esperado: {{comportamento_esperado}}. Trecho relevante (sem segredos): {{trecho_relevante}}. Não proponha remendo apressado ainda. Primeiro: (1) liste as 3 hipóteses mais prováveis ordenadas por probabilidade, (2) diga qual log ou teste mínimo confirma ou elimina cada hipótese, (3) só depois de identificar a causa provável sugira a menor correção segura e um teste que impeça o bug de voltar.',
    qualityCriteria: [
      'Investiga causa antes de sair trocando código às cegas',
      'Indica verificação mínima para confirmar cada hipótese',
      'Evita mascarar erro com try/catch vazio ou gambiarra',
    ],
    safetyNote: 'Remova chaves de API, cookies, tokens JWT e dados reais de usuários dos logs antes de colar.',
  },
  {
    id: 'programar-automacao-simples',
    category: 'programar',
    title: 'Script simples para tarefa repetitiva',
    level: 'iniciante',
    fields: ['tarefa_repetitiva', 'ambiente_sistema', 'entrada_exemplo', 'saida_esperada'],
    template:
      'Preciso automatizar esta tarefa repetitiva: {{tarefa_repetitiva}}. Meu ambiente/sistema é: {{ambiente_sistema}}. Exemplo fictício da entrada: {{entrada_exemplo}}. Saída esperada: {{saida_esperada}}. Escreva a solução mais simples e legível possível, com: (1) modo de simulação (dry-run) antes de alterar ou apagar qualquer arquivo, (2) tratamento claro se faltar arquivo ou coluna, (3) passo a passo de como rodar em português simples e (4) como reverter se der algo errado.',
    qualityCriteria: [
      'Inclui dry-run para evitar perda acidental de arquivos',
      'Usa apenas dependências mínimas ou nativas',
      'Explica execução e rollback em linguagem acessível',
    ],
    safetyNote: 'Teste sempre em uma cópia de pasta com dados fictícios antes de rodar nos arquivos reais.',
  },
  {
    id: 'programar-plano-testes',
    category: 'programar',
    title: 'Matriz de testes (feliz, borda e segurança)',
    level: 'avancado',
    fields: ['funcionalidade', 'regras_negocio', 'framework_teste', 'riscos_principais'],
    template:
      'Crie uma matriz de testes pragmática para {{funcionalidade}} usando {{framework_teste}}. Regras de negócio: {{regras_negocio}}. Riscos principais em caso de falha: {{riscos_principais}}. Organize em: (1) caminho feliz essencial, (2) entradas inválidas/vazias/limites extremos, (3) permissões e tentativas de acesso indevido, (4) concorrência, duplicidade ou falha externa (timeout, erro de rede). Priorize os testes que realmente pegam bug grave em produção e evite testes frágeis que só testam detalhe interno.',
    qualityCriteria: [
      'Cobre borda, autorização e falha de dependência externa',
      'Prioriza testes por risco real de negócio',
      'Foca comportamento observável em vez de implementação interna',
    ],
  },

  // =========================================================================
  // REVISAR SEGURANCA (4)
  // =========================================================================
  {
    id: 'revisar-seguranca-dados',
    category: 'revisar-seguranca',
    title: 'Triagem de privacidade antes de enviar',
    level: 'avancado',
    fields: ['conteudo', 'objetivo', 'ferramenta'],
    template:
      'Faça uma triagem de privacidade e minimização de dados deste material antes que eu envie para {{ferramenta}}. Meu objetivo é: {{objetivo}}. Identifique categorias de dados pessoais (LGPD), segredos técnicos, dados de terceiros e riscos de retenção. Devolva uma versão minimizada/anonimizada do pedido mantendo só o essencial. NÃO reproduza os valores sensíveis na resposta.\n\nConteúdo:\n{{conteudo}}',
    qualityCriteria: [
      'Classifica cada categoria de risco com clareza',
      'Entrega versão minimizada pronta para uso seguro',
      'Não ecoa segredos nem dados pessoais na saída',
    ],
    safetyNote: 'Se o material já contém senha, chave privada, token ou documento sensível, faça a remoção manualmente no seu computador antes de enviar para qualquer IA.',
  },
  {
    id: 'revisar-seguranca-codigo',
    category: 'revisar-seguranca',
    title: 'Revisão de segurança para código gerado por IA',
    level: 'avancado',
    fields: ['contexto_rota_funcao', 'tipo_dados_tratados', 'codigo_sem_segredos'],
    template:
      'Atue como revisor de AppSec. Revise o código abaixo para {{contexto_rota_funcao}}, que lida com {{tipo_dados_tratados}}. Procure especificamente: (1) falta de autenticação ou autorização (IDOR / usuário vendo dado de outro), (2) injeção (SQL, HTML/XSS, comando, prompt injection), (3) validação ausente de entrada, (4) vazamento de segredos ou stack trace em erro e (5) falta de limite de requisição ou ação irreversível sem checagem. Para cada achado, indique gravidade, como seria explorado e a correção mínima. Não invente vulnerabilidades se o trecho estiver limpo.\n\nCódigo:\n{{codigo_sem_segredos}}',
    qualityCriteria: [
      'Verifica autorização por objeto e não apenas se o usuário está logado',
      'Indica gravidade, cenário de abuso e correção concreta',
      'Evita falsos positivos genéricos sem relação com o código mostrado',
    ],
    safetyNote: 'Substitua URLs internas privadas, chaves e credenciais reais por placeholders antes de revisar.',
  },
  {
    id: 'revisar-seguranca-golpe',
    category: 'revisar-seguranca',
    title: 'Checklist anti-golpe para mensagem, link ou cobrança',
    level: 'iniciante',
    fields: ['canal', 'texto_mensagem_sem_dados_seus', 'o_que_estao_pedindo'],
    template:
      'Recebi uma abordagem por {{canal}} pedindo: {{o_que_estao_pedindo}}. Texto recebido (já removi meus dados pessoais e não cliquei em nenhum link): "{{texto_mensagem_sem_dados_seus}}". Avalie os sinais típicos de golpe no Brasil (urgência falsa, medo de bloqueio, link encurtado/domínio parecido, Pix para pessoa física diferente da empresa, falso suporte, promessa de renda garantida ou empréstimo com taxa adiantada). Liste: (1) red flags encontrados, (2) como checar por canal oficial sem usar o contato da própria mensagem e (3) o que NÃO fazer agora.',
    qualityCriteria: [
      'Identifica táticas concretas de engenharia social',
      'Orienta verificação independente fora dos links da mensagem',
      'Recomenda cautela e nunca substitui banco ou delegacia em caso de perda',
    ],
    safetyNote: 'Nunca clique no link suspeito nem envie fotos de documento, senhas ou códigos de SMS para ninguém — nem para testar.',
  },
  {
    id: 'revisar-seguranca-contrato-agente',
    category: 'revisar-seguranca',
    title: 'Contrato de segurança para agente autônomo',
    level: 'intermediario',
    fields: ['tarefa_agente', 'ferramentas_conectadas', 'acoes_proibidas', 'criterio_parada'],
    template:
      'Ajude a redigir um contrato de execução enxuto antes de liberar um agente de IA para esta tarefa: {{tarefa_agente}}. Ferramentas ou acessos que pretendo conectar: {{ferramentas_conectadas}}. Ações que devem ser proibidas sem aprovação humana: {{acoes_proibidas}}. Quando o agente deve parar e perguntar: {{criterio_parada}}. Entregue: escopo mínimo (menor privilégio), lista de travas obrigatórias, riscos de prompt injection vindos de textos/e-mails externos, validação exigida ao final e plano de reversão caso algo saia errado.',
    qualityCriteria: [
      'Aplica menor privilégio por padrão',
      'Prevê prompt injection vindo de conteúdo de terceiros',
      'Exige confirmação humana antes de ações irreversíveis',
    ],
  },
];

export function getAiPromptCategories(): readonly AiPromptCategory[] {
  return [...new Set(AI_PROMPTS.map((prompt) => prompt.category))];
}

export function getAiPromptById(id: string): AiPrompt | null {
  return AI_PROMPTS.find((prompt) => prompt.id === id) ?? null;
}
