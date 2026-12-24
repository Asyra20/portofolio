'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { AmbientLight, DirectionalLight, BoxGeometry, BufferGeometry, Color, ConeGeometry, CylinderGeometry, Fog, InstancedMesh, MeshStandardMaterial, Object3D, SphereGeometry, TorusGeometry, Vector3 } from 'three';
import type { JourneyController } from '@/lib/journey/controller';
import { sampleAtmosphere } from '@/lib/journey/world';
import { corruptionState, sampleCorruption } from '@/lib/journey/corruption';
import RitualCorruption from '../effects/ritual-corruption';
import SacredFracture from '../effects/sacred-fracture';
import { makeWorld, type Piece, type Shape, type Surface } from './layout';

function createResources() {
  const geometries = {
    box: new BoxGeometry(1, 1, 1), column: new CylinderGeometry(.8, 1, 1, 10),
    cone: new ConeGeometry(1, 1, 6), orb: new SphereGeometry(1, 16, 12),
    ring: new TorusGeometry(1, .018, 6, 64, Math.PI * 1.84),
  };
  const material = (color: string, emissive = '#000000', emissiveIntensity = 0) => new MeshStandardMaterial({ color, roughness: .83, metalness: .16, emissive, emissiveIntensity });
  const materials = {
    stone: material('#657088'), pale: material('#aaa8a3'), bark: material('#807c91'),
    leaf: material('#aabec7'), gold: material('#b3a483', '#b8a27c', .22),
    ink: material('#252436'), red: material('#642631', '#b31e3e', .65),
    silver: material('#c8d2df', '#c8d2df', .65),
  };
  return { geometries, materials };
}
type Resources = ReturnType<typeof createResources>;
function setFogRange(fog: Fog, oppression: number) { fog.far = 105 - oppression * 22; }
function setEmission(material: MeshStandardMaterial, intensity: number) {
  material.emissiveIntensity = intensity;
}

function Batch({ pieces, geometry, material }: { pieces: Piece[]; geometry: BufferGeometry; material: MeshStandardMaterial }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current!; const object = new Object3D(); const up = new Vector3(0, 1, 0); const delta = new Vector3();
    pieces.forEach((piece, i) => {
      object.position.set(...piece.at); object.scale.set(...piece.scale); object.rotation.set(...(piece.rotation ?? [0, 0, 0]));
      if (piece.end) {
        delta.set(...piece.end).sub(object.position);
        object.position.addScaledVector(delta, .5); object.scale.y = delta.length();
        object.quaternion.setFromUnitVectors(up, delta.normalize());
      }
      object.updateMatrix(); mesh.setMatrixAt(i, object.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true; mesh.computeBoundingSphere(); mesh.computeBoundingBox();
    // Shared geometry/materials belong to the world; instance buffers belong here.
    return () => mesh.dispose();
  }, [pieces]);
  return <instancedMesh ref={ref} args={[geometry, material, pieces.length]} dispose={null} />;
}

function Chapter({ id, pieces, resources }: { id: string; pieces: Piece[]; resources: Resources }) {
  const batches = useMemo(() => {
    const grouped = new Map<string, { shape: Shape; surface: Surface; pieces: Piece[] }>();
    for (const piece of pieces) {
      const key = `${piece.shape}-${piece.surface}`;
      if (!grouped.has(key)) grouped.set(key, { shape: piece.shape, surface: piece.surface, pieces: [] });
      grouped.get(key)!.pieces.push(piece);
    }
    return [...grouped.entries()];
  }, [pieces]);
  return <group name={`chapter-${id}`}>
    {batches.map(([key, batch]) => <Batch key={key} pieces={batch.pieces} geometry={resources.geometries[batch.shape]} material={resources.materials[batch.surface]} />)}
  </group>;
}

const PALETTES = ['#101b32', '#11182b', '#222337', '#130c1a', '#090b16'].map(color => new Color(color));

export default function GrayboxWorld({ journey, diagnostics }: { journey: JourneyController; diagnostics: boolean }) {
  const resources = useMemo(() => createResources(), []);
  const chapters = useMemo(() => makeWorld(), []);
  const { gl } = useThree();
  const corruption = useRef(corruptionState());
  const ambient = useRef<AmbientLight>(null);
  const moonlight = useRef<DirectionalLight>(null);
  const sample = useRef({ from: 0, to: 1, blend: 0, red: 0, ending: 0 });
  const background = useMemo(() => new Color(), []);
  const fog = useMemo(() => new Fog('#101b32', 32, 105), []);
  useEffect(() => {
    if (diagnostics) gl.domElement.setAttribute('data-landmarks', chapters.map(chapter => chapter.id).join(','));
    return () => { gl.domElement.removeAttribute('data-landmarks'); };
  }, [chapters, diagnostics, gl]);
  useEffect(() => () => {
    Object.values(resources.geometries).forEach(geometry => geometry.dispose());
    Object.values(resources.materials).forEach(material => material.dispose());
  }, [resources]);
  useFrame(() => {
    const decay = sampleCorruption(journey.displayed, corruption.current);
    if (ambient.current) ambient.current.intensity = .85 - decay.oppression * .55;
    if (moonlight.current) moonlight.current.intensity = 2.5 - decay.oppression * 1.7;
    setFogRange(fog, decay.oppression);
    const state = sampleAtmosphere(journey.displayed, sample.current);
    background.copy(PALETTES[state.from]).lerp(PALETTES[state.to], state.blend);
    fog.color.copy(background);
    setEmission(resources.materials.red, .08 + state.red * .8);
    if (diagnostics) gl.domElement.setAttribute('data-ending', state.ending.toFixed(3));
  }, -1);
  return <>
    <primitive object={background} attach="background" />
    <primitive object={fog} attach="fog" />
    <ambientLight ref={ambient} intensity={.85} color="#aebbd6" />
    <directionalLight ref={moonlight} position={[10, 45, 22]} intensity={2.5} color="#d3dfff" />
    <directionalLight position={[-18, 65, -30]} intensity={1.6} color="#a8a2ce" />
    <group dispose={null}>
      {chapters.map(chapter => chapter.id === 'ritual'
        ? <RitualCorruption key={chapter.id} pieces={chapter.pieces} geometries={resources.geometries} journey={journey} diagnostics={diagnostics} />
        : <Chapter key={chapter.id} {...chapter} resources={resources} />)}
      <SacredFracture journey={journey} diagnostics={diagnostics} />
    </group>
  </>;
}
