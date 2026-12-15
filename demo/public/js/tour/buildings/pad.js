// C. Ground-up retail pad building with a drive-thru lane. Building 18 x 11 m (x -9..9, z -6..5),
// front faces +z toward the road; the drive-thru lane wraps the rear and right side to a pickup window.
import { rng, bay, parkG, reserve, lightPole } from './common.js';
import { excavator, pickup, toilet, crew, pallet, hung, joist, signBand, pile } from './site.js';
import { REMAP, KEEP_UV, RIG, FOG, ground, makeMaterials, footRect, person, bed, farContext, streets, roofCap, entryGlow, parapetSteps } from './retail.js';
import { drain } from '../real.js';

export const config = {
  target: [1, 1.5, -1],
  cam: [31, 24, 36],
  fitW: 17,
  minD: 8,
  maxD: 120,
  walk: { x: -4, z: 18, yaw: 0 },
  bounds: [-32, 32, -24, 35],
  shadow: { r: 44, cx: 0, cz: 2 },
  real: { rig: RIG, fog: FOG, ground },   // the tour page's realistic look (stage option photo)
};

// a brick-and-EIFS drive-thru pad: brick base and entry tower, cream EIFS walls, bronze storefront, a rust-orange sign panel (no name, no logo)
export const materials = makeMaterials({ panel: '#c9bfa9', trim: '#7e7366', eifs: '#b8ad94', accent: '#b44e26', brick: '#7f4838', nbr: '#a69d8b', topY: 5.2, center: [0, 2] });

export const build = (b) => drain(buildG(b));
/** build() a section per step (Stage.warm runs it in tasks of about 40 ms; same order, same rng calls). */
export function* buildG(b) {
  const X0 = -9, X1 = 9, Z0 = -6, Z1 = 5, H = 4.6;
  const R = (s, r) => (b.photo ? r : s);   // the drawn model's palette key, or the realistic material
  if (b.photo) { b.remap = { ...REMAP, wall: 'r_eifs' }; for (const k of KEEP_UV) b.keepUV.add(k); }
  if (b.photo) b.hero = [[20, 34], [36, -14]], b.cams = [[31, 24, 36], [-4, 1.7, 18], [20, 5, 34], [36, 6, -14], [3.8, 1.3, 17.2], [8, 1.2, 22.5]];   // cams: orbit, walk and shot cameras;   // ground points under the hero cameras (cars within 25 m: full model; crowns within 20 m: denser cards)
  const C1 = R('concrete', 'r_cast'), FR = R('line', 'r_frame'), KIT = R('steel', 'r_duct');   // formed concrete, bronze storefront, stainless kitchen

  // ---- context (p 0): road and two dimmed neighbour pads ----
  if (!b.photo) {   // the realistic build's street and sidewalk run to the horizon (retail.streets, below)
    b.box({ p: 0, m: 'asphalt', e: false, s: false, a: 'fade' }, 140, 0.04, 10, 0, 0, 38.5);
    b.box({ p: 0, m: 'concrete', s: false }, 140, 0.15, 2.5, 0, 0, 32.7);
  }
  b.box({ p: 0, m: 'ghost' }, 18, 5.5, 14, -52, 0, -2);
  b.box({ p: 0, m: 'ghost' }, 24, 6.5, 16, 54, 0, -6);
  b.box({ p: 0, m: 'asphalt', e: false, s: false, a: 'fade' }, 30, 0.04, 26, -52, 0, 16);
  b.box({ p: 0, m: 'asphalt', e: false, s: false, a: 'fade' }, 30, 0.04, 22, 54, 0, 18);

  yield;
  // ---- 1 Site work ----
  b.box({ p: [1, 3], m: 'earth', e: false, s: false, a: 'fade' }, 64, 0.06, 54, 0, 0, 3);
  b.wall({ p: [1, 1], m: C1 }, X0, Z0, X1, Z0, 0.45, 0.6).wall({ p: [1, 1], m: C1 }, X0, Z1, X1, Z1, 0.45, 0.6);
  b.wall({ p: [1, 1], m: C1 }, X0, Z0, X0, Z1, 0.45, 0.6).wall({ p: [1, 1], m: C1 }, X1, Z0, X1, Z1, 0.45, 0.6);
  if (b.photo) for (let x = X0 + 0.6; x < X1; x += 1.2) for (const z of [Z0, Z1]) b.cyl({ p: [1, 2], m: 'r_oxide', e: false, s: false }, 0.02, 1.0, x, 0.4, z, 'y', 5);   // rebar dowels standing out of the footings
  b.box({ p: [1, 2], m: 'line', e: false, s: false, a: 'fade' }, 0.9, 0.08, 26, -14, 0, 17);
  b.cyl({ p: [1, 2], m: R('steel', 'r_dark'), e: false }, 0.2, 26, -14, 0.3, 17, 'z', 8);   // the new storm pipe, laid out beside its trench
  const r = rng(3);
  for (const [x, z, s] of [[18, -14, 3.2], [22, 8, 2.4], [-22, -12, 2.6]]) {   // spoil heaps
    if (b.photo) pile(b, { p: [1, 1], m: 'r_pile' }, x, z, s, s * 0.8, x);
    else b.cyl({ p: [1, 1], m: 'earth', e: false }, s, s * 0.8, x, 0, z, 'y', 7, s * 0.25);
  }
  for (let i = 0; i < 14; i++) b.box({ p: [1, 1], m: R('accent', 'r_orange'), e: false, s: false }, 0.06, 0.7, 0.06, -28 + r() * 56, 0, -20 + r() * 46);   // survey stakes
  if (b.photo) excavator(b, [1, 1], 14, 0, Math.PI / 2 + 0.3);   // 20 t, digging the drive-thru lane
  else {
    b.box({ p: [1, 1], m: 'line' }, 3.4, 0.8, 0.7, 14, 0, -1.1).box({ p: [1, 1], m: 'line' }, 3.4, 0.8, 0.7, 14, 0, 1.1);
    b.box({ p: [1, 1], m: R('steel', 'r_yellowm') }, 3, 1.6, 2.6, 14, 0.8, 0);
    b.box({ p: [1, 1], m: 'glass', e: false }, 1.2, 1.1, 1.2, 13.2, 2.4, 0.6);
    b.box({ p: [1, 1], m: R('steel', 'r_yellowm') }, 4.2, 0.45, 0.45, 11, 2.4, 0, Math.PI);
    b.box({ p: [1, 1], m: R('steel', 'r_yellowm') }, 0.45, 2.4, 0.45, 9.1, 0.3, 0);
  }
  for (const [x0, z0, x1, z1] of [[-31, -23, 31, -23], [-31, -23, -31, 29], [31, -23, 31, 29], [-31, 29, -8, 29], [0, 29, 31, 29]])
  {
    b.wall({ p: [1, 3], m: R('duct', 'r_fab'), e: false, s: false, a: 'fade' }, x0, z0, x1, z1, 0.6, 0.04);   // silt fence
    if (b.photo) { const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 2.4); for (let i = 0; i <= n; i++) b.box({ p: [1, 3], m: 'r_ply', e: false, s: false, fine: true }, 0.05, 0.9, 0.05, x0 + ((x1 - x0) * i) / n, 0, z0 + ((z1 - z0) * i) / n); }   // wood stakes every 2.4 m
  }

  yield;
  // ---- 2 Structure and framing ----
  b.box({ p: 2, m: 'concrete', s: false }, 18, 0.15, 11, 0, 0, -0.5);
  const so = { p: [2, 3], m: R('steel', 'r_stud') };
  b.studs(so, X0, Z0, X1, Z0, H, [[5.5, 6.6]]);
  b.studs(so, X0, Z0, X0, Z1, H, []);
  b.studs(so, X1, Z0, X1, Z1, H, [[-0.8, 0.8], [3, 4]]);
  b.studs(so, X0, Z1, X1, Z1, H, [[-3, 8]]);
  if (b.photo) for (let x = -8.25; x <= 8.26; x += 1.5) joist(b, { p: [2, 5], m: 'r_prim', e: false, a: 'drop' }, 'z', -6, 5, x, H - 0.6);   // open-web bar joists, 0.6 m deep at 1.5 m centres
  else for (let x = -8.5; x <= 8.51; x += 1) b.box({ p: 2, m: R('steel', 'r_prim'), e: false, a: 'drop' }, 0.08, 0.3, 11, x, H - 0.3, -0.5);
  for (const [x, z] of [[-9.4, 3.4], [-3.4, 3.4], [-9.4, 5.6], [-3.4, 5.6]]) b.box({ p: 2, m: R('steel', 'r_oxide') }, 0.22, 7.2, 0.22, x, 0, z);
  b.box({ p: 2, m: R('steel', 'r_oxide'), a: 'drop' }, 6.2, 0.25, 2.4, -6.4, 6.95, 4.5);
  if (b.photo) {   // entry tower: girts at a third and two thirds of the height round all four sides, one X-brace in the front bay
    const g = { p: 2, m: 'r_oxide', e: false, a: 'drop' };
    for (const y of [2.4, 4.8]) { for (const z of [3.4, 5.6]) b.box(g, 6.0, 0.15, 0.12, -6.4, y, z); for (const x of [-9.4, -3.4]) b.box(g, 0.12, 0.15, 2.2, x, y, 4.5); }
    b.strut(g, [-9.4, 0.3, 5.6], [-3.4, 2.4, 5.6], 0.09, 0.09); b.strut(g, [-3.4, 0.3, 5.6], [-9.4, 2.4, 5.6], 0.09, 0.09);
    for (const [x, z] of [[-9.4, 3.4], [-3.4, 3.4], [-9.4, 5.6], [-3.4, 5.6]]) b.box(g, 0.5, 0.05, 0.5, x, 0, z);   // base plates
  }
  // walk colliders around the framed shell (doorways left open)
  b.colliders.push({ x0: X0 - 0.1, x1: X1 + 0.1, z0: Z0 - 0.1, z1: Z0 + 0.1, from: 2, to: 7 });
  b.colliders.push({ x0: X0 - 0.1, x1: X0 + 0.1, z0: Z0, z1: Z1, from: 2, to: 7 });
  b.colliders.push({ x0: X1 - 0.1, x1: X1 + 0.1, z0: Z0, z1: Z1, from: 2, to: 7 });
  b.colliders.push({ x0: X0, x1: -3, z0: Z1 - 0.1, z1: Z1 + 0.1, from: 2, to: 7 });

  yield;
  // ---- 3 MEP rough-in ----
  const RY = b.photo ? H + 0.18 : H + 0.25;   // photo: the galvanized deck (0.18 m) goes on the joists first, and the units sit on their 0.36 m curbs over it
  if (b.photo) b.box({ p: [3, 3], m: 'r_deck', e: false, a: 'drop' }, 18.4, 0.18, 11.4, 0, H, -0.5);
  b.rtuUnit({ p: 3, a: 'drop' }, -4.5, RY, -3.8, 1.9, 1.2, 1.05);   // 5 t
  b.rtuUnit({ p: 3, a: 'drop' }, 0.5, RY, -3.8, 1.9, 1.2, 1.05);
  b.cyl({ p: 3, m: R('steel', 'r_duct'), a: 'drop' }, 0.4, 2.6, 5, 3.0, -5.1, 'y', 12);   // grease exhaust duct
  b.cyl({ p: 3, m: R('steel', 'r_duct'), a: 'drop' }, 0.7, 0.5, 5, b.photo ? 5.35 : 5.6, -5.1, 'y', 12, 0.5);
  const DY = b.photo ? 3.0 : 3.7;   // photo: the ducts hang below the sprinkler main, which hangs below the joists
  b.box({ p: 3, m: 'duct', a: 'drop' }, 14, 0.45, 0.6, -1.5, DY, -2.2);
  b.box({ p: 3, m: 'duct', a: 'drop' }, 0.6, 0.45, 5, -6, DY, 1.2);
  if (b.photo) {
    const sp = { p: [3, 5], m: 'r_spr', e: false, s: false, a: 'drop' };
    hung(b, sp, [-8.4, 3.72, 2.2], [8.4, 3.72, 2.2], 0.07, 4.0, 3);
    for (const x of [-7.5, -3, 1.5, 6]) b.pipe({ ...sp, fine: true }, [x, 3.6, -5.4], [x, 3.6, 4.4], 0.035, 5);
  }
  for (const [x, z] of [[2, -5.4], [3, -5.4], [4, -5.4], [6.5, -3], [-7.5, -5]]) b.cyl({ p: 3, m: 'line', e: false, s: false }, 0.06, 1.0, x, 0.15, z, 'y', 6);
  b.box({ p: 3, m: C1 }, 3, 0.3, 1.8, 6, 0, -9.2);
  b.box({ p: 3, m: C1 }, 2, 0.25, 2, -12.5, 0, -8).box({ p: 3, m: R('steel', 'r_pine') }, 1.5, 1.4, 1.5, -12.5, 0.25, -8);   // pad-mount transformer on its pad
  b.box({ p: 3, m: 'line' }, 0.3, 1.9, 1.0, -8.7, 0.15, -5);

  yield;
  // ---- 4 Close-in, finishes and paving ----
  const wo = { p: 4, m: 'wall', solid: true };
  b.wall(wo, X0, Z0, 5.5, Z0, H + 0.6, 0.3).wall(wo, 6.6, Z0, X1, Z0, H + 0.6, 0.3);
  b.box({ p: 4, m: 'wall' }, 1.1, H + 0.6 - 2.2, 0.3, 6.05, 2.2, Z0);
  b.wall(wo, X0, Z0, X0, Z1, H + 0.6, 0.3);
  b.wall(wo, X1, Z0, X1, -0.8, H + 0.6, 0.3).wall(wo, X1, 0.8, X1, 3, H + 0.6, 0.3).wall(wo, X1, 4, X1, Z1, H + 0.6, 0.3);
  b.box({ p: 4, m: 'wall' }, 0.3, 1.0, 1.6, X1, 0.15, 0).box({ p: 4, m: 'wall' }, 0.3, H + 0.6 - 2.3, 1.6, X1, 2.3, 0);
  b.box({ p: 4, m: 'wall' }, 0.3, H + 0.6 - 2.2, 1, X1, 2.2, 3.5);
  b.wall(wo, X0, Z1, -3, Z1, H + 0.6, 0.3);
  b.box({ p: 4, m: 'wall', a: 'drop' }, 11, 1.4, 0.3, 2.5, H - 0.8, Z1);
  b.box({ p: 4, m: R('steel', 'r_brick'), solid: true }, 6.4, 7.4, 2.6, -6.4, 0, 4.5);
  b.box({ p: 4, m: 'roof', a: 'drop' }, 6.8, 0.3, 3.0, -6.4, 7.4, 4.5);
  if (b.photo) {   // C42: a second, wider cornice step on the tower, a 0.15 m cast-stone band under its sign, a raised parapet over the east bay
    b.box({ p: 4, m: 'roof', a: 'drop' }, 7.2, 0.2, 3.4, -6.4, 7.7, 4.5);
    b.box({ p: 4, m: 'r_cast', a: 'drop' }, 6.5, 0.15, 2.7, -6.4, 4.45, 4.5);
    parapetSteps(b, { p: 4, m: 'wall' }, { p: 4, m: 'roof', e: false, a: 'drop' }, Z1 + 0.25, H + 0.85, 1.0, [[3.8, X1 + 0.25, 0.9]]);
  }
  const cope = { p: 4, m: 'roof', e: false, a: 'drop' };
  b.wall(cope, X0, Z0, X1, Z0, 0.25, 0.5, H + 0.6).wall(cope, X0, Z1, X1, Z1, 0.25, 0.5, H + 0.6);
  b.wall(cope, X0, Z0, X0, Z1, 0.25, 0.5, H + 0.6).wall(cope, X1, Z0, X1, Z1, 0.25, 0.5, H + 0.6);
  b.box({ p: [4, 5], m: R('roof', 'r_tpo'), v: 'orbit', a: 'drop' }, 18, 0.2, 4.6, 0, H - 0.05, -3.7);
  if (b.photo) b.box({ p: [4, 5], v: 'orbit', a: 'fade', e: false, s: false, m: 'r_ghost' }, 17.7, 0.04, 6.25, 0, H + 0.11, 1.72);   // r9 M9: the open part of the roof as a ghosted deck (same cut-away as the anchor and the strip unit)
  b.box({ p: [4, 5], m: R('roof', 'r_tpo'), v: 'walk', a: 'fade' }, 18, 0.2, 11, 0, H - 0.05, -0.5);
  b.box({ p: 6, m: R('roof', 'r_tpo'), a: 'fade' }, 18, 0.2, 11, 0, H - 0.05, -0.5);
  b.box({ p: 4, m: 'floor', e: false, s: false, a: 'fade' }, 17.4, 0.03, 10.4, 0, 0.15, -0.5);
  if (b.photo) {   // brick base course round the walls (1.2 m), stepping out of the EIFS; the storefront and doors are left clear
    const brick = { p: 4, m: 'r_brick', a: 'drop' };
    b.box(brick, 6.2, 1.2, 0.14, -6.1, 0, Z1 + 0.2); b.box(brick, 0.14, 1.2, 11.3, X0 - 0.2, 0, -0.5);
    b.box(brick, 6.5, 1.2, 0.14, -5.75, 0, Z0 - 0.2); b.box(brick, 2.4, 1.2, 0.14, 7.8, 0, Z0 - 0.2);
    b.box(brick, 0.14, 1.2, 5.2, X1 + 0.2, 0, -3.4); b.box(brick, 0.14, 1.2, 1.6, X1 + 0.2, 0, 1.9);
  }
  if (b.photo) {   // EIFS control joints (a reveal every 3 m, one horizontal at 3.4 m) on the rear and west walls, a darker 0.6 m base course on the rear run between the brick
    const rv = { p: 4, m: 'r_dark', e: false, s: false, fine: true, a: 'drop' };
    b.box(rv, 17.6, 0.05, 0.04, 0, 3.4, Z0 - 0.17); b.box(rv, 0.04, 0.05, 10.6, X0 - 0.17, 3.4, -0.5);
    for (const x of [-6, -3, 3, 8]) b.box(rv, 0.05, H - 1.3, 0.04, x, 1.3, Z0 - 0.17);
    for (const z of [-3, 0, 3]) b.box(rv, 0.04, H - 1.3, 0.05, X0 - 0.17, 1.3, z);
    b.box({ p: 4, m: 'r_cast', a: 'drop' }, 7.9, 0.6, 0.14, 1.5, 0, Z0 - 0.2); b.box({ p: 4, m: 'r_cast', a: 'drop' }, 5.6, 0.6, 0.14, -6.2, 1.2, Z0 - 0.2);
  }
  b.wall({ p: 4, m: 'wall', solid: true }, -1.5, -1, 4.5, -1, 3, 0.15).wall({ p: 4, m: 'wall', solid: true }, 6, -1, X1, -1, 3, 0.15);
  b.wall({ p: 4, m: 'wall', solid: true }, -1.5, Z0, -1.5, -1, 3, 0.15);
  b.wall({ p: 4, m: 'wall', solid: true }, X0, -2.5, -5, -2.5, 3, 0.15).wall({ p: 4, m: 'wall', solid: true }, -5, Z0, -5, -3.6, 3, 0.15);
  // paving and curbs
  const PV = b.photo ? 5 : 4;   // photo: a compacted crushed-stone base at phase 4, asphalt, kerbs and striping from phase 5
  // C44 (photo): paved only where it is driven on: the lot and the exit drive (x 13-22), and a band round the building for the side aisle
  // and the drive-thru lanes; lawn buffers east, west and rear behind a kerb (was one 62 x 53.5 m sheet, about 1,100 m2 of it unused)
  const PAVE = b.photo ? [[-31, 22, 8, 31], [-20, 19, -18.5, 8]] : [[-31, 31, -22.5, 31]];   // the seam at z 8 sits under the front curb (z 5-8.2): at 8.2 the slab's end face shared the curb face's plane
  for (const [x0, x1, z0, z1] of PAVE) {
    if (b.photo) b.box({ p: [4, 4], m: 'r_gravel', e: false, s: false, a: 'fade' }, x1 - x0, 0.05, z1 - z0, (x0 + x1) / 2, 0, (z0 + z1) / 2);
    b.box({ p: PV, m: 'asphalt', e: false, s: false, a: 'fade' }, x1 - x0, 0.05, z1 - z0, (x0 + x1) / 2, 0, (z0 + z1) / 2);
  }
  const curb = { p: PV, m: 'concrete', s: false };
  b.box(curb, 21, 0.15, 3.2, -0.5, 0, 6.6).box(curb, 2.4, 0.15, 13.5, -10.2, 0, -0.5);
  b.box(curb, 0.6, 0.2, 20, 15.4, 0, -0.5).box(curb, 30, 0.2, 0.6, 0, 0, -18.2);
  b.box(curb, 21, 0.15, 1.6, -0.5, 0, -7.6);
  if (b.photo) {   // the kerb round the cut-back paving, on the lawn side, its ends butted to the drive-thru curb and the street's apron kerb
    for (const [w, d, x, z] of [[0.3, 26.7, -20.15, -5.15], [11, 0.3, -25.8, 8.05], [0.3, 22.8, -31.15, 19.6], [5.3, 0.3, -17.65, -18.65], [4.3, 0.3, 17.15, -18.65],
      [0.3, 26.7, 19.15, -5.15], [3, 0.3, 20.8, 8.05], [0.3, 22.8, 22.15, 19.6]]) b.box(curb, w, 0.15, d, x, 0, z);
  } else b.box({ p: 4, m: 'tree', e: false, s: false }, 6, 0.3, 4, 22, 0, -10);

  yield;
  // ---- 5 Fixtures, storefront and drive-thru ----
  b.box({ p: 5, m: 'glass', e: false, a: 'fade' }, 11, 3.0, 0.1, 2.5, 0.15, Z1 + 0.1);
  for (let x = -3; x <= 8.01; x += 1.375) b.box({ p: 5, m: FR, e: false }, 0.1, 3.0, 0.16, x, 0.15, Z1 + 0.12);
  b.box({ p: 5, m: FR, e: false }, 11, 0.1, 0.16, 2.5, 3.1, Z1 + 0.12);   // head rail
  if (b.photo) for (const sx of [-1, 1]) {   // a door pair in the front glass: leaves with stiles, a top rail, a kick plate and a pull bar
    const dx = 2.5 + sx * 0.5, o = { p: 5, e: false };
    for (const e of [-1, 1]) b.box({ ...o, m: FR }, 0.07, 2.2, 0.1, dx + e * 0.46, 0.15, Z1 + 0.19);
    b.box({ ...o, m: FR }, 0.96, 0.1, 0.1, dx, 2.25, Z1 + 0.19); b.box({ ...o, m: 'r_dark' }, 0.9, 0.28, 0.1, dx, 0.15, Z1 + 0.19);
    b.box({ ...o, m: 'r_steel', s: false }, 0.03, 0.7, 0.05, 2.5 + sx * 0.12, 0.95, Z1 + 0.26);
  }
  b.box({ p: 5, m: 'glass', e: false, a: 'fade' }, 0.1, 2.2, 4.6, X0 - 0.12, 0.8, -0.2);
  b.box({ p: 5, m: 'glass', e: false }, 0.1, 1.2, 1.5, X1 + 0.1, 1.1, 0);
  b.box({ p: 5, m: 'steel', a: 'drop' }, 1.8, 0.18, 3.4, X1 + 0.9, 3.0, 0);
  if (b.photo) { signBand(b, 5, -6.4, 4.9, 4.8, 1.5, 5.93, 'r_accent'); signBand(b, 5, 2.5, 3.55, 10, 0.55, Z1 + 0.25, 'r_accent'); }   // blank bands (r9 M17: the cream letter blocks stood in for a brand name)
  else {
    b.box({ p: 5, m: 'accent', a: 'drop' }, 4.8, 1.5, 0.14, -6.4, 4.9, 5.86);
    b.box({ p: 5, m: 'accent', a: 'drop' }, 10, 0.55, 0.12, 2.5, 3.55, Z1 + 0.2);
  }
  if (b.photo) {   // C44: three 0.95 m metal awnings over the front glass, tipped out 7 degrees, with a fascia; a blank monument by the exit drive
    const A = { p: 5, m: 'r_frame', e: false, a: 'drop' };
    for (const [cx, w] of [[-1.3, 3.2], [2.5, 2.4], [6.3, 3.2]]) { b.box(A, w, 0.06, 0.95, cx, 3.19, Z1 + 0.62, 0, 0, 0.12); b.box(A, w, 0.16, 0.05, cx, 3.0, Z1 + 1.115); }
    const mx = 26, mz = 29.2, K = { p: 4, m: 'r_brick', a: 'drop' };
    b.box(K, 2.9, 0.5, 0.8, mx, 0, mz); for (const sx of [-1, 1]) b.box(K, 0.35, 1.45, 0.6, mx + sx * 1.2, 0.5, mz);   // brick base and piers
    signBand(b, 5, mx, 0.75, 1.9, 1.05, mz, 'r_accent');   // the accent panel, no name
    b.box({ p: 4, m: 'roof', e: false, a: 'drop' }, 3.0, 0.14, 0.75, mx, 1.95, mz);   // cap
  }
  if (b.photo) {   // generic drive-thru gear (no brand): menu board cabinet with a canopy, order-point speaker post 3.5 m ahead, height-clearance bar at the lane entry
    const o = { p: 5, e: false, a: 'drop' }, D = { ...o, m: 'r_dark' }, mx = 16.7, mz = -6.5;
    b.box({ ...o, m: 'r_cast' }, 0.9, 0.3, 3.0, mx, 0, mz);                                  // plinth
    b.box({ ...o, m: 'r_frame', s: true }, 0.4, 2.2, 2.7, mx, 0.3, mz);                      // cabinet
    b.box({ ...o, m: 'r_lamp', s: false }, 0.04, 1.8, 2.3, mx - 0.22, 0.5, mz);              // lit panel, facing the lane (-x)
    for (let i = 1; i < 4; i++) b.box({ ...D, s: false }, 0.06, 1.8, 0.05, mx - 0.23, 0.5, mz - 1.15 + i * 0.575);   // 4 menu tiles
    b.box({ ...D, s: false }, 0.06, 0.05, 2.3, mx - 0.23, 1.4, mz); b.box({ ...D, s: false }, 0.06, 0.4, 2.3, mx - 0.23, 1.95, mz);   // tile row break, header strip
    b.box({ ...o, m: 'r_frame', s: true }, 1.2, 0.1, 3.0, mx - 0.25, 2.55, mz, 0, 0.12);    // canopy
    const sx = 14.3, sz = mz + 3.5;                                                           // order point
    b.box({ ...o, m: 'r_cast' }, 0.5, 0.2, 0.5, sx, 0, sz);
    b.cyl({ ...o, m: 'r_frame' }, 0.1, 1.5, sx, 0.2, sz, 'y', 8);
    b.box({ ...o, m: 'r_frame' }, 0.4, 0.5, 0.2, sx - 0.05, 1.3, sz); b.box({ ...o, m: 'r_lamp', s: false }, 0.02, 0.3, 0.14, sx - 0.26, 1.4, sz);
    for (const px of [9.2, 15.0]) b.cyl({ ...o, m: 'r_frame' }, 0.1, 3.2, px, 0, -11, 'y', 8);   // clearance bar: two posts, a yellow bar hung at 2.6 m
    b.box({ ...o, m: 'r_yellowm' }, 5.4, 0.18, 0.1, 12.1, 2.55, -11); b.box({ ...D, s: false }, 0.5, 0.2, 0.12, 9.9, 2.54, -11); b.box({ ...D, s: false }, 0.5, 0.2, 0.12, 14.3, 2.54, -11);
  } else b.box({ p: 5, m: 'line' }, 0.3, 2.0, 2.4, 16.6, 0.4, -6.5).cyl({ p: 5, m: 'steel', e: false }, 0.06, 0.5, 16.6, 0, -6.5, 'y', 6);
  if (b.photo) {   // service side (rear, -z): back door with a hood light and a kick plate, a grease bin, a dumpster enclosure with gates
    const o = { p: 5, e: false, a: 'drop' };
    b.box({ ...o, m: 'r_dark', s: true }, 1.0, 2.15, 0.08, 6.05, 0.15, Z0 - 0.13); b.box({ ...o, m: 'r_steel', s: false }, 0.05, 0.3, 0.05, 5.7, 1.0, Z0 - 0.19);
    b.box({ ...o, m: 'r_frame' }, 0.4, 0.14, 0.3, 6.05, 2.45, Z0 - 0.3); b.box({ ...o, m: 'r_lamp', s: false }, 0.3, 0.04, 0.22, 6.05, 2.4, Z0 - 0.3);   // hood light
    b.box({ ...o, m: 'r_cast' }, 2.0, 0.12, 1.6, 6.05, 0.15, Z0 - 1.0);                        // landing slab
    b.box({ ...o, m: 'r_dark', s: true }, 1.3, 1.0, 0.9, 3.2, 0.15, Z0 - 0.7); b.box({ ...o, m: 'r_steel' }, 1.35, 0.06, 0.95, 3.2, 1.15, Z0 - 0.7);   // grease bin and lid
    const ex = -3.5, ez = -12.5, W = 3.8, Dp = 3.0, ew = { ...o, m: 'r_cast', s: true };   // enclosure: three 1.8 m walls, double gate toward the lane
    b.box(ew, W, 1.8, 0.2, ex, 0.15, ez - Dp / 2); for (const sx of [-1, 1]) b.box(ew, 0.2, 1.8, Dp, ex + sx * W / 2, 0.15, ez);
    for (const sx of [-1, 1]) b.box({ ...o, m: 'r_dark', s: true }, W / 2 - 0.15, 1.7, 0.06, ex + sx * (W / 4), 0.2, ez + Dp / 2);
    b.box({ ...o, m: 'r_steel', s: true }, 2.4, 1.2, 1.7, ex, 0.15, ez - 0.2); b.box({ ...o, m: 'r_dark' }, 2.5, 0.1, 1.8, ex + 0.05, 1.35, ez - 0.2, 0.1);   // the dumpster and its lid
    b.box({ p: 5, m: 'r_cast', e: false, s: false, a: 'drop' }, W + 1, 0.05, Dp + 1.5, ex, 0.04, ez);   // pad
  }
  // kitchen line, hood, walk-in, counter, dining
  b.box({ p: 5, m: KIT, a: 'drop' }, 4.6, 0.7, 1.3, 3.2, 2.2, -5.2);
  b.box({ p: 5, m: KIT, solid: true }, 4.4, 0.95, 0.9, 3.2, 0.15, -5.3);
  b.box({ p: 5, m: R('wall', 'r_gyp'), solid: true }, 3.2, 0.95, 0.75, 1.6, 0.15, -2.2);
  b.box({ p: 5, m: R('wall', 'r_gyp'), solid: true }, 2.4, 2.8, 2.8, 7.4, 0.15, -3.4);
  b.box({ p: 5, m: KIT, solid: true }, 6, 1.05, 0.8, 1.5, 0.15, 0.3);
  for (const [x, z] of [[-7.4, 3.2], [-7.4, 0.8], [-7.4, -1.4], [-4.6, 1.2], [-2.4, 3.2]]) {
    b.box({ p: 5, m: R('wall', 'r_ply') }, 0.9, 0.75, 0.9, x, 0.15, z);   // table
    b.box({ p: 5, m: R('steel', 'r_dark'), e: false }, 1.4, 0.45, 0.4, x, 0.15, z + 0.75);   // booth seat
  }
  for (const x of [-6, -1, 4]) b.box({ p: 5, m: 'light', e: false, s: false, a: 'fade' }, 1.2, 0.04, 0.6, x, 2.95, 2.2);
  // poles: on the lot's head line (mid island, door-side cap) and at the paving edge facing in; never in a lane or a stall
  for (const [x, z] of [[-11.6, 19.8], [6.4, 19.8], ...(b.photo ? [[-21.1, -8], [23.1, 20], [20.1, -16]] : [[-30.4, -8], [30.4, 20], [30.4, -16]])]) lightPole(b, 5, x, z, 8);   // C44: the edge poles follow the cut-back paving

  yield;
  // ---- 6 Opening day ----
  // one head-to-head bay between a 6.1 m front aisle and a 5.7 m back aisle; islands and curbs come with the paving
  const lot = bay(b, b.photo ? 5 : 6, b.photo ? 5 : 4, -29.6, 6.4, 19.8, { islands: [-11.6], ada: 1, adaAt: 6.4, adaSign: [5, 6], wear: 6 });   // wear from opening day, in the cars' contact layer
  const lane = { p: b.photo ? 5 : 6, m: 'stripe', e: false, s: false, a: 'fade' };
  b.box(lane, 0.12, 0.012, 22, 12.0 - 2.4, 0.06, -3.5);
  b.box(lane, 26, 0.012, 0.12, 0, 0.06, -13.8);
  if (b.photo) {   // lane striping: dashed outer edge, a solid stop bar at the clearance bar, painted arrows (shaft + two barbs) pointing the way to the window
    for (let z = -10; z < 8; z += 2) b.box(lane, 0.12, 0.012, 1.0, 15.0, 0.06, z);
    b.box(lane, 5.4, 0.012, 0.3, 12.3, 0.06, -12);
    for (const z of [-8.6, -3.2, 3.2]) {
      b.box(lane, 0.22, 0.012, 1.7, 12.4, 0.06, z);
      for (const sg of [-1, 1]) b.box(lane, 0.2, 0.012, 0.8, 12.4 - sg * 0.28, 0.06, z + 0.58, sg * 0.785);
    }
  } else for (const z of [-8, -2, 4]) b.box(lane, 0.5, 0.012, 1.6, 12.6, 0.06, z).box(lane, 1.3, 0.012, 0.4, 12.6, 0.06, z + 0.9);
  yield;   // a step of its own: the build is sliced (Stage.warm)
  // drive-thru queue: along the back lane toward +x, then up the right lane to the window (x 9.9, z 0)
  [[12.4, 8.5, 0], [12.4, 0.6, 0], [12.4, -8, 0], [-6, -16, Math.PI / 2]].forEach(([x, z, ry], i) => b.car({ p: 6, a: 'drop' }, x, z, ry, b.photo ? ['rGrey', 'rWhite', 'rNavy', 'rSilver'][i] : 'wall', b.photo ? ['csuv', 'sedan3', 'suv', 'xsuv'][i] : undefined));   // r9: four different cars in the queue (were four identical white ones)
  reserve(lot.slots, -5.35, 17.15);   // phase 7: the service SUV's stall
  yield* parkG(b, 6, rng(5), lot.slots, [2.5, 5], 8, 36, 20, 52);
  for (const [x, z] of [[22, -10], [-29.6, 19.8], [-34, 4], [35, 26], [-34, -18]]) b.tree({ p: 6 }, x, z, 4.5, 'deciduous');   // r10b (owner: smaller trees, none over a drive): the tree well, the end cap, and three on the lawn 3 m clear of the paving (x +-31)

  yield;
  // ---- 7 Ongoing care ----
  b.careVisit([[-38, 12.3], [-14, 12.3], [-8.2, 12.6], [-5.8, 14.2], [-5.35, 15.8], [-5.35, 17]],
    [[-4.1, 18.6], [-4, 15.6], [-3.98, 14.3], [-2.5, 11], [1, 8.6], [2.2, 6.2], [2.4, 4.6], [2.5, 2.8]]);

  if (b.photo) {
    // AO at the wall feet, neighbour roofs, planting at the front, people (a couple at the order window, one at the door), the road round the parcel
    footRect(b, 2, X0, Z0, X1, Z1);
    roofCap(b, -52, -2, 18, 14, 5.5); roofCap(b, 54, -6, 24, 16, 6.5);
    // D107: the neighbours' front (z 5 / 2, toward the lot and road): a muted glass band on 1.5 m mullions with a dark door, 5 cm proud, and one raised parapet step
    const shopFront = (cx, zf, w, k) => {
      const n = Math.round(w / 1.5), sp = w / n, x0 = cx - w / 2, o = { p: 0, m: 'r_tlineC', e: false, s: false, a: 'fade', tint: '#271f18' };   // F2: frames ride the far tree line's matte tinted group (one draw call fewer than an own r_frame group)
      b.box({ p: 0, m: 'ghostGlass', e: false }, w, 3, 0.1, cx, 0.15, zf);
      for (let i = 0; i <= n; i++) b.box(o, 0.06, 3, 0.1, x0 + sp * i, 0.15, zf + 0.07);
      b.box(o, w, 0.06, 0.1, cx, 2.6, zf + 0.07);   // transom over the door
      b.box(o, sp - 0.1, 2.4, 0.2, x0 + sp * (k + 0.5), 0.15, zf + 0.05);   // entry door, front 15 cm off the wall
    };
    shopFront(-52, 5, 12, 6); shopFront(54, 2, 15, 2);
    parapetSteps(b, { p: 0, m: 'ghost' }, { p: 0, m: 'r_cop', e: false, s: false }, 5, 5.5, 0.8, [[-60, -53, 0.9]]);
    parapetSteps(b, { p: 0, m: 'ghost' }, { p: 0, m: 'r_cop', e: false, s: false }, 2, 6.5, 0.8, [[57, 64, 1.0]]);
    entryGlow(b, 6, 2.5, Z1 + 0.3, 10.4, 3.5, { d: 3 });   // r10b (owner: light under the banner at the main entrance): the storefront under the sign band, from opening day
    bed(b, 6, -2.9, 5.5, -1.0, 6.4, 1.1, 0.45, 0.15, 3); bed(b, 6, 8.2, 5.5, 9.9, 6.4, 1.1, 0.45, 0.15, 3);   // C47: flowers at the front edge
    bed(b, 6, 19.5, -13, 20.7, 6.5, 2.0, 0.55); bed(b, 6, -12, -20.2, 12, -19.1, 2.4, 0.55); bed(b, 6, 24.4, 29.7, 27.6, 30.4, 1.1, 0.4);   // C44: shrub rows in the east and rear buffers, a low bed at the monument
    for (const [x, z] of [[26.5, 15], [-26.5, -2]]) b.tree({ p: 6 }, x, z, 4.5, 'deciduous');   // C44: buffer trees (with the one at x 22, the old tree well's)
    [[10.9, 3.4, -1.6], [-1.2, 8.2, 0.4], [4.8, 8.6, 2.0]].forEach(([x, z, ry], i) => person(b, 6, x, z, ry, (i * 0.43) % 1, 0.97 + 0.04 * i));
    yield;   // a step of its own: the build is sliced (Stage.warm)
    toilet(b, [1, 5], -14, -10, 0.2);
    pickup(b, [1, 5], -20, 9, Math.PI / 2, '#d9dadb'); pickup(b, [2, 5], 19.5, 10, -Math.PI / 2 + 0.2, '#3d4a63');
    crew(b, [1, 1], [[7, 4, 3.2], [-4, -2, 1.4], [12, -8, 0.6], [18, 3, 2.4], [-12, 6, 4.6]]);
    pallet(b, [1, 1], -17, -4, 0.1, 'rebar');
    crew(b, [2, 2], [[-3, 0.5, 0.4, 0.15], [4, -3, 2.2, 0.15], [-8, 3, 3.4], [-6.4, 8, 1.2], [10, -3, 2]]);
    pallet(b, [2, 2], -15, -6.5, 0, 'joists');
    crew(b, [3, 3], [[-3, 1, 0.4, 0.15], [5, 0, 2.2, 0.15], [-7, -2, 3.4, 0.15], [11, 4, 1.2], [8, 8, 2]]);
    pallet(b, [3, 3], 14, 8, Math.PI / 2, 'duct'); pallet(b, [3, 3], -17, -4, 0, 'pipe');
    crew(b, [4, 4], [[-12, 7, 0.4], [3, 7.5, 2.2], [14, 4, 3.4], [-1, 12, 1.2], [11, -3, 2]]);
    pallet(b, [4, 4], -14, 6.6, 0.2, 'drywall'); pallet(b, [4, 4], 14, 9, 0.1, 'studs');
    crew(b, [5, 5], [[-4, 8, 0.4], [3, 8, 2.2], [14, 3, 3.4], [-8, 11, 1.2], [9, 2, 2]]);
    pallet(b, [5, 5], 5, 10, 0.3, 'glass');
    yield;   // a step of its own: the build is sliced (Stage.warm)
    // r10: the pad's road runs on to the horizon, a side street crosses it to the east, and a driveway by the drive-thru exit leads in
    farContext(b, 0, 2, rng, streets(b, { z0: 33.5, x0: 70, drives: [[13, 22, 31]] }));
  }

  // contact shadows: the pad building (from the frame) and the neighbour pads
  b.contact(2, 0, -0.5, 18, 11, 0, 1.8).contact(0, -52, -2, 18, 14, 0, 2.2).contact(0, 54, -6, 24, 16, 0, 2.2);

  b.anchor('site', -14, 0.6, 12).anchor('framing', -6.4, 7.2, 4.5).anchor('rtu', -4.5, H + 2.3, -3.8)
    .anchor('paving', -20, 0.4, 2).anchor('drivethru', X1 + 0.9, 2.2, 0).anchor('storefront', 2.5, 2, Z1 + 0.3)
    .anchor('lot', -12, 0.5, 17.5).anchor('kitchen', 3.2, 2.4, -5.2).anchor('roof', 3, H + 0.8, 1.5)
    .anchor('lighting', 20, 8.3, 22).anchor('plumbing', 6, 0.5, -9.2);
}
