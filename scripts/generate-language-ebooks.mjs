import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const outputDir = path.join(process.cwd(), 'private-assets', 'guias');
const previewOutPath = path.join(process.cwd(), 'src', 'lib', 'language-ebook-previews.generated.json');
const colors = ['#102746', '#1d4ed8', '#c2410c', '#047857', '#7e22ce', '#b45309'];
const LANGUAGE_SLUGS = [
  'espanhol',
  'italiano',
  'frances',
  'alemao',
  'russo',
  'chines',
  'japones',
  'coreano',
  'arabe',
];

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/gu, '&amp;')
    .replace(/</gu, '&lt;')
    .replace(/>/gu, '&gt;')
    .replace(/"/gu, '&quot;');

const colorWords = (value) =>
  String(value ?? '')
    .split(/(\s+)/u)
    .map((part, index) =>
      /\S/u.test(part)
        ? `<span style="color:${colors[Math.floor(index / 2) % colors.length]}">${escapeHtml(part)}</span>`
        : part,
    )
    .join('');

function validateLanguage(language) {
  if (!Array.isArray(language.lessons) || language.lessons.length !== 100) {
    throw new Error(`[${language.slug}] Esperadas 100 lições, recebidas ${language.lessons?.length ?? 0}`);
  }
  const seenTargets = new Set();
  let totalExamples = 0;
  for (const lesson of language.lessons) {
    if (!Array.isArray(lesson.examples) || lesson.examples.length !== 5) {
      throw new Error(`[${language.slug}] Lição ${lesson.number} deve ter exatamente 5 exemplos`);
    }
    for (const ex of lesson.examples) {
      totalExamples += 1;
      const target = String(ex.target ?? '').trim();
      if (/\(\d{1,3}\)\s*$/u.test(target)) {
        throw new Error(`[${language.slug}] Hack numérico detectado na lição ${lesson.number}: ${target}`);
      }
      seenTargets.add(target.toLowerCase());
    }
  }
  if (totalExamples !== 500 || seenTargets.size < 490) {
    throw new Error(
      `[${language.slug}] Falha de unicidade: total=${totalExamples}, únicos=${seenTargets.size} (mínimo 490)`,
    );
  }
  return { totalExamples, uniqueTargets: seenTargets.size };
}

function groupModules(lessons) {
  const map = new Map();
  for (const lesson of lessons) {
    const key = lesson.module ?? Math.ceil(lesson.number / 10);
    if (!map.has(key)) {
      map.set(key, {
        module: key,
        title: lesson.moduleTitle ?? `Módulo ${key}`,
        lessons: [],
      });
    }
    map.get(key).lessons.push({
      number: lesson.number,
      title: lesson.title,
    });
  }
  return [...map.values()].sort((a, b) => a.module - b.module);
}

function htmlFor(language) {
  const modules = groupModules(language.lessons);
  const isRtl = language.slug === 'arabe';
  const dirAttr = isRtl ? ' dir="rtl"' : '';

  const tocHtml = modules
    .map(
      (mod) => `
      <div class="toc-mod">
        <p class="toc-mod-title">Módulo ${mod.module} — ${escapeHtml(mod.title)}</p>
        <ul>
          ${mod.lessons.map((l) => `<li><b>${String(l.number).padStart(3, '0')}</b> ${escapeHtml(l.title)}</li>`).join('')}
        </ul>
      </div>`,
    )
    .join('');

  const scriptPointsHtml = (language.scriptNote?.points ?? [])
    .map(
      (p) => `
      <div class="script-item">
        <strong>${escapeHtml(p.label)}</strong>
        ${p.example ? `<span class="script-ex"${dirAttr}>${escapeHtml(p.example)}</span>` : ''}
        <p>${escapeHtml(p.tip)}</p>
      </div>`,
    )
    .join('');

  const dialoguesHtml = (language.dialogues ?? [])
    .map(
      (d, idx) => `
      <section class="page dialogue-page">
        <p class="kicker">DIÁLOGO REAL ${idx + 1} DE ${language.dialogues.length}</p>
        <h2>${escapeHtml(d.title)}</h2>
        <p class="lead">${escapeHtml(d.context)}</p>
        <div class="dialogue-box">
          ${d.lines
            .map(
              (line) => `
              <div class="d-line">
                <span class="speaker">${escapeHtml(line.speaker)}</span>
                <p class="target"${dirAttr}>${escapeHtml(line.target)}</p>
                ${line.translit ? `<p class="translit">${escapeHtml(line.translit)}</p>` : ''}
                <p class="pt">${escapeHtml(line.pt)}</p>
              </div>`,
            )
            .join('')}
        </div>
      </section>`,
    )
    .join('');

  const templatesHtml = (language.templates ?? [])
    .map(
      (t, idx) => `
      <div class="tpl-card">
        <p class="kicker">MODELO ${idx + 1} · ${escapeHtml(t.title)}</p>
        <p class="target"${dirAttr}>${escapeHtml(t.target)}</p>
        ${t.translit ? `<p class="translit">${escapeHtml(t.translit)}</p>` : ''}
        <p class="pt"><strong>Tradução:</strong> ${escapeHtml(t.pt)}</p>
      </div>`,
    )
    .join('');

  const lessonsHtml = language.lessons
    .map((lesson) => {
      const examplesHtml = lesson.examples
        .map(
          (ex) => `
          <li>
            <strong class="ex-target"${dirAttr}>${colorWords(ex.target)}</strong>
            ${ex.translit ? `<span class="ex-translit">${escapeHtml(ex.translit)}</span>` : ''}
            <span class="ex-pt">${colorWords(ex.pt)}</span>
            <a href="https://pt.youglish.com/pronounce/${encodeURIComponent(ex.target)}/${language.audio}" target="_blank" rel="noreferrer">Ouvir pronúncia real</a>
          </li>`,
        )
        .join('');

      return `
      <section class="page lesson">
        <div class="lesson-head">
          <p class="kicker">MÓDULO ${lesson.module} · ${escapeHtml(lesson.moduleTitle)}</p>
          <span class="badge">LIÇÃO ${String(lesson.number).padStart(3, '0')}/100</span>
        </div>
        <h2>${escapeHtml(lesson.title)}</h2>
        <div class="focus-box">
          <strong>Foco desta lição:</strong> ${escapeHtml(lesson.focus)}
        </div>
        <ol class="examples-list">${examplesHtml}</ol>
        <div class="exercise"><b>Prática imediata:</b> ${escapeHtml(lesson.exercise)}</div>
        <span class="page-number">Pág. ${String(lesson.number + 10).padStart(3, '0')}</span>
      </section>`;
    })
    .join('');

  const habit = Array.from({ length: 30 }, (_, i) => `<span>${String(i + 1).padStart(2, '0')}<i></i></span>`).join('');

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${escapeHtml(language.title)} · Portal NKL</title>
  <style>
    @page{size:A5;margin:0}
    *{box-sizing:border-box}
    body{margin:0;background:#dbe3ec;color:#142136;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.4}
    .page{width:148mm;min-height:210mm;margin:16px auto;padding:13mm 12mm;background:#fffdf9;page-break-after:always;position:relative}
    .cover{background:linear-gradient(150deg,#0b1d35,#164b80 60%,#cf6435);color:#fff;display:flex;flex-direction:column;justify-content:center}
    .cover h1,.lesson h2,.dialogue-page h2,.intro h2{font-family:Georgia,serif;margin:0 0 4mm}
    .cover h1{font-size:32px;line-height:1.08}
    .cover .sub{font-size:13px;line-height:1.45;opacity:.92;max-width:110mm}
    .cover .meta{margin-top:10mm;padding-top:4mm;border-top:1px solid rgba(255,255,255,.35);font-size:10px;letter-spacing:1.2px;text-transform:uppercase}
    .kicker{color:#1d5fa7;font-size:8.5px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;margin:0 0 2mm}
    .cover .kicker{color:#ffd2bc}
    .lead{font-size:10.5px;color:#324156;margin:0 0 4mm;line-height:1.45}
    .lesson-head{display:flex;justify-content:space-between;align-items:center;gap:4mm}
    .badge{background:#eef4fb;border:1px solid #c6daf2;color:#11417a;font-size:8.5px;font-weight:bold;padding:1.5mm 3mm;border-radius:10px;white-space:nowrap}
    .lesson h2,.intro h2,.dialogue-page h2{font-size:19px;color:#0e2a4d;line-height:1.18}
    .focus-box{background:#f2f6fb;border-left:3px solid #1d5fa7;padding:2.8mm 3.5mm;margin:3mm 0 4mm;font-size:9.8px;color:#1f334d}
    .examples-list{list-style:decimal;padding-left:5mm;margin:0;display:grid;gap:3.2mm}
    .examples-list li{padding-bottom:2.4mm;border-bottom:1px dashed #d6dee8}
    .examples-list li:last-child{border-bottom:0}
    .ex-target{display:block;font-size:12px;line-height:1.35;font-weight:bold}
    .ex-translit{display:block;font-size:9.2px;color:#475569;font-style:italic;margin-top:0.7mm}
    .ex-pt{display:block;font-size:9.8px;margin-top:0.8mm}
    .examples-list a{display:inline-block;margin-top:1mm;color:#1d5fa7;font-size:8.5px;font-weight:bold;text-decoration:none}
    .exercise{margin-top:4mm;padding:3mm 3.5mm;border-left:3px solid #c85c2e;background:#fff2eb;font-size:9.6px;line-height:1.4}
    .script-grid{display:grid;grid-template-columns:1fr;gap:2.5mm}
    .script-item{border:1px solid #d5e0ec;background:#f7faff;padding:2.5mm 3mm;border-radius:2mm}
    .script-item strong{display:block;color:#0e2a4d;font-size:10px}
    .script-ex{display:inline-block;background:#e4eef9;padding:0.5mm 2mm;border-radius:1mm;font-weight:bold;font-size:9.5px;margin:1mm 0}
    .script-item p{margin:0.5mm 0 0;font-size:9.2px;color:#334155}
    .dialogue-box{display:grid;gap:2.8mm}
    .d-line{border:1px solid #dbe3ec;border-radius:2mm;padding:2.4mm 3mm;background:#fafcff}
    .speaker{display:inline-block;font-size:8px;font-weight:bold;text-transform:uppercase;color:#1d5fa7;letter-spacing:1px}
    .d-line p{margin:0.8mm 0 0}
    .target{font-weight:bold;font-size:11px;color:#0b1d35}
    .translit{font-style:italic;font-size:9px;color:#475569}
    .pt{font-size:9.5px;color:#334155}
    .tpl-card{border:1px solid #d5e0ec;background:#f9fbfe;border-radius:2mm;padding:3.5mm;margin-bottom:4mm}
    .toc-grid{display:grid;grid-template-columns:1fr 1fr;gap:3mm}
    .toc-mod{border:1px solid #dde5ef;padding:2.2mm;border-radius:1.5mm;break-inside:avoid}
    .toc-mod-title{font-weight:bold;font-size:8.6px;color:#103a6c;margin:0 0 1.4mm}
    .toc-mod ul{list-style:none;padding:0;margin:0;display:grid;gap:0.7mm;font-size:7.6px;color:#334155}
    .toc-mod b{color:#c2410c;margin-right:1mm}
    .habit{display:grid;grid-template-columns:repeat(5,1fr);gap:3.5mm;margin-top:4mm}
    .habit span{text-align:center;font-size:9px;font-weight:bold;color:#334155}
    .habit i{display:block;height:12mm;border:1px solid #94a3b8;border-radius:1.5mm;margin-top:1.5mm}
    .prompt-box{background:#0f1f36;color:#f1f5f9;padding:4mm;border-radius:2mm;font-family:monospace;font-size:9.2px;line-height:1.45;margin:3mm 0}
    .page-number{position:absolute;bottom:6mm;right:12mm;font-size:8.5px;color:#64748b;font-weight:bold}
    @media print{body{background:#fff}.page{margin:0}}
  </style></head><body>
    <section class="page cover">
      <p class="kicker">PORTAL NKL · EDIÇÃO COMPLETA (${escapeHtml(language.nativeName)})</p>
      <h1>${escapeHtml(language.title)}</h1>
      <p class="sub">${escapeHtml(language.subtitle ?? '100 lições únicas e progressivas, 500 frases traduzidas, diálogos reais e modelos profissionais para leitura confortável no celular.')}</p>
      <p class="meta">10 módulos · 100 lições únicas · 500 frases reais · 4 diálogos · 3 modelos</p>
    </section>

    <section class="page intro">
      <p class="kicker">COMO USAR EM 15 MINUTOS POR DIA</p>
      <h2>Método 15-15-15: leia, fale e aplique.</h2>
      <p class="lead">Este material foi construído sem decoreba vazia. Cada lição entrega 5 frases reais ligadas ao mesmo tema para você construir memória de uso imediato.</p>
      <div class="script-grid">
        <div class="script-item"><strong>1. Leia com o olho e o ouvido (5 min)</strong><p>Leia cada frase colorida junto com a tradução. Clique em "Ouvir pronúncia real" para escutar falantes nativos em contexto.</p></div>
        <div class="script-item"><strong>2. Adapte e fale em voz alta (5 min)</strong><p>Faça o exercício imediato no fim da página. Troque um nome, horário ou profissão por dados da sua rotina real e fale 3 vezes.</p></div>
        <div class="script-item"><strong>3. Simule com IA (5 min)</strong><p>Cole suas frases no prompt tutor da página seguinte e peça correção delicada com explicação em português.</p></div>
      </div>
      <div class="focus-box" style="margin-top:6mm"><strong>Promessa honesta:</strong> dominar um idioma amplia oportunidades de estudo, trabalho remoto e renda, mas depende da sua consistência diária.</div>
    </section>

    <section class="page intro">
      <p class="kicker">GUIA DE SOBREVIVÊNCIA · ${escapeHtml(language.name.toUpperCase())}</p>
      <h2>${escapeHtml(language.scriptNote?.heading ?? `Guia prático de pronúncia em ${language.name}`)}</h2>
      <p class="lead">${escapeHtml(language.scriptNote?.intro ?? '')}</p>
      <div class="script-grid">${scriptPointsHtml}</div>
    </section>

    <section class="page intro">
      <p class="kicker">TUTOR IA PARTICULAR + HÁBITO DE 30 DIAS</p>
      <h2>Seu prompt pronto de correção</h2>
      <div class="prompt-box">Atue como tutor paciente de ${escapeHtml(language.name)} para falante de português. Vou escrever 3 frases da minha lição de hoje. Corrija sem apagar minha intenção, explique cada ajuste em português simples e me faça 1 pergunta curta em ${escapeHtml(language.name)} para continuar a conversa. Nunca peça dados pessoais.</div>
      <h2 style="margin-top:6mm;font-size:15px">Rastreador dos primeiros 30 dias</h2>
      <div class="habit">${habit}</div>
    </section>

    ${dialoguesHtml}

    <section class="page intro">
      <p class="kicker">MODELOS PRONTOS PARA USO REAL</p>
      <h2>E-mail, mensagem e apresentação em ${escapeHtml(language.name)}</h2>
      ${templatesHtml}
    </section>

    <section class="page intro">
      <p class="kicker">SUMÁRIO COMPLETO · 10 MÓDULOS E 100 LIÇÕES</p>
      <h2 style="font-size:16px">Seu mapa do zero à autonomia</h2>
      <div class="toc-grid">${tocHtml}</div>
    </section>

    ${lessonsHtml}
  </body></html>`;
}

async function pdfFor(html) {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 559, height: 794 }, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: 'load' });
    return await page.pdf({
      format: 'A5',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '0', right: '0', bottom: '0', left: '0' },
    });
  } finally {
    await browser.close();
  }
}

const onlyIndex = process.argv.indexOf('--only');
const onlySlugs =
  onlyIndex !== -1 && process.argv[onlyIndex + 1]
    ? new Set(process.argv[onlyIndex + 1].split(',').map((item) => item.trim()).filter(Boolean))
    : null;

const skipPdf = process.argv.includes('--skip-pdf');

await mkdir(outputDir, { recursive: true });
const previews = {};

for (const slug of LANGUAGE_SLUGS) {
  const modPath = `./language-ebooks-data/${slug}.mjs`;
  const language = (await import(modPath)).default;
  const stats = validateLanguage(language);

  previews[slug] = {
    slug: language.slug,
    name: language.name,
    nativeName: language.nativeName,
    title: language.title,
    audio: language.audio,
    subtitle: language.subtitle ?? '',
    scriptNote: language.scriptNote,
    sampleDialogue: language.dialogues?.[0] ?? null,
    sampleLessons: language.lessons.slice(0, 5),
    modules: groupModules(language.lessons),
    totalLessons: language.lessons.length,
    totalExamples: stats.totalExamples,
  };

  if (onlySlugs && !onlySlugs.has(slug)) continue;

  const base = `${language.slug}-para-ganhar-possibilidades`;
  const html = htmlFor(language);
  await writeFile(path.join(outputDir, `${base}.html`), html, 'utf8');

  if (!skipPdf) {
    const pdfBuffer = await pdfFor(html);
    await writeFile(path.join(outputDir, `${base}.pdf`), pdfBuffer);
  }

  const markdown = language.lessons
    .map((lesson) => {
      const lines = lesson.examples.map((ex) =>
        ex.translit ? `- ${ex.target} [${ex.translit}] (${ex.pt})` : `- ${ex.target} (${ex.pt})`,
      );
      return `## ${lesson.number}. ${lesson.title} (${lesson.moduleTitle})\n\n**Foco:** ${lesson.focus}\n\n${lines.join('\n')}\n\n**Exercício:** ${lesson.exercise}`;
    })
    .join('\n\n');
  await writeFile(path.join(outputDir, `${base}.md`), `# ${language.title}\n\n${markdown}\n`, 'utf8');
  console.log(
    `[OK] ${base}: ${language.lessons.length} lições | ${stats.totalExamples} frases | ${stats.uniqueTargets} únicas | pdf=${!skipPdf}`,
  );
}

await writeFile(previewOutPath, `${JSON.stringify(previews, null, 2)}\n`, 'utf8');
console.log(`[OK] Previews atualizados em ${previewOutPath}`);
