import { chromium, expect } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const base = process.env.QA_URL || 'http://127.0.0.1:4321';
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
fs.mkdirSync('test-results', { recursive: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'no-preference',
  });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(base, { waitUntil: 'networkidle' });
  const flow = page.locator('[data-tech-flow]');
  await expect(flow).toHaveAttribute('data-renderer', 'three', {
    timeout: 20000,
  });
  assert.equal(Number(await flow.getAttribute('data-logo-count')), 1);
  const firstOrder = await flow.getAttribute('data-sequence');
  const shuffledVisit = await browser.newPage();
  await shuffledVisit.goto(base, { waitUntil: 'networkidle' });
  await expect(shuffledVisit.locator('[data-tech-flow]')).toHaveAttribute(
    'data-renderer',
    'three',
  );
  assert.notEqual(
    await shuffledVisit
      .locator('[data-tech-flow]')
      .getAttribute('data-sequence'),
    firstOrder,
  );
  await shuffledVisit.close();
  assert.equal(await page.locator('[data-companion]').count(), 0);
  const original = await flow.boundingBox();
  const before = await flow.locator('canvas').screenshot();
  await page.mouse.move(200, 400);
  await page.waitForTimeout(200);
  assert.deepEqual(await flow.boundingBox(), original);
  await expect
    .poll(
      async () => !(await flow.locator('canvas').screenshot()).equals(before),
    )
    .toBe(true);
  assert.equal(await flow.locator('button').count(), 0);
  const flowBox = await flow.boundingBox();
  await page.mouse.move(
    flowBox.x + flowBox.width * 0.75,
    flowBox.y + flowBox.height / 2,
  );
  await page.mouse.move(
    flowBox.x + flowBox.width * 0.25,
    flowBox.y + flowBox.height / 2,
    { steps: 8 },
  );
  await expect(flow).toHaveAttribute('data-direction', 'left');
  await page.mouse.move(
    flowBox.x + flowBox.width * 0.8,
    flowBox.y + flowBox.height / 2,
    { steps: 8 },
  );
  await expect(flow).toHaveAttribute('data-direction', 'right');
  await page.screenshot({ path: 'test-results/flow-hero.png' });
  await page.locator('#proyectos').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('.project-spread').count(), 4);
  assert.equal(await page.locator('.project-card').count(), 0);
  const preview = page.locator('.project-preview').first();
  await preview.hover({ position: { x: 40, y: 40 } });
  await expect
    .poll(() =>
      preview
        .locator('.project-composition')
        .evaluate((el) => getComputedStyle(el).transform),
    )
    .toContain('matrix3d');
  await preview.click();
  await expect(page.locator('#lightbox')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.evaluate(() => {
    const host = document.querySelector('[data-skills-studio]');
    window.scrollTo({
      top: host.getBoundingClientRect().top + scrollY - 1050,
      behavior: 'instant',
    });
  });
  const skillsHost = page.locator('[data-skills-studio]');
  await expect(skillsHost).toHaveAttribute('data-renderer', 'three');
  await page.locator('#habilidades').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  assert.equal(await page.locator('.skill-symbol[data-extruded]').count(), 21);
  for (const key of await page.locator('.skill-key').all()) {
    const label = await key.getAttribute('aria-label');
    const box = await key.boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(page.locator('[data-skill-name]')).toHaveText(label);
  }
  const firstKey = page.locator('.skill-key').first();
  await firstKey.focus();
  await page.keyboard.press('Enter');
  await expect(firstKey).toHaveAttribute('aria-pressed', 'true');
  const skillCanvas = page.locator('.skills-canvas');
  const skillBefore = await skillCanvas.screenshot();
  await page.locator('[data-filter="backend"]').click();
  assert.equal(await page.locator('[data-category]:visible').count(), 9);
  await expect
    .poll(async () => !(await skillCanvas.screenshot()).equals(skillBefore))
    .toBe(true);
  await page.locator('[data-filter="all"]').click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: 'test-results/skills-final.png' });
  await page.locator('#contacto').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'test-results/contact-new.png' });
  const footer = await page.locator('footer').boundingBox();
  assert.ok(footer.height < 320, `desktop footer ${footer.height}`);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('#inicio').scrollIntoViewIfNeeded();
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
  const still = await flow.locator('canvas').screenshot();
  await page.mouse.move(1100, 300);
  await page.waitForTimeout(150);
  assert.ok((await flow.locator('canvas').screenshot()).equals(still));
  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  });
  mobile.on('pageerror', (e) => errors.push(e.message));
  await mobile.goto(base, { waitUntil: 'networkidle' });
  await expect(mobile.locator('[data-tech-flow]')).toHaveAttribute(
    'data-renderer',
    'three',
  );
  assert.equal(await mobile.locator('.flow-control').count(), 0);
  await mobile.locator('.skills-keyboard').scrollIntoViewIfNeeded();
  await expect(mobile.locator('[data-skills-studio]')).toHaveAttribute(
    'data-renderer',
    'three',
  );
  for (const key of await mobile.locator('.skill-key').all()) {
    const label = await key.getAttribute('aria-label');
    const box = await key.boundingBox();
    await mobile.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    await expect(mobile.locator('[data-skill-name]')).toHaveText(label);
  }
  assert.ok((await mobile.locator('footer').boundingBox()).height < 460);
  const fallback = await browser.newPage();
  await fallback.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await fallback.goto(base, { waitUntil: 'networkidle' });
  await expect(fallback.locator('[data-tech-flow]')).toHaveAttribute(
    'data-renderer',
    'fallback',
  );
  assert.deepEqual(errors, []);
  console.log(
    'PASS: autonomous 3D flow confined to hero, no explore button, 21 3D keycaps, pointer and keyboard selection, animated filters, reduced motion, SVG fallback, open project compositions and gallery, compact footer; 0 JS errors',
  );
} finally {
  await browser.close();
}
