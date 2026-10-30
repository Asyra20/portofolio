import { describe, expect, it } from 'vitest';
import { cappedDpr, FrameWindow, renderMode, safeDelta } from '../../lib/rendering/policy';

describe('render lifecycle policy', () => {
  it('stops GPU scheduling when hidden or context is lost regardless of motion preference', () => {
    expect(renderMode(false, false, 'ready')).toBe('never');
    expect(renderMode(true, false, 'lost')).toBe('never');
    expect(renderMode(true, true, 'unavailable')).toBe('never');
    expect(renderMode(true, true, 'ready')).toBe('demand');
    expect(renderMode(true, false, 'ready')).toBe('always');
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
