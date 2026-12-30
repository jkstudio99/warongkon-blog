import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const ROOT_DIR = process.cwd();
const OUT_DIR = path.join(ROOT_DIR, '.audit', 'v2-capture');
fs.mkdirSync(OUT_DIR, { recursive: true });

const PORT = 4322;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const VIEWPORTS = [1440, 1280, 768, 390, 375];

const ROUTES = [
  { name: 'home', path: '/' },
  { name: 'works', path: '/works/' },
  { name: 'case-baan-sairung', path: '/works/baan-sairung/' },
  { name: 'loan-status', path: '/loan-status-ux/' },
  { name: 'case-gofit', path: '/works/gofit-app/' },
  { name: 'about', path: '/about/' },
  { name: 'posts', path: '/posts/' },
  { name: 'article', path: '/2026-09-07-global-ai-openai-alien-mind-safety/' },
];

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

async function run() {
  const preview = spawn('pnpm', ['exec', 'astro', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], {
    cwd: ROOT_DIR,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let browser;
  const failures = [];

  try {
    await waitForServer(BASE_URL);
    browser = await chromium.launch({ channel: 'chrome', headless: true });

    for (const width of VIEWPORTS) {
      const height = width >= 1024 ? 900 : 844;
      const context = await browser.newContext({ viewport: { width, height } });
      const page = await context.newPage();

      const pageErrors = [];
      const consoleErrors = [];
      const failedRequests = [];

      page.on('pageerror', (err) => pageErrors.push(err.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('response', (res) => {
        const url = res.url();
        if (url.startsWith(BASE_URL) && res.status() >= 400) {
          failedRequests.push(`${res.status()} ${url}`);
        }
      });

      for (const route of ROUTES) {
        const url = `${BASE_URL}${route.path}`;
        await page.goto(url, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts?.ready);

        if (route.name === 'home') {
          await page.waitForTimeout(250);
          await page.screenshot({ path: path.join(OUT_DIR, `home-hero-${width}.png`), fullPage: false });
        }

        await page.evaluate(async () => {
          const total = document.body.scrollHeight;
          for (let y = 0; y <= total; y += 600) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 80));
          }
          window.scrollTo(0, 0);
          const imgs = [...document.querySelectorAll('img')];
          await Promise.all(
            imgs.map((img) => {
              img.loading = 'eager';
              if (img.complete && img.naturalWidth > 0) return img.decode?.().catch(() => {});
              return new Promise((resolve) => {
                const done = () => resolve();
                img.addEventListener('load', done, { once: true });
                img.addEventListener('error', done, { once: true });
                setTimeout(done, 4000);
              });
            })
          );
        });
        await page.waitForTimeout(400);

        const metrics = await page.evaluate(() => {
          const docW = document.documentElement.scrollWidth;
          const winW = window.innerWidth;
          const brokenImgs = [...document.querySelectorAll('img')]
            .filter((img) => !img.complete || img.naturalWidth === 0)
            .map((img) => `${img.getAttribute('src')} (complete=${img.complete}, w=${img.naturalWidth})`);
          return { docW, winW, overflow: docW > winW + 1, brokenImgs };
        });

        if (metrics.overflow) {
          failures.push(`[${width}px] Horizontal overflow on ${route.path}: scrollWidth=${metrics.docW} > innerWidth=${metrics.winW}`);
        }
        if (metrics.brokenImgs.length > 0) {
          failures.push(`[${width}px] Broken images on ${route.path}: ${JSON.stringify(metrics.brokenImgs)}`);
        }

        if (route.name === 'case-baan-sairung') {
          for (const label of ['Ask', 'Retake', 'Waiting', 'Ready', 'Sent', 'Returned']) {
            await page.getByText(label, { exact: true }).and(page.locator('.journey label')).click();
            const visible = page.locator('.journey figure:visible');
            if (await visible.count() !== 1 || await visible.locator('strong').innerText() !== label) {
              failures.push(`[${width}px] Incorrect member screen for ${label}`);
            }
          }
        }

        const shotPath = path.join(OUT_DIR, `${route.name}-${width}.png`);
        await page.screenshot({ path: shotPath, fullPage: true });
      }

      if (pageErrors.length > 0) failures.push(`[${width}px] Page errors: ${pageErrors.join('; ')}`);
      if (consoleErrors.length > 0) failures.push(`[${width}px] Console errors: ${consoleErrors.join('; ')}`);
      if (failedRequests.length > 0) failures.push(`[${width}px] Failed HTTP requests: ${failedRequests.join('; ')}`);

      await context.close();
    }

    // Interactive Checks (1440px)
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });

      // Selected Works cards and the compact list below them.
      const selected = page.locator('[aria-label="Selected Works"]');
      if (await selected.locator('article').count() < 5) {
        failures.push('Selected Works should retain the original four cards alongside Baan Sairung');
      }
      for (const slug of ['baan-sairung', 'dropstock']) {
        if (!await selected.locator(`a[href="/works/${slug}/"]`).count()) {
          failures.push(`Selected Works is missing the link to ${slug}`);
        }
      }
      const loanCard = selected.locator('#selected-work-baan-sairung');
      if (!(await loanCard.innerText()).includes('Try the prototype')) {
        failures.push('Baan Sairung must label the prototype link');
      }

      // Bento Design Process stepper (client:visible — wait for hydration after scrolling into view)
      const defineBtn = page.getByRole('button', { name: /Define/i });
      await defineBtn.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await defineBtn.click();
      await page.waitForFunction(
        () => document.querySelector('[aria-label="Design craft, experience, and workflow"]')?.textContent?.includes('Synthesizing personas'),
        null,
        { timeout: 5000 }
      ).catch(() => {});
      const bentoText = await page.locator('[aria-label="Design craft, experience, and workflow"]').innerText();
      if (!bentoText.includes('Synthesizing personas')) {
        failures.push('Interactive check failed: Bento Design Process stepper did not update to Define summary');
      }

      // FAQ accordion (client:visible — wait for hydration)
      const faqBtnPre = page.locator('#faq-trigger-0');
      await faqBtnPre.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      // FAQ accordion
      const faqBtn = page.locator('#faq-trigger-0');
      await faqBtn.scrollIntoViewIfNeeded();
      await faqBtn.click();
      const expanded = await faqBtn.getAttribute('aria-expanded');
      if (expanded !== 'true') {
        failures.push('Interactive check failed: FAQ accordion did not expand on click');
      }

      // Contact form validation & honest mailto fallback (no fake success)
      const submitBtn = page.locator('#contact-form button[type="submit"]');
      await submitBtn.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await submitBtn.click();
      const feedbackLocator = page.locator('#contact-feedback');
      const validationStatus = await feedbackLocator.innerText();
      if (!validationStatus.includes('Please fill in')) {
        failures.push(`Interactive check failed: Contact form validation status did not appear (got: ${validationStatus})`);
      }

      await page.fill('#contact-name', 'Test Reviewer');
      await page.fill('#contact-email', 'reviewer@example.com');
      await page.fill('#contact-subject', 'Portfolio Review');
      await page.fill('#contact-message', 'Checking fallback behavior.');
      await submitBtn.click();
      const fallbackStatus = await feedbackLocator.innerText();
      if (!fallbackStatus.includes('Nothing has been sent yet')) {
        failures.push(`Interactive check failed: Contact form fallback status unexpected (got: ${fallbackStatus})`);
      }

      await page.locator('header nav a', { hasText: 'Blog' }).click();
      await page.waitForURL('**/posts/**');

      await ctx.close();
    }

    // Mobile Menu Drawer Check (390px)
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const page = await ctx.newPage();
      await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
      const menuBtn = page.getByRole('button', { name: 'Open navigation menu' });
      await menuBtn.click();
      const drawer = page.locator('#mobile-nav-drawer');
      const drawerVisible = await drawer.isVisible();
      if (!drawerVisible) {
        failures.push('Interactive check failed: Mobile nav drawer did not open at 390px');
      }
      await page.getByRole('button', { name: 'Close navigation menu' }).click();
      const drawerStillVisible = await drawer.isVisible();
      if (drawerStillVisible) {
        failures.push('Interactive check failed: Mobile nav drawer did not close at 390px');
      }
      await ctx.close();
    }

    if (failures.length > 0) {
      console.error('VISUAL & FUNCTIONAL PARITY FAILURES:');
      for (const f of failures) console.error(' -', f);
      process.exitCode = 1;
    } else {
      console.log(`All ${VIEWPORTS.length} viewports and interactive checks passed. Screenshots in .audit/v2-capture/`);
    }
  } finally {
    if (browser) await browser.close();
    preview.kill('SIGKILL');
  }
  process.exit(process.exitCode ?? 0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
