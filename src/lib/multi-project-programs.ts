import { enforceMaxSevenWords } from './micro1-opportunities';

export type CompactProjectItem = {
  id: string;
  summaryPtBr: string;
  payLabel: string;
  href: string;
  trackingId: string;
  subid?: string;
  shareUrl?: string;
};

export type AdminSubProjectItem = {
  id: string;
  summaryPtBr: string;
  payLabel: string;
  href: string;
  trackingId?: string;
  subid?: string;
  shareUrl?: string;
};

export type AdminSubProjectsConfig = {
  heading: string;
  cardHint: string;
  items: AdminSubProjectItem[];
};

export type PlatformChoice = {
  id: string;
  label: string;
  summaryPtBr: string;
  payLabel: string;
  href: string;
  trackingId: string;
};

export type MultiProjectGroup = {
  heading: string;
  cardHint: string;
  items: readonly CompactProjectItem[];
};

const ALIGNERR_CODING_URL =
  'https://app.alignerr.com/signin?referral-code=5b904321-66d0-4369-bf89-5b230408747a&program=b7f918c0-4ef7-11f1-9dec-3d76718b1a77&referralJobId=f4b9a0e2-e6c2-4388-b01d-b7655b313d9b';
const ALIGNERR_BASE_URL =
  'https://app.alignerr.com/signin?referral-code=5b904321-66d0-4369-bf89-5b230408747a';

const RAW_MULTI_PROJECT_GROUPS: Record<string, MultiProjectGroup> = {
  aligner: {
    heading: 'Projetos e frentes disponíveis na Alligner',
    cardHint: 'Vários projetos e especialidades disponíveis',
    items: [
      {
        id: 'aligner-coding',
        summaryPtBr: 'Programar e revisar agentes de inteligência artificial',
        payLabel: 'US$ 30–80/hora',
        href: ALIGNERR_CODING_URL,
        trackingId: 'aligner-agentic-coding',
        shareUrl: ALIGNERR_CODING_URL,
      },
      {
        id: 'aligner-pt',
        summaryPtBr: 'Avaliar textos e respostas em português',
        payLabel: 'US$ 15–40/hora',
        href: ALIGNERR_BASE_URL,
        trackingId: 'aligner-portugues',
        shareUrl: ALIGNERR_BASE_URL,
      },
      {
        id: 'aligner-audio',
        summaryPtBr: 'Gravar áudios e validar pronúncia natural',
        payLabel: 'US$ 15–35/hora',
        href: ALIGNERR_BASE_URL,
        trackingId: 'aligner-audio',
        shareUrl: ALIGNERR_BASE_URL,
      },
      {
        id: 'aligner-finance',
        summaryPtBr: 'Revisar finanças, lógica e cálculos técnicos',
        payLabel: 'US$ 25–60/hora',
        href: ALIGNERR_BASE_URL,
        trackingId: 'aligner-financas',
        shareUrl: ALIGNERR_BASE_URL,
      },
    ],
  },
  'marketplaces-afiliados': {
    heading: '10 marketplaces para divulgar como afiliado',
    cardHint: '10 programas de afiliados reunidos aqui',
    items: [
      {
        id: 'mkt-ml',
        summaryPtBr: 'Indicar produtos com comissão no Mercado Livre',
        payLabel: 'Até 16% por venda',
        href: 'https://www.mercadolivre.com.br/l/afiliados-home',
        trackingId: 'marketplace-mercado-livre',
      },
      {
        id: 'mkt-shopee',
        summaryPtBr: 'Compartilhar ofertas diárias pela Shopee Afiliados',
        payLabel: 'Até 14% por pedido',
        href: 'https://affiliate.shopee.com.br/',
        trackingId: 'marketplace-shopee',
      },
      {
        id: 'mkt-amazon',
        summaryPtBr: 'Recomendar livros e produtos na Amazon Associados',
        payLabel: 'Até 15% por venda',
        href: 'https://associados.amazon.com.br/',
        trackingId: 'marketplace-amazon-associados',
      },
      {
        id: 'mkt-magalu',
        summaryPtBr: 'Montar vitrine própria no Influenciador Magalu',
        payLabel: 'Até 12% por venda',
        href: 'https://www.magazinevoce.com.br/',
        trackingId: 'marketplace-influenciador-magalu',
      },
      {
        id: 'mkt-aliexpress',
        summaryPtBr: 'Indicar importados e eletrônicos pelo AliExpress',
        payLabel: 'Até 9% por venda',
        href: 'https://portals.aliexpress.com/',
        trackingId: 'marketplace-aliexpress-portals',
      },
      {
        id: 'mkt-shein',
        summaryPtBr: 'Divulgar moda e achados pela Shein Afiliados',
        payLabel: '10% a 20% por pedido',
        href: 'https://affiliate.shein.com/',
        trackingId: 'marketplace-shein',
      },
      {
        id: 'mkt-ebay',
        summaryPtBr: 'Indicar itens globais pelo eBay Partner Network',
        payLabel: 'Comissão em USD',
        href: 'https://partnernetwork.ebay.com/',
        trackingId: 'marketplace-ebay-partner-network',
      },
      {
        id: 'mkt-temu',
        summaryPtBr: 'Divulgar ofertas internacionais como afiliado Temu',
        payLabel: 'Até 20% + bônus',
        href: 'https://www.temu.com/affiliate_recruit.html',
        trackingId: 'marketplace-temu',
      },
      {
        id: 'mkt-etsy',
        summaryPtBr: 'Indicar templates e artesanato na Etsy Affiliates',
        payLabel: '4% em dólar',
        href: 'https://www.etsy.com/affiliates',
        trackingId: 'marketplace-etsy-affiliates',
      },
      {
        id: 'mkt-walmart',
        summaryPtBr: 'Promover ofertas norte-americanas pelo Walmart Affiliates',
        payLabel: 'Até 4% em USD',
        href: 'https://affiliates.walmart.com/',
        trackingId: 'marketplace-walmart-affiliates',
      },
    ],
  },
  'serp-raters-welocalize-telus': {
    heading: 'Frentes disponíveis de avaliação de busca',
    cardHint: '2 plataformas globais reunidas neste guia',
    items: [
      {
        id: 'serp-welocalize',
        summaryPtBr: 'Avaliar resultados de busca na Welocalize',
        payLabel: 'US$ 12–18/hora',
        href: 'https://jobs-lever-co.translate.goog/weloglobal?department=Welocalize&_x_tr_sl=en&_x_tr_tl=pt&_x_tr_hl=pt-BR',
        trackingId: 'serp-welocalize',
      },
      {
        id: 'serp-telus',
        summaryPtBr: 'Classificar anúncios e mapas na TELUS Digital',
        payLabel: 'US$ 12–16/hora',
        href: 'https://www.telusdigital.com/careers',
        trackingId: 'serp-telus',
      },
    ],
  },
  'entrevistas-b2b-respondent-user-interviews': {
    heading: 'Projetos e indicações na Respondent e User Interviews',
    cardHint: '3 frentes de entrevistas B2B com bônus em dólar',
    items: [
      {
        id: 'b2b-respondent-cadastro',
        summaryPtBr: 'Criar conta Respondent e ganhar em entrevistas',
        payLabel: 'US$ 50–250/sessão (+US$ 20 ind.)',
        href: 'https://app.respondent.io/r/nicolasdacostasantos-2c913982c86d',
        trackingId: 'b2b-respondent-referral',
        shareUrl: 'https://app.respondent.io/r/nicolasdacostasantos-2c913982c86d',
      },
      {
        id: 'b2b-respondent-projetos',
        summaryPtBr: 'Ver projetos abertos com indicação na Respondent',
        payLabel: 'Bônus US$ 50/projeto',
        href: 'https://app.respondent.io/next/participants/projects/',
        trackingId: 'b2b-respondent-projects',
        shareUrl: 'https://app.respondent.io/next/participants/projects/',
      },
      {
        id: 'b2b-user-interviews',
        summaryPtBr: 'Responder pesquisas de produto na User Interviews',
        payLabel: 'US$ 40–150/estudo',
        href: 'https://www.userinterviews.com/r/jqjtgqamg',
        trackingId: 'b2b-user-interviews',
        shareUrl: 'https://www.userinterviews.com/r/jqjtgqamg',
      },
    ],
  },
  'producao-videos-ia': {
    heading: 'Plataformas para produzir vídeos com IA',
    cardHint: '4 ferramentas líderes de vídeo com IA',
    items: [
      {
        id: 'video-ia-higgsfield',
        summaryPtBr: 'Gerar vídeos cinematográficos com IA na Higgsfield',
        payLabel: 'R$ 400–3.000+/mês',
        href: 'https://higgsfield.ai?fpr=nicolas-02403d',
        trackingId: 'video-ia-higgsfield',
        shareUrl: 'https://higgsfield.ai?fpr=nicolas-02403d',
      },
      {
        id: 'video-ia-heygen',
        summaryPtBr: 'Criar avatares e vídeos comerciais na HeyGen',
        payLabel: 'R$ 500–3.000+/mês',
        href: 'https://www.heygen.com/',
        trackingId: 'video-ia-heygen',
      },
      {
        id: 'video-ia-elevenlabs',
        summaryPtBr: 'Produzir narrações realistas em PT-BR na ElevenLabs',
        payLabel: 'Áudio profissional IA',
        href: 'https://elevenlabs.io/',
        trackingId: 'video-ia-elevenlabs',
      },
      {
        id: 'video-ia-runway',
        summaryPtBr: 'Animar cenas e comerciais curtos na Runway',
        payLabel: 'R$ 400–2.500+/mês',
        href: 'https://runwayml.com/',
        trackingId: 'video-ia-runway',
      },
    ],
  },
  'micro-saas-vibe-coding': {
    heading: 'Ferramentas para criar sites e Micro-SaaS',
    cardHint: '3 plataformas de criação com IA',
    items: [
      {
        id: 'vibe-lovable',
        summaryPtBr: 'Criar sites e apps completos na Lovable',
        payLabel: 'R$ 800–5.000+/mês',
        href: 'https://lovable.dev/',
        trackingId: 'vibe-lovable',
      },
      {
        id: 'vibe-replit',
        summaryPtBr: 'Desenvolver e publicar micro-apps no Replit',
        payLabel: 'R$ 800–4.000+/mês',
        href: 'https://replit.com/',
        trackingId: 'vibe-replit',
      },
      {
        id: 'vibe-emergent',
        summaryPtBr: 'Prototipar soluções sob medida com Claude Code',
        payLabel: 'Projetos sob demanda',
        href: 'https://claude.ai/',
        trackingId: 'vibe-claude',
      },
    ],
  },
  'afiliados-b2b-tubebuddy-make': {
    heading: 'Programas B2B com comissão recorrente',
    cardHint: '2 programas B2B em dólar reunidos',
    items: [
      {
        id: 'b2b-tubebuddy',
        summaryPtBr: 'Indicar ferramenta para criadores no TubeBuddy',
        payLabel: 'Até 30% recorrente',
        href: 'https://www.tubebuddy.com/pricing?a=NICOLASSANTOSNKL',
        trackingId: 'b2b-tubebuddy',
        shareUrl: 'https://www.tubebuddy.com/pricing?a=NICOLASSANTOSNKL',
      },
      {
        id: 'b2b-make',
        summaryPtBr: 'Receber comissão recorrente indicando automações Make',
        payLabel: '35% por 12 meses',
        href: 'https://www.make.com/en/register?pc=nkloficial',
        trackingId: 'b2b-make',
      },
    ],
  },
  'monetizacao-atencao-web': {
    heading: 'Canais de apoio e atenção web',
    cardHint: '2 plataformas de monetização reunidas',
    items: [
      {
        id: 'web-brave',
        summaryPtBr: 'Receber contribuições de leitores no Brave Creators',
        payLabel: 'Tokens BAT/USD',
        href: 'https://creators.brave.com/',
        trackingId: 'web-brave-creators',
      },
      {
        id: 'web-bmac',
        summaryPtBr: 'Receber apoios e cafés no Buy Me a Coffee',
        payLabel: 'US$ 5–50+ por apoio',
        href: 'https://www.buymeacoffee.com/invite/ni2co3san9c',
        trackingId: 'web-buy-me-a-coffee',
      },
    ],
  },
  'comunidades-pagas-skool-systeme': {
    heading: 'Plataformas para comunidades e funis',
    cardHint: '2 plataformas de assinatura reunidas',
    items: [
      {
        id: 'comm-skool',
        summaryPtBr: 'Criar comunidade recorrente e indicar na Skool',
        payLabel: '40% recorrente USD',
        href: 'https://www.skool.com/signup?ref=6cfc923b63144db09dd50c1e39b69853',
        trackingId: 'comm-skool',
        shareUrl: 'https://www.skool.com/signup?ref=6cfc923b63144db09dd50c1e39b69853',
      },
      {
        id: 'comm-systeme',
        summaryPtBr: 'Montar funis e afiliados na Systeme.io',
        payLabel: '60% recorrente USD',
        href: 'https://systeme.io/',
        trackingId: 'comm-systeme',
      },
    ],
  },
  'printful-print-on-demand': {
    heading: 'Fornecedores globais sem estoque',
    cardHint: '2 plataformas de impressão sob demanda',
    items: [
      {
        id: 'pod-printful',
        summaryPtBr: 'Vender camisetas e itens autorais na Printful',
        payLabel: 'US$ 100–1.200/mês',
        href: 'https://www.printful.com/give-5-get-5/YAW807',
        trackingId: 'pod-printful',
        shareUrl: 'https://www.printful.com/give-5-get-5/YAW807',
      },
      {
        id: 'pod-printify',
        summaryPtBr: 'Escolher gráficas globais integradas na Printify',
        payLabel: 'US$ 100–1.200/mês',
        href: 'https://printify.com/',
        trackingId: 'pod-printify',
      },
    ],
  },
  'loja-templates-etsy-gumroad': {
    heading: 'Vitrines para templates e arquivos digitais',
    cardHint: '2 lojas globais para produtos digitais',
    items: [
      {
        id: 'tpl-gumroad',
        summaryPtBr: 'Vender planilhas, guias e Notion no Gumroad',
        payLabel: 'R$ 200–2.000+/mês',
        href: 'https://gumroad.com/',
        trackingId: 'tpl-gumroad',
      },
      {
        id: 'tpl-etsy',
        summaryPtBr: 'Publicar planners e templates digitais na Etsy',
        payLabel: 'US$ 50–800+/mês',
        href: 'https://www.etsy.com/',
        trackingId: 'tpl-etsy',
      },
    ],
  },
  'learn-to-earn-bolsas-digitais': {
    heading: 'Desafios abertos de estudo remunerado',
    cardHint: '2 plataformas de desafios e prêmios',
    items: [
      {
        id: 'l2e-kaggle',
        summaryPtBr: 'Disputar desafios práticos de dados no Kaggle',
        payLabel: 'Prêmios em USD',
        href: 'https://www.kaggle.com/competitions',
        trackingId: 'l2e-kaggle',
      },
      {
        id: 'l2e-hackerone',
        summaryPtBr: 'Reportar falhas de segurança na HackerOne',
        payLabel: 'US$ 25–1.000+',
        href: 'https://www.hackerone.com/',
        trackingId: 'l2e-hackerone',
      },
    ],
  },
  mercor: {
    heading: 'Frentes de projetos remotos na Mercor',
    cardHint: '4 frentes remotas em dólar para IA',
    items: [
      {
        id: 'mercor-generalista',
        summaryPtBr: 'Avaliar respostas e prompts de IA',
        payLabel: 'US$ 20–50/hora',
        href: 'https://t.mercor.com/uyTVFs',
        trackingId: 'mercor-generalista',
        shareUrl: 'https://t.mercor.com/uyTVFs',
      },
      {
        id: 'mercor-audio',
        summaryPtBr: 'Gravar e revisar áudios para IA',
        payLabel: 'US$ 20–45/hora',
        href: 'https://t.mercor.com/uyTVFs',
        trackingId: 'mercor-audio',
        shareUrl: 'https://t.mercor.com/uyTVFs',
      },
      {
        id: 'mercor-codigo',
        summaryPtBr: 'Revisar código e agentes de IA',
        payLabel: 'US$ 50–120/hora',
        href: 'https://t.mercor.com/uyTVFs',
        trackingId: 'mercor-codigo',
        shareUrl: 'https://t.mercor.com/uyTVFs',
      },
      {
        id: 'mercor-especialista',
        summaryPtBr: 'Projetos em direito, finanças e saúde',
        payLabel: 'US$ 60–120+/hora',
        href: 'https://t.mercor.com/uyTVFs',
        trackingId: 'mercor-especialista',
        shareUrl: 'https://t.mercor.com/uyTVFs',
      },
    ],
  },
  'clipping-videos-remunerado': {
    heading: 'Plataformas reais de clipping e cortes',
    cardHint: '3 plataformas para ganhar por views',
    items: [
      {
        id: 'clip-whop',
        summaryPtBr: 'Campanhas pagas por views na Whop',
        payLabel: 'US$ 1–5 / 1k views',
        href: 'https://whop.com/c/content-rewards/?a=nicolassantos3555',
        trackingId: 'clip-whop',
      },
      {
        id: 'clip-clipped',
        summaryPtBr: 'Cortes de criadores na Clipped.gg',
        payLabel: 'Por 1.000 views',
        href: 'https://clipped.gg/',
        trackingId: 'clip-clipped',
      },
      {
        id: 'clip-opusclip',
        summaryPtBr: 'Recortar vídeos longos rápido com OpusClip',
        payLabel: 'Ferramenta de IA',
        href: 'https://opus.pro/?via=nicolasf5',
        trackingId: 'clip-opusclip',
      },
    ],
  },
};

const PLATFORM_CHOICE_LABELS: Record<string, string> = {
  'mkt-ml': 'Mercado Livre',
  'mkt-shopee': 'Shopee',
  'mkt-amazon': 'Amazon Associados',
  'mkt-magalu': 'Influenciador Magalu',
  'mkt-aliexpress': 'AliExpress',
  'mkt-shein': 'Shein',
  'mkt-ebay': 'eBay Partner Network',
  'mkt-temu': 'Temu',
  'mkt-etsy': 'Etsy Affiliates',
  'mkt-walmart': 'Walmart Affiliates',
  'serp-welocalize': 'Welocalize',
  'serp-telus': 'TELUS Digital',
  'b2b-respondent-cadastro': 'Respondent',
  'b2b-respondent-projetos': 'Respondent (Projetos)',
  'b2b-user-interviews': 'User Interviews',
  'video-ia-higgsfield': 'Higgsfield',
  'video-ia-heygen': 'HeyGen',
  'video-ia-elevenlabs': 'ElevenLabs',
  'video-ia-runway': 'Runway',
  'vibe-lovable': 'Lovable',
  'vibe-replit': 'Replit',
  'vibe-emergent': 'Claude Code',
  'b2b-tubebuddy': 'TubeBuddy',
  'b2b-make': 'Make',
  'web-brave': 'Brave Creators',
  'web-bmac': 'Buy Me a Coffee',
  'comm-skool': 'Skool',
  'comm-systeme': 'Systeme.io',
  'pod-printful': 'Printful',
  'pod-printify': 'Printify',
  'tpl-gumroad': 'Gumroad',
  'tpl-etsy': 'Etsy',
  'l2e-kaggle': 'Kaggle',
  'l2e-hackerone': 'HackerOne',
  'clip-whop': 'Whop',
  'clip-clipped': 'Clipped.gg',
  'clip-opusclip': 'OpusClip',
};

function normalizeChoiceOriginPath(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    return `${parsed.origin.toLowerCase()}${parsed.pathname.replace(/\/+$/u, '').toLowerCase()}`;
  } catch {
    return rawUrl.trim().toLowerCase();
  }
}

function derivePlatformLabel(item: CompactProjectItem): string {
  const mapped = PLATFORM_CHOICE_LABELS[item.id];
  if (mapped) return mapped;
  try {
    const host = new URL(item.href).hostname.replace(/^www\./iu, '');
    const base = host.split('.')[0] ?? item.id;
    return base.charAt(0).toUpperCase() + base.slice(1);
  } catch {
    return item.id;
  }
}

export function buildSubProjectGoUrl(
  slug: string,
  subProjectId: string,
  placement = 'subprojeto',
): string {
  return `/api/programs/go/${encodeURIComponent(slug)}?subproject=${encodeURIComponent(subProjectId)}&placement=${encodeURIComponent(placement)}`;
}

export function getDefaultSubProjectsForAdmin(slug: string): AdminSubProjectsConfig {
  const group = RAW_MULTI_PROJECT_GROUPS[slug];
  if (!group) {
    return { heading: '', cardHint: '', items: [] };
  }
  return {
    heading: group.heading,
    cardHint: group.cardHint,
    items: group.items.map((item) => ({
      id: item.id,
      summaryPtBr: item.summaryPtBr,
      payLabel: item.payLabel,
      href: item.href,
      trackingId: item.trackingId,
      subid: item.subid ?? item.trackingId ?? item.id,
      shareUrl: item.shareUrl ?? item.href,
    })),
  };
}

export function resolveEffectiveMultiProjectGroup(
  slug: string,
  dbConfig?: AdminSubProjectsConfig | null,
): MultiProjectGroup | null {
  if (dbConfig && Array.isArray(dbConfig.items) && dbConfig.items.length > 0) {
    const fallbackGroup = RAW_MULTI_PROJECT_GROUPS[slug];
    const normalizedItems: CompactProjectItem[] = [];

    for (let index = 0; index < dbConfig.items.length; index += 1) {
      const rawItem = dbConfig.items[index];
      const href = typeof rawItem?.href === 'string' ? rawItem.href.trim() : '';
      const summary = typeof rawItem?.summaryPtBr === 'string' ? rawItem.summaryPtBr.trim() : '';
      const payLabel = typeof rawItem?.payLabel === 'string' ? rawItem.payLabel.trim() : '';
      if (!href || !summary) continue;

      const id = (typeof rawItem.id === 'string' && rawItem.id.trim())
        ? rawItem.id.trim()
        : `${slug}-sub-${index + 1}`;
      const trackingId = (typeof rawItem.trackingId === 'string' && rawItem.trackingId.trim())
        ? rawItem.trackingId.trim()
        : id;
      const subid = typeof rawItem.subid === 'string' && rawItem.subid.trim()
        ? rawItem.subid.trim()
        : undefined;
      const shareUrl = typeof rawItem.shareUrl === 'string' && rawItem.shareUrl.trim()
        ? rawItem.shareUrl.trim()
        : href;

      normalizedItems.push({
        id,
        summaryPtBr: enforceMaxSevenWords(summary),
        payLabel: payLabel || 'Consulte valores',
        href,
        trackingId,
        ...(subid ? { subid } : {}),
        shareUrl,
      });
    }

    if (normalizedItems.length > 0) {
      return {
        heading: dbConfig.heading?.trim() || fallbackGroup?.heading || 'Projetos e frentes disponíveis',
        cardHint:
          dbConfig.cardHint?.trim()
          || fallbackGroup?.cardHint
          || `${normalizedItems.length} ${normalizedItems.length === 1 ? 'frente disponível' : 'frentes disponíveis'}`,
        items: normalizedItems,
      };
    }
  }

  const group = RAW_MULTI_PROJECT_GROUPS[slug];
  if (!group) return null;
  return {
    ...group,
    items: group.items.map((item) => ({
      ...item,
      summaryPtBr: enforceMaxSevenWords(item.summaryPtBr),
    })),
  };
}

export function getMultiPlatformChoices(
  slug: string,
  dbConfig?: AdminSubProjectsConfig | null,
): PlatformChoice[] {
  const group = resolveEffectiveMultiProjectGroup(slug, dbConfig);
  if (!group) return [];
  const distinctTargets = new Set(group.items.map((item) => normalizeChoiceOriginPath(item.href)));
  if (distinctTargets.size < 2) return [];
  return group.items.map((item) => ({
    id: item.id,
    label: derivePlatformLabel(item),
    summaryPtBr: enforceMaxSevenWords(item.summaryPtBr),
    payLabel: item.payLabel,
    href: item.href,
    trackingId: item.trackingId,
  }));
}

export function buildPtBrTranslateUrl(rawUrl: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return null;
  }
  const hostname = parsed.hostname.toLowerCase();
  const pathname = parsed.pathname.toLowerCase();
  if (
    hostname === 'translate.google.com'
    || hostname.endsWith('.translate.goog')
    || hostname.endsWith('.com.br')
    || pathname.includes('/pt-br')
    || pathname.includes('/pt_br')
    || pathname.includes('/pt/')
    || pathname === '/pt'
  ) {
    return null;
  }
  return `https://translate.google.com/translate?sl=auto&tl=pt&u=${encodeURIComponent(rawUrl)}`;
}

export function getMultiProjectGroup(slug: string): MultiProjectGroup | null {
  return resolveEffectiveMultiProjectGroup(slug);
}

export function getMultiProjectCardHint(
  slug: string,
  micro1Count = 0,
  dbConfig?: AdminSubProjectsConfig | null,
): string | null {
  if (slug === 'micro1') {
    return micro1Count > 0
      ? `${micro1Count} serviços e projetos em várias áreas`
      : 'Vários serviços e projetos em várias áreas';
  }
  if (dbConfig && Array.isArray(dbConfig.items) && dbConfig.items.length > 0) {
    return dbConfig.cardHint?.trim()
      || RAW_MULTI_PROJECT_GROUPS[slug]?.cardHint
      || `${dbConfig.items.length} ${dbConfig.items.length === 1 ? 'frente disponível' : 'frentes disponíveis'}`;
  }
  return RAW_MULTI_PROJECT_GROUPS[slug]?.cardHint ?? null;
}
