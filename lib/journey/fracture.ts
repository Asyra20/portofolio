import { sealLookBack, smoothstep } from './math';
import { seeded } from './world';

export const FRACTURE_VIEWS = { dormant: .32, awakening: .365, failure: .40, rupture: .445, crossing: .48, below: .555 } as const;
export type FractureState = { activation: number; failure: number; opening: number; light: number; glance: number };
export function sampleFracture(p: number, out: FractureState) {
  out.activation = smoothstep((p - .33) / .045);
  out.failure = smoothstep((p - .375) / .045);
  out.opening = smoothstep((p - .395) / .05);
  out.light = smoothstep((p - .38) / .055) * (1 - smoothstep((p - .55) / .10));
  out.glance = sealLookBack(p);
  return out;
}
export type SealPiece = { id: number; a0: number; a1: number; inner: boolean; travel: number; lift: number };
export function sealPieces(): SealPiece[] {
  const random = seeded(47031);
  const widths = Array.from({ length: 12 }, () => .8 + random() * .4);
  const total = widths.reduce((a, b) => a + b, 0);
  let angle = 0;
  const pieces: SealPiece[] = [];
  for (let i = 0; i < 12; i++) {
    const next = angle + widths[i] / total * Math.PI * 2;
    for (const inner of [true, false]) pieces.push({ id: pieces.length, a0: angle, a1: next, inner, travel: inner ? 14 + random() * 2 : 6 + random() * 3, lift: (random() - .5) * 5 });
    angle = next;
  }
  return pieces;
}
export function splitRadius(angle: number) { return 12 + Math.sin(angle * 3) * .7; }
export type PieceTransform = { x: number; y: number; z: number };
export function pieceTransform(piece: SealPiece, opening: number, out: PieceTransform) {
  const angle = (piece.a0 + piece.a1) * .5;
  out.x = Math.cos(angle) * piece.travel * opening;
  out.z = Math.sin(angle) * piece.travel * opening;
  out.y = piece.lift * opening * opening;
  return out;
}
