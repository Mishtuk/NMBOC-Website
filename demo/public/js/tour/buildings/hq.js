// D. Ivyland HQ, a stylized massing (refine-2 8.1). Generic shapes and sizes, NOT measured or traced from any map,
// photo or street view: no doors, docks, fences, gates, cameras, signs, text, roads, neighbours or real lot layout.
// The whole model is yawed 20 degrees (config.yaw) so it never shows the real orientation. As built only: no phases.
// Model space: hall x -32..32, z -20..20, front faces +z; the wing sits on the front's left third; the lot is in front.

import { rng } from './common.js';

const deg = (d) => (d * Math.PI) / 180;

const TARGET = [0, 3, 18];
const RADIUS = 54;   // bounding radius of hall + lot + trees around TARGET (metres)
// 8.2 asks for radius x 1.35; with the stage's 36 degree lens that crops the hall to its middle, so the distance is the
// radius x 1.35 x 1.5: the whole site in frame with room round it (art-director call, see the W6 report).
const DIST = RADIUS * 1.35 * 1.5;

/** Orbit camera at azimuth `az` degrees right of the front, `el` degrees up, `dist` metres from `target` (model space). */
export function orbitCam(target, az, el, dist) {
  const a = deg(az), e = deg(el);
  return [target[0] + dist * Math.sin(a) * Math.cos(e), target[1] + dist * Math.sin(e), target[2] + dist * Math.cos(a) * Math.cos(e)];
}

export const config = {
  asBuilt: true,
  spin: 1,   // 8.2: one turn per 60 s
  yaw: deg(20),
  target: TARGET,
  cam: orbitCam(TARGET, 35, 24, DIST),   // 8.2: front-right, 24 degrees up
  fitW: 40,
  minD: 16,
  maxD: 280,
  walk: { x: 8, z: 46, yaw: 0 },
  bounds: [-62, 62, -46, 66],
  shadow: { r: 64, cx: 0, cz: 16 },
};

export function build(b) {
  const H = 8.5;
  const site = { p: 0, e: false, s: false, a: 'fade' };

  // ---- ground: lawn, walks, lot ----
  b.box({ ...site, m: 'lawn' }, 140, 0.03, 110, 0, 0, 10);
  b.box({ p: 0, m: 'concrete', e: false, s: false }, 31, 0.08, 2.6, 16.5, 0.03, 21.3);       // walk along the hall front
  b.box({ p: 0, m: 'concrete', e: false, s: false }, 32, 0.08, 2.6, -14, 0.03, 31.3);        // walk along the wing front
  b.box({ ...site, m: 'asphalt' }, 70, 0.05, 26, 0, 0.03, 46);
  b.box({ p: 0, m: 'concrete', s: false }, 70.6, 0.15, 0.3, 0, 0, 33).box({ p: 0, m: 'concrete', s: false }, 70.6, 0.15, 0.3, 0, 0, 59);
  const stripe = { ...site, m: 'stripe' };
  for (let x = -33.6; x <= 33.61; x += 2.8) {
    b.box(stripe, 0.12, 0.012, 5, x, 0.09, 36.2);
    b.box(stripe, 0.12, 0.012, 5, x, 0.09, 55.8);
  }

  // a few parked cars for scale: a random handful, never a parking count
  const r = rng(11);
  const bodies = ['wall', 'steel', 'wing', 'wall', 'duct'];
  const taken = new Set();
  for (let i = 0; i < 24; i++) {
    const row = i % 2, slot = Math.floor(r() * 24);
    if (r() < 0.55 || taken.has(`${row}-${slot}`)) continue;
    taken.add(`${row}-${slot}`);
    const x = -32.2 + slot * 2.8, z = row ? 55.8 : 36.2;
    b.car({ p: 0, m: 'wall', a: 'drop' }, x, z, row ? 0 : Math.PI, bodies[i % bodies.length]);
  }

  // ---- main hall: box, plinth, pilasters, parapet, roof ----
  b.box({ p: 0, m: 'wall', solid: true }, 64, H, 40, 0, 0, 0);
  b.box({ p: 0, m: 'concrete', e: false }, 64.3, 0.5, 40.3, 0, 0, 0);
  const pil = { p: 0, m: 'wall' };
  for (let x = -24; x <= 24.01; x += 8) {
    b.box(pil, 0.7, H + 0.6, 0.3, x, 0, -20.1);
    if (x > 2) b.box(pil, 0.7, H + 0.6, 0.3, x, 0, 20.1);   // the wing covers the front's left third
  }
  for (let z = -12; z <= 12.01; z += 8) b.box(pil, 0.3, H + 0.6, 0.7, -32.1, 0, z).box(pil, 0.3, H + 0.6, 0.7, 32.1, 0, z);
  const par = { p: 0, m: 'wall' };
  b.wall(par, -31.85, -19.85, 31.85, -19.85, 0.6, 0.3, H).wall(par, -31.85, 19.85, 31.85, 19.85, 0.6, 0.3, H);
  b.wall(par, -31.85, -19.85, -31.85, 19.85, 0.6, 0.3, H).wall(par, 31.85, -19.85, 31.85, 19.85, 0.6, 0.3, H);
  b.box({ p: 0, m: 'roof', e: false }, 63.4, 0.06, 39.4, 0, H + 0.02, 0);
  for (const x of [-12, 0, 12]) b.box({ p: 0, m: 'steel', a: 'drop' }, 2.4, 1.2, 1.6, x, H + 0.06, 0);

  // ---- front wing: lower box, flat roof with a thin edge, one glass ribbon round its front and sides ----
  const WX = -14, WZ = 25, WH = 5.5;
  b.box({ p: 0, m: 'wing', solid: true }, 30, WH, 10, WX, 0, WZ);
  b.box({ p: 0, m: 'concrete', e: false }, 30.3, 0.5, 10.15, WX, 0, WZ + 0.07);
  b.box({ p: 0, m: 'roof', a: 'drop' }, 30.6, 0.35, 10.6, WX, WH, WZ + 0.1);
  const glass = { p: 0, m: 'glass', e: false };
  b.box(glass, 30.12, 0.9, 0.1, WX, 2.2, WZ + 5.03);
  b.box(glass, 0.1, 0.9, 10, WX - 15.03, 2.2, WZ).box(glass, 0.1, 0.9, 10, WX + 15.03, 2.2, WZ);

  // ---- trees: one regular row along each long edge of the lot, 7 m apart ----
  const tree = (x, z) => {
    b.cyl({ p: 0, m: 'trunk', e: false }, 0.18, 1.6, x, 0, z, 'y', 6);
    b.ico({ p: 0, m: 'crown', e: false, a: 'drop' }, 2.2, x, 1.6 + 1.9, z);
  };
  for (const x of [4, 11, 18, 25, 32]) tree(x, 27.4);
  for (const x of [-14, -7, 0, 7, 14]) tree(x, 62.2);

  b.contact(0, 0, 0, 64, 40, 0, 2.4).contact(0, WX, WZ, 30, 10, 0, 1.6);
}
