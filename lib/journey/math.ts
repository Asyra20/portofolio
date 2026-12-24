export const CHAPTERS = [
  { name: 'The Moonlit Oath', roman: 'I', start: 0 },
  { name: 'The Forgotten Sanctuary', roman: 'II', start: .2 },
  { name: 'The Seventh Seal', roman: 'III', start: .4 },
  { name: 'The Unbound Ritual', roman: 'IV', start: .6 },
  { name: 'The Throne Without God', roman: 'V', start: .82 },
] as const;

export function clamp01(value: number) {
  if (Number.isNaN(value)) return 0;
  return Math.min(1, Math.max(0, value));
}
export function scrollProgress(top: number, range: number) {
  return Number.isFinite(range) && range > 0 ? clamp01(1 - top / range) : 0;
}
export function scrollPosition(progress: number, range: number) {
  return Number.isFinite(range) && range > 0 ? (1 - clamp01(progress)) * range : 0;
}
export function chapterAt(progress: number) {
  const p = clamp01(progress);
  for (let i = CHAPTERS.length - 1; i > 0; i--) if (p >= CHAPTERS[i].start) return i;
  return 0;
}
export function journeySnapshot(progress: number) {
  return chapterAt(progress) + (progress > .025 ? 8 : 0) + (progress > .94 ? 16 : 0);
}
export function damp(current: number, target: number, delta: number, rate = 9) {
  if (!Number.isFinite(delta) || delta <= 0) return current;
  const next = target + (current - target) * Math.exp(-rate * delta);
  return Math.abs(next - target) < .00001 ? target : next;
}
export function smoothstep(t: number) {
  const p = clamp01(t);
  return p * p * (3 - 2 * p);
}

export type CameraSample = { x: number; y: number; z: number; tx: number; ty: number; tz: number };
function cinematicEase(value: number) {
  const t = clamp01(value); return t * t * t * (t * (t * 6 - 15) + 10);
}
export function sealLookBack(progress: number) {
  return cinematicEase((progress - .475) / .08) * (1 - cinematicEase((progress - .555) / .09));
}
function curve(t: number, out: CameraSample) {
  out.x = 1.6 * Math.sin(2 * Math.PI * t) * Math.sin(Math.PI * t) ** 2;
  out.y = 5.5 + 64 * t; // Strictly ascending, no spline overshoot.
  out.z = 18 - 4 * Math.sin(Math.PI * t);
  out.tx = out.x * .25;
  out.ty = out.y - .5 + Math.sin(Math.PI * t);
  out.tz = -8;
  return out;
}
const LENGTHS = new Float64Array(257);
const a: CameraSample = { x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0 };
const b = { ...a };
curve(0, a);
for (let i = 1; i < LENGTHS.length; i++) {
  curve(i / 256, b);
  LENGTHS[i] = LENGTHS[i - 1] + Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
  Object.assign(a, b);
}
// Constant-time bounded binary search, no allocation in the render loop.
export function sampleCamera(progress: number, out: CameraSample) {
  const distance = clamp01(progress) * LENGTHS[256];
  let lo = 0; let hi = 256;
  while (hi - lo > 1) {
    const mid = (lo + hi) >>> 1;
    if (LENGTHS[mid] < distance) lo = mid; else hi = mid;
  }
  const blend = (distance - LENGTHS[lo]) / (LENGTHS[hi] - LENGTHS[lo]);
  curve((lo + blend) / 256, out);
  // A reversible look down through the opened seal; position stays on the
  // verified ascending route. Quintic easing keeps orientation acceleration calm.
  const glance = sealLookBack(progress);
  out.ty += (9 - out.ty) * glance;
  out.tz += (-5 - out.tz) * glance;
  return out;
}
