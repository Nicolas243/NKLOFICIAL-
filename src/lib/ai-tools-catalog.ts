export type AiToolCategoryId =
  | 'dia-a-dia'
  | 'criar-sites'
  | 'agentes-autonomos'
  | 'videos-clipping-audio'
  | 'design-conteudo';

export type AiToolEntry = {
  id: string;
  name: string;
  category: AiToolCategoryId;
  tagline: string;
  bestFor: string;
  freePlan: string;
  howToMakeMoney: string;
  url: string;
  affiliateUrl?: string;
  affiliateProgramNote?: string;
  highlight?: boolean;
};

export type AiToolCategory = {
  id: AiToolCategoryId;
  title: string;
  subtitle: string;
};

export const AI_TOOL_CATEGORIES: readonly AiToolCategory[] = [
  {
    id: 'dia-a-dia',
    title: 'Melhores IAs para o dia a dia',
    subtitle: 'Escrever, estudar, planejar, resumir documentos e trabalhar duas vezes mais rápido.',
  },
  {
    id: 'criar-sites',
    title: 'Melhores IAs para criar sites e apps',
    subtitle: 'Monte páginas de vendas, portfólios e pequenos sistemas sem precisar ser programador.',
  },
  {
    id: 'agentes-autonomos',
    title: 'Agentes autônomos que executam tarefas',
    subtitle: 'Ferramentas que pesquisam, organizam planilhas, navegam e montam entregas completas.',
  },
  {
    id: 'videos-clipping-audio',
    title: 'Melhores IAs para vídeos, cortes (clipping) e áudio',
    subtitle: 'Transforme vídeos longos em cortes virais, crie narrações naturais e ganhe sem aparecer.',
  },
  {
    id: 'design-conteudo',
    title: 'Design, apresentações e materiais digitais',
    subtitle: 'Crie apresentações, capas, e-books e artes profissionais em poucos minutos.',
  },
];

export const AI_TOOLS_CATALOG: readonly AiToolEntry[] = [
  {
    id: 'claude',
    name: 'Claude (Anthropic)',
    category: 'dia-a-dia',
    tagline: 'Escrita natural, análise profunda de documentos e código limpo.',
    bestFor: 'Textos humanos em português, revisão de contratos, programação e organização de ideias.',
    freePlan: 'Sim (plano gratuito diário)',
    howToMakeMoney: 'Prestar serviços de redação, revisão, criação de roteiros, sites e consultoria para pequenos negócios.',
    url: 'https://claude.ai/',
    affiliateProgramNote: 'Programa de indicação/parceiros sujeito à disponibilidade oficial da Anthropic.',
    highlight: true,
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT (OpenAI)',
    category: 'dia-a-dia',
    tagline: 'Assistente versátil para textos, imagens, voz e tarefas gerais.',
    bestFor: 'Brainstorming rápido, atendimento, tradução prática e criação de materiais comerciais.',
    freePlan: 'Sim (plano gratuito robusto)',
    howToMakeMoney: 'Criar cardápios, descrições de produtos, respostas de atendimento e planos de conteúdo para empresas locais.',
    url: 'https://chatgpt.com/',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    category: 'dia-a-dia',
    tagline: 'Integrado ao Google Docs, Gmail, Drive e pesquisa atualizada.',
    bestFor: 'Pesquisa rápida, planilhas, estudo com vídeos do YouTube e rotina integrada ao Google.',
    freePlan: 'Sim (plano gratuito amplo)',
    howToMakeMoney: 'Organizar planilhas, relatórios e automações simples para autônomos e escritórios.',
    url: 'https://gemini.google.com/',
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    category: 'dia-a-dia',
    tagline: 'Buscador com IA que responde citando fontes reais da internet.',
    bestFor: 'Pesquisas de mercado, comparação de produtos e levantamentos rápidos com links verificáveis.',
    freePlan: 'Sim',
    howToMakeMoney: 'Entregar pesquisas de concorrência, pautas de conteúdo e dossiês de mercado para clientes.',
    url: 'https://www.perplexity.ai/',
  },
  {
    id: 'lovable',
    name: 'Lovable',
    category: 'criar-sites',
    tagline: 'Cria sites completos e apps web apenas descrevendo o que você quer em português.',
    bestFor: 'Páginas de vendas, sistemas de agendamento e MVPs prontos para publicar em minutos.',
    freePlan: 'Sim (créditos gratuitos para testar)',
    howToMakeMoney: 'Vender criação de sites rápidos e páginas de captura para clínicas, lojas, corretores e prestadores locais (R$ 400 a R$ 2.500 por projeto).',
    url: 'https://lovable.dev/',
    affiliateProgramNote: 'Possui programa de indicação/afiliados oficial — substitua affiliateUrl quando ativar sua conta.',
    highlight: true,
  },
  {
    id: 'bolt',
    name: 'Bolt.new',
    category: 'criar-sites',
    tagline: 'Gera e publica sites e aplicativos direto no navegador com visualização ao vivo.',
    bestFor: 'Prototipar e publicar sites institucionais, catálogos e calculadoras interativas.',
    freePlan: 'Sim (tokens diários gratuitos)',
    howToMakeMoney: 'Criar sites sob demanda, cardápios digitais e ferramentas simples para negócios da sua cidade.',
    url: 'https://bolt.new/',
    affiliateProgramNote: 'Substitua affiliateUrl ao ativar o link de parceiro Bolt/StackBlitz.',
  },
  {
    id: 'v0',
    name: 'v0 by Vercel',
    category: 'criar-sites',
    tagline: 'Especialista em interfaces modernas, dashboards e landing pages profissionais.',
    bestFor: 'Criar páginas com acabamento visual de agência em poucos comandos.',
    freePlan: 'Sim',
    howToMakeMoney: 'Montar páginas de alta conversão para infoprodutores, lojas e profissionais liberais.',
    url: 'https://v0.dev/',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'criar-sites',
    tagline: 'Editor de código com IA para criar sites, automações e micro-SaaS profissionais.',
    bestFor: 'Quem quer ir além do básico e personalizar sites, integrações e sistemas sob medida.',
    freePlan: 'Sim (Hobby gratuito)',
    howToMakeMoney: 'Desenvolver sites personalizados, automações e pequenos softwares recorrentes (Micro-SaaS).',
    url: 'https://www.cursor.com/',
  },
  {
    id: 'manus',
    name: 'Manus AI',
    category: 'agentes-autonomos',
    tagline: 'Agente autônomo que pesquisa, cria planilhas, slides e executa projetos ponta a ponta.',
    bestFor: 'Delegar tarefas longas de pesquisa, montagem de relatórios, sites simples e apresentações.',
    freePlan: 'Sim (créditos iniciais / convite)',
    howToMakeMoney: 'Acelerar entregas de consultoria, pesquisas comerciais, apresentações e organização de dados para clientes.',
    url: 'https://manus.im/',
    affiliateProgramNote: 'Possui link de indicação/afiliado próprio — basta colar em affiliateUrl assim que gerar na sua conta Manus.',
    highlight: true,
  },
  {
    id: 'n8n',
    name: 'n8n + IA',
    category: 'agentes-autonomos',
    tagline: 'Conecta WhatsApp, planilhas, e-mail e IA em fluxos automáticos 24h.',
    bestFor: 'Automatizar atendimento, qualificação de leads e envio de mensagens para empresas.',
    freePlan: 'Sim (open-source auto-hospedado)',
    howToMakeMoney: 'Implantar automações de WhatsApp e CRM para negócios locais cobrando implantação + mensalidade.',
    url: 'https://n8n.io/',
  },
  {
    id: 'make',
    name: 'Make.com',
    category: 'agentes-autonomos',
    tagline: 'Automação visual sem código que conecta WhatsApp, planilhas, CRM, e-mail e IA.',
    bestFor: 'Montar fluxos automáticos rápidos para pequenas empresas, lojas online e atendimento comercial.',
    freePlan: 'Sim (plano gratuito com operações mensais)',
    howToMakeMoney: 'Implantar automações sob medida para negócios locais cobrando taxa de setup + manutenção mensal.',
    url: 'https://www.make.com/',
    affiliateUrl: 'https://www.make.com/en/register?pc=nkloficial',
    affiliateProgramNote: 'Link de afiliado oficial ativo no Portal NKL.',
    highlight: true,
  },
  {
    id: 'opusclip',
    name: 'OpusClip',
    category: 'videos-clipping-audio',
    tagline: 'Pega um vídeo longo e recorta automaticamente os trechos com maior chance de viralizar.',
    bestFor: 'Campanhas de clipping remunerado, podcasts e pacotes mensais de Reels/TikTok/Shorts.',
    freePlan: 'Sim (minutos gratuitos todo mês)',
    howToMakeMoney: 'Participar de campanhas de clipping pagas por views ou vender pacotes de 20 a 30 cortes por mês para criadores.',
    url: 'https://www.opus.pro/',
    affiliateUrl: 'https://opus.pro/?via=nicolasf5',
    affiliateProgramNote: 'Link de afiliado oficial ativo no Portal NKL.',
    highlight: true,
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    category: 'videos-clipping-audio',
    tagline: 'Vozes neurais realistas em português e outros idiomas + monetização de voz.',
    bestFor: 'Narrar canais dark no YouTube, audiolivros, anúncios e licenciar sua própria voz.',
    freePlan: 'Sim',
    howToMakeMoney: 'Criar canais sem aparecer, vender locuções sob demanda ou cadastrar sua voz no mercado de royalties da plataforma.',
    url: 'https://elevenlabs.io/',
    affiliateProgramNote: 'Possui programa de afiliados oficial — adicione seu link em affiliateUrl após cadastro.',
  },
  {
    id: 'higgsfield',
    name: 'Higgsfield / Kling AI',
    category: 'videos-clipping-audio',
    tagline: 'Geração de vídeos cinematográficos com IA a partir de texto ou imagem.',
    bestFor: 'Anúncios curtos, comerciais para marcas e vídeos visuais sem câmera.',
    freePlan: 'Sim (créditos de teste)',
    howToMakeMoney: 'Produzir criativos de anúncios e vídeos promocionais para lojas online e negócios locais.',
    url: 'https://higgsfield.ai/',
    affiliateUrl: 'https://higgsfield.ai?fpr=nicolas-02403d',
    affiliateProgramNote: 'Link de parceiro oficial ativo no Portal NKL.',
  },
  {
    id: 'canva',
    name: 'Canva (Estúdio Mágico)',
    category: 'design-conteudo',
    tagline: 'Design simples com IA para posts, apresentações, currículos, e-books e mídias.',
    bestFor: 'Quem nunca usou Photoshop e quer entregar artes bonitas em minutos.',
    freePlan: 'Sim (plano gratuito muito completo)',
    howToMakeMoney: 'Vender pacotes de artes para redes sociais, cardápios digitais, templates editáveis e capas de e-books.',
    url: 'https://www.canva.com/',
  },
  {
    id: 'notebooklm',
    name: 'Google NotebookLM',
    category: 'design-conteudo',
    tagline: 'Transforma PDFs, livros e anotações em resumos, mapas mentais e podcasts em áudio.',
    bestFor: 'Estudar muito mais rápido, criar roteiros baseados em fontes confiáveis e produzir áudio-resumos.',
    freePlan: 'Sim (100% gratuito)',
    howToMakeMoney: 'Estruturar cursos, roteiros de canais educativos, apostilas e resumos organizados para clientes.',
    url: 'https://notebooklm.google.com/',
    highlight: true,
  },
  {
    id: 'gamma',
    name: 'Gamma',
    category: 'design-conteudo',
    tagline: 'Cria apresentações comerciais e propostas profissionais automaticamente a partir de um texto.',
    bestFor: 'Propostas de orçamento, apresentações de vendas e materiais de aula.',
    freePlan: 'Sim (créditos iniciais gratuitos)',
    howToMakeMoney: 'Vender criação de apresentações comerciais e portfólios prontos para autônomos e empresas.',
    url: 'https://gamma.app/',
  },
];

export function resolveAiToolHref(tool: AiToolEntry): string {
  return tool.affiliateUrl ?? tool.url;
}
