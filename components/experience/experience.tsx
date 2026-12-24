'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePageVisible, useSystemMotion } from '@/lib/rendering/browser-state';
import type { MotionPreference, RenderStatus } from '@/lib/rendering/policy';
import { SceneErrorBoundary } from './error-boundary';
import type { WorldMetrics } from '@/world/foundation-world';
import { useJourney } from '@/lib/journey/use-journey';
import { CHAPTERS } from '@/lib/journey/math';

const World = dynamic(() => import('@/world/foundation-world'), { ssr: false });

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = root.current;
    if (node && new URLSearchParams(location.search).has('profile')) {
      node.dataset.commits = String(Number(node.dataset.commits ?? 0) + 1);
    }
  });
  const [status, setStatus] = useState<RenderStatus>('loading');
  const [attempt, setAttempt] = useState(0);
  const [preference, setPreference] = useState<MotionPreference>('system');
  const [diagnostics, setDiagnostics] = useState(false);
  const [metrics, setMetrics] = useState<WorldMetrics | null>(null);
  const visible = usePageVisible();
  const systemReduced = useSystemMotion();
  const reduced = preference === 'reduced' || systemReduced;
  const { journey, chapter, initialized, started, ending } = useJourney(reduced);
  const current = CHAPTERS[Math.max(0, chapter)];
  const fail = useCallback(() => setStatus('unavailable'), []);
  const onStatus = useCallback((next: RenderStatus) => setStatus(next), []);

  useEffect(() => {
    // Query flag is opt-in developer instrumentation, not a product overlay.
    const enabled = new URLSearchParams(window.location.search).get('diagnostics') === '1';
    const id = requestAnimationFrame(() => setDiagnostics(enabled));
    return () => cancelAnimationFrame(id);
  }, []);

  function retry() {
    setStatus('loading');
    setMetrics(null);
    setAttempt(value => value + 1);
  }

  return (
    <section ref={root} id="experience" className="experience" aria-label="Five-chapter ascending world" data-ending={ending} data-started={started} data-status={status} data-initialized={initialized} data-motion={reduced ? 'reduced' : 'full'}>
      <div className="world" aria-hidden="true">
        <SceneErrorBoundary key={attempt} onError={fail}>
          <World journey={journey} status={status} visible={visible} reduced={reduced} diagnostics={diagnostics} onStatus={onStatus} onMetrics={setMetrics} />
        </SceneErrorBoundary>
      </div>
      <div className="vignette" />
      <header className="masthead">
        <p className="eyebrow">An original dark-fantasy experience</p>
        <h1>THE SKY<br />WAS NEVER REAL</h1>
      </header>
      <nav className="chapter-nav" aria-label="Journey chapters">
        {CHAPTERS.map((item, i) => <button key={item.roman} aria-label={`Go to ${item.name}`} aria-current={chapter === i ? 'step' : undefined} disabled={!initialized} onClick={() => journey.navigate(item.start + (i ? .002 : 0))}>{item.roman}</button>)}
      </nav>
      {status !== 'ready' && <div className="status" role="status" aria-live="polite">
        <h2>{status === 'loading' ? 'Gathering moonlight' : status === 'lost' ? 'The scene is resting' : 'The story is still here'}</h2>
        <p>{status === 'loading' ? 'Preparing the scene. You can read the narrative while it loads.' : status === 'lost' ? 'The graphics connection was interrupted. It will resume if the connection returns, or you can retry.' : 'The 3D scene could not start on this browser. The complete narrative is available without graphics.'}</p>
        {status !== 'loading' && <button onClick={retry}>Retry 3D scene</button>}
        <a href="/story#narrative" className="text-link">Read the narrative</a>
      </div>}
      <div className="caption">
        <p className="chapter-title" aria-live="polite">{current.roman} · {current.name}</p>
        <p className="eyebrow">{['Wonder', 'Unease', 'Horror', 'Revelation', 'Silence'][Math.max(0, chapter)]}</p>
      </div>
      {ending && status === 'ready' && <p className="final-line" role="status">Heaven was never a place. It was a promise someone broke.</p>}
      <div className="journey-hint" data-visible={!started}>
        <span className="desktop-hint">SCROLL UP TO ASCEND</span>
        <span className="touch-hint">SWIPE UP TO ASCEND<small>Drag your finger down to move the page upward, or use Ascend.</small></span>
      </div>
      <div className="controls">
        <div className="journey-actions">
          <button onClick={() => journey.navigate(Math.min(1, CHAPTERS[Math.min(chapter + 1, 4)].start + (chapter === 4 ? .18 : .002)))}>Ascend</button>
          <button onClick={() => journey.navigate(chapter < 3 ? .822 : 1, true)}>Skip intense transition</button>
          <button onClick={() => journey.navigate(0)}>DESCEND AGAIN</button>
        </div>
        <label>Motion<select aria-label="Motion preference" value={preference} onChange={event => setPreference(event.target.value as MotionPreference)}>
          <option value="system">Follow device</option><option value="reduced">Reduced</option>
        </select></label>
        <a className="text-link" href="/story#narrative">Read the narrative ↗</a>
      </div>
      {diagnostics && <output className="diagnostics" aria-label="Renderer diagnostics">
        <div>Status: {status} · motion: {reduced ? 'reduced' : 'full'} · visible: {String(visible)}</div>
        {metrics && <><div>Renderer: {metrics.id} · DPR: {metrics.dpr}</div><div>Draws: {metrics.calls} · triangles: {metrics.triangles}</div><div>Geometries: {metrics.geometries} · textures: {metrics.textures}</div><div>p95 frame: {metrics.p95.toFixed(2)} ms · samples: {metrics.samples}</div><div>{metrics.gpu}</div></>}
      </output>}
    </section>
  );
}
