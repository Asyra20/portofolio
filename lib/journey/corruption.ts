import { smoothstep } from './math';
import { seeded } from './world';

export type CorruptionState = { shadow: number; decay: number; leakage: number; fragmentation: number; distortion: number; oppression: number; silence: number };
export function corruptionState(): CorruptionState { return { shadow: 0, decay: 0, leakage: 0, fragmentation: 0, distortion: 0, oppression: 0, silence: 0 }; }
export function sampleCorruption(p: number, out: CorruptionState) {
  const warning = smoothstep((p - .28) / .20) * .12;
  const damage = smoothstep((p - .54) / .23);
  const quiet = smoothstep((p - .78) / .14);
  out.shadow = warning + damage * .88;
  out.decay = smoothstep((p - .57) / .20);
  out.fragmentation = smoothstep((p - .60) / .20);
  out.distortion = smoothstep((p - .56) / .22);
  out.leakage = (warning + damage * .88) * (1 - quiet);
  out.oppression = damage * (1 - quiet);
  out.silence = quiet;
  return out;
}
export type RitualShard = { x: number; y: number; z: number; phase: number };
export function altarShards(): RitualShard[] {
  const random = seeded(51021); const result: RitualShard[] = [];
  for (let y = 0; y < 2; y++) for (let x = 0; x < 4; x++) for (let z = 0; z < 4; z++)
    result.push({ x: -5.5 + x, y: 46.65 + y * .7, z: -12.05 + z * .7, phase: random() * Math.PI * 2 });
  return result;
}
export type RitualTransform = { x: number; y: number; z: number; rotation: number };
// Outward fan and shared rising curl; no accumulated time or random frame noise.
export function shardTransform(shard: RitualShard, amount: number, out: RitualTransform) {
  const a = amount * .65;
  const x = shard.x + 4; const z = shard.z + 11;
  out.x = -4 + (x * Math.cos(a) - z * Math.sin(a)) * (1 + amount * 1.5);
  out.z = -11 + (x * Math.sin(a) + z * Math.cos(a)) * (1 + amount * 1.5);
  out.y = shard.y + amount * (1.2 + Math.sin(shard.phase) * .7);
  out.rotation = amount === 0 ? 0 : amount * Math.sin(shard.phase) * .5;
  return out;
}
export function ritualWarp(x: number, y: number, amount: number) {
  return amount * .48 * Math.sin(y * .31 + Math.sin(x * .27));
}
