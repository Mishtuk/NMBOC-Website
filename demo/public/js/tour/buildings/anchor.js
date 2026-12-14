// A. Anchor store in a shopping centre: ~25,000 sq ft box (50 x 46 m), tall parapet entry, dimmed neighbours, parking.
// Units are metres. The storefront faces +z; the box spans x -25..25, z -46..0.
import { rng, bay, parkG, reserve, regularsG, lightPole } from './common.js';
import { excavator, crane, pickup, boxTruck, toilet, crew, pallet, fence, hung, mullions, signBand, pile, board } from './site.js';
import { REMAP, KEEP_UV, RIG, FOG, ground, makeMaterials, aoStrip, footRect, person, bed, farContext, streets, roofCap, entryGlow, parapetSteps, pylon } from './retail.js';
import { drain } from '../real.js';

export const config = {
  target: [0, 1, -12],
  cam: [60, 46, 70],
  fitW: 32,   // half-width (m) kept in frame on a phone
  minD: 18,
  maxD: 190,
  walk: { x: 0, z: 24, yaw: 0 },
  bounds: [-68, 68, -58, 60],
  shadow: { r: 78, cx: 0, cz: -6 },
  real: { rig: RIG, fog: FOG, ground },   // the tour page's realistic look (stage option photo): HQ sky and light, procedural materials
};

// painted tilt-up panels in a warm greige, EIFS entry tower, split-face wainscot, a dark teal sign band (no name, no logo)
export const materials = makeMaterials({ panel: '#afa491', trim: '#716b60', eifs: '#b9b2a0', accent: '#245f96', nbr: '#bab4a7', topY: 8.9, center: [0, -10], block: '#8d8a84' });

/** r8 G10: the finished storefront's front face as line segments [x0, y0, z0, x1, y1, z1, ...], for the Home hero's first drawing
 *  only (stage.enableProgress, tools/blueprint.mjs): the glazing outline with its mullions and transom, and the entrance pair.
 *  Front face only, no sign lettering. The numbers are those of "5 Fixtures and storefront" in build(); the sidewalk's own edge
 *  is the sill line, and the sign band, canopy and parapet are already in the drawing as their own edges. */
export function storefront() {
  const z = 0.42, s = [], L = (x0, y0, x1, y1) => s.push(x0, y0, z, x1, y1, z);
  L(-8.8, 4.75, 8.8, 4.75); L(-8.8, 0.15, -8.8, 4.75); L(8.8, 0.15, 8.8, 4.75);   // glazing: head and jambs
  for (const x of [-6.6, -4.4, -2.2, 2.2, 4.4, 6.6]) L(x, 0.15, x, 4.75);          // mullions
  L(-8.8, 2.5, 8.8, 2.5); L(0, 2.5, 0, 4.75);                                      // transom
  L(-2.2, 2.18, 2.2, 2.18); L(0, 0.15, 0, 2.18);                                   // entrance: header and the doors' meeting line
  return s;
}

export const build = (b) => drain(buildG(b));
/** build() a section per step (Stage.warm runs it in tasks of about 40 ms; same order, same rng calls). */
export function* buildG(b) {
  const W = 25, D = -46, H = 8.9;
  const ctx = { e: false, s: false };
  const R = (s, r) => (b.photo ? r : s);   // the drawn model's palette key, or the realistic material
  if (b.photo) { b.remap = { ...REMAP, wall: 'r_panel' }; for (const k of KEEP_UV) b.keepUV.add(k); }
  if (b.photo) b.hero = [[34, 52]], b.cams = [[60, 46, 70], [0, 1.7, 24], [34, 5.5, 52], [57.5, 1.3, 59.5], [61, 1.2, 51.4], [6, 1.8, 18]];   // cams: orbit, walk and shot cameras, so cars near any of them get the near model;   // ground points under the hero cameras (cars within 25 m: full model; crowns within 20 m: denser cards)
  const C1 = R('concrete', 'r_cast'), EX = R('steel', 'r_yellowm');   // formed concrete; excavator yellow

  // ---- existing context (p 0) ----
  b.box({ p: 0, m: 'asphalt', ...ctx, a: 'fade' }, 136, 0.04, 56, 0, 0, 33);
  b.box({ p: 0, m: 'asphalt', ...ctx, a: 'fade' }, 136, 0.04, 14, 0, 0, -53);
  b.box({ p: 0, m: 'concrete', s: false }, 136, 0.15, 5, 0, 0, 2.5);
  for (const sx of [-1, 1]) {
    const cx = sx * 45;
    b.box({ p: 0, m: 'ghost' }, 38.8, 7, 40, cx - sx * 0.4, 0, -20);   // r9 M15: the neighbours abut the anchor (a 1 m strip of lawn showed between them)
    if (b.photo) parapetSteps(b, { p: 0, m: 'ghost' }, { p: 0, m: 'r_cop', e: false, s: false }, 0, 7, 0.8, [[sx * 25.2, sx * 31.5, 1.0], [sx * 42, sx * 56, 1.6]]);   // C42: a step up from the anchor's side and the raised centre bay, capped
    else b.box({ p: 0, m: 'ghost' }, 14, 1.6, 1.2, cx + sx * 4, 7, -0.4);
    b.box({ p: 0, m: 'ghostGlass', e: false }, 28, 3.2, 0.1, cx, 0.15, 0.05);
    if (b.photo) { mullions(b, 0, cx, 28, 0.15, 3.2, 0.05); signBand(b, 0, cx, 4.3, 10, 1.1, 0.07, 'r_sign', 'fade'); }
    b.box({ p: 0, m: 'ghost' }, 34, 0.3, 2.6, cx, 3.7, 1.3);
  }
  // the centre's lot (existing): storefront sidewalk z 0..5, fire lane z 5..12, three head-to-head bays with 7.3 m aisles,
  // a 10 m spine aisle from the door (x -5..5); curbed islands at every row end and mid-run; poles on the head line at the
  // spine-side caps and the mid islands (27.6 m apart), trees in the outer caps and along the far edge (phase 6)
  const BAYS = [17.5, 35.8, 54.1], SIDES = [[-61.6, -34, -6.4], [6.4, 34, 61.6]];
  const lot = [], isle = [];   // isle: C40 island trees (photo build only, so the Home hero is unchanged)
  for (const zc of BAYS) for (const [x0, mid, x1] of SIDES) {
    lot.push(bay(b, 6, 0, x0, x1, zc, { islands: [mid], ada: zc === BAYS[0] ? 2 : 0, adaAt: Math.abs(x0) < Math.abs(x1) ? x0 : x1, runP: b.photo ? (x0 < 0 ? [0, 6] : [6, 0]) : undefined }));   // r9 M13: the neighbours' half of the lot is in use in every phase; the store's own frontage is striped for opening day
    for (const x of [mid, Math.abs(x0) < Math.abs(x1) ? x0 : x1]) {   // C40: pole at one end of the island, a shade tree at the other, 7 m apart (parking-lots.md: 4.5 m or more)
      lightPole(b, 0, x, b.photo ? zc - 3.75 : zc);
      if (b.photo && (zc < 50 || x === mid)) isle.push([x, zc + 3.25]);   // the far bay's spine caps stay bare: the pylon sign stays clear and A within +15 % tris
    }
  }
  for (const sx of [-1, 1]) b.box({ p: 0, m: 'concrete', s: false }, 59, 0.15, 0.4, sx * 34.5, 0, 60.6);   // far curb, open at the spine

  yield;
  // ---- 1 Site and demolition ----
  b.box({ p: [1, 1], m: 'earth', e: false, s: false, a: 'fade' }, 52, 0.06, 48, 0, 0, -23);
  b.wall({ p: [1, 1], m: C1 }, -W, D, W, D, 0.45, 0.6);
  b.wall({ p: [1, 1], m: C1 }, -W, D, -W, 0, 0.45, 0.6);
  b.wall({ p: [1, 1], m: C1 }, W, D, W, 0, 0.45, 0.6);
  b.wall({ p: [1, 1], m: C1 }, -W, 0, W, 0, 0.45, 0.6);
  for (const x of [-15, -5, 5, 15]) for (const z of [-10, -19, -28, -37]) b.box({ p: [1, 1], m: C1 }, 1.8, 0.4, 1.8, x, 0, z);
  const r = rng(11);
  for (const [x, z, s] of [[-14, -31, 3.2], [9, -13, 2.4], [17, -36, 2.8], [-6, -7, 1.6], [2, -40, 2]]) {
    if (b.photo) pile(b, { p: [1, 1], m: 'r_pile' }, x, z, s, s * 0.7, x);
    else pile(b, { p: [1, 1], m: 'earth' }, x, z, s, s * 0.7, x, { RG: 2, SG: 9, gain: 1.4 });   // r9 H16: a soil heap, the pad's own soil colour at its foot and lighter up the slope (was a near-white concrete cone: "white blobs"); one triangle fewer than the cone
    b.box({ p: [1, 1], m: 'steel', e: false }, 1.4 + r() * 2, 0.4, 0.5, x + s * 0.6, 0, z + 1, r() * 3);
  }
  // excavator: 20 t, digging out the east side (drawn build: tracks, house, boom, stick, bucket)
  if (b.photo) excavator(b, [1, 1], 4.5, -23.8, Math.PI / 2 + 0.25);
  else {
    for (const z of [-24.9, -22.7]) {
      b.box({ p: [1, 1], m: 'line' }, 3.4, 0.8, 0.7, 6, 0, z);
      for (const x of [4.5, 7.5]) b.cyl({ p: [1, 1], m: 'steel', e: false }, 0.36, 0.74, x, 0.4, z, 'z', 8);
    }
    b.box({ p: [1, 1], m: EX }, 3, 1.4, 2.6, 6, 0.8, -23.8);
    b.box({ p: [1, 1], m: EX, e: false }, 0.8, 1.0, 2.5, 4.3, 1.0, -23.8);   // counterweight
    b.box({ p: [1, 1], m: 'glass' }, 1.1, 1.2, 1.1, 6.9, 2.2, -22.9);
    b.box({ p: [1, 1], m: EX, e: false }, 1.2, 0.1, 1.2, 6.9, 3.4, -22.9);
    b.strut({ p: [1, 1], m: EX, e: false }, [7.2, 1.9, -23.9], [10.6, 4.6, -23.9], 0.42, 0.5);   // boom
    b.strut({ p: [1, 1], m: EX, e: false }, [10.6, 4.6, -23.9], [12, 1.3, -23.9], 0.32, 0.4);    // stick
    b.box({ p: [1, 1], m: EX, e: false }, 1.0, 0.8, 1.2, 12.1, 0.45, -23.9, 0, -0.5);            // bucket
    b.pipe({ p: [1, 1], m: 'line', e: false, s: false }, [8.2, 2.5, -23.6], [10.2, 4.5, -23.6], 0.08);  // boom cylinder
  }
  if (b.photo) for (const x of [-15, -5, 5, 15]) for (const z of [-10, -19, -28, -37]) for (const [dx, dz] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]])
    b.cyl({ p: [1, 2], m: 'r_oxide', e: false, s: false }, 0.02, 0.9, x + dx, 0.4, z + dz, 'y', 5);   // rebar dowels standing out of each footing, until the columns are set
  // job-site trailer on blocks, portable toilet and storm pipe in the rear lot (until the walls close in)
  b.box({ p: [1, 3], m: R('wall', 'r_white') }, 12, 2.8, 3.0, -14, 0.6, -53);
  for (const x of [-19, -14, -9]) b.box({ p: [1, 3], m: 'line', e: false }, 0.5, 0.6, 2.6, x, 0, -53);
  for (const x of [-18, -16, -12, -10]) b.box({ p: [1, 3], m: 'line', e: false }, 1.2, 0.8, 0.05, x, 2.0, -51.48);
  b.box({ p: [1, 3], m: 'line', e: false }, 0.9, 2.1, 0.05, -14, 0.65, -51.48);
  b.box({ p: [1, 3], m: 'line', e: false }, 1.4, 0.15, 1.2, -14, 0.45, -50.9);   // steps
  if (b.photo) toilet(b, [1, 5], -5.5, -54, 0.1); else b.box({ p: [1, 3], m: 'line', e: false }, 1.2, 2.3, 1.2, -5.5, 0, -54);
  for (const [x, y, z] of [[30, 0.5, -52], [30, 0.5, -53.1], [30, 1.45, -52.55]]) b.cyl({ p: [1, 2], m: C1, e: false }, 0.5, 2.4, x, y, z, 'x', 10);
  // site fence (until the storefront goes in) and dumpster
  for (const [x0, z0, x1, z1] of [[-27, -48, 27, -48], [-27, -48, -27, 4], [27, -48, 27, 4], [-27, 4, -6, 4], [6, 4, 27, 4]]) {
    if (b.photo) fence(b, [1, z0 === z1 && z0 < 0 ? 3 : 4], x0, z0, x1, z1);   // posts every 3 m, dark-green privacy screen; r9 M14: the rear run comes down before the docks and their apron go in (it ran through them)
    else b.wall({ p: [1, 4], m: R('duct', 'r_chain'), e: false, s: false, a: 'fade' }, x0, z0, x1, z1, 1.8, 0.05);
  }
  b.box({ p: [1, 4], m: R('steel', 'r_pine') }, 2.6, 1.8, 6.8, 33, 0, 8.5, Math.PI / 2);   // dumpster in the staging lane, clear of the stalls

  yield;
  // ---- 2 Structure and framing ----
  b.box({ p: 2, m: 'concrete', s: false }, 50, 0.15, 46, 0, 0, -23);
  const wo = { p: 2, m: 'wall', solid: true };
  b.wall(wo, -W, D, W, D, H, 0.35);
  b.wall(wo, -W, D, -W, 0, H, 0.35);
  b.wall(wo, W, D, W, 0, H, 0.35);
  b.wall(wo, -W, 0, -9.6, 0, H, 0.35);
  b.wall(wo, 9.6, 0, W, 0, H, 0.35);
  b.box({ p: 2, m: 'wall' }, 19.2, H - 5.4, 0.35, 0, 5.4, 0);
  // tilt-up panels: caulked joints about every 7.6 m (25 ft) and a reveal at the roof line, on the sides and rear
  const joint = { p: 2, m: R('roof', 'r_steel'), e: false, s: false, fine: true };
  for (let k = 1; k < 6; k++) for (const sx of [-1, 1]) b.box(joint, 0.04, H - 0.02, 0.12, sx * (W + 0.19), 0, D + (k * -D) / 6);
  for (let k = 1; k < 7; k++) b.box(joint, 0.12, H - 0.02, 0.04, -W + (k * 2 * W) / 7, 0, D - 0.19);
  for (const sx of [-1, 1]) b.box(joint, 0.04, 0.1, 46.3, sx * (W + 0.19), 7.3, -23);
  b.box(joint, 50.3, 0.1, 0.04, 0, 7.3, D - 0.19);
  // temporary pipe braces holding the panels until the roof diaphragm is in (two per panel, inside)
  const brace = { p: [2, 3], m: R('steel', 'r_prim'), e: false, a: 'drop', fine: true };
  const TOP = b.photo ? [2, 5] : 2;   // steel inside the closed roof: out of the finished model (no view of it from outside)
  for (let k = 0; k < 6; k++) for (const f of [0.3, 0.7]) {
    const z = D + ((k + f) * -D) / 6;
    for (const sx of [-1, 1]) b.strut(brace, [sx * (W - 0.25), 5.6, z], [sx * (W - 4.6), 0.2, z], 0.09);
  }
  for (let k = 0; k < 7; k++) for (const f of [0.3, 0.7]) {
    const x = -W + ((k + f) * 2 * W) / 7;
    b.strut(brace, [x, 5.6, D + 0.25], [x, 0.2, D + 4.6], 0.09);
  }
  // steel: HSS columns on base plates, joist girders (Warren trusses, 1.1 m deep) on the column lines, open-web bar joists
  // between them at 2.5 m, half a bay off the column lines so the roof units sit between joists
  const web = { p: TOP, m: R('steel', 'r_prim'), e: false, a: 'drop', fine: true };
  for (const x of [-15, -5, 5, 15]) for (const z of [-10, -19, -28, -37]) {
    b.box({ p: 2, m: R('steel', 'r_oxide') }, 0.35, 7.3, 0.35, x, 0.15, z);
    b.box(web, 0.6, 0.05, 0.6, x, 0.15, z);    // base plate
    b.box(web, 0.5, 0.06, 0.5, x, 7.39, z);    // cap plate
  }
  const gw = { p: TOP, m: R('duct', 'r_prim'), e: false, a: 'drop', fine: true };   // girder webs: shop-primed grey like the joists
  const JX = []; for (let x = -23.75; x <= 23.8; x += 2.5) JX.push(x);
  for (const z of [-10, -19, -28, -37]) {
    b.box({ p: 2, m: R('steel', 'r_oxide'), a: 'drop' }, 49.6, 0.14, 0.3, 0, 7.41, z);   // top chord (joists bear on it)
    b.box({ p: 2, m: R('steel', 'r_oxide'), e: false, a: 'drop' }, 48.4, 0.12, 0.25, 0, 6.45, z);  // bottom chord
    JX.forEach((x, i) => {
      b.box(gw, 0.08, 0.84, 0.08, x, 6.57, z);
      if (i < JX.length - 1) b.strut(gw, i % 2 ? [x, 6.57, z] : [x, 7.41, z], i % 2 ? [x + 2.5, 7.41, z] : [x + 2.5, 6.57, z], 0.08);
    });
  }
  const jo = { p: TOP, m: R('duct', 'r_prim'), e: false, a: 'drop' };   // bar joists come shop-primed grey
  for (const x of JX) {
    if (!b.fine) { b.box(jo, 0.12, 0.35, 45.6, x, 7.55, -23); continue; }   // small screens: a plain bar
    b.box(jo, 0.12, 0.06, 45.6, x, 7.84, -23);   // top chord
    b.box(jo, 0.1, 0.05, 45.2, x, 7.55, -23);    // bottom chord
    for (let z = -45.2; z < -1.5; z += 2.2) b.strut(jo, [x, 7.58, z], [x, 7.84, z + 1.1], 0.05).strut(jo, [x, 7.84, z + 1.1], [x, 7.58, z + 2.2], 0.05);   // Warren web
  }
  // metal deck going down bay by bay from the rear (1.5 in type B, galvanized) and two bundles waiting on the joists
  const deck = { p: [2, 3], m: R('duct', 'r_deck'), e: false, a: 'drop' };
  b.box(deck, 50.2, 0.18, 18.1, 0, 7.9, -37);
  for (const x of [-12, 9]) b.box(deck, 6.2, 0.35, 0.95, x, 7.9, -24);
  // truck crane setting steel from the rear lot (construction yellow)
  if (b.photo) { crane(b, [2, 2], 14, 15, [3, 15.5, 2.5]); b.contact(2, 14, 15, 12, 7.5, 0, 1.2); }   // in the front lot beside the tower (the p2 camera frames the right side), so the carrier and outriggers are in frame
  else {
    const crane = { p: [2, 2], m: 'gas', e: false, a: 'drop' }, cline = { p: [2, 2], m: 'line', e: false, a: 'drop' };
    b.box(crane, 10, 1.3, 2.5, 6, 0.9, -54.5);
    b.box(crane, 2.2, 1.4, 2.5, 12, 2.2, -54.5);
    b.box(cline, 1.0, 0.9, 2.3, 12.4, 2.4, -54.5);   // cab glass
    for (const x of [2, 4.2, 8, 10.2]) b.cyl(cline, 0.5, 2.6, x, 0.5, -54.5, 'z', 10);
    for (const x of [1.5, 10.5]) for (const sz of [-1, 1]) b.box({ ...crane, e: false }, 0.3, 0.3, 2.3, x, 0.6, -54.5 + sz * 2.2);   // outriggers
    b.box({ ...crane, e: false }, 3.4, 1.6, 2.4, 4.5, 2.2, -54.5);   // superstructure
    b.strut({ ...crane, e: false }, [5, 3.4, -54.2], [1.5, 17, -40.5], 0.7, 0.55);   // boom over the rear wall
    b.pipe(cline, [1.5, 16.8, -40.5], [1.5, 9.4, -40.5], 0.04);
    b.box(cline, 0.5, 0.5, 0.4, 1.5, 9.0, -40.5);   // hook block
  }
  // entry tower frame, braced in its plane (hidden by the cladding from phase 4)
  for (const x of [-9.6, 9.6]) b.box({ p: 2, m: R('steel', 'r_oxide') }, 0.4, 12, 0.4, x, 0, 0.9);
  b.box({ p: 2, m: R('steel', 'r_oxide'), a: 'drop' }, 19.6, 0.5, 0.4, 0, 11.5, 0.9);
  b.box({ p: 2, m: R('steel', 'r_oxide'), a: 'drop' }, 19.6, 0.4, 0.4, 0, 8.6, 0.9);
  for (const x of [-9.4, 0.2]) {
    b.strut({ p: [2, 3], m: R('steel', 'r_oxide'), e: false, a: 'drop' }, [x, 9.0, 0.9], [x + 9.2, 11.5, 0.9], 0.1);
    b.strut({ p: [2, 3], m: R('steel', 'r_oxide'), e: false, a: 'drop' }, [x + 9.2, 9.0, 0.9], [x, 11.5, 0.9], 0.1);
  }
  // scissor lift
  b.box({ p: [2, 4], m: R('accent', 'r_orange') }, 1.2, 0.6, 2.6, -12, 0.15, -16).box({ p: [2, 4], m: 'steel', e: false }, 0.2, 4.2, 0.2, -12, 0.75, -16);
  b.box({ p: [2, 4], m: R('accent', 'r_orange') }, 1.3, 0.15, 2.8, -12, 4.95, -16);
  for (const sz of [-1, 1]) b.box({ p: [2, 4], m: 'steel', e: false, fine: true }, 0.05, 1.0, 2.8, -12 + sz * 0.62, 5.1, -16);   // guard rails

  yield;
  // ---- 3 MEP rough-in ----
  // rooftop units on curbs, one per ~360 m2 of sales floor: five 12.5 t units on the second bay from the rear, one 5 t
  // unit for the back of house; each centred between joists over its supply drop
  const RTU = [[-20, -32.5], [-10, -32.5], [0, -32.5], [10, -32.5], [20, -32.5]];
  const units = [];
  for (const [x, z] of RTU) {
    units.push(b.rtuUnit({ p: 3, a: 'drop' }, x, 8.1, z));
    b.box({ p: 3, m: 'duct', e: false, a: 'drop' }, 0.9, 1.9, 0.9, x, 6.0, z);   // supply drop through the deck
  }
  units.push(b.rtuUnit({ p: 3, a: 'drop' }, -12, 8.1, -41.5, 1.9, 1.2, 1.05));
  b.box({ p: 3, m: 'duct', e: false, a: 'drop' }, 0.7, 1.8, 0.7, -12, 6.1, -41.5);
  for (const [x, z] of [[17, -42.5], [20.5, -42.5], [-20, -43]]) b.exhaustFan({ p: 3, a: 'drop' }, x, 8.1, z);
  // gas: meter set on the east wall, riser over the parapet, then along the roof on pipe supports with a drop to each unit;
  // power: conduit beside it from the electrical room to each unit's disconnect
  const gas = { p: 3, m: 'gas', e: false, s: false, a: 'drop' }, cond = { p: 3, m: 'steel', e: false, a: 'drop' }, wire = { ...cond, fine: true }, ln3 = { p: 3, m: 'line', e: false, s: false, a: 'drop' };
  const GZ = -35.2, GY = 8.32;
  b.box(cond, 0.3, 0.45, 0.35, W + 0.4, 0.9, -42);   // meter
  b.box(gas, 0.25, 0.25, 0.25, W + 0.4, 1.5, -41.4);   // regulator
  b.pipe(gas, [W + 0.35, 0.15, -42.6], [W + 0.35, H + 0.45, -42.6], 0.06);
  b.pipe(gas, [W + 0.35, H + 0.45, -42.6], [W - 0.6, H + 0.45, -42.6], 0.06);
  b.pipe(gas, [W - 0.6, H + 0.45, -42.6], [W - 0.6, GY, -42.6], 0.06);
  b.pipe(gas, [W - 0.6, GY, -42.6], [W - 0.6, GY, GZ], 0.06);
  b.pipe(gas, [W - 0.6, GY, GZ], [-21.5, GY, GZ], 0.06);
  b.pipe(wire, [W - 0.6, GY, GZ + 0.35], [-21.5, GY, GZ + 0.35], 0.04);
  for (let x = W - 1.5; x > -21.5; x -= 2.5) b.box({ ...ln3, fine: true }, 0.2, 0.2, 0.75, x, 8.1, GZ + 0.15);   // supports
  for (const u of units) {
    const [gx, , gz] = u.gas, [px, , pz] = u.power;
    if (gz > GZ) {   // the sales-floor row, just in front of the run
      b.pipe(gas, [gx, GY, GZ], [gx, GY, gz], 0.04).pipe(gas, [gx, GY, gz], [gx, 8.75, gz], 0.04);
      b.pipe(wire, [px, GY, GZ + 0.35], [px, GY, pz], 0.03);
    } else {         // back-of-house unit: a branch back to its +z side
      b.pipe(gas, [gx, GY, GZ], [gx, GY, -40.5], 0.04).pipe(gas, [gx, GY, -40.5], [gx, 8.75, -40.5], 0.04);
    }
  }
  // gas-meter bollards, transformer on its pad and the service switchboard on the rear wall
  for (const z of [-43, -41]) b.cyl(gas, 0.11, 1.1, W + 1.2, 0, z, 'y', 8);
  b.box({ p: 4, m: 'concrete', e: false, a: 'drop' }, 2.8, 0.15, 2.4, 20, 0, -49.6);   // its pad, poured with the site concrete
  b.box({ p: 3, m: 'conifer' }, 2.0, 1.6, 1.7, 20, 0.15, -49.6);   // pad-mount transformer
  b.box({ p: 3, m: 'conifer' }, 1.8, 0.3, 0.15, 20, 1.2, -48.68);
  for (const [x, z] of [[18.4, -51.2], [21.6, -51.2], [18.4, -48], [21.6, -48]]) b.cyl(gas, 0.11, 1.1, x, 0, z, 'y', 8);
  b.box(cond, 2.4, 2.1, 0.45, 15.5, 0, D - 0.4);   // switchboard / meter centre
  b.pipe(cond, [15.5, 2.1, D - 0.4], [15.5, 4.2, D - 0.24], 0.06);
  // inside: supply mains under each unit, branch runs and diffusers below the joist girders; sprinkler mains; the
  // electrical room's panels and the fire riser
  for (const x of [-20, -10, 0, 10, 20]) b.box({ p: 3, m: 'duct', e: Math.abs(x) < 15, a: 'drop' }, 1.1, 0.65, 25, x, 5.6, -20.3);   // three outlined, as before
  for (const z of [-12, -22]) b.box({ p: 3, m: 'duct', a: 'drop' }, 44, 0.45, 0.65, 0, 5.7, z);
  for (const x of [-15, -5, 5, 15]) for (const z of [-12, -22]) b.box({ p: 3, m: 'duct', e: false, a: 'drop' }, 0.7, 0.3, 0.7, x, 5.4, z);
  if (b.photo) {   // sprinkler mains hang 0.35 m below the joists' bottom chords on rod hangers; branch lines drop lower, between the mains
    const sp = { p: [3, 5], m: 'r_spr', e: false, a: 'drop', s: false };
    for (const z of [-6, -24, -43.5]) hung(b, sp, [-24.6, 7.05, z], [24.6, 7.05, z], 0.09, 7.55, 2.5);   // half the branch lines, 0.5 m under the bottom chord
    hung(b, sp, [23.6, 7.05, -44.5], [23.6, 7.05, -5], 0.14, 7.55, 2.5);
    for (let x = -21.5; x < 22; x += 4) for (const [z0, z1] of [[-14.5, -6.5], [-23.5, -15.5], [-34, -24.5], [-43, -35]]) b.pipe({ ...sp, fine: true }, [x, 6.95, z0], [x, 6.95, z1], 0.035, 5);
  } else {
    for (const z of [-6, -15, -24, -34.5, -43.5]) b.cyl({ p: 3, m: 'line', e: false, a: 'drop', s: false }, 0.09, 49, 0, 7.15, z, 'x', 6);
    b.cyl({ p: 3, m: 'line', e: false, a: 'drop', s: false }, 0.14, 45, 23.6, 7.15, -23, 'z', 6);
  }
  b.box(ln3, 1.4, 2.1, 0.35, -20, 0.15, -45.6);
  b.box({ p: 3, m: 'line', e: false, a: 'drop', s: false }, 40, 0.08, 0.08, 0, 6.0, -45.6);
  for (const x of [-21, -19.5]) b.box(ln3, 0.08, 5.8, 0.08, x, 0.3, -45.6);
  for (const x of [19, 20.2, 21.4]) b.cyl(ln3, 0.09, 8.6, x, 0.15, -45.5, 'y', 6);
  b.cyl(cond, 0.4, 1.7, 23.4, 0.15, -44.8, 'y', 12);

  yield;
  // ---- 4 Close-in and finishes ----
  b.box({ p: 4, m: 'floor', e: false, s: false, a: 'fade' }, 49.3, 0.03, 45.3, 0, 0.15, -23);
  // r7 K2: "the roof deck closes the building in". In the orbit view the roof is closed all round and a cut-away over the sales
  // floor (x -21..21, z -28..-4) shows the work inside: the cut edge in section (galvanized deck, insulation board, membrane) and,
  // on the tour's realistic model, the closed deck ghosted over the opening. The full roof lands with opening day.
  const CUT = [-21, 21, -28, -4];
  const ring = [[50.3, 18.05, 0, -37.03], [50.3, 4.0, 0, -2], ...[-1, 1].map((sx) => [4.15, 24, sx * 23.075, -16])];   // [w, d, x, z]: rear, front, sides
  if (b.photo) {
    const cut = { p: [4, 5], v: 'orbit', a: 'drop', e: false };
    for (const [w, d, x, z] of ring) {
      b.box({ ...cut, m: 'r_deck' }, w, 0.06, d, x, 7.9, z);
      b.box({ ...cut, m: 'r_form' }, w, 0.1, d, x, 7.96, z);
      b.box({ ...cut, m: 'r_tpo' }, w, 0.04, d, x, 8.06, z);
    }
    b.box({ p: [4, 5], v: 'orbit', a: 'fade', e: false, s: false, m: 'r_ghost' }, CUT[1] - CUT[0], 0.04, CUT[3] - CUT[2], 0, 8.04, (CUT[2] + CUT[3]) / 2);
  } else for (const [w, d, x, z] of ring) b.box({ p: [4, 5], m: 'roof', v: 'orbit', a: 'drop' }, w, 0.25, d, x, 7.85, z);
  b.box({ p: [4, 5], m: R('roof', 'r_tpo'), v: 'walk', a: 'fade' }, 50.3, 0.25, 46, 0, 7.85, -23);
  b.box({ p: 6, m: R('roof', 'r_tpo'), a: 'fade' }, 50.3, 0.25, 46, 0, 7.85, -23);
  b.wall({ p: 4, m: R('wall', 'r_gyp'), solid: true }, -W, -36, -2.5, -36, 5.2, 0.2);
  b.wall({ p: 4, m: R('wall', 'r_gyp'), solid: true }, 2.5, -36, W, -36, 5.2, 0.2);
  b.wall({ p: 4, m: R('wall', 'r_gyp'), solid: true }, 14, -46, 14, -40, 3.2, 0.15);
  b.wall({ p: 4, m: R('wall', 'r_gyp'), solid: true }, 14, -40, 23, -40, 3.2, 0.15);
  // tower cladding, canopy, coping
  b.box({ p: 4, m: R('wall', 'r_eifs'), a: 'drop' }, 20.2, 6.6, 1.6, 0, 5.4, 1.0);
  for (const x of [-9.6, 9.6]) b.box({ p: 4, m: R('wall', 'r_eifs') }, 1.4, 12, 1.8, x, 0, 0.9);
  b.box({ p: 4, m: R('roof', 'r_trimP'), a: 'drop' }, 20.8, 0.4, 2.2, 0, 12, 0.9);
  if (b.photo) b.box({ p: 4, m: 'r_trimP', a: 'drop' }, 21.4, 0.22, 2.8, 0, 12.4, 0.9);   // C42: a second, wider cornice step
  b.box({ p: [4, 4], m: R('wall', 'r_prim'), a: 'drop' }, 17.6, 0.35, 3.4, 0, 4.9, 2.4);
  if (b.photo) {   // C43: a metal canopy, the accent only on a 0.45 m fascia round its three free edges
    b.box({ p: 5, m: 'steel', e: false }, 17.6, 0.35, 3.4, 0, 4.9, 2.4);
    b.box({ p: 5, m: 'accent', a: 'fade' }, 17.76, 0.45, 0.08, 0, 4.85, 4.14);
    for (const sx of [-1, 1]) b.box({ p: 5, m: 'accent', a: 'fade' }, 0.08, 0.45, 3.4, sx * 8.84, 4.85, 2.4);
  } else b.box({ p: 5, m: 'accent', a: 'fade' }, 17.6, 0.35, 3.4, 0, 4.9, 2.4);   // canopy takes the accent with the storefront
  if (b.photo) {   // the front opening is closed in temporarily: plywood below, clear poly sheet above with battens (the glazing replaces it in phase 5)
    board(b, [4, 4], -8.9, 8.9, 0.15, 1.6, 0.14);
    b.box({ p: [4, 4], m: 'r_glass', e: false, s: false, a: 'fade' }, 17.8, 3.2, 0.02, 0, 1.6, 0.15);
    for (let x = -8.9; x <= 8.91; x += 1.78) b.box({ p: [4, 4], m: 'r_wood', e: false, s: false, a: 'drop' }, 0.09, 3.2, 0.05, x, 1.6, 0.18);
    for (const y of [1.6, 3.2, 4.75]) b.box({ p: [4, 4], m: 'r_wood', e: false, s: false, a: 'drop' }, 17.8, 0.09, 0.05, 0, y, 0.18);
  }
  b.box({ p: 4, m: 'roof', e: false, a: 'drop' }, 50.8, 0.3, 0.6, 0, H, 0.1);
  for (const x of [-17.5, 17.5]) b.box({ p: 4, m: 'roof' }, 12, 0.2, 0.2, x, 5.6, 0.25);

  // coping on every parapet, EIFS cornice and split-face wainscot on the front, pilasters for rhythm
  // phase-4 detail shares a few option sets, so each colour stays one merged mesh (draw calls)
  const cope = { p: 4, m: 'roof', e: false, a: 'drop' }, C4 = { p: 4, m: 'concrete', e: false, a: 'drop' }, D4 = { p: 4, m: 'duct', e: false, a: 'drop' };
  const L4 = { p: 4, m: 'line', e: false, s: false, a: 'drop' }, S4 = { p: 4, m: 'steel', e: false, s: false, a: 'drop' };
  for (const sx of [-1, 1]) b.box(cope, 0.6, 0.3, 45.5, sx * W, H, -22.95);
  b.box(cope, 50.8, 0.3, 0.6, 0, H, D);
  for (const sx of [-1, 1]) {
    b.box({ ...cope, m: R('roof', 'r_trimP') }, 14.9, 0.45, 0.3, sx * 17.7, 7.9, 0.3);       // cornice band
    b.box({ ...C4, m: R('concrete', 'r_block') }, 14.9, R(0.9, 1.2), 0.1, sx * 17.7, 0.15, 0.22);   // wainscot
    for (const x of [17.5, 24.55]) b.box({ p: 4, m: R('wall', 'r_trimP'), e: false }, 1.2, 9.3, 0.36, sx * x, 0, 0.32);   // pilasters
    if (b.photo) b.box({ ...C4, m: 'r_block' }, 1.5, 1.25, 1.85, sx * 9.6, 0.15, 0.925);   // C42: the split-face wainscot round the tower pylons, 5 cm proud, its top 5 cm over the wings' (the wing reveals were dropped: 5 cm lines shimmer at orbit, blink 18.2 -> 19.1)
  }
  // overflow scuppers with conductor heads and downspouts on the rear (primary drains are inside; the sides abut the
  // neighbours)
  const rain = D4;
  const spout = (x, z, nx, nz) => {   // (x, z): outer wall face; (nx, nz): outward normal
    const o = (d) => [x + nx * d, z + nz * d];
    let [u, v] = o(-0.1);
    b.box({ ...rain, fine: true }, nz ? 0.35 : 0.6, 0.18, nz ? 0.6 : 0.35, u, 8.15, v);     // scupper through the parapet
    [u, v] = o(0.22); b.box(rain, nz ? 0.5 : 0.36, 0.5, nz ? 0.36 : 0.5, u, 7.55, v);     // conductor head
    [u, v] = o(0.16); b.box(rain, 0.18, 7.45, 0.18, u, 0.25, v);                           // downspout
    [u, v] = o(0.35); b.box({ ...rain, fine: true }, nz ? 0.18 : 0.5, 0.18, nz ? 0.5 : 0.18, u, 0.15, v);   // shoe
    [u, v] = o(0.75); b.box({ ...C4, fine: true }, nz ? 0.5 : 0.8, 0.08, nz ? 0.8 : 0.5, u, 0, v);   // splash block
  };
  for (const x of (b.photo ? [-21, -9, 17, 23] : [-21, -3, 12, 23])) spout(x, D - 0.175, 0, -1);
  // roof: walk pads from the hatch to the units, roof hatch with its safety rail, drains, vent stacks
  const walk = C4;
  b.box(walk, 43, 0.03, 0.75, 0, 8.1, -36.4);
  b.box(walk, 0.75, 0.03, 5.4, 8, 8.1, -39.9);
  b.box(D4, 0.95, 0.4, 1.15, 8, 8.1, -43.1);                  // hatch curb
  b.box(D4, 1.05, 0.08, 1.25, 8, 8.5, -43.1);       // lid
  const rail = { ...S4, fine: true };
  for (const [x, z] of [[7.35, -43.85], [8.65, -43.85], [7.35, -42.35], [8.65, -42.35]]) b.box(rail, 0.06, 1.07, 0.06, x, 8.1, z);
  for (const sx of [-1, 1]) b.box(rail, 0.05, 0.05, 1.5, 8 + sx * 0.65, 9.12, -43.1);
  b.box(rail, 1.3, 0.05, 0.05, 8, 9.12, -43.85);
  const drain = (p, x, z) => {
    b.cyl({ p, m: 'line', e: false, s: false, a: 'drop' }, 0.32, 0.025, x, 8.1, z, 'y', 10);
    b.cyl({ p, m: 'steel', e: false, s: false, a: 'drop' }, 0.18, 0.12, x, 8.1, z, 'y', 8, 0.05);   // dome strainer
  };
  for (const x of [-15, -5, 5, 15]) { drain([4, 7], x, -40); drain(6, x, -21); }
  for (const [x, z] of [[14, -44], [12.5, -44.6], [-2, -44.5]]) b.cyl(L4, 0.08, 0.45, x, 8.1, z, 'y', 6);
  // skylights over the sales floor (with the full roof): curbs and domes between the joists
  for (const x of [-20, -10, 0, 10, 20]) for (const z of [-13, -22]) {
    b.box({ p: 6, m: 'duct', e: false, a: 'drop' }, 1.4, 0.3, 2.6, x, 8.1, z);
    b.frustum({ p: 6, m: 'tint', e: false, a: 'drop' }, 1.25, 2.45, 0.8, 2.0, 0.22, x, 8.4, z);   // tinted dome
  }
  // rear: two dock positions in a truck well (pit levelers, seals, bumpers, lights, a canopy), a man door, compactor,
  // dumpster enclosure and the caged roof ladder
  const DOCKS = b.photo ? [-1.5, 3, 7.5, 12] : [3, 7.5], DW = b.photo ? 17.6 : 8.6;   // dock positions; width of the truck well
  for (const x of DOCKS) {
    b.box({ ...D4, m: R('duct', 'r_door') }, 2.7, 3.0, 0.06, x, 1.25, D - 0.2);                         // sectional door
    for (const sx of [-1, 1]) b.box(L4, 0.3, 3.5, 0.3, x + sx * 1.55, 1.2, D - 0.33);   // seal pads
    b.box(L4, 3.4, 0.5, 0.3, x, 4.2, D - 0.33);                // head pad
    b.box(C4, 3.0, 1.2, 0.12, x, 0, D - 0.24);              // dock face
    b.box({ ...S4, fine: true }, 2.0, 0.05, 0.35, x, 1.18, D - 0.36);             // leveler lip
    for (const sx of [-1, 1]) b.box(L4, 0.26, 0.5, 0.12, x + sx * 1.0, 0.6, D - 0.36);   // bumpers
    b.strut({ ...S4, fine: true }, [x + 1.75, 4.0, D - 0.2], [x + 1.75, 4.0, D - 1.1], 0.06);   // dock light arm
    b.box(S4, 0.25, 0.2, 0.25, x + 1.75, 3.8, D - 1.15);
  }
  b.box(S4, DW - 0.6, 0.25, 2.2, 5.25, 5.2, D - 1.2);              // dock canopy
  for (const x of (b.photo ? [-2.5, 5.25, 13] : [1.6, 8.9])) b.strut(S4, [x, 5.4, D - 2.2], [x, 7.6, D - 0.2], 0.05);
  for (const sx of [-1, 1]) {   // truck-well wing walls stepping down with a pipe rail on top
    const x = 5.25 + sx * (DW / 2);
    b.box(C4, 0.3, 1.25, 4, x, 0, D - 2.2);
    b.box(C4, 0.3, 0.75, 3, x, 0, D - 5.7);
    b.box(rail, 0.06, 0.06, 4, x, 2.25, D - 2.2);
    for (const z of [D - 0.6, D - 2.2, D - 3.9]) b.box(rail, 0.06, 1.0, 0.06, x, 1.25, z);
  }
  b.box(C4, DW, 0.06, 7.5, 5.25, 0, D - 4.0);   // concrete apron
  b.box(S4, 1.0, 2.15, 0.06, -6, 0.15, D - 0.2);              // man door
  b.box(S4, 1.6, 0.1, 0.9, -6, 2.6, D - 0.6);                 // its hood
  b.box(S4, 0.35, 0.3, 0.25, -6, 3.0, D - 0.3);               // wall pack
  b.box(S4, 0.3, 0.06, 0.2, -6, 2.96, D - 0.32);
  // caged ladder to the roof
  const lad = { ...S4, fine: true };
  for (const sx of [-1, 1]) b.box(lad, 0.06, H + 1.0, 0.06, -15 + sx * 0.25, 0.15, D - 0.4);
  for (let y = 0.5; y < H + 0.8; y += 0.6) b.box(lad, 0.5, 0.04, 0.04, -15, y, D - 0.4);
  for (let y = 2.4; y < H + 1.1; y += 1.4) {
    for (const sx of [-1, 1]) b.box(lad, 0.04, 0.05, 0.75, -15 + sx * 0.38, y, D - 0.75);
    b.box(lad, 0.8, 0.05, 0.04, -15, y, D - 1.12);
  }

  yield;
  // ---- 5 Fixtures and storefront ----
  b.box({ p: 5, m: 'glass', e: false, a: 'fade' }, 17.6, 4.6, 0.12, 0, 0.15, 0.25);
  for (let x = -8.8; x <= 8.81; x += 2.2) b.box({ p: 5, m: R('line', 'r_frame'), e: false }, 0.12, 4.6, 0.2, x, 0.15, 0.3);
  b.box({ p: 5, m: R('line', 'r_frame'), e: false }, 17.6, 0.18, 0.22, 0, 4.6, 0.3);
  if (b.photo) signBand(b, 5, 0, 8.9, 13, 1.7, 1.93, 'r_accent');   // storefront band: the one accent (no name, no logo), set back in a frame
  else b.box({ p: 5, m: 'accent', a: 'drop' }, 13, 1.7, 0.22, 0, 8.9, 1.85);
  for (let x = -19.5; x <= 19.6; x += 3) {
    if (Math.abs(x) < 3) continue;
    b.box({ p: 5, m: R('wall', 'r_gyp'), solid: true }, 1.0, 1.8, 20, x, 0.15, -22);
    b.box({ p: 5, m: 'steel', e: false }, 1.05, 1.8, 0.5, x, 0.15, -12);
  }
  for (const x of [-14, -10.5, -7, 7, 10.5, 14]) b.box({ p: 5, m: 'steel', solid: true }, 0.9, 1.05, 3, x, 0.15, -6);
  for (const z of [-8, -14, -20, -26, -32]) b.box({ p: 5, m: 'light', e: false, s: false, a: 'drop' }, 44, 0.1, 0.35, 0, 6.7, z);

  // storefront detail: transom bar, the entrance pair (bi-parting sliders under one operator header, in at the right),
  // canopy soffit lights and tie rods, a sign raceway on the band (no name, no logo), wall packs, bollards, FDC
  const L5 = { p: 5, m: R('line', 'r_frame'), e: false }, S5 = { p: 5, m: 'steel', e: false }, LT5 = { p: 5, m: 'light', e: false, s: false, a: 'drop' };
  b.box(L5, 17.6, 0.12, 0.2, 0, 2.5, 0.3);                  // transom
  b.box(S5, 4.6, 0.32, 0.35, 0, 2.18, 0.5);                 // door operator header
  for (const x of [-1.65, -0.55, 0.55, 1.65]) b.box({ p: 5, m: 'glass', e: false, a: 'fade' }, 1.0, 2.0, 0.05, x, 0.17, 0.45);   // slider leaves
  for (const x of [-2.2, 2.2]) b.box(L5, 0.16, 2.2, 0.3, x, 0.15, 0.45);   // door jambs
  b.box({ ...L5, fine: true }, 4.4, 0.02, 1.6, 0, 0.15, 1.2);         // walk-off mat
  for (let x = -7.5; x <= 7.6; x += 2.5) for (const z of [1.5, 3.2]) b.box(LT5, 0.4, 0.04, 0.4, x, 4.86, z);
  for (const x of [-7, -2.6, 2.6, 7]) b.strut(S5, [x, 5.2, 3.9], [x, 8.3, 1.82], 0.06);
  const pack = (x, z, ry) => {
    b.box(S5, 0.42, 0.34, 0.26, x, 5.8, z, ry);
    b.box(LT5, 0.36, 0.04, 0.2, x - Math.sin(ry) * 0.02, 5.77, z - Math.cos(ry) * 0.02, ry);
  };
  for (const x of [-19, 1, 18.5]) pack(x, D - 0.3, Math.PI);   // rear wall packs (the sides abut the neighbours)
  for (let x = -8.8; x <= 8.81; x += 1.6) {   // pipe bollards along the curb, covers in the accent
    b.cyl({ p: 5, m: R('accent', 'r_yellow'), e: false }, 0.13, 1.0, x, 0.15, 4.6, 'y', 8);
    b.cyl({ p: 5, m: R('accent', 'r_yellow'), e: false }, 0.13, 0.1, x, 1.15, 4.6, 'y', 8, 0.06);
  }
  b.box(S5, 0.45, 0.45, 0.05, 21.6, 0.75, 0.29);              // FDC wall plate
  b.cyl({ p: 5, m: 'tail', e: false }, 0.13, 0.3, 21.6, 0.98, 0.45, 'z', 10);          // 5 in Storz, turned down
  b.cyl({ p: 5, m: 'tail', e: false }, 0.16, 0.05, 21.6, 0.98, 0.62, 'z', 10);
  b.box(S5, 1.0, 2.15, 0.06, 20.3, 0.15, 0.3);              // fire riser room door
  b.box({ ...S5, fine: true }, 0.18, 0.22, 0.1, 19.55, 1.7, 0.22);             // key box
  // rear: through-wall compactor with its roll-off container, CMU dumpster enclosure with gates
  if (b.photo) {   // on a concrete pad (no dark slab under it): compactor, chute, a roll-off container on skid rails with ribs, a blob shadow
    const P5 = { p: 5, e: false, a: 'drop' };
    b.box({ ...P5, m: 'r_cast' }, 3.6, 0.1, 9.4, -11, 0, D - 4.9);
    b.box({ ...P5, m: 'r_steel' }, 1.8, 1.6, 2.6, -11, 0.1, D - 1.4); b.box({ ...P5, m: 'r_dark' }, 1.4, 0.8, 0.5, -11, 1.75, D - 0.4);
    b.box({ ...P5, m: 'r_dark' }, 1.0, 0.7, 0.05, -11, 0.5, D - 2.72);   // compactor's ram door
    for (const sx of [-1, 1]) b.box({ ...P5, m: 'r_dark' }, 0.16, 0.12, 6.6, -11 + sx * 0.9, 0.1, D - 6.0);
    b.box({ ...P5, m: 'r_pine' }, 2.35, 1.9, 6.0, -11, 0.22, D - 6.0);   // container
    for (let i = 0; i < 6; i++) b.box({ ...P5, m: 'r_dark' }, 2.45, 1.75, 0.08, -11, 0.3, D - 3.3 - i * 1.1);   // ribs
    b.box({ ...P5, m: 'r_dark' }, 2.45, 0.08, 6.1, -11, 2.12, D - 6.0);   // top rail
    b.contact(5, -11, D - 4.9, 3.8, 9.6, 0, 0.5);
  } else {
    b.box(S5, 1.8, 1.6, 2.6, -11, 0.15, D - 1.4);
    b.box(S5, 1.4, 0.8, 0.5, -11, 1.75, D - 0.4);            // chute through the wall
    b.box(S5, 2.3, 2.2, 5.8, -11, 0.15, D - 5.6);
    b.box(L5, 2.5, 0.2, 6.2, -11, 0.05, D - 5.6);              // rails
  }
  const cmu = { p: 5, m: R('wall', 'r_block'), e: false, solid: true };
  b.wall(cmu, -22.5, -49.5, -22.5, -53.5, 1.9, 0.2).wall(cmu, -17.5, -49.5, -17.5, -53.5, 1.9, 0.2).wall(cmu, -22.5, -49.5, -17.5, -49.5, 1.9, 0.2);
  for (const x of [-21.25, -18.75]) b.box(S5, 2.3, 1.8, 0.06, x, 0.15, -53.6);   // gates
  // checkout lane lights
  for (const x of [-14, -10.5, -7, 7, 10.5, 14]) {
    b.box(S5, 0.06, 1.3, 0.06, x + 0.35, 1.2, -4.6);
    b.box(LT5, 0.24, 0.24, 0.08, x + 0.35, 2.5, -4.6);
  }

  yield;
  // ---- 6 Opening day ----
  const paint = { p: 6, m: 'stripe' };
  for (const [z, d] of [[8.5, 6], [26.65, 6.8], [44.95, 6.8]])   // zebra crossings on the walk line: fire lane and both aisles
    for (let x = -3.5; x <= 3.6; x += 1) b.box(paint, 0.5, 0.01, d, x, 0.04, z);
  for (const sx of [-1, 1]) b.box(paint, 58, 0.01, 0.12, sx * 33, 0.04, 5.4);   // fire-lane line along the curb
  const slots = lot.flatMap((l) => l.slots);
  reserve(slots, 9.2, 20.15);   // phase 7: the service SUV's stall
  // cart corrals: one stall wide at the run ends by the mid islands (parking-lots.md rule 11), open to the aisle
  for (const [x, z, sd] of [[31.2, 14.85, -1], [-31.2, 14.85, -1], [31.2, 38.45, 1], [-31.2, 33.15, -1]]) {
    reserve(slots, x, z);
    const c = { p: 6, m: 'steel', e: false, s: false, a: 'drop' }, zb = z - sd * 2.3;   // closed end at the head line
    for (const sx of [-1, 1]) {
      b.box(c, 0.07, 0.07, 4.6, x + sx * 1.1, 1.0, z);
      b.box({ ...c, fine: true }, 0.07, 0.07, 4.6, x + sx * 1.1, 0.5, z);
      for (const dz of [-2.25, 0, 2.25]) b.box(c, 0.07, 1.05, 0.07, x + sx * 1.1, 0, z + dz);
    }
    b.box(c, 2.27, 0.07, 0.07, x, 1.0, zb);
    b.box({ p: 6, m: 'car', e: false, a: 'drop', tint: b.photo ? '#2c3a4a' : '#ffffff' }, 1.6, 0.5, 0.05, x, 1.15, zb);   // sign panel
    if (b.photo) for (const dy of [0.17, 0.33]) b.box({ p: 6, m: 'r_white', e: false, a: 'drop' }, dy > 0.2 ? 0.8 : 1.1, 0.06, 0.02, x, 1.15 + dy, zb + sd * 0.035);   // two light text bars
    b.box({ p: 6, m: 'duct', e: false, a: 'drop' }, 0.6, 0.95, 2.4, x, 0.05, zb + sd * 1.4);   // nested carts
  }
  if (b.photo) for (const sx of [-1, 1]) yield* regularsG(b, rng(21 + sx), slots.filter((s) => s.x * sx > 34), [sx * 45, 3], 6);   // r9 M13: six cars at each open neighbour, phases 1 to 7
  yield* parkG(b, 6, rng(4), slots, [0, 3], 10, 62, 18, 32);
  // the opening-day delivery: a box truck backed into the right dock
  if (b.photo) { boxTruck(b, 6, 3, D - 5.3, Math.PI); b.contact(6, 3, D - 5.3, 2.8, 9.8, 0, 0.8); }   // backed against the dock face, nose away from the wall
  else {
    const tk = { p: 6, a: 'drop', e: false };
    b.box({ ...tk, m: 'car', tint: '#ffffff' }, 2.5, 2.6, 7.2, 3, 1.15, D - 4.1);
    b.box({ ...tk, m: 'line', s: false }, 2.3, 0.35, 9.6, 3, 0.8, D - 5.6);   // frame
    b.box({ ...tk, m: 'car', tint: '#6f87a7' }, 2.4, 1.6, 2.0, 3, 0.9, D - 9.15);   // cab
    b.box({ ...tk, m: 'car', tint: '#6f87a7' }, 2.3, 0.9, 1.0, 3, 0.75, D - 10.6);  // hood
    b.box({ ...tk, m: 'tint' }, 2.2, 0.75, 0.06, 3, 1.75, D - 10.13);
    for (const z of [D - 2.6, D - 3.9, D - 9.8]) b.pipe({ ...tk, m: 'line', s: false }, [1.85, 0.5, z], [4.15, 0.5, z], 0.5, 10);
    b.contact(6, 3, D - 6.3, 2.6, 9.8, 0, 0.8);
  }
  yield;   // a step of its own: the build is sliced (Stage.warm)
  // trees: shade trees in the end caps and the far strip
  for (const x of [-61.6, 61.6]) for (const z of BAYS) b.tree({ p: 6, a: 'grow' }, x, z, 5, 'deciduous');   // outer end caps (r10b owner: smaller)
  for (const [x, z] of isle) b.tree({ p: 6, a: 'grow' }, x, z, 5, 'deciduous');   // C40: 10 interior islands, crowns clear of the aisles
  for (const x of [-59, -47, -35, -23, -11, 11, 23, 35, 47, 59]) b.tree({ p: 6, a: 'grow' }, x, 65.5, 5.5, 'deciduous');   // far landscape strip: the lawn between the lot's kerb (z 60.8) and the street's sidewalk (z 71); r10b: smaller, clear of the kerb and the stalls
  // r10b (owner: no trees on the sidewalk): the two on the storefront walk are gone; the shrub beds against the wall stay
  // seasons: snow on the canopies and the unit tops; at Christmas wreaths on the pilasters and warm bulbs along the canopy
  const snow = { p: 5, m: 'snow', e: false, s: false, a: 'fade', season: ['snow', 'christmas'] };
  b.box(snow, 17.4, 0.08, 3.3, 0, 5.25, 2.4).box({ ...snow, p: 4 }, 7.8, 0.08, 2.1, 5.25, 5.45, D - 1.2);
  for (const [x, z] of RTU) b.box({ ...snow, p: 3 }, 1.6, 0.06, 1.5, x - 0.45, 9.86, z);
  b.box({ ...snow, p: 3 }, 1.15, 0.06, 1.1, -12 - 0.33, 9.61, -41.5);
  const xmas = { p: 6, e: false, s: false, season: ['christmas'] };
  for (const sx of [-1, 1]) {
    b.ico({ ...xmas, m: 'conifer', s: true }, 0.55, sx * 17.5, 6.8, 0.85, 1);
    b.box({ ...xmas, m: 'tail' }, 0.4, 0.22, 0.12, sx * 17.5, 6.2, 1.38);
  }
  for (let x = -8.6; x <= 8.61; x += 0.4) b.box({ ...xmas, m: 'light' }, 0.1, 0.1, 0.1, x, 4.78, 4.16);

  yield;
  // ---- 7 Ongoing care: the service van comes in down the spine and parks in the free stall nearest the door (never the
  // fire lane); the handyman walks down the row, over the crossing and in through the doors ----
  b.careVisit([[2.5, 66], [2.5, 36], [3.6, 29.8], [6.2, 27.6], [8.6, 25.6], [9.2, 23.4], [9.2, 20.4]],
    [[7.9, 18.6], [7.75, 16], [7.75, 13], [4.2, 11.2], [2, 9.5], [1.6, 5.2], [1.3, 1.2], [1.1, -2.5]]);

  if (b.photo) {
    // AO at every wall foot (the overcast light has no direct shade); the neighbours' fronts and the entry pylons too
    footRect(b, 2, -W, D, W, 0);
    footRect(b, 0, 25.2, -40, 64, 0, 'W'); footRect(b, 0, -64, -40, -25.2, 0, 'E');
    // planting beds flanking the storefront, shrubs along the walk, and people for scale by the doors
    bed(b, 6, -24.3, 0.7, -10.9, 2.4, 1.4, 0.55, 0.15, 8); bed(b, 6, 10.9, 0.7, 24.3, 2.4, 1.4, 0.55, 0.15, 8);   // C47: flowers along the lot edge
    [[-3.2, 6.4, 0.3], [2.6, 7.6, -0.5], [-9.4, 3.2, 1.2], [5.4, 3.0, 2.2], [13.2, 8.2, 0.8]].forEach(([x, z, ry], i) => person(b, 6, x, z, ry, (i * 0.37) % 1, 0.96 + 0.05 * (i % 3)));
    for (const sx of [-1, 1]) roofCap(b, sx * 44.6, -20, 38.8, 40, 7);
    // r10b (owner: light under the banner at the main entrance): the canopy's soffit lights are on from opening day; the open neighbours' in every phase
    entryGlow(b, 6, 0, 0.7, 17, 4.85, { d: 3.9, lamps: 7, lz: 0.8 });   // just proud of the door leaves and their header
    for (const sx of [-1, 1]) entryGlow(b, 0, sx * 45, 0.32, 8, 3.65, { d: 2.6, lamps: 2, lz: 1.1 });   // at their doors, under the walkway canopy
    yield;   // a step of its own: the build is sliced (Stage.warm)
    // dock side: bollards at the well and a shade under each dock light (r9 M30: the grime streaks under the scuppers read as grey pilasters, gone)
    for (const [x, z] of [[-4.6, D - 1.4], [15.2, D - 1.4], [-4.6, D - 7.6], [15.2, D - 7.6]]) b.cyl({ p: 5, m: 'r_yellow', e: false, a: 'drop' }, 0.13, 1.0, x, 0, z, 'y', 8);
    for (const x of DOCKS) aoStrip(b, 4, x + 1.55, D - 0.34, x + 1.95, D - 0.34, 3.7, 0, -2.6, 0);
    yield;   // a step of its own: the build is sliced (Stage.warm)
    // crew, pickups, a portable toilet (above) and the material for each phase
    crew(b, [1, 1], [[10.5, -21, 3.4], [-8, -25, 1.2], [-2, -31, 0.3], [14, -31, 2.2], [-16, -14, 4.2], [20, -42, 1]]);
    pickup(b, [1, 5], 12, -56, Math.PI / 2, '#d9dadb'); pickup(b, [1, 5], -26, -56, -Math.PI / 2 + 0.2, '#3d4a63');
    pallet(b, [1, 1], 21, -26, 0.2, 'rebar'); pallet(b, [1, 1], -21, -36, -0.1, 'rebar');
    crew(b, [2, 2], [[-14, -30, 0.6, 0.15], [3, -18, 3.5, 0.15], [12, -32, 1, 0.15], [-6, -52, 1.8], [9, -50.5, 4], [-3, -42, 2.4, 0.15]]);
    crew(b, [2, 4], [[-12, -16, 1.6, 5.1]]);   // on the scissor lift platform
    pallet(b, [2, 2], -14, -58.5, 0, 'joists'); pallet(b, [2, 2], -12, -61, 0.1, 'joists');
    crew(b, [3, 3], [[-3, -40, 0.6, 0.15], [14, -16, 2.2, 0.15], [20, -52, 1.2], [-25, -58, 0.4], [4, -24, 3, 0.15], [-5, -36.5, 0.7, 8.1], [15, -35.5, 3.9, 8.1]]);   // the last two on the roof deck
    pallet(b, [3, 3], 22, -57, Math.PI / 2, 'duct'); pallet(b, [3, 3], -19, -57, 0, 'pipe');
    crew(b, [4, 4], [[-12, -12, 0.4, 0.2], [8, -20, 2, 0.2], [17, -8, 3.4, 0.2], [30, -50, 2.4], [-3, 12, 0.3]]);
    pallet(b, [4, 4], -10, -14, Math.PI / 2, 'drywall'); pallet(b, [4, 4], 9, -24, 0.3, 'drywall'); pallet(b, [4, 4], 18, -12, -0.2, 'drywall');
    crew(b, [5, 5], [[-6, 7, 0.2], [5, 7.5, 3.1], [12, 4, 2], [-12, 5, 1], [-9, -10, 0.5, 0.2]]);
    pallet(b, [5, 5], -14, 9, 0.2, 'glass'); pallet(b, [5, 5], 14, 9.5, -0.3, 'glass');
    yield;   // a step of its own: the build is sliced (Stage.warm)
    // r10: the centre stands on a street corner: its spine aisle runs out to the street in front, a lot aisle and the rear service lane to the side street
    farContext(b, 0, -10, rng, streets(b, { z0: 73, x0: 81, drives: [[-5, 5, 61]], lanes: [[23.3, 30.3, 68], [-59, -49, 68]] }));
    pylon(b, 7, 66.5, Math.PI / 2);   // C45: the centre's pylon sign on the lawn by the spine drive, its panels to the street's traffic
  }

  // contact shadows: store (from the frame), entry tower, dimmed neighbours
  b.contact(2, 0, -23, 50, 46, 0, 3).contact(2, 0, 1, 21, 3, 0, 1.6).contact(0, -45, -20, 38, 40, 0, 3).contact(0, 45, -20, 38, 40, 0, 3);

  b.anchor('site', 0, 1.5, -24).anchor('steel', -15, 8.2, -19).anchor('rtu', 0, 10.2, -32.5)
    .anchor('interior', 0, 3.5, -36).anchor('storefront', 0, 3, 0.6).anchor('lot', -30, 1, 30)
    .anchor('roof', -18, 8.2, -40).anchor('lighting', 34, 9.6, 17.5).anchor('plumbing', 20.2, 8.9, -45.5)
    .anchor('fixtures', -10, 2.2, -20);
}
