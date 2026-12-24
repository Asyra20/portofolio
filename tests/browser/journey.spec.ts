import { test, expect, type Page } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const evidence = 'docs/verification/phase-5';
const progress = (page: Page) => page.locator('canvas').getAttribute('data-progress').then(p => Number(p));
async function ready(page: Page) {
  await page.goto('/?diagnostics=1');
  await expect(page.locator('#experience')).toHaveAttribute('data-initialized', 'true');
  await expect(page.locator('canvas')).toHaveAttribute('data-positioned', 'true');
}
async function nativePosition(page: Page, p: number) {
  await page.evaluate(p => window.scrollTo({ top: (1 - p) * (document.documentElement.scrollHeight - document.documentElement.clientHeight), behavior: 'instant' }), p);
  await expect.poll(() => progress(page)).toBeCloseTo(p, 3);
}

test('bottom entry, native wheel/keyboard/scrollbar mapping, reversal and first reveal', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await ready(page);
  expect(await progress(page)).toBe(0);
  expect(await page.evaluate(() => Math.abs(scrollY - (document.documentElement.scrollHeight - innerHeight)))).toBeLessThanOrEqual(1);
  const identity = await page.locator('canvas').getAttribute('data-renderer-id');
  await page.mouse.move(700, 400);
  await page.mouse.wheel(0, -1300);
  await expect.poll(() => progress(page)).toBeGreaterThan(.1);
  const up = await progress(page);
  await page.mouse.wheel(0, 800);
  await expect.poll(() => progress(page)).toBeLessThan(up - .04);
  await page.keyboard.press('Home');
  await expect.poll(() => progress(page)).toBeCloseTo(1, 2);
  await page.keyboard.press('End');
  await expect.poll(() => progress(page)).toBeCloseTo(0, 2);
  // Exercise the actual desktop scrollbar thumb with native pointer input.
  const dimensions = await page.evaluate(() => ({ width: innerWidth, client: document.documentElement.clientWidth, height: innerHeight }));
  expect(dimensions.width - dimensions.client).toBeGreaterThan(0);
  const scrollbarX = (dimensions.width + dimensions.client) / 2;
  await page.mouse.move(scrollbarX, dimensions.height - 45);
  await page.mouse.down();
  await page.mouse.move(scrollbarX, dimensions.height * .5, { steps: 12 });
  await page.mouse.up();
  await expect.poll(() => progress(page)).toBeGreaterThan(.3);
  // Chromium's compositor may deliver the final thumb position after mouseup.
  // Let native scrolling settle before issuing an unrelated direct navigation.
  await page.evaluate(() => new Promise<void>(resolve => {
    let timer = setTimeout(done, 500);
    function scrolling() { clearTimeout(timer); timer = setTimeout(done, 500); }
    function done() { document.removeEventListener('scroll', scrolling); resolve(); }
    document.addEventListener('scroll', scrolling);
  }));
  await nativePosition(page, .47);
  await expect(page.locator('canvas')).toHaveAttribute('data-renderer-id', identity!);
  await expect(page.locator('.journey-hint')).toHaveAttribute('data-visible', 'false');
  await page.reload();
  await expect(page.locator('canvas')).toHaveAttribute('data-positioned', 'true');
  await expect.poll(() => progress(page)).toBe(0);
  expect(errors).toEqual([]);
});

test('chapter keyboard controls, resize, history, skip and reduced-motion return', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  const canvas = page.locator('canvas');
  const identity = await canvas.getAttribute('data-renderer-id');
  const sanctuary = page.getByRole('button', { name: 'Go to The Forgotten Sanctuary' });
  await sanctuary.focus(); await page.keyboard.press('Enter');
  await expect(sanctuary).toBeFocused();
  await expect(sanctuary).toHaveAttribute('aria-current', 'step');
  await expect.poll(() => progress(page)).toBeCloseTo(.202, 2);
  await page.getByRole('button', { name: 'Go to The Unbound Ritual' }).click();
  await expect.poll(() => progress(page)).toBeCloseTo(.602, 2);
  await page.goBack();
  await expect.poll(() => progress(page)).toBeCloseTo(.202, 2);
  await page.goForward();
  await expect.poll(() => progress(page)).toBeCloseTo(.602, 2);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => progress(page)).toBeCloseTo(.602, 2);
  await expect(canvas).toHaveAttribute('data-renderer-id', identity!);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('link', { name: 'Read the narrative ↗' }).click();
  await expect(page).toHaveURL(/\/story#narrative$/);
  await page.goBack();
  await expect(page.locator('canvas')).toHaveAttribute('data-positioned', 'true');
  await expect.poll(() => progress(page)).toBeCloseTo(.602, 2);
  await page.getByRole('button', { name: 'Go to The Seventh Seal' }).click();
  await page.getByRole('button', { name: 'Skip intense transition' }).click();
  await expect.poll(() => progress(page)).toBeCloseTo(.822, 2);
  await page.getByRole('button', { name: 'DESCEND AGAIN' }).click();
  await expect.poll(() => progress(page)).toBe(0);
});

test('programmatic travel can be interrupted without a later snap', async ({ page }) => {
  await ready(page);
  await page.getByRole('button', { name: 'Go to The Throne Without God' }).click();
  await expect.poll(() => progress(page)).toBeGreaterThan(.08);
  await page.mouse.move(600, 350);
  await page.mouse.wheel(0, 400);
  const canceled = Number(await page.locator('canvas').getAttribute('data-target'));
  // Wait beyond the maximum programmed duration to prove it stays canceled.
  await page.waitForTimeout(2700);
  expect(await progress(page)).toBeLessThan(.8);
  expect(Math.abs(await progress(page) - canceled)).toBeLessThan(.08);
});

test('captures continuous forward/reverse route and records camera samples', async ({ browser }) => {
  test.setTimeout(90_000);
  await mkdir(evidence, { recursive: true });
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 }, recordVideo: { dir: `${evidence}/video`, size: { width: 1000, height: 700 } } });
  const page = await context.newPage();
  await ready(page);
  const identity = await page.locator('canvas').getAttribute('data-renderer-id');
  const samples: { progress: number; camera: string | null }[] = [];
  for (const p of [0, .202, .402, .602, .822, 1]) {
    await nativePosition(page, p);
    samples.push({ progress: await progress(page), camera: await page.locator('canvas').getAttribute('data-camera') });
    await page.screenshot({ path: `${evidence}/route-${Math.round(p * 100)}.png`, style: '.diagnostics { visibility: hidden; }' });
  }
  for (const p of [.82, .6, .4, .2, 0]) await nativePosition(page, p);
  await expect(page.locator('canvas')).toHaveAttribute('data-renderer-id', identity!);
  await writeFile(`${evidence}/route-samples.json`, JSON.stringify(samples, null, 2));
  await context.close();
  await page.video()!.saveAs(`${evidence}/bidirectional.webm`);
});

test('native touch semantics and visible ascend alternative on mobile emulation', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await ready(page);
  await expect(page.locator('.touch-hint')).toBeVisible();
  await page.getByRole('button', { name: 'Ascend', exact: true }).tap();
  await expect.poll(() => progress(page)).toBeGreaterThan(.2);
  await page.getByRole('button', { name: 'DESCEND AGAIN' }).tap();
  await expect.poll(() => progress(page)).toBe(0);
  const cdp = await context.newCDPSession(page);
  // A finger-down gesture scrolls toward the page top; native semantics are retained.
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 190, y: 300 }] });
  for (let y = 330; y <= 570; y += 30) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 190, y }] });
    await page.waitForTimeout(50); // Human-paced drag, not an instantaneous fling.
  }
  // Register before release so a fast scrollend cannot be missed.
  const settled = page.evaluate(() => new Promise<void>(resolve => {
    const timer = setTimeout(done, 8000);
    function done() { clearTimeout(timer); document.removeEventListener('scrollend', done); setTimeout(resolve, 350); }
    document.addEventListener('scrollend', done, { once: true });
  }));
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect.poll(() => progress(page)).toBeGreaterThan(.01);
  // Native momentum consumes a tap used to stop scrolling. Wait for scrollend
  // before testing a separate activation rather than racing that gesture.
  await settled;
  await page.getByRole('button', { name: 'Ascend', exact: true }).tap();
  await expect.poll(() => progress(page)).toBeGreaterThan(.2);
  await page.screenshot({ path: `${evidence}/touch-route.png`, style: '.diagnostics { visibility: hidden; }' });
  await context.close();
});
