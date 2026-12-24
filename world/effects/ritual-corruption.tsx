'use client';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BoxGeometry, BufferGeometry, Color, InstancedMesh, Object3D, PointLight, ShaderMaterial, TorusGeometry, Vector3 } from 'three';
import type { JourneyController } from '@/lib/journey/controller';
import { altarShards, corruptionState, sampleCorruption, shardTransform, type CorruptionState } from '@/lib/journey/corruption';
import type { Piece, Shape } from '../chapters/layout';

const vertex = `varying vec3 vWorld; varying vec3 vNormal; varying float vDepth;
uniform float distortion;
void main(){
 vec4 local=instanceMatrix*vec4(position,1.0);
 vec4 world=modelMatrix*local;
 world.x+=distortion*.48*sin(world.y*.31+sin(world.x*.27));
 vWorld=world.xyz;
 vNormal=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
 vec4 view=viewMatrix*world; vDepth=-view.z;
 gl_Position=projectionMatrix*view;
}`;
const fragment = `varying vec3 vWorld; varying vec3 vNormal; varying float vDepth;
uniform vec3 base; uniform float shadow; uniform float leakage; uniform float decay; uniform float symbol; uniform float oppression;
void main(){
 // Branching veins live in architectural coordinates, never in screen UVs.
 float y=vWorld.y; float x=vWorld.x+vWorld.z*.37;
 float trunk=abs(sin(x*1.25+sin(y*.65)*.65));
 float branch=abs(sin(x*2.5+y*.85+sin(y*.4)));
 float veins=1.0-smoothstep(.09,.27,min(trunk,branch+.06));
 float growth=1.0-smoothstep(shadow*24.0-1.0,shadow*24.0+1.0,mod(y-(y<35.0?22.0:42.0),24.0));
 growth*=smoothstep(0.0,.03,shadow);
 float stain=veins*growth;
 float seam=(1.0-smoothstep(.012,.045,trunk))*growth;
 float lit=.34+.66*abs(dot(normalize(vNormal),normalize(vec3(.3,.6,1.0))));
 vec3 color=mix(base,vec3(.008,.006,.015),stain*.93)*lit*(1.0-oppression*.48);
 color+=vec3(.8,.012,.035)*seam*leakage*1.4;
 float inscription=(1.0-smoothstep(.05,.16,abs(sin(y*2.8+x*.3))))*(1.0-decay*.92);
 color+=symbol*(vec3(.48,.36,.18)*inscription+vec3(.32,.008,.025)*leakage);
 color=mix(color,vec3(.025,.019,.042),smoothstep(42.0,115.0,vDepth));
 gl_FragColor=vec4(color,1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
function material(color: string, symbol = 0) {
  return new ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms: {
    base: { value: new Color(color) }, shadow: { value: 0 }, leakage: { value: 0 }, decay: { value: 0 },
    distortion: { value: 0 }, oppression: { value: 0 }, symbol: { value: symbol },
  } });
}
function setUniforms(materials: ShaderMaterial[], s: CorruptionState, reduced: boolean) {
  for (const m of materials) {
    m.uniforms.shadow.value=s.shadow; m.uniforms.leakage.value=s.leakage;
    m.uniforms.decay.value=s.decay; m.uniforms.distortion.value=s.distortion*(reduced ? .3 : 1);
    m.uniforms.oppression.value=s.oppression;
  }
}
function RitualBatch({ pieces, geometry, material, journey }: { pieces: Piece[]; geometry: BufferGeometry; material: ShaderMaterial; journey: JourneyController }) {
  const ref=useRef<InstancedMesh>(null);
  const previous = useRef(NaN);
  const scratch=useMemo(()=>({ object:new Object3D(), delta:new Vector3(), up:new Vector3(0,1,0), state:corruptionState() }),[]);
  useEffect(()=>{ const mesh=ref.current!; return ()=>mesh.dispose(); },[]);
  useFrame(()=>{
    if (previous.current === journey.displayed) return;
    previous.current = journey.displayed;
    const mesh=ref.current!; const {object,delta,up,state}=scratch;
    sampleCorruption(journey.displayed,state);
    pieces.forEach((piece,i)=>{
      object.position.set(...piece.at); object.scale.set(...piece.scale); object.rotation.set(...(piece.rotation??[0,0,0]));
      if(piece.end){delta.set(...piece.end).sub(object.position);object.position.addScaledVector(delta,.5);object.scale.y=delta.length();object.quaternion.setFromUnitVectors(up,delta.normalize());}
      // Existing detached stones join one bounded rising field. Structural beams stay rooted.
      if(piece.shape==='box' && piece.scale[0]<2 && piece.surface==='stone') {
        object.position.x+=state.fragmentation*Math.sin(piece.at[1]*.3)*.8;
        object.position.y+=state.fragmentation*1.6;
        object.rotation.z+=state.fragmentation*.3;
      }
      if(piece.surface==='red') {
        object.position.x+=state.decay*(piece.at[0]+4)*.14;
        object.position.y+=state.decay*Math.sin(i*2.4)*.7;
        object.rotation.z+=state.decay*.25;
      }
      object.updateMatrix();mesh.setMatrixAt(i,object.matrix);
    });
    mesh.instanceMatrix.needsUpdate=true;
  },-1);
  return <instancedMesh ref={ref} args={[geometry,material,pieces.length]} frustumCulled={false} dispose={null}/>;
}
export default function RitualCorruption({ pieces, geometries, journey, diagnostics }: { pieces: Piece[]; geometries: Record<Shape,BufferGeometry>; journey: JourneyController; diagnostics: boolean }) {
  const [low]=useState(()=>window.innerWidth<600||new URLSearchParams(window.location.search).get('quality')==='low');
  const r=useMemo(()=>({ stone:material('#697084'), ink:material('#30293e'), glyph:material('#806e68',1), box:new BoxGeometry(1,.7,.7), arc:new TorusGeometry(4.7,.09,low?4:6,low?4:8,Math.PI*2/24*.91), shards:altarShards(), object:new Object3D(), transform:{x:0,y:0,z:0,rotation:0}, state:corruptionState() }),[low]);
  const materials=useMemo(()=>[r.stone,r.ink,r.glyph],[r]);
  const batches=useMemo(()=>{
    const map=new Map<string,{shape:Shape; ink:boolean; glyph:boolean; pieces:Piece[]}>();
    for(const piece of pieces){
      if(piece.surface==='red'&&piece.shape==='ring')continue;
      if(piece.shape==='box'&&piece.at[0]===-4&&piece.at[1]===47)continue;
      const key=piece.shape+piece.surface;
      if(!map.has(key))map.set(key,{shape:piece.shape,ink:piece.surface==='ink',glyph:piece.surface==='red',pieces:[]});
      map.get(key)!.pieces.push(piece);
    }
    return [...map.values()];
  },[pieces]);
  const shards=useRef<InstancedMesh>(null);const arcs=useRef<InstancedMesh>(null);const light=useRef<PointLight>(null);
  const {gl}=useThree();
  useEffect(()=>{const a=shards.current!,b=arcs.current!;return()=>{a.dispose();b.dispose();r.box.dispose();r.arc.dispose();r.stone.dispose();r.ink.dispose();r.glyph.dispose();};},[r]);
  useFrame(()=>{
    const s=sampleCorruption(journey.displayed,r.state);
    setUniforms(materials,s,journey.reduced);
    r.shards.forEach((shard,i)=>{
      const t=shardTransform(shard,s.fragmentation,r.transform);r.object.position.set(t.x,t.y,t.z);r.object.rotation.set(t.rotation*.4,t.rotation,t.rotation*.5);r.object.scale.set(1,1,1);r.object.updateMatrix();shards.current!.setMatrixAt(i,r.object.matrix);
    });shards.current!.instanceMatrix.needsUpdate=true;
    for(let i=0;i<24;i++){
      const a=i*Math.PI*2/24;const drift=s.decay*(.3+Math.sin(i*2.4)*.15);
      r.object.position.set(-4+Math.cos(a)*drift,52+Math.sin(a)*drift,-13+s.decay*Math.sin(a*3)*.7);
      r.object.rotation.set(s.decay*Math.sin(a)*.16,s.decay*Math.cos(a)*.12,a+s.decay*Math.sin(i)*.05);r.object.scale.set(1,1,1);r.object.updateMatrix();arcs.current!.setMatrixAt(i,r.object.matrix);
    }arcs.current!.instanceMatrix.needsUpdate=true;
    if(light.current)light.current.intensity=s.leakage*130;
    if(diagnostics){gl.domElement.setAttribute('data-corruption',JSON.stringify(s));gl.domElement.setAttribute('data-corruption-tier',low?'low':'standard');gl.domElement.setAttribute('data-ritual-shards',String(r.shards.length));gl.domElement.setAttribute('data-corruption-pose',JSON.stringify(Array.from(shards.current!.instanceMatrix.array.slice(0,16))));}
  },-1);
  return <group name="chapter-ritual" dispose={null}>
    {batches.map((batch,i)=><RitualBatch key={i} pieces={batch.pieces} geometry={geometries[batch.shape]} material={batch.glyph?r.glyph:batch.ink?r.ink:r.stone} journey={journey}/>)}
    <instancedMesh ref={shards} args={[r.box,r.stone,32]} frustumCulled={false} dispose={null}/>
    <instancedMesh ref={arcs} args={[r.arc,r.glyph,24]} frustumCulled={false} dispose={null}/>
    <pointLight ref={light} position={[-4,51,-8]} color="#ba163d" intensity={0} distance={30} decay={2}/>
    {/* Small stained witnesses seed the same surface grammar before the crossing. */}
    <RitualBatch pieces={WITNESSES} geometry={geometries.box} material={r.ink} journey={journey}/>
  </group>;
}
const WITNESSES: Piece[]=[-1,1].map(side=>({shape:'box',surface:'ink',at:[side*7,24,-3.3],scale:[.5,4,.15]}));
