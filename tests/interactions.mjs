import { chromium, expect } from '@playwright/test';
import assert from 'node:assert/strict';
const browser = await chromium.launch({ channel: 'chrome' });
const base = process.env.QA_URL || 'http://127.0.0.1:4322';
const errors = [];
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'no-preference',
  });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.mouse.move(500, 200);
  await expect(page.locator('html')).toHaveClass(/cursor-art/);
  await expect(page.locator('.cursor-halo')).toHaveClass(/is-visible/);
  await page.locator('#site-header [href="#sobre-mi"]').click();
  await expect
    .poll(() =>
      page
        .locator('#sobre-mi')
        .evaluate((el) => Math.abs(el.getBoundingClientRect().top - 96)),
    )
    .toBeLessThan(3);
  await expect(page.locator('#sobre-mi')).toBeFocused();
  const end = await page
    .locator('#habilidades')
    .evaluate((el) => el.getBoundingClientRect().top + scrollY - 96);
  await page.evaluate(() => {
    window.scrollSamples = [];
    addEventListener('scroll', () => window.scrollSamples.push(scrollY), {
      passive: true,
    });
  });
  await page.locator('#site-header [href="#habilidades"]').click();
  await expect
    .poll(() =>
      page
        .locator('#habilidades')
        .evaluate((el) => Math.abs(el.getBoundingClientRect().top - 96)),
    )
    .toBeLessThan(3);
  assert.ok(
    await page.evaluate(
      (target) =>
        window.scrollSamples.some((value) => value > 1 && value < target - 20),
      end,
    ),
    'navigation travels smoothly instead of jumping',
  );
  assert.equal(await page.evaluate(() => location.hash), '#habilidades');
  assert.equal(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
    'smooth',
  );
  await expect(page.locator('[data-skills-studio]')).toHaveAttribute(
    'data-renderer',
    'three',
  );
  const key = page.locator('.skill-key').first();
  await key.hover();
  await expect(key).toHaveAttribute('data-key-state', 'sunken');
  await page.mouse.down();
  await expect(key).toHaveAttribute('data-key-state', 'pressed');
  await page.mouse.up();
  await expect(key).toHaveAttribute('data-key-state', 'sunken');
  await page.mouse.move(200, 200);
  await expect(key).toHaveAttribute('data-key-state', 'rest');
  await page.waitForTimeout(600);
  const idleWrites = await page.locator('#skills-grid').evaluate(
    (element) =>
      new Promise((resolve) => {
        let count = 0;
        const observer = new MutationObserver(
          (records) => (count += records.length),
        );
        observer.observe(element, {
          subtree: true,
          attributes: true,
          attributeFilter: ['style'],
        });
        setTimeout(() => {
          observer.disconnect();
          resolve(count);
        }, 250);
      }),
  );
  assert.equal(idleWrites, 0, 'keyboard stops updating its DOM while idle');
  await page.locator('.project-preview').first().click();
  await expect(page.locator('#lightbox')).toBeVisible();
  await page.mouse.move(400, 200);
  await expect
    .poll(() =>
      page.locator('.cursor-halo').evaluate((el) => el.parentElement.id),
    )
    .toBe('lightbox');
  await page.keyboard.press('Escape');
  await expect
    .poll(() =>
      page.locator('.cursor-halo').evaluate((el) => el.parentElement.tagName),
    )
    .toBe('BODY');
  await page.locator('#site-header [href="#contacto"]').click();
  await expect
    .poll(() =>
      page
        .locator('#contacto')
        .evaluate((el) => Math.abs(el.getBoundingClientRect().top - 96)),
    )
    .toBeLessThan(3);
  await page.locator('#contacto input:visible').first().hover();
  await expect(page.locator('html')).not.toHaveClass(/cursor-art/);
  await page.locator('footer a').first().hover();
  await expect(page.locator('html')).toHaveClass(/cursor-art/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).not.toHaveClass(/cursor-art/);
  assert.deepEqual(errors, []);
  console.log(
    'PASS: smooth section navigation, sunken hover/press/release, idle keyboard, global cursor including dialog/footer, native form cursor and reduced motion; 0 JS errors',
  );
} finally {
  await browser.close();
}
