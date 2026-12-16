// F. "Ocean City, NJ": a small restaurant in a downtown row, as built (no phases), the HQ's method (r6 T4b; spec docs/research/
// store-refs/ocean-city-nj.md). Every NMBOC photo of this job is inside. The plan comes from the roof read (O17): infill about 9.5 m wide
// between a lower shop and a taller block, a dark low roof with a raised monitor over the front east part, brick-red paver walks. The
// front itself is still INFERRED from the interior photos (near full-height storefront glass, the door at the west end) on white
// board-and-batten with warm timber trim, round the dining room the photos show (white shiplap, terrazzo, rattan pendant). Sizes are
// ESTIMATES. Generic sign box only, no name or logo. Street and neighbours are plain massing.
// Local frame (metres): the front faces +z on z = 0, the building spans x -4.75..4.75, z -18..0; walk z 0..4.5, street z 4.5..14.5.
import * as THREE from 'three';
import { rng } from './common.js';
import { REMAP, KEEP_UV, RIG, FOG, makeMaterials, foot, footRect, person, entryGlow, ground as lawn } from './retail.js';
import { materials as SS } from './sunnyside.js';
import { std, drain } from '../real.js';

const lazy = (f) => { let v; return () => (v ||= f()); };
const canvasTex = (S, draw, rep, srgb = true) => {
  const c = document.createElement('canvas'); c.width = c.height = S; draw(c.getContext('2d'), S);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (rep) t.repeat.set(1 / rep, 1 / rep);
  return t;
};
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
const plain = (c, rough = 0.85, metal = 0, extra = {}) => () => { const m = std(c, rough, metal, extra); m.userData.color = c; return m; };
const glow = (c, e, k) => plain(c, 0.9, 0, { emissive: e, emissiveIntensity: k });   // lit from inside: the sun never reaches past the glass

// orbit view from across the street, front-left, over the far walk
const T0 = [0, 2.5, -5], AZ = (-32 * Math.PI) / 180, EL = (20 * Math.PI) / 180, DIST = 34;
export const config = {
  realistic: true,
  asBuilt: true,
  target: T0,
  cam: [T0[0] + Math.sin(AZ) * Math.cos(EL) * DIST, T0[1] + Math.sin(EL) * DIST, T0[2] + Math.cos(AZ) * Math.cos(EL) * DIST],
  fitW: 11,
  fitTilt: 0.2,
  minD: 8,
  maxD: 120,
  spin: 1,
  walk: { x: -3, z: 3, yaw: 0 },
  bounds: [-45, 45, -45, 30],
  shadow: { r: 45, cx: 0, cz: -5 },
  rig: { ...RIG, paint: 0.85 },
  fog: FOG,
  ground: lawn,   // r6 ad-2 item 3: the retail clear-day lawn beyond the block (was a grey asphalt slab to the horizon)
};

const RM = makeMaterials({ panel: '#efece4', trim: '#c9a26a', eifs: '#efece4', accent: '#24515c', brick: '#9c5a48', nbr: '#d8d2c4', topY: 4.6 });
export const materials = {
  ...RM,
  // Q1 F1: retail's dark-glass gradient (0.25) on these panes raised the Tour flicker (F light 39 -> 52); 0.65 brings it back, A/B/C keep 0.25
  r_glass: () => { const m = RM.r_glass(); m.userData.grad.value = 0.65; return m; },
  ...Object.fromEntries(['r_glassS', 'r_insideD', 'r_facA', 'r_facB', 'r_facC', 'r_facD', 'r_roofN', 'r_black'].map((k) => [k, SS[k]])),
  r_bb: () => { const m = std('#f1efe8', 0.85, 0); m.map = bbMap(); m.bumpMap = bbBump(); m.bumpScale = 1.2; m.userData.color = '#f1efe8'; return m; },
  r_timber: plain('#b99c74', 0.75),
  r_chair: glow('#6b2a33', '#86281a', 0.55),   // C35: burgundy bentwood (also the column's maroon band); lit from inside, so the sky in the glass never turns it violet
  r_signG: plain('#24515c', 0.5, 0.1),
  r_terr: glow('#d3ccbf', '#d3ccbf', 0.3),     // terrazzo floor
  r_ship: glow('#f3f1ec', '#f3f1ec', 0.32),    // white shiplap inside
  r_table: glow('#e4e1da', '#e4e1da', 0.3),   // C35: pale marble tops
  r_banq: glow('#4a2a2e', '#5c2a18', 0.6),     // C35: red-brown banquettes (never violet); F's own key, plain std (no new program)
  r_rattan: glow('#a9753d', '#ffb468', 0.9),   // the rattan pendants, lit
  r_bulb: () => { const m = new THREE.MeshBasicMaterial({ color: '#ffe2b0' }); m.userData.color = '#ffe2b0'; return m; },
  r_paver: plain('#a6735a', 0.95),   // brick-red paver walks (the avenue's, as seen from above)
  r_sideA: () => { const m = std('#a3b0b3', 0.85, 0); m.map = bbMap(); m.userData.color = '#a3b0b3'; return m; },   // RE-M3: muted siding round about (was baby blue)
  r_sideB: () => { const m = std('#d6caa9', 0.85, 0); m.map = bbMap(); m.userData.color = '#d6caa9'; return m; },
  r_sideC: () => { const m = std('#b8bea9', 0.85, 0); m.map = bbMap(); m.userData.color = '#b8bea9'; return m; },
  r_shingle: plain('#5d5a55', 0.95),
};

/** Gable roof (ridge along x) over a w x d box whose top is y: a triangular prism rising h. */
function gable(b, o, w, d, h, x, y, z, idx = false) {
  const s = new THREE.Shape([new THREE.Vector2(-d / 2 - 0.3, 0), new THREE.Vector2(d / 2 + 0.3, 0), new THREE.Vector2(0, h)]);
  const g = new THREE.ExtrudeGeometry(s, { depth: w + 0.4, bevelEnabled: false });
  g.deleteAttribute('uv');
  g.rotateY(Math.PI / 2).translate(x - w / 2 - 0.2, y, z);
  if (idx) g.setIndex([...Array(g.attributes.position.count).keys()]);   // to merge with the indexed boxes of another key
  b.push(o, g);
}

/** A town of houses on lots along real streets (r9 M22, M36; Staten Island uses it too). The houses used to be scattered over open lawn,
 *  the far ones blank boxes. cross: x of the north-south streets; blocks: [x0, x1] between them; streets: [zc, width, faces, only, noRoad],
 *  one east-west street each, with a row of lots on the sides in `faces` (1: the row whose fronts look +z) in the blocks `only` (indices;
 *  all when unset); eye: the orbit target (houses within `low` of it stay two storeys, under the camera's ring; none beyond `far`).
 *  Materials by name from the caller's table: r_shingle, r_white, r_glass, r_conc, r_cast, r_asphR, the sidings and the door paints. */
export function* townG(b, p, r, { sides, doors, cross, blocks, streets, eye, far = 138, low = 48, tall = 0.35, zs = [-16, 300], roofs = ['r_shingle'] }) {
  const o = (m, x = {}) => ({ p, m, e: false, s: false, ...x }), W = o('r_white'), G = o('r_glass'), C = o('r_conc'), ASPH = o('r_asphR');
  /** One house: siding, a shingle gable, windows that run right through it so every side has them (one box serves two walls), and on its
   *  street side (face 1 looks +z) a door in a white casing, now and then a porch, a front walk, and a concrete drive down to the kerb at zk. */
  const house = (x, z, w, d, fl, face, zk) => {
    const h = fl * 3, near = Math.hypot(x - eye[0], z - eye[1]) < 78, zf = z + (face * d) / 2;
    b.box(o(sides[Math.floor(r() * sides.length)]), w, h, d, x, 0, z); const rk = roofs[Math.abs(Math.round(x * 0.37 + z * 0.61)) % roofs.length]; gable(b, o(rk), w, d, 2.4, x, h, z, rk !== 'r_shingle');   // roof tone by position (no r() draw: G's town is unchanged)
    for (let f = 0; f < fl; f++) {
      const wy = 0.9 + f * 3;
      for (let i = 0; i < 3; i++) {
        if (near && f === 0 && i === 1) continue;                                         // the door's bay
        const wx = x - w / 3 + (i * w) / 3;
        if (near) b.box(W, 1.22, 1.62, d + 0.04, wx, wy - 0.11, z);                       // white casings
        b.box(G, 1.0, 1.4, d + 0.1, wx, wy, z);
      }
      for (const dz of near ? [-d / 4, d / 4] : [0]) { if (near) b.box(W, w + 0.04, 1.62, 1.22, x, wy - 0.11, z + dz); b.box(G, w + 0.1, 1.4, 1.0, x, wy, z + dz); }
    }
    if (near) {
      b.box(W, 1.25, 2.3, 0.08, x, 0, zf); b.box(doors[Math.floor(r() * doors.length)], 0.95, 2.1, 0.12, x, 0, zf);     // front door, a colour per house
      b.box(C, 1.6, 0.2, 1.1, x, 0, zf + face * 0.55);                                                                 // stoop
      if (fl === 2 && r() < 0.6) { b.box(W, w * 0.5, 0.12, 1.8, x, 2.7, zf + face * 0.9); for (const sx of [-1, 1]) b.box(W, 0.14, 2.7, 0.14, x + sx * w * 0.23, 0, zf + face * 1.7); }   // a porch roof on posts
      b.box(o('r_cast'), 0.5, 1.3, 0.7, x + w * 0.3, h + 0.9, z);                                                      // chimney
    }
    b.box(C, 1.1, 0.06, Math.abs(zk - zf) - 1.5, x, 0, (zk + face * 1.5 + zf) / 2);                                    // front walk to the sidewalk
    b.box(C, 2.6, 0.06, Math.abs(zk - z), x + w / 2 + 1.7, 0, (zk + z) / 2);                                           // the drive
  };
  for (const x of cross) b.box(ASPH, 8, 0.035, 1400, x, 0, 0);   // r10: every street runs on to the horizon (700 m, where the fog closes); they stopped at the town's edge
  const X0 = blocks[0][0], X1 = blocks[blocks.length - 1][1];
  for (const [zc, w, faces = [-1, 1], only, noRoad] of streets) {
    const bl = only ? only.map((i) => blocks[i]) : blocks;
    if (!noRoad) for (const [x0, x1] of only ? bl : [[-705.5, 705.5]]) b.box(ASPH, x1 - x0 + 11, 0.04, w, (x0 + x1) / 2, 0, zc);
    yield;   // a slice per street and per block row (D201): the rng draws keep their order
    for (const face of faces) for (const [x0, x1] of bl) {
      yield;
      b.box(C, x1 - x0 + 3, 0.15, 1.5, (x0 + x1) / 2, 0, zc - face * (w / 2 + 0.75));                                   // sidewalk and kerb
      b.box(o('r_cast'), x1 - x0 + 3, 0.18, 0.2, (x0 + x1) / 2, 0, zc - face * (w / 2 + 0.1));
      const n = Math.max(1, Math.floor((x1 - x0) / 13.1)), pitch = (x1 - x0) / n, z = zc - face * (w / 2 + 10.5);
      for (let i = 0; i < n; i++) {
        const lx = x0 + (i + 0.5) * pitch, dist = Math.hypot(lx - eye[0], z - eye[1]), hw = 7.6 + r() * 2.4, three = r() < tall, gap = r() < 0.07;
        if (dist > far || gap) continue;                                                  // beyond the haze; a vacant lot now and then
        house(lx - 1.4 + (pitch - 13.1) / 2, z + (r() - 0.5) * 1.2, hw, 10, three && dist > low ? 3 : 2, face, zc - face * (w / 2 + 1.5));
      }
    }
  }
}

export const build = (b) => drain(buildG(b));
export function* buildG(b) {
  const p = 0, r = rng(29);
  b.remap = { ...REMAP, wall: 'r_white', glass: 'r_glass' };
  for (const k of KEEP_UV) b.keepUV.add(k);
  b.hero = [[0, 4]];
  b.cams = [config.cam, [-3, 1.7, 3], [-12, 1.6, 3]];
  const o = (m, x = {}) => ({ p, m, e: false, ...x });
  const S = { s: false };
  const chair = (x, y, z, side, m = 'r_chair') => {   // C35: a bentwood chair facing the table: round seat, front legs, the back legs rising into a hoop
    const C = o(m, S), bx = x + side * 0.17;
    b.cyl(C, 0.21, 0.05, x, y + 0.42, z, 'y', 6);
    for (const dz of [-0.15, 0.15]) { b.box(C, 0.04, 0.43, 0.04, x - side * 0.15, y, z + dz); b.box(C, 0.04, 0.88, 0.04, bx, y, z + dz * 0.9); }
    b.box(C, 0.04, 0.2, 0.34, bx, y + 0.7, z);   // the back hoop, seen side-on as a band
  };

  // ===== the restaurant (x -4.75..4.75, z -18..0), infill between two neighbours (C36 rebuild from the roof read, O17): walls 0.25 thick,
  // a one-storey front with a parapet to 4.6 and a dark low roof, and a raised roof monitor (MX0..X1, MZ0..MZ1) over the front east part.
  // shortcut: provisional sizes (front 9.5 m, monitor 7 x 12 m rising 2.4 m) from above only; replace after a Street View read of the front.
  const X0 = -4.75, X1 = 4.75, Z0 = -18, H = 4.6, T = 0.25, WB = o('r_bb'), TM = o('r_timber');
  const MX0 = -2.25, MZ0 = -14, MZ1 = -2, MH = 7.0, CEIL = 3.4;
  const wallX = (z, segs) => { for (const [a, c, y0, y1] of segs) b.box(WB, c - a, y1 - y0, T, (a + c) / 2, y0, z - T / 2); };   // front/back runs
  const wallZ = (x, segs) => { for (const [a, c, y0, y1] of segs) b.box(WB, T, y1 - y0, c - a, x + (x < 0 ? T / 2 : -T / 2), y0, (a + c) / 2); };
  // front (provisional, interior photo): one storefront of near full-height glass, sill 0.3, a transom bar, the door with a sidelight at the west end
  const SILL = 0.3, HEAD = 3.3, TR = 2.6, GX0 = -4.3, GX1 = 4.3, DX0 = -4.2, DX1 = -3.2;
  wallX(0, [[X0, GX0, 0, HEAD], [GX1, X1, 0, HEAD], [X0, X1, HEAD, H]]);
  wallX(Z0 + T, [[X0, 1.4, 0, H], [2.6, X1, 0, H], [1.4, 2.6, 3.2, H]]);                                         // rear: the back door
  wallZ(X0, [[Z0, 0, 0, H]]);
  wallZ(X1, [[Z0, 0, 0, H], [MZ0, MZ1, H, MH]]);                                                              // party walls; the east one carries the monitor
  // the monitor: its own front and back walls and a west wall with a clerestory band over the low roof (p5-4), all from the dining-room ceiling up
  const CL0 = 4.75, CL1 = 5.95;
  wallX(MZ1, [[MX0, X1 - T, CEIL, MH]]); wallX(MZ0 + T, [[MX0, X1 - T, CEIL, MH]]);
  wallZ(MX0, [[MZ0, MZ1, CEIL, CL0], [MZ0, MZ1, CL1, MH], [MZ0, -12.8, CL0, CL1], [-3.2, MZ1, CL0, CL1]]);
  b.box(o('r_cast', { solid: true, s: false }), X1 - X0, 0.3, -Z0, 0, 0, Z0 / 2);                                 // slab edge / water table (walk collider)
  for (const x of [X0, X1]) b.box(TM, 0.3, H, 0.3, x + (x < 0 ? 0.1 : -0.1), 0, -0.1);                         // timber corner boards on the front
  // parapet caps and a timber fascia band round the low roof, and the monitor's own caps
  for (const [w, d, x, z] of [[X1 - X0 + 0.3, 0.4, 0, 0.02], [X1 - X0 + 0.3, 0.4, 0, Z0 + 0.1], [0.4, -Z0, X0 + 0.1, Z0 / 2]]) {
    b.box(o('r_white', S), w, 0.1, d, x, H, z);
    b.box(TM, w, 0.16, d - 0.08, x, H - 0.75, z);
  }
  for (const [w, d, x, z] of [[X1 - MX0 + 0.2, 0.4, (MX0 + X1) / 2, MZ1 + 0.02], [X1 - MX0 + 0.2, 0.4, (MX0 + X1) / 2, MZ0 + 0.1], [0.4, MZ1 - MZ0, MX0 + 0.1, (MZ0 + MZ1) / 2]]) b.box(o('r_white', S), w, 0.1, d, x, MH, z);
  // low roof deck (dark membrane, as seen from above) round the monitor, and the monitor's light deck with two skylights
  for (const [x0, x1, z0, z1] of [[X0 + 0.25, MX0, Z0 + 0.25, -0.25], [MX0, X1 - 0.25, MZ1, -0.25], [MX0, X1 - 0.25, Z0 + 0.25, MZ0]]) b.box(o('r_asphL', S), x1 - x0, 0.05, z1 - z0, (x0 + x1) / 2, 4.0, (z0 + z1) / 2);
  b.box(o('r_tpo', S), X1 - MX0 - 0.5, 0.05, MZ1 - MZ0 - 0.5, (MX0 + X1) / 2, MH - 0.6, (MZ0 + MZ1) / 2);
  for (const z of [-10.5, -5.5]) b.box(o('r_glass', S), 1.3, 0.3, 2.2, 1.6, MH - 0.55, z);
  b.rtuUnit({ p, e: false }, 0.8, 4.05, -16, 2.4, 1.5, 1.1, 0);
  b.box(o('r_steel', S), 1.4, 0.5, 1.4, -3.5, 4.05, -15.8); b.exhaustFan({ p }, -3.5, 4.55, -15.8, 1.1);            // kitchen exhaust on a curb
  b.pipe(o('r_steel', S), [3.6, 4.05, -16.8], [3.6, 5.2, -16.8], 0.15, 8);                                         // vent stack

  // storefront: dark frames, transom bar, the glass you see the dining room through; timber head casing and a generic sign box above
  const F = o('r_black', S), G = o('r_glassS', S), RUN = [DX1 + 0.6, GX1];
  b.box(G, GX1 - GX0, HEAD - SILL, 0.03, 0, SILL, -0.12);
  b.box(F, GX1 - DX1, SILL, 0.14, (DX1 + GX1) / 2, 0, -0.07);                                                     // low base under the glass
  for (const x of [GX0, DX1, RUN[0], ...[1, 2].map((i) => RUN[0] + ((RUN[1] - RUN[0]) * i) / 3), GX1]) b.box(F, 0.08, HEAD, 0.1, x, 0, -0.06);   // mullions
  b.box(F, GX1 - DX1, 0.08, 0.1, (DX1 + GX1) / 2, SILL, -0.06);
  b.box(F, GX1 - GX0, 0.08, 0.1, 0, TR, -0.06); b.box(F, GX1 - GX0, 0.1, 0.1, 0, HEAD - 0.1, -0.06);
  b.box(F, DX1 - DX0, 0.12, 0.08, (DX0 + DX1) / 2, 2.3, -0.06);                                                    // door head under its transom
  for (const x of [DX0 + 0.06, DX1 - 0.06]) b.box(F, 0.12, 2.3, 0.08, x, 0, -0.06);                                // door stiles
  b.box(F, DX1 - DX0, 0.2, 0.08, (DX0 + DX1) / 2, 0, -0.06);
  b.box(o('r_steel', S), 0.04, 0.6, 0.05, DX1 - 0.2, 0.9, 0.01);                                                  // pull handle
  b.box(TM, GX1 - GX0 + 0.3, 0.2, 0.12, 0, HEAD, 0.04);                                                            // head casing
  entryGlow(b, p, (DX0 + DX1) / 2, 0.02, 1.2, 2.3, { d: 3.2, m: 0.05 });                                            // r10b (owner: light at the main entrance): the door's lamp
  b.box(o('r_lamp', S), 0.3, 0.22, 0.16, (DX0 + DX1) / 2, 2.85, 0.1);
  b.box(o('r_signG', { s: true }), 3.0, 0.7, 0.14, 0.8, 3.62, 0.08);                                               // generic sign box (plain, no name)
  b.box(TM, 3.2, 0.06, 0.16, 0.8, 3.56, 0.1); b.box(TM, 3.2, 0.06, 0.16, 0.8, 4.32, 0.1);
  for (const x of [-0.5, 2.1]) { b.box(o('r_black', S), 0.05, 0.05, 0.45, x, 4.42, 0.3); b.box(o('r_black', S), 0.16, 0.08, 0.1, x, 4.38, 0.55); }   // gooseneck lamps over the sign
  // the kitchen's back door (r9 M22): a grey steel leaf in a dark frame under a transom, a wall light, a stoop, on the service alley
  b.box(o('r_black', S), 1.2, 2.9, 0.06, 2, 0.3, Z0 - 0.02);
  b.box(o('r_steel', S), 1.0, 2.15, 0.06, 2, 0.3, Z0 - 0.06); b.box(o('r_glass', S), 1.0, 0.5, 0.05, 2, 2.6, Z0 - 0.05);
  b.box(o('r_glass', S), 0.22, 0.7, 0.03, 2.25, 1.5, Z0 - 0.1); b.box(o('r_black', { ...S, fine: true }), 0.05, 0.16, 0.08, 1.62, 1.3, Z0 - 0.12);
  b.box(o('r_lamp', S), 0.32, 0.2, 0.16, 2, 3.35, Z0 - 0.08); b.box(o('r_conc', S), 1.8, 0.3, 1.1, 2, 0, Z0 - 0.55);
  for (const x of [X0 + 0.5, X1 - 0.5]) b.cyl(o('r_white', S), 0.06, 4.0, x, 0.1, Z0 - 0.08, 'y', 6);                 // downspouts off the roof scuppers
  b.box(o('r_steel', S), 0.5, 0.7, 0.25, -3.2, 1.1, Z0 - 0.12); b.cyl(o('r_steel', { ...S, fine: true }), 0.03, 1.1, -3.2, 0, Z0 - 0.12, 'y', 5);   // gas meter and its riser
  footRect(b, p, X0, Z0, X1, 0, 'EW', 1.2);

  // ===== inside: terrazzo, white shiplap ceilings (low round the monitor, high under it), pedestal tables, the kitchen wall at z -14 =====
  b.box(o('r_terr', S), X1 - X0 - 0.5, 0.02, -Z0 - 0.5, 0, 0.3, Z0 / 2);
  for (const [x0, x1, z0, z1] of [[X0 + 0.25, MX0, MZ0, -0.25], [MX0, X1 - 0.25, MZ1, -0.25]]) b.box(o('r_ship', S), x1 - x0, 0.06, z1 - z0, (x0 + x1) / 2, CEIL, (z0 + z1) / 2);
  b.box(o('r_ship', S), X1 - MX0 - 0.5, 0.06, MZ1 - MZ0 - 0.5, (MX0 + X1) / 2, MH - 0.7, (MZ0 + MZ1) / 2);                      // the monitor's high ceiling
  // C35: white board wainscot to 1.9 m under an oak chair rail, smooth white above (kitchen wall, east wall)
  const KZ = MZ0 + 0.33;
  b.box(o('r_bb', S), X1 - X0 - 0.5, 1.9, 0.15, 0, 0.3, KZ); b.box(o('r_ship', S), X1 - X0 - 0.5, 1.2, 0.15, 0, 2.2, KZ);   // kitchen wall
  for (const [a, c] of [[X0 + 0.25, 0.3], [2.7, X1 - 0.25]]) b.box(TM, c - a, 0.07, 0.2, (a + c) / 2, 2.17, KZ);           // chair rail (stops at the pass-through)
  b.box(TM, 0.06, 0.07, 13.2, X1 - T - 0.04, 2.17, -7); b.box(o('r_ship', S), 0.04, 1.14, 13.2, X1 - T - 0.04, 2.24, -7);
  b.box(o('r_insideD', S), 2.4, 1.2, 0.17, 1.5, 1.3, KZ);                                                       // pass-through
  b.box(o('r_timber', S), 4, 1.05, 0.6, 1.5, 0.3, KZ + 0.6);                                                    // counter
  const table = (x, z) => {   // C35: rectangular marble top on a white pedestal and round foot
    b.box(o('r_table', S), 0.7, 0.04, 0.62, x, 1.0, z);
    b.cyl(o('r_ship', S), 0.05, 0.7, x, 0.3, z, 'y', 6); b.cyl(o('r_ship', S), 0.24, 0.04, x, 0.31, z, 'y', 6);
  };
  for (const [x, z] of [[-3.4, -2.4], [-0.6, -2.4], [-3.4, -5], [-0.6, -5], [-3.4, -7.4], [-0.6, -7.4], [-3.4, -10.4], [-0.6, -10.4]]) { table(x, z); for (const d of [-1, 1]) chair(x + d * 0.6, 0.3, z, d); }
  // banquettes, two runs on the east wall, a row of tables along them with a chair opposite each
  for (const [a, c] of [[-11.3, -6.15], [-6.05, -0.9]]) { b.box(o('r_banq', S), 0.66, 0.45, c - a, X1 - 0.79, 0.3, (a + c) / 2); b.box(o('r_banq', S), 0.16, 0.72, c - a, X1 - 0.37, 0.75, (a + c) / 2); }
  for (const z of [-1.6, -3.1, -4.6, -6.1, -7.6, -9.1, -10.6]) { table(X1 - 1.45, z); chair(X1 - 2.15, 0.3, z, -1); }
  b.pipe(o('r_black', S), [-3.4, CEIL, -5], [-3.4, 2.75, -5], 0.02, 4);
  b.cyl(o('r_rattan', S), 0.55, 0.34, -3.4, 2.43, -5, 'y', 12, 0.06);                                             // the one cone rattan pendant
  b.box(o('r_ship', S), 0.55, 3.1, 0.55, -2.0, 0.3, -8.9); b.box(o('r_chair', S), 0.59, 0.14, 0.59, -2.0, 2.12, -8.9);   // white tiled column, maroon band
  for (let x = -3.5; x <= 3.5; x += 1.75) b.ico(o('r_bulb', S), 0.07, x, 3.3, -1.0, 0);                          // ceiling bulbs under the low front ceiling
  for (let z = -4; z >= -12.5; z -= 3) b.ico(o('r_bulb', S), 0.07, -3.5, 3.3, z, 0);
  for (let z = -10.5; z <= -1; z += 2.2) b.ico(o('r_bulb', S), 0.06, X1 - 0.45, 2.3, z, 0);                       // sconces on the east wall

  // ===== brick-red paver sidewalks (about 4.5 m, as seen from above), the avenue, its lamp posts =====
  const ZK = 4.5, RW = 10, RZ = ZK + RW / 2;
  b.box(o('r_asphR', S), 1400, 0.04, 10, 0, 0, RZ);                                                                // the avenue, out to the haze
  for (const [x0, x1] of [[-176, -137.5], [-126.5, -47.5], [-38, 44], [53.5, 132.5], [143.5, 180]]) for (const sg of [-1, 1]) {   // a 4.5 m paver walk and a kerb each side, block by block
    b.box(o('r_paver', S), x1 - x0, 0.15, ZK, (x0 + x1) / 2, 0, RZ + sg * (RW + ZK) / 2);
    b.box(o('r_cast', S), x1 - x0, 0.18, 0.25, (x0 + x1) / 2, 0, RZ + sg * RW / 2);
  }
  b.box(o('r_yel2', S), 76, 0.015, 0.3, 3, 0.05, RZ);                                                            // the double yellow as one 0.3 m band (as E: two thin lines shimmer)
  b.box(o('r_white', S), 76, 0.01, 0.1, 3, 0.045, ZK + 2.4);                                                     // parking lane line
  for (let i = 0; i < 3; i++) { const x = 0.6 + i * 0.7; b.pipe(o('r_steel', S), [x, 0.15, 3.3], [x, 0.85, 3.3], 0.03); b.pipe(o('r_steel', S), [x, 0.85, 3.3], [x, 0.85, 3.8], 0.03); b.pipe(o('r_steel', S), [x, 0.85, 3.8], [x, 0.15, 3.8], 0.03); }   // bike rack
  // r10b (owner: no trees on the sidewalk); plain lamp posts at the kerb (type not verifiable from above), a hydrant
  for (const x of [-10, 18]) { b.cyl(o('r_steel'), 0.09, 7.5, x, 0.15, ZK - 0.4, 'y', 8, 0.06); b.strut(o('r_steel', S), [x, 7.3, ZK - 0.4], [x, 7.7, ZK + 1.3], 0.07); b.box(o('r_lamp', S), 0.3, 0.05, 0.7, x, 7.6, ZK + 1.5); }
  b.cyl(o('r_red', S), 0.14, 0.7, -12.5, 0.15, ZK - 0.5, 'y', 8);

  // ===== neighbours tight both sides (plain massing, no signs): a lower shop on the west, a taller block on the east; then the rest of the row =====
  for (const [x0, x1, m, h, d] of [[-36, -16.5, 'r_facC', 7.3, 15], [-16.5, X0, 'r_facD', 4.1, 18], [X1, 25, 'r_facC', 8.2, 18], [25, 42, 'r_facA', 7.3, 15]]) {
    const cx = (x0 + x1) / 2, w = x1 - x0;
    b.box(o(m, { solid: true }), w, h, d, cx, 0, -d / 2); b.box(o('r_roofN', S), w - 0.3, 0.07, d - 0.3, cx, h, -d / 2);   // 2 cm proud of the coping (r9: they were level and fought)
    b.box(o('r_cast', S), w + 0.1, 0.3, d + 0.1, cx, h - 0.25, -d / 2);
    b.box(o('r_glass'), w - 2, 2.6, 0.06, cx, 0.4, 0.02); b.box(o('r_black', S), w, 0.5, 0.2, cx, 3.1, 0.08);
    foot(b, p, x0, 0, x1, 0, 0, 1, 1.2);
  }
  // Blocks between the cross streets; three streets run east-west behind the avenue and two beyond it, a row of lots along each side of every one.
  const BLK = [[-176, -137.5], [-126.5, -47.5], [-36.5, 42.5], [53.5, 132.5], [143.5, 180]];
  yield* townG(b, p, r, { sides: ['r_sideA', 'r_sideB', 'r_sideC', 'r_bb'], doors: [o('r_timber'), o('r_black', S), o('r_steel', S), o('r_conc', S)],
    cross: [-132, -42, 48, 138], blocks: BLK, streets: [[-144.5, 8], [-93.5, 8], [-42.5, 8], [58.4, 8], [109.4, 8]], eye: [-1.5, -5],
    roofs: ['r_shingle', 'r_asphL', 'r_roofN'] });   // RE-M3: three roof tones from keys F draws anyway (a dark window reveal quad was tried: 5 cm shimmered, blink +10 %)
  b.box(o('r_asphL', S), 79, 0.04, 3.6, 3, 0, -20.4);                                      // the service alley behind the avenue's shops
  // the avenue's other shops: across the street, and both sides of it in the next blocks (flat-roofed, two storeys at most, no signs)
  const shop = (x, w, zc, d, front, tall) => {
    const m = r() < 0.5 ? 'r_facB' : 'r_facD', h = tall ? 7.3 : 4.1;   // the two facade tones already drawn across the street (no new draw groups)
    b.box(o(m, S), w, h, d, x, 0, zc); b.box(o('r_cast', S), w + 0.1, 0.3, d + 0.1, x, h - 0.25, zc); b.box(o('r_roofN', S), w - 0.4, 0.06, d - 0.4, x, h, zc);
    b.box(o('r_glass', S), w - 2, 2.5, 0.06, x, 0.4, zc + front * (d / 2 + 0.02)); b.box(o('r_black', S), w, 0.45, 0.16, x, 3.0, zc + front * (d / 2 + 0.05));
  };
  const ZF = RZ + RW / 2 + ZK;   // the far walk's back edge
  for (const [x, w] of [[-8, 16], [10, 14], [28, 16]]) shop(x, w, ZF + 5, 10, -1, r() < 0.5);   // left of x -16 kept open: the orbit camera stands there
  for (const [x0, x1] of [BLK[1], BLK[3]]) for (const [zc, d, front] of [[-7.5, 15, 1], [ZF + 5.5, 11, -1]]) {
    for (let x = x0 + 1; x < x1 - 9;) { const w = Math.min(x1 - 1 - x, 12 + r() * 9); shop(x + w / 2, w, zc, d, front, r() < 0.55); x += w + (r() < 0.25 ? 3.5 : 0); }
  }

  // ===== cars, people =====
  const paints = ['rWhite', 'rSilver', 'rBlack', 'rSlate', 'rRed', 'rWhite', 'rGrey', 'rNavy'];
  let ci = 0;
  for (const x of [-13, -6.8, 5.5, 12]) b.carReal({ p }, x, ZK + 1.2, Math.PI / 2, paints[ci++], undefined, 3);      // street parking
  for (const x of [-20, 16]) b.carReal({ p }, x, RZ + RW / 2 - 1.2, -Math.PI / 2, paints[ci++], undefined, 1);
  [[-1.8, 1.4, 0.4], [-9.5, 2.6, 1.2], [7.5, 2.2, -1.4], [2.5, 1.0, -2.6], [-0.6, -3.3, 2.9]]
    .forEach(([x, z, ry], i) => person(b, p, x, z, ry, (i * 0.41 + 0.07) % 1, 1, z < 0 ? 0.3 : 0.15));
}
