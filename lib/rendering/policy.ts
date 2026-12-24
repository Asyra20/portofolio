export type MotionPreference = 'system' | 'reduced';
export type RenderStatus = 'loading' | 'ready' | 'lost' | 'unavailable';

export function renderMode(visible: boolean, reduced: boolean, status: RenderStatus, diagnostics = false) {
  if (!visible || status === 'lost' || status === 'unavailable') return 'never';
  return diagnostics && !reduced ? 'always' : 'demand';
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

// Sustained slow frames lower resolution quickly. Recovery needs more evidence
// so a brief light scene cannot repeatedly resize the framebuffer.
export class ResolutionBudget {
  private slow = 0;
  private fast = 0;
  reset() { this.slow = this.fast = 0; }
  sample(seconds: number, current: number, ceiling: number) {
    if (!Number.isFinite(seconds) || seconds <= 0 || seconds > 1) {
      this.reset();
      return current;
    }
    this.slow = seconds > 1 / 28 ? this.slow + 1 : 0;
    this.fast = seconds < 1 / 55 ? this.fast + 1 : 0;
    if (this.slow >= 12) {
      this.reset();
      return Math.max(.75, current - .25);
    }
    if (this.fast >= 150) {
      this.reset();
      return Math.min(ceiling, current + .25);
    }
    return current;
  }
}
