import { describe, expect, it } from 'vitest';
import { journeySnapshot, sampleCamera } from '../../lib/journey/math';
import { LANDMARKS, sampleAtmosphere, SEAL, seeded, sealHeight } from '../../lib/journey/world';
import { makeWorld } from '../../world/chapters/layout';
import { Box3, Object3D, Vector3 } from 'three';

describe('graybox world contracts', () => {
  it('reveals and removes the ending without changing chapter identity', () => {
    expect(journeySnapshot(.93)).toBe(12);
    expect(journeySnapshot(.95)).toBe(28);
    expect(journeySnapshot(1) % 8).toBe(4);
    expect(journeySnapshot(0)).toBe(0);
  });
  it('generates deterministic original layouts with distinct meaningful landmarks', () => {
    const world = makeWorld();
    expect(world).toEqual(makeWorld());
    expect(world.map(c => c.id)).toEqual(LANDMARKS.map(c => c.id));
    expect(world.every(c => c.pieces.length > 20)).toBe(true);
    expect(new Set(world.map(c => c.pieces.length)).size).toBe(5);
    for (const c of world) for (const p of c.pieces) {
      expect([...p.at, ...p.scale].every(Number.isFinite)).toBe(true);
      expect(p.scale.every(n => n > 0)).toBe(true);
    }
    const a = seeded(); const b = seeded();
    expect(Array.from({ length: 20 }, a)).toEqual(Array.from({ length: 20 }, b));
  });
  it('preserves a generous seal corridor including portrait setback and pointer bounds', () => {
    const sample = { x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0 };
    for (let i = 0; i <= 1000; i++) {
      const p = sampleCamera(i / 1000, sample);
      if (p.y > sealHeight(SEAL.outer) - SEAL.thickness - 1 && p.y < SEAL.y + 1) {
        for (const setback of [0, 10]) {
          expect(Math.hypot(Math.abs(p.x) + .35, p.z + setback - SEAL.z) + 1).toBeLessThan(SEAL.inner);
        }
      }
    }
  });
  it('keeps all authored landmark bounds clear of the camera and its near plane', () => {
    const up = new Vector3(0, 1, 0); const delta = new Vector3();
    const boxes = makeWorld().flatMap(chapter => chapter.pieces).map(piece => {
      const object = new Object3D();
      object.position.set(...piece.at); object.scale.set(...piece.scale); object.rotation.set(...(piece.rotation ?? [0, 0, 0]));
      if (piece.end) {
        delta.set(...piece.end).sub(object.position);
        object.position.addScaledVector(delta, .5); object.scale.y = delta.length();
        object.quaternion.setFromUnitVectors(up, delta.normalize());
      }
      object.updateMatrix();
      const half = piece.shape === 'box' ? new Vector3(.5, .5, .5) : piece.shape === 'column' || piece.shape === 'cone' || piece.shape === 'blade' ? new Vector3(1, .5, 1) : piece.shape === 'ring' ? new Vector3(1.02, 1.02, .02) : new Vector3(1, 1, 1);
      return new Box3(half.clone().negate(), half).applyMatrix4(object.matrix).expandByScalar(.5);
    });
    const sample = { x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0 }; const point = new Vector3();
    for (let i = 0; i <= 1000; i++) {
      sampleCamera(i / 1000, sample);
      for (const setback of [0, 5, 10]) for (const offset of [-.35, .35]) {
        point.set(sample.x + offset, sample.y, sample.z + setback);
        expect(boxes.some(box => box.containsPoint(point))).toBe(false);
      }
    }
  });
  it('interpolates atmosphere continuously, reversibly and removes crimson at the throne', () => {
    const sample = () => ({ from: 0, to: 1, blend: 0, red: 0, ending: 0 });
    const samples = Array.from({ length: 1001 }, (_, i) => sampleAtmosphere(i / 1000, sample()));
    for (let i = 1000; i >= 0; i--) {
      expect(sampleAtmosphere(i / 1000, sample())).toEqual(samples[i]);
      expect(samples[i].blend).toBeGreaterThanOrEqual(0);
      expect(samples[i].blend).toBeLessThanOrEqual(1);
      if (i) expect(Math.abs(samples[i].red - samples[i - 1].red)).toBeLessThan(.02);
    }
    expect(samples[1000].red).toBe(0);
    expect(samples[1000].ending).toBe(1);
    expect(samples[0].ending).toBe(0);
  });
});
