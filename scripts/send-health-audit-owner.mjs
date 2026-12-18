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
  console.error('Missing RESEND_API_KEY');
  process.exit(1);
}

const fromAddress = 'Portal NKL · Hermes <contato@nkloficial.com.br>';
const toAddress = 'ni2co3san9@gmail.com';
const replyToAddress = 'contato@nkloficial.com.br';

const auditText = fs.readFileSync(
  path.join(process.cwd(), 'docs', 'AUDITORIA-SAUDE-PRODUCAO-2026-12-18.md'),
  'utf8',
);

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function markdownToSimpleHtml(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      out.push('</ul>');
      inList = false;
    }
  };

  const formatInline = (text) =>
    escapeHtml(text)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code style="background:#1e293b;color:#7dd3fc;padding:2px 5px;border-radius:4px;font-size:12px;">$1</code>');

  for (const line of lines) {
    const t = line.trim();
    if (!t) {
      closeList();
      continue;
    }
    if (t === '---') {
      closeList();
      out.push('<hr style="border:none;border-top:1px solid #1e293b;margin:22px 0;" />');
      continue;
    }
    if (t.startsWith('# ')) {
      closeList();
      out.push(`<h1 style="margin:0 0 12px;font-size:24px;line-height:1.25;color:#f8fafc;">${formatInline(t.slice(2))}</h1>`);
      continue;
    }
    if (t.startsWith('## ')) {
      closeList();
      out.push(`<h2 style="margin:24px 0 10px;font-size:18px;line-height:1.3;color:#fb923c;">${formatInline(t.slice(3))}</h2>`);
      continue;
    }
    if (t.startsWith('### ')) {
      closeList();
      out.push(`<h3 style="margin:18px 0 8px;font-size:15px;line-height:1.35;color:#38bdf8;">${formatInline(t.slice(4))}</h3>`);
      continue;
    }
    if (t.startsWith('- ') || /^\d+\.\s/.test(t)) {
      if (!inList) {
        out.push('<ul style="margin:8px 0 12px;padding-left:20px;color:#cbd5e1;font-size:14px;line-height:1.6;">');
        inList = true;
      }
      const numberMatch = t.match(/^(\d+\.)\s+(.*)$/);
      const formatted = numberMatch
        ? `<strong>${numberMatch[1]}</strong> ${formatInline(numberMatch[2])}`
        : formatInline(t.slice(2));
      out.push(`<li style="margin:5px 0;">${formatted}</li>`);
      continue;
    }
    closeList();
    out.push(`<p style="margin:8px 0;font-size:14px;line-height:1.65;color:#cbd5e1;">${formatInline(t)}</p>`);
  }
  closeList();
  return out.join('\n');
}

async function main() {
  const htmlBody = `
<div style="background:#090b10;margin:0;padding:28px 14px;font-family:Arial,Helvetica,sans-serif;color:#e2e8f0;">
  <div style="max-width:720px;margin:0 auto;background:#0f172a;border:1px solid #1e293b;border-radius:18px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#0f172a 0%,#162447 100%);padding:24px 28px;border-bottom:1px solid #1e293b;">
      <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#38bdf8;font-weight:bold;">Portal NKL · Auditoria de Produção</div>
      <div style="margin-top:6px;font-size:20px;font-weight:bold;color:#f8fafc;">Relatório Supabase, Vercel, Resend, SEO e Analytics + Correções Aplicadas</div>
    </div>
    <div style="padding:26px 28px;">
      ${markdownToSimpleHtml(auditText)}
    </div>
  </div>
</div>`;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': 'health-audit-nkl-2026-12-18',
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [toAddress],
      reply_to: replyToAddress,
      subject: 'Portal NKL — Auditoria de Saúde (Supabase, Vercel, Resend, SEO, Clarity/PostHog) + Correções Aplicadas',
      text: auditText,
      html: htmlBody,
    }),
  });

  const payload = await response.json().catch(() => null);
  console.log(`HTTP=${response.status} ok=${response.ok} id=${payload?.id ?? '-'} error=${response.ok ? 'none' : JSON.stringify(payload)}`);
  if (!response.ok) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
