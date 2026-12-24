import { describe, expect, it } from 'vitest';
import { Euler, Matrix4, TorusGeometry, Triangle, Vector3 } from 'three';
import { FRACTURE_VIEWS, pieceTransform, sampleFracture, sealPieces } from '../../lib/journey/fracture';
import { sampleCamera } from '../../lib/journey/math';
import { sealPieceGeometry } from '../../world/effects/seal-geometry';

const state = () => ({ activation: 0, failure: 0, opening: 0, light: 0, glance: 0 });
describe('reversible sacred sky fracture', () => {
  it('has a closed dormant seal, gradual activation/failure, full opening before crossing', () => {
    expect(sampleFracture(FRACTURE_VIEWS.dormant, state()).opening).toBe(0);
    expect(sampleFracture(.365, state()).activation).toBeGreaterThan(.5);
    expect(sampleFracture(.4, state()).failure).toBeGreaterThan(.5);
    expect(sampleFracture(.445, state()).opening).toBe(1);
    expect(sampleFracture(.7, state()).light).toBe(0);
  });
  it('reconstructs the same seeded pieces and transforms after direct/forward/reverse travel', () => {
    expect(sealPieces()).toEqual(sealPieces());
    const pieces = sealPieces();
    const frames = Array.from({ length: 101 }, (_, i) => pieces.map(piece => pieceTransform(piece, sampleFracture(i / 100, state()).opening, { x: 0, y: 0, z: 0 })));
    for (let i = 100; i >= 0; i--) expect(pieces.map(piece => pieceTransform(piece, sampleFracture(i / 100, state()).opening, { x: 0, y: 0, z: 0 }))).toEqual(frames[i]);
  });
  it.each([false, true])('retains curved skins and 1.4-unit side walls at low=%s', low => {
    for (const piece of sealPieces()) {
      const geometry = sealPieceGeometry(piece, low);
      expect(geometry.boundingBox!.max.y - geometry.boundingBox!.min.y).toBeGreaterThan(1.4);
      const wall = geometry.getAttribute('aWall');
      expect(Array.from(wall.array).some(value => value === 1)).toBe(true);
      expect(Array.from(geometry.getAttribute('normal').array).every(Number.isFinite)).toBe(true);
      geometry.dispose();
    }
  });
  it.each([false, true])('keeps camera/near plane clear of animated triangles including portrait and pointer bounds (low=%s)', low => {
    const pieces = sealPieces().map(piece => ({ piece, geometry: sealPieceGeometry(piece, low) }));
    const camera = { x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0 }; const s = state();
    const transform = { x: 0, y: 0, z: 0 }; const point = new Vector3(); const closest = new Vector3(); const tri = new Triangle();
    let minimum = Infinity;
    for (let i = 0; i <= 500; i++) {
      const p = .30 + i / 500 * .30; sampleCamera(p, camera); sampleFracture(p, s);
      for (const { piece, geometry } of pieces) {
        pieceTransform(piece, s.opening, transform);
        for (const setback of [0, 5, 10]) for (const side of [-1, 1]) {
          point.set(camera.x + side * .35 - transform.x, camera.y + side * .15 - transform.y, camera.z + setback - transform.z);
          if (geometry.boundingBox!.distanceToPoint(point) > 1) continue;
          const positions = geometry.getAttribute('position');
          for (let j = 0; j < positions.count; j += 3) {
            tri.a.fromBufferAttribute(positions, j); tri.b.fromBufferAttribute(positions, j + 1); tri.c.fromBufferAttribute(positions, j + 2);
            tri.closestPointToPoint(point, closest); minimum = Math.min(minimum, point.distanceTo(closest));
          }
        }
      }
    }
    expect(minimum).toBeGreaterThan(.5);
    pieces.forEach(({ geometry }) => geometry.dispose());
  });
  it('looks toward the lower world after crossing and returns smoothly to the ritual', () => {
    const point = { x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0 };
    sampleCamera(.555, point); expect(point.ty).toBeCloseTo(9); expect(point.y).toBeGreaterThan(36);
    sampleCamera(.65, point); expect(Math.abs(point.ty - point.y)).toBeLessThan(1);
  });
  it('keeps tilted ritual rings outside the full portrait/pointer corridor', () => {
    const geometry = new TorusGeometry(1, .012, 6, 64, Math.PI * 1.85);
    const positions = geometry.getAttribute('position'); const point = new Vector3();
    const matrix = new Matrix4(); const rotation = new Euler(); const s = state();
    // Camera x <= 1.6+.35, z offset relative to seal <= 11 throughout route.
    // One extra unit covers tube interpolation, chord sag and the near plane.
    for (let j = 0; j <= 100; j++) {
      sampleFracture(.3 + j * .0035, s);
      for (const [i, radius] of [14, 23, 34].entries()) {
        matrix.makeRotationFromEuler(rotation.set(-Math.PI / 2 + s.failure * (i - 1) * .18, s.failure * (i - 1) * .12, s.activation * (i % 2 ? -.12 : .12)));
        for (let k = 0; k < positions.count; k++) {
          point.fromBufferAttribute(positions, k).multiplyScalar(radius).applyMatrix4(matrix);
          expect(Math.hypot(point.x, point.z)).toBeGreaterThan(Math.hypot(1.95, 11) + 1);
        }
      }
    }
    geometry.dispose();
  });
});
