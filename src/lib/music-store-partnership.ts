export const MUSIC_STORE_CONTRACT_VERSION = '2026-12-23';

export const MUSIC_STORE_PORTAL_SIGNATORY = {
  name: 'Nicolas da Costa Santos',
  role: 'Fundador e Responsável Editorial',
  brand: 'Portal NKL',
  email: 'contato@nkloficial.com.br',
  signedDateLabel: '23/12/2026',
  city: 'Brasil',
} as const;

export type MusicStorePlanId =
  | 'affiliate_setup'
  | 'monthly_vitrine'
  | 'monthly_catalogo'
  | 'monthly_completa';

export type MusicStoreBillingModel = 'affiliate' | 'subscription';

export type MusicStorePlan = {
  id: MusicStorePlanId;
  model: MusicStoreBillingModel;
  mode: 'payment' | 'subscription';
  name: string;
  shortName: string;
  badge: string;
  amountCents: number;
  billingLabel: string;
  catalogLimitLabel: string;
  description: string;
  highlights: readonly string[];
  featured?: boolean;
};

export const MUSIC_STORE_PLANS: readonly MusicStorePlan[] = [
  {
    id: 'affiliate_setup',
    model: 'affiliate',
    mode: 'payment',
    name: 'Parceria por Afiliado (Links Próprios)',
    shortName: 'Afiliado',
    badge: 'Taxa única · Sem mensalidade',
    amountCents: 9700,
    billingLabel: 'taxa única de integração',
    catalogLimitLabel: 'Links rastreáveis por item',
    description:
      'Para lojas com programa próprio de afiliados ou links rastreáveis. Sem mensalidade fixa: taxa única de homologação mais comissão acordada por venda confirmada.',
    highlights: [
      'Integração inicial na lista "Comprar em lojas parceiras"',
      'Exibição ao lado de Amazon, Mercado Livre, Shopee e eBay',
      'Sem mensalidade fixa após homologação editorial',
      'Comissão acordada por venda confirmada via link próprio',
    ],
  },
  {
    id: 'monthly_vitrine',
    model: 'subscription',
    mode: 'subscription',
    name: 'Plano Vitrine (Leads Diretos — até 25 itens)',
    shortName: 'Vitrine',
    badge: 'Mensal · Até 25 itens',
    amountCents: 14900,
    billingLabel: '/mês',
    catalogLimitLabel: 'Até 25 itens do catálogo',
    description:
      'Ideal para lojas especializadas e luthiers que desejam receber cliques diretos de músicos em até 25 cordas, arcos ou acessórios selecionados.',
    highlights: [
      'Até 25 itens ativos na lista "Comprar em lojas parceiras"',
      'Direcionamento direto para a página do produto ou atendimento da loja',
      'Sem comissão sobre vendas fechadas na sua loja',
      'Cancelamento livre, sem fidelidade obrigatória',
    ],
  },
  {
    id: 'monthly_catalogo',
    model: 'subscription',
    mode: 'subscription',
    name: 'Plano Catálogo (Leads Diretos — até 100 itens)',
    shortName: 'Catálogo',
    badge: 'Mais escolhido · Até 100 itens',
    amountCents: 29700,
    billingLabel: '/mês',
    catalogLimitLabel: 'Até 100 itens do catálogo',
    description:
      'Pensado para lojas com variedade de encordoamentos e acessórios de cordas friccionadas que buscam presença recorrente nas decisões de compra.',
    highlights: [
      'Até 100 itens ativos na lista "Comprar em lojas parceiras"',
      'Cobertura ampla de encordoamentos, breus e acessórios',
      'Direcionamento direto para sua loja sem intermediação de venda',
      'Cancelamento livre, sem fidelidade obrigatória',
    ],
    featured: true,
  },
  {
    id: 'monthly_completa',
    model: 'subscription',
    mode: 'subscription',
    name: 'Plano Loja Completa (Ilimitado + Destaque nos 9 Mapas)',
    shortName: 'Loja Completa',
    badge: 'Ilimitado · 9 Mapas',
    amountCents: 59700,
    billingLabel: '/mês',
    catalogLimitLabel: 'Catálogo ilimitado',
    description:
      'Presença máxima para operações completas de música, com catálogo ilimitado e destaque editorial na lista de parceiros em todos os 9 mapas de escolha.',
    highlights: [
      'Catálogo ilimitado de itens compatíveis e aprovados',
      'Destaque na lista de lojas parceiras nos 9 Mapas do Portal',
      'Prioridade na fila de atualização de links e revisões',
      'Cancelamento livre, sem fidelidade obrigatória',
    ],
  },
] as const;

export const MUSIC_STORE_PLAN_IDS: readonly MusicStorePlanId[] = MUSIC_STORE_PLANS.map(
  (plan) => plan.id,
);

export const MUSIC_STORE_CONTRACT_CLAUSES = [
  {
    title: '1. Objeto da parceria',
    body: 'O presente instrumento regula a participação da loja parceira na 5ª opção de compra do Portal NKL, identificada como "Comprar em lojas parceiras", exibida lado a lado com as 4 plataformas tradicionais (Amazon, Mercado Livre, Shopee e eBay) no Guia de Cordas e superfícies correlatas de música.',
  },
  {
    title: '2. Modalidades de contratação',
    body: 'A loja poderá optar entre duas modalidades: (a) Parceria por Afiliado (Links Próprios), mediante pagamento único de integração e comissão acordada por venda confirmada, sem mensalidade fixa; ou (b) Assinatura Mensal por Catálogo/Leads Diretos (Vitrine, Catálogo ou Loja Completa), que direciona visitantes diretamente à loja sem cobrança de comissão sobre vendas realizadas.',
  },
  {
    title: '3. Pagamento, recorrência e cancelamento',
    body: 'Os pagamentos são processados de forma segura pela Stripe. Na modalidade de afiliado, a taxa de integração é cobrada uma única vez. Nos planos mensais, a cobrança é recorrente a cada ciclo de 30 dias, sem fidelidade obrigatória, podendo ser cancelada a qualquer momento para o ciclo subsequente. Tarifas bancárias, tributos e estornos seguem as regras do meio de pagamento e da legislação vigente.',
  },
  {
    title: '4. Não exclusividade e lista compartilhada de lojas',
    body: 'A contratação de qualquer plano não confere exclusividade de categoria, marca, modelo de corda, instrumento ou acessório. O Portal NKL mantém uma lista compartilhada: outras lojas de música aprovadas também poderão aparecer simultaneamente quando o usuário clicar em "Comprar em lojas parceiras". A ordem e o destaque respeitam os critérios editoriais e o plano contratado.',
  },
  {
    title: '5. Envio e manutenção de links, preços e disponibilidade',
    body: 'É responsabilidade exclusiva da loja parceira fornecer URLs válidas e seguras (HTTPS), bem como manter preços, descrições, estoque e eventuais links de afiliados atualizados. Links quebrados, desatualizados ou redirecionando para páginas divergentes do item indicado poderão ser ocultados temporariamente até regularização.',
  },
  {
    title: '6. Revisão editorial e padrões de confiança',
    body: 'O pagamento não garante publicação automática. A exibição dos itens ocorre somente após revisão humana pelo Portal NKL. A loja declara atuar de forma regular, fornecer nota fiscal e garantia legal quando aplicável, e compromete-se a não comercializar produtos falsificados, pirateados, contrabandeados ou em desacordo com as leis de defesa do consumidor. O descumprimento autoriza recusa, suspensão ou remoção imediata.',
  },
  {
    title: '7. Métricas e ausência de garantia de volume',
    body: 'O Portal NKL poderá compartilhar métricas agregadas de cliques ou encaminhamentos quando tecnicamente disponíveis. Nenhuma modalidade ou plano constitui promessa ou garantia de volume mínimo de tráfego, leads, vendas, conversões ou faturamento para a loja parceira.',
  },
  {
    title: '8. Propriedade intelectual e licença limitada de exibição',
    body: 'Cada parte permanece titular exclusiva de suas marcas, nomes comerciais, logotipos e materiais originais. Durante a vigência da parceria, a loja concede ao Portal NKL licença não exclusiva, limitada e revogável para exibir seu nome comercial, logotipo, links e informações básicas de catálogo nas páginas destinadas à parceria.',
  },
  {
    title: '9. Privacidade, LGPD e segurança de dados',
    body: 'Ambas as partes comprometem-se a cumprir a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 - LGPD). O Portal NKL trata apenas os dados necessários para faturamento, contato operacional, conformidade contratual e revisão editorial, não sendo responsável pela coleta ou tratamento de dados realizada no site externo da loja após o redirecionamento do usuário.',
  },
  {
    title: '10. Aceite eletrônico, assinatura prévia e foro',
    body: 'Este contrato já se encontra previamente assinado eletronicamente pelo Portal NKL, na pessoa de Nicolas da Costa Santos (Fundador e Responsável Editorial), em 23/12/2026. O preenchimento dos dados da loja, a marcação de aceite explícito (incluindo ciência da cláusula de não exclusividade) e a conclusão do checkout constituem assinatura eletrônica válida da contratante. Aplica-se a legislação brasileira, ficando eleito o foro do domicílio do Portal NKL, salvo disposição legal obrigatória em sentido contrário.',
  },
] as const;

export function formatBrlCents(cents: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(cents / 100);
}

export function getMusicStorePlan(id: string): MusicStorePlan | undefined {
  return MUSIC_STORE_PLANS.find((plan) => plan.id === id);
}
