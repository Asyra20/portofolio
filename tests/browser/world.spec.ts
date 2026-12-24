import { test, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const evidence = 'docs/verification/phase-7';
const views = [
  ['garden', .04], ['sanctuary', .28], ['seal-before', .42],
  ['seal-structure', .48], ['crossing-corridor', .53], ['ritual', .70], ['throne', 1],
] as const;

test('five-chapter release candidate: seven views, portrait framing and stable repeated traversal', async ({ browser }) => {
  // Seven captures per viewport plus 66 settled waypoints and video encoding
  // are intentionally slower on the explicit software WebGL test renderer.
  test.setTimeout(480_000);
  await mkdir(evidence, { recursive: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, recordVideo: { dir: `${evidence}/video`, size: { width: 480, height: 340 } } });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/?diagnostics=1');
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAttribute('data-positioned', 'true');
  await expect(canvas).toHaveAttribute('data-landmarks', 'garden,sanctuary,seal,ritual,throne');
  const identity = await canvas.getAttribute('data-renderer-id');
  async function go(p: number) {
    await page.evaluate(p => window.scrollTo(0, (1 - p) * (document.documentElement.scrollHeight - document.documentElement.clientHeight)), p);
    await expect.poll(async () => Number(await canvas.getAttribute('data-progress'))).toBeCloseTo(p, 3);
    await expect(canvas).toHaveAttribute('data-renderer-id', identity!);
  }
  for (const [name, p] of views) {
    await go(p);
    await page.screenshot({ path: `${evidence}/${name}.png`, style: '.diagnostics { visibility: hidden; }' });
  }
  await expect(page.locator('.final-line')).toHaveText('Heaven was never a place. It was a promise someone broke.');
  const counts: string[] = [];
  for (let loop = 0; loop < 3; loop++) {
    for (const p of [.9, .82, .7, .6, .53, .48, .4, .3, .2, .1, 0, .1, .2, .3, .4, .48, .53, .6, .7, .82, .9, 1]) await go(p);
    await page.waitForTimeout(1100);
    const metrics = await page.getByLabel('Renderer diagnostics').innerText();
    counts.push(metrics.match(/Geometries: \d+ · textures: \d+/)![0]);
  }
  expect(new Set(counts).size).toBe(1);
  await writeFile(`${evidence}/world-resources.json`, JSON.stringify({ browser: browser.version(), renderer: 'SwiftShader software WebGL', viewport: page.viewportSize(), seed: 7319, repeatedRoundTrips: 3, counts, metrics: await page.getByLabel('Renderer diagnostics').innerText(), errors }, null, 2));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  // Let the browser deliver resize and the controller preserve its position
  // before starting an independent programmatic journey in the new viewport.
  await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  await expect.poll(async () => Number(await canvas.getAttribute('data-progress'))).toBeCloseTo(1, 3);
  for (const [name, p] of views) {
    await go(p);
    await page.screenshot({ path: `${evidence}/portrait-${name}.png`, style: '.diagnostics { visibility: hidden; }' });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await go(0);
  await expect(page.locator('.final-line')).toHaveCount(0);
  expect(errors).toEqual([]);
  await context.close();
  await page.video()!.saveAs(`${evidence}/world-bidirectional.webm`);
});
