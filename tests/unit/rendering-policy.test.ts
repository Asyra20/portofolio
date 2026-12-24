import { describe, expect, it } from 'vitest';
import { ResolutionBudget, cappedDpr, FrameWindow, renderMode, safeDelta } from '../../lib/rendering/policy';

describe('render lifecycle policy', () => {
  it('stops GPU scheduling when hidden or context is lost regardless of motion preference', () => {
    expect(renderMode(false, false, 'ready')).toBe('never');
    expect(renderMode(true, false, 'lost')).toBe('never');
    expect(renderMode(true, true, 'unavailable')).toBe('never');
    expect(renderMode(true, true, 'ready')).toBe('demand');
    expect(renderMode(true, false, 'ready')).toBe('demand');
    expect(renderMode(true, false, 'ready', true)).toBe('always');
    expect(renderMode(true, true, 'ready', true)).toBe('demand');
  });
  it('adapts only to sustained pressure and recovers within the device cap', () => {
    const budget = new ResolutionBudget();
    let dpr = 1.2;
    function frames(count: number, delta: number) {
      for (let i = 0; i < count; i++) dpr = budget.sample(delta, dpr, 1.2);
      return dpr;
    }
    expect(frames(11, .08)).toBe(1.2);
    frames(1, 5);
    expect(frames(11, .08)).toBe(1.2);
    expect(frames(1, .08)).toBe(.95);
    expect(frames(24, .08)).toBe(.75);
    expect(frames(149, .016)).toBe(.75);
    expect(frames(301, .016)).toBe(1.2);
  });
  it('bounds elapsed motion after background suspension and rejects invalid deltas', () => {
    expect(safeDelta(90)).toBe(.05);
    expect(safeDelta(1 / 60)).toBe(1 / 60);
    expect(safeDelta(-1)).toBe(0);
    expect(safeDelta(NaN)).toBe(0);
  });
  it('bounds pixel density on high-density devices', () => {
    expect(cappedDpr(4)).toBe(1.5);
    expect(cappedDpr(.5)).toBe(1);
    expect(cappedDpr(NaN)).toBe(1);
  });
  it('retains only the most recent frame window and excludes invalid samples', () => {
    const frames = new FrameWindow();
    frames.push(NaN);
    frames.push(-10);
    expect(frames.summary().samples).toBe(0);
    for (let i = 0; i < 1000; i++) frames.push(20);
    expect(frames.summary()).toEqual({ samples: 240, p95: 20 });
    for (let i = 0; i < 240; i++) frames.push(10);
    expect(frames.summary()).toEqual({ samples: 240, p95: 10 });
  });
});
