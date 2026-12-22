import 'dotenv/config';
import { config as loadEnv } from 'dotenv';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import postgres from 'postgres';
import { chromium } from 'playwright';
import { PDFDocument, StandardFonts, degrees, rgb } from 'pdf-lib';
import { buildProgramGoUrl } from '../src/lib/partner-commercial';
import { comparePartnerProgramRelevance } from '../src/lib/partner-program-sorting';

loadEnv({ path: path.join(process.cwd(), '.env.local'), quiet: true });

const SITE_URL = 'https://nkloficial.com.br';
const SHAREABLE_PUBLIC_PATH = path.join(process.cwd(), 'public', 'guias', 'guia-renda-extra-nkl.pdf');
const SHAREABLE_ARCHIVE_PATH = path.join(
  process.cwd(),
  'private-assets',
  'guias',
  'Guia-Compartilhavel-Renda-Extra-Portal-NKL-v2.pdf',
);
const PAID_PDF_PATH = path.join(
  process.cwd(),
  'private-assets',
  'guias',
  'Guia Essencial Renda Extra 2027 _ Portal NKL.pdf',
);

type RawProgramRow = {
  slug: string;
  name: string;
  category: string;
  difficulty: string;
  short_description: string;
  long_description: string;
  tags: string[] | string | null;
  website_url: string;
  affiliate_url: string | null;
  editorial_rating: number | string;
  pros: string[] | string | null;
  cons: string[] | string | null;
  requirements: string[] | string | null;
  payment_methods: string[] | string | null;
  earning_potential: string | null;
  zero_investment_required: boolean;
  commercial_status: string | null;
  commercial_badge: string | null;
  exclusive_benefit: string | null;
  cta_hint: string | null;
};

type ProgramItem = {
  slug: string;
  name: string;
  category: string;
  difficulty: string;
  shortDescription: string;
  longDescription: string;
  tags: string[];
  finalRating: number;
  pros: string[];
  cons: string[];
  requirements: string[];
  paymentMethods: string[];
  earningPotential: string;
  zeroInvestmentRequired: boolean;
  commercialStatus: string;
  commercialBadge: string | null;
  exclusiveBenefit: string | null;
  ctaHint: string | null;
};

type RawBusinessProfileRow = {
  id: string;
  name: string;
  min_capital: string | number;
  min_time_hours: number;
  tech_level: string;
  risk_level: string;
};

type BusinessProfileItem = {
  id: string;
  name: string;
  minCapital: number;
  minTimeHours: number;
  techLevel: string;
  riskLevel: string;
};

function normalizeStringArray(value: string[] | string | null | undefined): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === 'string' && value.trim()) {
    try {
      const parsed: unknown = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
      return [value.trim()];
    }
  }
  return [];
}

function escapeHtml(value: string | number | null | undefined): string {
  return String(value ?? '')
    .replace(/&/gu, '&amp;')
    .replace(/</gu, '&lt;')
    .replace(/>/gu, '&gt;')
    .replace(/"/gu, '&quot;');
}

function stripEmojiLike(text: string): string {
  return text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').replace(/\s{2,}/g, ' ').trim();
}

function truncateClean(text: string, maxLen: number): string {
  const clean = stripEmojiLike(text);
  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, maxLen);
  const lastSpace = slice.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.6 ? slice.slice(0, lastSpace) : slice).replace(/[.,;:\s-]+$/u, '')}...`;
}

function formatDifficulty(value: string): string {
  const key = value.trim().toLowerCase();
  if (key === 'easy' || key === 'facil' || key === 'fácil') return 'Fácil';
  if (key === 'hard' || key === 'dificil' || key === 'difícil') return 'Avançado';
  return 'Médio';
}

function formatLevel(value: string): string {
  const key = value.trim().toLowerCase();
  if (key === 'low') return 'Baixo';
  if (key === 'high') return 'Alto';
  return 'Médio';
}

function formatBrl(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
}

function formatDatePtBr(date: Date): string {
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function classifyTrack(program: ProgramItem): string {
  const text = `${program.category} ${program.tags.join(' ')} ${program.name}`.toLowerCase();
  if (text.includes('pesquisa') || text.includes('survey') || text.includes('respondent') || text.includes('voissy') || text.includes('prolific') || text.includes('dscout')) {
    return 'Pesquisas Remuneradas e Estudos';
  }
  if (text.includes('ia') || text.includes('intelig') || text.includes('qa') || text.includes('teste') || text.includes('ux') || text.includes('dados') || text.includes('micro1') || text.includes('outlier') || text.includes('mercor') || text.includes('aligner') || text.includes('claru')) {
    return 'Inteligência Artificial, Dados e Testes';
  }
  if (text.includes('ugc') || text.includes('vídeo') || text.includes('video') || text.includes('clipping') || text.includes('criador') || text.includes('youtube') || text.includes('áudio') || text.includes('audio')) {
    return 'Conteúdo, Vídeo, Áudio e UGC';
  }
  if (text.includes('afiliad') || text.includes('cpa') || text.includes('cashback') || text.includes('milhas') || text.includes('shopee') || text.includes('amazon')) {
    return 'Afiliados, Indicações e Benefícios';
  }
  if (text.includes('freelance') || text.includes('serviço') || text.includes('servico') || text.includes('micro-saas') || text.includes('tráfego') || text.includes('trafego') || text.includes('seo') || text.includes('automação') || text.includes('automacao')) {
    return 'Freelance, Serviços Digitais e Automação';
  }
  return 'Microtarefas, Apps e Modelos Híbridos';
}

const TRACK_ORDER = [
  'Pesquisas Remuneradas e Estudos',
  'Inteligência Artificial, Dados e Testes',
  'Conteúdo, Vídeo, Áudio e UGC',
  'Afiliados, Indicações e Benefícios',
  'Freelance, Serviços Digitais e Automação',
  'Microtarefas, Apps e Modelos Híbridos',
] as const;

const BASE_CSS = `
  @page {
    size: A4 portrait;
    margin: 14mm 13mm 15mm 13mm;
  }
  @page :first {
    margin: 0;
  }
  * {
    box-sizing: border-box;
  }
  html, body {
    margin: 0;
    padding: 0;
    font-family: "Inter", "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
    color: #0f172a;
    background: #ffffff;
    font-size: 9.5pt;
    line-height: 1.48;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  a {
    color: inherit;
    text-decoration: none;
  }
  .cover {
    width: 210mm;
    height: 297mm;
    background:
      radial-gradient(circle at 82% 18%, rgba(245, 158, 11, 0.22) 0%, rgba(245, 158, 11, 0) 42%),
      radial-gradient(circle at 18% 82%, rgba(56, 189, 248, 0.14) 0%, rgba(56, 189, 248, 0) 46%),
      linear-gradient(155deg, #081121 0%, #0d1c36 56%, #13294b 100%);
    color: #f8fafc;
    padding: 20mm 18mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
    page-break-after: always;
  }
  .cover-border {
    position: absolute;
    inset: 10mm;
    border: 1px solid rgba(245, 158, 11, 0.35);
    border-radius: 6px;
    pointer-events: none;
  }
  .cover-top {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(245, 158, 11, 0.35);
    padding-bottom: 12px;
  }
  .brand-lockup {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 10.5pt;
    font-weight: 800;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #f59e0b;
  }
  .brand-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border: 1.5px solid #f59e0b;
    border-radius: 6px;
    color: #f8fafc;
    font-size: 10pt;
    font-weight: 900;
    letter-spacing: 0.04em;
    background: rgba(245, 158, 11, 0.12);
  }
  .cover-edition {
    font-size: 8.5pt;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #e2e8f0;
    border: 1px solid rgba(226, 232, 240, 0.3);
    padding: 4px 10px;
    border-radius: 999px;
  }
  .cover-center {
    position: relative;
    z-index: 2;
    margin: auto 0;
  }
  .cover-kicker {
    display: inline-block;
    font-size: 8.5pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #fbbf24;
    background: rgba(245, 158, 11, 0.14);
    border: 1px solid rgba(245, 158, 11, 0.45);
    padding: 5px 12px;
    border-radius: 999px;
    margin-bottom: 18px;
  }
  .cover-title {
    font-family: "Georgia", "Times New Roman", serif;
    font-size: 38pt;
    line-height: 1.08;
    font-weight: 700;
    margin: 0 0 18px 0;
    color: #ffffff;
  }
  .cover-subtitle {
    font-size: 13pt;
    line-height: 1.5;
    color: #cbd5e1;
    max-width: 155mm;
    margin: 0 0 26px 0;
  }
  .cover-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-top: 10px;
  }
  .cover-stat {
    border: 1px solid rgba(245, 158, 11, 0.32);
    background: rgba(8, 17, 33, 0.65);
    border-radius: 8px;
    padding: 12px 14px;
  }
  .cover-stat strong {
    display: block;
    font-size: 20pt;
    font-weight: 800;
    color: #fbbf24;
    line-height: 1.1;
  }
  .cover-stat span {
    display: block;
    margin-top: 4px;
    font-size: 8.2pt;
    color: #cbd5e1;
  }
  .cover-footer {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    border-top: 1px solid rgba(245, 158, 11, 0.35);
    padding-top: 12px;
    font-size: 8.5pt;
    color: #cbd5e1;
  }
  .page-break {
    page-break-before: always;
  }
  .section-kicker {
    font-size: 7.5pt;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #b45309;
    margin: 0 0 4px 0;
  }
  h1.section-title {
    font-family: "Georgia", "Times New Roman", serif;
    font-size: 19pt;
    line-height: 1.18;
    color: #081121;
    margin: 0 0 8px 0;
    padding-bottom: 6px;
    border-bottom: 2px solid #f59e0b;
  }
  h2.track-title {
    font-family: "Georgia", "Times New Roman", serif;
    font-size: 13.5pt;
    color: #081121;
    margin: 14px 0 7px 0;
    padding: 6px 10px;
    background: #f1f5f9;
    border-left: 4px solid #081121;
    border-radius: 0 4px 4px 0;
    break-after: avoid;
  }
  p.lead {
    font-size: 9.8pt;
    color: #334155;
    margin: 0 0 10px 0;
  }
  .callout {
    background: #fffbeb;
    border: 1px solid #f59e0b;
    border-left: 4px solid #d97706;
    border-radius: 6px;
    padding: 10px 12px;
    margin: 10px 0;
    font-size: 8.8pt;
    color: #1e293b;
    break-inside: avoid;
  }
  .callout-dark {
    background: #0f172a;
    color: #f8fafc;
    border-radius: 8px;
    padding: 12px 14px;
    margin: 12px 0;
    break-inside: avoid;
  }
  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
  .mini-card {
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    padding: 9px 10px;
    background: #f8fafc;
    break-inside: avoid;
  }
  .mini-card h3 {
    margin: 0 0 4px 0;
    font-size: 9.5pt;
    color: #081121;
  }
  .mini-card p {
    margin: 0;
    font-size: 8.3pt;
    color: #334155;
  }
  .program-card {
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    padding: 8.5px 10px;
    margin-bottom: 7px;
    background: #ffffff;
    break-inside: avoid;
  }
  .program-card.featured {
    border: 1.5px solid #059669;
    background: #f0fdf4;
  }
  .program-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 4px;
  }
  .program-name {
    font-size: 10pt;
    font-weight: 800;
    color: #081121;
    margin: 0;
    line-height: 1.2;
  }
  .program-cat {
    font-size: 7.4pt;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #475569;
    font-weight: 700;
    margin-bottom: 2px;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin: 4px 0 5px 0;
  }
  .chip {
    display: inline-block;
    font-size: 7.2pt;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 999px;
    border: 1px solid #cbd5e1;
    background: #f8fafc;
    color: #0f172a;
    white-space: nowrap;
  }
  .chip-emerald {
    background: #d1fae5;
    border-color: #10b981;
    color: #065f46;
  }
  .chip-amber {
    background: #fef3c7;
    border-color: #f59e0b;
    color: #92400e;
  }
  .chip-navy {
    background: #081121;
    border-color: #081121;
    color: #ffffff;
  }
  .program-desc {
    margin: 0 0 6px 0;
    font-size: 8.3pt;
    color: #334155;
    line-height: 1.4;
  }
  .benefit-note {
    font-size: 7.8pt;
    color: #065f46;
    background: #ecfdf5;
    border: 1px solid #6ee7b7;
    border-radius: 5px;
    padding: 4px 7px;
    margin-bottom: 6px;
  }
  .btn-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
  }
  .btn-primary {
    display: inline-block;
    background: #081121;
    color: #fbbf24 !important;
    font-size: 7.8pt;
    font-weight: 700;
    padding: 4.5px 10px;
    border-radius: 5px;
    letter-spacing: 0.02em;
  }
  .btn-secondary {
    display: inline-block;
    background: #f1f5f9;
    color: #0f172a !important;
    border: 1px solid #94a3b8;
    font-size: 7.6pt;
    font-weight: 700;
    padding: 4px 9px;
    border-radius: 5px;
  }
  .btn-gold {
    display: inline-block;
    background: #f59e0b;
    color: #081121 !important;
    font-size: 8.2pt;
    font-weight: 800;
    padding: 6px 12px;
    border-radius: 5px;
  }
  .dossier-card {
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 10px 12px;
    margin-bottom: 10px;
    background: #ffffff;
    break-inside: avoid;
  }
  .dossier-card.featured {
    border: 1.5px solid #059669;
    background: #f0fdf4;
  }
  .dossier-meta-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 7px 12px;
    margin: 7px 0 8px 0;
    padding-top: 6px;
    border-top: 1px solid #e2e8f0;
    font-size: 7.9pt;
  }
  .dossier-meta-grid strong {
    display: block;
    font-size: 7.2pt;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #081121;
    margin-bottom: 2px;
  }
  .dossier-meta-grid ul {
    margin: 0;
    padding-left: 13px;
    color: #334155;
  }
  .dossier-meta-grid li {
    margin-bottom: 1.5px;
  }
  table.data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.9pt;
    margin: 8px 0 12px 0;
  }
  table.data-table th {
    background: #081121;
    color: #f8fafc;
    text-align: left;
    padding: 5px 6px;
    font-weight: 700;
    font-size: 7.5pt;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  table.data-table td {
    border-bottom: 1px solid #cbd5e1;
    padding: 4.5px 6px;
    color: #1e293b;
    vertical-align: top;
  }
  table.data-table tr:nth-child(even) td {
    background: #f8fafc;
  }
  table.data-table tr {
    break-inside: avoid;
  }
  .prompt-card {
    border: 1px solid #cbd5e1;
    border-left: 3.5px solid #081121;
    border-radius: 5px;
    padding: 7px 10px;
    margin-bottom: 7px;
    background: #f8fafc;
    break-inside: avoid;
  }
  .prompt-card h4 {
    margin: 0 0 3px 0;
    font-size: 8.8pt;
    color: #081121;
  }
  .prompt-card pre {
    margin: 0;
    font-family: "Consolas", "Courier New", monospace;
    font-size: 7.5pt;
    white-space: pre-wrap;
    color: #1e293b;
    line-height: 1.38;
  }
  .small-muted {
    font-size: 7.4pt;
    color: #64748b;
  }
`;

function renderShareableHtml(programs: ProgramItem[], updatedDate: string): string {
  const total = programs.length;
  const zeroInvCount = programs.filter((p) => p.zeroInvestmentRequired).length;
  const top5 = programs.slice(0, 5);

  const byTrack = new Map<string, ProgramItem[]>();
  for (const track of TRACK_ORDER) byTrack.set(track, []);
  for (const program of programs) {
    const track = classifyTrack(program);
    const bucket = byTrack.get(track) ?? [];
    bucket.push(program);
    byTrack.set(track, bucket);
  }

  const renderCompactCard = (p: ProgramItem, isTop = false): string => {
    const goUrl = buildProgramGoUrl(p.slug, 'whatsapp_pdf');
    const sheetUrl = `${SITE_URL}/programas/${encodeURIComponent(p.slug)}?utm_source=pdf_whatsapp`;
    const isFeatured = p.commercialStatus === 'sponsored_paid' || p.commercialStatus === 'affiliate_pilot' || Boolean(p.commercialBadge);
    const badgeLabel = p.commercialBadge ? stripEmojiLike(p.commercialBadge) : null;
    const benefit = p.exclusiveBenefit ? stripEmojiLike(p.exclusiveBenefit) : null;
    const hint = p.ctaHint ? stripEmojiLike(p.ctaHint) : null;
    const desc = truncateClean(p.shortDescription || p.longDescription, isTop ? 190 : 165);

    return `
      <article class="program-card ${isFeatured ? 'featured' : ''}" style="${isTop ? 'padding:6.5px 9px;margin-bottom:5px;' : ''}">
        <div class="program-header">
          <div>
            <div class="program-cat">${escapeHtml(stripEmojiLike(p.category))}</div>
            <h3 class="program-name">${escapeHtml(stripEmojiLike(p.name))}</h3>
          </div>
          <span class="chip chip-navy">${escapeHtml(p.finalRating.toFixed(1))}/10</span>
        </div>
        <div class="chips" style="${isTop ? 'margin:3px 0 4px 0;' : ''}">
          ${badgeLabel ? `<span class="chip chip-emerald">${escapeHtml(badgeLabel)}</span>` : ''}
          ${p.earningPotential ? `<span class="chip chip-amber">${escapeHtml(stripEmojiLike(p.earningPotential))}</span>` : ''}
          <span class="chip">${escapeHtml(formatDifficulty(p.difficulty))}</span>
          ${p.zeroInvestmentRequired ? '<span class="chip chip-emerald">Sem investimento</span>' : '<span class="chip">Capital opcional</span>'}
        </div>
        <p class="program-desc" style="${isTop ? 'margin:0 0 4px 0;' : ''}">${escapeHtml(desc)}</p>
        ${benefit || hint ? `<div class="benefit-note" style="${isTop ? 'padding:3px 6px;margin-bottom:4px;' : ''}">${benefit ? `<strong>Destaque:</strong> ${escapeHtml(benefit)}` : ''}${benefit && hint ? ' · ' : ''}${hint ? escapeHtml(hint) : ''}</div>` : ''}
        <div class="btn-row">
          <a class="btn-primary" href="${escapeHtml(goUrl)}">Acessar plataforma</a>
          <a class="btn-secondary" href="${escapeHtml(sheetUrl)}">Ver ficha completa</a>
        </div>
      </article>
    `;
  };

  const trackSectionsHtml = TRACK_ORDER.map((track) => {
    const items = byTrack.get(track) ?? [];
    if (items.length === 0) return '';
    return `
      <section>
        <h2 class="track-title">${escapeHtml(track)} (${items.length})</h2>
        ${items.map((p) => renderCompactCard(p, false)).join('\n')}
      </section>
    `;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>Guia Prático de Renda Extra v2 — Portal NKL</title>
  <style>${BASE_CSS}</style>
</head>
<body>
  <section class="cover">
    <div class="cover-border"></div>
    <div class="cover-top">
      <div class="brand-lockup">
        <span class="brand-badge">NKL</span>
        <span>Portal NKL</span>
      </div>
      <span class="cover-edition">Edição Compartilhável v2</span>
    </div>
    <div class="cover-center">
      <span class="cover-kicker">Guia Gratuito para WhatsApp e Comunidades</span>
      <h1 class="cover-title">Guia Prático de Renda Extra</h1>
      <p class="cover-subtitle">
        ${total} plataformas e modelos reais verificados no Brasil, com links dinâmicos que se mantêm atualizados diretamente pelo Portal NKL — sem promessas fáceis e sem pagar para entrar.
      </p>
      <div class="cover-stats">
        <div class="cover-stat">
          <strong>${total}</strong>
          <span>plataformas verificadas</span>
        </div>
        <div class="cover-stat">
          <strong>${zeroInvCount}</strong>
          <span>sem investimento inicial</span>
        </div>
        <div class="cover-stat">
          <strong>6</strong>
          <span>trilhas organizadas</span>
        </div>
      </div>
    </div>
    <div class="cover-footer">
      <div>
        <strong>nkloficial.com.br/programas</strong><br />
        Pode encaminhar este PDF livremente no WhatsApp e em grupos.
      </div>
      <div style="text-align:right">
        Atualizado em ${escapeHtml(updatedDate)}<br />
        Links rastreados automaticamente pelo Portal NKL
      </div>
    </div>
  </section>

  <section>
    <p class="section-kicker">Comece por aqui</p>
    <h1 class="section-title">Regra Antifraude em 3 Minutos + Top 5</h1>
    <p class="lead">
      Antes de criar conta em qualquer plataforma, valide três regras simples para proteger seu tempo e seus dados.
    </p>
    <div class="grid-3">
      <div class="mini-card">
        <h3>1. Depósito zero</h3>
        <p>Plataformas sérias nunca cobram taxa para liberar cadastro, tarefa ou saque.</p>
      </div>
      <div class="mini-card">
        <h3>2. Domínio oficial</h3>
        <p>Use apenas os botões deste guia ou as fichas em nkloficial.com.br/programas.</p>
      </div>
      <div class="mini-card">
        <h3>3. Valor por hora</h3>
        <p>Teste por 7 dias e anote quanto realmente recebeu por hora dedicada.</p>
      </div>
    </div>

    <div class="callout">
      <strong>Por que os links deste PDF nunca ficam desatualizados:</strong> todos os botões "Acessar plataforma" passam pelo redirecionador oficial <code>nkloficial.com.br/api/programs/go</code>. Se uma plataforma atualizar endereço, bônus ou parceria, o botão continua funcionando automaticamente.
    </div>

    <h2 class="track-title">Top 5 Destaques para Começar Hoje</h2>
    ${top5.map((p) => renderCompactCard(p, true)).join('\n')}
  </section>

  <section class="page-break">
    <p class="section-kicker">Catálogo Completo</p>
    <h1 class="section-title">Todas as ${total} Plataformas por Trilha</h1>
    <p class="lead">
      Use a trilha que combina com sua rotina (celular, PC, pesquisas, IA, vídeos ou serviços) e clique em <strong>Acessar plataforma</strong> ou <strong>Ver ficha completa</strong>.
    </p>
    ${trackSectionsHtml}
  </section>

  <section class="page-break">
    <div class="callout-dark">
      <p class="section-kicker" style="color:#fbbf24">Compartilhe e evolua</p>
      <h1 class="section-title" style="color:#ffffff;border-bottom-color:#f59e0b">Próximos Passos no Portal NKL</h1>
      <p style="font-size:9.5pt;color:#e2e8f0;margin:0 0 12px 0">
        Envie este PDF para amigos, família ou grupos de WhatsApp. Quando quiser ir além da renda extra inicial e estruturar um plano de longo prazo com IA, idiomas e negócios reais, use os atalhos oficiais abaixo:
      </p>
      <div class="btn-row" style="gap:8px;margin-top:8px">
        <a class="btn-gold" href="${SITE_URL}/programas?utm_source=pdf_whatsapp">Explorar Catálogo Completo</a>
        <a class="btn-secondary" href="${SITE_URL}/quiz-negocios?utm_source=pdf_whatsapp">Abrir Bússola de Negócios</a>
        <a class="btn-secondary" href="${SITE_URL}/idiomas?utm_source=pdf_whatsapp">Destravar Idiomas (USD/EUR)</a>
        <a class="btn-secondary" href="${SITE_URL}/guias/renda-extra?utm_source=pdf_whatsapp">Conhecer o Clube NKL</a>
      </div>
    </div>

    <div class="callout">
      <strong>Aviso editorial e transparência:</strong> valores exibidos são referências editoriais para comparação e não constituem garantia de ganho, salário ou aprovação. Alguns links podem gerar comissão ao Portal NKL sem custo adicional ao usuário e nunca alteram as regras oficiais de cada empresa.
    </div>
  </section>
</body>
</html>`;
}

const AI_PROMPTS = [
  {
    title: '1. Diagnóstico rápido de melhor plataforma para minha rotina',
    body: 'Tenho [X] horas por semana, uso [celular/computador], meu nível de inglês é [básico/intermediário/avançado] e tenho R$ [0/valor] para investir. Compare 3 caminhos realistas (pesquisas, treinamento de IA, microtarefas ou serviços) e monte um teste de 7 dias com metas objetivas de horas e critérios para continuar ou trocar.',
  },
  {
    title: '2. Checklist antes de fazer prova de triagem em IA',
    body: 'Vou fazer um teste de entrada em uma plataforma de avaliação de IA (ex.: Outlier, Micro1, DataAnnotation ou Alignerr). Monte um roteiro prático de atenção aos critérios de qualidade, erros que mais reprovam candidatos brasileiros e como revisar minhas respostas em 2 minutos antes de enviar.',
  },
  {
    title: '3. Bio curta e direta para perfis de freelance (Fiverr / Upwork)',
    body: 'Escreva 3 opções de descrição curta em [português/inglês] para meu serviço de [serviço]. Foco em problema resolvido, prazo realista, entregável exato e linguagem natural sem exageros.',
  },
  {
    title: '4. Roteiro de vídeo UGC de 30 segundos (AppHub / Billo / Fluencify)',
    body: 'Crie um roteiro natural de 30 segundos para gravar no celular apresentando [produto/categoria] usando: gancho visual (3s), problema real (7s), demonstração simples (13s) e fechamento direto (7s). Inclua dicas de luz e áudio caseiro.',
  },
  {
    title: '5. Planilha mental de ganho por hora real',
    body: 'Gastei [X] horas na plataforma [nome], recebi [valor] em [moeda], paguei [taxa] de saque e levei [dias] para receber. Calcule meu valor líquido por hora em reais e me diga se vale escalar, manter como extra ou substituir.',
  },
  {
    title: '6. Prospecção respeitosa para comércios locais (Google Meu Negócio / Tráfego)',
    body: 'Escreva uma mensagem curta de primeiro contato (máximo 5 linhas) para um [tipo de comércio local] que tem perfil desatualizado no Google. Ofereça 1 melhoria gratuita rápida sem soar como venda agressiva.',
  },
  {
    title: '7. Reaproveitamento de 1 tema em 3 roteiros de cortes/vídeos curtos',
    body: 'Transforme o tema "[tema]" em 3 ganchos diferentes de 10 palavras cada para vídeos curtos de 35 segundos, com abertura direta, prova prática e chamada final simples.',
  },
  {
    title: '8. Comparador honesto para afiliados (sem spam)',
    body: 'Monte um comparativo equilibrado entre [opção A] e [opção B] para quem quer comprar pela primeira vez. Inclua para quem serve, para quem não serve, pontos de atenção e uma recomendação transparente.',
  },
  {
    title: '9. Revisão de clareza em inglês para projetos globais',
    body: 'Revise o texto abaixo para inglês claro, profissional e direto ao ponto, preservando meu sentido original e explicando apenas as 3 melhorias mais importantes:\n"[cole seu texto]"',
  },
  {
    title: '10. Revisão semanal de 15 minutos',
    body: 'Estas foram as tarefas que executei esta semana, o tempo gasto e o retorno gerado: [resumo]. Identifique qual atividade deu maior retorno por hora, qual deve ser cortada e qual única ação devo priorizar na próxima semana.',
  },
] as const;

function renderPaidHtml(
  programs: ProgramItem[],
  profiles: BusinessProfileItem[],
  updatedDate: string,
): string {
  const total = programs.length;
  const zeroInvCount = programs.filter((p) => p.zeroInvestmentRequired).length;
  const profileCount = profiles.length;

  const profileRowsHtml = profiles
    .map(
      (profile) => `
        <tr>
          <td><strong>${escapeHtml(stripEmojiLike(profile.name))}</strong></td>
          <td>${escapeHtml(formatBrl(profile.minCapital))}</td>
          <td>${escapeHtml(profile.minTimeHours)} h/sem</td>
          <td>${escapeHtml(formatLevel(profile.techLevel))}</td>
          <td>${escapeHtml(formatLevel(profile.riskLevel))}</td>
        </tr>
      `,
    )
    .join('\n');

  const dossierHtml = programs
    .map((p, index) => {
      const goUrl = buildProgramGoUrl(p.slug, 'paid_pdf');
      const sheetUrl = `${SITE_URL}/programas/${encodeURIComponent(p.slug)}?utm_source=pdf_pago`;
      const isFeatured = p.commercialStatus === 'sponsored_paid' || p.commercialStatus === 'affiliate_pilot' || Boolean(p.commercialBadge);
      const badgeLabel = p.commercialBadge ? stripEmojiLike(p.commercialBadge) : null;
      const benefit = p.exclusiveBenefit ? stripEmojiLike(p.exclusiveBenefit) : null;
      const hint = p.ctaHint ? stripEmojiLike(p.ctaHint) : null;
      const description = stripEmojiLike(p.longDescription || p.shortDescription);
      const pros = p.pros.slice(0, 4).map(stripEmojiLike).filter(Boolean);
      const cons = p.cons.slice(0, 4).map(stripEmojiLike).filter(Boolean);
      const reqs = p.requirements.slice(0, 4).map(stripEmojiLike).filter(Boolean);
      const pays = p.paymentMethods.slice(0, 5).map(stripEmojiLike).filter(Boolean);

      return `
        <article class="dossier-card ${isFeatured ? 'featured' : ''}">
          <div class="program-header">
            <div>
              <div class="program-cat">#${index + 1} · ${escapeHtml(stripEmojiLike(p.category))}</div>
              <h3 class="program-name">${escapeHtml(stripEmojiLike(p.name))}</h3>
            </div>
            <span class="chip chip-navy">${escapeHtml(p.finalRating.toFixed(1))}/10</span>
          </div>
          <div class="chips">
            ${badgeLabel ? `<span class="chip chip-emerald">${escapeHtml(badgeLabel)}</span>` : ''}
            ${p.earningPotential ? `<span class="chip chip-amber">${escapeHtml(stripEmojiLike(p.earningPotential))}</span>` : ''}
            <span class="chip">Dificuldade: ${escapeHtml(formatDifficulty(p.difficulty))}</span>
            ${p.zeroInvestmentRequired ? '<span class="chip chip-emerald">Sem investimento</span>' : '<span class="chip">Capital opcional</span>'}
          </div>
          <p class="program-desc">${escapeHtml(description)}</p>
          ${benefit || hint ? `<div class="benefit-note">${benefit ? `<strong>Condição / Bônus:</strong> ${escapeHtml(benefit)}` : ''}${benefit && hint ? ' · ' : ''}${hint ? escapeHtml(hint) : ''}</div>` : ''}
          <div class="dossier-meta-grid">
            <div>
              <strong>Prós</strong>
              <ul>${(pros.length > 0 ? pros : ['Critérios claros e acesso direto pelo link oficial.']).map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
            </div>
            <div>
              <strong>Pontos de atenção</strong>
              <ul>${(cons.length > 0 ? cons : ['Disponibilidade e aprovação variam conforme perfil e região.']).map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
            </div>
            <div>
              <strong>Requisitos principais</strong>
              <ul>${(reqs.length > 0 ? reqs : ['E-mail válido e preenchimento honesto de perfil.']).map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
            </div>
            <div>
              <strong>Formas de pagamento</strong>
              <p style="margin:0;color:#334155">${escapeHtml(pays.length > 0 ? pays.join(', ') : 'Consulte a ficha atualizada no Portal NKL.')}</p>
            </div>
          </div>
          <div class="btn-row">
            <a class="btn-primary" href="${escapeHtml(goUrl)}">Acessar Plataforma (Link Oficial)</a>
            <a class="btn-secondary" href="${escapeHtml(sheetUrl)}">Abrir Ficha + Avaliações</a>
          </div>
        </article>
      `;
    })
    .join('\n');

  const promptsHtml = AI_PROMPTS.map(
    (prompt) => `
      <div class="prompt-card">
        <h4>${escapeHtml(prompt.title)}</h4>
        <pre>${escapeHtml(prompt.body)}</pre>
      </div>
    `,
  ).join('\n');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>Guia Essencial Renda Extra 2027 — Edição Completa v2 | Portal NKL</title>
  <style>${BASE_CSS}</style>
</head>
<body>
  <section class="cover">
    <div class="cover-border"></div>
    <div class="cover-top">
      <div class="brand-lockup">
        <span class="brand-badge">NKL</span>
        <span>Portal NKL · Clube NKL</span>
      </div>
      <span class="cover-edition">Edição Completa v2 · 2027</span>
    </div>
    <div class="cover-center">
      <span class="cover-kicker">Material Exclusivo · Licença Individual</span>
      <h1 class="cover-title">Guia Essencial Renda Extra 2027</h1>
      <p class="cover-subtitle">
        Manual prático de execução com ${total} dossiês completos verificados, matriz de decisão por perfil, ${profileCount} modelos reais da Bússola de Negócios, plano de 30 dias e playbook de prompts de IA — todos com links dinâmicos atualizados.
      </p>
      <div class="cover-stats">
        <div class="cover-stat">
          <strong>${total}</strong>
          <span>dossiês verificados</span>
        </div>
        <div class="cover-stat">
          <strong>${profileCount}</strong>
          <span>modelos de negócio</span>
        </div>
        <div class="cover-stat">
          <strong>${zeroInvCount}</strong>
          <span>sem investimento</span>
        </div>
      </div>
    </div>
    <div class="cover-footer">
      <div>
        <strong>nkloficial.com.br</strong><br />
        Licença pessoal — distribuição não autorizada proibida.
      </div>
      <div style="text-align:right">
        Atualizado em ${escapeHtml(updatedDate)}<br />
        Edição viva com links dinâmicos oficiais
      </div>
    </div>
  </section>

  <section>
    <p class="section-kicker">Sumário Executivo</p>
    <h1 class="section-title">Como Usar Este Guia para Ter Resultado Real</h1>
    <p class="lead">
      Este material foi estruturado para eliminar excesso de informação. Em vez de tentar 15 plataformas ao mesmo tempo, escolha uma trilha no Capítulo 2, execute o plano de 30 dias do Capítulo 4 e meça seu valor real por hora.
    </p>
    <div class="grid-2">
      <div class="mini-card">
        <h3>Capítulo 1 · Método NKL e Antifraude</h3>
        <p>Como calcular ganho/hora líquido, checar legitimidade em 3 minutos e receber em reais, dólar ou euro sem surpresas.</p>
      </div>
      <div class="mini-card">
        <h3>Capítulo 2 · Matriz + ${profileCount} Modelos da Bússola</h3>
        <p>Comparativo direto de capital mínimo, horas semanais, nível técnico e risco para escolher sua rota com clareza.</p>
      </div>
      <div class="mini-card">
        <h3>Capítulo 3 · ${total} Dossiês Completos</h3>
        <p>Prós, pontos de atenção, requisitos, pagamentos e botões dinâmicos sempre apontando para o link oficial vigente.</p>
      </div>
      <div class="mini-card">
        <h3>Capítulos 4 e 5 · Plano 30d + 10 Prompts IA</h3>
        <p>Execução semana a semana, tabela de auditoria pessoal e prompts prontos para ganhar velocidade com inteligência artificial.</p>
      </div>
    </div>

    <div class="callout">
      <strong>Nota sobre links dinâmicos:</strong> todos os botões "Acessar Plataforma (Link Oficial)" usam o roteamento oficial <code>nkloficial.com.br/api/programs/go</code> (canal <code>paid_pdf</code>). Mesmo que uma empresa altere bônus ou página de cadastro no futuro, este e-book continua direcionando você para o endereço correto.
    </div>

    <h2 class="track-title">Capítulo 1 · Blindagem Antifraude e Recebimentos no Brasil</h2>
    <div class="grid-2">
      <div class="mini-card">
        <h3>Checklist Antifraude (6 Pontos)</h3>
        <p>1) Nunca pague taxa adiantada para liberar saque. 2) Confira o domínio oficial no navegador. 3) Leia a política de saque mínimo. 4) Proteja seus documentos (use somente fluxos KYC oficiais). 5) Desconfie de promessa de renda fixa diária. 6) Valide relatos recentes na ficha do Portal NKL.</p>
      </div>
      <div class="mini-card">
        <h3>Saques Internacionais (USD/EUR)</h3>
        <p><strong>Pix:</strong> plataformas nacionais e afiliados BR. <strong>PayPal:</strong> pesquisas, microtarefas e testes UX. <strong>Wise / Payoneer:</strong> projetos contínuos em dólar e euro com menor spread. Registre ganhos recorrentes e consulte um contador ao avaliar Carnê-Leão ou MEI.</p>
      </div>
    </div>
  </section>

  <section class="page-break">
    <p class="section-kicker">Capítulo 2</p>
    <h1 class="section-title">Matriz de Decisão + ${profileCount} Modelos da Bússola</h1>
    <div class="grid-2">
      <div class="mini-card">
        <h3>Trilha A · 30 min/dia no Celular</h3>
        <p>Foque em pesquisas remuneradas, apps de microtarefas e gravações rápidas (Voissy, AttaPoll, Pawns.app, Goodwall, AppHub).</p>
      </div>
      <div class="mini-card">
        <h3>Trilha B · PC + Inglês Básico/Médio</h3>
        <p>Foque em avaliação de IA, testes QA e estudos remunerados em dólar (Prolific, Outlier, Micro1, Claru, uTest, Testlio).</p>
      </div>
      <div class="mini-card">
        <h3>Trilha C · Serviços e Micro-SaaS com IA</h3>
        <p>Maior teto financeiro: automação com Make, cortes com IA, gestão de Google Meu Negócio, tráfego local e criação de sites/apps.</p>
      </div>
      <div class="mini-card">
        <h3>Trilha D · Afiliados Recorrentes</h3>
        <p>Construa ativos que continuam gerando cliques: YouTube/Shorts, Threads, WhatsApp, Pinterest e comparativos honestos.</p>
      </div>
    </div>

    ${profileCount > 0 ? `
      <h2 class="track-title">Tabela Comparativa — ${profileCount} Modelos Reais da Bússola</h2>
      <table class="data-table">
        <thead>
          <tr>
            <th>Modelo / Negócio</th>
            <th>Capital Mín.</th>
            <th>Dedicação</th>
            <th>Nível Técnico</th>
            <th>Risco</th>
          </tr>
        </thead>
        <tbody>${profileRowsHtml}</tbody>
      </table>
    ` : ''}
  </section>

  <section class="page-break">
    <p class="section-kicker">Capítulo 3</p>
    <h1 class="section-title">Dossiê Completo das ${total} Plataformas Verificadas</h1>
    <p class="lead">
      Listadas em ordem editorial e comercial — destaques verificados e oportunidades ideais para iniciantes aparecem primeiro.
    </p>
    ${dossierHtml}
  </section>

  <section class="page-break">
    <p class="section-kicker">Capítulo 4</p>
    <h1 class="section-title">Plano Prático de Execução em 30 Dias</h1>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:20%">Período</th>
          <th>Foco Principal</th>
          <th style="width:32%">Entregável Concreto</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Semana 1</strong><br />Dias 1 a 7</td>
          <td>Escolha 2 plataformas principais e 1 complementar. Faça cadastros completos, confirme e-mails (DOI) e configure conta de recebimento (Pix/PayPal/Wise).</td>
          <td>3 cadastros ativos + registro de tempo/valor iniciado.</td>
        </tr>
        <tr>
          <td><strong>Semana 2</strong><br />Dias 8 a 14</td>
          <td>Execute micro-testes diários de 30–60 min. Leia critérios de aprovação com calma para evitar reprovação em qualificações.</td>
          <td>Primeiras tarefas aprovadas e cálculo real de ganho/hora.</td>
        </tr>
        <tr>
          <td><strong>Semana 3</strong><br />Dias 15 a 21</td>
          <td>Corte a plataforma de menor retorno e dobre o foco nas duas melhores. Se atuar com serviços/afiliados, publique 3 provas práticas.</td>
          <td>Decisão baseada em dados reais + primeiro saque solicitado.</td>
        </tr>
        <tr>
          <td><strong>Semana 4</strong><br />Dias 22 a 30</td>
          <td>Estruture rotina sustentável semanal e comece uma alavanca maior (inglês técnico, automação com IA ou portfólio próprio).</td>
          <td>Rotina validada e meta realista para os próximos 60 dias.</td>
        </tr>
      </tbody>
    </table>

    <h2 class="track-title">Tabela de Auditoria Pessoal (Ganho/Hora Real)</h2>
    <table class="data-table">
      <thead>
        <tr>
          <th>Plataforma</th>
          <th>Horas na Semana</th>
          <th>Valor Líquido (R$)</th>
          <th>R$/hora</th>
          <th>Decisão (Manter / Cortar)</th>
        </tr>
      </thead>
      <tbody>
        <tr><td style="height:22px"></td><td></td><td></td><td></td><td></td></tr>
        <tr><td style="height:22px"></td><td></td><td></td><td></td><td></td></tr>
        <tr><td style="height:22px"></td><td></td><td></td><td></td><td></td></tr>
        <tr><td style="height:22px"></td><td></td><td></td><td></td><td></td></tr>
        <tr><td style="height:22px"></td><td></td><td></td><td></td><td></td></tr>
      </tbody>
    </table>

    <div class="page-break"></div>
    <p class="section-kicker">Capítulo 5</p>
    <h1 class="section-title">Playbook de 10 Prompts de IA + Acelerador de Idiomas</h1>
    <p class="lead">
      Copie e adapte os prompts abaixo no seu assistente de IA favorito para acelerar triagens, serviços e organização financeira.
    </p>
    ${promptsHtml}

    <div class="callout-dark">
      <h2 style="font-family:Georgia,serif;font-size:14pt;margin:0 0 6px 0;color:#fbbf24">Acesse seus recursos no Portal NKL</h2>
      <p style="font-size:8.7pt;color:#e2e8f0;margin:0 0 10px 0">
        Combine este guia com a Masterclass de IA (28 aulas), o guia de 16 ferramentas e os guias de idiomas para aumentar seu ganho por hora acessando projetos em dólar e euro.
      </p>
      <div class="btn-row">
        <a class="btn-gold" href="${SITE_URL}/ia/curso?utm_source=pdf_pago">Abrir Curso de IA</a>
        <a class="btn-secondary" href="${SITE_URL}/ia/guia-ferramentas?utm_source=pdf_pago">Guia de 16 IAs</a>
        <a class="btn-secondary" href="${SITE_URL}/quiz-negocios?utm_source=pdf_pago">Bússola de Negócios</a>
        <a class="btn-secondary" href="${SITE_URL}/idiomas?utm_source=pdf_pago">Central de Idiomas</a>
      </div>
    </div>
    <p class="small-muted" style="margin-top:8px">
      Portal NKL — Conteúdo educacional independente. Nenhum valor apresentado representa promessa de renda fixa ou garantia de aprovação.
    </p>
  </section>
</body>
</html>`;
}

async function renderPdfFromHtml(html: string): Promise<Buffer> {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1240, height: 1754 } });
    await page.setContent(html, { waitUntil: 'load' });
    const pdfBytes = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
    });
    return Buffer.from(pdfBytes);
  } finally {
    await browser.close();
  }
}

async function validatePdfWithWatermark(
  label: string,
  buffer: Buffer,
  testWatermark: boolean,
): Promise<number> {
  const pdfDoc = await PDFDocument.load(buffer);
  const pageCount = pdfDoc.getPageCount();
  if (testWatermark) {
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const firstPage = pdfDoc.getPage(0);
    firstPage.drawText('VALIDACAO INTERNA - PORTAL NKL', {
      x: 40,
      y: 40,
      size: 10,
      font,
      color: rgb(0.5, 0.5, 0.5),
      opacity: 0.15,
      rotate: degrees(15),
    });
    const saved = await pdfDoc.save();
    if (saved.byteLength <= 0) {
      throw new Error(`[${label}] Falha ao salvar PDF após simulação de marca d'água.`);
    }
  }
  return pageCount;
}

async function main(): Promise<void> {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    throw new Error('DATABASE_URL ausente no ambiente ou .env.local.');
  }

  const sql = postgres(databaseUrl, { prepare: false, fetch_types: false, connect_timeout: 20 });
  let programs: ProgramItem[] = [];
  let profiles: BusinessProfileItem[] = [];

  try {
    const rawPrograms = await sql<RawProgramRow[]>`
      SELECT
        slug,
        name,
        category,
        difficulty,
        short_description,
        long_description,
        tags,
        website_url,
        affiliate_url,
        editorial_rating,
        pros,
        cons,
        requirements,
        payment_methods,
        earning_potential,
        zero_investment_required,
        commercial_status,
        commercial_badge,
        exclusive_benefit,
        cta_hint
      FROM public.partner_programs
      WHERE status = 'published'
    `;

    programs = rawPrograms
      .map((row) => ({
        slug: row.slug,
        name: row.name,
        category: row.category,
        difficulty: row.difficulty,
        shortDescription: row.short_description ?? '',
        longDescription: row.long_description ?? '',
        tags: normalizeStringArray(row.tags),
        finalRating: Number(row.editorial_rating ?? 7),
        pros: normalizeStringArray(row.pros),
        cons: normalizeStringArray(row.cons),
        requirements: normalizeStringArray(row.requirements),
        paymentMethods: normalizeStringArray(row.payment_methods),
        earningPotential: row.earning_potential ?? '',
        zeroInvestmentRequired: Boolean(row.zero_investment_required),
        commercialStatus: row.commercial_status ?? 'organic_unpaid',
        commercialBadge: row.commercial_badge ?? null,
        exclusiveBenefit: row.exclusive_benefit ?? null,
        ctaHint: row.cta_hint ?? null,
      }))
      .sort(comparePartnerProgramRelevance);

    const rawProfiles = await sql<RawBusinessProfileRow[]>`
      SELECT id, name, min_capital, min_time_hours, tech_level, risk_level
      FROM public.business_profiles
      ORDER BY min_capital ASC, min_time_hours ASC, name ASC
    `;

    profiles = rawProfiles.map((row) => ({
      id: row.id,
      name: row.name,
      minCapital: Number(row.min_capital ?? 0),
      minTimeHours: Number(row.min_time_hours ?? 0),
      techLevel: row.tech_level ?? 'medium',
      riskLevel: row.risk_level ?? 'medium',
    }));
  } finally {
    await sql.end({ timeout: 5 });
  }

  if (programs.length === 0) {
    throw new Error('Nenhuma plataforma publicada encontrada no banco.');
  }

  const updatedDate = formatDatePtBr(new Date());
  const shareableHtml = renderShareableHtml(programs, updatedDate);
  const paidHtml = renderPaidHtml(programs, profiles, updatedDate);

  for (const program of programs) {
    const shareUrl = buildProgramGoUrl(program.slug, 'whatsapp_pdf');
    const paidUrl = buildProgramGoUrl(program.slug, 'paid_pdf');
    if (!shareableHtml.includes(shareUrl)) {
      throw new Error(`Link ausente no PDF compartilhável v2: ${shareUrl}`);
    }
    if (!paidHtml.includes(paidUrl)) {
      throw new Error(`Link ausente no PDF pago v2: ${paidUrl}`);
    }
  }

  await mkdir(path.dirname(SHAREABLE_PUBLIC_PATH), { recursive: true });
  await mkdir(path.dirname(SHAREABLE_ARCHIVE_PATH), { recursive: true });
  await mkdir(path.dirname(PAID_PDF_PATH), { recursive: true });

  console.log(`Gerando PDFs v2 com ${programs.length} plataformas e ${profiles.length} modelos da Bússola...`);

  const shareableBuffer = await renderPdfFromHtml(shareableHtml);
  const paidBuffer = await renderPdfFromHtml(paidHtml);

  const shareablePages = await validatePdfWithWatermark('shareable-v2', shareableBuffer, false);
  const paidPages = await validatePdfWithWatermark('paid-v2', paidBuffer, true);

  await writeFile(SHAREABLE_PUBLIC_PATH, shareableBuffer);
  await writeFile(SHAREABLE_ARCHIVE_PATH, shareableBuffer);
  await writeFile(PAID_PDF_PATH, paidBuffer);

  console.log(
    `[OK] Compartilhável v2: ${shareablePages} páginas | ${(shareableBuffer.byteLength / 1024).toFixed(1)} KB | links=${programs.length}/${programs.length} (whatsapp_pdf)`,
  );
  console.log(`     -> ${SHAREABLE_PUBLIC_PATH}`);
  console.log(`     -> ${SHAREABLE_ARCHIVE_PATH}`);
  console.log(
    `[OK] Pago v2 (Clube NKL): ${paidPages} páginas | ${(paidBuffer.byteLength / 1024).toFixed(1)} KB | links=${programs.length}/${programs.length} (paid_pdf) | pdf-lib watermark PASS`,
  );
  console.log(`     -> ${PAID_PDF_PATH}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
