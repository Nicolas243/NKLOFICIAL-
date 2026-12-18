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

const CAMPAIGN_PROOF_EN =
  'We drive 100% organic Brazilian traffic (0% Google Ads) via viral Threads posts, WhatsApp PDF guides, short-form video, and directory SEO — recently generating ~120 Honeygain referrals, ~80 Respondent referrals, and 77 Babel Audio referrals, plus an active SubID-tracked 30-day Brazil pilot with Voissy.';

const OUTREACH_BATCH = [
  {
    slug: 'attapoll',
    company: 'AttaPoll',
    to: 'info@attapoll.com',
    subject: '100% organic Brazilian traffic for AttaPoll — 30-day zero-risk pilot',
    text: `Hi AttaPoll Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a strictly curated Brazilian directory of 68 vetted remote-income platforms (we actively remove unreliable apps to protect user trust).

${CAMPAIGN_PROOF_EN}

AttaPoll is already listed in our Paid Surveys section. I'd like to propose a 30-day, zero-upfront-cost pilot:
- Top 5% visibility: featured in our Paid Surveys top slots + our upcoming v2 WhatsApp PDF guide;
- Channel-level SubID tracking (Site vs. PDF vs. Threads) so you can audit signup quality;
- 100% performance-based (CPL/CPA), plus an optional starter bonus for Brazilian users to boost activation.

Who handles affiliate partnerships on your team so we can set up an official partner link?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'pawns-app',
    company: 'Pawns.app',
    to: 'hello@pawns.app',
    subject: 'Pawns.app on Portal NKL (Brazil) — 100% organic traffic + 30-day pilot',
    text: `Hi Pawns.app team,

I run Portal NKL (nkloficial.com.br), a curated Brazilian directory with 68 vetted online income opportunities.

${CAMPAIGN_PROOF_EN}

Pawns.app is already cataloged on our portal. I'd love to feature you in our Top 5% spotlight (category top placement + v2 PDF guide) in a 30-day performance-only pilot (zero fixed fee) with distinct SubIDs per channel.

Can we align on an official affiliate/partner link — ideally with a welcome bonus for Brazilian readers — so your team can evaluate our traffic quality firsthand?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'honeygain',
    company: 'Honeygain',
    to: 'partners@honeygain.com',
    subject: '~120 organic Brazilian referrals already — 30-day Honeygain pilot',
    text: `Hi Honeygain Partnerships team,

I'm Nicolas, creator of Portal NKL (nkloficial.com.br), a curated Brazilian remote-income hub featuring 68 vetted platforms.

Honeygain is already proving strong traction with our audience (~120 Brazilian referrals generated organically so far). ${CAMPAIGN_PROOF_EN}

We'd like to upgrade Honeygain into a structured 30-day, 100% performance-based pilot:
- Top 5% spotlight placement on our directory + priority slot in our v2 WhatsApp PDF guide;
- Channel-level SubID tracking so your team can audit retention and activation;
- Optional welcome credit ($3-$5 starter bonus) for Brazilian signups to maximize conversion.

Could you connect me with an affiliate manager to set up custom partner terms and tracked SubID links?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'oneforma',
    company: 'OneForma',
    to: 'usersupport@oneforma.com',
    subject: 'Qualified Brazilian contributors for OneForma — 100% organic pilot',
    text: `Hi OneForma team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian directory of 68 vetted remote-work platforms with practical Portuguese onboarding guides.

${CAMPAIGN_PROOF_EN}

OneForma is already listed in our directory. I'd love to propose a 30-day, zero-risk performance pilot placing OneForma in our Top 5% featured slots (website + v2 PDF guide) with dedicated SubID tracking per channel.

Do you run a referral or affiliate partner program (CPL/CPA) for Brazilian contributor signups? I'd appreciate connecting with the right partnership contact on your team.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'clickworker',
    company: 'Clickworker',
    to: 'info@clickworker.com',
    subject: 'Clickworker on Portal NKL (Brazil) — 100% organic multi-channel pilot',
    text: `Hi Clickworker team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian directory of 68 vetted remote-income platforms.

${CAMPAIGN_PROOF_EN}

Clickworker is already cataloged on our site. We'd love to feature you in our Top 5% highlighted positions (Microtasks + Beginner Track + v2 PDF guide) under a 30-day performance-only pilot with dedicated SubIDs so your team can measure Brazilian activation rates.

Could you share the right contact or signup link for your affiliate/partner program?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'mindrift',
    company: 'Mindrift',
    to: 'support@mindrift.ai',
    subject: 'Pre-educated Brazilian AI contributors for Mindrift — 30-day pilot',
    text: `Hi Mindrift team,

I'm Nicolas, creator of Portal NKL (nkloficial.com.br), a Brazilian directory (68 vetted platforms) and educational hub focused on AI evaluation work and onboarding readiness.

Because we teach Portuguese-speaking candidates how to avoid common screening mistakes, our traffic arrives better prepared than cold ad clicks. ${CAMPAIGN_PROOF_EN}

Mindrift is already featured in our AI Work section. Do you run an affiliate/partner program (CPL or approved-contributor bounty) for Brazil? We'd love to run a 30-day, zero-upfront-cost pilot putting Mindrift in our Top 5% featured positions with full SubID tracking.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'fluencify',
    company: 'Fluencify',
    to: 'contact@fluencify.io',
    subject: '100% organic Brazilian UGC creators for Fluencify — Portal NKL',
    text: `Hi Fluencify team,

I'm Nicolas — a UGC creator who already knows Fluencify firsthand, and the founder of Portal NKL (nkloficial.com.br), a curated Brazilian hub with 68 vetted remote-income platforms.

${CAMPAIGN_PROOF_EN}

Fluencify is already listed in our UGC section. I'd love to propose a 30-day, 100% performance-based pilot featuring Fluencify in our Top 5% spotlight + our upcoming v2 PDF guide, using distinct SubIDs so you can evaluate creator quality by channel.

Would your team be open to setting up an official partner/referral link for Brazil?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'joinbrands',
    company: 'JoinBrands',
    to: 'support@joinbrands.com',
    subject: 'JoinBrands on Portal NKL (Brazil) — 100% organic creator acquisition pilot',
    text: `Hi JoinBrands Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian directory of 68 vetted remote-work and UGC platforms.

${CAMPAIGN_PROOF_EN}

JoinBrands is already listed in our UGC category. We're offering Top 5% visibility (top of category + v2 PDF guide) in a 30-day, zero-upfront-cost pilot in exchange for an official affiliate/partner link with SubID tracking.

Who handles affiliate partnerships on your team so we can align on next steps?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'billo',
    company: 'Billo',
    to: 'hello@billo.app',
    subject: 'Billo featured on Portal NKL (Brazil) — 30-day zero-risk pilot',
    text: `Hi Billo Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian directory featuring 68 strictly vetted online income and UGC platforms.

${CAMPAIGN_PROOF_EN}

Billo is already cataloged in our UGC section. I'd love to run a 30-day, 100% performance-based pilot featuring Billo in our Top 5% slots (directory + v2 PDF guide) with SubID tracking per channel.

Could you point me to the right partnership contact or affiliate program link on your team?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'montink',
    company: 'Montink',
    to: 'contato@montink.com.br',
    subject: 'Tráfego 100% orgânico para a Montink — Piloto de 30 dias no Portal NKL',
    text: `Olá, equipe da Montink. Tudo bem?

Sou o Nicolas, criador do Portal NKL (nkloficial.com.br), um diretório brasileiro com curadoria rigorosa de 68 caminhos reais de renda extra e negócios digitais.

Nosso diferencial é a distribuição 100% orgânica e multicanal (zero Google Ads): combinamos conteúdo viral no Threads, guias em PDF que circulam em grupos de WhatsApp, vídeos curtos e SEO. Essa tração orgânica já gerou recentemente cerca de 120 indicações na Honeygain, ~80 na Respondent e 77 na Babel Audio, além de um piloto ativo de 30 dias no Brasil com a Voissy rastreado por SubID.

A Montink já está catalogada na nossa frente de Print on Demand. Quero propor um piloto de 30 dias com custo fixo zero (100% performance):
- Destaque no Top 5% do portal (topo da categoria + primeiras páginas do nosso guia PDF v2);
- Rastreamento separado por canal (Site, PDF e Threads) via SubID para vocês validarem a qualidade dos leads;
- Link oficial de Embaixador/Parceiro (e, se possível, um benefício ou condição especial para aumentar a conversão dos nossos leitores).

Quem cuida de parcerias e embaixadores por aí para alinharmos o link e já colocarmos no ar?

Um abraço,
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
  const dateStamp = new Date().toISOString();

  for (const item of OUTREACH_BATCH) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `outreach-lote1-2026-12-18-${item.slug}`,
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

    await sleep(1500);
  }

  const reportLines = [
    '# Outreach Lote 1 — Parcerias Enviadas',
    '',
    `- Data de envio (UTC): ${dateStamp}`,
    `- Remetente: \`${fromAddress}\``,
    `- Reply-To: \`${replyToAddress}\``,
    '',
    '| Empresa | Destinatario | HTTP | Status | Resend ID | Assunto |',
    '| --- | --- | --- | --- | --- | --- |',
    ...results.map(
      (r) =>
        `| ${r.company} | ${r.to} | ${r.status} | ${r.ok ? 'Enviado' : `Erro (${r.error ?? 'unknown'})`} | ${r.id ?? '-'} | ${r.subject} |`,
    ),
    '',
  ];

  fs.writeFileSync(
    path.join(process.cwd(), 'docs', 'OUTREACH-LOTE-1-ENVIADO.md'),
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
