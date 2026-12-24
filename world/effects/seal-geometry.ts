import { BufferGeometry, Float32BufferAttribute } from 'three';
import { SEAL, sealHeight } from '../../lib/journey/world';
import { splitRadius, type SealPiece } from '../../lib/journey/fracture';

// Independent triangles give the thick side walls crisp normals and a separate
// shader channel. Adjacent pieces share exact boundaries when reconstructed.
export function sealPieceGeometry(piece: SealPiece, low = false) {
  const positions: number[] = []; const surfaces: number[] = []; const seams: number[] = [];
  const angular = low ? 5 : 10; const radial = low ? 2 : 4;
  type Point = [number, number, number];
  const at = (a: number, r: number, bottom = false): Point => {
    const angle = piece.a0 + (piece.a1 - piece.a0) * a;
    const seam = splitRadius(angle);
    const radius = piece.inner ? r * seam : seam + (SEAL.outer - seam) * r;
    return [Math.cos(angle) * radius, sealHeight(radius) - (bottom ? SEAL.thickness : 0), SEAL.z + Math.sin(angle) * radius];
  };
  const quad = (a: Point, b: Point, c: Point, d: Point, wall: number) => {
    for (const point of [a, b, c, a, c, d]) {
      positions.push(...point); surfaces.push(wall);
      let angle = Math.atan2(point[2] - SEAL.z, point[0]);
      if (angle < piece.a0 - .00001) angle += Math.PI * 2;
      const radialDistance = Math.hypot(point[0], point[2] - SEAL.z);
      const seam = splitRadius(angle);
      const r = piece.inner ? radialDistance / seam : (radialDistance - seam) / (SEAL.outer - seam);
      const t = (angle - piece.a0) / (piece.a1 - piece.a0);
      seams.push(Math.max(0, Math.min(t, 1 - t, r, 1 - r)));
    }
  };
  for (let a = 0; a < angular; a++) {
    const a0 = a / angular; const a1 = (a + 1) / angular;
    for (let r = 0; r < radial; r++) {
      const r0 = r / radial; const r1 = (r + 1) / radial;
      quad(at(a0, r0), at(a1, r0), at(a1, r1), at(a0, r1), 0);
      quad(at(a0, r0, true), at(a0, r1, true), at(a1, r1, true), at(a1, r0, true), 0);
    }
    quad(at(a0, 1), at(a1, 1), at(a1, 1, true), at(a0, 1, true), 1);
    if (!piece.inner) quad(at(a0, 0), at(a0, 0, true), at(a1, 0, true), at(a1, 0), 1);
  }
  for (let r = 0; r < radial; r++) {
    const r0 = r / radial; const r1 = (r + 1) / radial;
    quad(at(0, r0), at(0, r1), at(0, r1, true), at(0, r0, true), 1);
    quad(at(1, r0), at(1, r0, true), at(1, r1, true), at(1, r1), 1);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('aWall', new Float32BufferAttribute(surfaces, 1));
  geometry.setAttribute('aSeam', new Float32BufferAttribute(seams, 1));
  geometry.computeVertexNormals(); geometry.computeBoundingBox(); geometry.computeBoundingSphere();
  return geometry;
}
