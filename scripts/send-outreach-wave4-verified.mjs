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

const WAVE4_BATCH = [
  {
    slug: 'elevenlabs',
    company: 'ElevenLabs',
    to: 'affiliates@elevenlabs.io',
    subject: 'Brazil AI audio & creator affiliate partnership — ElevenLabs x Portal NKL',
    text: `Hi ElevenLabs Affiliates team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian AI education and remote-income platform (65+ vetted opportunities, a 28-lesson AI Masterclass, and our 16-tool AI directory at /ia/guia-ferramentas). ElevenLabs is featured inside our dark-channel YouTube track (/programas/canal-dark-youtube-notebooklm) and in /ia/guia-ferramentas.

${PROOF_EN}

We'd love to establish a Brazil affiliate/creator partnership with channel-level SubID tracking across our Site, AI Masterclass, v2 WhatsApp PDF guide, and short-form video tutorials.

Could you share the right onboarding steps or connect us with a partner manager covering Brazil?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'make-com',
    company: 'Make.com',
    to: 'affiliate@make.com',
    subject: 'Brazil automation & AI workflow affiliate partnership — Make.com x Portal NKL',
    text: `Hi Make.com Affiliate team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian AI education and remote-income platform (65+ vetted opportunities, a 28-lesson AI Masterclass, and our 16-tool AI directory at /ia/guia-ferramentas). Make.com is featured in our AI automation hub (/programas/automacao-ia-negocios-locais) and our B2B tools hub (/programas/afiliados-b2b-tubebuddy-make).

${PROOF_EN}

We'd love to collaborate under Make's affiliate program with clean channel-level tracking across our Site, AI Masterclass, and v2 WhatsApp PDF guide for Brazilian builders and freelancers.

Could you confirm the best onboarding link or connect us with a manager handling Brazil/LATAM affiliates?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'whop',
    company: 'Whop',
    to: 'support@whop.com',
    subject: 'Routing request: Affiliate / Content Rewards partnerships for Brazil — Portal NKL',
    text: `Hi Whop team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian remote-income and creator-economy directory (65+ vetted platforms). Whop is featured prominently inside our video clipping track (/programas/clipping-videos-remunerado), guiding Brazilian creators into Content Rewards campaigns.

${PROOF_EN}

Could you please route this note to whoever handles Whop's Affiliate, Content Rewards, or Creator Partnerships for Brazil? We'd love to run a tracked 30-day zero-fixed-fee spotlight across our Site, v2 WhatsApp PDF guide, and short-form video channels.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'fiverr-team',
    company: 'Fiverr (Affiliate Team)',
    to: 'eran.bomgart@fiverr.com',
    subject: 'Brazil freelance & creator affiliate partnership — Fiverr x Portal NKL',
    text: `Hi Eran,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian directory of 65+ vetted remote-work and freelance platforms. Fiverr is already featured in our freelance micro-services guide (/programas/fiverr-freelance-microservicos).

${PROOF_EN}

We'd love to set up an official Fiverr Affiliates partnership with channel-level SubID tracking (Site vs. v2 WhatsApp PDF guide vs. Threads/video) to bring qualified Brazilian freelancers and buyers.

Would you be open to sharing the best track for Brazil or pointing me to the right contact on your team?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'fiverr-awin',
    company: 'Fiverr Affiliates (Awin Manager)',
    to: 'ramona.doyle@awin.com',
    subject: 'Portal NKL (Brazil) — Fiverr Affiliates SubID & partnership inquiry',
    text: `Hi Ramona,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian remote-income directory (65+ vetted platforms). We feature Fiverr inside our freelance micro-services track (/programas/fiverr-freelance-microservicos).

${PROOF_EN}

I'm reaching out to inquire about joining/scaling Fiverr Affiliates via Awin for Brazilian traffic with clean channel-level SubID tracking across our Site, v2 WhatsApp PDF guide, and Threads/short-form video channels.

Could you share the recommended onboarding steps or confirm any Brazil-specific CPA/hybrid terms available?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'utest-applause',
    company: 'uTest / Applause',
    to: 'support@applause.com',
    subject: 'Routing request: uTest contributor-acquisition partnerships (Brazil) — Portal NKL',
    text: `Hi Applause / uTest team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a strictly curated Brazilian directory of 65+ vetted remote-work platforms. uTest is featured in our QA testing hub and in our dedicated head-to-head comparison guide (uTest vs Testlio).

${PROOF_EN}

Because we teach Portuguese-speaking testers how to prepare carefully for cycles and device requirements before applying, our referrals arrive better prepared than cold ad traffic. Could you route this message to whoever oversees uTest contributor-acquisition or referral partnerships for Brazil? We'd be glad to test a zero-fixed-fee 30-day SubID-tracked pilot.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'manus-ai-retry',
    company: 'Manus AI (Bounce Replacement)',
    to: 'support@manus.im',
    subject: 'Routing request: Brazil AI creator & affiliate partnership — Manus AI x Portal NKL',
    text: `Hi Manus AI team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian AI education and remote-income hub (65+ vetted opportunities, a 28-lesson AI Masterclass, and our curated AI directory at /ia/guia-ferramentas). Manus AI is highlighted in /ia/guia-ferramentas under autonomous AI agents.

${PROOF_EN}

We previously tried hello@manus.im which bounced, so I'm writing here to ask if you could kindly route this note to your affiliate or creator partnerships contact. We'd love to feature practical Portuguese Manus workflows across our Site, AI Masterclass, v2 WhatsApp PDF guide, and short-form videos with clean tracking.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'testlio-retry',
    company: 'Testlio (Bounce Replacement)',
    to: 'support@testlio.com',
    subject: 'Routing request: Brazilian QA testers pilot (30-day zero-risk) — Portal NKL',
    text: `Hi Testlio team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian directory of 65+ vetted remote-work platforms. Testlio is featured in our QA & Testing hub and in our dedicated head-to-head guide (uTest vs Testlio).

${PROOF_EN}

We previously tried hi@testlio.com which bounced, so I'm reaching out via support to ask if you could route this to whoever leads freelancer-network or referral partnerships. We'd love to propose a 30-day, zero-upfront-cost pilot sending pre-educated Brazilian QA testers with channel-level SubID tracking.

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

  for (const item of WAVE4_BATCH) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `outreach-wave4-2026-12-22-${item.slug}`,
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

  const reportPath = path.join(process.cwd(), 'docs', 'OUTREACH-WAVE4-RESULTS.json');
  fs.writeFileSync(
    reportPath,
    JSON.stringify({ runStamp, results }, null, 2),
    'utf8',
  );

  const failed = results.filter((r) => !r.ok);
  if (failed.length > 0 || results.length !== WAVE4_BATCH.length) {
    console.error(
      `Incomplete or failed run. Sent=${results.filter((r) => r.ok).length}/${WAVE4_BATCH.length}, Failed=${failed.length}`,
    );
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
