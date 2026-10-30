'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { damp, sampleCamera, type CameraSample } from '@/lib/journey/math';
import type { JourneyController } from '@/lib/journey/controller';

export default function JourneyRig({ journey, diagnostics }: { journey: JourneyController; diagnostics: boolean }) {
  const { invalidate, gl } = useThree();
  const sample = useRef<CameraSample>({ x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0 });
  const pointer = useRef({ x: 0, y: 0 });
  const framing = useRef<number | null>(null);
  const positioned = useRef(false);
  useEffect(() => journey.subscribeFrame(invalidate), [journey, invalidate]);
  // Negative priority: resolve progress/camera before any progress-driven effects.
  useFrame(({ camera, size }, delta) => {
    if (!journey.initialized) return;
    const p = journey.step(delta);
    const point = sampleCamera(p, sample.current);
    const dt = Math.min(delta, .1);
    const mobile = Math.max(0, Math.min(1, (1 - size.width / size.height) / .5)) * 10;
    framing.current = framing.current === null || journey.reduced ? mobile : damp(framing.current, mobile, dt);
    pointer.current.x = journey.reduced ? 0 : damp(pointer.current.x, journey.pointerX * .35, dt, 5);
    pointer.current.y = journey.reduced ? 0 : damp(pointer.current.y, -journey.pointerY * .15, dt, 5);
    camera.position.set(point.x + pointer.current.x, point.y + pointer.current.y, point.z + framing.current);
    camera.lookAt(point.tx, point.ty, point.tz);
    if (!positioned.current) {
      gl.domElement.setAttribute('data-positioned', 'true');
      positioned.current = true;
    }
    if (diagnostics) {
      gl.domElement.setAttribute('data-progress', p.toFixed(6));
      gl.domElement.setAttribute('data-target', journey.target.toFixed(6));
      gl.domElement.setAttribute('data-camera', `${camera.position.x.toFixed(4)},${camera.position.y.toFixed(4)},${camera.position.z.toFixed(4)}`);
    }
  }, -2);
  return null;
}
