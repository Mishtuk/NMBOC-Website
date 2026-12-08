// F. "Ocean City, NJ": a small freestanding restaurant, as built (no phases), the HQ's method (r6 T4b; spec docs/research/
// store-refs/ocean-city-nj.md). Every NMBOC photo of this job is inside, so the OUTSIDE IS INFERRED: a plausible, generic
// beach-town front (white board-and-batten, warm timber trim, big dark-framed windows with transoms, a recessed door under a
// cream awning, a low parapet) built round the dining room the photos show (white shiplap, terrazzo, rattan pendants). Sizes
// are ESTIMATES. Generic sign box only, no name or logo. Street, side lot and neighbours are plain massing.
// Local frame (metres): the front faces +z on z = 0, the building spans x -9..9, z -14..0; sidewalk z 0..2.4, street z 2.4..12.4.
import * as THREE from 'three';
import { rng } from './common.js';
import { REMAP, KEEP_UV, RIG, FOG, makeMaterials, foot, footRect, person } from './retail.js';
import { materials as SS } from './sunnyside.js';
import { asphaltTex, std } from '../real.js';

const lazy = (f) => { let v; return () => (v ||= f()); };
const canvasTex = (S, draw, rep, srgb = true) => {
  const c = document.createElement('canvas'); c.width = c.height = S; draw(c.getContext('2d'), S);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (rep) t.repeat.set(1 / rep, 1 / rep);
  return t;
};
const groundTex = lazy(() => { const t = asphaltTex({ base: '#7d7b76', m: 12, S: 512, cracks: 2, patches: 2, blotches: 3, seed: 93 }).map; t.repeat.set(1400 / 12, 1400 / 12); t.needsUpdate = true; return t; });
// board-and-batten siding: 0.4 m boards, a 6 cm batten over each joint (lit on one side, shaded on the other). Tile 1.2 m, UVs in metres.
const BB = 1.2;
const bbMap = lazy(() => canvasTex(240, (x, S) => {
  const k = S / BB, rnd = rng(81);
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 700; i++) { x.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.035)' : 'rgba(120,110,90,0.05)'; x.fillRect(rnd() * S, rnd() * S, 1, 3 + rnd() * 8); }
  for (let j = 0; j < 3; j++) { const bx = (j * 0.4 + 0.37) * k; x.fillStyle = 'rgba(0,0,0,0.16)'; x.fillRect(bx + 0.06 * k, 0, 2, S); x.fillStyle = 'rgba(255,255,255,0.6)'; x.fillRect(bx, 0, 2, S); }
}, BB));
const bbBump = lazy(() => canvasTex(240, (x, S) => {
  const k = S / BB; x.fillStyle = '#6a6a6a'; x.fillRect(0, 0, S, S);
  for (let j = 0; j < 3; j++) { x.fillStyle = '#e0e0e0'; x.fillRect((j * 0.4 + 0.37) * k, 0, 0.06 * k, S); }
}, BB, false));
// dune grass: alpha cards of thin blades
const duneMap = lazy(() => canvasTex(128, (x, S) => {
  const rnd = rng(83); x.fillStyle = '#000'; x.fillRect(0, 0, S, S); x.strokeStyle = '#fff'; x.lineCap = 'round';
  for (let i = 0; i < 60; i++) { const bx = 8 + rnd() * (S - 16), lean = (rnd() - 0.5) * 30; x.lineWidth = 1 + rnd() * 1.5; x.beginPath(); x.moveTo(bx, S); x.quadraticCurveTo(bx + lean * 0.3, S * 0.5, bx + lean, S * (0.05 + rnd() * 0.35)); x.stroke(); }
}, 0, false));
const plain = (c, rough = 0.85, metal = 0, extra = {}) => () => { const m = std(c, rough, metal, extra); m.userData.color = c; return m; };
const glow = (c, e, k) => plain(c, 0.9, 0, { emissive: e, emissiveIntensity: k });   // lit from inside: the sun never reaches past the glass

// orbit view from across the street, front-left (the terrace side)
const T0 = [-1.5, 2, -5], AZ = (-32 * Math.PI) / 180, EL = (20 * Math.PI) / 180, DIST = 37;
export const config = {
  realistic: true,
  asBuilt: true,
  target: T0,
  cam: [T0[0] + Math.sin(AZ) * Math.cos(EL) * DIST, T0[1] + Math.sin(EL) * DIST, T0[2] + Math.cos(AZ) * Math.cos(EL) * DIST],
  fitW: 15,
  fitTilt: 0.2,
  minD: 8,
  maxD: 120,
  spin: 1,
  walk: { x: -3, z: 8, yaw: 0 },
  bounds: [-45, 45, -45, 30],
  shadow: { r: 45, cx: 0, cz: -5 },
  rig: { ...RIG, paint: 0.85 },
  fog: FOG,
  ground: () => ({ map: groundTex() }),
};

export const materials = {
  ...makeMaterials({ panel: '#efece4', trim: '#c9a26a', eifs: '#efece4', accent: '#24515c', brick: '#9c5a48', nbr: '#d8d2c4', topY: 4.6 }),
  ...Object.fromEntries(['r_glassS', 'r_insideD', 'r_facA', 'r_facB', 'r_facC', 'r_facD', 'r_roofN', 'r_black'].map((k) => [k, SS[k]])),
  r_bb: () => { const m = std('#f1efe8', 0.85, 0); m.map = bbMap(); m.bumpMap = bbBump(); m.bumpScale = 1.2; m.userData.color = '#f1efe8'; return m; },
  r_timber: plain('#b99c74', 0.75),
  r_chair: plain('#9a6d3c', 0.9),
  r_awn: plain('#ece3cc', 0.95),
  r_signG: plain('#24515c', 0.5, 0.1),
  r_terr: glow('#d3ccbf', '#d3ccbf', 0.3),     // terrazzo floor
  r_ship: glow('#f3f1ec', '#f3f1ec', 0.32),    // white shiplap inside
  r_table: glow('#f2f2ef', '#f2f2ef', 0.3),
  r_rattan: glow('#a9753d', '#ffb468', 0.9),   // the rattan pendants, lit
  r_bulb: () => { const m = new THREE.MeshBasicMaterial({ color: '#ffe2b0' }); m.userData.color = '#ffe2b0'; return m; },
  r_umb: plain('#f2ede2', 0.95),
  r_umbS: plain('#2c6e8f', 0.9),
  r_paver: plain('#c4bcae', 0.95),
  r_sand: plain('#d9ccaa', 1),
  r_sideA: () => { const m = std('#9fc0c9', 0.85, 0); m.map = bbMap(); m.userData.color = '#9fc0c9'; return m; },   // pastel siding round about
  r_sideB: () => { const m = std('#e7d6a8', 0.85, 0); m.map = bbMap(); m.userData.color = '#e7d6a8'; return m; },
  r_sideC: () => { const m = std('#c9d3c2', 0.85, 0); m.map = bbMap(); m.userData.color = '#c9d3c2'; return m; },
  r_shingle: plain('#5d5a55', 0.95),
  r_dune: () => { const m = std('#b3ad72', 1); Object.assign(m, { alphaMap: duneMap(), alphaToCoverage: true, alphaTest: 0.4, side: THREE.DoubleSide }); m.userData.color = '#b3ad72'; return m; },
};

/** Gable roof (ridge along x) over a w x d box whose top is y: a triangular prism rising h. */
function gable(b, o, w, d, h, x, y, z) {
  const s = new THREE.Shape([new THREE.Vector2(-d / 2 - 0.3, 0), new THREE.Vector2(d / 2 + 0.3, 0), new THREE.Vector2(0, h)]);
  const g = new THREE.ExtrudeGeometry(s, { depth: w + 0.4, bevelEnabled: false });
  g.deleteAttribute('uv');
  g.rotateY(Math.PI / 2).translate(x - w / 2 - 0.2, y, z);
  b.push(o, g);
}

export function build(b) {
  const p = 0, r = rng(29);
  b.remap = { ...REMAP, wall: 'r_white', glass: 'r_glass' };
  for (const k of [...KEEP_UV, 'r_dune']) b.keepUV.add(k);
  b.hero = [[0, 4]];
  b.cams = [config.cam, [-3, 1.7, 8], [-13, 1.6, -1]];
  const o = (m, x = {}) => ({ p, m, e: false, ...x });
  const S = { s: false };
  const chair = (x, y, z, side) => {   // a bistro chair facing the table: four legs, a seat, a back on the far side
    const C = o('r_chair', S);
    b.box(C, 0.42, 0.05, 0.42, x, y + 0.44, z);
    b.box(C, 0.05, 0.42, 0.4, x + side * 0.2, y + 0.49, z);
    for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) b.box(C, 0.03, 0.44, 0.03, x + dx, y, z + dz);
  };

  // ===== the restaurant (x -9..9, z -14..0): walls 0.25 thick round a real dining room, parapet to 4.6 =====
  const X0 = -9, X1 = 9, Z0 = -14, H = 4.6, T = 0.25, WB = o('r_bb'), TM = o('r_timber');
  const wallX = (z, segs) => { for (const [a, c, y0, y1] of segs) b.box(WB, c - a, y1 - y0, T, (a + c) / 2, y0, z - T / 2); };   // front/back runs
  const wallZ = (x, segs) => { for (const [a, c, y0, y1] of segs) b.box(WB, T, y1 - y0, c - a, x + (x < 0 ? T / 2 : -T / 2), y0, (a + c) / 2); };
  // front: two big windows (x -7.6..-2.4 and 2.4..7.6, sill 0.6, head 3.6 with a transom from 3.0), a recessed door in the middle
  const WIN = [[-7.6, -2.4], [2.4, 7.6]], SILL = 0.6, HEAD = 3.6, TR = 3.0;
  wallX(0, [[X0, -0.8, 0, SILL], [0.8, X1, 0, SILL], [X0, X1, HEAD, H], [X0, -7.6, SILL, HEAD], [-2.4, -0.8, SILL, HEAD], [0.8, 2.4, SILL, HEAD], [7.6, X1, SILL, HEAD], [-0.8, 0.8, 2.6, HEAD]]);
  wallX(Z0 + T, [[X0, 4, 0, 1.0], [5.2, X1, 0, 1.0], [X0, X1, 3.2, H], [X0, -6, 1.0, 3.2], [-4.5, 4, 1.0, 3.2], [5.2, X1, 1.0, 3.2]]);   // rear: a kitchen window and the back door
  wallZ(X0, [[Z0, -8, 0, H], [-3, 0, 0, H], [-8, -3, 0, SILL], [-8, -3, HEAD - 0.6, H]]);                       // west (terrace) side window z -8..-3
  wallZ(X1, [[Z0, 0, 0, H]]);
  b.box(o('r_cast', { solid: true, s: false }), X1 - X0, 0.3, -Z0, 0, 0, Z0 / 2);                                 // slab edge / water table (walk collider)
  for (const [x, z] of [[X0, 0], [X1, 0], [X0, Z0], [X1, Z0]]) b.box(TM, 0.3, H, 0.3, x + (x < 0 ? 0.1 : -0.1), 0, z + (z < 0 ? 0.1 : -0.1));   // timber corner boards
  // parapet cap and a timber fascia band round the top
  for (const [w, d, x, z] of [[X1 - X0 + 0.3, 0.4, 0, 0.02], [X1 - X0 + 0.3, 0.4, 0, Z0 + 0.1], [0.4, -Z0, X0 + 0.1, Z0 / 2], [0.4, -Z0, X1 - 0.1, Z0 / 2]]) {
    b.box(o('r_white', S), w, 0.1, d, x, H, z);
    b.box(TM, w, 0.16, d - 0.08, x, H - 0.75, z);
  }
  b.box(o('r_tpo', S), X1 - X0 - 0.5, 0.05, -Z0 - 0.5, 0, 4.0, Z0 / 2);                                         // roof deck behind the parapet
  b.rtuUnit({ p, e: false }, -3.5, 4.05, -9, 2.4, 1.5, 1.1, 0);
  b.rtuUnit({ p, e: false }, 3, 4.05, -6, 2.2, 1.4, 1.0, 0);
  b.box(o('r_steel', S), 1.6, 0.5, 1.6, 4.5, 4.05, -11.5); b.exhaustFan({ p }, 4.5, 4.55, -11.5, 1.3);           // kitchen exhaust on a curb
  b.pipe(o('r_steel', S), [6.5, 4.05, -12.5], [6.5, 5.2, -12.5], 0.15, 8);                                         // vent stack

  // windows: timber casings, dark frames, transoms, the glass you see the dining room through
  const F = o('r_black', S), G = o('r_glassS', S);
  for (const [a, c] of WIN) {
    const w = c - a, cx = (a + c) / 2;
    b.box(G, w, HEAD - SILL, 0.03, cx, SILL, -0.12);
    b.box(TM, w + 0.36, 0.14, 0.3, cx, SILL - 0.08, 0.02);                                                        // sill
    b.box(TM, w + 0.3, 0.2, 0.12, cx, HEAD, 0.04);                                                                // head casing
    for (const x of [a - 0.09, c + 0.09]) b.box(TM, 0.18, HEAD - SILL, 0.1, x, SILL, 0.03);                       // side casings
    b.box(F, w, 0.08, 0.1, cx, TR, -0.06);                                                                        // transom bar
    for (let i = 1; i < 3; i++) b.box(F, 0.08, HEAD - SILL, 0.1, a + (w * i) / 3, SILL, -0.06);                    // mullions
    for (let i = 1; i < 6; i++) b.box(F, 0.05, HEAD - TR, 0.08, a + (w * i) / 6, TR, -0.06);
  }
  b.box(G, 0.03, HEAD - 0.6 - SILL, 5, X0 + 0.12, SILL, -5.5);                                                     // west side window
  for (const z of [-8.09, -2.91]) b.box(TM, 0.1, HEAD - 0.6 - SILL, 0.18, X0 - 0.03, SILL, z);
  b.box(TM, 0.3, 0.14, 5.36, X0 - 0.02, SILL - 0.08, -5.5);
  for (let i = 1; i < 3; i++) b.box(F, 0.1, HEAD - 0.6 - SILL, 0.08, X0 + 0.06, SILL, -8 + (5 * i) / 3);
  b.box(G, 2.5, 2.2, 0.03, -5.25, 1.0, Z0 + 0.12);                                                                  // kitchen window (rear)
  // recessed entry: returns, a glazed door with a sidelight, a cream awning and the sign box over it
  for (const x of [-0.8, 0.8]) b.box(WB, 0.12, 2.6, 1.0, x, 0, -0.5);
  b.box(o('r_insideD', S), 1.6, 0.1, 1.0, 0, 2.6, -0.5);
  b.box(G, 1.6, 2.5, 0.03, 0, 0.05, -1.0);
  b.box(F, 0.08, 2.5, 0.08, -0.25, 0.05, -0.98); b.box(F, 1.6, 0.08, 0.08, 0, 2.45, -0.98);
  b.box(o('r_steel', S), 0.04, 0.5, 0.05, -0.15, 0.95, -0.92);                                                    // pull handle
  b.box(o('r_awn'), 3.2, 0.06, 1.3, 0, 2.95, 0.6, 0, 0, -0.32);                                                     // sloped canvas awning
  b.box(o('r_awn', S), 3.2, 0.28, 0.04, 0, 2.6, 1.22);                                                             // its valance
  for (const x of [-1.55, 1.55]) b.strut(o('r_black', S), [x, 3.25, 0], [x, 2.85, 1.2], 0.03);
  b.box(o('r_signG', { s: true }), 3.0, 0.8, 0.14, 0, 3.72, 0.08);                                                 // generic sign box (plain, no name)
  b.box(TM, 3.2, 0.06, 0.16, 0, 3.66, 0.1); b.box(TM, 3.2, 0.06, 0.16, 0, 4.52, 0.1);
  for (const x of [-1.3, 1.3]) { b.box(o('r_black', S), 0.05, 0.05, 0.45, x, 4.62, 0.3); b.box(o('r_black', S), 0.16, 0.08, 0.1, x, 4.58, 0.55); }   // gooseneck lamps over the sign
  // back door and a timber service stair landing
  b.box(o('r_black', S), 1.2, 2.9, 0.06, 4.6, 0.3, Z0 - 0.02);
  b.box(o('r_cast', S), 2.2, 0.3, 1.4, 4.6, 0, Z0 - 0.7);
  footRect(b, p, X0, Z0, X1, 0, '', 1.2);

  // ===== inside: terrazzo, shiplap, white pedestal tables, rattan pendants, bulb sconces, the kitchen wall at z -9 =====
  b.box(o('r_terr', S), X1 - X0 - 0.5, 0.02, -Z0 - 0.5, 0, 0.3, Z0 / 2);
  b.box(o('r_ship', S), X1 - X0 - 0.5, 0.06, -Z0 - 0.5, 0, 3.4, Z0 / 2);                                       // ceiling
  b.box(o('r_ship', S), X1 - X0 - 0.5, 3.1, 0.15, 0, 0.3, -9);                                                   // kitchen wall
  b.box(o('r_insideD', S), 2.4, 1.2, 0.17, 2, 1.3, -9);                                                         // pass-through
  b.box(o('r_timber', S), 6, 1.05, 0.6, 3.5, 0.3, -8.4);                                                        // counter
  for (const [x, z] of [[-6.5, -2.2], [-4, -2.2], [-6.5, -5], [-4, -5], [-6.5, -7.4], [-1.5, -4.2], [4, -2.2], [6.5, -2.2], [5.2, -5]]) {
    b.cyl(o('r_table', S), 0.08, 0.72, x, 0.3, z, 'y', 6);
    b.cyl(o('r_table', S), 0.38, 0.04, x, 1.02, z, 'y', 12);
    for (const d of [-1, 1]) chair(x + d * 0.6, 0.3, z, d);
  }
  for (const [x, z] of [[-5.2, -3.6], [5.2, -3.6], [-5.2, -6.3], [0, -5.5]]) {
    b.pipe(o('r_black', S), [x, 3.4, z], [x, 2.75, z], 0.01, 4);
    b.cyl(o('r_rattan', S), 0.48, 0.32, x, 2.45, z, 'y', 12, 0.06);                                                // cone pendant
  }
  for (let x = -7.5; x <= 7.5; x += 2.5) b.ico(o('r_bulb', S), 0.07, x, 3.3, -1.2 - Math.abs(x) * 0.3, 0);
  for (let z = -7.5; z <= -1; z += 2.2) b.ico(o('r_bulb', S), 0.06, 8.55, 2.3, z, 0);                            // sconces on the east wall

  // ===== terrace (west), sidewalk, street, side lot (east) =====
  b.box(o('r_paver', S), 6.2, 0.12, 9, -12.2, 0, -4.5);                                                          // paver terrace
  for (const [x, z, c] of [[-12.4, -1.8, 'r_umb'], [-12.4, -5.0, 'r_umbS'], [-12.4, -8.1, 'r_umb']]) {
    b.cyl(o('r_table', S), 0.5, 0.04, x, 0.85, z, 'y', 12); b.cyl(o('r_black', S), 0.05, 0.73, x, 0.12, z, 'y', 6);
    for (const d of [-1, 1]) chair(x + d * 0.8, 0.12, z, d);
    b.cyl(o('r_steel', S), 0.03, 2.4, x, 0.12, z, 'y', 5);
    b.cyl(o(c), 1.35, 0.45, x, 2.25, z, 'y', 8, 0.04);                                                             // market umbrella
  }
  for (const [x, z] of [[-15, -0.4], [-15, -8.8]]) b.cyl(o('r_timber', S), 0.07, 3.2, x, 0.12, z, 'y', 6);   // posts for the string lights
  for (const [a, c] of [[[-15, 3.3, -0.4], [-9.2, 3.0, -2.5]], [[-15, 3.3, -8.8], [-9.2, 3.0, -6.5]], [[-15, 3.3, -0.4], [-15, 3.3, -8.8]]]) {
    b.pipe(o('r_black', S), a, c, 0.012, 3);
    for (let k = 1; k < 8; k++) { const t = k / 8, sag = Math.sin(t * Math.PI) * 0.35; b.ico(o('r_bulb', S), 0.05, a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t - sag - 0.06, a[2] + (c[2] - a[2]) * t, 0); }
  }
  // dune-grass beds edging the terrace and along the front (sand mulch, blade cards)
  const dune = (x0, z0, x1, z1) => {
    b.box(o('r_sand', S), Math.abs(x1 - x0) + 0.6, 0.1, Math.abs(z1 - z0) + 0.6, (x0 + x1) / 2, 0.05, (z0 + z1) / 2);
    const n = Math.max(2, Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.5));
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x0 + (x1 - x0) * t + (r() - 0.5) * 0.3, z = z0 + (z1 - z0) * t + (r() - 0.5) * 0.3, hh = 0.6 + r() * 0.35;
      for (const a of [r() * 3, r() * 3 + 1.6]) b.push(o('r_dune', S), new THREE.PlaneGeometry(0.8, hh).rotateY(a).translate(x, 0.15 + hh / 2, z));
    }
  };
  dune(-15.1, -8.6, -15.1, -0.6); dune(-14.8, -0.4, -9.6, -0.4);
  dune(-8.4, 0.35, -2.6, 0.35); dune(2.6, 0.35, 8.4, 0.35);
  b.box(o('r_conc', S), 70, 0.15, 2.4, 0, 0, 1.2);                                                              // sidewalk
  b.box(o('r_cast', S), 70, 0.18, 0.25, 0, 0, 2.4);                                                              // kerb
  b.box(o('r_asphR', S), 90, 0.04, 10, 0, 0, 7.4);                                                               // street
  b.box(o('r_conc', S), 70, 0.15, 2.4, 0, 0, 13.6);
  b.box(o('r_cast', S), 70, 0.18, 0.25, 0, 0, 12.4);
  b.box(o('r_white', S), 70, 0.01, 0.12, 0, 0.045, 7.4);                                                         // centre line
  b.box(o('r_white', S), 70, 0.01, 0.1, 0, 0.045, 4.8);                                                          // parking lane line
  // side lot: asphalt, five stalls, a timber dumpster enclosure at the back
  b.box(o('r_asphL', S), 15, 0.04, 14, 17, 0, -7);
  for (let i = 0; i <= 5; i++) b.box(o('r_white', S), 0.1, 0.01, 5, 10.5 + i * 2.7, 0.045, -9.5);
  b.box(o('r_timber'), 3.6, 1.8, 0.15, 20, 0, -13.5); for (const x of [18.2, 21.8]) b.box(o('r_timber'), 0.15, 1.8, 2.4, x, 0, -12.3);
  // bike rack (three hoops) by the door
  for (let i = 0; i < 3; i++) { const x = 3.6 + i * 0.7; b.pipe(o('r_steel', S), [x, 0.15, 1.6], [x, 0.85, 1.6], 0.03); b.pipe(o('r_steel', S), [x, 0.85, 1.6], [x, 0.85, 2.1], 0.03); b.pipe(o('r_steel', S), [x, 0.85, 2.1], [x, 0.15, 2.1], 0.03); }
  // small street trees (no big trees on this block), a light pole, a hydrant
  for (const x of [-20, 11, 27]) b.tree({ p }, x, 1.7, 6, 'deciduous');
  for (const x of [-6, 18]) { b.cyl(o('r_steel'), 0.09, 7.5, x, 0.15, 2.1, 'y', 8, 0.06); b.strut(o('r_steel', S), [x, 7.3, 2.1], [x, 7.7, 3.8], 0.07); b.box(o('r_lamp', S), 0.3, 0.05, 0.7, x, 7.6, 4.0); }
  b.cyl(o('r_red', S), 0.14, 0.7, -10, 0.15, 2.0, 'y', 8);

  // ===== neighbours (plain massing, no signs): two-storey shops along the avenue, pastel houses behind =====
  for (const [x0, x1, m, h] of [[-36, -16.5, 'r_facC', 7.3], [25, 42, 'r_facA', 7.3]]) {
    const cx = (x0 + x1) / 2, w = x1 - x0;
    b.box(o(m, { solid: true }), w, h, 15, cx, 0, -7.5); b.box(o('r_roofN', S), w - 0.3, 0.05, 14.7, cx, h, -7.5);
    b.box(o('r_cast', S), w + 0.1, 0.3, 15.1, cx, h - 0.25, -7.5);
    b.box(o('r_glass'), w - 2, 2.6, 0.06, cx, 0.4, 0.02); b.box(o('r_black', S), w, 0.5, 0.2, cx, 3.1, 0.08);
    foot(b, p, x0, 0, x1, 0, 0, 1, 1.2);
  }
  const SIDES = ['r_sideA', 'r_sideB', 'r_sideC', 'r_bb'];
  const house = (x, z, w, d, fl) => {   // a shore house: siding, gable roof of grey shingle, two rows of windows facing the camera side
    const h = fl * 3, m = SIDES[Math.floor(r() * SIDES.length)];
    b.box(o(m, S), w, h, d, x, 0, z); gable(b, o('r_shingle', S), w, d, 2.4, x, h, z);
    for (let f = 0; f < fl; f++) for (let i = 0; i < 3; i++) {
      const wx = x - w / 3 + (i * w) / 3, wy = 0.9 + f * 3;
      if (f === 0 && i === 1) { b.box(o('r_white', S), 1.2, 2.3, 0.05, wx, 0, z + d / 2 + 0.01); b.box(o('r_black', S), 0.95, 2.1, 0.05, wx, 0, z + d / 2 + 0.03); continue; }   // front door in a white casing
      b.box(o('r_white', S), 1.22, 1.62, 0.05, wx, wy - 0.11, z + d / 2 + 0.01);                                     // white window casing
      b.box(o('r_glass', S), 1.0, 1.4, 0.06, wx, wy, z + d / 2 + 0.02);
    }
    if (fl === 2 && r() < 0.6) { b.box(o('r_white', S), w * 0.5, 0.12, 1.8, x, 2.7, z + d / 2 + 0.9); for (const sx of [-1, 1]) b.box(o('r_white', S), 0.14, 2.7, 0.14, x + sx * w * 0.23, 0, z + d / 2 + 1.7); }   // a porch roof on posts
  };
  for (const [x, z] of [[-30, -28], [-18, -27], [-5, -29], [8, -27], [21, -28], [34, -27], [-24, -42], [-10, -41], [5, -42], [19, -41], [32, -42]]) house(x, z, 8 + r() * 3, 10, r() < 0.6 ? 2 : 3);
  for (const [x, w] of [[-8, 16], [10, 14], [28, 16]]) {   // across the street: low shops and houses (left of x -16 kept open: the orbit camera stands there)
    const tall = r() < 0.5;
    if (tall) house(x, 21, w, 10, 2);
    else { b.box(o(r() < 0.5 ? 'r_facB' : 'r_facD', S), w, 4.1, 10, x, 0, 20.5); b.box(o('r_roofN', S), w - 0.3, 0.05, 9.7, x, 4.1, 20.5); b.box(o('r_glass', S), w - 2, 2.5, 0.06, x, 0.4, 15.48); }
  }
  for (let i = 0; i < 46; i++) {   // the town beyond, to the haze
    const a = r() * Math.PI * 2, d = 60 + r() * 140, x = Math.cos(a) * d, z = Math.sin(a) * d - 10;
    if (z > 15 && Math.abs(x) < 30) continue;
    house(x, z, 8 + r() * 6, 9 + r() * 4, r() < 0.7 ? 2 : 3);
  }

  // ===== cars, people =====
  const paints = ['rWhite', 'rSilver', 'rBlack', 'rSlate', 'rRed', 'rWhite', 'rGrey', 'rNavy'];
  let ci = 0;
  for (const x of [-13, -6.8, 5.5, 12]) b.carReal({ p }, x, 3.6, Math.PI / 2, paints[ci++], undefined, 3);           // street parking
  for (const x of [-20, 16]) b.carReal({ p }, x, 11.2, -Math.PI / 2, paints[ci++], undefined, 1);
  for (const x of [11.85, 17.25]) b.carReal({ p }, x, -9.5, 0, paints[ci++ % paints.length], undefined, 3);           // side lot
  [[-1.8, 1.4, 0.4], [-12.9, -2.4, 1.2], [-11.8, -5.6, -1.4], [2.5, 1.0, -2.6], [-4.5, -3.3, 2.9]]
    .forEach(([x, z, ry], i) => person(b, p, x, z, ry, (i * 0.41 + 0.07) % 1, 1, x < -9.2 ? 0.12 : x > -9 && z < 0 ? 0.3 : 0.15));
}
