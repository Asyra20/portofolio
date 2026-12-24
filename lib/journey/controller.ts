import { journeySnapshot, clamp01, damp, scrollPosition, scrollProgress, smoothstep } from './math';

// One instance per experience. Mutable frame data stays out of React state.
export class JourneyController {
  target = 0;
  displayed = 0;
  initialized = false;
  reduced = false;
  pointerX = 0;
  pointerY = 0;
  private range = 0;
  private snapshot = -1;
  private listeners = new Set<() => void>();
  private frames = new Set<() => void>();
  private animation = 0;
  private saveTimer: ReturnType<typeof setTimeout> | undefined;
  private mounted = false;

  subscribe = (listener: () => void) => { this.listeners.add(listener); return () => { this.listeners.delete(listener); }; };
  subscribeFrame = (listener: () => void) => { this.frames.add(listener); return () => { this.frames.delete(listener); }; };
  getSnapshot = () => this.snapshot;
  getServerSnapshot = () => -1;
  private signal() {
    const next = this.initialized ? journeySnapshot(this.displayed) : -1;
    if (next !== this.snapshot) { this.snapshot = next; this.listeners.forEach(fn => fn()); }
    this.frames.forEach(fn => fn());
  }
  private measure() { return Math.max(0, document.documentElement.scrollHeight - document.documentElement.clientHeight); }
  private save = () => {
    clearTimeout(this.saveTimer);
    if (this.mounted) history.replaceState({ ...history.state, skyProgress: this.target }, '');
  };
  private read = () => {
    if (!this.initialized) return;
    if (this.measure() !== this.range) { this.resize(); return; }
    this.target = scrollProgress(window.scrollY, this.range);
    if (this.reduced) this.displayed = this.target;
    this.signal();
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(this.save, 160);
  };
  private write(p: number, snap: boolean) {
    this.range = this.measure();
    window.scrollTo({ top: scrollPosition(p, this.range), behavior: 'instant' });
    this.target = scrollProgress(window.scrollY, this.range);
    if (snap || this.reduced) this.displayed = this.target;
    this.signal();
  }
  private resize = () => { this.cancel(); this.write(this.target, false); };
  cancel = () => { cancelAnimationFrame(this.animation); this.animation = 0; };
  private restore = () => { this.cancel(); this.write(clamp01(history.state?.skyProgress ?? 0), true); };
  private show = (event: PageTransitionEvent) => { if (event.persisted) this.restore(); };
  private hide = () => { this.cancel(); this.save(); };
  private visibility = () => {
    this.cancel();
    if (document.visibilityState === 'visible') { this.displayed = this.target; this.signal(); }
    else this.save();
  };
  private pointer = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    this.pointerX = (event.clientX / window.innerWidth - .5) * 2;
    this.pointerY = (event.clientY / window.innerHeight - .5) * 2;
    if (!this.reduced) this.signal();
  };
  private leave = () => { this.pointerX = 0; this.pointerY = 0; if (!this.reduced) this.signal(); };

  mount() {
    this.mounted = true;
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    const initial = navigation?.type === 'back_forward' ? clamp01(history.state?.skyProgress ?? 0) : 0;
    // CSS spacer exists in server HTML; initialize before revealing any canvas.
    this.write(initial, true);
    this.initialized = true;
    this.signal();
    this.save();
    window.addEventListener('scroll', this.read, { passive: true });
    window.addEventListener('resize', this.resize);
    window.addEventListener('popstate', this.restore);
    window.addEventListener('pageshow', this.show);
    window.addEventListener('pagehide', this.hide);
    document.addEventListener('visibilitychange', this.visibility);
    window.addEventListener('pointermove', this.pointer, { passive: true });
    document.addEventListener('pointerleave', this.leave);
    const interrupts = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    interrupts.forEach(event => window.addEventListener(event, this.cancel, { passive: true, capture: true }));
    return () => {
      this.save(); this.cancel(); this.mounted = false;
      clearTimeout(this.saveTimer);
      history.scrollRestoration = previousRestoration;
      window.removeEventListener('scroll', this.read);
      window.removeEventListener('resize', this.resize);
      window.removeEventListener('popstate', this.restore);
      window.removeEventListener('pageshow', this.show);
      window.removeEventListener('pagehide', this.hide);
      document.removeEventListener('visibilitychange', this.visibility);
      window.removeEventListener('pointermove', this.pointer);
      document.removeEventListener('pointerleave', this.leave);
      interrupts.forEach(event => window.removeEventListener(event, this.cancel, true));
    };
  }
  setReduced(value: boolean) {
    this.reduced = value;
    if (value) { this.cancel(); this.displayed = this.target; }
    this.signal();
  }
  step(delta: number) {
    this.displayed = this.reduced ? this.target : damp(this.displayed, this.target, Math.min(Math.max(delta, 0), .1));
    const next = journeySnapshot(this.displayed);
    if (next !== this.snapshot && this.initialized) { this.snapshot = next; this.listeners.forEach(fn => fn()); }
    return this.displayed;
  }
  navigate(p: number, instant = false) {
    this.cancel(); this.save();
    const destination = clamp01(p);
    history.pushState({ ...history.state, skyProgress: destination }, '');
    if (instant || this.reduced) { this.write(destination, true); this.save(); return; }
    const from = this.target;
    const started = performance.now();
    const duration = 600 + Math.abs(destination - from) * 1800;
    const tick = (now: number) => {
      const t = clamp01((now - started) / duration);
      this.write(from + (destination - from) * smoothstep(t), false);
      if (t < 1) this.animation = requestAnimationFrame(tick);
      else { this.animation = 0; this.save(); }
    };
    this.animation = requestAnimationFrame(tick);
  }
}
