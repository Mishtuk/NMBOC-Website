// B. Inline store in a strip centre: a tenant build-out inside an existing shell. The bay is 12 x 24 m
// (x -6..6, z -24..0); four dimmed neighbour bays share the walkway canopy. The interior is the point.
import { rng, bay, parkG, reserve, regularsG, lightPole } from './common.js';
import { pickup, toilet, crew, pallet, joist, hung, mullions, signBand, rolloff, board, pile } from './site.js';
import { REMAP, KEEP_UV, RIG, FOG, ground, makeMaterials, footRect, person, bed, flowers, shrub, farContext, streets, roofCap, entryGlow, roofGear, parapetSteps, pylon } from './retail.js';
import { drain } from '../real.js';

export const config = {
  target: [0, 0.5, -10],
  cam: [16, 32, 21],
  fitW: 17,
  minD: 6,
  maxD: 95,
  walk: { x: 0, z: -1.6, yaw: 0 },
  bounds: [-34, 34, -31, 36],
  shadow: { r: 42, cx: 0, cz: -2 },
  real: { rig: RIG, fog: FOG, ground },   // the tour page's realistic look (stage option photo)
};

// a brick-veneer strip centre: brick shell and right-hand neighbour, EIFS on the left-hand neighbour, painted drywall inside, a slate-teal accent
export const materials = makeMaterials({ panel: '#b9b0a0', trim: '#a39a89', eifs: '#b3aa97', accent: '#23726a', brick: '#8b5642', nbr: '#a99c84', topY: 6.8, center: [0, -8] });

const CEIL = 3.3;

// Split a run [a,b] around door gaps -> solid segments.
function segs(a, b, gaps) {
  const out = [];
  let s = a;
  for (const [g0, g1] of gaps.slice().sort((p, q) => p[0] - q[0])) { if (g0 > s) out.push([s, g0]); s = g1; }
  if (b > s) out.push([s, b]);
  return out;
}

// Partition: metal studs in phase 2-3, drywall from phase 4. Colliders follow both.
function partition(b, x0, z0, x1, z1, gaps = [], h = CEIL + 0.3) {
  const gyp = b.photo ? 'r_gyp' : 'wall';
  b.studs({ p: [2, 3], m: b.photo ? 'r_stud' : 'steel' }, x0, z0, x1, z1, h, gaps);
  const alongX = Math.abs(x1 - x0) >= Math.abs(z1 - z0);
  for (const [a, c] of segs(alongX ? x0 : z0, alongX ? x1 : z1, gaps)) {
    if (alongX) {
      b.wall({ p: 4, m: gyp, solid: true }, a, z0, c, z0, h, 0.14);
      b.colliders.push({ x0: a, x1: c, z0: z0 - 0.07, z1: z0 + 0.07, from: 2, to: 3, v: null });
    } else {
      b.wall({ p: 4, m: gyp, solid: true }, x0, a, x0, c, h, 0.14);
      b.colliders.push({ x0: x0 - 0.07, x1: x0 + 0.07, z0: a, z1: c, from: 2, to: 3, v: null });
    }
  }
  // header over door gaps once drywalled
  for (const [g0, g1] of gaps) {
    if (alongX) b.box({ p: 4, m: gyp }, g1 - g0, h - 2.2, 0.14, (g0 + g1) / 2, 2.2, z0);
    else b.box({ p: 4, m: gyp }, 0.14, h - 2.2, g1 - g0, x0, 2.2, (g0 + g1) / 2);
  }
}

export const build = (b) => drain(buildG(b));
/** build() a section per step (Stage.warm runs it in tasks of about 40 ms; same order, same rng calls). */
export function* buildG(b) {
  const X = 5.875, Z = -24, SH = 6.0;
  const ctx = { e: false, s: false };
  const R = (s, r) => (b.photo ? r : s);   // the drawn model's palette key, or the realistic material
  if (b.photo) { b.remap = { ...REMAP, wall: 'r_gyp', roof: 'r_cop' }; for (const k of KEEP_UV) b.keepUV.add(k); }
  if (b.photo) b.hero = [[18, 22], [-22, 42]], b.cams = [[16, 32, 21], [0, 1.7, -1.6], [18, 4, 22], [-22, 5, 42], [11.5, 1.3, 19.5], [22, 1.2, 15.2], [-9, 1.7, 26], [2, 1.8, 25]];   // cams: orbit, walk and shot cameras;   // ground points under the hero cameras (cars within 25 m: full model; crowns within 20 m: denser cards)
  const C1 = R('concrete', 'r_cast'), FR = R('line', 'r_frame'), SPR = R('line', 'r_red');

  // ---- existing centre and shell (p 0) ----
  b.box({ p: 0, m: 'asphalt', ...ctx, a: 'fade' }, 72, 0.04, 31.5, 0, 0, 19.75);
  b.box({ p: 0, m: 'asphalt', ...ctx, a: 'fade' }, 72, 0.04, 8.5, 0, 0, -28.25);   // r9 M19: paved up to the rear wall (a sliver of lawn showed)
  b.box({ p: 0, m: 'concrete', s: false }, 64, 0.15, 4, 0, 0, 2);
  if (b.photo) b.box({ p: 0, m: 'r_yel2', e: false, s: false }, 64, 0.14, 0.18, 0, 0.03, 3.94);   // C50: the fire lane's kerb in faded yellow, over its face (3 cm proud) and top edge (2 cm up)
  for (const sx of [-1, 1]) {
    b.box({ p: 0, m: R('ghost', sx < 0 ? 'r_nbr' : 'r_brick') }, 23.85, 6.8, 24, sx * 18.075, 0, -12);
    for (const cx of [12, 24]) {
      b.box({ p: 0, m: 'ghostGlass', e: false }, 10, 3, 0.1, sx * cx, 0.15, 0.05);
      if (b.photo) { mullions(b, 0, sx * cx, 10, 0.15, 3, 0.05); signBand(b, 0, sx * cx, 4.6, 7, 0.9, 0.07, 'r_sign', 'fade'); }   // a door pair and a framed blank sign band on each bay
      else b.box({ p: 0, m: 'ghostGlass', e: false }, 7, 0.9, 0.1, sx * cx, 4.9, 0.05);
    }
  }
  b.box({ p: 0, m: R('roof', 'r_trimP') }, 60.4, 0.35, 3, 0, 4.0, 1.5);
  if (b.photo) {   // C43: the walkway canopy's fascia, 0.7 m deep on the front and both ends, under a 0.1 m coping cap
    b.box({ p: 0, m: 'r_trimP' }, 60.64, 0.7, 0.12, 0, 3.7, 3.06);   // hangs 0.3 m under the slab, so its cap stays under the sign bands
    for (const sx of [-1, 1]) b.box({ p: 0, m: 'r_trimP' }, 0.12, 0.7, 3, sx * 30.26, 3.7, 1.5);
    b.box({ p: 0, m: 'r_cop', e: false, s: false }, 60.84, 0.1, 0.32, 0, 4.4, 3.04);
    for (const sx of [-1, 1]) b.box({ p: 0, m: 'r_cop', e: false, s: false }, 0.32, 0.1, 2.88, sx * 30.26, 4.4, 1.44);
  }
  for (let x = -30; x <= 30; x += 6) b.cyl({ p: 0, m: R('wall', 'r_trimP'), e: false }, 0.16, 4.0, x, 0.15, 2.8, 'y', 8);
  b.box({ p: 0, m: R('concrete', 'r_slab'), s: false }, 11.75, 0.15, 23.75, 0, 0, -12);   // the old slab: worn grey concrete (r9 M18: as asphalt it was a near-black void; pale concrete showed as a veil under the joists)
  const so = { p: 0, m: R('wall', 'r_brick'), solid: true };
  b.wall(so, -6, Z, 6, Z, 6.8, 0.25);
  b.wall(so, -6, Z, -6, 0, 6.8, 0.25);
  b.wall(so, 6, Z, 6, 0, 6.8, 0.25);
  b.box({ p: 0, m: R('wall', 'r_eifs') }, 12.25, 2.3, 0.3, 0, 4.5, 0);
  if (b.photo) {   // C42: parapet steps, every second bay: the unit's own front and the two end bays, each in its own finish
    const cap = { p: 0, m: 'r_cop', e: false, s: false };
    parapetSteps(b, { p: 0, m: 'r_eifs' }, cap, 0.15, 6.8, 0.7, [[-6.125, 6.125, 1.0]]);
    parapetSteps(b, { p: 0, m: 'r_nbr' }, cap, 0, 6.8, 0.8, [[-30, -18, 1.4]]);
    parapetSteps(b, { p: 0, m: 'r_brick' }, cap, 0, 6.8, 0.8, [[18, 30, 1.4]]);
  }
  if (b.photo) {   // grey CMU on the party walls and the rear wall's inner face; open-web bar joists across the 12 m span at 1.5 m centres (gone from the finished model)
    for (const sx of [-1, 1]) b.box({ p: 0, m: 'r_cmu', e: false, s: false }, 0.06, 6.7, 23.7, sx * 5.845, 0, -12);
    b.box({ p: 0, m: 'r_cmu', e: false, s: false }, 11.6, 6.7, 0.06, 0, 0, Z + 0.15);
    for (let z = -23.3; z < -0.5; z += 1.5) joist(b, { p: [0, 5], m: 'r_prim', e: false, a: 'drop' }, 'x', -5.75, 5.75, z, SH - 0.6);
  } else for (let x = -4.5; x <= 4.51; x += 1.5) b.box({ p: 0, m: R('duct', 'r_prim'), e: false }, 0.1, 0.45, 23.7, x, SH - 0.45, -12);
  if (b.photo) {   // the cut roof over the open bay, as a section: fluted deck, 0.1 m of insulation, membrane, with a clean cut edge at z = -15
    const cut = { p: [0, 5], v: 'orbit', a: 'drop', e: false };
    b.box({ ...cut, m: 'r_deck' }, 12.2, 0.06, 9, 0, SH, -19.5); b.box({ ...cut, m: 'r_form' }, 12.2, 0.1, 9, 0, SH + 0.06, -19.5); b.box({ ...cut, m: 'r_tpo' }, 12.2, 0.04, 9, 0, SH + 0.16, -19.5);
  } else b.box({ p: [0, 5], m: R('roof', 'r_tpo'), v: 'orbit', a: 'drop' }, 12.2, 0.25, 9, 0, SH, -19.5);
  if (b.photo) b.box({ p: [0, 5], v: 'orbit', a: 'fade', e: false, s: false, m: 'r_ghost' }, 11.75, 0.04, 15.1, 0, SH + 0.14, -7.45);   // r9 M8: the rest of the roof as a ghosted deck (same cut-away as the anchor and the pad): the roof is on, the work shows through
  b.box({ p: [0, 5], m: R('roof', 'r_tpo'), v: 'walk', a: 'fade' }, 12.2, 0.25, 24, 0, SH, -12);
  b.box({ p: 6, m: R('roof', 'r_tpo'), a: 'fade' }, 12.2, 0.25, 24, 0, SH, -12);
  // the centre's lot (existing): sidewalk z 0..4, fire lane z 4..11, a head-to-head bay (11..22), a 7.3 m aisle and a
  // single row along the far edge, nose to the edge; curbed islands at the row ends and x +-11, poles on those islands
  const runP = b.photo ? [0, 6, 0] : undefined;   // r9 M13: the neighbours' stalls are striped and in use in every phase; the run in front of the unit is restriped for opening day
  const lot = [bay(b, 6, 0, -32.4, 32.4, 16.5, { islands: [-11, 11], ada: 1, adaAt: 0, runP, adaSign: [5, 6] }), bay(b, 6, 0, -32.4, 32.4, 34.8, { rows: 's', islands: [-11, 11], runP })];
  for (const x of [-11, 11]) for (const z of [16.5, 32]) lightPole(b, 0, x, b.photo && z < 20 ? z - 3.75 : z, 8);   // C40: the double islands' pole to one end, a tree at the other

  yield;
  // ---- 1 Interior demolition ----
  const r = rng(7);
  for (const [x, z, s] of [[-2.2, -8, 1.6], [2.8, -13, 1.3], [-3.4, -20, 1.4], [1.5, -4, 1.0], [3.6, -21, 1.0]]) {
    if (b.photo) pile(b, { p: [1, 1], m: 'r_pileG' }, x, z, s, s * 0.75, x);
    else b.cyl({ p: [1, 1], m: R('wood', 'r_gravel'), e: false }, s, s * 0.75, x, 0.15, z, 'y', 7, s * 0.2);   // rubble heaps (the lumber is the scraps on top)
    for (let i = 0; i < 3; i++) b.box({ p: [1, 1], m: 'wood', e: false }, 0.6 + r(), 0.06, 0.12, x + r() * 2 - 1, 0.15 + s * 0.4 * r(), z + r() * 2 - 1, r() * 3);
  }
  for (const [x, h] of [[-5.4, 1.4], [-4.2, 0.6], [-3.1, 1.9], [-1.6, 0.9], [1.2, 1.2], [2.4, 2.4], [4.6, 0.8]]) b.box({ p: [1, 1], m: C1 }, 1.0, h, 0.14, x, 0.15, -15);
  for (let z = -23.4; z <= -13; z += 1.2) b.box({ p: [1, 1], m: 'line', e: false, s: false, a: 'drop' }, 5.5, 0.04, 0.04, 2.8, CEIL, z);
  for (let x = 0.4; x <= 5.6; x += 0.6) b.box({ p: [1, 1], m: 'line', e: false, s: false, a: 'drop' }, 0.03, 0.03, 10.4, x, CEIL, -18.2);
  for (const [x, z] of [[4.2, -6], [4.2, -7]]) b.box({ p: [1, 1], m: 'wall' }, 1.2, 0.8, 0.7, x, 0.15, z);
  // ceiling fragments hanging on from the old fit-out
  for (const z of [-21, -18.5]) b.box({ p: [1, 1], m: 'line', e: false, s: false, a: 'drop' }, 6, 0.04, 0.04, -2, CEIL, z);
  if (b.photo) {   // the street side: plywood over the storefront, a 30-yard roll-off at the curb
    board(b, [1, 4], -5.6, -1, 0.15, 4.3, 0.05); board(b, [1, 4], 1, 5.6, 0.15, 4.3, 0.05); board(b, [1, 4], -1, 1, 2.35, 4.3, 0.05);
    rolloff(b, [1, 4], 12.5, 7.2, 0);
  } else {
    const ply = { p: [1, 4], m: 'wood' };
    b.box(ply, 4.6, 4.3, 0.08, -3.3, 0.15, 0.05).box(ply, 4.6, 4.3, 0.08, 3.3, 0.15, 0.05).box(ply, 2, 2.1, 0.08, 0, 2.35, 0.05);
    b.box({ p: [1, 4], m: R('steel', 'r_cont') }, 2.4, 1.6, 6.5, 9, 0, 10);   // the roll-off dumpster
    b.box({ p: [1, 1], m: R('concrete', 'r_gravel'), e: false }, 2.0, 0.8, 4.8, 9, 1.4, 10);   // broken concrete and drywall in it
  }

  yield;
  // ---- 2 Metal-stud framing ----
  partition(b, -X, -16, X, -16, [[-1, 1]]);
  partition(b, 2, Z, 2, -19.5);
  partition(b, 2, -19.5, X, -19.5, [[3.2, 4.2]]);
  partition(b, 4, Z, 4, -19.5, [], 2.6);
  partition(b, -2, Z, -2, -19.5);
  partition(b, -X, -19.5, -2, -19.5, [[-4.2, -3.2]]);
  b.studs({ p: [2, 3], m: 'steel' }, -X, -0.5, X, -0.5, 1.3, []);
  b.box({ p: [2, 4], m: 'accent' }, 0.9, 0.5, 1.9, 4.2, 0.15, -11).box({ p: [2, 4], m: 'steel', e: false }, 0.14, 2.5, 0.14, 4.2, 0.65, -11);
  b.box({ p: [2, 4], m: 'accent' }, 1.0, 0.1, 2.0, 4.2, 3.15, -11);

  yield;
  // ---- 3 MEP rough-in ----
  b.rtuUnit({ p: 3, a: 'drop' }, 0, SH + 0.25, -19.5, 2.2, 1.4, 1.15);   // 7.5 t
  b.cyl({ p: 3, m: 'steel', a: 'drop' }, 0.35, 0.6, 3.6, SH + 0.25, -22, 'y', 10);
  b.box({ p: 3, m: 'duct', a: 'drop' }, 0.85, 1.6, 0.85, 0, 4.45, -19.4);
  b.box({ p: 3, m: 'duct', a: 'drop' }, 0.9, 0.55, 18.8, 0, 4.3, -10.4);
  for (const z of [-4, -10, -15]) {
    b.box({ p: 3, m: 'duct', a: 'drop' }, 9.4, 0.35, 0.5, 0, 4.4, z);
    for (const x of [-4.2, 4.2]) b.box({ p: 3, m: 'duct', e: false, a: 'drop' }, 0.3, 0.75, 0.3, x, 3.65, z);
  }
  if (b.photo) {   // the main hangs 0.35 m under the joists on rod hangers; branch lines run across it, lower
    const sp = { p: [3, 5], m: 'r_spr', e: false, s: false, a: 'drop' };
    hung(b, sp, [-3, 5.05, -23.7], [-3, 5.05, -0.3], 0.07, 5.4, 3);
    for (let z = -22; z <= -1; z += 3) b.pipe({ ...sp, fine: true }, [-5.6, 4.93, z], [5.6, 4.93, z], 0.04, 5);
  } else {
    b.cyl({ p: 3, m: SPR, e: false, s: false, a: 'drop' }, 0.07, 23.4, -3, 5.2, -12, 'z', 6);
    for (let z = -22; z <= -1; z += 3) b.cyl({ p: 3, m: SPR, e: false, s: false, a: 'drop' }, 0.04, 11.4, 0, 5.1, z, 'x', 5);
  }
  for (const x of [-5.75, 5.75]) b.box({ p: 3, m: 'line', e: false, s: false, a: 'drop' }, 0.06, 0.06, 23, x, 4.8, -12.3);
  b.box({ p: 3, m: 'line' }, 0.3, 1.9, 1.0, -5.65, 0.15, -22.8);
  b.box({ p: 3, m: 'line', e: false, s: false }, 0.06, 2.8, 0.06, -5.7, 2.05, -22.6);
  for (const x of [2.6, 3.4, 4.6, 5.4]) b.cyl({ p: 3, m: 'line', e: false, s: false }, 0.06, 5.6, x, 0.15, -23.65, 'y', 6);
  b.cyl({ p: 3, m: 'steel' }, 0.3, 1.5, 5.3, 0.15, -20.4, 'y', 10);

  yield;
  // ---- 4 Close-in and finishes ----
  b.box({ p: 4, m: 'floor', e: false, s: false, a: 'fade' }, 11.7, 0.03, 23.7, 0, 0.15, -12);
  b.box({ p: 4, m: 'accent', e: false }, 4.85, CEIL - 0.2, 0.03, -3.43, 0.18, -15.91);
  b.box({ p: 4, m: 'accent', e: false }, 4.85, CEIL - 0.2, 0.03, 3.43, 0.18, -15.91);
  b.box({ p: 4, m: 'wall', a: 'drop' }, 11.75, 1.3, 0.6, 0, CEIL - 0.15, -0.6);
  const grid = { p: 4, m: R('roof', 'r_ceil'), e: false, s: false, a: 'drop' };
  for (let z = -15.8; z <= -1.0; z += 1.2) b.box(grid, 11.7, 0.035, 0.035, 0, CEIL, z);
  for (let x = -5.4; x <= 5.41; x += 0.6) b.box(grid, 0.03, 0.03, 15, x, CEIL, -8.4);
  b.box({ p: 4, m: R('wall', 'r_ceil'), e: false, s: false, v: 'walk', a: 'fade' }, 11.7, 0.02, 15.1, 0, CEIL + 0.04, -8.4);
  b.box({ p: 4, m: R('wall', 'r_ceil'), e: false, s: false, v: 'walk', a: 'fade' }, 11.7, 0.02, 7.9, 0, CEIL + 0.3, -20);
  b.box({ p: 4, m: R('wall', 'r_ceil'), e: false, s: false, v: 'orbit', a: 'drop' }, 11.7, 0.02, 3.6, 0, CEIL + 0.04, -14.1);

  yield;
  // ---- 5 Fixtures and storefront ----
  b.box({ p: 5, m: 'glass', e: false, a: 'fade' }, 11.2, 4.1, 0.1, 0, 0.15, 0.05);
  for (let x = -5.6; x <= 5.61; x += 1.4) b.box({ p: 5, m: FR, e: false }, 0.1, 4.1, 0.16, x, 0.15, 0.08);
  b.box({ p: 5, m: FR, e: false }, 11.2, 0.12, 0.16, 0, 2.3, 0.08);
  b.box({ p: 5, m: FR, e: false }, 11.2, 0.12, 0.16, 0, 0.15, 0.08);
  if (b.photo) signBand(b, 5, 0, 4.95, 8.6, 1.1, 0.3, 'r_accent'); else b.box({ p: 5, m: 'accent', a: 'drop' }, 8.6, 1.1, 0.14, 0, 4.95, 0.24);
  for (const sx of [-1, 1]) b.box({ p: 5, m: 'wall', solid: true }, 0.5, 2.2, 13.5, sx * 5.55, 0.15, -8.6);
  for (const x of [-2.4, 2.4]) {
    b.box({ p: 5, m: 'wall', solid: true }, 0.95, 1.6, 7.5, x, 0.15, -9.5);
    b.box({ p: 5, m: 'steel', e: false }, 1.0, 1.6, 0.4, x, 0.15, -5.6);
  }
  b.box({ p: 5, m: 'steel', solid: true }, 3, 1.0, 0.8, 3.2, 0.15, -2.8);
  b.box({ p: 5, m: 'wall', e: false }, 3.1, 0.05, 0.9, 3.2, 1.15, -2.8);
  b.box({ p: 5, m: 'wall', solid: true }, 1.6, 0.8, 1.0, -2.8, 0.15, -2.8);
  for (let x = -4.2; x <= 4.21; x += 2.8) for (let z = -14.2; z <= -2; z += 3.6)
    b.box({ p: 5, m: 'light', e: false, s: false, a: 'fade' }, 0.6, 0.04, 1.2, x, CEIL - 0.05, z);
  if (b.photo) b.box({ p: 5, m: 'light', e: false, s: false, a: 'fade' }, 10.6, 0.04, 0.25, 0, CEIL - 0.05, -1.3);   // C50: a warm strip 1 m behind the glass head, so the store reads open from the walk
  b.box({ p: 5, m: 'steel' }, 3.6, 2.4, 0.6, 0, 0.15, -23.4);

  yield;
  // ---- 6 Opening day ----
  const slots = lot.flatMap((l) => l.slots);
  reserve(slots, 2.75, 19.15);   // phase 7: the service SUV's stall
  if (b.photo) for (const sx of [-1, 1]) yield* regularsG(b, rng(31 + sx), slots.filter((s) => s.x * sx > 11), [sx * 18, 2], 5);   // r9 M13: five cars at each side's open stores, phases 1 to 7
  yield* parkG(b, 6, rng(9), slots, [0, 2], 8, 40, 20, 52);
  for (const x of [-32.4, 32.4]) b.tree({ p: 6 }, x, 16.5, 4.5, 'deciduous');   // end caps
  if (b.photo) for (const x of [-32.4, -11, 11, 32.4]) b.tree({ p: 6 }, x, Math.abs(x) > 20 ? 32.05 : 19.75, 4.5, 'deciduous');   // C40: the double islands (7 m from the pole) and the far row's end caps
  for (const x of [-9, 9]) b.cyl({ p: 6, m: 'concrete' }, 0.5, 0.7, x, 0.15, 3.4, 'y', 16, 0.6);   // C47: round tapered planters (were bare cubes)

  yield;
  // ---- 7 Ongoing care ----
  b.careVisit([[44, 23.9], [14, 23.9], [5.5, 23.7], [3.2, 22.2], [2.75, 20.6], [2.75, 19.4]],
    [[1.5, 17.6], [1.375, 14], [1.375, 10.6], [1, 6], [0.6, 2], [0.4, -1.8]]);

  if (b.photo) {
    // AO at the shell's wall feet and the neighbours' fronts, roofs on the neighbours, a bed and shrubs at the planters, people by the door
    footRect(b, 0, -6, -24, 6, 0, 'EW'); footRect(b, 0, 6.15, -24, 30, 0, 'W'); footRect(b, 0, -30, -24, -6.15, 0, 'E');
    for (const sx of [-1, 1]) roofCap(b, sx * 18.075, -12, 23.85, 24, 6.8);
    // r10b (owner: light under the banner at the main entrance): downlights under the walkway canopy at every unit; the fit-out's own from opening day
    entryGlow(b, 6, 0, 0.26, 10.6, 3.97, { d: 3.4, m: 0.4, lamps: 4, lz: 1.3 });
    for (const cx of [-24, -12, 12, 24]) entryGlow(b, 0, cx, 0.32, 9.4, 3.97, { d: 3.4, m: 0.4, lamps: 3, lz: 1.3 });
    yield;   // a step of its own: the build is sliced (Stage.warm)
    roofGear(b, 6.88, [[-1, 24.1], [-1, 12.1], [1, 12.1], [1, 24.1]]);   // rooftop gear on the neighbour roofs, two bays per side
    yield;   // a step of its own: the build is sliced (Stage.warm)
    bed(b, 6, 11.5, 2.9, 15.5, 3.8, 1.4, 0.5, 0.15, 4); bed(b, 6, -15.5, 2.9, -11.5, 3.8, 1.4, 0.5, 0.15, 4);
    for (const x of [-9, 9]) {   // C47: the entry pots planted: soil, a shrub, a ring of flowers
      b.cyl({ p: 6, m: 'r_mulch', e: false, s: false, a: 'fade' }, 0.52, 0.05, x, 0.82, 3.4, 'y', 16);
      shrub(b, 6, x, 3.4, 0.36, 0.7, 0.87);
      for (let k = 0; k < 4; k++) flowers(b, 6, x + 0.4 * Math.cos(k * 1.571 + 0.785), 3.4 + 0.4 * Math.sin(k * 1.571 + 0.785), k, 0.85);
    }
    [[-2.6, 3.0, 0.4], [1.6, 2.6, 2.6], [10.2, 2.2, 1.0]].forEach(([x, z, ry], i) => person(b, 6, x, z, ry, (i * 0.41) % 1, 0.97 + 0.05 * (i % 3)));
    toilet(b, [1, 5], -17, 8.5, 0.1);
    pickup(b, [1, 5], -8.5, 7.4, Math.PI / 2, '#d9dadb'); pickup(b, [2, 5], 20, 7.4, -Math.PI / 2, '#3d4a63');
    yield;   // a step of its own: the build is sliced (Stage.warm)
    crew(b, [1, 1], [[-3, -8, 0.5, 0.15], [2, -12, 2.2, 0.15], [0, -19, 3.3, 0.15], [3.6, -5, 1, 0.15], [9, 8.6, 2.5], [-3.4, 8.8, 1]]);
    pallet(b, [1, 1], -12, 5.5, 0, 'studs');
    crew(b, [2, 2], [[-3.4, -9, 0.4, 0.15], [1, -14, 2.6, 0.15], [3.6, -22, 3.3, 0.15], [-4.5, -4, 1.5, 0.15], [-14, 8.4, 0.5]]);
    pallet(b, [2, 2], -12, 5.2, 0, 'studs'); pallet(b, [2, 2], 5, 6.4, 0.1, 'drywall');
    crew(b, [3, 3], [[-2, -6, 0.9, 0.15], [4.2, -15, 2.2, 0.15], [0, -21, 3.4, 0.15], [2.4, -3, 1.2, 0.15], [-14, 8.6, 1]]);
    pallet(b, [3, 3], -12, 5.2, 0, 'duct'); pallet(b, [3, 3], 6, 6.6, 0, 'pipe');
    crew(b, [4, 4], [[-3.6, -10, 0.4, 0.15], [-1, -17, 2.2, 0.15], [4, -8, 3.4, 0.15], [2.6, -2.4, 1.1, 0.15], [11, 6, 1.6]]);
    pallet(b, [4, 4], 6.6, -4.5, Math.PI / 2, 'drywall'); pallet(b, [4, 4], -3, 6.2, 0, 'drywall');
    crew(b, [5, 5], [[-2, -5, 0.4, 0.15], [3.2, -8, 2.2, 0.15], [0, -2.2, 3.3, 0.15], [-8, 5, 1.1], [7, 5.4, 2]]);
    pallet(b, [5, 5], -3.4, 6.4, 0, 'glass');
    yield;   // a step of its own: the build is sliced (Stage.warm)
    // r10: a street past the front and one down the east side; the lot's aisle, its fire lane and the rear service lane open onto the side street
    farContext(b, 0, -8, rng, streets(b, { z0: 39, x0: 40, lanes: [[22.2, 29.1, 36], [4.4, 10.8, 36], [-31.5, -25, 36]] }));
    pylon(b, 36.9, 33, 0, 2.2, 6.2, 4);   // C45: the centre's pylon sign on the corner lawn by the east lane, its panels to the side street's traffic
  }

  // contact shadow: the strip
  b.contact(0, 0, -12, 60, 24, 0, 2.6);

  b.anchor('demo', 0, 1.4, -10).anchor('framing', -3.5, 2.6, -16).anchor('rtu', 0, SH + 2.2, -19.5)
    .anchor('ceiling', -2, CEIL, -7).anchor('fixtures', 2.4, 1.9, -9.5).anchor('storefront', 0, 2.5, 0.4)
    .anchor('lighting', -1.4, CEIL - 0.1, -7.4).anchor('plumbing', 4, 1.6, -21.8).anchor('roof', -4, SH + 0.4, -6)
    .anchor('lot', -12, 0.5, 14);
}
