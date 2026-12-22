import 'dotenv/config';
import { config as loadEnv } from 'dotenv';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import postgres from 'postgres';
import {
  BRIDGE_CHART_ITEMS,
  EQUIPMENT_CHART_ITEMS,
  NON_VIOLIN_STRINGS,
  ROSIN_CHART_ITEMS,
  parseViolinCatalogToChartItems,
  type SoundChartItem,
} from '../src/lib/music-sound-charts-data';

loadEnv({ path: path.join(process.cwd(), '.env.local'), quiet: true });

type RawStringRow = {
  id: string;
  name: string;
  real_price: string | number | null;
  price_min: string | number | null;
  price_max: string | number | null;
  core_material: string | null;
  sound_color: string | null;
  projection: string | null;
  quality_level: string | null;
  response_speed: string | null;
  durability: string | null;
  climate_sensitivity: string | null;
  affiliate_links: Record<string, string> | null;
};

type MissingLinkEntry = {
  id: string;
  name: string;
  brand: string;
  tab: string;
  instrument: string;
  priority: 1 | 2 | 3;
  mercadoLivreSearchUrl?: string;
  shopeeSearchUrl?: string;
};

function toMissingEntry(item: SoundChartItem, priority: 1 | 2 | 3): MissingLinkEntry | null {
  const ml = item.stores.find((s) => s.store === 'mercado_livre');
  const sh = item.stores.find((s) => s.store === 'shopee');
  const needMl = Boolean(ml && !ml.isDirectAffiliate);
  const needSh = Boolean(sh && !sh.isDirectAffiliate);
  if (!needMl && !needSh) return null;
  return {
    id: item.id,
    name: item.name,
    brand: item.brand,
    tab: item.tab,
    instrument: item.instrument,
    priority,
    ...(needMl && ml ? { mercadoLivreSearchUrl: ml.url } : {}),
    ...(needSh && sh ? { shopeeSearchUrl: sh.url } : {}),
  };
}

async function main(): Promise<void> {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) throw new Error('DATABASE_URL missing');

  const sql = postgres(databaseUrl, { prepare: false, fetch_types: false, connect_timeout: 20 });
  let violinItems: SoundChartItem[] = [];
  try {
    const rows = await sql<RawStringRow[]>`
      SELECT id, name, real_price, price_min, price_max, core_material, sound_color,
             projection, quality_level, response_speed, durability, climate_sensitivity,
             affiliate_links
      FROM public.strings_catalog
      ORDER BY name ASC
    `;
    violinItems = parseViolinCatalogToChartItems(
      rows.map((r) => ({
        id: r.id,
        name: r.name,
        realPrice: r.real_price,
        priceMin: r.price_min,
        priceMax: r.price_max,
        coreMaterial: r.core_material,
        soundColor: r.sound_color,
        projection: r.projection,
        qualityLevel: r.quality_level,
        responseSpeed: r.response_speed,
        durability: r.durability,
        climateSensitivity: r.climate_sensitivity,
        affiliateLinks: r.affiliate_links,
      })),
    );
  } finally {
    await sql.end({ timeout: 5 });
  }

  const p1: MissingLinkEntry[] = [];
  const p2: MissingLinkEntry[] = [];
  const p3: MissingLinkEntry[] = [];

  for (const item of [...ROSIN_CHART_ITEMS, ...BRIDGE_CHART_ITEMS, ...EQUIPMENT_CHART_ITEMS]) {
    const entry = toMissingEntry(item, 1);
    if (entry) p1.push(entry);
  }

  const missingViolins: MissingLinkEntry[] = [];
  for (const item of violinItems) {
    const entry = toMissingEntry(item, 3);
    if (entry) missingViolins.push(entry);
  }
  const topViolinNames = /dominant|evah pirazzi|obligato|tonica|vision|dynamo|peter infeld|rond[oó]|helicore|prelude|zyex|kaplan|larsen|goldbrokat|superflexible|spirocore|infeld|alphayue|spirit|corelli|warchal|jargar|piranito|violino/iu;
  const topViolins = missingViolins.filter((v) => topViolinNames.test(v.name)).slice(0, 30);
  const topIds = new Set(topViolins.map((v) => v.id));
  for (const v of topViolins) {
    p1.push({ ...v, priority: 1 });
  }
  for (const v of missingViolins) {
    if (!topIds.has(v.id)) p3.push(v);
  }

  for (const item of NON_VIOLIN_STRINGS) {
    const entry = toMissingEntry(item, 2);
    if (entry) p2.push(entry);
  }

  const outPath = path.join(process.cwd(), 'private-assets', 'music-missing-links.json');
  await mkdir(path.dirname(outPath), { recursive: true });
  const payload = {
    generatedAt: new Date().toISOString(),
    stats: {
      totalMissingItems: p1.length + p2.length + p3.length,
      priority1: p1.length,
      priority2: p2.length,
      priority3: p3.length,
      missingMl: [...p1, ...p2, ...p3].filter((x) => Boolean(x.mercadoLivreSearchUrl)).length,
      missingShopee: [...p1, ...p2, ...p3].filter((x) => Boolean(x.shopeeSearchUrl)).length,
    },
    priority1: p1,
    priority2: p2,
    priority3: p3,
  };
  await writeFile(outPath, JSON.stringify(payload, null, 2), 'utf8');
  console.log(JSON.stringify(payload.stats));
  console.log(`Saved -> ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
