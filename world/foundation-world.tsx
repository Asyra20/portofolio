'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { BoxGeometry, CylinderGeometry, MeshStandardMaterial, TorusGeometry, type Group } from 'three';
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

function FoundationGeometry({ reduced, journey }: { reduced: boolean; journey: JourneyController }) {
  const ring = useRef<Group>(null);
  const time = useRef(0);
  // This owner shares geometry/materials across all stone meshes and disposes once.
  const resources = useMemo(() => ({
    column: new CylinderGeometry(.34, .46, 7, 12),
    block: new BoxGeometry(1, 1, 1),
    arc: new TorusGeometry(3.3, .16, 8, 64, Math.PI),
    stone: new MeshStandardMaterial({ color: '#647085', roughness: .88, metalness: .08 }),
  }), []);
  useEffect(() => () => { Object.values(resources).forEach(resource => resource.dispose()); }, [resources]);
  useFrame((_, delta) => {
    if (!ring.current) return;
    if (!reduced) time.current += safeDelta(delta);
    ring.current.rotation.z = journey.displayed * Math.PI * .5 + (reduced ? 0 : Math.sin(time.current * .12) * .035);
  });
  return <>
    <color attach="background" args={['#080d19']} />
    <fog attach="fog" args={['#0c1326', 18, 65]} />
    <ambientLight intensity={.45} color="#9fadd5" />
    <directionalLight position={[6, 12, 6]} intensity={2.4} color="#b7cfff" />
    <pointLight position={[0, 3, 4]} intensity={22} distance={20} color="#e4cba5" />
    <mesh position={[0, -.2, -10]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[100, 100]} /><meshStandardMaterial color="#141d30" roughness={1} />
    </mesh>
    <mesh position={[0, 11, -33]}><sphereGeometry args={[4.5, 48, 32]} /><meshBasicMaterial color="#d5d9e5" /></mesh>
    <group dispose={null}>
      {/* Route calibration landmarks only; these are not the five-chapter graybox. */}
      {[16, 32, 48, 64].map(y => <group key={y} position={[0, y, -6]}>
        {[-1, 1].map(side => <mesh key={side} geometry={resources.column} material={resources.stone} position={[side * 3.3, 3.5, 0]} />)}
        <mesh geometry={resources.arc} material={resources.stone} position={[0, 7, 0]} />
        <mesh geometry={resources.block} material={resources.stone} position={[0, -.4, 0]} scale={[8, .4, 4]} />
        <mesh geometry={resources.block} material={resources.stone} position={[-7, 3, 8]} scale={[1, 6, 1]} />
        <mesh geometry={resources.block} material={resources.stone} position={[10, 6, -26]} scale={[2, 12, 2]} />
      </group>)}
      {[-4, -14, -26].map((z, row) => <group key={z} position={[0, 0, z]} scale={1 + row * .18}>
        {[-1, 1].map(side => <group key={side} position={[side * 3.3, 0, 0]}>
          <mesh geometry={resources.column} material={resources.stone} position={[0, 3.5, 0]} />
          <mesh geometry={resources.block} material={resources.stone} scale={[1.15, .4, 1.15]} position={[0, .2, 0]} />
          <mesh geometry={resources.block} material={resources.stone} scale={[.95, .3, .95]} position={[0, 7, 0]} />
        </group>)}
        <mesh geometry={resources.arc} material={resources.stone} position={[0, 7, 0]} />
      </group>)}
      <mesh geometry={resources.block} material={resources.stone} position={[0, .25, -2]} scale={[3.8, .5, 3]} />
      <mesh geometry={resources.block} material={resources.stone} position={[0, .65, -2]} scale={[2.8, .3, 2.1]} />
      {[-1, 1].map(side => <mesh key={side} geometry={resources.block} material={resources.stone} position={[side * 5, 1.3, 4]} rotation={[0, side * .15, side * .12]} scale={[1.5, 2.6, 1.5]} />)}
    </group>
    <group ref={ring} position={[0, 4.7, -5]}>
      <mesh><torusGeometry args={[2, .025, 8, 96]} /><meshBasicMaterial color="#b9b29a" /></mesh>
      <mesh rotation={[0, 0, .6]}><torusGeometry args={[1.7, .018, 6, 64, Math.PI * 1.45]} /><meshBasicMaterial color="#827c6c" /></mesh>
    </group>
  </>;
}

export default function FoundationWorld(props: Props) {
  return <Canvas
    camera={{ position: [0, 3.4, 13], fov: 50, near: .1, far: 120 }}
    dpr={cappedDpr(window.devicePixelRatio)}
    frameloop={renderMode(props.visible, props.reduced, props.status)}
    gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
    fallback={<Unsupported onStatus={props.onStatus} />}
    aria-label="Moonlit stone arches and ceremonial rings"
  >
    <Lifecycle {...props} />
    <JourneyRig journey={props.journey} diagnostics={props.diagnostics} />
    <FoundationGeometry reduced={props.reduced} journey={props.journey} />
  </Canvas>;
}
