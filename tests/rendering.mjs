import { chromium, expect } from '@playwright/test';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ channel: 'chrome' });
const base = process.env.QA_URL || 'http://127.0.0.1:4322';
const problems = [];
try {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
  ]) {
    const page = await browser.newPage({
      viewport,
      deviceScaleFactor: 3,
      reducedMotion: 'reduce',
    });
    await page.route(
      /\/(tech-flow|skills-scene)\.[^/]+\.js$/,
      async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 800));
        await route.continue();
      },
    );
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    const pending = await page.evaluate(() => {
      const hero = document.querySelector('[data-tech-flow]');
      const skills = document.querySelector('[data-skills-studio]');
      return {
        hero:
          hero.dataset.renderer !== 'three' &&
          getComputedStyle(hero.querySelector('.tech-flow-fallback'))
            .visibility !== 'hidden',
        skills:
          skills.dataset.renderer !== 'three' &&
          getComputedStyle(skills.querySelector('#skills-grid')).visibility !==
            'hidden',
      };
    });
    if (pending.hero || pending.skills)
      problems.push(`${viewport.width}: placeholders visible before WebGL`);
    const imageWidth = await page
      .locator('#inicio img')
      .evaluate(async (image) => {
        await image.decode();
        const bitmap = await createImageBitmap(
          await (await fetch(image.currentSrc)).blob(),
        );
        return bitmap.width;
      });
    if (imageWidth < 264)
      problems.push(`${viewport.width}: portrait only ${imageWidth}px on DPR3`);
    const studio = page.locator('[data-skills-studio]');
    try {
      await expect(studio).toHaveAttribute('data-renderer', 'three', {
        timeout: 5000,
      });
    } catch {
      problems.push(
        `${viewport.width}: skills do not initialize before scrolling`,
      );
      await studio.scrollIntoViewIfNeeded();
      await expect(studio).toHaveAttribute('data-renderer', 'three');
    }
    const density = await studio
      .locator('canvas')
      .evaluate(
        (canvas) => canvas.width / canvas.getBoundingClientRect().width,
      );
    if (density < 2.5)
      problems.push(
        `${viewport.width}: canvas density only ${density.toFixed(2)}x on DPR3`,
      );
    await page.close();
  }
  assert.deepEqual(problems, []);
  console.log(
    'PASS: retina portrait and canvas, no gray startup placeholders, skills initialized before scrolling.',
  );
} finally {
  await browser.close();
}
