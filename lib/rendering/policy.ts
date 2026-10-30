export type MotionPreference = 'system' | 'reduced';
export type RenderStatus = 'loading' | 'ready' | 'lost' | 'unavailable';

export function renderMode(visible: boolean, reduced: boolean, status: RenderStatus) {
  if (!visible || status === 'lost' || status === 'unavailable') return 'never';
  return reduced ? 'demand' : 'always';
}

export function safeDelta(delta: number) {
  return Number.isFinite(delta) ? Math.min(Math.max(delta, 0), 1 / 20) : 0;
}

export function cappedDpr(deviceDpr: number) {
  return Number.isFinite(deviceDpr) ? Math.min(1.5, Math.max(1, deviceDpr)) : 1;
}

// Fixed-size ring buffer: diagnostics cannot grow with session length.
export class FrameWindow {
  private samples = new Float32Array(240);
  private count = 0;
  private cursor = 0;
  push(milliseconds: number) {
    if (!Number.isFinite(milliseconds) || milliseconds <= 0) return;
    this.samples[this.cursor] = milliseconds;
    this.cursor = (this.cursor + 1) % this.samples.length;
    this.count = Math.min(this.count + 1, this.samples.length);
  }
  summary() {
    const sorted = this.samples.slice(0, this.count).sort();
    return { samples: this.count, p95: sorted[Math.max(0, Math.ceil(this.count * .95) - 1)] ?? 0 };
  }
}
