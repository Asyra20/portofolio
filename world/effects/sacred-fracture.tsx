'use client';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BufferGeometry, Float32BufferAttribute, Group, MeshStandardMaterial, PointsMaterial, ShaderMaterial, TorusGeometry, DoubleSide, PointLight } from 'three';
import { pieceTransform, sampleFracture, sealPieces, type FractureState } from '@/lib/journey/fracture';
import { SEAL, seeded } from '@/lib/journey/world';
import type { JourneyController } from '@/lib/journey/controller';
import { sealPieceGeometry } from './seal-geometry';

const vertex = `attribute float aWall; attribute float aSeam;
varying vec3 vLocal; varying vec3 vNormal; varying float vWall; varying float vSeam;
void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vWall=aWall; vSeam=aSeam;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const fragment = `uniform float activation; uniform float failure; uniform float light;
varying vec3 vLocal; varying vec3 vNormal; varying float vWall; varying float vSeam;
void main(){
 vec2 p=vLocal.xz-vec2(0.0,17.0); float r=length(p); float a=atan(p.y,p.x);
 float ring=1.0-smoothstep(.035,.10,abs(sin(r*.84)));
 float broken=step(.22,fract(a*1.4324+r*.025));
 float stroke=(1.0-smoothstep(.015,.045,abs(sin(a*21.0+r*.18))))*step(.72,fract(r*.34));
 float glyph=max(ring*broken,stroke)*activation*(1.0-.72*failure);
 float grain=sin(p.x*.8+sin(p.y*.7))*sin(p.y*1.3)*.018;
 float shade=.30+.45*abs(dot(normalize(vNormal),normalize(vec3(.3,.6,1.0))));
 vec3 stone=vec3(.16,.20,.29)*(shade+grain);
 vec3 inscription=vec3(.64,.51,.30)*glyph;
 float depth=36.0-r*r*.003-vLocal.y;
 float rim=1.0-smoothstep(.035,.16,min(abs(depth),abs(1.4-depth)));
 vec3 edge=vec3(.12,.075,.10)*shade+vec3(.64,.48,.30)*rim*(.08+light*.75);
 float bevel=abs(depth-.7);
 edge *= .58+.32*smoothstep(.12,.65,bevel)+.1*sin(depth*32.+a*12.);
 edge += vec3(1.,.69,.38)*light*exp(-14.*abs(bevel-.53));
 stone *= .78+.16*cos(r*3.36)+.06*sin(42.*a);
 vec3 color=mix(stone+inscription,edge,vWall);
 color+=vec3(.55,.055,.09)*(1.0-smoothstep(.004,.021,vSeam))*activation*(1.0-vWall);
 color+=vec3(.10,.008,.02)*failure*vWall;
 gl_FragColor=vec4(color,1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;

function resources(low: boolean) {
  const pieces = sealPieces();
  const material = new ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, side: DoubleSide,
    uniforms: { activation: { value: 0 }, failure: { value: 0 }, light: { value: 0 } } });
  const ring = new TorusGeometry(1, .012, 6, low ? 64 : 128, Math.PI * 1.85);
  const metal = new MeshStandardMaterial({ color: '#9b927d', emissive: '#b6a37c', emissiveIntensity: .1, roughness: .6, metalness: .35 });
  const random = seeded(47032); const points = new Float32Array((low ? 40 : 120) * 3);
  for (let i = 0; i < points.length; i += 3) {
    const a = random() * Math.PI * 2; const r = 13 + random() * 20;
    points[i] = Math.cos(a) * r; points[i + 1] = SEAL.y - 2 + random() * 10; points[i + 2] = SEAL.z + Math.sin(a) * r;
  }
  const dust = new BufferGeometry(); dust.setAttribute('position', new Float32BufferAttribute(points, 3));
  const dustMaterial = new PointsMaterial({ color: '#dbbda4', size: .09, transparent: true, opacity: 0, depthWrite: false, sizeAttenuation: true });
  return { pieces, geometries: pieces.map(piece => sealPieceGeometry(piece, low)), material, ring, metal, dust, dustMaterial };
}
function updateMaterials(r: ReturnType<typeof resources>, state: FractureState) {
  r.material.uniforms.activation.value = state.activation;
  r.material.uniforms.failure.value = state.failure;
  r.material.uniforms.light.value = state.light;
  r.metal.emissiveIntensity = .05 + state.activation * .35 + state.light * .5;
  r.dustMaterial.opacity = state.light * .65;
}

export default function SacredFracture({ journey, diagnostics }: { journey: JourneyController; diagnostics: boolean }) {
  const [low] = useState(() => new URLSearchParams(window.location.search).get('quality') === 'low' || window.innerWidth < 600);
  const r = useMemo(() => resources(low), [low]);
  const groups = useRef<(Group | null)[]>([]); const rings = useRef<(Group | null)[]>([]);
  const dust = useRef<Group>(null);
  const backlight = useRef<PointLight>(null); const crimson = useRef<PointLight>(null);
  const state = useRef<FractureState>({ activation: 0, failure: 0, opening: 0, light: 0, glance: 0 });
  const transform = useRef({ x: 0, y: 0, z: 0 }); const { gl } = useThree();
  useEffect(() => () => {
    r.geometries.forEach(g => g.dispose()); r.material.dispose(); r.ring.dispose(); r.metal.dispose(); r.dust.dispose(); r.dustMaterial.dispose();
  }, [r]);
  useFrame(() => {
    const s = sampleFracture(journey.displayed, state.current);
    updateMaterials(r, s);
    r.pieces.forEach((piece, i) => {
      const t = pieceTransform(piece, s.opening, transform.current);
      groups.current[i]?.position.set(t.x, t.y, t.z);
    });
    rings.current.forEach((ring, i) => {
      if (ring) { ring.rotation.set(-Math.PI / 2 + s.failure * (i - 1) * .18, s.failure * (i - 1) * .12, s.activation * (i % 2 ? -.12 : .12)); ring.position.y = SEAL.y + .2 + i * .4 + s.opening * i; }
    });
    if (dust.current) dust.current.position.y = s.opening * 2;
    if (backlight.current) backlight.current.intensity = s.light * 160;
    if (crimson.current) crimson.current.intensity = s.light * 50;
    if (diagnostics) {
      gl.domElement.setAttribute('data-fracture', JSON.stringify(s));
      gl.domElement.setAttribute('data-quality', low ? 'low' : 'standard');
      gl.domElement.setAttribute('data-render-cost', JSON.stringify({ draws: gl.info.render.calls, triangles: gl.info.render.triangles, geometries: gl.info.memory.geometries, textures: gl.info.memory.textures }));
    }
  }, -1);
  return <group name="sacred-sky-fracture" dispose={null}>
    {r.pieces.map((piece, i) => <group key={piece.id} ref={el => { groups.current[i] = el; }}><mesh geometry={r.geometries[i]} material={r.material} /></group>)}
    {[14, 23, 34].map((radius, i) => <group key={radius} ref={el => { rings.current[i] = el; }} position={[0, SEAL.y, SEAL.z]} rotation={[-Math.PI / 2, 0, 0]}><mesh geometry={r.ring} material={r.metal} scale={radius} /></group>)}
    <group ref={dust}><points geometry={r.dust} material={r.dustMaterial} /></group>
    <pointLight ref={backlight} position={[0, 40, 7]} color="#ffe6c8" intensity={0} distance={45} decay={2} />
    <pointLight ref={crimson} position={[-10, 39, 15]} color="#b92748" intensity={0} distance={30} decay={2} />
  </group>;
}
