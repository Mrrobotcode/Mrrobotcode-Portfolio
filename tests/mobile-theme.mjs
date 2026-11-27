import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const base = process.env.QA_URL || 'http://127.0.0.1:4321';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const sizes = [
  { width: 320, height: 568 },
  { width: 390, height: 844 },
  { width: 667, height: 375 },
  { width: 844, height: 320 },
  { width: 1024, height: 768 },
  { width: 1279, height: 720 },
];
let checks = 0;
try {
  for (const lang of ['es', 'en']) {
    for (const theme of ['light', 'dark']) {
      for (const viewport of sizes) {
        const page = await browser.newPage({
          viewport,
          reducedMotion: 'reduce',
        });
        await page.addInitScript(
          (value) => localStorage.setItem('mrrobotcode.theme', value),
          theme,
        );
        await page.goto(base + (lang === 'en' ? '/en/' : '/'));
        await page.locator('#menu-open').click();
        const toggle = page.locator('#mobile-menu [data-theme-toggle]');
        const panel = page.locator('#mobile-theme');
        await toggle.click();
        const box = await panel.boundingBox();
        assert.ok(
          box &&
            box.x >= 0 &&
            box.y >= 0 &&
            box.x + box.width <= viewport.width &&
            box.y + box.height <= viewport.height,
          `Theme options must fit ${lang}/${theme}/${viewport.width}x${viewport.height}: ${JSON.stringify(box)}`,
        );
        assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
        await page.locator('#mobile-theme [data-theme-option="dark"]').click();
        assert.equal(
          await page.locator('html').getAttribute('data-theme'),
          'dark',
        );
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
        assert.equal(
          await toggle.evaluate((el) => el === document.activeElement),
          true,
        );
        await toggle.click();
        await page.keyboard.press('Escape');
        assert.equal(await panel.isVisible(), false);
        assert.equal(
          await page.locator('#mobile-menu').evaluate((el) => el.open),
          true,
        );
        assert.equal(
          await toggle.evaluate((el) => el === document.activeElement),
          true,
        );
        const language = page.locator('#mobile-menu [data-language]');
        assert.equal(await language.isVisible(), true);
        if (viewport.width === 390) {
          await toggle.click();
          fs.mkdirSync('test-results', { recursive: true });
          await page.screenshot({
            path: `test-results/mobile-theme-${lang}-${theme}.png`,
          });
        }
        await page.close();
        checks++;
      }
    }
  }
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
  });
  await page.goto(base);
  const toggle = page.locator('#site-header [data-theme-toggle]');
  await toggle.click();
  const panel = await page.locator('#desktop-theme').boundingBox();
  const trigger = await toggle.boundingBox();
  assert.ok(
    panel &&
      trigger &&
      Math.abs(panel.x + panel.width - trigger.x - trigger.width) <= 1,
  );
  await page.locator('#desktop-theme [data-theme-option="light"]').click();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#menu-open').click();
  await page.locator('#mobile-menu [data-language]').click();
  await page.waitForURL('**/en/');
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  console.log(
    JSON.stringify({
      base,
      mobileVariants: checks,
      desktopAlignment: true,
      languageRoute: true,
    }),
  );
} finally {
  await browser.close();
}
