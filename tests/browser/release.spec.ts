import { expect, test } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { cpus } from 'node:os';

const evidence = 'docs/verification/phase-7';
const native = process.env.P7_GPU === '1';

test.use(native ? { launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'], args: ['--enable-gpu'] } } : {});

test('production cold start, warm traversal, idle scheduling and compact controls', async ({ page, browser }) => {
  test.setTimeout(180_000);
  await mkdir(evidence, { recursive: true });
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.setViewportSize({ width: 1280, height: 900 });
  // Count actual WebGL submissions without enabling continuous diagnostics.
  await page.addInitScript(() => {
    const marks: number[] = [];
    Object.assign(window, { marks });
    const original = WebGL2RenderingContext.prototype.clear;
    WebGL2RenderingContext.prototype.clear = function(mask) {
      if (mask & this.COLOR_BUFFER_BIT) marks.push(performance.now());
      original.call(this, mask);
    };
  });
  await page.goto('/?profile=1');
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAttribute('data-positioned', 'true');
  const report = await page.evaluate(async () => {
    const marks = (window as Window & typeof globalThis & { marks: number[] }).marks;
    const canvas = document.querySelector('canvas')!;
    const gl = canvas.getContext('webgl2')!;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const gpu = gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
    const frame = () => new Promise<number>(resolve => requestAnimationFrame(resolve));
    const root = document.querySelector<HTMLElement>('#experience')!;
    const commits = () => Number(root.dataset.commits);
    const density = () => canvas.width / canvas.clientWidth;
    const range = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const travel = async (duration: number) => {
      const start = await frame();
      const index = marks.length;
      const before = commits();
      let t = 0;
      do {
        t = Math.min(1, ((await frame()) - start) / duration);
        window.scrollTo(0, Math.round(Math.abs(1 - 2 * t) * range));
      } while (t < 1);
      const times = marks.slice(index);
      const intervals = times.slice(1).map((time, i) => time - times[i]).sort((a, b) => a - b);
      const quantile = (q: number) => intervals[Math.ceil(intervals.length * q) - 1];
      return { elapsedMs: performance.now() - start, submissions: times.length, commits: commits() - before,
        p50Ms: quantile(.5), p95Ms: quantile(.95), maxMs: quantile(1), dpr: density() };
    };
    const initialDpr = density();
    const warmup = await travel(4000);
    const rounds = [];
    for (let i = 0; i < 3; i++) rounds.push(await travel(8000));
    return { gpu, initialDpr, firstColorClearMs: marks[0], loadMs: performance.getEntriesByType('navigation')[0].duration, warmup, rounds };
  });
  if (native) expect(report.gpu).not.toMatch(/swiftshader|software|basic render/i);
  for (const round of report.rounds) {
    expect(round.submissions).toBeGreaterThan(2);
    if (native) expect(round.commits).toBeLessThan(round.submissions);
    expect(round.commits).toBeLessThanOrEqual(18);
  }
  const count = () => page.evaluate(() => (window as Window & typeof globalThis & { marks: number[] }).marks.length);
  await expect(async () => {
    const before = await count();
    await page.waitForTimeout(700);
    expect(await count()).toBe(before);
  }).toPass({ timeout: 25000 });
  const idle = await count();
  await page.mouse.move(250, 280);
  await expect.poll(count).toBeGreaterThan(idle);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [width, height] of [[320, 568], [568, 320], [390, 844], [844, 390]]) {
    await page.setViewportSize({ width, height });
    await page.getByRole('button', { name: 'Go to The Throne Without God' }).click();
    await page.keyboard.press('Home');
    await expect(page.locator('.final-line')).toBeVisible();
    const boxes = await page.locator('.controls button, .controls select, .controls a, .chapter-nav button, .final-line').evaluateAll(nodes =>
      nodes.map(n => n.getBoundingClientRect().toJSON()));
    for (const [i, a] of boxes.entries()) {
      expect(a.left >= 0 && a.top >= 0 && a.right <= width && a.bottom <= height).toBeTruthy();
      for (const b of boxes.slice(i + 1)) {
        expect(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top,
          JSON.stringify({ width, a, b })).toBeTruthy();
      }
    }
    await page.screenshot({ path: evidence + '/compact-' + width + '.png' });
  }
  expect(errors).toEqual([]);
  await writeFile(evidence + (native ? '/hardware.json' : '/software.json'), JSON.stringify({
    browser: browser.version(), cpu: cpus()[0].model, viewport: [1280, 900], ...report, submissionsBeforePointer: idle, idleCheckMs: 700, errors,
  }, null, 2));
});
