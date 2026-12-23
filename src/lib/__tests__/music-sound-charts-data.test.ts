import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import sharp from 'sharp';
import {
  BOW_CHART_ITEMS,
  BRIDGE_CHART_ITEMS,
  buildDynamicPricePresets,
  buildInstrumentTypeStoreLinks,
  CASE_CHART_ITEMS,
  CHINREST_CHART_ITEMS,
  INSTRUMENT_TYPE_CHART_ITEMS,
  isAllowedChartString,
  NON_VIOLIN_STRINGS,
  parseViolinCatalogToChartItems,
  RECENT_VIOLIN_STRINGS,
  resolveItemPriceRange,
  resolveStringPackImageUrl,
  ROSIN_CHART_ITEMS,
  SHOULDER_REST_CHART_ITEMS,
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

test('INSTRUMENT_TYPE_CHART_ITEMS has 15 ordered levels with local photos, accurate store links and all 5 instruments', () => {
  assert.equal(VIOLIN_TYPE_CHART_ITEMS, INSTRUMENT_TYPE_CHART_ITEMS);
  assert.equal(INSTRUMENT_TYPE_CHART_ITEMS.length, 15);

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

  for (const item of INSTRUMENT_TYPE_CHART_ITEMS) {
    assert.equal(item.tab, 'tipos-instrumento');
    const imageUrl = item.imageUrl ?? '';
    assert.ok(imageUrl.startsWith('/images/music-chart/'), `Missing local image on ${item.id}`);
    const imageDiskPath = path.join(process.cwd(), 'public', imageUrl.replace(/^\//, ''));
    assert.equal(existsSync(imageDiskPath), true, `Image file missing on disk: ${imageDiskPath}`);
    assert.equal(item.stores.length, 4, `Expected 4 stores on ${item.id}`);
    for (const store of item.stores) {
      const hasAffiliateTracking =
        /tag=nicolassan02d-20|campid=5339144991|meli\.la\/|s\.shopee\.com\.br\//i.test(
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
    'Guillaume Rosin',
    'Millant-Deroux Rosin',
    'Thomastik Artist Rosin',
    'Larsen Rosin (Cello / Violino)',
    'Leatherwood Bespoke Rosin',
    'Breu Estudante Nacional',
    'Paganini Rosin',
  ];

  assert.equal(ROSIN_CHART_ITEMS.length, 63);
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
    ['espaleira-michael-estudante', [40, 95]],
    ['espaleira-dolphin-estudante', [40, 95]],
    ['espaleira-spalla-estudante', [40, 95]],
    ['espaleira-paganini', [45, 110]],
    ['espaleira-orquezz', [45, 110]],
    ['espaleira-fom-me-044', [75, 130]],
    ['espaleira-fom-me-054', [75, 130]],
  ];

  assert.equal(SHOULDER_REST_CHART_ITEMS.length, 18);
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

  for (const item of INSTRUMENT_TYPE_CHART_ITEMS) {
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
  };

  assert.equal(INSTRUMENT_TYPE_CHART_ITEMS.length, 15);
  for (const item of INSTRUMENT_TYPE_CHART_ITEMS) {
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
