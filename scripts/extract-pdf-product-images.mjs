import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import sharp from 'sharp';
import {
  PDFDocument,
  PDFName,
  PDFRawStream,
  PDFArray,
  PDFRef,
  PDFDict,
  PDFString,
  PDFHexString,
} from 'pdf-lib';

const PDF_PATH = path.resolve('public/NKL/Grafico de Cordas.pdf');
const OUT_DIR = path.resolve('public/images/music-chart');
const SCRATCH_DIR = path.resolve(
  process.env.EXTRACT_SCRATCH_DIR ||
    'C:/Users/Nicolas Santos/.gemini/antigravity/brain/5be03e98-585f-4012-aac8-9ef51f195afb/scratch',
);
const CONTACT_MODE = process.argv.includes('--inspect');

// High-confidence semantic mapping from PDF Image XObject ref number to output basename.
// Verified visually via contact sheet and zoomed inspection against PDF link coordinates.
const REF_TO_SLUG = {
  535: 'thomastik-vision',
  538: 'thomastik-infeld-blue',
  539: 'thomastik-alphayue',
  540: 'thomastik-prazision',
  541: 'thomastik-ti',
  542: 'thomastik-rondo',
  543: 'thomastik-dominant-pro',
  546: 'thomastik-rondo-gold',
  547: 'thomastik-spirit',
  548: 'thomastik-vision-solo',
  553: 'thomastik-superflexible',
  556: 'thomastik-peter-infeld',
  557: 'larsen-aurora',
  558: 'larsen-original',
  560: 'larsen-virtuoso',
  561: 'larsen-il-cannone-g-soloist',
  562: 'larsen-il-cannone-warm-broad',
  563: 'larsen-il-cannone-direct-focused',
  564: 'larsen-il-cannone-soloist',
  565: 'larsen-il-cannone-gold',
  566: 'larsen-il-cannone-silver',
  567: 'pirastro-obligato',
  573: 'pirastro-eudoxa',
  574: 'pirastro-passione-viola',
  575: 'pirastro-passione-solo',
  577: 'pirastro-tonica',
  582: 'pirastro-chromcor',
  583: 'pirastro-aricore',
  585: 'pirastro-wondertone-solo',
  586: 'pirastro-synoxa',
  587: 'pirastro-piranito',
  588: 'pirastro-perpetual-edition',
  589: 'pirastro-evah-pirazzi',
  590: 'pirastro-evah-pirazzi-gold',
  595: 'pirastro-passione',
  598: 'jargar-superior',
  599: 'jargar-evoke',
  600: 'jargar-young-talent',
  601: 'daddario-prelude',
  606: 'daddario-pro-arte',
  607: 'daddario-helicore',
  612: 'daddario-zyex',
  613: 'daddario-kaplan-amo',
  614: 'warchal-the-beast',
  615: 'warchal-amber',
  616: 'warchal-karneol',
  621: 'warchal-timbre',
  626: 'warchal-brilliant',
  631: 'warchal-ametyst',
  632: 'warchal-esprit',
  638: 'fiddlerman',
  644: 'corelli-crystal',
  645: 'pirastro-perpetual-cadenza',
  651: 'pirastro-chorda',
  653: 'pirastro-gold',
  662: 'daddario-kaplan-vivo',
  1388: 'thomastik-dominant',
  1411: 'thomastik-dynamo',
  1418: 'thomastik-dynamo-solo',
  1425: 'thomastik-vision-titanium-solo',
  1432: 'thomastik-vision-titanium-orchestra',
  1451: 'thomastik-spirocore',
  1458: 'thomastik-infeld-red',
  1465: 'larsen-tzigane',
  1472: 'pirastro-violino',
  1491: 'pirastro-oliv',
  1510: 'pirastro-flexocor-permanent',
  1532: 'jargar-classic',
};

function mulMat(a, b) {
  return [
    a[0] * b[0] + a[2] * b[1],
    a[1] * b[0] + a[3] * b[1],
    a[0] * b[2] + a[2] * b[3],
    a[1] * b[2] + a[3] * b[3],
    a[0] * b[4] + a[2] * b[5] + a[4],
    a[1] * b[4] + a[3] * b[5] + a[5],
  ];
}

function applyMat(m, x, y) {
  return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
}

function getFilterName(dict) {
  const f = dict.get(PDFName.of('Filter'));
  if (!f) return '';
  if (f instanceof PDFArray) {
    return Array.from({ length: f.size() }, (_, i) => f.lookup(i)?.toString() || '').join(',');
  }
  return f.toString();
}

function decodeStreamBytes(stream) {
  const filter = getFilterName(stream.dict);
  if (filter.includes('FlateDecode')) {
    return zlib.inflateSync(stream.contents);
  }
  return Buffer.from(stream.contents);
}

function decodeChannels(doc, dict) {
  const cs = dict.get(PDFName.of('ColorSpace'));
  if (!cs) return 3;
  const resolved = doc.context.lookup(cs);
  if (resolved instanceof PDFName) {
    const name = resolved.toString();
    if (name === '/DeviceGray') return 1;
    if (name === '/DeviceCMYK') return 4;
    return 3;
  }
  if (resolved instanceof PDFArray && resolved.size() > 0) {
    const first = resolved.lookup(0)?.toString();
    if (first === '/ICCBased' && resolved.size() > 1) {
      const profile = doc.context.lookup(resolved.get(1));
      const n = profile?.dict?.get(PDFName.of('N'))?.asNumber?.();
      if (n === 1 || n === 3 || n === 4) return n;
    }
    if (first === '/DeviceGray') return 1;
    if (first === '/DeviceCMYK') return 4;
  }
  return 3;
}

function extractUri(actionOrDict, doc) {
  if (!actionOrDict) return null;
  const dict = doc.context.lookup(actionOrDict);
  if (!(dict instanceof PDFDict)) return null;
  const uriObj = dict.get(PDFName.of('URI'));
  if (uriObj instanceof PDFString || uriObj instanceof PDFHexString) {
    return uriObj.decodeText();
  }
  const a = dict.get(PDFName.of('A'));
  if (a) return extractUri(a, doc);
  return null;
}

async function decodeImageToRgbaPngBuffer(doc, obj, w, h) {
  const filter = getFilterName(obj.dict);
  if (filter.includes('DCTDecode')) {
    return Buffer.from(obj.contents);
  }
  const raw = decodeStreamBytes(obj);
  const channels = decodeChannels(doc, obj.dict);
  const expected = w * h * channels;

  if (raw.length < expected) {
    throw new Error(`Unexpected raw size ${raw.length} < ${expected} (${w}x${h}x${channels})`);
  }

  let baseBuf = raw.subarray(0, expected);
  const smaskRef = obj.dict.get(PDFName.of('SMask'));
  let imgSharp;

  if (channels === 1) {
    imgSharp = sharp(baseBuf, { raw: { width: w, height: h, channels: 1 } }).toColorspace('srgb');
  } else if (channels === 3) {
    imgSharp = sharp(baseBuf, { raw: { width: w, height: h, channels: 3 } });
  } else if (channels === 4) {
    const rgb = Buffer.alloc(w * h * 3);
    for (let i = 0; i < w * h; i++) {
      const c = baseBuf[i * 4] / 255;
      const m = baseBuf[i * 4 + 1] / 255;
      const y = baseBuf[i * 4 + 2] / 255;
      const k = baseBuf[i * 4 + 3] / 255;
      rgb[i * 3] = Math.round(255 * (1 - c) * (1 - k));
      rgb[i * 3 + 1] = Math.round(255 * (1 - m) * (1 - k));
      rgb[i * 3 + 2] = Math.round(255 * (1 - y) * (1 - k));
    }
    imgSharp = sharp(rgb, { raw: { width: w, height: h, channels: 3 } });
  } else {
    throw new Error(`Unsupported channel count: ${channels}`);
  }

  if (smaskRef) {
    const smaskObj = doc.context.lookup(smaskRef);
    if (smaskObj instanceof PDFRawStream) {
      const sw = smaskObj.dict.get(PDFName.of('Width'))?.asNumber?.() ?? 0;
      const sh = smaskObj.dict.get(PDFName.of('Height'))?.asNumber?.() ?? 0;
      const sraw = decodeStreamBytes(smaskObj);
      if (sw === w && sh === h && sraw.length >= w * h) {
        const rgbRaw = await imgSharp.removeAlpha().raw().toBuffer();
        const rgba = Buffer.alloc(w * h * 4);
        for (let i = 0; i < w * h; i++) {
          rgba[i * 4] = rgbRaw[i * 3];
          rgba[i * 4 + 1] = rgbRaw[i * 3 + 1];
          rgba[i * 4 + 2] = rgbRaw[i * 3 + 2];
          rgba[i * 4 + 3] = sraw[i];
        }
        return sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
      }
    }
  }

  return imgSharp.ensureAlpha().png().toBuffer();
}

function collectPlacements(doc, page) {
  const placements = [];

  function walkContent(streamObj, resources, ctm, depth = 0) {
    if (depth > 20 || !streamObj) return;
    let buf;
    try {
      buf = decodeStreamBytes(streamObj);
    } catch {
      return;
    }
    const text = buf.toString('latin1');
    const tokens = text.match(/\/[^\s\/\[\]<>(){}]+|[-+]?(?:\d+\.?\d*|\.\d+)|[A-Za-z\*'"]+/g) || [];
    const operandStack = [];
    const matStack = [];
    let cur = ctm.slice();
    const xobjs = resources?.lookup?.(PDFName.of('XObject'));

    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (t === 'q') {
        matStack.push(cur.slice());
        operandStack.length = 0;
      } else if (t === 'Q') {
        if (matStack.length > 0) cur = matStack.pop();
        operandStack.length = 0;
      } else if (t === 'cm') {
        if (operandStack.length >= 6) {
          const vals = operandStack.slice(-6).map(Number);
          if (vals.every(Number.isFinite)) {
            cur = mulMat(cur, vals);
          }
        }
        operandStack.length = 0;
      } else if (t === 'Do') {
        const name = operandStack.pop();
        operandStack.length = 0;
        if (name && name.startsWith('/') && xobjs) {
          const key = PDFName.of(name.slice(1));
          const refOrObj = xobjs.get(key);
          const obj = doc.context.lookup(refOrObj);
          if (obj && obj.dict) {
            const sub = obj.dict.get(PDFName.of('Subtype'))?.toString();
            if (sub === '/Image') {
              const p0 = applyMat(cur, 0, 0);
              const p1 = applyMat(cur, 1, 0);
              const p2 = applyMat(cur, 0, 1);
              const p3 = applyMat(cur, 1, 1);
              const xs = [p0[0], p1[0], p2[0], p3[0]];
              const ys = [p0[1], p1[1], p2[1], p3[1]];
              placements.push({
                refNum: refOrObj instanceof PDFRef ? refOrObj.objectNumber : -1,
                name,
                w: obj.dict.get(PDFName.of('Width'))?.asNumber?.() ?? 0,
                h: obj.dict.get(PDFName.of('Height'))?.asNumber?.() ?? 0,
                x1: Math.min(...xs),
                y1: Math.min(...ys),
                x2: Math.max(...xs),
                y2: Math.max(...ys),
              });
            } else if (sub === '/Form') {
              const matArr = obj.dict.get(PDFName.of('Matrix'));
              let fm = cur;
              if (matArr instanceof PDFArray && matArr.size() === 6) {
                const mv = [0, 1, 2, 3, 4, 5].map((k) => matArr.lookup(k)?.asNumber?.() ?? 0);
                fm = mulMat(cur, mv);
              }
              const subResRef = obj.dict.get(PDFName.of('Resources'));
              const subRes = subResRef ? doc.context.lookup(subResRef) : resources;
              walkContent(obj, subRes, fm, depth + 1);
            }
          }
        }
      } else if (/^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(t) || t.startsWith('/')) {
        operandStack.push(t);
        if (operandStack.length > 24) operandStack.shift();
      } else {
        operandStack.length = 0;
      }
    }
  }

  const contents = page.node.Contents();
  const cObj = doc.context.lookup(contents);
  const pageRes = page.node.Resources();
  if (cObj instanceof PDFArray) {
    for (let i = 0; i < cObj.size(); i++) {
      walkContent(cObj.lookup(i), pageRes, [1, 0, 0, 1, 0, 0], 0);
    }
  } else {
    walkContent(cObj, pageRes, [1, 0, 0, 1, 0, 0], 0);
  }
  return placements;
}

function collectLinks(doc, page) {
  const annots = page.node.Annots();
  if (!annots) return [];
  const links = [];
  for (let i = 0; i < annots.size(); i++) {
    const a = annots.lookup(i);
    if (!(a instanceof PDFDict)) continue;
    if (a.get(PDFName.of('Subtype'))?.toString() !== '/Link') continue;
    const rect = a.get(PDFName.of('Rect'));
    const uri = extractUri(a, doc);
    if (!rect || !uri) continue;
    const r = [0, 1, 2, 3].map((k) => rect.lookup(k)?.asNumber?.() ?? 0);
    links.push({
      x1: Math.min(r[0], r[2]),
      y1: Math.min(r[1], r[3]),
      x2: Math.max(r[0], r[2]),
      y2: Math.max(r[1], r[3]),
      cx: (r[0] + r[2]) / 2,
      cy: (r[1] + r[3]) / 2,
      uri,
    });
  }
  return links;
}

function findNearestLinkHint(placement, links) {
  if (!placement) return '';
  const cx = (placement.x1 + placement.x2) / 2;
  const cy = (placement.y1 + placement.y2) / 2;
  const nearby = links
    .map((l) => {
      const dist = Math.hypot(l.cx - cx, l.cy - cy);
      return { l, dist };
    })
    .filter((entry) => entry.dist < 120)
    .sort((a, b) => a.dist - b.dist);

  for (const entry of nearby) {
    try {
      const u = new URL(entry.l.uri);
      if (u.hostname.includes('ebay')) {
        const nkw = u.searchParams.get('_nkw');
        const cid = u.searchParams.get('customid');
        if (nkw || cid) return `d=${entry.dist.toFixed(0)} cid=${cid || '-'} nkw=${nkw || '-'}`;
      }
      if (u.hostname.includes('amazon')) {
        const k = u.searchParams.get('k');
        if (k) return `d=${entry.dist.toFixed(0)} amz=${k}`;
      }
    } catch {
      // ignore invalid URL
    }
  }
  return nearby[0] ? `d=${nearby[0].dist.toFixed(0)} ${nearby[0].l.uri.slice(0, 42)}` : '';
}

async function buildContactSheet(entries, outPath) {
  const cols = 8;
  const cellW = 160;
  const cellH = 160;
  const rows = Math.ceil(entries.length / cols);
  const sheetW = cols * cellW;
  const sheetH = rows * cellH;
  const composites = [];

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const left = col * cellW;
    const top = row * cellH;

    const thumb = await sharp(entry.pngBuf)
      .resize(112, 112, { fit: 'contain', background: { r: 245, g: 245, b: 245, alpha: 1 } })
      .toBuffer();

    const safeLabel = `#${entry.refNum} (${entry.w}x${entry.h})`;
    const safeSub = entry.posLabel || '';
    const svg = Buffer.from(
      `<svg width="${cellW}" height="${cellH}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${cellW}" height="${cellH}" fill="#ffffff" stroke="#d4d4d8" stroke-width="1"/>
        <text x="8" y="136" font-family="Arial,sans-serif" font-size="11" font-weight="bold" fill="#18181b">${safeLabel}</text>
        <text x="8" y="150" font-family="Arial,sans-serif" font-size="9" fill="#52525b">${safeSub}</text>
      </svg>`,
    );

    composites.push({ input: svg, left, top });
    composites.push({ input: thumb, left: left + 24, top: top + 8 });
  }

  await sharp({
    create: { width: sheetW, height: sheetH, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } },
  })
    .composite(composites)
    .png()
    .toFile(outPath);
}

async function main() {
  const bytes = fs.readFileSync(PDF_PATH);
  const doc = await PDFDocument.load(bytes);
  const page = doc.getPage(0);

  // Collect all SMask object numbers so we never extract raw grayscale masks as products
  const smaskRefs = new Set();
  for (const [, obj] of doc.context.enumerateIndirectObjects()) {
    if (obj instanceof PDFRawStream && obj.dict.get(PDFName.of('Subtype'))?.toString() === '/Image') {
      const sm = obj.dict.get(PDFName.of('SMask'));
      if (sm instanceof PDFRef) smaskRefs.add(sm.objectNumber);
    }
  }

  const placements = collectPlacements(doc, page);
  const placementByRef = new Map();
  for (const p of placements) {
    if (p.refNum > 0 && !placementByRef.has(p.refNum)) {
      placementByRef.set(p.refNum, p);
    }
  }
  const links = collectLinks(doc, page);

  const candidates = [];
  let totalImages = 0;
  let skippedFilters = 0;

  for (const [ref, obj] of doc.context.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFRawStream)) continue;
    if (obj.dict.get(PDFName.of('Subtype'))?.toString() !== '/Image') continue;
    totalImages++;
    const refNum = ref.objectNumber;
    if (smaskRefs.has(refNum)) {
      skippedFilters++;
      continue;
    }
    const w = obj.dict.get(PDFName.of('Width'))?.asNumber?.() ?? 0;
    const h = obj.dict.get(PDFName.of('Height'))?.asNumber?.() ?? 0;
    const maxDim = Math.max(w, h);
    const minDim = Math.min(w, h);
    const aspect = minDim > 0 ? maxDim / minDim : 99;
    if (maxDim > 1200 || minDim < 24 || aspect > 3.5) {
      skippedFilters++;
      continue;
    }
    const placement = placementByRef.get(refNum) || null;
    const linkHint = findNearestLinkHint(placement, links);
    const pngBuf = await decodeImageToRgbaPngBuffer(doc, obj, w, h);

    candidates.push({
      refNum,
      w,
      h,
      placement,
      posLabel: placement
        ? `${Math.round(placement.x1)},${Math.round(placement.y1)} (${Math.round(placement.x2 - placement.x1)}x${Math.round(placement.y2 - placement.y1)})`
        : 'unplaced',
      linkHint,
      pngBuf,
    });
  }

  candidates.sort((a, b) => {
    const ay = a.placement ? a.placement.y1 : -1;
    const by = b.placement ? b.placement.y1 : -1;
    if (by !== ay) return by - ay;
    const ax = a.placement ? a.placement.x1 : -1;
    const bx = b.placement ? b.placement.x1 : -1;
    return ax - bx;
  });

  console.log(`Total Image XObjects: ${totalImages}`);
  console.log(`Skipped (SMask / size / aspect): ${skippedFilters}`);
  console.log(`Valid candidate images: ${candidates.length}`);
  console.log(`Placements resolved: ${placements.length}`);
  console.log(`Link annotations parsed: ${links.length}`);

  if (CONTACT_MODE) {
    fs.mkdirSync(SCRATCH_DIR, { recursive: true });
    const manifest = candidates.map((c) => ({
      refNum: c.refNum,
      w: c.w,
      h: c.h,
      pos: c.posLabel,
      linkHint: c.linkHint,
    }));
    fs.writeFileSync(path.join(SCRATCH_DIR, 'pdf-images-manifest.json'), JSON.stringify(manifest, null, 2));
    await buildContactSheet(candidates, path.join(SCRATCH_DIR, 'contact-sheet.png'));
    console.log(`Wrote inspection sheet and manifest to ${SCRATCH_DIR}`);
    for (const c of candidates) {
      console.log(`  ref=${c.refNum} ${c.w}x${c.h} pos=${c.posLabel} ${c.linkHint}`);
    }
    return;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  let exported = 0;
  for (const c of candidates) {
    const mappedSlug = REF_TO_SLUG[c.refNum];
    if (!mappedSlug) continue;
    const outFile = path.join(OUT_DIR, `${mappedSlug}.webp`);
    await sharp(c.pngBuf)
      .resize(120, 120, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
      .webp({ quality: 86, alphaQuality: 90 })
      .toFile(outFile);
    exported++;
  }
  console.log(`Exported ${exported} mapped .webp thumbnails to ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
