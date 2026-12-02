import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const RETINA_DIR = resolve('C:/Users/Nicolas Santos/NKLOFICIAL--main/portal-nkl/nkl-video/work/retina');
const BASE_URL = 'https://nkloficial.com.br';

async function prepCleanPage(page) {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('theme', 'dark');
      localStorage.setItem('nkl_privacy_consent', 'rejected');
      localStorage.setItem('nkl_tutorial_seen', '1');
      localStorage.setItem('nkl_tutorial_seen:music:/', '1');
      localStorage.setItem('nkl_tutorial_seen:income:/programas', '1');
      localStorage.setItem('nkl_tutorial_seen:income:/programas/pawns-app', '1');
      localStorage.setItem('nkl_tutorial_seen:income:/programas/guia/renda-extra-pelo-celular', '1');
      localStorage.setItem('nkl_tutorial_seen:income:/ofertas/bussola-negocios', '1');
      localStorage.setItem('nkl_theme_tip_dismissed', '1');
      localStorage.setItem('nkl_help_dismissed', '1');
    } catch {}
  });
}

async function cleanDom(page) {
  for (const label of ['Recusar não essenciais', 'Aceitar não essenciais', 'Agora não', 'Entendi', 'Fechar']) {
    const btn = page.getByRole('button', { name: label }).first();
    if ((await btn.count()) > 0 && (await btn.isVisible().catch(() => false))) {
      await btn.click({ timeout: 1200 }).catch(() => {});
    }
  }
  await page.evaluate(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
    document.documentElement.style.colorScheme = 'dark';
    const hideTerms = [
      'cookie',
      'não essenciais',
      'política de privacidade',
      'ajuda rápida',
      'mudar o tema',
      'instalar app',
      'guia rápido',
      'compartilhar página',
    ];
    for (const el of document.querySelectorAll('div, section, aside, button')) {
      const style = window.getComputedStyle(el);
      if (style.position === 'fixed' || style.position === 'sticky') {
        const txt = (el.textContent || '').toLowerCase();
        if (hideTerms.some((t) => txt.includes(t)) && el.getBoundingClientRect().height < 420) {
          el.remove();
        }
      }
    }
  });
  await page.waitForTimeout(350);
}

async function captureFullPage(page, url, outFile, fallbackAction = null) {
  const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
  if (resp && resp.status() >= 400 && fallbackAction) {
    await fallbackAction(page);
  }
  await page.waitForTimeout(900);
  await cleanDom(page);

  const dims = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    scrollH: document.documentElement.scrollHeight,
  }));
  const clipH = Math.min(dims.scrollH, 4200);
  const outPath = resolve(RETINA_DIR, outFile);
  await page.screenshot({
    path: outPath,
    fullPage: true,
    clip: { x: 0, y: 0, width: 432, height: clipH },
  });
  console.log(`${outFile}: CSS ${dims.scrollW}x${clipH}`);
}

async function main() {
  mkdirSync(RETINA_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 432, height: 768 },
    deviceScaleFactor: 2.5,
    colorScheme: 'dark',
  });
  const page = await context.newPage();
  await prepCleanPage(page);

  try {
    await captureFullPage(page, `${BASE_URL}/`, 'page_home.png');
    await captureFullPage(page, `${BASE_URL}/programas`, 'page_programas.png');

    await captureFullPage(
      page,
      `${BASE_URL}/programas/guia/renda-extra-pelo-celular`,
      'page_celular.png',
      async (p) => {
        await p.goto(`${BASE_URL}/programas`, { waitUntil: 'networkidle', timeout: 45000 });
        const chip = p.locator('button, a').filter({ hasText: /Pelo celular|Celular/i }).first();
        if ((await chip.count()) > 0) await chip.click({ timeout: 3000 }).catch(() => {});
      },
    );

    await captureFullPage(page, `${BASE_URL}/programas/pawns-app`, 'page_detail.png');
    await captureFullPage(page, `${BASE_URL}/ofertas/bussola-negocios`, 'page_bussola.png');
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
