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
  'We drive 100% organic Brazilian traffic (0% paid ads) via viral Threads posts, WhatsApp PDF guides, short-form video, and directory SEO — recently generating ~120 Honeygain referrals, ~80 Respondent referrals, and 77 Babel Audio referrals, plus an active SubID-tracked 30-day Brazil pilot with Voissy.';

const FINAL_BATCH = [
  {
    slug: 'prolific-russ-reply',
    company: 'Prolific (Reply Russ Tarr)',
    to: 'russ.tarr@prolific.com',
    subject: 'Re: 100% organic Brazilian research participants & AI raters — Portal NKL pilot',
    text: `Hi Russ,

Thank you so much for the quick reply and for forwarding my note to your Supply team — I really appreciate it.

Whenever your Supply team wants to run a zero-risk 30-day Brazil participant test, we already have channel-level SubID tracking live on Portal NKL (nkloficial.com.br) across our Paid Surveys, Beginner Track, Catalog, and Program Page placements.

Wishing you and the Prolific team a wonderful holiday season as well.

Warm regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'claru-ai-crowtado',
    company: 'Claru AI (+ Crowtado)',
    to: 'contact@claru.ai',
    subject: 'Pre-vetted Brazilian contributors for Claru AI & Crowtado — 30-day organic pilot',
    text: `Hi Claru AI Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a strictly curated Brazilian directory of 65+ vetted remote-work and AI-training platforms (we already feature both Claru IA and Crowtado).

${PROOF_EN}

We'd love to propose a 30-day, zero-upfront-cost pilot placing Claru AI / Crowtado in our Top 5% AI Work slots + our upcoming v2 WhatsApp PDF guide, using distinct channel-level SubIDs (Site vs. PDF vs. Threads) so your team can audit contributor quality directly.

Do you run a CPL/CPA or custom partner program for Brazil contributor acquisition? I'd be glad to connect with the right contact on your team.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'apphub-hub-xyz',
    company: 'AppHub (Hub Data)',
    to: 'hello@hub.xyz',
    subject: 'AppHub in our Brazil "Best for Beginners" track — 30-day performance pilot',
    text: `Hi Hub Data / AppHub team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian remote-opportunity directory featuring 65+ vetted platforms. AppHub is already highlighted in our "Best for Beginners" track with Portuguese guidance.

${PROOF_EN}

I'd love to upgrade AppHub into a 30-day zero-fixed-fee pilot:
- Top 5% spotlight placement in our AI & Video tasks hub + our v2 WhatsApp PDF guide;
- Channel-level SubID tracking (Site vs. PDF vs. Threads) so your team can audit upload approval rates;
- 100% performance-based terms (CPL/CPA) or enhanced partner referral tiers for Brazil.

Who manages contributor-growth or affiliate partnerships on your team?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'testlio',
    company: 'Testlio',
    to: 'hi@testlio.com',
    subject: 'Brazilian QA testers for Testlio — 30-day zero-risk organic pilot',
    text: `Hi Testlio Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian directory of 65+ vetted remote-work platforms. Testlio is already featured in our QA & Testing hub and in our dedicated head-to-head guide (uTest vs Testlio).

${PROOF_EN}

We'd love to propose a 30-day, zero-upfront-cost pilot directing qualified Brazilian QA testers to Testlio with dedicated SubID tracking per channel (Site, PDF guide, Threads) on a performance-only basis.

Could you connect me with whoever leads freelancer-network or referral partnerships on your team?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'dataannotation',
    company: 'DataAnnotation',
    to: 'support@dataannotation.tech',
    subject: 'Pre-educated bilingual Brazilian AI evaluators — Portal NKL partnership inquiry',
    text: `Hi DataAnnotation team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian remote-work directory (65+ vetted platforms) and AI education hub. DataAnnotation is featured prominently in our AI Evaluation hub and our Outlier AI vs DataAnnotation comparison page.

${PROOF_EN}

Because we teach Portuguese-speaking applicants how to approach screening carefully and avoid common mistakes, our referrals arrive much better prepared than cold ad traffic. Do you offer an official partner or affiliate track for contributor acquisition in Brazil? We'd be glad to run a 30-day zero-fixed-fee SubID-tracked pilot.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'affiliaxe',
    company: 'AffiliaXe',
    to: 'partners@affiliaxe.com',
    subject: 'Brazilian publisher acquisition partnership — AffiliaXe x Portal NKL',
    text: `Hi AffiliaXe Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian directory of 65+ vetted online-income, CPA, and affiliate opportunities. AffiliaXe is already listed in our CPA & Affiliates category.

${PROOF_EN}

I'd love to set up an official publisher referral / partner link with SubID tracking (Site vs. WhatsApp PDF vs. Threads) and explore featuring AffiliaXe higher in our Affiliates hub for Brazilian beginners and digital marketers.

Could you connect me with an affiliate manager to align on partner terms?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'heygen',
    company: 'HeyGen',
    to: 'support@heygen.com',
    subject: 'Brazilian AI video creators partnership — HeyGen x Portal NKL',
    text: `Hi HeyGen Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian AI education and remote-income platform (65+ vetted opportunities + a 28-lesson AI Masterclass + 16-tool AI directory at /ia/guia-ferramentas). HeyGen is already featured in our AI Video Production track.

${PROOF_EN}

We'd love to apply for or upgrade into an official HeyGen affiliate/creator partnership for Brazil, placing HeyGen in our Top AI Video recommendations with channel-level tracking (Site, Course, PDF guide, and short-form video).

Could you route this to whoever oversees affiliate or creator partnerships?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'higgsfield-ai',
    company: 'Higgsfield AI',
    to: 'support@higgsfield.ai',
    subject: 'Higgsfield Creator Partnership / Brazil AI video traffic — Portal NKL',
    text: `Hi Higgsfield AI Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian AI education and remote-income hub. Higgsfield is already our primary featured link inside our AI Video Production card, reaching Brazilian creators producing short-form content and client videos.

${PROOF_EN}

I'd love to explore joining your Creator Partnership Program (CPP) or expanding our collaboration through Higgsfield Earn / custom SubID tracking for our Brazilian community and upcoming v2 PDF guide.

Could you connect me with the right person on your creator/affiliate partnerships team?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'buy-me-a-coffee',
    company: 'Buy Me a Coffee',
    to: 'support@buymeacoffee.com',
    subject: 'Creator monetization partnership in Brazil — Buy Me a Coffee x Portal NKL',
    text: `Hi Buy Me a Coffee Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian hub featuring 65+ vetted creator and remote-income platforms. Buy Me a Coffee is already featured with a dedicated CTA inside our Web Monetization section.

${PROOF_EN}

I'd love to explore an official referral or creator-partnership collaboration for Brazil — featuring Buy Me a Coffee in our Top 5% creator slots and our upcoming v2 WhatsApp PDF guide with clean channel-level tracking.

Could you share the right contact for creator/community partnerships?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'lovable',
    company: 'Lovable',
    to: 'support@lovable.dev',
    subject: 'Brazilian builders & AI Micro-SaaS hub — Lovable Partners x Portal NKL',
    text: `Hi Lovable Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian AI education and remote-income platform (28-lesson AI Masterclass + 65+ vetted opportunities + /ia/guia-ferramentas). Lovable is already our featured primary platform inside our Micro-SaaS & Vibe Coding card.

${PROOF_EN}

We'd love to explore an official Lovable Partners / Affiliate collaboration for Brazil (tracking Site vs. AI Course vs. v2 WhatsApp PDF guide via SubIDs) to help Portuguese-speaking builders ship real web apps and client sites.

Could you route this to whoever handles affiliate or community partnerships on your team?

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
  const runStamp = new Date().toISOString();

  for (const item of FINAL_BATCH) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `outreach-final-2026-12-21-${item.slug}`,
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

    if (response.status === 429) {
      console.error('Resend rate/quota limit hit (429). Stopping cleanly.');
      break;
    }

    await sleep(1300);
  }

  const reportLines = [
    '# Outreach Lote Final + Resposta Prolific (Enviados)',
    '',
    `- Data de envio (UTC): ${runStamp}`,
    `- Remetente: \`${fromAddress}\``,
    `- Reply-To: \`${replyToAddress}\``,
    `- Total processado: ${results.length} | Enviados com sucesso: ${results.filter((r) => r.ok).length} | Falhas: ${results.filter((r) => !r.ok).length}`,
    '',
    '## 1. E-mails Enviados Agora',
    '',
    '| Empresa | Destinatario | HTTP | Status | Resend ID | Assunto |',
    '| --- | --- | --- | --- | --- | --- |',
    ...results.map(
      (r) =>
        `| ${r.company} | ${r.to} | ${r.status} | ${r.ok ? 'Enviado' : `Erro (${r.error ?? 'unknown'})`} | ${r.id ?? '-'} | ${r.subject} |`,
    ),
    '',
    '## 2. Portais Self-Serve de Afiliados (Sem E-mail Frio / Apenas Formulario)',
    '',
    'Para preservar a reputacao de entregabilidade do dominio `nkloficial.com.br`, empresas sem caixa corporativa publica verificada ou com rede propria (PartnerStack / Awin / Impact) ficam listadas abaixo para cadastro direto:',
    '',
    '| Plataforma | Portal Oficial de Afiliados / Contato | Modelo |',
    '| --- | --- | --- |',
    '| ElevenLabs | https://elevenlabs.io/affiliates (PartnerStack) | Ate 22% recorrente por 12 meses |',
    '| Make.com | https://www.make.com/en/partners-affiliates (PartnerStack) | 20% a 35% recorrente |',
    '| Printify | https://printify.com/affiliates/ (PartnerStack) | 5% por 12 meses (cookie 90d) |',
    '| Printful | https://www.printful.com/affiliates | 10% por 12 meses |',
    '| OpusClip | https://www.opus.pro/affiliate | 25% recorrente |',
    '| Fiverr | https://affiliates.fiverr.com/ (Awin / proprio) | US$ 15 a US$ 150 CPA |',
    '| Whop | https://whop.com/affiliates/ | Content Rewards + comissao afiliado |',
    '| Flambra | https://flambra.com/ | Formulario no site (equipe Brasil) |',
    '| uTest / Applause | https://www.applause.com/contact-us | Formulario corporativo / parcerias |',
    '',
  ];

  fs.writeFileSync(
    path.join(process.cwd(), 'docs', 'OUTREACH-LOTE-FINAL-ENVIADO.md'),
    reportLines.join('\n'),
    'utf8',
  );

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
