import { describe, expect, it } from 'vitest';
import { CHAPTERS, chapterAt, clamp01, damp, sampleCamera, scrollPosition, scrollProgress, type CameraSample } from '../../lib/journey/math';
import { PerspectiveCamera, Vector3 } from 'three';

const point = (): CameraSample => ({ x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0 });

describe('native reverse progress', () => {
  it('starts at zero at the bottom and ends at one at the top', () => {
    expect(scrollProgress(9000, 9000)).toBe(0);
    expect(scrollProgress(0, 9000)).toBe(1);
    expect(scrollProgress(4500, 9000)).toBe(.5);
  });
  it.each([0, -1, NaN, Infinity])('handles invalid/zero scroll range %s', range => {
    expect(scrollProgress(10, range)).toBe(0);
    expect(scrollPosition(.5, range)).toBe(0);
  });
  it('clamps overscroll, invalid progress and both extremes', () => {
    expect(scrollProgress(-10, 100)).toBe(1);
    expect(scrollProgress(120, 100)).toBe(0);
    expect(clamp01(NaN)).toBe(0);
    expect(clamp01(Infinity)).toBe(1);
    expect(scrollPosition(-1, 100)).toBe(100);
  });
  it('inverse navigation survives changed scroll ranges', () => {
    for (const range of [1, 6312, 8100]) for (const p of [0, .2, .4, .6, .82, 1]) {
      expect(scrollProgress(scrollPosition(p, range), range)).toBeCloseTo(p, 12);
    }
  });
  it('assigns exact boundaries to the entering chapter', () => {
    CHAPTERS.forEach((chapter, i) => {
      expect(chapterAt(chapter.start)).toBe(i);
      if (i) expect(chapterAt(chapter.start - 1e-6)).toBe(i - 1);
    });
    expect(chapterAt(1)).toBe(4);
  });
});

describe('continuous deterministic camera', () => {
  it('produces stronger perspective displacement for near objects than distant ones', () => {
    const camera = new PerspectiveCamera(50, 1.6, .1, 120);
    const near = new Vector3(3, 10, 4); const far = new Vector3(3, 10, -26);
    const at = sampleCamera(0, point());
    camera.position.set(at.x, at.y, at.z); camera.lookAt(at.tx, at.ty, at.tz); camera.updateMatrixWorld();
    const nearBefore = near.clone().project(camera); const farBefore = far.clone().project(camera);
    sampleCamera(.01, at);
    camera.position.set(at.x, at.y, at.z); camera.lookAt(at.tx, at.ty, at.tz); camera.updateMatrixWorld();
    expect(near.clone().project(camera).distanceTo(nearBefore)).toBeGreaterThan(far.clone().project(camera).distanceTo(farBefore) * 2);
  });
  it('strictly ascends, remains finite and uses an approximately uniform arc-length path', () => {
    const previous = point(); const next = point();
    sampleCamera(0, previous);
    const lengths: number[] = [];
    for (let i = 1; i <= 1000; i++) {
      sampleCamera(i / 1000, next);
      expect(next.y).toBeGreaterThan(previous.y);
      expect(Object.values(next).every(Number.isFinite)).toBe(true);
      lengths.push(Math.hypot(next.x - previous.x, next.y - previous.y, next.z - previous.z));
      Object.assign(previous, next);
    }
    expect(Math.max(...lengths) / Math.min(...lengths)).toBeLessThan(1.01);
  });
  it('has continuous position and tangent across every chapter join', () => {
    for (const { start } of CHAPTERS.slice(1)) {
      const before = sampleCamera(start - 1e-5, point());
      const at = sampleCamera(start, point());
      const after = sampleCamera(start + 1e-5, point());
      for (const axis of ['x', 'y', 'z', 'tx', 'ty', 'tz'] as const) {
        expect(Math.abs(after[axis] - before[axis])).toBeLessThan(axis.startsWith('t') ? .02 : .002);
        expect(Math.abs((after[axis] - at[axis]) - (at[axis] - before[axis]))).toBeLessThan(.00001);
      }
      const direction = (p: CameraSample) => new Vector3(p.tx - p.x, p.ty - p.y, p.tz - p.z).normalize();
      expect(direction(before).angleTo(direction(after))).toBeLessThan(.001);
    }
  });
  it('reconstructs identical samples reached in either direction', () => {
    const forward = Array.from({ length: 101 }, (_, i) => sampleCamera(i / 100, point()));
    for (let i = 100; i >= 0; i--) expect(sampleCamera(i / 100, point())).toEqual(forward[i]);
  });
  it('damping is time-based, bounded and reverses without overshoot', () => {
    let p30 = 0; let p120 = 0;
    for (let i = 0; i < 30; i++) p30 = damp(p30, .8, 1 / 30);
    for (let i = 0; i < 120; i++) p120 = damp(p120, .8, 1 / 120);
    expect(p30).toBeCloseTo(p120, 10);
    expect(damp(p30, 0, 1 / 60)).toBeLessThan(p30);
    expect(damp(.5, 0, 1)).toBeGreaterThanOrEqual(0);
    expect(damp(.5, 1, NaN)).toBe(.5);
  });
});
