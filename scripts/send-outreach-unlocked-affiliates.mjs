import fs from 'node:fs';
import path from 'node:path';

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvLocal();

const apiKey = process.env.RESEND_API_KEY?.trim();
if (!apiKey) {
  console.error('Missing RESEND_API_KEY in environment or .env.local');
  process.exit(1);
}

const fromAddress = 'Nicolas Santos · Portal NKL <contato@nkloficial.com.br>';
const replyToAddress = 'contato@nkloficial.com.br';

const PROOF_EN =
  'Our distribution is 100% organic (zero paid search / zero Google Ads) via short-form video, viral Threads posts, WhatsApp PDF guides, and curated educational tracks — recently generating ~120 Honeygain referrals, ~80 Respondent referrals, and 77 Babel Audio referrals, plus an active SubID-tracked 30-day Brazil pilot with Voissy.';

const UNLOCKED_EMAILS = [
  {
    slug: 'heygen-affiliates',
    company: 'HeyGen (Affiliates)',
    to: 'affiliates@heygen.com',
    subject: 'Brazil video creator & 28-lesson AI course partnership — Portal NKL x HeyGen',
    text: `Hi HeyGen Affiliate Team,

Sam from your support team shared this direct address for reviewing our Brazil affiliate and tracking proposal.

To be clear on eligibility right away: Portal NKL (nkloficial.com.br) is not an SEO- or blog-only site, and we run zero paid search. Alongside our curated hub of 65+ vetted remote-work platforms, we run:
- A structured 28-lesson AI Masterclass course (nkloficial.com.br/ia/curso) teaching practical AI workflows, including video creation and voiceover;
- Original short-form vertical video tutorials (Instagram Reels, TikTok, and YouTube Shorts) in Portuguese;
- A dedicated AI tools directory (nkloficial.com.br/ia/guia-ferramentas) where HeyGen is already featured inside our AI Video Production track;
- A v2 WhatsApp PDF guide distributed organically to Brazilian creators and freelancers.

${PROOF_EN}

We would love to review approval for the HeyGen Affiliate Creator Program and align on channel-level SubID tracking (Course vs. Short-Form Video vs. Site vs. WhatsApp PDF) so your team can audit conversion quality directly.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'heygen-partnership',
    company: 'HeyGen (Partnerships)',
    to: 'partnership@heygen.com',
    subject: 'Broader Brazil AI education & creator campaign partnership — Portal NKL x HeyGen',
    text: `Hi HeyGen Partnerships Team,

Sam from HeyGen Support directed me here for broader campaign and co-marketing partnerships beyond the standard affiliate link.

I'm Nicolas Santos, founder of Portal NKL (nkloficial.com.br), a Brazilian AI education and remote-income platform featuring:
- A 28-lesson practical AI Masterclass course (/ia/curso) and 32-prompt library in Portuguese;
- A dedicated AI tools catalog (/ia/guia-ferramentas) and AI Video Production track where HeyGen is already listed;
- Original short-form Portuguese video tutorials (Reels, TikTok, YouTube Shorts) and Threads content;
- Zero paid search — 100% organic creator and educational distribution.

${PROOF_EN}

If your team is exploring Brazil-focused AI video education campaigns or tracked creator pilots, I would love to run a zero-upfront-cost 30-day pilot with separate SubIDs per channel so you can measure activation and retention firsthand.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'higgsfield-affiliate',
    company: 'Higgsfield AI (Affiliates)',
    to: 'affiliate@higgsfield.ai',
    subject: 'Custom SubID tracking & Brazil creator collaboration — existing partner (nicolas-02403d)',
    text: `Hi Higgsfield Affiliate Team,

Jason from Higgsfield Support (Ticket #525612) recommended reaching out directly here regarding custom SubID tracking and deeper Brazil collaboration.

I'm already an active Higgsfield affiliate (ref code: nicolas-02403d) and currently feature Higgsfield as the #1 primary platform inside our AI Video Production card on Portal NKL:
https://nkloficial.com.br/programas/producao-videos-ia

${PROOF_EN}

We are expanding our AI video tutorials across our 28-lesson AI Masterclass (/ia/curso), short-form vertical videos in Portuguese, and our upcoming v2 WhatsApp PDF guide. Two quick questions:
1. Can we enable custom SubID / campaign parameters on our referral link (nicolas-02403d) so we can track Site vs. AI Course vs. WhatsApp PDF vs. Short-Form Video separately?
2. Is there a path to enhanced partner tiers or deeper creator collaboration alongside our CPP application for the Brazilian market?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  const results = [];
  for (const item of UNLOCKED_EMAILS) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `outreach-unlocked-2026-12-21-${item.slug}`,
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [item.to],
        reply_to: replyToAddress,
        subject: item.subject,
        text: item.text,
      }),
    });

    let payload = null;
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    const row = {
      company: item.company,
      to: item.to,
      status: response.status,
      ok: response.ok,
      id: payload?.id ?? null,
      error: response.ok ? null : (payload?.message ?? JSON.stringify(payload)),
      subject: item.subject,
    };
    results.push(row);
    console.log(
      `[${row.ok ? 'SENT' : 'FAIL'}] ${row.company} <${row.to}> HTTP=${row.status} id=${row.id ?? '-'} ${row.error ?? ''}`.trim(),
    );

    await sleep(1300);
  }

  const reportPath = path.join(process.cwd(), 'docs', 'OUTREACH-LOTE-FINAL-ENVIADO.md');
  const existing = fs.readFileSync(reportPath, 'utf8');
  const appendBlock = [
    '',
    '## 3. Contatos Diretos Desbloqueados (HeyGen & Higgsfield)',
    '',
    `- Data de envio (UTC): ${new Date().toISOString()}`,
    '',
    '| Empresa | Destinatario | HTTP | Status | Resend ID | Assunto |',
    '| --- | --- | --- | --- | --- | --- |',
    ...results.map(
      (r) =>
        `| ${r.company} | ${r.to} | ${r.status} | ${r.ok ? 'Enviado' : `Erro (${r.error ?? 'unknown'})`} | ${r.id ?? '-'} | ${r.subject} |`,
    ),
    '',
    '## 4. Formularios Oficiais Recebidos nas Respostas (Acao Rapida de 2 min)',
    '',
    '| Empresa | Formulario / Portal Oficial | Observacao |',
    '| --- | --- | --- |',
    '| HeyGen (Affiliate Creator Program) | https://form.typeform.com/to/xsSoW0GO | Exige 5K+ seguidores e conteudo em video/curso original (sem SEO-only) |',
    '| Higgsfield AI (Creator Partnership Program) | https://higgsfield.ai/creator-partnership-program | Ja ativo como afiliado `nicolas-02403d`; Higgsfield Earn fechado |',
    '| Lovable (Affiliate Program) | https://lovable.dev/partners/affiliates | Clicar em Apply now |',
    '| Lovable (Partnerships / Co-marketing) | https://lovable.dev/partnerships | Parceria ampliada para comunidade Brasil |',
    '',
  ].join('\n');

  if (!existing.includes('## 3. Contatos Diretos Desbloqueados')) {
    fs.writeFileSync(reportPath, existing + appendBlock, 'utf8');
  }

  const failed = results.filter((r) => !r.ok);
  if (failed.length > 0) {
    console.error(`Failed count: ${failed.length}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
