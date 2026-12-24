import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import sharp from 'sharp';
import {
  buildAliExpressSearchUrl,
  buildMusicFourStoreLinks,
  isAliExpressAffiliate,
  resolveAliExpressWarningBadge,
} from '../music-affiliate-links';
import {
  BOW_CHART_ITEMS,
  BRIDGE_CHART_ITEMS,
  buildDynamicPricePresets,
  buildInstrumentTypeStoreLinks,
  CASE_CHART_ITEMS,
  CHINREST_CHART_ITEMS,
  ACCESSORY_CHART_ITEMS,
  ENDPIN_CHART_ITEMS,
  EQUIPMENT_CHART_ITEMS,
  INSTRUMENT_TYPE_CHART_ITEMS,
  isAllowedChartString,
  MUTE_CHART_ITEMS,
  NON_VIOLIN_STRINGS,
  parseViolinCatalogToChartItems,
  RECENT_VIOLIN_STRINGS,
  resolveItemPriceRange,
  resolveStringPackImageUrl,
  ROSIN_CHART_ITEMS,
  SHOULDER_REST_CHART_ITEMS,
  TAILPIECE_CHART_ITEMS,
  VIOLIN_TYPE_CHART_ITEMS,
} from '../music-sound-charts-data';

const GENERIC_PLACEHOLDER_PACKS = new Set([
  '/images/music-chart/pack-steel-blue.webp',
  '/images/music-chart/pack-insula-teal.webp',
  '/images/music-chart/pack-evertone-blue.webp',
  '/images/music-chart/pack-evah-gold.webp',
  '/images/music-chart/pack-evah-green.webp',
  '/images/music-chart/pack-obligato-red.webp',
  '/images/music-chart/pack-perpetual-grey.webp',
  '/images/music-chart/pack-larsen-sovereign.webp',
  '/images/music-chart/pack-thomastik-red.webp',
]);

test('violino-eletrico has items across all compatible equipment tabs', () => {
  const groups = {
    cordas: [...RECENT_VIOLIN_STRINGS, ...NON_VIOLIN_STRINGS],
    breus: ROSIN_CHART_ITEMS,
    cavaletes: BRIDGE_CHART_ITEMS,
    espaleiras: SHOULDER_REST_CHART_ITEMS,
    queixeiras: CHINREST_CHART_ITEMS,
    arcos: BOW_CHART_ITEMS,
    estojos: CASE_CHART_ITEMS,
    'tipos-instrumento': INSTRUMENT_TYPE_CHART_ITEMS,
  };

  for (const [tab, items] of Object.entries(groups)) {
    const count = items.filter(
      (item) =>
        item.instrument === 'violino-eletrico' ||
        item.instruments.includes('violino-eletrico'),
    ).length;
    assert.ok(count > 0, `Expected violino-eletrico items in tab "${tab}", got ${count}`);
  }
});

test('INSTRUMENT_TYPE_CHART_ITEMS has 20 ordered levels with local photos, accurate store links and all 5 instruments', () => {
  assert.equal(VIOLIN_TYPE_CHART_ITEMS, INSTRUMENT_TYPE_CHART_ITEMS);
  assert.equal(INSTRUMENT_TYPE_CHART_ITEMS.length, 20);

  const requiredInstruments = [
    'violino',
    'viola',
    'cello',
    'contrabaixo',
    'violino-eletrico',
  ] as const;

  for (const inst of requiredInstruments) {
    const count = INSTRUMENT_TYPE_CHART_ITEMS.filter(
      (item) => item.instrument === inst || item.instruments.includes(inst),
    ).length;
    assert.ok(count > 0, `Expected tipos-instrumento items for ${inst}`);
  }

  for (const item of INSTRUMENT_TYPE_CHART_ITEMS.filter((entry) => entry.instruments.includes('contrabaixo'))) {
    assert.equal(item.tab, 'tipos-instrumento');
    const imageUrl = item.imageUrl ?? '';
    assert.ok(imageUrl.startsWith('/images/music-chart/'), `Missing local image on ${item.id}`);
    const imageDiskPath = path.join(process.cwd(), 'public', imageUrl.replace(/^\//, ''));
    assert.equal(existsSync(imageDiskPath), true, `Image file missing on disk: ${imageDiskPath}`);
    assert.equal(item.stores.length, 5, `Expected 5 stores on ${item.id}`);
    for (const store of item.stores) {
      const hasAffiliateTracking =
        /tag=nicolassan02d-20|campid=5339144991|meli\.la\/|s\.shopee\.com\.br\/|s\.click\.aliexpress\.com\/|a\.aliexpress\.com\//i.test(
          store.url,
        );
      assert.equal(
        store.isDirectAffiliate,
        hasAffiliateTracking,
        `Expected accurate affiliate labeling for ${store.store} on ${item.id} (${store.url})`,
      );
    }
  }
});

test('instrument type prices use acoustic double-bass ranges and electric-only models stay compatible', () => {
  const expectedBassRanges: Array<[string, [number, number]]> = [
    ['tipo-fabrica-compensado', [4200, 7500]],
    ['tipo-fabrica-madeira-entrada', [7500, 12500]],
    ['tipo-fabrica-superior-alerta', [11000, 18000]],
    ['tipo-madeira-nao-tradicional-fabrica', [9000, 22000]],
    ['tipo-madeira-nao-tradicional-artesanal', [9000, 22000]],
    ['tipo-antigo-etiqueta-incerta', [14000, 45000]],
    ['tipo-oficina-intermediario', [16000, 32000]],
    ['tipo-acabado-luthier-loja', [22000, 48000]],
    ['tipo-fibra-carbono', [18000, 38000]],
    ['tipo-oficina-master', [32000, 65000]],
    ['tipo-barroco-historico', [38000, 85000]],
    ['tipo-autor-brasileiro', [45000, 110000]],
    ['tipo-autor-estrangeiro', [95000, 250000]],
  ];

  for (const [id, range] of expectedBassRanges) {
    const item = INSTRUMENT_TYPE_CHART_ITEMS.find((entry) => entry.id === id);
    assert.ok(item, `Expected instrument type ${id}`);
    assert.deepEqual(resolveItemPriceRange(item, 'contrabaixo'), range);
    const contrabaixoLinks = buildInstrumentTypeStoreLinks(item, 'contrabaixo');
    assert.match(
      contrabaixoLinks[0]?.url ?? '',
      /amazon\.com\.br\/s\?k=.*contrabaixo%20acustico%203%2F4/i,
    );
  }

  const electricOnlyTypes = INSTRUMENT_TYPE_CHART_ITEMS.filter(
    (item) => item.id === 'tipo-eletrico-entrada' || item.id === 'tipo-eletrico-silent-profissional',
  );
  assert.equal(electricOnlyTypes.length, 2);
  for (const item of electricOnlyTypes) {
    assert.deepEqual(item.instruments, ['violino-eletrico']);
    assert.equal(item.instruments.includes('contrabaixo'), false);
  }

  const violaLinks = buildInstrumentTypeStoreLinks(INSTRUMENT_TYPE_CHART_ITEMS[0], 'viola');
  const celloLinks = buildInstrumentTypeStoreLinks(INSTRUMENT_TYPE_CHART_ITEMS[0], 'cello');
  assert.match(violaLinks[0]?.url ?? '', /amazon\.com\.br\/s\?k=viola%20/i);
  assert.match(celloLinks[0]?.url ?? '', /amazon\.com\.br\/s\?k=violoncelo%204%2F4/i);
});

test('new affordable viola strings have unique ids, requested prices and model image slugs', () => {
  const expected: Array<[string, [number, number], string]> = [
    ['viola-mauro-calixto', [70, 150], 'mauro-calixto'],
    ['viola-paganini-pe950', [50, 110], 'paganini-pe950'],
    ['viola-paganini-pe980', [100, 190], 'paganini-pe980'],
    ['viola-giannini-geava', [40, 90], 'giannini-geav'],
    ['viola-alice-a803', [45, 95], 'alice-a803-viola'],
    ['viola-alice-a806', [75, 130], 'alice-a806-viola'],
    ['viola-nig', [45, 100], 'nig-nve804'],
    ['viola-strinberg', [45, 110], 'strinberg-vs4'],
    ['viola-dominante-orchestral', [120, 240], 'dominante-orchestral'],
    ['viola-orquezz-pro', [130, 260], 'orquezz-pro'],
    ['viola-pirastro-piranito', [170, 310], 'pirastro-piranito'],
    ['viola-pirastro-chromcor', [190, 350], 'pirastro-chromcor'],
    ['viola-thomastik-alphayue', [210, 350], 'thomastik-alphayue'],
    ['viola-thomastik-spirit', [260, 395], 'thomastik-spirit'],
    ['viola-thomastik-superflexible', [290, 420], 'thomastik-superflexible'],
    ['viola-daddario-pro-arte', [190, 330], 'daddario-pro-arte'],
    ['viola-daddario-ascente', [210, 370], 'daddario-ascente'],
    ['viola-corelli-crystal', [310, 430], 'corelli-crystal'],
  ];

  const violaIds = NON_VIOLIN_STRINGS.filter((item) => item.instrument === 'viola').map(
    (item) => item.id,
  );
  assert.equal(new Set(violaIds).size, violaIds.length);

  for (const [id, priceRange, imageSlug] of expected) {
    const item = NON_VIOLIN_STRINGS.find((entry) => entry.id === id);
    assert.ok(item, `Expected viola string ${id}`);
    assert.deepEqual([item.priceMin, item.priceMax], priceRange);
    assert.equal(resolveStringPackImageUrl(item.name, 'viola'), `/images/music-chart/320/${imageSlug}.webp`);
  }
});

test('rosin models each have a distinct rosin slug image and cover the requested additions', () => {
  const imageUrls = ROSIN_CHART_ITEMS.map((item) => item.imageUrl);
  assert.equal(new Set(imageUrls).size, ROSIN_CHART_ITEMS.length);
  for (const imageUrl of imageUrls) {
    assert.match(imageUrl ?? '', /^\/images\/music-chart\/320\/rosin-[a-z0-9-]+\.webp$/);
  }

  const requiredNames = [
    'Pirastro Evah Pirazzi Gold',
    'Pirastro Piranito',
    'Pirastro Perpetual',
    'Pirastro Cello',
    'Cecilia / Andrea Solo',
    'Cecilia / Andrea Sanctus',
    'Cecilia / Andrea A Piacere',
    "Jade L'Opéra",
    "D'Addario Kaplan Artcraft Light",
    "D'Addario Kaplan Artcraft Dark",
    "D'Addario Kaplan Premium",
    "D'Addario Natural Rosin",
    'Hidersine 1V',
    'Hidersine 3V',
    'Hidersine 6V Cello',
    'Liebenzeller Silver',
    'Melos Bass',
    'Pierre Guillaume',
    'Millant-Deroux Rosin',
    'Thomastik Artist Rosin',
    'Larsen Rosin (Cello / Violino)',
    'Leatherwood Bespoke Rosin',
    'Breu Rio Claro',
    'Breu Antonella',
    'Breu Grace',
    'Breu Sieg',
    'Breu Paganini Claro',
    'Breu Paganini Escuro',
    'Breu Virtus',
    'Breu Coutinho Claro',
    'Breu Coutinho Escuro',
    'Kaplan Premium Black (Dark)',
    'Paganini Rosin',
  ];

  assert.equal(ROSIN_CHART_ITEMS.length, 71);
  assert.equal(ROSIN_CHART_ITEMS.some((item) => /mauro calixto|estudante nacional/i.test(item.name)), false);
  assert.ok(
    ROSIN_CHART_ITEMS.filter((item) => item.instruments.includes('violino')).length >= 50,
    'Expected at least 50 violin rosins',
  );
  for (const imageUrl of imageUrls) {
    const diskPath = path.join(process.cwd(), 'public', (imageUrl ?? '').replace(/^\//, ''));
    assert.equal(existsSync(diskPath), true, `Missing rosin image on disk: ${diskPath}`);
  }
  for (const name of requiredNames) {
    assert.ok(ROSIN_CHART_ITEMS.some((item) => item.name === name), `Missing rosin ${name}`);
  }
});

test('accessible shoulder rests include the requested entry-level price ranges', () => {
  const expected: Array<[string, [number, number]]> = [
    ['espaleira-esponja-estudante', [15, 40]],
    ['espaleira-dolphin-estudante', [40, 95]],
    ['espaleira-spalla-estudante', [40, 95]],
    ['espaleira-paganini', [45, 110]],
    ['espaleira-orquezz', [45, 110]],
    ['espaleira-fom-me-044', [75, 130]],
    ['espaleira-fom-me-054', [75, 130]],
    ['espaleira-olipane', [35, 70]],
  ];

  assert.equal(SHOULDER_REST_CHART_ITEMS.length, 23);
  assert.equal(SHOULDER_REST_CHART_ITEMS.some((item) => item.id === 'espaleira-michael-estudante'), false);
  for (const [id, priceRange] of expected) {
    const item = SHOULDER_REST_CHART_ITEMS.find((entry) => entry.id === id);
    assert.ok(item, `Expected shoulder rest ${id}`);
    assert.deepEqual([item.priceMin, item.priceMax], priceRange);
  }
});

test('bow catalog separates maçaranduba from true pau-brasil and includes requested accessible models', () => {
  assert.equal(
    BOW_CHART_ITEMS.some((item) => /pau-brasil.*ma[cç]aranduba|ma[cç]aranduba.*pau-brasil/i.test(item.name)),
    false,
  );

  const expected: Array<[string, [number, number]]> = [
    ['arco-macaranduba-estudante', [80, 160]],
    ['arco-macaranduba-oficina', [160, 290]],
    ['arco-glasser-fibra-vidro', [150, 320]],
    ['arco-carbono-estudante', [180, 360]],
    ['arco-pau-brasil-verdadeiro', [380, 950]],
    ['arco-carbono-hibrido-madeira', [750, 2200]],
    ['arco-codabow-diamond-gx-marquise', [3500, 9500]],
    ['arco-arcus-elite-s-m-t', [6500, 16000]],
  ];

  for (const [id, range] of expected) {
    const item = BOW_CHART_ITEMS.find((entry) => entry.id === id);
    assert.ok(item, `Expected bow ${id}`);
    assert.deepEqual([item.priceMin, item.priceMax], range);
  }
});

test('standalone-only singles are kept, redundant singles filtered, and Hill E consolidated to 1 item', () => {
  assert.equal(isAllowedChartString('Lenzner Goldbrokat (Só E)'), true);
  assert.equal(isAllowedChartString('Kaplan Golden Spiral Violin E Strings'), true);
  assert.equal(isAllowedChartString('Warchal avantgarde A'), true);
  assert.equal(isAllowedChartString('Warchal Russian A'), true);
  assert.equal(isAllowedChartString('Dominant E Avulsa'), false);
  assert.equal(isAllowedChartString('Evah Pirazzi G avulsa'), false);

  const sample = parseViolinCatalogToChartItems([
    { id: '1', name: '6HVEB | Hill E-B Med', soundColor: 'W:21 F:87', qualityLevel: 'Profissional' },
    { id: '2', name: '6HVEBF | Hill E-B Thick', soundColor: 'W:22 F:86', qualityLevel: 'Profissional' },
    { id: '3', name: '6HVEL | Hill E-L Med', soundColor: 'W:20 F:88', qualityLevel: 'Profissional' },
    { id: '4', name: 'Dominant E Avulsa', soundColor: 'W:60 F:80', qualityLevel: 'Profissional' },
    { id: '5', name: 'Pirastro Evah Pirazzi', soundColor: 'W:20 F:85', qualityLevel: 'Profissional' },
    { id: '6', name: 'Dogal E170 Electrosound Chrome Electric Violin Strings', soundColor: 'W:30 F:90', qualityLevel: 'Profissional' },
    { id: '7', name: 'Dogal B488 Marchio Blu Blue Tag Special Alloy Violin', soundColor: 'W:50 F:70', qualityLevel: 'Profissional' },
    { id: '8', name: 'Dominante Orchestral (Novo)', soundColor: 'W:25 F:48', qualityLevel: 'Estudante' },
  ]);

  assert.equal(sample.filter((i) => i.name.includes('Hill E')).length, 1);
  assert.equal(sample.some((i) => i.name.includes('Dominant E Avulsa')), false);
  assert.equal(sample.some((i) => i.name.includes('B488')), false);
  assert.equal(sample.some((i) => i.name.includes('Dominante Orchestral (Novo)')), false);

  const evah = sample.find((i) => i.name === 'Pirastro Evah Pirazzi');
  assert.ok(evah, 'Expected Evah Pirazzi in parsed items');
  assert.ok(evah.x >= 50 && evah.y < 50, `Expected Evah Pirazzi in Brilhante e Complexo, got (${evah.x}, ${evah.y})`);

  const electrosound = sample.find((i) => i.name.includes('Electrosound'));
  assert.equal(electrosound?.instrument, 'violino-eletrico');
});

test('all non-violin instruments have Brilhante e Complexo strings and contrabaixo items integrated in existing tabs', () => {
  for (const inst of ['viola', 'cello', 'contrabaixo', 'violino-eletrico'] as const) {
    const brightComplex = NON_VIOLIN_STRINGS.filter(
      (i) => i.instrument === inst && i.x >= 50 && i.y < 50,
    );
    assert.ok(
      brightComplex.length >= 1,
      `Expected Brilhante e Complexo strings for ${inst}, got ${brightComplex.length}`,
    );
  }

  assert.ok(
    BRIDGE_CHART_ITEMS.some((i) => i.id === 'cavalete-bass-regulavel-luthier'),
    'Expected adjustable bass bridge in cavaletes tab',
  );
  assert.ok(
    BOW_CHART_ITEMS.some((i) => i.id === 'arco-bass-french-pernambuco'),
    'Expected French pernambuco bass bow in arcos tab',
  );
});

test('resolveStringPackImageUrl returns real product webp packs for all string families', () => {
  const cases: Array<[string, 'violino' | 'viola' | 'cello' | 'contrabaixo' | 'violino-eletrico']> = [
    ['Pirastro Evah Pirazzi', 'violino'],
    ['Pirastro Evah Pirazzi Viola', 'viola'],
    ['Larsen Magnacore Cello', 'cello'],
    ['Thomastik Belcanto Contrabaixo', 'contrabaixo'],
    ['Pirastro Evah Pirazzi Slap Contrabaixo', 'contrabaixo'],
    ['Thomastik Evertone (ET100)', 'violino'],
    ['Pirastro Insula', 'violino'],
    ['Hill E (W.E. Hill & Sons)', 'violino'],
    ['Lenzner Goldbrokat (Só E)', 'violino'],
    ['D\'Addario NS Electric Contemporary Violino Elétrico', 'violino-eletrico'],
  ];

  for (const [name, inst] of cases) {
    const url = resolveStringPackImageUrl(name, inst);
    assert.equal(
      GENERIC_PLACEHOLDER_PACKS.has(url),
      false,
      `Expected real pack image (not generic fallback) for "${name}" (${inst}), got ${url}`,
    );
    const diskPath = path.join(process.cwd(), 'public', url.replace(/^\//, ''));
    assert.equal(existsSync(diskPath), true, `Expected image on disk: ${diskPath}`);
  }
});

test('instrument-aware instrument prices keep acoustic double bass in realistic ranges', () => {
  const doubleBassRanges = INSTRUMENT_TYPE_CHART_ITEMS
    .filter((item) => item.instruments.includes('contrabaixo'))
    .map((item) =>
    resolveItemPriceRange(item, 'contrabaixo'),
  );

  assert.ok(doubleBassRanges.every(([min]) => min >= 4200));
  assert.equal(Math.min(...doubleBassRanges.map(([min]) => min)), 4200);
  assert.equal(Math.max(...doubleBassRanges.map(([, max]) => max)), 250000);
  assert.deepEqual(
    resolveItemPriceRange(INSTRUMENT_TYPE_CHART_ITEMS[0], 'violino'),
    [350, 750],
  );
});

test('acoustic double-bass marketplace searches include size 3/4 and avoid electric bass', () => {
  const chartGroups = [
    NON_VIOLIN_STRINGS,
    ROSIN_CHART_ITEMS,
    BRIDGE_CHART_ITEMS,
    SHOULDER_REST_CHART_ITEMS,
    CHINREST_CHART_ITEMS,
    BOW_CHART_ITEMS,
    CASE_CHART_ITEMS,
  ];
  const bassItems = chartGroups
    .flat()
    .filter(
      (item) =>
        item.instrument === 'contrabaixo' ||
        item.instruments.includes('contrabaixo'),
    );

  for (const item of bassItems) {
    const amazonUrl = item.stores.find((store) => store.store === 'amazon')?.url;
    assert.ok(amazonUrl, `Expected Amazon search for ${item.id}`);
    const search = new URL(amazonUrl).searchParams.get('k') ?? '';
    assert.match(search, /contrabaixo\s+acustico/i, `Expected acoustic double bass search: ${search}`);
    assert.match(search, /3\/4/, `Expected 3/4 size in search: ${search}`);
    assert.doesNotMatch(search, /guitarra|baixo\s+eletrico/i);
  }

  for (const item of INSTRUMENT_TYPE_CHART_ITEMS.filter((entry) => entry.instruments.includes('contrabaixo'))) {
    const amazonUrl = buildInstrumentTypeStoreLinks(item, 'contrabaixo')
      .find((store) => store.store === 'amazon')?.url;
    assert.ok(amazonUrl, `Expected Amazon search for ${item.id}`);
    const search = new URL(amazonUrl).searchParams.get('k') ?? '';
    assert.match(search, /contrabaixo\s+acustico/i);
    assert.match(search, /3\/4/);
    assert.doesNotMatch(search, /guitarra|baixo\s+eletrico/i);
  }
});

test('dynamic price presets are generated from the current scoped price distribution', () => {
  const items = [
    { priceMin: 10, priceMax: 20 },
    { priceMin: 30, priceMax: 40 },
    { priceMin: 60, priceMax: 80 },
    { priceMin: 120, priceMax: 160 },
    { priceMin: 280, priceMax: 320 },
    { priceMin: 800, priceMax: 1000 },
    { priceMin: 2400, priceMax: 2800 },
  ];
  const presets = buildDynamicPricePresets(items);

  assert.equal(presets[0].key, 'all');
  assert.ok(presets.length > 1);
  assert.ok(presets.some((preset) => preset.label.includes('R$')));
  for (const item of items) {
    assert.ok(
      presets.slice(1).some(
        (preset) =>
          (preset.min === undefined || item.priceMax >= preset.min) &&
          (preset.max === undefined || item.priceMin <= preset.max),
      ),
      `Expected a price preset to include ${item.priceMin}-${item.priceMax}`,
    );
  }
  assert.deepEqual(buildDynamicPricePresets([]), [{ key: 'all', label: 'Todos' }]);
});

test('optimized chart image assets are 320x320 WebP files', async () => {
  const imageDir = path.join(process.cwd(), 'public', 'images', 'music-chart', '320');
  const imageFiles = readdirSync(imageDir).filter((file) => file.endsWith('.webp'));

  assert.ok(imageFiles.length > 0);
  for (const imageFile of imageFiles) {
    const imagePath = path.join(imageDir, imageFile);
    assert.equal(existsSync(imagePath), true, `Missing image file: ${imagePath}`);
    const metadata = await sharp(imagePath).metadata();
    assert.equal(metadata.format, 'webp', `Expected WebP image: ${imagePath}`);
    assert.equal(metadata.width, 320, `Expected 320px width: ${imagePath}`);
    assert.equal(metadata.height, 320, `Expected 320px height: ${imagePath}`);
  }
});

test('only INSTRUMENT_TYPE_CHART_ITEMS defines chartLabel with the 15 approved labels', () => {
  const expectedLabels: Record<string, string> = {
    'tipo-fabrica-compensado': 'Compensado',
    'tipo-fabrica-madeira-entrada': 'Entrada',
    'tipo-fabrica-superior-alerta': 'Comercial',
    'tipo-eletrico-entrada': 'Elétrico',
    'tipo-madeira-nao-tradicional-fabrica': 'Alternativo',
    'tipo-madeira-nao-tradicional-artesanal': 'Artesanal',
    'tipo-antigo-etiqueta-incerta': 'Antigo',
    'tipo-oficina-intermediario': 'Oficina',
    'tipo-acabado-luthier-loja': 'Finalizado',
    'tipo-fibra-carbono': 'Carbono',
    'tipo-eletrico-silent-profissional': 'Híbrido',
    'tipo-oficina-master': 'Oficina Master',
    'tipo-barroco-historico': 'Barroco',
    'tipo-autor-brasileiro': 'Autor BR',
    'tipo-autor-estrangeiro': 'Autor Estrangeiro',
    'tipo-eletrico-intermediario': 'Elét. Interm.',
    'tipo-eletrico-yamaha-yev': 'Yamaha YEV',
    'tipo-eletrico-yamaha-ysv': 'Yamaha YSV',
    'tipo-eletrico-ns-design': 'NS Design',
    'tipo-eletrico-wood-bridge': 'Bridge/Wood',
  };

  assert.equal(INSTRUMENT_TYPE_CHART_ITEMS.length, 20);
  for (const item of INSTRUMENT_TYPE_CHART_ITEMS.filter((entry) => entry.instruments.includes('contrabaixo'))) {
    assert.equal(item.chartLabel, expectedLabels[item.id], `Unexpected chartLabel for ${item.id}`);
  }

  const otherItems = [
    ...RECENT_VIOLIN_STRINGS,
    ...NON_VIOLIN_STRINGS,
    ...ROSIN_CHART_ITEMS,
    ...BRIDGE_CHART_ITEMS,
    ...SHOULDER_REST_CHART_ITEMS,
    ...CHINREST_CHART_ITEMS,
    ...BOW_CHART_ITEMS,
    ...CASE_CHART_ITEMS,
  ];
  assert.equal(otherItems.some((item) => Boolean(item.chartLabel)), false);
});

test('all static chart items use direct affiliate links in all four stores', () => {
  const staticGroups = [
    RECENT_VIOLIN_STRINGS,
    NON_VIOLIN_STRINGS,
    ROSIN_CHART_ITEMS,
    BRIDGE_CHART_ITEMS,
    SHOULDER_REST_CHART_ITEMS,
    CHINREST_CHART_ITEMS,
    BOW_CHART_ITEMS,
    CASE_CHART_ITEMS,
    ACCESSORY_CHART_ITEMS,
    MUTE_CHART_ITEMS,
    TAILPIECE_CHART_ITEMS,
    ENDPIN_CHART_ITEMS,
    INSTRUMENT_TYPE_CHART_ITEMS,
    EQUIPMENT_CHART_ITEMS,
  ];

  for (const items of staticGroups) {
    for (const item of items) {
      assert.equal(item.stores.length, 5, `Expected 5 stores on ${item.id}`);
      for (const store of item.stores) {
        assert.equal(store.isDirectAffiliate, true, `Unexpected "Busca direta" for ${store.store} on ${item.id}`);
        if (store.store === 'amazon') {
          assert.match(store.url, /(?:tag=nicolassan02d-20|amzn\.to)/i);
        } else if (store.store === 'mercado_livre') {
          assert.match(store.url, /(?:meli\.la\/|mercadolivre\.com\/sec\/)/i);
        } else if (store.store === 'shopee') {
          assert.match(store.url, /s\.shopee\.com\.br\//i);
        } else if (store.store === 'ebay') {
          assert.match(store.url, /(?:campid=5339144991|ebay\.us)/i);
        }
      }
    }
  }
});

test('instrument type store links are direct for every compatible item and instrument', () => {
  const instruments = [
    'violino',
    'viola',
    'cello',
    'contrabaixo',
    'violino-eletrico',
  ] as const;

  for (const instrument of instruments) {
    const compatibleItems = INSTRUMENT_TYPE_CHART_ITEMS.filter(
      (item) => item.instrument === instrument || item.instruments.includes(instrument),
    );
    for (const item of compatibleItems) {
      const stores = buildInstrumentTypeStoreLinks(item, instrument);
      assert.equal(stores.length, 5, `Expected 5 generated stores for ${item.id}/${instrument}`);
      for (const store of stores) {
        assert.equal(
          store.isDirectAffiliate,
          true,
          `Unexpected "Busca direta" for ${store.store} on ${item.id}/${instrument}`,
        );
      }
    }
  }
});

test('top-tier instrument type coordinates keep autor and oficina levels separated horizontally', () => {
  const barroco = INSTRUMENT_TYPE_CHART_ITEMS.find((item) => item.id === 'tipo-barroco-historico');
  const oficinaMaster = INSTRUMENT_TYPE_CHART_ITEMS.find((item) => item.id === 'tipo-oficina-master');
  const autorBr = INSTRUMENT_TYPE_CHART_ITEMS.find((item) => item.id === 'tipo-autor-brasileiro');
  const autorEstrangeiro = INSTRUMENT_TYPE_CHART_ITEMS.find((item) => item.id === 'tipo-autor-estrangeiro');

  assert.ok(barroco);
  assert.ok(oficinaMaster);
  assert.ok(autorBr);
  assert.ok(autorEstrangeiro);
  assert.ok(autorBr.y > autorEstrangeiro.y);
  assert.ok(autorBr.y - autorEstrangeiro.y <= 2);
  assert.ok(oficinaMaster.y >= 90);

  const positions = [barroco, autorEstrangeiro, autorBr, oficinaMaster];
  for (let index = 1; index < positions.length; index += 1) {
    assert.ok(
      positions[index].x - positions[index - 1].x >= 14,
      `Expected horizontal spacing >= 14 between ${positions[index - 1].id} and ${positions[index].id}`,
    );
  }
});

test('shoulder rests use the requested explicit community scores', () => {
  const expectedScores: Record<string, number> = {
    'espaleira-esponja-estudante': 5.4,
    'espaleira-spalla-estudante': 5.9,
    'espaleira-fom-me-054': 6.2,
    'espaleira-paganini': 5.2,
    'espaleira-fom-me-044': 6.6,
    'espaleira-orquezz': 6.8,
    'espaleira-dolphin-estudante': 6.9,
    'espaleira-olipane': 5.6,
    'espaleira-playonair': 7.8,
    'espaleira-everest': 7.9,
    'espaleira-wolf-forte-secondo': 8.3,
    'espaleira-wolf-forte-primo': 8.2,
    'espaleira-wolf-standard-secondo': 7.4,
    'espaleira-wolf-standard-primo': 7.3,
    'espaleira-wolf-superflexible': 7.7,
    'espaleira-soli-strings': 8.4,
    'espaleira-viva-la-musica': 8.5,
    'espaleira-kun-collapsible': 8.7,
    'espaleira-kun-original': 8.8,
    'espaleira-bonmusica': 8.9,
    'espaleira-kun-bravo': 9.3,
    'espaleira-mach-one-maple': 9.4,
    'espaleira-pirastro-korfkerrest': 9.7,
  };

  assert.equal(SHOULDER_REST_CHART_ITEMS.length, 23);
  for (const [id, score] of Object.entries(expectedScores)) {
    const item = SHOULDER_REST_CHART_ITEMS.find((entry) => entry.id === id);
    assert.ok(item, `Expected shoulder rest ${id}`);
    assert.equal(item.communityScore, score, `Unexpected score for ${id}`);
  }
});

test('cello string expansion contains the requested unique models and coordinates', () => {
  const celloItems = NON_VIOLIN_STRINGS.filter((item) => item.instrument === 'cello');
  const canonicalMaterials = new Set([
    'Sintético',
    'Aço',
    'Aço Trançado',
    'Tripa Natural',
    'Híbrido (Aço / Sintético)',
  ]);
  const requested = [
    ['cello-mauro-calixto', 90, 160, 6.1, 'mauro-calixto-cello'],
    ['cello-paganini-aco', 110, 190, 6.3, 'paganini-aco-cello'],
    ['cello-paganini-perlon', 160, 260, 6.7, 'paganini-perlon-cello'],
    ['cello-orquezz-semi-pro', 180, 320, 6.9, 'orquezz-cello'],
    ['cello-alice-a803', 95, 170, 6.0, 'alice-a803-cello'],
    ['cello-alice-a806', 130, 230, 6.5, 'alice-a806-cello'],
    ['cello-dominante-orchestral', 140, 240, 6.6, 'dominante-orchestral-cello'],
    ['cello-strinberg-cl-40', 120, 210, 6.3, 'strinberg-cl40-cello'],
    ['cello-super-sensitive-red-label', 280, 450, 7.0, 'red-label-cello'],
    ['cello-pirastro-piranito', 350, 550, 7.4, 'pirastro-piranito-cello'],
    ['cello-thomastik-alphayue', 450, 690, 7.8, 'thomastik-alphayue-cello'],
    ['cello-pirastro-chromcor', 580, 890, 8.0, 'pirastro-chromcor-cello'],
    ['cello-larsen-aurora', 650, 980, 8.2, 'larsen-aurora-cello'],
    ['cello-larsen-crown', 820, 1250, 8.4, 'larsen-crown-cello'],
    ['cello-thomastik-spirit', 680, 1050, 8.1, 'thomastik-spirit-cello'],
    ['cello-thomastik-superflexible', 720, 1120, 8.2, 'thomastik-superflexible-cello'],
    ['cello-daddario-pro-arte', 620, 950, 7.9, 'daddario-pro-arte-cello'],
    ['cello-jargar-young-talent', 590, 880, 8.0, 'jargar-young-talent-cello'],
    ['cello-corelli-crystal', 700, 1100, 8.1, 'corelli-crystal-cello'],
    ['cello-larsen-il-cannone', 1900, 2900, 9.4, 'larsen-il-cannone-cello'],
    ['cello-pirastro-flexocor-deluxe', 1600, 2400, 9.1, 'pirastro-flexocor-deluxe-cello'],
    ['cello-thomastik-belcanto', 1550, 2350, 9.2, 'thomastik-belcanto-cello'],
    ['cello-jargar-evoke', 1450, 2200, 9.0, 'jargar-evoke-cello'],
    ['cello-warchal-amber', 1500, 2250, 9.1, 'warchal-amber-cello'],
    ['cello-thomastik-rondo-experience', 2650, 3550, 9.3, 'thomastik-rondo-experience-cello'],
  ] as const;

  assert.ok(celloItems.length >= requested.length);
  assert.equal(new Set(celloItems.map((item) => item.name.toLowerCase())).size, celloItems.length);
  assert.equal(new Set(celloItems.map((item) => `${item.x},${item.y}`)).size, celloItems.length);
  for (const [id, priceMin, priceMax, score, imageSlug] of requested) {
    const item = celloItems.find((entry) => entry.id === id);
    assert.ok(item, `Expected cello string ${id}`);
    assert.deepEqual([item.priceMin, item.priceMax, item.communityScore], [priceMin, priceMax, score]);
    assert.equal(canonicalMaterials.has(item.coreOrMaterial), true);
    assert.equal(item.imageUrl, `/images/music-chart/320/${imageSlug}.webp`);
    if (id !== 'cello-thomastik-rondo-experience') {
      assert.match(
        item.stores.find((store) => store.store === 'amazon')?.url ?? '',
        /cordas%20violoncelo%20cello/i,
      );
    }
  }

  const quadrants = new Set(
    celloItems.map((item) => `${item.x >= 50 ? 'right' : 'left'}-${item.y >= 50 ? 'top' : 'bottom'}`),
  );
  assert.equal(quadrants.size, 4);
});

test('accessory chart has 36 unique items, quadrant coverage, and compatible instruments', () => {
  assert.equal(ACCESSORY_CHART_ITEMS.length, 36);
  assert.equal(new Set(ACCESSORY_CHART_ITEMS.map((item) => item.id)).size, 36);
  assert.equal(new Set(ACCESSORY_CHART_ITEMS.map((item) => item.imageUrl)).size, 36);
  assert.equal(new Set(ACCESSORY_CHART_ITEMS.map((item) => `${item.x},${item.y}`)).size, 36);
  assert.equal(ENDPIN_CHART_ITEMS.length, 8);
  assert.equal(MUTE_CHART_ITEMS.length, 10);
  assert.equal(TAILPIECE_CHART_ITEMS.length, 8);
  for (const ep of ENDPIN_CHART_ITEMS) {
    assert.equal(ep.instruments.every((inst) => inst === 'cello' || inst === 'contrabaixo'), true);
  }
  const bassCases = CASE_CHART_ITEMS.filter((item) => item.instruments.includes('contrabaixo'));
  assert.ok(bassCases.length >= 7, `Expected >= 7 contrabaixo cases, got ${bassCases.length}`);
  const simpleBag = bassCases.find((item) => /simples/i.test(item.name));
  const hardCase = bassCases.find((item) => /fibra|flight/i.test(item.name));
  assert.ok(simpleBag && simpleBag.x < 50);
  assert.ok(hardCase && hardCase.x > 50);
  assert.equal(
    new Set(ACCESSORY_CHART_ITEMS.map((item) => `${item.x >= 50 ? 'right' : 'left'}-${item.y >= 50 ? 'top' : 'bottom'}`)).size,
    4,
  );

  for (const item of ACCESSORY_CHART_ITEMS) {
    assert.equal(item.tab, 'acessorios');
    assert.equal(typeof item.communityScore, 'number');
    assert.match(item.imageUrl ?? '', /^\/images\/music-chart\/320\/acc-[a-z0-9-]+\.webp$/);
    assert.ok(item.priceMin > 0 && item.priceMax >= item.priceMin);
  }

  const allInstruments = ACCESSORY_CHART_ITEMS.find((item) => item.id === 'acessorio-flanela-microfibra');
  const violinCompatible = ACCESSORY_CHART_ITEMS.find((item) => item.id === 'acessorio-cravelhas-wittner-finetune');
  const bassOnly = ACCESSORY_CHART_ITEMS.find((item) => item.id === 'acessorio-quiver-couro-contrabaixo');
  assert.ok(allInstruments?.instruments.includes('violino-eletrico'));
  assert.ok(violinCompatible?.instruments.includes('violino-eletrico'));
  assert.deepEqual(bassOnly?.instruments, ['contrabaixo']);
  assert.match(
    bassOnly?.stores.find((store) => store.store === 'amazon')?.url ?? '',
    /contrabaixo%20acustico/i,
  );
});

test('accessory links do not inherit violin-string PDF affiliate links', () => {
  const links = buildMusicFourStoreLinks({
    name: 'Pirastro Piranito',
    searchTerm: 'acessorio musical Pirastro Piranito',
    slug: 'acessorio-pirastro-piranito',
    category: 'acessorios',
  });
  const mercadoLivre = links.find((store) => store.store === 'mercado_livre');

  assert.ok(mercadoLivre);
  assert.equal(mercadoLivre.isDirectAffiliate, false);
  assert.doesNotMatch(mercadoLivre.url, /meli\.la\//i);
});

test('resolveAliExpressWarningBadge flags frequently counterfeited brands and skips honest factory/generic items', () => {
  const counterfeited = [
    { name: 'Thomastik Dominant Violino', category: 'cordas' },
    { name: 'Pirastro Evah Pirazzi Gold', category: 'cordas' },
    { name: 'Breu Gustave Bernardel', category: 'breus' },
    { name: 'Cavalete Despiau Classe A 3 Árvores', category: 'cavaletes' },
    { name: 'Espaleira Kun Original', category: 'espaleiras' },
    { name: 'Estojo Bam Hightech', category: 'estojos' },
    { name: 'Arco CodaBow Diamond NX', category: 'arcos' },
    { name: 'Captador Fishman V-200', category: 'acessorios' },
  ];

  for (const item of counterfeited) {
    assert.equal(
      resolveAliExpressWarningBadge(item),
      'Risco: falsificação',
      `Expected counterfeit warning for ${item.name}`,
    );
  }

  const honest = [
    { name: 'Alice A705 Violino', category: 'cordas' },
    { name: 'Espaleira FOM ME-044', category: 'espaleiras' },
    { name: 'Espaleira Spalla', category: 'espaleiras' },
    { name: 'Orquezz Semi Pró Cello', category: 'cordas' },
    { name: 'Arco Maçaranduba Estudante', category: 'arcos' },
    { name: 'Capa/Bag Simples Contrabaixo', category: 'estojos' },
    { name: 'Breu Rio Claro', category: 'breus' },
    { name: 'Espaleira Paganini', category: 'espaleiras' },
    { name: 'Fibra de Carbono Estudante', category: 'arcos' },
  ];

  for (const item of honest) {
    assert.equal(
      resolveAliExpressWarningBadge(item),
      undefined,
      `Did not expect counterfeit warning for ${item.name}`,
    );
  }
});

test('buildAliExpressSearchUrl disambiguates contrabaixo as upright double bass and accepts official shortlinks', () => {
  const bassUrl = buildAliExpressSearchUrl('corda contrabaixo acustico', 'Corda Contrabaixo');
  assert.match(bassUrl, /pt\.aliexpress\.com\/w\/wholesale-/i);
  assert.match(bassUrl, /upright-double-bass/i);

  assert.equal(isAliExpressAffiliate('https://s.click.aliexpress.com/e/_c3ewxu4w'), true);
  assert.equal(isAliExpressAffiliate('https://pt.aliexpress.com/w/wholesale-dominant.html'), false);

  const links = buildMusicFourStoreLinks({
    name: 'Thomastik Dominant',
    searchTerm: 'corda violino thomastik dominant',
    slug: 'corda-violino-thomastik-dominant',
    category: 'cordas',
  });
  assert.equal(links.length, 5);
  const aliexpress = links.find((store) => store.store === 'aliexpress');
  assert.ok(aliexpress);
  assert.equal(aliexpress.warningBadge, 'Risco: falsificação');
});
