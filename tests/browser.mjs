import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const base = process.env.QA_URL || 'http://127.0.0.1:4321';
const out = 'test-results';
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = { matrix: [], checks: [], errors: [] };
const errors = [];
const context = await browser.newContext({ reducedMotion: 'reduce' });
context.on('page', (page) => {
  page.on('pageerror', (error) => errors.push(error.message));
  page.route('https://api.emailjs.com/**', (route) => route.abort());
});
try {
  for (const lang of ['es', 'en']) {
    for (const theme of ['light', 'dark']) {
      for (const width of [360, 390, 768, 1024, 1280, 1536]) {
        const page = await context.newPage();
        await page.setViewportSize({ width, height: 900 });
        await page.addInitScript(
          (value) => localStorage.setItem('mrrobotcode.theme', value),
          theme,
        );
        await page.goto(base + (lang === 'en' ? '/en/' : '/'), {
          waitUntil: 'networkidle',
        });
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        assert.equal(
          await page.locator('html').getAttribute('data-theme'),
          theme,
        );
        assert.equal(await page.locator('main h1').count(), 1);
        assert.equal(await page.locator('main section[id]').count(), 7);
        assert.equal(await page.locator('#inicio #sobre-mi').count(), 0);
        assert.equal(await page.locator('[data-gallery]').count(), 5);
        assert.equal(await page.locator('[data-category]').count(), 21);
        assert.equal(await page.locator('#tech-field').count(), 0);
        assert.equal(
          await page.locator('#menu-open').isVisible(),
          width < 1280,
        );
        assert.equal(
          await page.locator('#site-header [data-language]').isVisible(),
          width >= 1280,
        );
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          true,
          `overflow ${lang} ${theme} ${width}`,
        );
        const invalidImages = await page
          .locator('main img')
          .evaluateAll((images) =>
            images.filter((i) => !i.width || !i.height).map((i) => i.src),
          );
        assert.deepEqual(invalidImages, []);
        const visibleCopy = await page.locator('body').innerText();
        assert.equal(
          /[—–]/u.test(visibleCopy),
          false,
          'No long dashes in visible copy',
        );
        const ax = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze();
        const violations = ax.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          targets: v.nodes.map((n) => n.target),
        }));
        results.matrix.push({ lang, theme, width, violations });
        await page.evaluate(async () => {
          for (const img of document.querySelectorAll('main img')) {
            img.scrollIntoView();
            await img.decode();
          }
          window.scrollTo({ top: 0, behavior: 'instant' });
        });
        await page.screenshot({
          path: `${out}/${lang}-${theme}-${width}.png`,
          fullPage: [390, 1536].includes(width),
        });
        await page.close();
      }
    }
  }
  const page = await context.newPage();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await page.locator('#menu-open').click();
  assert.equal(
    await page.locator('#mobile-menu').evaluate((el) => el.open),
    true,
  );
  assert.equal(
    await page.locator('#menu-open').getAttribute('aria-expanded'),
    'true',
  );
  await page.keyboard.press('Shift+Tab');
  assert.equal(
    await page.evaluate(() =>
      document.querySelector('#mobile-menu').contains(document.activeElement),
    ),
    true,
  );
  await page.keyboard.press('Escape');
  assert.equal(
    await page
      .locator('#menu-open')
      .evaluate((el) => el === document.activeElement),
    true,
  );
  await page.locator('#menu-open').click();
  await page.setViewportSize({ width: 1280, height: 900 });
  assert.equal(
    await page.locator('#mobile-menu').evaluate((el) => el.open),
    false,
  );
  assert.equal(
    await page.evaluate(() => document.documentElement.style.overflow),
    '',
  );
  await page.locator('#site-header [data-theme-toggle]').click();
  await page.locator('#desktop-theme [data-theme-option="system"]').click();
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.waitForFunction(
    () => document.documentElement.dataset.theme === 'dark',
  );
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.waitForFunction(
    () => document.documentElement.dataset.theme === 'light',
  );
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
  await page.locator('[data-filter="backend"]').click();
  assert.equal(await page.locator('[data-category]:visible').count(), 9);
  await page.locator('[data-filter="others"]').click();
  assert.equal(await page.locator('[data-category]:visible').count(), 6);
  await page.locator('[data-filter="all"]').click();
  assert.equal(await page.locator('[data-category]:visible').count(), 21);
  const galleries = page.locator('[data-gallery]');
  for (const [i, count] of [11, 12, 9, 1, 1].entries()) {
    const trigger = galleries.nth(i);
    await trigger.click();
    assert.equal(
      await page.locator('#gallery-counter').innerText(),
      `1 / ${count}`,
    );
    await page.keyboard.press('ArrowLeft');
    assert.equal(
      await page.locator('#gallery-counter').innerText(),
      `${count} / ${count}`,
    );
    await page.keyboard.press('ArrowRight');
    assert.equal(
      await page.locator('#gallery-counter').innerText(),
      `1 / ${count}`,
    );
    assert.equal(await page.locator('#gallery-next').isVisible(), count > 1);
    await page.keyboard.press('Escape');
    assert.equal(
      await trigger.evaluate((el) => el === document.activeElement),
      true,
    );
  }
  await galleries.first().click();
  await page.locator('#gallery-image').dispatchEvent('touchstart', {
    changedTouches: [{ identifier: 1, clientX: 200, clientY: 200 }],
  });
  await page.locator('#gallery-image').dispatchEvent('touchend', {
    changedTouches: [{ identifier: 1, clientX: 100, clientY: 200 }],
  });
  assert.equal(await page.locator('#gallery-counter').innerText(), '2 / 11');
  await page.keyboard.press('Escape');
  await page.locator('#contact-submit').click();
  assert.equal(
    await page.locator('#from_name').getAttribute('aria-invalid'),
    'true',
  );
  await page.locator('#from_name').fill('QA Test');
  await page.locator('#from_email').fill('invalid');
  await page.locator('#subject').fill('Test');
  await page.locator('#message').fill('Local simulated test.');
  await page.locator('#contact-submit').click();
  assert.equal(
    await page.locator('#from_email').getAttribute('aria-invalid'),
    'true',
  );
  await page.locator('#from_email').fill('test@example.org');
  await page.route('https://api.emailjs.com/**', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    await route.fulfill({ status: 200, contentType: 'text/plain', body: 'OK' });
  });
  await page.locator('#contact-submit').click();
  await page
    .locator('#form-status')
    .filter({ hasText: 'exitosamente' })
    .waitFor();
  assert.equal(await page.locator('#from_name').inputValue(), '');
  results.checks.push(
    'menu focus trap, Escape and resize',
    'system theme follows media',
    '21 skills filter 9/6/21',
    'all 5 galleries wrap and restore focus',
    'synthetic touch swipe',
    'accessible validation',
    'EmailJS mocked success, no real message',
  );
  await page.evaluate(() => (location.hash = '#proyectos'));
  await page.locator('#site-header [data-language]').click();
  await page.waitForURL('**/en/#proyectos');
  assert.equal(
    await page.evaluate(() => localStorage.getItem('mrrobotcode.language')),
    'en',
  );
  results.checks.push('language route, hash and preference');
  const blocked = await browser.newContext({ reducedMotion: 'reduce' });
  await blocked.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError');
      },
    }),
  );
  const p = await blocked.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(base);
  assert.equal(await p.locator('main h1').count(), 1);
  await blocked.close();
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const nj = await noJs.newPage();
  await nj.goto(base);
  assert.equal(await nj.locator('.about-chapter p').count(), 3);
  assert.ok(
    (await nj.locator('a[download]').getAttribute('href')).endsWith('_ES.pdf'),
  );
  await noJs.close();
  results.checks.push(
    'blocked storage',
    'reduced motion full biography',
    'JS-disabled content and CV',
  );
  const snapshot = await page.locator('main').ariaSnapshot();
  fs.writeFileSync(`${out}/accessibility-tree.yml`, snapshot);
  results.errors = errors;
  assert.deepEqual(errors, []);
  fs.writeFileSync(
    `${out}/browser-results.json`,
    JSON.stringify(results, null, 2),
  );
  const count = results.matrix.reduce(
    (sum, row) => sum + row.violations.length,
    0,
  );
  console.log(
    JSON.stringify(
      {
        variants: results.matrix.length,
        axeViolations: count,
        checks: results.checks,
        errors,
      },
      null,
      2,
    ),
  );
  assert.equal(
    count,
    0,
    'Axe violations; see test-results/browser-results.json',
  );
} finally {
  fs.writeFileSync(
    `${out}/browser-results.json`,
    JSON.stringify(results, null, 2),
  );
  await browser.close();
}
