import fs from 'node:fs';
import path from 'node:path';
import { PDFDocument, PDFName, PDFDict, PDFString, PDFHexString } from 'pdf-lib';

const PDF_PATH = path.resolve('public/NKL/Grafico de Cordas.pdf');
const OUTPUT_PATH = path.resolve('src/lib/music-pdf-affiliate-map.ts');

const AMAZON_BR_TAG = 'nicolassan02d-20';
const EBAY_CAMPAIGN_ID = '5339144991';

function normalizeKey(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['"`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function classifyStore(uri) {
  const lower = uri.toLowerCase();
  if (lower.includes('meli.la/') || lower.includes('mercadolivre')) return 'mercado_livre';
  if (lower.includes('amzn.to/') || lower.includes('amazon.')) return 'amazon';
  if (lower.includes('s.shopee.com.br/') || lower.includes('shopee.com') || lower.includes('collshp.com')) return 'shopee';
  if (lower.includes('ebay.us/') || lower.includes('ebay.com')) return 'ebay';
  return null;
}

function isVerifiedAffiliateUrl(store, uri) {
  const lower = uri.toLowerCase();
  if (store === 'amazon') {
    return lower.includes('amzn.to/') || (lower.includes('amazon.com.br') && lower.includes(`tag=${AMAZON_BR_TAG}`));
  }
  if (store === 'mercado_livre') {
    return lower.includes('meli.la/') || lower.includes('mercadolivre.com/sec/');
  }
  if (store === 'shopee') {
    return lower.includes('s.shopee.com.br/');
  }
  if (store === 'ebay') {
    return lower.includes('ebay.us/') || (lower.includes('ebay.com') && lower.includes(`campid=${EBAY_CAMPAIGN_ID}`));
  }
  return false;
}

function cleanQueryToKey(rawQuery) {
  let cleaned = String(rawQuery || '')
    .replace(/\*/g, ' ')
    .replace(/\+/g, ' ')
    .replace(/\bddadario\b/gi, 'daddario')
    .replace(/\bencordoamento\b/gi, ' ')
    .replace(/\bstrings?\b/gi, ' ')
    .replace(/\bviol(?:in|ino)?\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Preserve Pirastro Violino (which got stripped by the generic violin regex if not guarded)
  if (/\bpirastro\s+violino\b/i.test(String(rawQuery || ''))) {
    cleaned = 'pirastro violino';
  }

  return normalizeKey(cleaned);
}

function identifyCluster(byStore, seenKeys) {
  const ebayUrl = byStore.ebay;
  if (ebayUrl && ebayUrl.includes('_nkw=')) {
    try {
      const parsed = new URL(ebayUrl);
      const rawNkw = parsed.searchParams.get('_nkw') || '';
      const rawCustomId = normalizeKey(parsed.searchParams.get('customid') || '');
      let candidateKey = cleanQueryToKey(rawNkw);

      // Guard known copy-paste discrepancy inside the PDF:
      // cluster with customid=oliv still carries _nkw=pirastro+eudoxa+viol+string.
      if (rawCustomId === 'oliv' && candidateKey === 'pirastro eudoxa') {
        return { key: 'pirastro oliv', skipEbayDueToMismatch: true };
      }

      if (candidateKey.length >= 4 && !seenKeys.has(candidateKey)) {
        return { key: candidateKey, skipEbayDueToMismatch: false };
      }
    } catch {
      // Ignore malformed URLs
    }
  }

  const amazonUrl = byStore.amazon;
  if (amazonUrl && amazonUrl.includes('k=')) {
    try {
      const parsed = new URL(amazonUrl);
      const candidateKey = cleanQueryToKey(parsed.searchParams.get('k') || '');
      if (candidateKey.length >= 4 && !seenKeys.has(candidateKey)) {
        return { key: candidateKey, skipEbayDueToMismatch: false };
      }
    } catch {
      // Ignore malformed URLs
    }
  }

  const shopeeUrl = byStore.shopee;
  if (shopeeUrl && shopeeUrl.includes('keyword=')) {
    try {
      const parsed = new URL(shopeeUrl);
      const candidateKey = cleanQueryToKey(parsed.searchParams.get('keyword') || '');
      if (candidateKey.length >= 4 && !seenKeys.has(candidateKey)) {
        return { key: candidateKey, skipEbayDueToMismatch: false };
      }
    } catch {
      // Ignore malformed URLs
    }
  }

  return null;
}

function escapeString(value) {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

async function main() {
  if (!fs.existsSync(PDF_PATH)) {
    throw new Error(`PDF not found at ${PDF_PATH}`);
  }

  const bytes = fs.readFileSync(PDF_PATH);
  const doc = await PDFDocument.load(bytes);
  const page = doc.getPage(0);
  const annotsObj = page.node.Annots();
  if (!annotsObj) {
    throw new Error('No annotations found on page 0');
  }

  const annots = annotsObj.asArray();
  const storeItems = [];
  let totalLinkAnnotations = 0;

  for (let i = 0; i < annots.length; i++) {
    const obj = doc.context.lookup(annots[i]);
    if (!(obj instanceof PDFDict)) continue;

    const subtype = obj.get(PDFName.of('Subtype'))?.toString();
    if (subtype !== '/Link') continue;
    totalLinkAnnotations++;

    const rectObj = obj.get(PDFName.of('Rect'));
    const rect = rectObj ? doc.context.lookup(rectObj).asArray().map((n) => n.asNumber()) : null;
    const actionObj = obj.get(PDFName.of('A'));
    let uri = null;
    if (actionObj) {
      const action = doc.context.lookup(actionObj);
      if (action instanceof PDFDict) {
        const uriObj = action.get(PDFName.of('URI'));
        if (uriObj instanceof PDFString || uriObj instanceof PDFHexString) {
          uri = uriObj.decodeText();
        }
      }
    }

    if (!uri || !rect) continue;
    if (uri.includes('forms.gle') || uri.includes('nkloficial.com.br')) continue;

    const store = classifyStore(uri);
    if (!store) continue;

    storeItems.push({ index: i, store, rect, uri });
  }

  const clusters = [];
  for (let i = 0; i < storeItems.length; i += 4) {
    const group = storeItems.slice(i, i + 4);
    if (group.length === 0) continue;
    const minX = Math.min(...group.map((g) => g.rect[0]));
    const maxX = Math.max(...group.map((g) => g.rect[2]));
    const minY = Math.min(...group.map((g) => g.rect[1]));
    const maxY = Math.max(...group.map((g) => g.rect[3]));
    const spanX = maxX - minX;
    const spanY = maxY - minY;
    if (spanX > 20 || spanY > 20) {
      console.warn(`Cluster ${clusters.length + 1} has unexpected span ${spanX.toFixed(1)}x${spanY.toFixed(1)}`);
    }

    const byStore = {};
    for (const item of group) {
      byStore[item.store] = item.uri;
    }
    clusters.push({
      clusterNumber: clusters.length + 1,
      center: {
        x: Number(((minX + maxX) / 2).toFixed(1)),
        y: Number(((minY + maxY) / 2).toFixed(1)),
      },
      byStore,
    });
  }

  const affiliateMap = {};
  const seenKeys = new Set();
  const unidentifiedClusters = [];
  let verifiedLinkCount = 0;
  let skippedUnverifiedCount = 0;

  for (const cluster of clusters) {
    const identity = identifyCluster(cluster.byStore, seenKeys);
    if (!identity) {
      unidentifiedClusters.push(cluster.clusterNumber);
      continue;
    }

    const { key, skipEbayDueToMismatch } = identity;
    seenKeys.add(key);

    const entry = {};
    for (const store of ['amazon', 'mercado_livre', 'shopee', 'ebay']) {
      const url = cluster.byStore[store];
      if (!url) continue;
      if (store === 'ebay' && skipEbayDueToMismatch) {
        skippedUnverifiedCount++;
        continue;
      }
      if (isVerifiedAffiliateUrl(store, url)) {
        entry[store] = url;
        verifiedLinkCount++;
      } else {
        skippedUnverifiedCount++;
      }
    }

    if (Object.keys(entry).length > 0) {
      affiliateMap[key] = entry;
    }
  }

  const sortedKeys = Object.keys(affiliateMap).sort();
  const mapLines = sortedKeys.map((key) => {
    const entry = affiliateMap[key];
    const pairs = ['amazon', 'mercado_livre', 'shopee', 'ebay']
      .filter((store) => Boolean(entry[store]))
      .map((store) => `    ${store}: '${escapeString(entry[store])}',`);
    return `  '${escapeString(key)}': {\n${pairs.join('\n')}\n  },`;
  });

  const fileContent = `// AUTO-GENERATED by scripts/extract-music-pdf-links.mjs
// Source: public/NKL/Grafico de Cordas.pdf
// Do not edit manually; re-run: node scripts/extract-music-pdf-links.mjs

import type { StoreKey } from './music-affiliate-links';

export const MUSIC_PDF_EXTRACTION_STATS = {
  totalLinkAnnotations: ${totalLinkAnnotations},
  storeLinkAnnotations: ${storeItems.length},
  totalClusters: ${clusters.length},
  identifiedClusters: ${sortedKeys.length},
  unidentifiedClusters: ${unidentifiedClusters.length},
  verifiedAffiliateLinks: ${verifiedLinkCount},
  skippedUnverifiedLinks: ${skippedUnverifiedCount},
} as const;

export const MUSIC_PDF_AFFILIATE_MAP: Record<string, Partial<Record<StoreKey, string>>> = {
${mapLines.join('\n')}
};

const NORMALIZED_PDF_KEYS = Object.keys(MUSIC_PDF_AFFILIATE_MAP).sort((a, b) => b.length - a.length);

export function normalizeMusicLookupKey(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .toLowerCase()
    .replace(/['"\`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\\s+/g, ' ');
}

function containsWholePhrase(haystack: string, needle: string): boolean {
  if (needle.length < 4) return false;
  return (\` \${haystack} \`).includes(\` \${needle} \`);
}

const NON_VIOLIN_PDF_GUARD_RE =
  /\\b(viola|cello|violoncelo|contrabaixo|double bass|bass|eletrico|electric|breu|rosin|cavalete|bridge|arco|bow|captador|pickup|espaleira|shoulder rest|surdina|mute)\\b/;

export function findPdfAffiliateLinks(name: string): Partial<Record<StoreKey, string>> | null {
  const normalized = normalizeMusicLookupKey(name);
  if (!normalized || normalized.length < 4) return null;
  if (NON_VIOLIN_PDF_GUARD_RE.test(normalized)) return null;

  const exact = MUSIC_PDF_AFFILIATE_MAP[normalized];
  if (exact) return exact;

  // Match longest verified key on whole-word boundaries to prevent false positives
  // (for example, "thomastik dynamo solo" beats "thomastik dynamo").
  for (const key of NORMALIZED_PDF_KEYS) {
    if (containsWholePhrase(normalized, key)) {
      return MUSIC_PDF_AFFILIATE_MAP[key];
    }
  }

  return null;
}
`;

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, fileContent, 'utf8');

  console.log('PDF extraction complete:');
  console.log(JSON.stringify({
    totalLinkAnnotations,
    storeLinkAnnotations: storeItems.length,
    totalClusters: clusters.length,
    identifiedClusters: sortedKeys.length,
    unidentifiedClusters: unidentifiedClusters.length,
    verifiedAffiliateLinks: verifiedLinkCount,
    skippedUnverifiedLinks: skippedUnverifiedCount,
    keys: sortedKeys,
  }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
