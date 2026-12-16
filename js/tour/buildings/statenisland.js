// G. "Staten Island, NY": an inline store in a new strip center, as built (no phases), the HQ's method (r6 T4c; spec docs/research/
// store-refs/staten-island-ny.md, 2 NMBOC photos, the front one taken from the lot). The store unit is modelled in detail: a pale
// panel tower with a recessed blue sign field round a GENERIC sign box (no name, no logo, D24), a dark-framed glazed front with the
// entrance on the left, plain vinyl panels behind the glass, a lit sales floor, two kerbed shrub beds in the sidewalk. The other
// units are plainer but real storefronts (grey stucco, dark band, glazing with film, a few blank sign boxes). Sizes are ESTIMATES.
// Local frame (metres): the front faces +z on z = 0, the strip spans x -56..56, z -38..0; sidewalk z 0..3.2, lot z 3.2..48.
import * as THREE from 'three';
import { rng } from './common.js';
import { REMAP, KEEP_UV, RIG, FOG, makeMaterials, foot, footRect, person, shrub, entryGlow, ground } from './retail.js';
import { materials as SS } from './sunnyside.js';
import { townG } from './oceancity.js';
import { asphaltTex, std, drain } from '../real.js';

const lazy = (f) => { let v; return () => (v ||= f()); };
const canvasTex = (S, draw, rw, rh = rw) => {
  const c = document.createElement('canvas'); c.width = c.height = S; draw(c.getContext('2d'), S);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / rw, 1 / rh);
  return t;
};
// fresh black asphalt (the lot was new when the photo was taken): few cracks, faint roller marks
const lotTex = lazy(() => { const t = asphaltTex({ base: '#38393b', m: 8, S: 512, cracks: 0, patches: 0, blotches: 5, seed: 47 }).map; t.repeat.set(1 / 8, 1 / 8); t.needsUpdate = true; return t; });
// cement-board / porcelain panels, 1.2 x 0.6 m with tight dark joints; tile 2.4 x 1.2 m (UVs in metres), a little tone per panel
const panelTex = lazy(() => canvasTex(256, (x, S) => {
  const rnd = rng(57), kx = S / 2.4, ky = S / 1.2;
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const v = 236 + Math.floor(rnd() * 12); x.fillStyle = `rgb(${v},${v - 3},${v - 10})`; x.fillRect(i * 1.2 * kx, j * 0.6 * ky, 1.2 * kx, 0.6 * ky); }
  x.fillStyle = 'rgba(60,58,52,0.55)';
  for (let i = 0; i <= 2; i++) x.fillRect(i * 1.2 * kx - 1, 0, 2, S);
  for (let j = 0; j <= 2; j++) x.fillRect(0, j * 0.6 * ky - 1, S, 2);
  for (let i = 0; i < 600; i++) { x.fillStyle = 'rgba(0,0,0,0.03)'; x.fillRect(rnd() * S, rnd() * S, 2, 2); }
}, 2.4, 1.2));
const plain = (c, rough = 0.85, metal = 0, extra = {}) => () => { const m = std(c, rough, metal, extra); m.userData.color = c; return m; };
const glow = (c, k) => plain(c, 0.9, 0, { emissive: c, emissiveIntensity: k });   // lit from inside: the sun never reaches past the glass

// orbit view from the lot, a little right of the store (as the front photo): the tower square on, the wings running off both sides
const T0 = [0, 3.5, -2], AZ = (12 * Math.PI) / 180, EL = (8 * Math.PI) / 180, DIST = 34;
export const config = {
  realistic: true,
  asBuilt: true,
  target: T0,
  cam: [T0[0] + Math.sin(AZ) * Math.cos(EL) * DIST, T0[1] + Math.sin(EL) * DIST, T0[2] + Math.cos(AZ) * Math.cos(EL) * DIST],
  fitW: 17,
  fitTilt: 0.2,
  minD: 10,
  maxD: 160,
  spin: 1,
  walk: { x: 3, z: 26, yaw: 0 },
  bounds: [-75, 75, -55, 62],
  shadow: { r: 70, cx: 0, cz: 0 },
  rig: { ...RIG, paint: 0.9 },
  fog: FOG,
  ground,
};

const RM = makeMaterials({ panel: '#dedbd2', trim: '#25272b', eifs: '#9a9c9c', accent: '#1f5bd1', nbr: '#9a9c9c', topY: 5.4 });
export const materials = {
  ...RM,
  // Q1 F1: retail's dark-glass gradient (0.25) on these panes raised the Tour flicker (G light 16.5 -> 19.2); 0.65 brings it back, A/B/C keep 0.25
  r_glass: () => { const m = RM.r_glass(); m.userData.grad.value = 0.65; return m; },
  ...Object.fromEntries(['r_glassS', 'r_insideD', 'r_inside', 'r_rack', 'r_poster', 'r_posterO', 'r_black'].map((k) => [k, SS[k]])),
  r_tile: () => { const m = std('#ffffff', 0.7, 0); m.map = panelTex(); m.userData.color = '#ffffff'; return m; },   // the tower's pale panels
  r_lotN: () => { const m = std('#ffffff', 0.92, 0); m.map = lotTex(); m.userData.color = '#ffffff'; return m; },
  r_mull: plain('#3a3d40', 0.45, 0.5),        // dark grey storefront frames
  r_signF: plain('#1f5bd1', 0.5, 0.05),       // the recessed sign field
  r_signBx: plain('#3a6ec8', 0.45, 0),        // the face of the sign cabinet in it: blue on blue, a little lighter than the field (C37)
  r_vinB: glow('#2459c9', 0.25),              // plain vinyl panels behind the glass (no text)
  r_vinW: glow('#f2f2ee', 0.3),
  r_frost: glow('#e6e8e8', 0.35),             // frosted film on the neighbours' glass
  r_coping: plain('#25272b', 0.5, 0.3),
  r_nsign: plain('#c9c6bd', 0.6, 0.05),       // blank neighbour sign boxes
  r_nsign2: plain('#4b5157', 0.6, 0.1),
  r_stake: plain('#a88a5c', 0.9),
  r_side: plain('#c8c2b2', 0.9), r_side2: plain('#aeb0ac', 0.9), r_side3: plain('#d9d2c0', 0.9),   // houses beyond (RE-M3: muted, no baby blue)
  r_shingle: plain('#55524e', 0.95),
  r_mulch: plain('#403124', 1),               // Q1 F3: dark-brown town roofs (and G's beds, doors) read near-black at #2a2118; now L ~.21 in sun
};

export const build = (b) => drain(buildG(b));
export function* buildG(b) {
  const p = 0, r = rng(31);
  b.remap = { ...REMAP, wall: 'r_white', glass: 'r_glass' };
  for (const k of KEEP_UV) b.keepUV.add(k);
  b.hero = [[4, 30]];
  b.cams = [config.cam, [3, 1.7, 26], [-20, 1.6, 12]];
  const o = (m, x = {}) => ({ p, m, e: false, ...x });
  const S = { s: false }, FN = { s: false, fine: true };

  // ===== the strip (x -56..56, z -38..0): wings 5.4 m to the parapet, a 3 m deep front zone per unit (glass, a lit or filmed room) =====
  const XA = -56, XB = 56, Z0 = -38, HW = 5.4, ROOF = 5.0, FZ = 3;
  const TX0 = -8.2, TX1 = 8.2, TH = 7.4, TF = 0.3, IN = 8;      // the store's tower (x TX0..TX1, 7.4 m, 0.3 m proud), its sales floor 8 m deep
  for (const [a, c] of [[XA, TX0], [TX1, XB]]) b.box(o('r_eifs', { solid: true }), c - a, ROOF, -Z0 - FZ, (a + c) / 2, 0, (Z0 - FZ) / 2);
  b.box(o('r_eifs', { solid: true }), TX1 - TX0, ROOF, -Z0 - IN, 0, 0, (Z0 - IN) / 2);
  b.box(o('r_tpo', S), XB - XA - 0.6, 0.06, -Z0 - 0.6, 0, ROOF, Z0 / 2);                                   // white single-ply roof
  for (const [w, d, x, z] of [[XB - XA, 0.3, 0, Z0 + 0.15], [0.3, -Z0, XA + 0.15, Z0 / 2], [0.3, -Z0, XB - 0.15, Z0 / 2]]) {
    b.box(o('r_eifs'), w, HW - ROOF, d, x, ROOF, z); b.box(o('r_coping', S), w + 0.06, 0.1, d + 0.08, x, HW, z);
  }
  // rear: service doors, a few wall packs (the camera can orbit there)
  for (let x = -50; x < 54; x += 12) { b.box(o('r_mull', S), 1.0, 2.2, 0.06, x, 0, Z0 - 0.03); b.box(o('r_lamp', S), 0.3, 0.2, 0.15, x, 3.2, Z0 - 0.08); }
  footRect(b, p, XA, Z0, XB, 0, 'S', 1.4);
  foot(b, p, XA, 0.02, XB, 0.02, 0, 1, 1.0);

  // ---- neighbour units: glazing 0..3.1 with mullions, a dark band, stucco to the parapet; film, dark or lit behind the glass ----
  const UNITS = [[-56, -44, 'frost'], [-44, -32, 'lit'], [-32, -14.5, 'dark'], [-14.5, TX0, 'film'], [TX1, 11, 'film'], [11, 33, 'lit'], [33, 45, 'dark'], [45, 56, 'lit']];   // C38: the store's wing bays run to the pale caps
  const GH = 3.1, BAND = 0.35;
  UNITS.forEach(([a, c, kind], i) => {
    const w = c - a, cx = (a + c) / 2, g0 = a + 0.5, g1 = c - 0.5, gw = g1 - g0;
    b.box(o('r_eifs'), w, HW - GH - BAND, 0.3, cx, GH + BAND, -0.15);                                      // stucco fascia
    b.box(o('r_coping', S), w + 0.02, 0.1, 0.4, cx, HW, -0.15);
    b.box(o('r_coping', S), w, BAND, 0.34, cx, GH, -0.13);                                                 // dark band over the glass
    for (const x of [a + 0.25, c - 0.25]) b.box(o('r_eifs'), 0.5, GH, 0.34, x, 0, -0.13);                // piers between units
    b.box(o(kind === 'film' ? 'r_frost' : 'r_glassS', S), gw, GH - 0.35, 0.03, cx, 0.35, -0.2);           // the store's wing bays: frosted film is the glass
    b.box(o('r_mull', S), gw, 0.35, 0.12, cx, 0, -0.2);                                                    // kick plate
    const bays = Math.round(gw / 1.8);
    for (let k = 1; k < bays; k++) b.box(o('r_mull', S), 0.07, GH - 0.35, 0.12, g0 + (gw * k) / bays, 0.35, -0.2);
    b.box(o('r_mull', S), gw, 0.07, 0.12, cx, 2.45, -0.2);                                                 // transom bar
    const door = kind === 'frost' ? g0 + 1.2 : cx + (i % 2 ? 2.5 : -2.5);
    if (kind !== 'film') { b.box(o('r_mull', S), 1.9, 0.08, 0.14, door, 2.3, -0.18); for (const d of [-0.9, 0, 0.9]) b.box(o('r_mull', S), 0.07, 2.3, 0.14, door + d, 0, -0.18); }
    // behind the glass
    if (kind === 'frost') b.box(o('r_frost', S), gw, GH - 0.45, 0.03, cx, 0.4, -0.3);                      // vacant: frosted film
    else if (kind !== 'film') {
      b.box(o(kind === 'lit' ? 'r_inside' : 'r_insideD', S), gw, 0.02, FZ - 0.4, cx, 0.01, -FZ / 2 - 0.2);
      b.box(o(kind === 'lit' ? 'r_inside' : 'r_insideD', S), gw, 0.05, FZ - 0.4, cx, 3.0, -FZ / 2 - 0.2);
      b.box(o('r_insideD', S), gw, GH, 0.04, cx, 0, -FZ + 0.03);
      if (kind === 'lit') for (let x = g0 + 1; x < g1 - 1.5; x += 3) b.box(o('r_rack', FN), 2.2, 1.4, 0.5, x + 1, 0, -2.4);
    }
    if (i === 1 || i === 6) { b.box(o(i === 1 ? 'r_nsign' : 'r_nsign2', { s: true }), Math.min(7, w - 3), 1.0, 0.16, cx, GH + BAND + 0.45, 0.07); }   // two blank sign boxes
    for (const x of [g0 + 0.6, g1 - 0.6]) b.box(o('r_lamp', S), 0.25, 0.18, 0.12, x, GH + BAND + 0.3, 0.05);   // wall packs
  });
  // taller end and divider pieces (pale panel caps, as at the photo's edges), roof units over each tenant
  for (const [a, c, h = 1.4] of [[-56, -53], [-33.5, -30.5], [31.5, 34.5], [53, 56], [-15.5, -13.5, 0.9], [10, 12, 0.9]]) {   // C38: the last two frame the store's unit
    b.box(o('r_tile'), c - a, h, 1.2, (a + c) / 2, HW, -0.5); b.box(o('r_tile'), c - a, HW, 0.2, (a + c) / 2, 0, 0.12);
    b.box(o('r_coping', S), c - a + 0.08, 0.1, 1.28, (a + c) / 2, HW + h, -0.5);
  }
  for (const [x, z] of [[-50, -14], [-38, -22], [-26, -12], [-14, -18], [15, -16], [27, -24], [39, -13], [50, -20]]) b.rtuUnit({ p, e: false }, x, ROOF + 0.06, z, 2.4, 1.5, 1.2, Math.PI / 2);

  // ===== the store (x TX0..TX1) =====
  const T = o('r_tile'), M = o('r_mull', S), FZT = -0.9;                                                   // tower: front face at z TF, 1.2 m deep
  const DL = -7.3, DR = -5.4, GL = -5.1, GR = 7.7, SF = 3.0, SB = 3.65, ST = 6.85;                         // door bay, glazing, sign field rows
  b.box(T, 0.9, SF, 1.2, (TX0 + DL) / 2, 0, (TF + FZT) / 2);                                               // left pier
  b.box(T, GL - DR, SF, 1.2, (DR + GL) / 2, 0, (TF + FZT) / 2);                                            // pier between door and glass
  b.box(T, TX1 - GR, SF, 1.2, (GR + TX1) / 2, 0, (TF + FZT) / 2);                                          // right pier
  b.box(T, TX1 - TX0, SB - SF, 1.2, 0, SF, (TF + FZT) / 2);                                                // band over the glass
  b.box(T, TX1 - TX0, TH - ST, 1.2, 0, ST, (TF + FZT) / 2);                                                // band over the sign field
  for (const [a, c] of [[TX0, -7.1], [7.1, TX1]]) b.box(T, c - a, ST - SB, 1.2, (a + c) / 2, SB, (TF + FZT) / 2);
  b.box(o('r_signF'), 14.2, ST - SB, 1.05, 0, SB, (TF - 0.15 + FZT) / 2);                                  // sign field, recessed 0.15
  for (const [w, h, x, y] of [[14.3, 0.07, 0, SB], [14.3, 0.07, 0, ST - 0.07], [0.07, ST - SB, -7.12, SB], [0.07, ST - SB, 7.12, SB]]) b.box(o('r_coping', S), w, h, 0.06, x, y, TF - 0.15);   // its dark edge
  // the generic sign cabinet (blank: no name or logo). r9 M37: it was a box a shade lighter than the field, 7 cm proud, and read as a
  // ghost image; now a real cabinet: aluminium returns standing 0.3 m off the field (they cast a shadow on it), a face set in their frame
  b.box(o('r_steel'), 9.0, 2.3, 0.3, 0.2, 3.95, TF);
  b.box(o('r_signBx', S), 8.76, 2.06, 0.04, 0.2, 4.07, TF + 0.15);
  // C37: white text mass only (D24: no letters), a line of two words over a thinner line of four, 1.5 cm proud of the face
  for (const [x0, x1, y, h] of [[-3.6, -0.4, 4.9, 0.62], [-0.15, 4.45, 4.95, 0.52], [-1.95, -1.1, 4.35, 0.24], [-1.0, 0.27, 4.35, 0.24], [0.45, 1.45, 4.35, 0.24], [1.56, 2.95, 4.35, 0.24]])
    b.box(o('r_vinW', S), x1 - x0, h, 0.02, (x0 + x1) / 2, y, TF + 0.175);   // lit white, as channel letters
  b.box(o('r_coping', S), TX1 - TX0 + 0.1, 0.14, 1.3, 0, TH, (TF + FZT) / 2);                              // dark coping cap
  for (const x of [TX0, TX1]) b.box(T, 0.3, TH - HW, -FZT + 0.2, x + (x < 0 ? 0.15 : -0.15), HW, FZT / 2 - 0.1);   // tower returns over the wing roofs
  b.box(o('r_tile'), TX1 - TX0, TH - ROOF, 0.3, 0, ROOF, FZT - 0.15);                                      // the tower's back (seen from the roof side)
  b.box(o('r_eifs'), TX1 - TX0, ROOF - SB, IN + FZT, 0, SB, (FZT - IN) / 2);                                // plenum over the sales floor
  foot(b, p, TX0, TF + 0.02, TX1, TF + 0.02, 0, 1, 1.2);
  // storefront: sky-reflecting glass, dark frames, a transom, the double door at the left with a red alarm bell on the pier beside it
  const GZ = 0.05;
  b.box(o('r_glassS', S), GR - GL, SF - 0.3, 0.03, (GL + GR) / 2, 0.3, GZ);
  b.box(M, GR - GL, 0.3, 0.14, (GL + GR) / 2, 0, GZ);
  const NB = 10, bay = (GR - GL) / NB;                                                                    // C38: 10 bays of about 1.28 m
  for (let k = 0; k <= NB; k++) b.box(M, 0.09, SF - 0.3, 0.16, GL + bay * k, 0.3, GZ);
  b.box(M, GR - GL, 0.09, 0.16, (GL + GR) / 2, 2.35, GZ);
  b.box(M, GR - GL, 0.1, 0.16, (GL + GR) / 2, SF - 0.1, GZ);
  b.box(o('r_glassS', S), DR - DL, SF, 0.03, (DL + DR) / 2, 0, GZ - 0.6);                                  // entry glass, set back 0.6 in the pier depth
  for (const x of [DL + 0.05, (DL + DR) / 2, DR - 0.05]) b.box(M, 0.09, 2.3, 0.14, x, 0, GZ - 0.6);
  b.box(M, DR - DL, 0.1, 0.14, (DL + DR) / 2, 2.3, GZ - 0.6); b.box(M, DR - DL, 0.1, 0.14, (DL + DR) / 2, SF - 0.1, GZ - 0.6);
  for (const x of [-6.6, -6.1]) b.box(o('r_steel', FN), 0.04, 0.9, 0.05, x, 0.8, GZ - 0.5);              // pull handles
  entryGlow(b, p, (DL + GR) / 2, TF + 0.03, GR - DL, SF - 0.03, { d: 2.9, m: 0.9, lamps: 6, lz: -0.14 });   // r10b (owner: light under the banner at the main entrance): soffit lights under the sign band
  b.cyl({ p, m: 'car', e: false, tint: '#b8252c' }, 0.15, 0.1, (TX0 + DL) / 2, 2.65, TF + 0.04, 'z', 12);   // C38: a static red alarm bell (the car paint key: no new draw)
  // plain vinyl behind the glass: alternating blue / white panels low, a plain blue banner with a white strip over the right bays (no text)
  for (let k = 0; k < NB; k++) b.box(o(k % 2 ? 'r_vinW' : 'r_vinB', S), bay - 0.2, 1.1, 0.02, GL + bay * (k + 0.5), 0.32, GZ - 0.06);   // blank posters
  b.box(o('r_vinB', S), 5.9, 1.2, 0.02, 0.6, 1.6, GZ - 0.07); b.box(o('r_vinW', S), 5.6, 0.22, 0.02, 0.6, 1.85, GZ - 0.075);
  // the sales floor (lit), ceiling light rows, gondolas in the store's colours, the cash wrap by the door, the back wall at z -IN
  b.box(o('r_inside', S), TX1 - TX0 - 0.4, 0.02, IN - 0.4, 0, 0.01, -IN / 2);
  b.box(o('r_inside', S), TX1 - TX0 - 0.4, 0.06, IN - 1.2, 0, SB - 0.06, -IN / 2 - 0.5);
  b.box(o('r_insideD', S), TX1 - TX0 - 0.4, SB, 0.06, 0, 0, -IN + 0.05);
  for (let z = -2; z > -IN; z -= 2.4) b.box(o('r_lamp', S), TX1 - TX0 - 2, 0.03, 0.3, 0, SB - 0.1, z);
  for (let x = -5.5; x < 7; x += 2.6) for (const z of [-3.6, -5.8]) {
    b.box(o('r_rack', FN), 1.9, 1.5, 0.9, x, 0, z);
    b.box(o(r() < 0.5 ? 'r_poster' : 'r_posterO', FN), 1.8, 0.5, 0.92, x, 0.5, z);
  }
  b.box(o('r_rack', FN), 2.2, 1.0, 0.7, -5.5, 0, -1.8);                                                   // cash wrap
  b.box(o('r_poster', S), TX1 - TX0 - 0.6, 0.8, 0.04, 0, 2.4, -IN + 0.1);                                 // back-wall graphic band (plain)
  // roof: three RTUs behind the tower, a white hood on the left wing (the photo's)
  for (const x of [-4.5, 0, 4.5]) b.rtuUnit({ p, e: false }, x, ROOF + 0.06, -9, 2.6, 1.6, 1.3, Math.PI / 2);
  b.box(o('r_white', S), 1.8, 0.45, 1.2, -11, ROOF + 0.06, -2.2); b.cyl(o('r_white', S), 0.6, 0.6, -11, ROOF + 0.5, -2.2, 'z', 10);   // the hood
  b.box(o('r_duct', S), 1.0, 0.9, 1.0, 2.5, ROOF + 0.06, -20);                                              // roof hatch

  // ===== sidewalk, two small kerbed shrub beds, the lot =====
  const SW = 3.2;
  b.box(o('r_conc', S), XB - XA + 4, 0.15, SW, 0, 0, SW / 2);
  for (let x = XA; x <= XB; x += 3) b.box(o('r_dark', S), 0.02, 0.005, SW, x, 0.15, SW / 2);             // saw-cut joints
  b.box(o('r_cast', S), XB - XA + 4, 0.17, 0.25, 0, 0, SW);
  for (const x of [-6.3, 7.5]) {
    b.box(o('r_cast', S), 2.0, 0.22, 1.2, x, 0, 1.25); b.box(o('r_mulch', S), 1.8, 0.24, 1.0, x, 0, 1.25);
    for (const d of [-0.45, 0.45]) shrub(b, p, x + d, 1.25, 0.42, 0.75, 0.24);   // r10b (owner: no trees on the sidewalk): two shrubs in each bed (were staked saplings)
  }
  // lot: fresh asphalt, fire lane, three stall rows (90 degrees, 2.75 x 5.5 m), a planted island row with light poles, ADA stalls at the east end
  const LZ1 = 48;
  b.box(o('r_lotN', S), 140, 0.04, LZ1 - SW, 0, 0, (SW + LZ1) / 2);
  const rows = [[10, 15.5], [22.5, 28], [29.5, 35], [42, 47.5]];
  for (const [z0, z1] of rows) for (let x = -52; x <= 52; x += 2.75) if (Math.abs(x) > 2) b.box(o('r_white', S), 0.1, 0.01, z1 - z0, x, 0.045, (z0 + z1) / 2);
  for (const [z0] of rows) b.box(o('r_white', S), 104, 0.01, 0.1, 0, 0.045, z0 + (z0 === 29.5 ? 5.5 : 0));
  b.box(o('r_conc', S), 104, 0.15, 1.5, 0, 0, 28.75);                                                      // island between the double rows
  for (const x of [-40, -20, 20, 40]) {
    b.cyl(o('r_steel'), 0.1, 9, x, 0.15, 28.75, 'y', 8, 0.07);
    for (const d of [-1, 1]) { b.strut(o('r_steel', S), [x, 8.8, 28.75], [x, 8.8, 28.75 + d * 1.2], 0.07); b.box(o('r_lamp', S), 0.5, 0.15, 0.8, x, 8.7, 28.75 + d * 1.5); }
  }
  for (const x of [-30, -10, 10, 30]) { b.box(o('r_mulch', S), 2.5, 0.2, 1.3, x, 0.1, 28.75); b.tree({ p }, x, 28.75, 4, 'deciduous'); }   // r10b: smaller, the crown over the island and the stalls' noses only
  for (const x of [42.875, 48.375]) b.box(o('r_bluepaint', S), 1.2, 0.012, 1.2, x, 0.046, 11.2);          // ADA stall markings (plain blue squares), east of the photographed frame (GEO-M5; the fire lane is plain asphalt, no zebra)
  // road round the lot, grass beyond
  b.box(o('r_asphR', S), 1400, 0.04, 11, 0, 0, LZ1 + 6.5);   // r10: on to the horizon
  b.box(o('r_cast', S), 170, 0.17, 0.25, 0, 0, LZ1 + 0.5);
  b.box(o('r_white', S), 520, 0.02, 0.15, 0, 0.05, LZ1 + 6.5);
  b.box(o('r_lotN', S), 12, 0.04, 50, -64, 0, -20); b.box(o('r_lotN', S), 12, 0.04, 50, 64, 0, -20);       // drives along the ends
  b.box(o('r_lotN', S), 140, 0.04, 10, 0, 0, Z0 - 5);                                                       // service drive behind
  for (const x of [-60, 60]) b.box(o('r_lotN', S), 10, 0.04, 44, x, 0, 25);

  // ===== houses and trees round about (no signs). r9 M36: the houses stand on lots along streets (they were blank boxes dropped on the
  // grass): a row facing the road in front, streets behind the store and beyond, and the blocks to either side past the cross streets =====
  yield* townG(b, p, r, { sides: ['r_side', 'r_side2', 'r_side3', 'r_white'], doors: [o('r_coping', S), o('r_stake', S), o('r_steel', S), o('r_mulch', S)],
    cross: [-80, 80], blocks: [[-166, -85.5], [-74.5, 74.5], [85.5, 166]], eye: [0, -2], far: 160, tall: 0, zs: [-14, 290],
    streets: [[LZ1 + 6.5, 11, [-1], null, true], [LZ1 + 6.5, 11, [1], [0, 2], true], [-13, 8, [-1, 1], [0, 2]], [-80, 8], [113, 8], [-138, 8, [-1]]],
    roofs: ['r_shingle', 'r_mulch', 'r_mull'] });   // RE-M3: three roof tones from keys G draws anyway, unshadowed like the town (grey, dark brown, slate; Q1 F3: r_trim read near-black)
  // r10b (owner: smaller trees, none on a walk or a drive): one small tree in each front yard over the road, between the house's corner and its front walk
  // (they stood in a row at the sidewalk's edge, over walks and drives); the rear line stands back from the service drive
  for (let i = 0; i < 11; i++) b.tree({ p }, -74.5 + (i + 0.5) * (149 / 11) - 1.18 - 2.6, 63.4, 4, r() < 0.3 ? 'evergreen' : 'deciduous');
  for (let x = -66; x <= 66; x += 10) b.tree({ p }, x + (r() - 0.5) * 3, -54 - r() * 3, 7, r() < 0.4 ? 'evergreen' : 'deciduous');

  // ===== cars (two dark SUVs right in front, as the photo), people =====
  const paints = ['rWhite', 'rSilver', 'rBlack', 'rGrey', 'rNavy', 'rWhite', 'rRed', 'rSlate', 'rSilver', 'rBlack'];
  b.carReal({ p }, -6.625, 25.3, 0, 'rBlack', 'suv', 3);
  b.carReal({ p }, -14.875, 12.8, Math.PI, 'rSlate', 'suv', 3);
  let ci = 0;
  for (const [x, z, ry] of [[-31.375, 12.8, Math.PI], [-39.625, 12.8, Math.PI], [9.875, 12.8, Math.PI], [18.125, 12.8, Math.PI], [34.625, 12.8, Math.PI], [-23.125, 25.3, 0], [12.625, 25.3, 0], [23.625, 32.2, Math.PI], [-42.375, 32.2, Math.PI], [-6.625, 44.8, Math.PI]])
    b.carReal({ p }, x, z, ry, paints[ci++ % paints.length], undefined, Math.hypot(x - 4, z - 30) < 20 ? 3 : 1);
  [[-3.6, 2.0, 0.4], [9.5, 1.6, -1.2], [-17, 2.2, 1.6], [-1.5, 8.5, 3.0]].forEach(([x, z, ry], i) => person(b, p, x, z, ry, (i * 0.37 + 0.11) % 1, 1, z < SW ? 0.15 : 0));
}
