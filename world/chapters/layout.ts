import { seeded } from '../../lib/journey/world';

export type Vec3 = [number, number, number];
export type Shape = 'box' | 'column' | 'cone' | 'orb' | 'ring';
export type Surface = 'stone' | 'pale' | 'bark' | 'leaf' | 'gold' | 'ink' | 'red' | 'silver';
export type Piece = { shape: Shape; surface: Surface; at: Vec3; scale: Vec3; rotation?: Vec3; end?: Vec3 };
export type ChapterLayout = { id: string; pieces: Piece[] };

// All transforms are world-space: chapter groups never move/remount the world.
export function makeWorld(): ChapterLayout[] {
  const random = seeded();
  let pieces: Piece[] = [];
  const chapters: ChapterLayout[] = [];
  const chapter = (id: string) => { pieces = []; chapters.push({ id, pieces }); };
  const add = (shape: Shape, surface: Surface, at: Vec3, scale: Vec3, rotation?: Vec3) => pieces.push({ shape, surface, at, scale, rotation });
  const beam = (a: Vec3, b: Vec3, width: number, surface: Surface = 'stone') => pieces.push({ shape: 'column', surface, at: a, end: b, scale: [width, 1, width] });
  const arch = (x: number, y: number, z: number, w: number, h: number, surface: Surface = 'stone') => {
    for (const side of [-1, 1]) {
      add('column', surface, [x + side * w, y + h * .32, z], [.55, h * .64, .55]);
      add('box', surface, [x + side * w, y, z], [1.7, .7, 1.7]);
      let a: Vec3 = [x + side * w, y + h * .64, z];
      for (let j = 1; j <= 6; j++) {
        const t = j / 6;
        const b: Vec3 = [x + side * w * (1 - t * t), y + h * (.64 + .36 * t), z];
        beam(a, b, .32, surface); a = b;
      }
      add('cone', surface, [x + side * w, y + h * .75, z], [.75, 2.3, .75]);
    }
  };
  const glyph = (x: number, y: number, z: number, r: number, surface: Surface = 'gold') => {
    add('ring', surface, [x, y, z], [r, r, r]);
    add('ring', surface, [x, y, z - .12], [r * .79, r * .79, r * .79], [0, 0, 1.1]);
    for (let i = 0; i < 9; i++) {
      const a = i * Math.PI * 2 / 9;
      add('box', surface, [x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9, z], [.045, r * .15, .06], [0, 0, a - .5]);
    }
  };

  chapter('garden');
  add('box', 'ink', [0, -.65, -12], [70, 1, 65]);
  add('orb', 'silver', [0, 13, -53], [8.5, 8.5, 1.7]);
  // Twisted trunk, asymmetrical branching, open ivory canopy, visible roots.
  const trunk: Vec3[] = [[0, 0, -5], [-.65, 3, -5], [.3, 6, -5.3], [-.1, 9, -5], [1, 12.5, -6]];
  for (let i = 1; i < trunk.length; i++) beam(trunk[i - 1], trunk[i], 1.35 - i * .22, 'bark');
  for (let i = 0; i < 11; i++) {
    const angle = i * 2.4; const height = 5 + i * .57;
    const reach = 3.6 + random() * 3.3;
    const start: Vec3 = [0, height, -5];
    const fork: Vec3 = [Math.cos(angle) * reach * .55, height + 2, -5 + Math.sin(angle) * 2.6];
    const tip: Vec3 = [Math.cos(angle) * reach, height + 3.1, -5 + Math.sin(angle) * 4];
    beam(start, fork, .27, 'bark'); beam(fork, tip, .14, 'bark');
    for (let j = 0; j < 7; j++) {
      const x = tip[0] + (random() - .5) * 3; const y = tip[1] + (random() - .5) * 1.6; const z = tip[2] + (random() - .5) * 2.5;
      add('orb', 'leaf', [x, y, z], [.6 + random() * .6, .16 + random() * .15, .5 + random() * .6]);
    }
    beam([0, .5, -5], [Math.cos(angle) * 4, .05, -5 + Math.sin(angle) * 3], .28, 'bark');
  }
  for (let i = 0; i < 520; i++) {
    const x = (random() - .5) * 36; const z = random() * 34 - 17;
    if (Math.abs(x) < 2.4 && z > -3) continue; // Quiet path beneath camera.
    const h = .35 + random() * .65;
    add('cone', 'leaf', [x, h / 2, z], [.055, h, .08], [0, random() * 6, (random() - .5) * .4]);
    if (i % 8 === 0) add('orb', 'silver', [x, h, z], [.13, .045, .13]);
  }
  for (const side of [-1, 1]) {
    add('box', 'stone', [side * 5, .4, 2], [1.2, 2, .8], [.2, side * .3, side * .2]);
    for (let i = 0; i < 4; i++) arch(side * (10 + i * 5), 0, -24 - i * 7, 2, 9 + i * 2, 'ink');
  }
  add('ring', 'gold', [0, .1, -5], [4.8, 4.8, 4.8], [-Math.PI / 2, 0, 0]);

  chapter('sanctuary');
  for (const z of [-4, -15, -30]) {
    arch(0, 15, z, 7, 17);
    for (const side of [-1, 1]) {
      add('box', 'stone', [side * 8, 15, z], [5, 1.2, 9]);
      add('box', 'pale', [side * 7, 20, z], [1.1, .3, 1.1]);
      add('cone', 'stone', [side * 10, 25, z], [1, 7, 1]);
    }
  }
  for (let i = 0; i < 12; i++) add('box', 'stone', [-6 + i * 1.1, 16 + i * .08, -13], [1, .6, 3.2]);
  add('box', 'pale', [0, 19, -16], [5, .8, 3]);
  glyph(0, 25, -15, 4.2); glyph(0, 29, -25, 6);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    add('cone', 'pale', [Math.cos(a) * 4.8, 25 + Math.sin(a) * 4.8, -16], [.4, 1.4, .12], [0, 0, a]);
  }
  // Near edge markers and distant spires establish three depth layers.
  for (const side of [-1, 1]) {
    add('column', 'stone', [side * 11, 23, 6], [.6, 14, .6]);
    arch(side * 18, 17, -40, 4, 20, 'ink');
  }

  chapter('seal');
  // Curved thick shell is authored separately; these are its embedded mechanisms.
  glyph(0, 37, -16, 8, 'silver');
  glyph(0, 37, -17, 10, 'gold');
  for (const side of [-1, 1]) add('cone', 'ink', [side * 16, 35, -13], [2, 14, 2], [0, 0, side * .18]);

  chapter('ritual');
  // Deliberately incomplete cathedral silhouette with detached buttresses.
  arch(-4, 42, -14, 6, 18, 'ink');
  arch(7, 45, -27, 4, 15, 'stone');
  add('box', 'ink', [-4, 44, -11], [10, 1.5, 7], [0, 0, -.12]);
  add('box', 'stone', [-4, 47, -11], [4, 1.4, 2.8], [0, .1, -.12]);
  glyph(-4, 52, -13, 4.7, 'red');
  add('ring', 'stone', [4, 54, -6], [5.5, 5.5, 5.5], [.4, .7, .3]);
  for (let i = 0; i < 24; i++) {
    const angle = i * 2.4; const radius = 7 + random() * 8;
    add('box', 'stone', [-3 + Math.cos(angle) * radius, 44 + random() * 13, -14 + Math.sin(angle) * 6], [.5 + random() * 1.5, .6 + random() * 2, .7], [random() * .8, random(), random() * .5]);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) add('cone', 'ink', [side * (7 + i), 45 + i, -2 - i * 3], [.8, 5 + i, .7], [0, 0, side * .3]);
    add('box', 'red', [side * 9, 49, -14], [.08, 9, .1], [0, 0, side * .16]);
    arch(side * 23, 44, -42, 5, 24, 'ink');
  }

  chapter('throne');
  // Empty recessed seat framed by tall split pylons, altar stair and crown.
  for (let i = 0; i < 6; i++) add('box', 'stone', [0, 58 + i * .6, -8 - i * .65], [17 - i * 1.7, .6, 10 - i * .6]);
  add('box', 'pale', [0, 63, -12], [7, 1.4, 5]);
  add('box', 'stone', [0, 69, -15], [6.2, 12, 1.5]);
  add('box', 'ink', [0, 69, -14.1], [4.6, 9, .25]);
  for (const side of [-1, 1]) {
    add('box', 'pale', [side * 4, 65, -12], [1.4, 5.5, 5]);
    add('column', 'stone', [side * 4.6, 71, -15], [.8, 19, .8]);
    add('cone', 'pale', [side * 4.6, 82, -15], [1.2, 5, 1.2]);
    beam([side * 4.6, 78, -15], [0, 84, -15], .5, 'pale');
    arch(side * 20, 58, -32, 7, 33, 'ink');
  }
  glyph(0, 73, -22, 12, 'gold');
  add('ring', 'stone', [0, 73, -26], [17, 17, 17]);
  add('orb', 'silver', [0, 75, -55], [3.5, 3.5, 1]);
  return chapters;
}
