import { chromium } from 'playwright';
import { existsSync, mkdirSync, renameSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const WORK_DIR = resolve('C:/Users/Nicolas Santos/NKLOFICIAL--main/portal-nkl/nkl-video/work');
const BASE_URL = 'https://nkloficial.com.br';

async function smoothScroll(page, totalPx, durationMs) {
  await page.evaluate(
    async ({ px, ms }) => {
      const startY = window.scrollY;
      const startTime = performance.now();
      await new Promise((resolveScroll) => {
        function step(now) {
          const t = Math.min(1, (now - startTime) / ms);
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          window.scrollTo(0, startY + px * eased);
          if (t < 1) {
            requestAnimationFrame(step);
          } else {
            resolveScroll();
          }
        }
        requestAnimationFrame(step);
      });
    },
    { px: totalPx, ms: durationMs },
  );
}

async function prepDarkCleanPage(page) {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('theme', 'dark');
      localStorage.setItem('nkl_privacy_consent', 'rejected');
      localStorage.setItem('nkl_tutorial_seen', '1');
      localStorage.setItem('nkl_tutorial_seen:music:/', '1');
      localStorage.setItem('nkl_tutorial_seen:income:/programas', '1');
      localStorage.setItem('nkl_tutorial_seen:income:/ofertas/bussola-negocios', '1');
      localStorage.setItem('nkl_theme_tip_dismissed', '1');
      localStorage.setItem('nkl_help_dismissed', '1');
    } catch {}
    const hideConsentAndOnboarding = () => {
      const styleId = '__nkl_rec_clean';
      if (!document.getElementById(styleId) && document.head) {
        const st = document.createElement('style');
        st.id = styleId;
        st.textContent = '[role="dialog"], [data-sonner-toaster] { display: none !important; }';
        document.head.appendChild(st);
      }
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', hideConsentAndOnboarding);
    } else {
      hideConsentAndOnboarding();
    }
  });
}

async function dismissOverlays(page) {
  for (const label of ['Recusar não essenciais', 'Aceitar não essenciais', 'Agora não', 'Entendi', 'Fechar']) {
    const btn = page.getByRole('button', { name: label }).first();
    if ((await btn.count()) > 0 && (await btn.isVisible().catch(() => false))) {
      await btn.click({ timeout: 1500 }).catch(() => {});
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
    ];
    for (const el of document.querySelectorAll('div, section, aside')) {
      const style = window.getComputedStyle(el);
      if (style.position === 'fixed' || style.position === 'sticky') {
        const txt = (el.textContent || '').toLowerCase();
        if (hideTerms.some((term) => txt.includes(term)) && el.getBoundingClientRect().height < 420) {
          el.remove();
        }
      }
    }
  });
  await page.waitForTimeout(250);
}

async function recordScene(browser, name, runner) {
  const tempVideoDir = resolve(WORK_DIR, `_rec_${name}`);
  rmSync(tempVideoDir, { recursive: true, force: true });
  mkdirSync(tempVideoDir, { recursive: true });

  const context = await browser.newContext({
    viewport: { width: 540, height: 960 },
    deviceScaleFactor: 1,
    colorScheme: 'dark',
    recordVideo: {
      dir: tempVideoDir,
      size: { width: 540, height: 960 },
    },
  });
  const page = await context.newPage();
  await prepDarkCleanPage(page);

  try {
    await runner(page);
    await dismissOverlays(page);
    await page.screenshot({ path: resolve(WORK_DIR, `shot_${name}.jpg`), type: 'jpeg', quality: 88 });
  } finally {
    const video = page.video();
    await context.close();
    if (video) {
      const recordedPath = await video.path();
      const targetPath = resolve(WORK_DIR, `${name}.webm`);
      if (existsSync(targetPath)) rmSync(targetPath, { force: true });
      renameSync(recordedPath, targetPath);
    }
    rmSync(tempVideoDir, { recursive: true, force: true });
  }
  console.log(`Recorded scene: ${name}.webm`);
}

async function main() {
  mkdirSync(WORK_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });

  try {
    await recordScene(browser, 'site_home', async (page) => {
      await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 45000 });
      await dismissOverlays(page);
      await page.waitForTimeout(1200);
      await smoothScroll(page, 1200, 6200);
      await page.waitForTimeout(900);
      await smoothScroll(page, 950, 4500);
      await page.waitForTimeout(800);
    });

    let firstProgramHref = `${BASE_URL}/programas/pawns-app`;
    await recordScene(browser, 'site_programas', async (page) => {
      await page.goto(`${BASE_URL}/programas`, { waitUntil: 'networkidle', timeout: 45000 });
      await dismissOverlays(page);
      await page.waitForTimeout(1400);

      const href = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll('a[href^="/programas/"]'));
        const detail = links.find((a) => {
          const h = a.getAttribute('href') || '';
          const t = (a.textContent || '').toLowerCase();
          return !h.includes('/anuncie') && !h.includes('/categoria') && (t.includes('ler mais') || t.includes('ver'));
        });
        return detail ? detail.href : null;
      });
      if (href) firstProgramHref = href;

      const filterBtn = page
        .locator('button, a')
        .filter({ hasText: /Celular|Home office|Sem investimento|Com IA/i })
        .first();
      if ((await filterBtn.count()) > 0) {
        await filterBtn.click({ timeout: 5000 }).catch(() => {});
        await page.waitForTimeout(1300);
      }

      await smoothScroll(page, 1300, 7500);
      await page.waitForTimeout(1000);
      await smoothScroll(page, 1100, 6200);
      await page.waitForTimeout(900);
    });

    await recordScene(browser, 'site_detail', async (page) => {
      await page.goto(firstProgramHref, { waitUntil: 'networkidle', timeout: 45000 });
      await dismissOverlays(page);
      await page.waitForTimeout(1400);
      await smoothScroll(page, 1050, 6200);
      await page.waitForTimeout(1100);
      await smoothScroll(page, 850, 4800);
      await page.waitForTimeout(900);
    });

    await recordScene(browser, 'site_extra', async (page) => {
      await page.goto(`${BASE_URL}/ofertas/bussola-negocios`, { waitUntil: 'networkidle', timeout: 45000 });
      await dismissOverlays(page);
      await page.waitForTimeout(1200);
      await smoothScroll(page, 900, 5200);
      await page.waitForTimeout(800);
      await page.goto(`${BASE_URL}/programas`, { waitUntil: 'networkidle', timeout: 45000 });
      await dismissOverlays(page);
      await page.waitForTimeout(1200);
      await smoothScroll(page, 500, 3200);
    });
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
