import { clamp01, smoothstep } from './math';

export const WORLD_SEED = 7319;
export const SEAL = { y: 36, z: 17, inner: 12, outer: 43, thickness: 1.4, curvature: .003 } as const;
export const LANDMARKS = [
  { id: 'garden', y: 0, sample: .04 },
  { id: 'sanctuary', y: 16, sample: .28 },
  { id: 'seal', y: 36, sample: .46 },
  { id: 'ritual', y: 43, sample: .70 },
  { id: 'throne', y: 59, sample: 1 },
] as const;

export function seeded(seed = WORLD_SEED) {
  let state = seed >>> 0;
  return () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
}

// Shared reversible environmental envelope; allocation-free frame sampling.
export type AtmosphereSample = { from: number; to: number; blend: number; red: number; ending: number };
const ATMOSPHERE_KEYS = [0, .28, .47, .70, 1] as const;
export function sampleAtmosphere(progress: number, out: AtmosphereSample) {
  const p = clamp01(progress);
  const keys = ATMOSPHERE_KEYS;
  let from = 0;
  while (from < 3 && p > keys[from + 1]) from++;
  out.from = from; out.to = from + 1;
  out.blend = smoothstep((p - keys[from]) / (keys[from + 1] - keys[from]));
  out.red = smoothstep((p - .47) / .2) * (1 - smoothstep((p - .76) / .16));
  out.ending = smoothstep((p - .90) / .08);
  return out;
}

export function sealHeight(radius: number) { return SEAL.y - radius * radius * SEAL.curvature; }
