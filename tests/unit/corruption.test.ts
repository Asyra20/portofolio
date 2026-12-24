import { describe, expect, it } from 'vitest';
import { altarShards, corruptionState, ritualWarp, sampleCorruption, shardTransform } from '../../lib/journey/corruption';
import { sampleCamera } from '../../lib/journey/math';
describe('ritual corruption',()=>{
  it('stages subtle anomalies, full damage and the silent ending',()=>{
    const s=corruptionState(); sampleCorruption(.2,s);expect(s.shadow).toBe(0);
    sampleCorruption(.39,s);expect(s.shadow).toBeGreaterThan(0);expect(s.shadow).toBeLessThan(.12);expect(s.fragmentation).toBe(0);
    sampleCorruption(.77,s);expect(s.shadow).toBeCloseTo(1);expect(s.leakage).toBeGreaterThan(.9);
    sampleCorruption(.94,s);expect(s.leakage).toBe(0);expect(s.oppression).toBe(0);expect(s.silence).toBe(1);
  });
  it('bounds all channels through overscroll and continuous transitions',()=>{
    let previous=sampleCorruption(-.1,corruptionState());
    for(let i=-99;i<=1100;i++) {const s=sampleCorruption(i/1000,corruptionState());for(const key of Object.keys(s) as (keyof typeof s)[]){expect(s[key]).toBeGreaterThanOrEqual(0);expect(s[key]).toBeLessThanOrEqual(1);expect(Math.abs(s[key]-previous[key])).toBeLessThan(.02);}previous=s;}
  });
  it('reconstructs identical states and seeded shard transforms from either direction',()=>{
    expect(altarShards()).toEqual(altarShards());const s=corruptionState();
    for(const p of [.72,.4,1,.6,.72])sampleCorruption(p,s);
    expect(s).toEqual(sampleCorruption(.72,corruptionState()));
    const shard=altarShards()[7];const out={x:0,y:0,z:0,rotation:0};
    shardTransform(shard,1,out);shardTransform(shard,0,out);expect(out).toEqual({x:shard.x,y:shard.y,z:shard.z,rotation:0});
  });
  it('tiles the source altar volume and freezes damage before the final chamber',()=>{
    const shards=altarShards();expect(shards).toHaveLength(32);
    expect(new Set(shards.map(s=>`${s.x},${s.y},${s.z}`)).size).toBe(32);
    expect(sampleCorruption(.92,corruptionState())).toEqual(sampleCorruption(1,corruptionState()));
  });
  it('keeps fragment and deformation envelopes behind the camera corridor',()=>{
    const camera={x:0,y:0,z:0,tx:0,ty:0,tz:0};const s=corruptionState();const out={x:0,y:0,z:0,rotation:0};
    for(let i=0;i<=100;i++){const p=.54+i*.0046;sampleCamera(p,camera);sampleCorruption(p,s);
      for(const shard of altarShards()){shardTransform(shard,s.fragmentation,out);expect(Math.abs(ritualWarp(out.x,out.y,s.distortion))).toBeLessThanOrEqual(.48);expect(camera.z-out.z).toBeGreaterThan(3);}
    }
  });
});
