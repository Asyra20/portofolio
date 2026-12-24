import { test, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const evidence = 'docs/verification/phase-5';
const stages = [['dormant', .32], ['awakening', .365], ['failure', .40], ['rupture', .445], ['crossing', .48], ['below', .555], ['beyond', .67]] as const;

for (const low of [false, true]) test(`fracture stages, reverse reconstruction and shader health (${low ? 'low portrait reduced' : 'standard desktop'})`, async ({ browser }) => {
  test.setTimeout(180_000);
  await mkdir(evidence, { recursive: true });
  const context = await browser.newContext({ viewport: low ? { width: 390, height: 844 } : { width: 1100, height: 800 }, reducedMotion: low ? 'reduce' : 'no-preference', recordVideo: low ? undefined : { dir: `${evidence}/video`, size: { width: 1100, height: 800 } } });
  const page = await context.newPage(); const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', e => { if (e.type() === 'error') errors.push(e.text()); });
  await page.goto(`/?diagnostics=1${low ? '&quality=low' : ''}`);
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAttribute('data-positioned', 'true');
  await expect(canvas).toHaveAttribute('data-quality', low ? 'low' : 'standard');
  const id = await canvas.getAttribute('data-renderer-id');
  async function go(p: number) {
    await page.evaluate(p => window.scrollTo({ top: (1 - p) * (document.documentElement.scrollHeight - document.documentElement.clientHeight), behavior: 'instant' }), p);
    await expect.poll(async () => Number(await canvas.getAttribute('data-progress'))).toBeCloseTo(p, 3);
    await expect.poll(async () => Math.abs(Number(await canvas.getAttribute('data-progress')) - Number(await canvas.getAttribute('data-target')))).toBeLessThan(.00001);
    return JSON.parse((await canvas.getAttribute('data-fracture'))!) as Record<string, number>;
  }
  const samples: Record<string, Record<string, number>> = {};
  const costs: Record<string, unknown> = {};
  for (const [name, p] of stages) {
    samples[name] = await go(p);
    costs[name] = JSON.parse((await canvas.getAttribute('data-render-cost'))!);
    await page.screenshot({ path: `${evidence}/${low ? 'low-' : ''}${name}.png`, style: '.diagnostics { visibility: hidden; }' });
  }
  for (const [name, p] of [...stages].reverse()) {
    const reverse = await go(p);
    for (const key of Object.keys(reverse)) expect(reverse[key]).toBeCloseTo(samples[name][key], 3);
  }
  // Fast jumps bypass intermediate frames but must reconstruct directly.
  await go(.555); await go(.32);
  await expect(canvas).toHaveAttribute('data-renderer-id', id!);
  await page.getByRole('button', { name: 'Skip intense transition' }).click();
  await expect.poll(async () => Number(await canvas.getAttribute('data-progress'))).toBeGreaterThan(.82);
  expect(errors).toEqual([]);
  await writeFile(`${evidence}/${low ? 'low-' : ''}fracture-samples.json`, JSON.stringify({ samples, costs, errors, metrics: await page.getByLabel('Renderer diagnostics').innerText(), renderer: 'SwiftShader software WebGL', mode: low ? 'low portrait reduced' : 'standard desktop' }, null, 2));
  await context.close();
  if (!low) await page.video()!.saveAs(`${evidence}/fracture-bidirectional.webm`);
});
