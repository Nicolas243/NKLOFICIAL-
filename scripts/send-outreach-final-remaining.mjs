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

const REMAINING_BATCH = [
  {
    slug: 'opusclip',
    company: 'OpusClip',
    to: 'affiliates@opus.pro',
    subject: 'Brazil AI video clipping & creator partnership — OpusClip x Portal NKL',
    text: `Hi OpusClip Affiliates team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian AI education and remote-income platform (65+ vetted opportunities, a 28-lesson AI Masterclass, and our 16-tool AI directory at /ia/guia-ferramentas). OpusClip is already featured in our short-form video clipping card (/programas/edicao-cortes-virais-ia) and in /ia/guia-ferramentas.

${PROOF_EN}

We'd love to build an official Brazil affiliate/creator partnership with OpusClip using channel-level SubID tracking across our Site, AI Masterclass, v2 WhatsApp PDF guide, and short-form video channels.

Could you share your preferred onboarding link or connect us with the manager handling Brazil creator partnerships?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'printful-affiliates',
    company: 'Printful (Affiliates)',
    to: 'affiliates@printful.com',
    subject: 'Existing referrer (YAW807) — upgrade to tracked SubID affiliate partnership for Brazil',
    text: `Hi Printful Affiliates team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian remote-income directory featuring 65+ vetted platforms. We already feature Printful with my active referral code (YAW807) inside our Print on Demand hub (/programas/printful-print-on-demand).

${PROOF_EN}

We'd love to upgrade from the standard referral link to full affiliate tracking with channel-level SubIDs (Site vs. v2 WhatsApp PDF guide vs. Threads) so we can scale high-intent Brazilian POD sellers and measure conversion quality accurately.

Could you let me know the best way to enable SubID tracking or connect with an affiliate manager for Brazil?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'printful-partnerships',
    company: 'Printful (Partnerships)',
    to: 'partnerships@printful.com',
    subject: '30-day zero-fixed-fee Brazil POD spotlight — Printful x Portal NKL',
    text: `Hi Printful Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian directory and education hub with 65+ vetted online-income platforms and a 28-lesson AI Masterclass. Printful is already featured in our Print on Demand guide (/programas/printful-print-on-demand, active referral code YAW807).

${PROOF_EN}

We'd love to propose a 30-day, zero-fixed-fee educational spotlight for Brazilian beginners starting Print on Demand:
- Featured placement inside our POD hub and our upcoming v2 WhatsApp PDF guide;
- Practical Portuguese walkthrough content + short-form video demonstrations;
- Clean channel-level tracking so your team can audit Brazilian seller signups directly.

Would someone on your creator or LATAM partnerships team be open to exploring this?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'printify-affiliates',
    company: 'Printify (Affiliates)',
    to: 'affiliates@printify.com',
    subject: 'Brazil Print on Demand affiliate partnership with SubIDs — Printify x Portal NKL',
    text: `Hi Printify Affiliates team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian directory of 65+ vetted remote-income platforms. Printify is already featured alongside Printful inside our Print on Demand hub (/programas/printful-print-on-demand).

${PROOF_EN}

We'd love to formalize a Brazil affiliate partnership with Printify using channel-level SubID tracking (Site vs. v2 WhatsApp PDF guide vs. Threads) to drive qualified Brazilian e-commerce and POD beginners.

Could you share your preferred partner track or connect us with an affiliate manager covering Brazil/LATAM?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'tubebuddy-affiliates',
    company: 'TubeBuddy (Affiliates)',
    to: 'affiliates@tubebuddy.com',
    subject: 'Active affiliate (NICOLASSANTOSNKL) — SubID tracking & Brazil creator upgrade',
    text: `Hi TubeBuddy Affiliates team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian creator-economy and AI education hub (65+ vetted platforms + 28-lesson AI Masterclass). I'm already an active TubeBuddy affiliate (a=NICOLASSANTOSNKL), featuring TubeBuddy in our B2B & YouTube tools hub (/programas/afiliados-b2b-tubebuddy-make).

${PROOF_EN}

As we launch our v2 WhatsApp PDF guide and expand our YouTube/short-form video content in Brazil, we'd love to ask about custom SubID tracking per channel and whether a creator partnership upgrade is available for our Brazilian YouTuber audience.

Who would be the best contact to review this?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'bolt-stackblitz',
    company: 'Bolt.new / StackBlitz',
    to: 'hello@stackblitz.com',
    subject: 'Affiliate / creator partnerships contact for Brazil builders — Bolt.new x Portal NKL',
    text: `Hi StackBlitz / Bolt.new team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian AI education and remote-income platform (65+ vetted opportunities, a 28-lesson AI Masterclass, and our 16-tool AI directory at /ia/guia-ferramentas). Bolt.new is featured in /ia/guia-ferramentas and inside our AI Masterclass for Portuguese-speaking no-code and vibe-coding builders.

${PROOF_EN}

We'd love to explore an official Bolt.new / StackBlitz affiliate or creator partnership for Brazil, with channel-level tracking across our Site, AI Course, v2 WhatsApp PDF guide, and short-form video tutorials.

Could you route this message to whoever oversees affiliate or creator partnerships on your team?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'manus-ai',
    company: 'Manus AI',
    to: 'hello@manus.im',
    subject: 'Brazil AI creator & affiliate partnership — Manus AI x Portal NKL',
    text: `Hi Manus AI team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian AI education and remote-income hub (65+ vetted opportunities, a 28-lesson AI Masterclass, and our curated AI directory at /ia/guia-ferramentas). Manus AI is highlighted in /ia/guia-ferramentas under autonomous AI agents.

${PROOF_EN}

We'd love to explore a Brazil creator/affiliate partnership with Manus AI, featuring practical Portuguese workflows across our Site, AI Masterclass, v2 WhatsApp PDF guide, and short-form videos with clean SubID tracking.

Could you share the right contact for affiliate or creator partnerships?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'runway',
    company: 'Runway',
    to: 'partnerships@runwayml.com',
    subject: 'Brazil AI video creator & affiliate partnership — Runway x Portal NKL',
    text: `Hi Runway Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian AI education and remote-income hub (65+ vetted opportunities + a 28-lesson AI Masterclass). Runway is already featured in our AI Video Production track (/programas/producao-videos-ia).

${PROOF_EN}

We'd love to explore a Brazil creator or affiliate partnership with Runway across our Site, 28-lesson AI Masterclass, v2 WhatsApp PDF guide, and short-form video tutorials — with channel-level tracking so your team can evaluate Brazilian creator signups directly.

Could you let us know if you offer a creator/affiliate track for Brazil or connect us with the right contact?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'gamma',
    company: 'Gamma',
    to: 'partners@gamma.app',
    subject: 'Brazil affiliate & creator partnership — Gamma x Portal NKL',
    text: `Hi Gamma Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian AI education and remote-income platform (65+ vetted opportunities, a 28-lesson AI Masterclass, and our 16-tool AI directory at /ia/guia-ferramentas). Gamma is already featured in /ia/guia-ferramentas as our recommended AI tool for decks and presentations.

${PROOF_EN}

We'd love to explore an official Gamma affiliate or creator partnership for Brazil across our Site, AI Masterclass, v2 WhatsApp PDF guide, and short-form video content with channel-level SubID tracking.

Who manages affiliate or LATAM creator partnerships on your team?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    slug: 'usertesting',
    company: 'UserTesting',
    to: 'support@usertesting.com',
    subject: 'Pre-educated Brazilian UX testers — contributor partnership inquiry (Portal NKL)',
    text: `Hi UserTesting team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a strictly curated Brazilian directory of 65+ vetted remote-work platforms. UserTesting is already featured in our narrated UX testing guide (/programas/testes-ux-narrados), where we teach Portuguese-speaking applicants how to set up clear audio and follow screening instructions properly.

${PROOF_EN}

We'd love to ask whether UserTesting offers a contributor-acquisition, referral, or affiliate partnership program for Brazil. We can run a zero-fixed-fee 30-day test with dedicated channel-level SubID tracking (Site vs. WhatsApp PDF vs. Threads).

Could you route this inquiry to the team responsible for contributor-network or referral partnerships?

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

  for (const item of REMAINING_BATCH) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `outreach-remaining-2026-12-22-${item.slug}`,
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

  const reportPath = path.join(process.cwd(), 'docs', 'OUTREACH-LOTE-FINAL-ENVIADO.md');
  const existing = fs.existsSync(reportPath) ? fs.readFileSync(reportPath, 'utf8') : '';
  const sectionHeader = '## 5. Lote Final Complementar — Plataformas e Ferramentas de IA (2026-12-22)';
  if (!existing.includes(sectionHeader)) {
    const appendLines = [
      '',
      sectionHeader,
      '',
      `- Data de envio (UTC): ${runStamp}`,
      `- Total processado: ${results.length} | Enviados com sucesso: ${results.filter((r) => r.ok).length} | Falhas: ${results.filter((r) => !r.ok).length}`,
      '',
      '| Empresa | Destinatario | HTTP | Status | Resend ID | Assunto |',
      '| --- | --- | --- | --- | --- | --- |',
      ...results.map(
        (r) =>
          `| ${r.company} | ${r.to} | ${r.status} | ${r.ok ? 'Enviado' : `Erro (${r.error ?? 'unknown'})`} | ${r.id ?? '-'} | ${r.subject} |`,
      ),
      '',
      '## 6. Retornos Humanos e Pipeline Quente (Atualizado 2026-12-22)',
      '',
      '| Empresa | Status | Proximo Passo |',
      '| --- | --- | --- |',
      '| Voissy | Piloto 30d ativo (`NKL Aprova`, SubIDs `blogging-v2` live) | Monitorar conversoes e renovacao do piloto |',
      '| Prolific | Russ Tarr (Head of Sales/Partnerships) encaminhou para o Supply Team | Aguardar contato do Supply Team |',
      '| micro1 | JK Rubian (Support) transferiu o ticket para o Community Team | Aguardar contato humano do Community Team |',
      '| Mercor | Encaminhado para revisao humana (prazo estimado: 2 dias uteis) | Aguardar resposta |',
      '| SideShift | Ticket aberto aguardando agente humano | Aguardar resposta |',
      '| HeyGen | Caixas diretas (`affiliates@heygen.com`, `partnership@heygen.com`) acionadas | Preencher Typeform oficial na secao 4 |',
      '| Higgsfield AI | Caixa direta (`affiliate@higgsfield.ai`) acionada com ref `nicolas-02403d` | Avaliar formulario CPP na secao 4 |',
      '| Lovable | Bot redirecionou para `/partners/affiliates` e `/partnerships` | Aplicar pelos links da secao 4 |',
      '',
    ];
    fs.writeFileSync(reportPath, `${existing.trimEnd()}\n${appendLines.join('\n')}`, 'utf8');
  }

  const failed = results.filter((r) => !r.ok);
  if (failed.length > 0 || results.length !== REMAINING_BATCH.length) {
    console.error(`Incomplete or failed run. Sent=${results.filter((r) => r.ok).length}/${REMAINING_BATCH.length}, Failed=${failed.length}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
