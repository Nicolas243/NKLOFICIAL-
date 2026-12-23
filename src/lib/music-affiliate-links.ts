import { findPdfAffiliateLinks } from './music-pdf-affiliate-map';

export const AMAZON_BR_TAG = 'nicolassan02d-20';
export const EBAY_CAMPAIGN_ID = '5339144991';

export type StoreKey = 'amazon' | 'mercado_livre' | 'shopee' | 'ebay';

export type MusicStoreLink = {
  store: StoreKey;
  label: string;
  url: string;
  isDirectAffiliate: boolean;
};

const STORE_ORDER: readonly StoreKey[] = ['amazon', 'mercado_livre', 'shopee', 'ebay'];

const STORE_LABELS: Record<StoreKey, string> = {
  amazon: 'Amazon Brasil',
  mercado_livre: 'Mercado Livre',
  shopee: 'Shopee Brasil',
  ebay: 'eBay',
};

function slugifyForMercadoLivre(term: string): string {
  return term
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function isAmazonAffiliate(url: string): boolean {
  const lower = url.toLowerCase();
  return lower.includes('amzn.to/') || lower.includes(`tag=${AMAZON_BR_TAG}`);
}

function isMercadoLivreAffiliate(url: string): boolean {
  const lower = url.toLowerCase();
  return lower.includes('meli.la/') || lower.includes('mercadolivre.com/sec/');
}

function isShopeeAffiliate(url: string): boolean {
  return url.toLowerCase().includes('s.shopee.com.br/');
}

function isEbayAffiliate(url: string): boolean {
  const lower = url.toLowerCase();
  return lower.includes('ebay.us/') || lower.includes(`campid=${EBAY_CAMPAIGN_ID}`);
}

function cleanUrl(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return null;
  return trimmed;
}

const NON_STRING_CATEGORY_GUARD_RE =
  /\b(breu|rosin|cavalete|bridge|espaleira|shoulder\s*rest|queixeira|chinrest|arco|bow|estojo|case|bag|capa|captador|pickup|espigao|endpin|suporte|stand|pedestal|quiver|surdina|mute)\b/i;

const NON_VIOLIN_STRING_GUARD_RE =
  /\b(viola|cello|violoncelo|contrabaixo|double\s*bass|bass|eletrico|electric)\b/i;

export function buildMusicFourStoreLinks(input: {
  name: string;
  searchTerm: string;
  slug: string;
  category?: string;
  allowPdfStringMap?: boolean;
  existingLinks?: Partial<Record<StoreKey, string>> | null;
}): MusicStoreLink[] {
  const existing = input.existingLinks ?? null;
  const safeSearch = input.searchTerm.trim() || input.name.trim();
  const categoryAllowed =
    input.allowPdfStringMap !== undefined
      ? input.allowPdfStringMap
      : !input.category || input.category === 'cordas';
  const searchLooksLikeViolinString =
    categoryAllowed &&
    !NON_STRING_CATEGORY_GUARD_RE.test(safeSearch) &&
    !NON_STRING_CATEGORY_GUARD_RE.test(input.name) &&
    !NON_VIOLIN_STRING_GUARD_RE.test(safeSearch) &&
    !NON_VIOLIN_STRING_GUARD_RE.test(input.name);
  const pdfLinks = searchLooksLikeViolinString ? findPdfAffiliateLinks(input.name) : null;
  const encodedSearch = encodeURIComponent(safeSearch);
  const mlSlug = slugifyForMercadoLivre(safeSearch) || slugifyForMercadoLivre(input.slug);
  const customId = encodeURIComponent((input.slug || safeSearch).slice(0, 40));

  const resolved: Record<StoreKey, MusicStoreLink> = {
    amazon: (() => {
      const candidate = cleanUrl(existing?.amazon);
      if (candidate && isAmazonAffiliate(candidate)) {
        return { store: 'amazon', label: STORE_LABELS.amazon, url: candidate, isDirectAffiliate: true };
      }
      const pdfCandidate = cleanUrl(pdfLinks?.amazon);
      if (pdfCandidate && isAmazonAffiliate(pdfCandidate)) {
        return { store: 'amazon', label: STORE_LABELS.amazon, url: pdfCandidate, isDirectAffiliate: true };
      }
      return {
        store: 'amazon',
        label: STORE_LABELS.amazon,
        url: `https://www.amazon.com.br/s?k=${encodedSearch}&tag=${AMAZON_BR_TAG}&linkCode=ll2`,
        isDirectAffiliate: true,
      };
    })(),

    mercado_livre: (() => {
      const candidate = cleanUrl(existing?.mercado_livre);
      if (candidate && isMercadoLivreAffiliate(candidate)) {
        return { store: 'mercado_livre', label: STORE_LABELS.mercado_livre, url: candidate, isDirectAffiliate: true };
      }
      const pdfCandidate = cleanUrl(pdfLinks?.mercado_livre);
      if (pdfCandidate && isMercadoLivreAffiliate(pdfCandidate)) {
        return { store: 'mercado_livre', label: STORE_LABELS.mercado_livre, url: pdfCandidate, isDirectAffiliate: true };
      }
      return {
        store: 'mercado_livre',
        label: STORE_LABELS.mercado_livre,
        url: `https://lista.mercadolivre.com.br/${mlSlug}`,
        isDirectAffiliate: false,
      };
    })(),

    shopee: (() => {
      const candidate = cleanUrl(existing?.shopee);
      if (candidate && isShopeeAffiliate(candidate)) {
        return { store: 'shopee', label: STORE_LABELS.shopee, url: candidate, isDirectAffiliate: true };
      }
      const pdfCandidate = cleanUrl(pdfLinks?.shopee);
      if (pdfCandidate && isShopeeAffiliate(pdfCandidate)) {
        return { store: 'shopee', label: STORE_LABELS.shopee, url: pdfCandidate, isDirectAffiliate: true };
      }
      return {
        store: 'shopee',
        label: STORE_LABELS.shopee,
        url: `https://shopee.com.br/search?keyword=${encodedSearch}`,
        isDirectAffiliate: false,
      };
    })(),

    ebay: (() => {
      const candidate = cleanUrl(existing?.ebay);
      if (candidate && isEbayAffiliate(candidate)) {
        return { store: 'ebay', label: STORE_LABELS.ebay, url: candidate, isDirectAffiliate: true };
      }
      const pdfCandidate = cleanUrl(pdfLinks?.ebay);
      if (pdfCandidate && isEbayAffiliate(pdfCandidate)) {
        return { store: 'ebay', label: STORE_LABELS.ebay, url: pdfCandidate, isDirectAffiliate: true };
      }
      return {
        store: 'ebay',
        label: STORE_LABELS.ebay,
        url: `https://www.ebay.com/sch/i.html?_nkw=${encodedSearch}&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=${EBAY_CAMPAIGN_ID}&customid=${customId}&toolid=10001&mkevt=1`,
        isDirectAffiliate: true,
      };
    })(),
  };

  return STORE_ORDER.map((store) => resolved[store]);
}
