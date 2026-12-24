import { test, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const evidence = 'docs/verification/phase-7';

test('renders real geometry, keeps one renderer across resize/preferences, and captures baseline', async ({ page, browser }) => {
  // Two renderer loads, 100 software-rendered samples, resize and narrative navigation.
  test.setTimeout(180_000);
  // Canvas fallback children mount even in WebGL-capable browsers.
  // Observe startup itself, not only the eventually ready state.
  await page.addInitScript(() => {
    new MutationObserver(records => {
      if (records.some(r => r.oldValue === 'unavailable' ||
        (r.target as Element).getAttribute('data-status') === 'unavailable')) {
        document.documentElement.dataset.falseFailure = 'true';
      }
    }).observe(document, { subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['data-status'] });
  });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/?diagnostics=1');
  await expect(page.locator('#experience')).toHaveAttribute('data-status', 'ready');
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveCount(1);
  await expect(page.locator('html')).not.toHaveAttribute('data-false-failure', 'true');
  const identity = await canvas.getAttribute('data-renderer-id');
  await expect(page.getByLabel('Renderer diagnostics')).toContainText('Draws:');
  await expect.poll(async () => {
    const text = await page.getByLabel('Renderer diagnostics').textContent();
    return Number(text?.match(/samples: (\d+)/)?.[1] ?? 0);
  }, { timeout: 75_000 }).toBeGreaterThanOrEqual(100);
  const metrics = await page.getByLabel('Renderer diagnostics').innerText();
  expect(Number(metrics.match(/triangles: (\d+)/)?.[1])).toBeGreaterThan(1000);
  await mkdir(evidence, { recursive: true });
  await writeFile(`${evidence}/baseline.json`, JSON.stringify({
    browser: browser.version(), userAgent: await page.evaluate(() => navigator.userAgent),
    viewport: page.viewportSize(), renderer: 'SwiftShader software GPU (explicit test flag)',
    metrics, performanceScope: 'Phase 7 world start only; software renderer, not hardware FPS or final-world verification',
  }, null, 2));
  await page.goto('/');
  await expect(page.locator('#experience')).toHaveAttribute('data-status', 'ready');
  await expect(page.getByLabel('Renderer diagnostics')).toHaveCount(0);
  await page.screenshot({ path: `${evidence}/desktop.png` });
  const stableId = await canvas.getAttribute('data-renderer-id');
  expect(identity).toBeTruthy();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => canvas.evaluate(el => el.clientWidth)).toBe(await page.evaluate(() => document.documentElement.clientWidth));
  await expect(canvas).toHaveAttribute('data-renderer-id', stableId!);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByLabel('Motion preference').selectOption('reduced');
  await expect(page.locator('#experience')).toHaveAttribute('data-motion', 'reduced');
  await expect(canvas).toHaveAttribute('data-renderer-id', stableId!);
  await page.screenshot({ path: `${evidence}/mobile-reduced.png` });
  await page.getByRole('link', { name: 'Read the narrative ↗' }).click();
  await expect(page).toHaveURL(/\/story#narrative$/);
  await expect(page.getByRole('heading', { name: 'Beyond the false sky' })).toBeInViewport();
  await page.getByRole('link', { name: 'V — The Throne Without God' }).click();
  await expect(page.getByRole('heading', { name: 'V — The Throne Without God' })).toBeInViewport();
  expect(errors).toEqual([]);
});

test('honors live system reduced motion and pauses rendering when document visibility changes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?diagnostics=1');
  await expect(page.locator('#experience')).toHaveAttribute('data-status', 'ready');
  await expect(page.locator('#experience')).toHaveAttribute('data-motion', 'reduced');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('#experience')).toHaveAttribute('data-motion', 'full');
  // Simulates the browser visibility signal; physical OS backgrounding is not claimed.
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.getByLabel('Renderer diagnostics')).toContainText('visible: false');
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.getByLabel('Renderer diagnostics')).toContainText('visible: true');
  await expect(page.locator('#experience')).toHaveAttribute('data-status', 'ready');
});

test('survives actual WebGL context loss/restoration and explicit retry', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#experience')).toHaveAttribute('data-status', 'ready');
  const id = await page.locator('canvas').getAttribute('data-renderer-id');
  const contextLoss = await page.locator('canvas').evaluateHandle(canvas => {
    const gl = (canvas as HTMLCanvasElement).getContext('webgl2')!;
    const extension = gl.getExtension('WEBGL_lose_context');
    if (!extension) throw new Error('Context loss extension unavailable');
    return extension;
  });
  await contextLoss.evaluate(extension => extension.loseContext());
  await expect(page.locator('#experience')).toHaveAttribute('data-status', 'lost');
  await page.screenshot({ path: `${evidence}/context-lost.png` });
  await contextLoss.evaluate(extension => extension.restoreContext());
  await expect(page.locator('#experience')).toHaveAttribute('data-status', 'ready');
  await expect(page.locator('canvas')).toHaveAttribute('data-renderer-id', id!);
  await page.locator('canvas').evaluate(canvas => {
    (canvas as HTMLCanvasElement).getContext('webgl2')!.getExtension('WEBGL_lose_context')!.loseContext();
  });
  await expect(page.locator('#experience')).toHaveAttribute('data-status', 'lost');
  await page.getByRole('button', { name: 'Retry 3D scene' }).click();
  await expect(page.locator('#experience')).toHaveAttribute('data-status', 'ready');
  await expect(page.locator('canvas')).toHaveCount(1);
  await expect(page.locator('canvas')).not.toHaveAttribute('data-renderer-id', id!);
});

test('provides useful narrative and retry when WebGL initialization fails', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      if (type.startsWith('webgl')) return null;
      return Reflect.apply(original, this, [type, ...args]);
    } as typeof original;
  });
  await page.goto('/');
  await expect(page.locator('#experience')).toHaveAttribute('data-status', 'unavailable');
  await expect(page.getByRole('heading', { name: 'The story is still here' })).toBeVisible();
  await page.screenshot({ path: `${evidence}/webgl-fallback.png` });
  await page.getByRole('button', { name: 'Retry 3D scene' }).click();
  await expect(page.locator('#experience')).toHaveAttribute('data-status', 'unavailable');
  await page.locator('.status').getByRole('link', { name: 'Read the narrative' }).click();
  await expect(page.locator('#narrative section')).toHaveCount(5);
});

test('server-rendered story and keyboard skip link remain accessible without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Read the narrative', exact: true }).first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/story#narrative$/);
  await expect(page.locator('#narrative section')).toHaveCount(5);
  await context.close();
});
