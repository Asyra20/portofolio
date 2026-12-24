'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import GrayboxWorld from './chapters/graybox-world';
import { cappedDpr, FrameWindow, renderMode, safeDelta, type RenderStatus } from '@/lib/rendering/policy';
import JourneyRig from './journey-rig';
import type { JourneyController } from '@/lib/journey/controller';

export type WorldMetrics = {
  id: string; dpr: number; calls: number; triangles: number; geometries: number;
  textures: number; p95: number; samples: number; gpu: string;
};
type Props = {
  journey: JourneyController;
  status: RenderStatus; visible: boolean; reduced: boolean; diagnostics: boolean;
  onStatus: (status: RenderStatus) => void; onMetrics: (metrics: WorldMetrics) => void;
};

function Unsupported({ onStatus }: Pick<Props, 'onStatus'>) {
  useEffect(() => { onStatus('unavailable'); }, [onStatus]);
  return null;
}

function Lifecycle({ onStatus, onMetrics, diagnostics, visible, reduced, status }: Props) {
  const { gl, invalidate } = useThree();
  const samples = useRef(new FrameWindow());
  const elapsed = useRef(0);
  const first = useRef(true);
  const id = useRef('');
  const gpu = useRef('');

  useEffect(() => {
    id.current = crypto.randomUUID();
    gl.domElement.setAttribute('data-renderer-id', id.current);
    const context = gl.getContext();
    const extension = context.getExtension('WEBGL_debug_renderer_info');
    gpu.current = extension ? String(context.getParameter(extension.UNMASKED_RENDERER_WEBGL)) : String(context.getParameter(context.RENDERER));
    const lost = (event: Event) => { event.preventDefault(); onStatus('lost'); };
    const restored = () => { onStatus('ready'); first.current = true; invalidate(); };
    const canvas = gl.domElement;
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    onStatus('ready');
    return () => {
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
    };
  }, [gl, invalidate, onStatus]);

  useEffect(() => {
    first.current = true;
    if (visible && status === 'ready') invalidate();
  }, [visible, reduced, status, invalidate]);

  useFrame((_, delta) => {
    if (!diagnostics) return;
    if (first.current) first.current = false;
    else if (!reduced && visible && delta < .5) samples.current.push(delta * 1000);
    elapsed.current += safeDelta(delta);
    if (elapsed.current < 1 && !reduced) return;
    elapsed.current = 0;
    onMetrics({ id: id.current, dpr: gl.getPixelRatio(), calls: gl.info.render.calls,
      triangles: gl.info.render.triangles, geometries: gl.info.memory.geometries,
      textures: gl.info.memory.textures, ...samples.current.summary(), gpu: gpu.current });
  });
  return null;
}

export default function FoundationWorld(props: Props) {
  return <Canvas
    camera={{ position: [0, 3.4, 13], fov: 50, near: .1, far: 120 }}
    dpr={cappedDpr(window.devicePixelRatio)}
    frameloop={renderMode(props.visible, props.reduced, props.status)}
    gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
    fallback={<Unsupported onStatus={props.onStatus} />}
    aria-label="A continuous world from moonlit garden to empty celestial throne"
  >
    <Lifecycle {...props} />
    <JourneyRig journey={props.journey} diagnostics={props.diagnostics} />
    <GrayboxWorld journey={props.journey} diagnostics={props.diagnostics} />
  </Canvas>;
}
