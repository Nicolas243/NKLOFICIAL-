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

/**
 * Returns the next ISO UTC timestamp corresponding to 06:00:00 in the recipient's local standard timezone
 * that is at least 20 minutes in the future.
 */
function nextLocalSixAmUtc(utcOffsetHours) {
  const now = new Date();
  const minAllowed = now.getTime() + 20 * 60 * 1000;
  // Base calendar date: 2026-12-21 in recipient's local time
  const localNow = new Date(now.getTime() + utcOffsetHours * 3600 * 1000);
  let year = localNow.getUTCFullYear();
  let month = localNow.getUTCMonth();
  let day = localNow.getUTCDate();

  let targetUtcMs = Date.UTC(year, month, day, 6, 0, 0) - utcOffsetHours * 3600 * 1000;
  while (targetUtcMs <= minAllowed) {
    day += 1;
    targetUtcMs = Date.UTC(year, month, day, 6, 0, 0) - utcOffsetHours * 3600 * 1000;
  }

  const targetDate = new Date(targetUtcMs);
  const localCheck = new Date(targetUtcMs + utcOffsetHours * 3600 * 1000);
  const pad = (n) => String(n).padStart(2, '0');
  const sign = utcOffsetHours >= 0 ? '+' : '';
  return {
    isoUtc: targetDate.toISOString(),
    localDisplay: `${localCheck.getUTCFullYear()}-${pad(localCheck.getUTCMonth() + 1)}-${pad(localCheck.getUTCDate())} 06:00 (UTC${sign}${utcOffsetHours})`,
  };
}

const FOLLOW_UP_PROOF_EN =
  'Quick update from our side: our SubID-tracked 30-day Brazil pilot with Voissy is now live across 4 dedicated placements (Paid Surveys, Beginner Track, Main Catalog, and Program Page) and is already recording real organic Brazilian clicks with zero paid ads.';

const BATCH1_FOLLOWUPS = [
  {
    group: 'Follow-Up Lote 1',
    slug: 'attapoll',
    company: 'AttaPoll',
    to: 'info@attapoll.com',
    tzLabel: 'London UK',
    utcOffset: 0,
    subject: 'Re: 100% organic Brazilian traffic for AttaPoll — 30-day zero-risk pilot',
    text: `Hi AttaPoll team,

Following up briefly on my note from Friday about featuring AttaPoll in a zero-upfront-cost 30-day pilot on Portal NKL (nkloficial.com.br).

${FOLLOW_UP_PROOF_EN}

We would love to reserve one of the top Paid Surveys slots + our v2 WhatsApp PDF guide for AttaPoll using channel-level SubIDs (CPL/CPA only, zero fixed fee). Could you forward this to whoever manages affiliate partnerships?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Follow-Up Lote 1',
    slug: 'pawns-app',
    company: 'Pawns.app',
    to: 'hello@pawns.app',
    tzLabel: 'Vilnius LT',
    utcOffset: 2,
    subject: 'Re: Pawns.app on Portal NKL (Brazil) — 100% organic traffic + 30-day pilot',
    text: `Hi Pawns.app team,

Quick follow-up on my email from Friday regarding a 30-day performance-only Brazil pilot on Portal NKL (nkloficial.com.br).

${FOLLOW_UP_PROOF_EN}

Pawns.app already appears in our curated passive-income and survey tracks. Happy to test a dedicated SubID link (ideally with a starter bonus for Brazilian users) for 30 days at zero fixed cost so your team can judge lead quality directly. Who is the right contact on your partnerships side?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Follow-Up Lote 1',
    slug: 'honeygain',
    company: 'Honeygain',
    to: 'partners@honeygain.com',
    tzLabel: 'Kaunas LT',
    utcOffset: 2,
    subject: 'Re: ~120 organic Brazilian referrals already — 30-day Honeygain pilot',
    text: `Hi Honeygain Partnerships team,

Bumping my message from Friday so it does not get buried. Honeygain has already generated ~120 organic Brazilian referrals through our content without any paid ads.

${FOLLOW_UP_PROOF_EN}

We are preparing our v2 WhatsApp PDF guide and would love to run a structured 30-day pilot with Honeygain using channel-level SubIDs so you can audit activation and retention by source (Site vs. PDF vs. Threads). Could an affiliate manager connect with me this week?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Follow-Up Lote 1',
    slug: 'oneforma',
    company: 'OneForma',
    to: 'usersupport@oneforma.com',
    tzLabel: 'Redmond US (PST)',
    utcOffset: -8,
    subject: 'Re: Qualified Brazilian contributors for OneForma — 100% organic pilot',
    text: `Hi OneForma team,

Quick bump on my Friday note about a zero-risk 30-day pilot for Brazilian contributor acquisition via Portal NKL (nkloficial.com.br).

${FOLLOW_UP_PROOF_EN}

Because we publish practical Portuguese onboarding guides, applicants arrive pre-educated on account setup and project requirements. Could you share the right email or portal to connect with your contributor partnerships team?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Follow-Up Lote 1',
    slug: 'clickworker',
    company: 'Clickworker',
    to: 'info@clickworker.com',
    tzLabel: 'Essen DE (CET)',
    utcOffset: 1,
    subject: 'Re: Clickworker on Portal NKL (Brazil) — 100% organic multi-channel pilot',
    text: `Hi Clickworker team,

Following up briefly on my note from Friday.

${FOLLOW_UP_PROOF_EN}

We would love to spotlight Clickworker in our Top 5% slots across Microtasks and our upcoming v2 PDF guide on a 100% performance-based 30-day pilot with dedicated SubIDs. Who handles affiliate or publisher partnerships on your team?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Follow-Up Lote 1',
    slug: 'mindrift-toloka',
    company: 'Mindrift (Toloka)',
    to: 'partnerships@toloka.ai',
    tzLabel: 'Amsterdam NL (CET)',
    utcOffset: 1,
    subject: 'Re: Pre-educated Brazilian AI contributors for Mindrift (Toloka) — 30-day pilot',
    text: `Hi Toloka / Mindrift Partnerships team,

Short follow-up on my note from Friday proposing a zero-upfront-cost 30-day pilot to bring pre-educated Portuguese-speaking AI contributors from Brazil via Portal NKL (nkloficial.com.br).

${FOLLOW_UP_PROOF_EN}

We prepare Brazilian candidates in Portuguese so they avoid common screening mistakes. Would you be open to sharing a tracked partner link (CPL or approved-contributor bounty) to test our traffic for 30 days?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Follow-Up Lote 1',
    slug: 'fluencify',
    company: 'Fluencify',
    to: 'contact@fluencify.io',
    tzLabel: 'Paris FR (CET)',
    utcOffset: 1,
    subject: 'Re: 100% organic Brazilian UGC creators for Fluencify — Portal NKL',
    text: `Hi Fluencify team,

Quick bump on my Friday email — as a UGC creator and founder of Portal NKL (nkloficial.com.br), I already feature Fluencify in our curated Brazilian creator directory.

${FOLLOW_UP_PROOF_EN}

Happy to give Fluencify a Top 5% spotlight + v2 WhatsApp PDF placement for 30 days with zero fixed fee in exchange for an official SubID-tracked partner link. Who is the best contact to align on this?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Follow-Up Lote 1',
    slug: 'joinbrands',
    company: 'JoinBrands',
    to: 'support@joinbrands.com',
    tzLabel: 'Miami US (EST)',
    utcOffset: -5,
    subject: 'Re: JoinBrands on Portal NKL (Brazil) — 100% organic creator acquisition pilot',
    text: `Hi JoinBrands team,

Quick follow-up on my note from Friday about running a zero-upfront-cost 30-day creator acquisition pilot for JoinBrands on Portal NKL (nkloficial.com.br).

${FOLLOW_UP_PROOF_EN}

If you can route this to your affiliate or partnerships manager, I would be glad to share our placement options and start tracking Brazilian creator signups immediately.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Follow-Up Lote 1',
    slug: 'billo',
    company: 'Billo',
    to: 'hello@billo.app',
    tzLabel: 'Vilnius LT',
    utcOffset: 2,
    subject: 'Re: Billo featured on Portal NKL (Brazil) — 30-day zero-risk pilot',
    text: `Hi Billo team,

Quick follow-up on my message from Friday regarding a 30-day performance-only pilot spotlighting Billo to Brazilian UGC creators on Portal NKL (nkloficial.com.br).

${FOLLOW_UP_PROOF_EN}

We would appreciate connecting with whoever handles affiliate or creator-acquisition partnerships on your team.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Follow-Up Lote 1',
    slug: 'montink',
    company: 'Montink',
    to: 'contato@montink.com.br',
    tzLabel: 'Sao Paulo BR (BRT)',
    utcOffset: -3,
    subject: 'Re: Tráfego 100% orgânico para a Montink — Piloto de 30 dias no Portal NKL',
    text: `Olá, equipe da Montink. Tudo bem?

Passando rapidinho para retomar meu e-mail de sexta-feira sobre o piloto de 30 dias sem custo fixo no Portal NKL (nkloficial.com.br).

Atualização rápida: nosso piloto de 30 dias com a Voissy no Brasil já está no ar com rastreamento por SubID em 4 pontos do site (Pesquisas, Iniciantes, Catálogo e Ficha) e já está gerando cliques reais 100% orgânicos.

Se conseguirem encaminhar para o responsável por parcerias e embaixadores, alinhamos o link rastreado e já destacamos a Montink no guia PDF v2 que circula em grupos de WhatsApp.

Um abraço,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
];

const BATCH2_NEW = [
  {
    group: 'Lote 2 (Novo)',
    slug: 'prolific',
    company: 'Prolific',
    to: 'partner@prolific.com',
    tzLabel: 'London UK',
    utcOffset: 0,
    subject: '100% organic Brazilian research participants & AI raters — Portal NKL pilot',
    text: `Hi Prolific Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a strictly curated Brazilian directory of 65+ vetted remote-work, academic survey, and AI evaluation platforms (we actively downgrade or remove low-paying/unreliable apps).

Our traffic is 100% organic (0% paid ads), driven by viral Threads content, WhatsApp PDF guides, short-form video, and SEO — recently generating ~120 Honeygain referrals, ~80 Respondent referrals, and 77 Babel Audio referrals, plus an active SubID-tracked 30-day pilot with Voissy.

Prolific is already one of the highest-rated platforms in our catalog. I'd like to propose a 30-day zero-upfront-cost pilot:
- Top featured placement in our Paid Surveys & AI Research hubs + v2 WhatsApp PDF guide;
- Channel-level SubID tracking (Site vs. PDF vs. Threads) so you can audit participant quality;
- 100% performance-based partner agreement (or official referral/affiliate link).

Are you open to discussing a Brazil participant-acquisition partnership?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Lote 2 (Novo)',
    slug: 'respondent',
    company: 'Respondent.io',
    to: 'sales@respondent.io',
    tzLabel: 'New York US (EST)',
    utcOffset: -5,
    subject: '~80 organic Brazilian referrals already — upgrading Respondent partnership on Portal NKL',
    text: `Hi Respondent Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian directory of 65+ vetted remote-income and research platforms.

Respondent is already converting strongly with our audience: we have generated ~80 organic Brazilian referrals with zero paid ads through our directory, Threads posts, and WhatsApp PDF guides (alongside ~120 Honeygain and 77 Babel Audio referrals).

We'd love to explore upgrading Respondent into an official partner slot with:
- Top 5% spotlight placement across our B2B Interviews, Surveys, and v2 WhatsApp PDF guide;
- Dedicated channel-level SubID tracking (Site vs. PDF vs. Threads);
- Custom CPA/CPL or enhanced ambassador terms for Brazilian professional participants.

Could you connect me with the right person on your partnerships or growth team?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Lote 2 (Novo)',
    slug: 'babel-audio',
    company: 'Babel Audio',
    to: 'support@babel.audio',
    tzLabel: 'San Francisco US (PST)',
    utcOffset: -8,
    subject: '77 organic Brazilian voice referrals already — official Babel Audio pilot',
    text: `Hi Babel Audio team,

I'm Nicolas, creator of Portal NKL (nkloficial.com.br), a curated Brazilian directory of 65+ vetted remote-income and AI-training platforms.

Without spending a cent on ads, our portal, Threads posts, and WhatsApp guides have already driven 77 organic Brazilian referrals to Babel Audio (alongside ~120 Honeygain and ~80 Respondent referrals).

I'd love to formalize a 30-day zero-upfront-cost pilot featuring Babel Audio in our Top 5% AI & Voice work slots + our v2 PDF guide, using distinct SubIDs so your team can audit audio approval rates per channel.

Could you route this to whoever handles contributor acquisition or affiliate partnerships?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Lote 2 (Novo)',
    slug: 'goodwall',
    company: 'Goodwall',
    to: 'hello@goodwall.io',
    tzLabel: 'Geneva CH (CET)',
    utcOffset: 1,
    subject: 'Brazilian Gen Z organic acquisition — 30-day zero-risk pilot with Portal NKL',
    text: `Hi Goodwall team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian remote-opportunity and learning hub featuring 65+ vetted platforms (plus 10 language tracks).

We already feature Goodwall with our "Best for Beginners" editorial highlight and drive 100% organic Brazilian traffic via SEO, Threads, short-form video, and WhatsApp PDF guides — recently generating ~120 Honeygain, ~80 Respondent, and 77 Babel Audio referrals, plus an active SubID-tracked pilot with Voissy.

We'd love to propose a 30-day performance-only pilot (CPL/CPA, zero fixed fee) with Top 5% visibility and dedicated SubID tracking per channel. Who manages affiliate or community-growth partnerships on your side?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Lote 2 (Novo)',
    slug: 'dscout',
    company: 'Dscout',
    to: 'sales@dscout.com',
    tzLabel: 'Chicago US (CST)',
    utcOffset: -6,
    subject: '100% organic Brazilian research participants — Portal NKL partnership inquiry',
    text: `Hi Dscout Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian directory of 65+ vetted online research, UX testing, and remote-work platforms with practical Portuguese guides.

Our 100% organic traffic (zero Google Ads) recently drove ~120 Honeygain referrals, ~80 Respondent referrals, and 77 Babel Audio referrals, and we currently run a SubID-tracked 30-day Brazil pilot with Voissy.

Dscout is already featured in our Paid Surveys & Research hub. Do you offer a partner/referral program for recruiting vetted Brazilian participants? We'd be glad to test a 30-day zero-upfront-cost pilot with channel-level SubID tracking.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Lote 2 (Novo)',
    slug: 'sideshift',
    company: 'SideShift',
    to: 'support@sideshift.app',
    tzLabel: 'US East (EST)',
    utcOffset: -5,
    subject: 'Brazilian UGC creators for SideShift — 30-day zero-risk organic pilot',
    text: `Hi SideShift team,

I'm Nicolas, a UGC creator and founder of Portal NKL (nkloficial.com.br), a curated Brazilian hub with 65+ vetted remote-work and creator platforms.

SideShift is already featured in our UGC & Video section. We drive 100% organic traffic via viral Threads posts, WhatsApp PDF guides, short-form video, and SEO — recently generating ~120 Honeygain, ~80 Respondent, and 77 Babel Audio referrals.

We'd love to put SideShift in our Top 5% spotlight + v2 WhatsApp PDF guide under a 30-day performance-only pilot (CPL/CPA, zero fixed fee) with SubID tracking per channel. Could you connect me with the right partnerships contact?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Lote 2 (Novo)',
    slug: 'mercor',
    company: 'Mercor',
    to: 'support@mercor.com',
    tzLabel: 'San Francisco US (PST)',
    utcOffset: -8,
    subject: 'Pre-vetted Brazilian talent & AI evaluators — Portal NKL partnership',
    text: `Hi Mercor Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a Brazilian directory (65+ vetted platforms) and educational hub that trains Portuguese-speaking professionals on AI workflows and English communication.

Mercor is already featured in our "Best for Beginners" AI work track. Through 100% organic channels (SEO, Threads, WhatsApp PDFs, short-form video), we recently generated ~120 Honeygain, ~80 Respondent, and 77 Babel Audio referrals, plus an active SubID-tracked 30-day pilot with Voissy.

Could you forward this to your talent-acquisition or affiliate partnerships lead? We'd love to propose a 30-day zero-fixed-fee pilot featuring Mercor in our Top 5% spotlight with channel-level SubID tracking.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Lote 2 (Novo)',
    slug: 'user-interviews',
    company: 'User Interviews',
    to: 'participants@userinterviews.com',
    tzLabel: 'Boston US (EST)',
    utcOffset: -5,
    subject: '100% organic Brazilian study participants — User Interviews x Portal NKL',
    text: `Hi User Interviews team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian hub with 65+ vetted remote-work and paid research platforms.

We already list User Interviews alongside Respondent (where we generated ~80 organic Brazilian referrals with zero paid ads). Overall, our 100% organic distribution also drove ~120 Honeygain referrals, 77 Babel Audio referrals, and an active SubID-tracked 30-day pilot with Voissy.

Could you route this to your affiliate or participant-growth partnerships contact? We'd love to run a 30-day performance-only pilot featuring User Interviews in our Top 5% research slots and upcoming v2 WhatsApp PDF guide with dedicated SubIDs.

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Lote 2 (Novo)',
    slug: 'micro1',
    company: 'Micro1',
    to: 'support@micro1.ai',
    tzLabel: 'San Francisco US (PST)',
    utcOffset: -8,
    subject: 'Dedicated Micro1 job feed on Portal NKL (Brazil) — partnership pilot',
    text: `Hi Micro1 Partnerships team,

I'm Nicolas, founder of Portal NKL (nkloficial.com.br), a curated Brazilian remote-work directory with 65+ vetted platforms. We already run a dedicated live Micro1 opportunities feed inside our portal so Portuguese-speaking candidates can browse open projects cleanly in Portuguese.

Our 100% organic multi-channel traffic recently generated ~120 Honeygain referrals, ~80 Respondent referrals, and 77 Babel Audio referrals, plus an active SubID-tracked 30-day pilot with Voissy.

We'd love to explore an official affiliate/partner collaboration (custom SubID tracking + Top 5% spotlight + v2 WhatsApp PDF guide) at zero upfront cost. Who handles growth or talent-referral partnerships on your team?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
  {
    group: 'Lote 2 (Novo)',
    slug: 'alignerr',
    company: 'Alignerr',
    to: 'support@alignerr.com',
    tzLabel: 'San Francisco US (PST)',
    utcOffset: -8,
    subject: 'Brazilian AI contributors for Alignerr — 30-day SubID-tracked pilot',
    text: `Hi Alignerr Partnerships team,

I'm Nicolas, creator of Portal NKL (nkloficial.com.br), a curated Brazilian directory (65+ vetted platforms) featuring Alignerr prominently in our AI Evaluation & Best for Beginners tracks with structured Portuguese onboarding guidance.

Our 100% organic distribution (0% paid ads) recently drove ~120 Honeygain referrals, ~80 Respondent referrals, and 77 Babel Audio referrals, plus an active SubID-tracked 30-day pilot with Voissy.

We'd love to formalize a 30-day zero-fixed-fee pilot placing Alignerr in our Top 5% slots + v2 WhatsApp PDF guide with dedicated SubID tracking per channel. Could you connect me with your contributor-growth or affiliate manager?

Best regards,
Nicolas Santos
Portal NKL — https://nkloficial.com.br
contato@nkloficial.com.br`,
  },
];

const ALL_EMAILS = [...BATCH1_FOLLOWUPS, ...BATCH2_NEW];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  const results = [];
  const runStamp = new Date().toISOString();

  for (const item of ALL_EMAILS) {
    const schedule = nextLocalSixAmUtc(item.utcOffset);
    const idempPrefix = item.group.startsWith('Follow-Up') ? 'outreach-fup1' : 'outreach-lote2';

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `${idempPrefix}-2026-12-21-${item.slug}`,
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [item.to],
        reply_to: replyToAddress,
        subject: item.subject,
        text: item.text,
        scheduled_at: schedule.isoUtc,
      }),
    });

    let payload = null;
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    const row = {
      group: item.group,
      company: item.company,
      to: item.to,
      tzLabel: item.tzLabel,
      localTime: schedule.localDisplay,
      scheduledAtUtc: schedule.isoUtc,
      status: response.status,
      ok: response.ok,
      id: payload?.id ?? null,
      error: response.ok ? null : (payload?.message ?? JSON.stringify(payload)),
      subject: item.subject,
    };
    results.push(row);
    console.log(
      `[${row.ok ? 'SCHEDULED' : 'FAIL'}] [${row.group}] ${row.company} <${row.to}> local="${row.localTime}" utc=${row.scheduledAtUtc} HTTP=${row.status} id=${row.id ?? '-'} ${row.error ?? ''}`.trim(),
    );

    if (!response.ok && response.status >= 400 && response.status < 500) {
      const msg = String(row.error ?? '').toLowerCase();
      if (msg.includes('scheduled_at') && (msg.includes('plan') || msg.includes('not allowed') || msg.includes('unsupported'))) {
        console.error('Global scheduled_at rejection detected. Aborting remaining calls to prevent unintended behavior.');
        break;
      }
    }

    await sleep(1300);
  }

  const reportLines = [
    '# Outreach Lote 2 + Follow-Up Lote 1 — Agendados para 06:00 Local',
    '',
    `- Executado em (UTC): ${runStamp}`,
    `- Remetente: \`${fromAddress}\``,
    `- Reply-To: \`${replyToAddress}\``,
    `- Total processado: ${results.length} | Agendados com sucesso: ${results.filter((r) => r.ok).length} | Falhas: ${results.filter((r) => !r.ok).length}`,
    '',
    '| Grupo | Empresa | Destinatario | Fuso | Horario Local | Scheduled At (UTC) | HTTP | Status | Resend ID |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
    ...results.map(
      (r) =>
        `| ${r.group} | ${r.company} | ${r.to} | ${r.tzLabel} | ${r.localTime} | ${r.scheduledAtUtc} | ${r.status} | ${r.ok ? 'Agendado' : `Erro: ${r.error ?? 'unknown'}`} | ${r.id ?? '-'} |`,
    ),
    '',
  ];

  fs.writeFileSync(
    path.join(process.cwd(), 'docs', 'OUTREACH-LOTE-2-E-FOLLOWUP-AGENDADOS.md'),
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
