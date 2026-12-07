// Procedural geometry kit. Every piece is tagged with the phases it is visible in, a palette material and an
// entry animation; pieces sharing those tags are merged into one mesh so a whole building stays ~50 draw calls.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { boxUV } from './real.js';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _d = new THREE.Vector3();
const FLAT = new Set(['ground', 'earth', 'asphalt', 'concrete', 'floor']);
// car paints (sRGB) as multipliers on the scheme's wall colour, carried as vertex colours: every car body is one mesh, and
// the paints follow the light, dark and colour schemes (US shares: white, grey and silver, black, blue, red)
const PAINT = { wall: '#ffffff', carSilver: '#c3c7cc', carDark: '#5e646c', carBlue: '#6f87a7', carRed: '#ad6259', tail: '#c23a30',
  // realistic mix (US lot, owner photo 100711): used by buildings that set b.remap
  rBlack: '#1a1b1e', rGrey: '#6b6f74', rWhite: '#d9dadb', rSilver: '#a9adb2', rRed: '#8e1f1f', rNavy: '#1f2d4a', rSlate: '#4a5a6e', rTail: '#7a1212' };
const LEGACY = { steel: 'carDark', concrete: 'carSilver' };   // old car bodies -> car paints
const SNOWY = ['snow', 'christmas'];


// Unit prototypes, cloned and scaled per piece: building each BoxGeometry / CylinderGeometry from scratch made the detailed
// store's build ten times slower (151 ms vs 15 at 4x CPU throttle)
const PROTO = new Map();
function proto(key, make) {
  let g = PROTO.get(key);
  if (!g) { g = new THREE.BufferGeometry().copy(make()); g.deleteAttribute('uv'); PROTO.set(key, g); }   // plain: cloning a BoxGeometry rebuilds a box first
  return g.clone();
}
const unitBox = () => proto('box', () => new THREE.BoxGeometry(1, 1, 1));
const unitCyl = (r, seg, rTop) => proto(`cyl|${seg}|${rTop / r}`, () => new THREE.CylinderGeometry(rTop / r, 1, 1, seg));
const _v = new THREE.Vector3();

function place(geo, x, y, z, ry = 0, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  geo.deleteAttribute('uv');
  _e.set(rx, ry, rz);
  _q.setFromEuler(_e);
  _p.set(x, y, z);
  geo.applyMatrix4(_m.compose(_p, _q, _v.set(sx, sy, sz)));   // one transform: scale, turn, move
  return geo;
}

// ---------- realistic cars: one lofted skin per car ----------
// Body, cabin and roof are a single surface lofted along the car through about 50 cross-sections (x from the front). A section is
// 22 points: flat underbody, a rounded lower corner, rocker cladding, the widest point, the beltline, glass sides with about 11 deg
// of tumblehome up to the roof edge, then an arched roof. The side profile is three keyframe curves (roof height, beltline,
// width taper); wheel arches cut the underside. Faces are sorted into paint, glass, cladding, dark underbody and lamps by section
// and ring segment, so the greenhouse is real glass in a painted frame (A, B and C pillars) and the roof arches front to back.
const SUV = {
  L: 4.95, W: 1.98, sill: 0.3, wr: 0.375, ax: [1.0, 3.95], trim: 0.2,
  top: [[0, 0.66], [0.07, 0.8], [0.22, 0.97], [0.55, 1.07], [1.25, 1.13], [1.9, 1.17], [2.3, 1.31], [2.65, 1.56], [2.95, 1.7], [3.4, 1.755], [4.0, 1.745], [4.3, 1.72], [4.5, 1.67], [4.65, 1.56], [4.78, 1.38], [4.88, 1.24], [4.95, 1.14]],
  belt: [[0, 1.17], [1.9, 1.17], [3.0, 1.2], [4.3, 1.22], [4.95, 1.2]],
};
const SEDAN = {
  L: 4.95, W: 1.9, sill: 0.25, wr: 0.35, ax: [1.0, 3.92], trim: 0.1,
  top: [[0, 0.6], [0.07, 0.73], [0.22, 0.84], [0.55, 0.92], [1.2, 0.99], [1.8, 1.03], [2.15, 1.16], [2.5, 1.34], [2.85, 1.45], [3.3, 1.485], [3.75, 1.46], [4.1, 1.37], [4.4, 1.2], [4.6, 1.09], [4.78, 1.05], [4.9, 1.0], [4.95, 0.95]],
  belt: [[0, 0.98], [1.8, 0.98], [3.2, 1.0], [4.5, 1.03], [4.95, 1.0]],
};
const scaleSpec = (s, kx, ky, kw) => ({ ...s, L: s.L * kx, W: s.W * kw, sill: s.sill * ky, wr: s.wr * (kx + ky) / 2, trim: s.trim * ky, ax: s.ax.map((a) => a * kx),
  top: s.top.map(([a, b]) => [a * kx, b * ky]), belt: s.belt.map(([a, b]) => [a * kx, b * ky]) });
// retail lots: a notchback sedan (windscreen, roof, short rear window, flat trunk deck), not the HQ's hatch-like profile
const SEDAN3 = {
  L: 4.85, W: 1.86, sill: 0.25, wr: 0.34, ax: [1.0, 3.85], trim: 0.1,
  // round 4: measured nose. Bumper face vertical to a 0.74 m leading edge, hood 0.78 to 0.94 m over 1.5 m, cowl at 1.5 m, windscreen raked about 26 deg to the roof at 2.75 m
  top: [[0, 0.74], [0.05, 0.78], [0.2, 0.82], [0.6, 0.87], [1.0, 0.9], [1.5, 0.94], [1.8, 1.07], [2.1, 1.2], [2.4, 1.34], [2.75, 1.43], [3.1, 1.47], [3.4, 1.45], [3.65, 1.32], [3.85, 1.14], [4.02, 1.07], [4.4, 1.05], [4.7, 1.04], [4.85, 0.99]],
  belt: [[0, 0.96], [1.8, 0.96], [3.2, 0.99], [4.3, 1.02], [4.85, 1.0]],
};
// retail lots only (the HQ keeps the specs above): a blunt nose (hood leading edge 0.74 m on a near-vertical bumper face, not a low point), a
// raked rear window on the crossovers, and a rear face that is not one flat panel (dark lower bumper band, see carParts)
const SUVR = { ...SUV };
SUVR.top = [[0, 0.8], [0.05, 0.84], [0.22, 0.98], [0.55, 1.07], [1.25, 1.13], [1.9, 1.17], [2.3, 1.31], [2.65, 1.56], [2.95, 1.7], [3.4, 1.755], [4.0, 1.74], [4.25, 1.69], [4.45, 1.55], [4.62, 1.38], [4.78, 1.24], [4.88, 1.17], [4.95, 1.12]];
const nose = (s) => ({ ...s, nw: 0.93, nl: 0.06 });
const SEDAN3R = nose(SEDAN3);
const RETAIL = { sedan3: SEDAN3R, sedan3b: scaleSpec(SEDAN3R, 1.03, 1.04, 1.02), suv: { ...SUVR, nw: 0.93, nl: 0.1 }, csuv: scaleSpec({ ...SUVR, nw: 0.93, nl: 0.1 }, 4.4 / 4.95, 0.93, 1.82 / 1.98), xsuv: scaleSpec({ ...SUVR, nw: 0.93, nl: 0.1 }, 0.95, 0.96, 0.96) };
const CARSPEC = { sedan3: SEDAN3, sedan3b: scaleSpec(SEDAN3, 1.03, 1.04, 1.02), sedan: SEDAN, sedan2: scaleSpec(SEDAN, 0.96, 1.05, 0.97), suv: SUV, csuv: scaleSpec(SUV, 4.4 / 4.95, 0.93, 1.82 / 1.98), xsuv: scaleSpec(SUV, 0.95, 0.96, 0.96) };
const CARPARTS = new Map();
/** Monotone cubic through keyframes [[x, y], ...]: no overshoot between keys. */
function pchip(k) {
  const n = k.length, h = [], d = [], m = [];
  for (let i = 0; i < n - 1; i++) { h[i] = k[i + 1][0] - k[i][0]; d[i] = (k[i + 1][1] - k[i][1]) / h[i]; }
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
  return (x) => {
    x = Math.min(k[n - 1][0], Math.max(k[0][0], x));
    let i = 0; while (i < n - 2 && x > k[i + 1][0]) i++;
    const t = (x - k[i][0]) / h[i], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * k[i][1] + (t3 - 2 * t2 + t) * h[i] * m[i] + (-2 * t3 + 3 * t2) * k[i + 1][1] + (t3 - t2) * h[i] * m[i + 1];
  };
}
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const smin = (a, b) => (a + b - Math.sqrt((a - b) * (a - b) + 0.003)) / 2;
const KT = 0.19;   // glass tumblehome: 0.19 m in per m up, about 11 deg
/** The 12 half-section points [u, y] (u across from the centreline) at distance x from the front. */
function halfSection(S, top, belt0, x) {
  const { L, W, sill, wr, ax, trim } = S, t = top(x), ar = wr + 0.04;
  const nw = S.nw || 0.82, hw = (W / 2) * Math.min(nw + (1 - nw) * sstep(0, 0.5, x), 0.86 + 0.14 * sstep(0, 0.45, L - x));
  let yb = sill + (S.nl ?? 0.16) * Math.pow(Math.max(0, 1 - x / 0.5), 2) + 0.2 * Math.pow(Math.max(0, 1 - (L - x) / 0.5), 2);
  for (const a of ax) { const d = Math.abs(x - a); if (d < ar) yb = Math.max(yb, wr + Math.sqrt(ar * ar - d * d)); }   // wheel arch
  const belt = Math.min(Math.max(smin(belt0(x), t - 0.1), yb + 0.5 * (t - yb)), t - 0.03);
  const tr = Math.max(0.05, Math.min(trim, 0.4 * (belt - yb))), h = Math.max(t - belt, 0.002);
  const u6 = hw * 0.965, rnd = 0.12 * Math.max(0, 1 - h / 0.35), uy = (y, f) => u6 - KT * (y - belt) - rnd * f;
  const y6 = belt + Math.min(0.035, 0.1 * h), y7 = belt + 0.5 * h, y8 = belt + 0.8 * h, y9 = t - Math.min(0.05, 0.08 * h), y10 = t - Math.min(0.012, 0.02 * h);
  const u9 = uy(y9, 1) - 0.04 * Math.min(1, h / 0.3);
  return { t, belt, h, hw, yb, u9, p: [[0, yb], [0.86 * hw, yb], [0.975 * hw, yb + 0.035], [0.995 * hw, yb + tr], [hw, yb + tr + 0.55 * (belt - yb - tr)], [u6, belt],
    [uy(y6, 0.1), y6], [uy(y7, 0.4), y7], [uy(y8, 0.7), y8], [u9, y9], [0.55 * u9, y10], [0, t]] };
}
/** The lofted skin as { paint, glass, trim, under, lamp } geometries, plus the roof's size for the snow cap. */
function carLoft(S, lo = false, photo = false) {
  if (lo === 2 && photo) S = { ...S, ax: [] };   // aerial-only retail cars: ten stations cannot cut a wheel arch (it came out as a dark triangle), so none
  const { L } = S, top = pchip(S.top), belt0 = pchip(S.belt), R = 22;
  // lo (far cars, about 40 % of the triangles): stations every 0.8 m, 45 deg round the arches, three at each end
  // lo 2 (cars only seen from the aerial, about 450 triangles): ten stations, no arch cut, wheels as 6-sided stubs
  // lo 3 (retail lots, cars 12 to 25 m from a hero camera, about 1.5k): stations every 0.5 m, 30 deg round the arches, full blunt ends
  const far = lo === 1 || lo === 2, near = lo === 3, step = far ? (photo ? 1.0 : 0.8) : near ? 0.5 : 0.3, arc = far ? 4 : near ? 6 : 8;
  const xs = lo === 2 ? (photo ? [0, 0.15, 0.9, 1.5, 2.4, 3.3, 3.95, 4.4, L - 0.15, L] : [0, 0.18, 1.0, 2.1, 3.3, 4.3, L - 0.15, L]) : far ? (photo ? [0, 0.2] : [0, 0.12, 0.35]) : near ? [0, 0.06, 0.25] : [0, 0.015, 0.05, 0.1, 0.18, 0.3], n = Math.round((L - 1.2) / step), ar = S.wr + 0.04;
  if (lo !== 2) {
    for (let i = 0; i <= n; i++) xs.push(0.6 + (i * (L - 1.2)) / n);
    for (const a of S.ax) for (let k = 0; k <= arc; k++) xs.push(a - ar * Math.cos((k * Math.PI) / arc));   // a station every 22.5 deg (30 near, 45 far) round each wheel arch
    for (const e of (far ? (photo ? [0.2, 0] : [0.35, 0.12, 0]) : near ? [0.25, 0.06, 0] : [0.3, 0.18, 0.1, 0.05, 0.015, 0])) xs.push(L - e);
  }
  xs.sort((u, v) => u - v);
  for (let i = xs.length - 1; i > 0; i--) if (xs[i] - xs[i - 1] < (far ? 0.06 : near ? 0.025 : 0.012)) xs.splice(i, 1);
  const N = xs.length, sec = xs.map((x) => halfSection(S, top, belt0, x)), P = new Float32Array((N * R + 2) * 3);
  sec.forEach((s, i) => {
    for (let j = 0; j < R; j++) {
      const q = j <= 11 ? s.p[j] : [-s.p[22 - j][0], s.p[22 - j][1]], o = (i * R + j) * 3;
      P[o] = q[0]; P[o + 1] = q[1]; P[o + 2] = L / 2 - xs[i];
    }
  });
  const hmax = Math.max(...sec.map((s) => s.h)), tmax = Math.max(...sec.map((s) => s.t)), xpk = xs[sec.findIndex((s) => s.t === tmax)];
  const side = xs.map((_, i) => sec[i].h >= 0.5 * hmax), xf = xs[side.indexOf(true)], xr = xs[side.lastIndexOf(true)], xB = xf + 0.46 * (xr - xf);
  const kinds = { paint: [], glass: [], trim: [], under: [], lamp: [] }, all = [];
  const segI = (j) => (j <= 10 ? j : j === 11 ? 10 : 21 - j);
  for (let s = 0; s < N - 1; s++) {
    const xm = (xs[s] + xs[s + 1]) / 2, hm = (sec[s].h + sec[s + 1].h) / 2, sl = (sec[s + 1].t - sec[s].t) / (xs[s + 1] - xs[s]);
    for (let j = 0; j < R; j++) {
      const a = s * R + j, b = s * R + ((j + 1) % R), c = (s + 1) * R + ((j + 1) % R), d = (s + 1) * R + j, i = segI(j);
      let k = 'paint';
      if (i === 0 && (far || near || photo)) continue;   // the flat underbody is never seen (retail: on any model)
      if (i <= 1) k = 'under';
      else if (i === 2) k = 'trim';
      else if ((i === 6 || i === 7) && hm >= 0.5 * hmax && xm >= xf && xm <= xr && Math.abs(xm - xB) > 0.04) k = 'glass';
      else if ((i === 9 || i === 10) && hm > 0.12 && xm > L * 0.25 && ((sl > 0.22 && xm < xpk) || (sl < -0.22 && xm > xpk))) k = 'glass';
      else if (i === 9 && xm < 0.2) k = 'lamp';
      else if (i === 10 && xm > 0.02 && xm < 0.1) k = 'trim';
      kinds[k].push(a, d, c, a, c, b); all.push(a, d, c, a, c, b);
    }
  }
  const c0 = N * R * 3, c1 = c0 + 3, ring = (s) => { let y = 0; for (let j = 0; j < R; j++) y += P[(s * R + j) * 3 + 1]; return y / R; };
  P.set([0, ring(0), L / 2], c0); P.set([0, ring(N - 1), -L / 2], c1);
  for (let j = 0; j < R; j++) {   // end caps: fans to a centre point
    const q = (j + 1) % R;
    kinds.paint.push(N * R, j, q, N * R + 1, (N - 1) * R + q, (N - 1) * R + j); all.push(N * R, j, q, N * R + 1, (N - 1) * R + q, (N - 1) * R + j);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(all); g.computeVertexNormals();
  const NR = g.attributes.normal.array, sub = (idx) => {
    const map = new Map(), pos = [], nor = [], ix = [];
    for (const v of idx) {
      let k = map.get(v);
      if (k === undefined) { k = pos.length / 3; map.set(v, k); pos.push(P[v * 3], P[v * 3 + 1], P[v * 3 + 2]); nor.push(NR[v * 3], NR[v * 3 + 1], NR[v * 3 + 2]); }
      ix.push(k);
    }
    const o = new THREE.BufferGeometry();
    o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); o.setIndex(ix);
    return o;
  };
  const mid = sec[xs.findIndex((x) => x >= xpk)], roofX = xs.filter((x, i) => sec[i].t >= tmax - 0.05);
  return { geo: Object.fromEntries(Object.entries(kinds).map(([k, v]) => [k, sub(v)])), sec, xs, xf, tmax, roof: { x0: roofX[0], x1: roofX[roofX.length - 1], y: tmax, hw: mid.u9 }, top };
}
const bx = (w, h, d, px, py, pz) => new THREE.BoxGeometry(w, h, d).deleteAttribute('uv').translate(px, py, pz);
function carParts(kind, rails, lo = false, photo = false) {
  const key = kind + (rails ? 'r' : '') + (lo ? 'L' + lo : '') + (photo ? 'p' : '');
  if (CARPARTS.has(key)) return CARPARTS.get(key);
  const S = (photo && RETAIL[kind]) || CARSPEC[kind], { L, W, wr, ax } = S, loft = carLoft(S, lo, photo), parts = [];
  CARPARTS.set(key, parts);
  const Z = (xf) => L / 2 - xf, hw = W / 2, ar = wr + 0.04, suv = !kind.startsWith('sedan'), far = lo === 1 || lo === 2;
  for (const [role, g] of Object.entries(loft.geo)) parts.push([role === 'lamp' ? 'glass' : role, g]);
  // dark body between the wheels, so the arches do not show through the car
  const x0 = ax[0] - ar - 0.02, x1 = ax[1] + ar + 0.02, uh = wr + ar - 0.04;
  parts.push(['under', bx(W - 0.58, uh - 0.16, x1 - x0, 0, (uh + 0.16) / 2, Z((x0 + x1) / 2))]);
  const cyl = (r, h, px, py, pz) => new THREE.CylinderGeometry(r, r, h, lo === 2 ? 6 : far ? (photo ? 8 : 12) : lo === 3 ? 12 : 16).deleteAttribute('uv').rotateZ(Math.PI / 2).translate(px, py, pz);
  for (const sx of [-1, 1]) for (const a of ax) {   // tyre, then a five-spoke rim inset 4 cm behind the body face (far cars: tyre and a flat rim disc)
    const wx = sx * (hw - (lo === 2 && photo ? 0.04 : 0.16)), fx = sx * (hw - 0.045), wz = Z(a);
    parts.push(['tyre', cyl(wr, 0.24, wx, wr, wz)]);
    if (lo !== 2) parts.push(['rim', cyl(wr * 0.74, 0.02, fx, wr, wz)]);
    if (far) continue;
    if (lo === 3) continue;   // near cars: a rim disc, no hub or spokes
    parts.push(['under', cyl(wr * 0.6, 0.022, fx + sx * 0.004, wr, wz)]);
    for (let k = 0; k < 5; k++) {
      const an = (k * 2 * Math.PI) / 5 + 0.3, sp = new THREE.BoxGeometry(0.014, wr * 0.6, 0.04).deleteAttribute('uv').translate(0, wr * 0.3, 0).rotateX(an);
      parts.push(['rim', sp.translate(fx + sx * 0.012, wr, wz)]);
    }
  }
  const sf = loft.sec[1], zl = loft.sec.at(-1);
  parts.push(['trim', bx(2 * sf.hw * 0.78, 0.09, 0.03, 0, sf.yb + 0.09, Z(0) + 0.006)]);   // lower intake in the bumper
  for (const sx of [-1, 1]) {
    const m = loft.sec[loft.xs.findIndex((x) => x >= loft.xf - 0.15)];
    if (!far) parts.push(['paint', bx(0.16, 0.1, 0.12, sx * (hw + 0.05), m.belt + 0.06, Z(loft.xf - 0.15))]);   // mirrors at the A-pillar base
    const ty = zl.t - (suv ? 0.34 : 0.2);
    parts.push(['tail', suv ? bx(0.1, 0.36, 0.04, sx * (zl.hw - 0.12), ty - 0.1, -L / 2 - 0.004) : bx(0.34, 0.1, 0.04, sx * (zl.hw * 0.72), ty, -L / 2 - 0.004)]);
    if (rails) parts.push(['rail', bx(0.045, 0.05, loft.roof.x1 - loft.roof.x0 - 0.3, sx * (loft.roof.hw - 0.02), loft.tmax + 0.015, Z((loft.roof.x0 + loft.roof.x1) / 2))]);
  }
  if (photo && lo !== 2) {   // retail lots: dark lower bumper band (0.15 m), plate and a rear lamp bar, so the back is not one white face (hero and far cars)
    parts.push(['under', bx(2 * zl.hw * 0.9, 0.15, 0.03, 0, zl.yb + 0.09, -L / 2 - 0.008)]);
    if (!far) parts.push(['trim', bx(2 * zl.hw * 0.86, 0.04, 0.03, 0, zl.yb + 0.2, -L / 2 - 0.01)]);
    if (!far) parts.push(['under', bx(0.5, 0.12, 0.03, 0, zl.yb + 0.36, -L / 2 - 0.012)]);
  }
  parts.roof = { zc: Z((loft.roof.x0 + loft.roof.x1) / 2), len: loft.roof.x1 - loft.roof.x0, hw: loft.roof.hw, y: loft.tmax };
  return parts;
}

/** Phase range: 0 = existing context (always shown, never highlighted); n = from phase n on; [a,b] = a..b. */
export function range(p) {
  if (Array.isArray(p)) return p;
  if (p === 0) return [0, 7];
  return [p, 7];
}

export class Builder {
  constructor() {
    this.groups = new Map();
    this.colliders = [];
    this.anchors = {};
    this.pads = [];   // baked contact-shadow footprints (drawn into one texture by the stage)
    this.paint = new Map();   // lot markings per phase range: drawn into one mipmapped texture by the stage
    this.fine = true;         // false on small screens: pieces tagged o.fine (sub-pixel there, they only shimmered) are left out
    this.paths = {};          // phase 7 care visit: { van: [[x,z],...], man: [[x,z],...] } (the stage moves the 'move' groups)
    this.photo = false;       // the stage sets it when this build is the realistic one (module materials, extra detail)
    this.remap = null;        // { paletteKey: 'r_key' }: a realistic building maps the kit's palette keys (cars, trees, poles) to its own materials
    this.keepUV = new Set();  // r_ materials that bring their own UVs (alpha cards)
    this.uvSwap = new Set();  // r_ materials whose flat faces get (z, x) UVs (roof ribs running across the ridge)
    this.cams = [];           // [[x, y, z], ...] real tour cameras (orbit, walk, shot cams): near() also measures the 3D distance to these, at 0.4 of the radius (a low camera sees every car in a short reach; a fixed hero point stands for a wide view)
    this.hero = [];           // [[x, z], ...] ground points under the hero cameras (retail builds): cars within 24 m get the near model (15 m: full), crowns within 20 m denser cards
  }

  /** True when (x, z) is within r metres of a hero camera point (retail builds). */
  near(x, z, r) { return this.hero.some(([hx, hz]) => Math.hypot(x - hx, z - hz) < r) || this.cams.some(([cx, cy, cz]) => Math.hypot(x - cx, 0.8 - cy, z - cz) < r * 0.4); }

  /** A retail building (A, B, C photo build): its remap carries the leaf-card crown; the HQ shares b.photo and b.remap, but not this. */
  get retail() { return !!(this.remap && this.remap.leafc); }

  push(o, geo) {
    if (o.fine && !this.fine) return;
    if (this.remap && this.remap[o.m]) o = { ...o, m: this.remap[o.m] };
    const [a, b] = range(o.p);
    const anim = o.a || 'grow';
    const k = `${a}|${b}|${o.m}|${anim}|${o.v || ''}|${o.e === false ? 0 : 1}|${o.s === false ? 0 : 1}|${o.move || ''}|${o.season || ''}|${o.tint || o.vcol ? 't' : ''}`;
    if (o.tint) {   // per-piece colour multiplier (vertex colours)
      const c = new THREE.Color(o.tint), n = geo.attributes.position.count, col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    }
    let g = this.groups.get(k);
    if (!g) {
      g = { from: a, to: b, mat: o.m, anim, view: o.v || null, e1: o.e !== false, edges: o.e !== false && !o.m.startsWith('r_'), shadow: o.s !== false, move: o.move || null, seasons: o.season || null, vc: !!(o.tint || o.vcol), geos: [] };
      this.groups.set(k, g);
    }
    g.geos.push(geo);
  }

  /** Axis-aligned-ish box sitting on y (its base). ry in radians (rz, rx tilt it about its centre). o.solid registers a walk collider. */
  box(o, w, h, d, x, y, z, ry = 0, rz = 0, rx = 0) {
    if (o.m === 'stripe') return this.mark(o, w, d, x, z, ry);
    this.push(o, place(unitBox(), x, y + h / 2, z, ry, rx, rz, w, h, d));
    if (o.solid) {
      const quarter = Math.abs(Math.round(ry / (Math.PI / 2))) % 2 === 1;
      const hw = (quarter ? d : w) / 2, hd = (quarter ? w : d) / 2;
      const [a, b] = range(o.p);
      this.colliders.push({ x0: x - hw, x1: x + hw, z0: z - hd, z1: z + hd, from: a, to: b, v: o.v || null });
    }
    return this;
  }

  /** Cylinder. axis 'y': (x,y,z) is the base centre; 'x' / 'z': (x,y,z) is the centre. */
  cyl(o, r, len, x, y, z, axis = 'y', seg = 10, rTop = r) {
    const g = unitCyl(r, seg, rTop);
    if (axis === 'y') place(g, x, y + len / 2, z, 0, 0, 0, r, len, r);
    else if (axis === 'x') place(g, x, y, z, 0, 0, Math.PI / 2, r, len, r);
    else place(g, x, y, z, 0, Math.PI / 2, 0, r, len, r);
    this.push(o, g);
    return this;
  }

  /** Bar of section w x d from point a to point b ([x,y,z]): braces, truss webs, booms, branches. */
  strut(o, a, b, w, d = w) {
    _d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const g = unitBox(), len = _d.length();
    _q.setFromUnitVectors(_up, _d.normalize());
    _p.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    this.push(o, g.applyMatrix4(_m.compose(_p, _q, _v.set(w, len, d))));
    return this;
  }

  /** Round pipe of radius r from a to b. */
  pipe(o, a, b, r, seg = 6) {
    _d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const g = unitCyl(r, seg, r), len = _d.length();
    _q.setFromUnitVectors(_up, _d.normalize());
    _p.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    this.push(o, g.applyMatrix4(_m.compose(_p, _q, _v.set(r, len, r))));
    return this;
  }

  /** Tapered box on y: base wb x db, top wt x dt, height h; dz shifts the top along z (a raked windshield). */
  frustum(o, wb, db, wt, dt, h, x, y, z, ry = 0, dz = 0) {
    const g = proto(`fr|${wb}|${db}|${wt}|${dt}|${h}|${dz}`, () => {
      const f = new THREE.BoxGeometry(1, h, 1), pos = f.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const top = pos.getY(i) > 0;
        pos.setXYZ(i, pos.getX(i) * (top ? wt : wb), pos.getY(i), pos.getZ(i) * (top ? dt : db) + (top ? dz : 0));
      }
      f.computeVertexNormals();
      return f;
    });
    this.push(o, place(g, x, y + h / 2, z, ry));
    return this;
  }

  /** Thin wall between two points on the floor (axis-aligned runs). */
  wall(o, x0, z0, x1, z1, h, t = 0.25, y = 0) {
    const dx = x1 - x0, dz = z1 - z0;
    if (Math.abs(dx) >= Math.abs(dz)) this.box(o, Math.abs(dx) + t, h, t, (x0 + x1) / 2, y, z0);
    else this.box(o, t, h, Math.abs(dz) + t, x0, y, (z0 + z1) / 2);
    return this;
  }

  /** Metal-stud partition: track top and bottom, studs at ~0.6 m centres, optional door gaps [[from,to],...]. */
  studs(o, x0, z0, x1, z1, h, gaps = []) {
    const alongX = Math.abs(x1 - x0) >= Math.abs(z1 - z0);
    const len = alongX ? x1 - x0 : z1 - z0;
    const n = Math.max(1, Math.round(Math.abs(len) / 0.6));
    const inGap = (t) => gaps.some(([g0, g1]) => t > Math.min(g0, g1) - 0.05 && t < Math.max(g0, g1) + 0.05);
    const o2 = { ...o, e: false };
    for (let i = 0; i <= n; i++) {
      const t = (alongX ? x0 : z0) + (len * i) / n;
      if (inGap(t)) continue;
      if (alongX) this.box(o2, 0.06, h, 0.1, t, 0, z0);
      else this.box(o2, 0.1, h, 0.06, x0, 0, t);
    }
    this.wall(o2, x0, z0, x1, z1, 0.06, 0.12, h - 0.06);
    // bottom track broken at gaps
    const pts = [alongX ? x0 : z0, ...gaps.flat(), alongX ? x1 : z1].sort((a, b) => a - b);
    for (let i = 0; i < pts.length; i += 2) {
      const a = pts[i], b = pts[i + 1];
      if (b - a < 0.05) continue;
      if (alongX) this.wall(o2, a, z0, b, z0, 0.06, 0.12);
      else this.wall(o2, x0, a, x0, b, 0.06, 0.12);
    }
    return this;
  }

  /** Painted marking w x d centred on (x,z). Paint lives in a filtered texture, not as geometry: 12 cm lines thinner than
   *  a pixel shimmered as the camera moved. */
  mark(o, w, d, x, z, ry = 0) {
    const [a, b] = range(o.p);
    const k = `${a}|${b}|${o.v || ''}`;
    if (!this.paint.has(k)) this.paint.set(k, { from: a, to: b, view: o.v || null, rects: [] });
    this.paint.get(k).rects.push({ x, z, w, d, ry });
    return this;
  }

  /** Contact-shadow footprint w x d centred on (x,z), shown in phase range p; blur in metres. */
  contact(p, x, z, w, d, ry = 0, blur = 2.2) {
    const [a, b] = range(p);
    this.pads.push({ x, z, w, d, ry, blur, from: a, to: b });
    return this;
  }

  /** Parked car facing ry (local +z = nose): a sedan, SUV or pickup (picked from its position unless kind is given), with a
   *  tinted greenhouse under a painted roof, wheels, lamps, grille and mirrors. body: a paint in PAINT (carSilver, carDark,
   *  carBlue, carRed, or wall for white); the old steel / concrete bodies map to dark and silver. No edge lines (dozens of small
   *  outlined boxes shimmered in motion). In snow the roof and hood carry a snow cap. */
  car(o, x, z, ry = 0, body = 'wall', kind, lo = false) {
    if (this.remap) return this.carReal(o, x, z, ry, body, kind, lo);
    const c = Math.cos(ry), s = Math.sin(ry);
    const P = (lx, lz) => [x + c * lx + s * lz, z - s * lx + c * lz];
    const paint = { ...o, m: 'car', e: false, tint: PAINT[LEGACY[body] || body] || PAINT.wall };
    const glass = { ...o, m: 'tint', e: false }, dark = { ...o, m: 'steel', e: false, s: false };   // tyres, liner: mid grey (black shimmered)
    const lamp = glass, tail = { ...paint, tint: PAINT.tail };
    const snow = { ...o, m: 'snow', e: false, s: false, season: SNOWY };
    const h = (Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1;
    kind = kind || (Math.abs(h) < 0.3 ? 'sedan' : Math.abs(h) < 0.8 ? 'suv' : 'pickup');
    // [length, width, body bottom, body top, wheel r, greenhouse: base len, top len, height, z offset, rake]
    const K = { sedan: [4.7, 1.82, 0.3, 0.9, 0.33, 2.7, 1.5, 0.5, -0.2, -0.12], suv: [4.7, 1.9, 0.38, 1.08, 0.37, 3.1, 2.5, 0.6, -0.25, -0.05],
      pickup: [5.4, 2.0, 0.45, 1.15, 0.4, 1.9, 1.45, 0.62, 0.55, -0.02] }[kind];
    const [L, W, yb, yt, wr, gb, gt, gh, gz, rake] = K;
    this.contact(o.p, x, z, 2.1, 4.6, ry, 0.7);
    let [px, pz] = P(0, 0);
    this.box(paint, W, yt - yb, L, px, yb, pz, ry);                                     // body
    for (const a of [L / 2 - wr - 0.55, -L / 2 + wr + 0.6]) {   // one cylinder per axle: the wheels show below the body sides
      const [ax, az] = P(-W / 2 + 0.02, a), [bx, bz] = P(W / 2 - 0.02, a);
      this.pipe(dark, [ax, wr, az], [bx, wr, bz], wr, 8);
    }
    [px, pz] = P(0, gz);
    this.frustum(glass, W - 0.1, gb, W - 0.4, gt, gh, px, yt, pz, ry, rake);            // greenhouse
    this.box(paint, W - 0.36, 0.07, gt + 0.06, ...[P(0, gz + rake)].flatMap(([u, v]) => [u, yt + gh - 0.03, v]), ry);   // roof
    this.box(snow, W - 0.42, 0.06, gt - 0.05, ...[P(0, gz + rake)].flatMap(([u, v]) => [u, yt + gh + 0.04, v]), ry);
    for (const sx of [-1, 1]) {
      [px, pz] = P(sx * (W / 2 - 0.25), L / 2); this.box({ ...lamp, fine: true }, 0.34, 0.13, 0.06, px, yt - 0.22, pz, ry);    // headlamps
      [px, pz] = P(sx * (W / 2 - 0.2), -L / 2); this.box(tail, 0.3, 0.16, 0.06, px, yt - 0.24, pz, ry);    // tail lamps
      [px, pz] = P(sx * (W / 2 + 0.05), gz + gb / 2 - 0.15); this.box({ ...paint, fine: true }, 0.12, 0.1, 0.16, px, yt + 0.06, pz, ry);   // mirrors
      if (kind === 'suv') { [px, pz] = P(sx * (W / 2 - 0.3), gz + rake); this.box({ ...paint, fine: true }, 0.06, 0.05, gt - 0.2, px, yt + gh + 0.04, pz, ry); }   // roof rails
    }
    [px, pz] = P(0, L / 2); this.box({ ...glass, fine: true }, W - 0.9, 0.2, 0.06, px, yt - 0.3, pz, ry);   // grille
    [px, pz] = P(0, L / 2 - 0.02); this.box(paint, W + 0.04, 0.16, 0.1, px, yb + 0.02, pz, ry);   // body-colour bumpers
    [px, pz] = P(0, -L / 2 + 0.02); this.box(paint, W + 0.04, 0.16, 0.1, px, yb + 0.02, pz, ry);
    if (kind === 'pickup') {   // open bed behind the cab: side rails and tailgate (the bed floor is the body top)
      const b0 = gz - gb / 2 - 0.1, b1 = -L / 2 + 0.05, bl = b0 - b1;
      for (const sx of [-1, 1]) { [px, pz] = P(sx * (W / 2 - 0.04), (b0 + b1) / 2); this.box(paint, 0.08, 0.42, bl, px, yt, pz, ry); }
      [px, pz] = P(0, b1 + 0.04); this.box(paint, W, 0.42, 0.08, px, yt, pz, ry);
      [px, pz] = P(0, (b0 + b1) / 2); this.box({ ...dark, fine: true }, W - 0.2, 0.02, bl - 0.12, px, yt, pz, ry);   // bed liner
    } else {
      [px, pz] = P(0, L / 2 - 0.6); this.box(snow, W - 0.3, 0.05, 0.9, px, yt, pz, ry);   // snow on the hood
    }
    return this;
  }

  /** Realistic car (buildings that set b.remap). kind 'sedan' | 'sedan2' | 'suv' | 'csuv' (compact SUV) | 'xsuv', built once per kind
   *  as a lofted skin (see carLoft) and cloned per car: arched roof, glass in painted pillars, cladding, wheels in arches. About one
   *  crossover in six carries roof rails. Placement jitter (yaw, offset) comes from the caller. */
  carReal(o, x, z, ry, body, kind, lo = false) {
    if (lo && this.retail) { const d = this.near(x, z, 15) ? 0 : this.near(x, z, 24) ? 3 : lo; lo = d; }   // camera-relative LOD: cars in front of a hero shot get the full (12 m) or near (25 m) model
    const h = Math.abs((Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1), h2 = Math.abs((Math.sin(x * 7.13 + z * 3.31) * 1000) % 1);
    kind = kind || (h < 0.4 ? 'sedan' : h < 0.75 ? 'suv' : 'csuv');
    const tint = PAINT[LEGACY[body] || body] || PAINT.wall, parts = carParts(kind, h2 < 1 / 6 && !kind.startsWith('sedan') && (lo === 0 || lo === 3 || lo === false), lo, this.retail);
    const paint = { ...o, m: 'car', e: false, tint }, tail = { ...o, m: 'car', e: false, tint: PAINT.rTail };
    const M = {
      paint, tail, trim: { ...o, m: 'trim', e: false, s: false }, under: { ...o, m: 'line', e: false, s: false },
      glass: { ...o, m: 'tint', e: false }, lamp: { ...o, m: 'light', e: false, s: false }, tyre: { ...o, m: 'line', e: false, s: false },
      rim: { ...o, m: 'rim', e: false, s: false }, rail: { ...o, m: 'steel', e: false, s: false },
    };
    this.contact(o.p, x, z, 2.2, 5.0, ry, 0.7);
    if (!lo || lo === 3) this.contact(o.p, x, z, 1.8, 4.3, ry, 0.3);   // lo: 1 far, 2 aerial-only   // tighter, darker core under the body
    if (this.remap.blob) {   // a soft dark blob on the ground under the car (alpha map with its own UVs), the overcast-light contact shadow
      const c = Math.cos(ry), s = Math.sin(ry), zc = CARSPEC[kind].L * 0.02;
      this.push({ ...o, m: 'blob', e: false, s: false, a: 'fade' }, new THREE.PlaneGeometry(2.7, 5.9).rotateX(-Math.PI / 2).rotateY(ry).translate(x + s * zc, 0.06, z + c * zc));
    }
    for (const [role, geo] of parts) this.push(M[role], place(geo.clone(), x, 0, z, ry));
    const c = Math.cos(ry), s = Math.sin(ry), r = parts.roof;
    this.box({ ...o, m: 'snow', e: false, s: false, season: SNOWY }, 2 * r.hw - 0.2, 0.05, r.len - 0.1, x + s * r.zc, r.y + 0.005, z + c * r.zc, ry);   // snow on the roof
    return this;
  }

  /** Lot tree, size varied from its position. kind 'deciduous' (shade tree: trunk, scaffold branches, a crown of leaf
   *  clusters; bare branches in snow) or 'evergreen' (three tiers, snow-dusted in winter). h: nominal height. */
  tree(o, x, z, h = 6, kind = 'evergreen') {
    const r = Math.abs((Math.sin(x * 91.7 + z * 47.3) * 9631.7) % 1);
    h *= 0.82 + 0.36 * r;
    const bark = { ...o, m: 'bark', e: false };
    if (kind === 'evergreen') {
      this.cyl(bark, 0.16, h * 0.25, x, 0, z, 'y', 6, 0.1);
      for (let i = 0; i < 3; i++) {
        const w = h * (0.34 - i * 0.08), y = h * (0.16 + i * 0.22);
        this.cyl({ ...o, m: 'conifer', e: false }, w, h * (0.42 - i * 0.06), x, y, z, 'y', 8, 0);
      }
      return this;
    }
    const cards = !!(this.remap && this.remap.leafc), leaf = { ...o, m: cards ? 'leafc' : 'leaf', e: false, season: ['normal'], vcol: cards };
    const blob = (rad, bx, by, bz, detail) => {   // smooth-shaded cluster: flat facets shimmered as the camera moved
      const g = proto(`blob|${detail}`, () => {
        const i = new THREE.IcosahedronGeometry(1, detail);
        i.deleteAttribute('uv'); i.deleteAttribute('normal');
        const m = mergeVertices(i);
        m.computeVertexNormals();
        return m;
      });
      this.push(leaf, place(g, bx, by, bz, 0, 0, 0, rad, rad, rad));
    };
    const th = h * 0.3;
    this.cyl(bark, 0.17 * h / 6, th, x, 0, z, 'y', 6, 0.1 * h / 6);
    // scaffold branches from the crotch, each with a fork; their tips sit inside the crown's clusters
    const n = 4, t0 = r * Math.PI * 2;
    for (let i = 0; i < n; i++) {
      const a = t0 + (i * Math.PI * 2) / n, rr = h * (0.26 + 0.06 * ((i + r * 3) % 2));
      const mid = [x + Math.cos(a) * rr * 0.55, th + h * 0.2, z + Math.sin(a) * rr * 0.55];
      const tip = [x + Math.cos(a) * rr, th + h * 0.38, z + Math.sin(a) * rr];
      this.strut(bark, [x, th - 0.1, z], mid, 0.11 * h / 6);
      this.strut(bark, mid, tip, 0.07 * h / 6);
      this.strut({ ...bark, fine: true }, mid, [x + Math.cos(a + 0.6) * rr * 0.8, th + h * 0.45, z + Math.sin(a + 0.6) * rr * 0.8], 0.05 * h / 6);
      if (!cards) blob(h * 0.22, tip[0], tip[1] + h * 0.02, tip[2], 1);
    }
    if (cards) return this.leafCrown(leaf, x, th + h * 0.38, z, h * 0.4, h * 0.31, h, r);
    blob(h * 0.32, x, th + h * 0.36, z, 1);   // crown core
    blob(h * 0.2, x + Math.cos(t0) * h * 0.06, th + h * 0.5, z + Math.sin(t0) * h * 0.06, 1);
    return this;
  }

  /** Summer crown for a realistic tree: about 85 leaf cards (alpha leaves) inside an ovoid, thicker toward the shell, each sprouting outward
   *  and a little up, vertex-coloured mid-olive with a darker underside and a lighter top. o: the push options (material leafc, vcol). */
  leafCrown(o, cx, cy, cz, Rh, Rv, h, seed) {
    let a = Math.floor(seed * 4e6 + cx * 131 + cz * 17) >>> 0;
    const rnd = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const base = new THREE.Color('#5f7340'), col = new THREE.Color(), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(), q = new THREE.Quaternion();
    const close = this.near(cx, cz, 20), n = Math.round((80 + h * 5) * (close ? 1.8 : 1));   // within 20 m of a hero camera: half-size cards, almost twice as many
    for (let i = 0; i < n; i++) {
      const th = rnd() * 6.2832, ph = Math.acos(2 * rnd() - 1), k = 0.25 + 0.75 * Math.cbrt(rnd());
      const dx = Math.sin(ph) * Math.cos(th), dy = Math.cos(ph) * (ph > 1.57 ? 0.8 : 1), dz = Math.sin(ph) * Math.sin(th), sz = h * 0.3 * (close ? 0.5 : 1) * (0.8 + rnd() * 0.45);
      const px = cx + dx * Rh * k, py = cy + dy * Rv * k, pz = cz + dz * Rh * k, t = (dy * k + 1) / 2;   // 0 underside .. 1 top
      d.set(dx, dy * 0.8 + 0.3, dz).normalize(); q.setFromUnitVectors(up, d);
      const g = new THREE.PlaneGeometry(sz, sz).rotateY(rnd() * 6.2832).rotateX((rnd() - 0.5) * 1.3).rotateZ((rnd() - 0.5) * 1.3);
      g.applyMatrix4(_m.compose(_p.set(px, py, pz), q, _v.set(1, 1, 1)));
      const f = 0.62 + 0.7 * t * t + (rnd() - 0.5) * 0.18, hue = (rnd() - 0.5) * 0.05, cc = new Float32Array(12);
      for (let j = 0; j < 4; j++) {
        col.copy(base).offsetHSL(hue, 0, 0).multiplyScalar(f * (0.92 + rnd() * 0.16));
        cc.set([col.r, col.g, col.b], j * 3);
      }
      g.setAttribute('color', new THREE.BufferAttribute(cc, 3));
      this.push(o, g);
    }
    if (!close) this.ico({ ...o, m: 'leafcore', vcol: false }, Rv * 0.3, cx, cy - Rv * 0.1, cz, 1);   // within 20 m of a hero camera: no core at all (it showed as a smooth green egg); far crowns get a small one, nothing opaque past the leaf envelope   // a dark core, so the crown is a mass, not a see-through cage
    return this;
  }

  /** Phase 7 care visit: a service van (built at the origin, nose +z) and a handyman, each moved along its path by the
   *  stage. van: [[x,z],...] from the lot entrance to a stall near the door; man: from the van's door into the store. */
  careVisit(van, man) {
    if (this.remap) return this.careVisitReal(van, man);
    const v = { p: [7, 7], a: 'grow', move: 'van' }, w = { p: [7, 7], a: 'grow', move: 'man', e: false };
    this.box({ ...v, m: 'wall' }, 2.0, 2.2, 5.2, 0, 0.3, 0);                       // body (the wordmark goes on its sides)
    this.box({ ...v, m: 'wall', e: false }, 1.9, 0.5, 1.0, 0, 0.3, 3.0);           // low nose
    this.box({ ...v, m: 'glass', e: false }, 1.8, 0.75, 0.08, 0, 1.45, 2.62);      // windshield
    for (const sx of [-1, 1]) {
      this.box({ ...v, m: 'glass', e: false }, 0.06, 0.6, 1.0, sx * 1.0, 1.55, 1.85);   // cab windows
      this.box({ ...v, m: 'accent', e: false }, 0.05, 0.22, 5.0, sx * 1.0, 0.85, 0);    // accent stripe
    }
    this.box({ ...w, m: 'line' }, 0.36, 0.85, 0.24, 0, 0, 0);          // legs
    this.box({ ...w, m: 'steel' }, 0.48, 0.62, 0.3, 0, 0.85, 0);       // work shirt
    this.box({ ...w, m: 'wall' }, 0.22, 0.24, 0.22, 0, 1.5, 0);        // head
    this.cyl({ ...w, m: 'accent' }, 0.17, 0.12, 0, 1.72, 0, 'y', 10, 0.12);   // hard hat
    this.box({ ...w, m: 'accent' }, 0.12, 0.22, 0.42, 0.32, 0.38, 0.05);     // toolbox in the right hand
    this.paths = { van, man };
    return this;
  }

  /** The phase 7 visit for a realistic building: a white cargo van (cab, windshield and side glass, a stripe in the building's accent,
   *  tyres, bumpers, mirrors) and a handyman in work clothes with a hard hat and a toolbox. */
  careVisitReal(van, man) {
    const v = { p: [7, 7], a: 'grow', move: 'van' }, w = { p: [7, 7], a: 'grow', move: 'man', e: false, s: false };
    const nv = { ...v, e: false };
    this.box({ ...v, m: 'r_white' }, 2.0, 1.9, 5.2, 0, 0.45, -0.5);                          // cargo body (the wordmark goes on its sides)
    this.frustum({ ...nv, m: 'r_white' }, 2.0, 2.0, 1.96, 1.5, 1.9, 0, 0.45, 2.5, 0, -0.3);   // cab with a raked front
    this.box({ ...nv, m: 'r_glass' }, 1.7, 0.8, 0.06, 0, 1.25, 3.2, 0, 0, -0.28);              // windshield
    for (const sx of [-1, 1]) {
      this.box({ ...nv, m: 'r_glass' }, 0.05, 0.7, 1.1, sx * 1.0, 1.3, 2.35);                 // cab windows
      this.box({ ...nv, m: 'r_accent' }, 0.05, 0.2, 5.0, sx * 1.01, 0.95, -0.5);               // stripe
      this.box({ ...nv, m: 'r_dark', s: false }, 0.1, 0.12, 0.3, sx * 1.05, 1.5, 3.1);         // mirror
      for (const z of [-1.9, 2.4]) this.cyl({ ...nv, m: 'r_dark', s: false }, 0.36, 0.3, sx * 0.95, 0.36, z, 'x', 10);   // tyres
    }
    this.box({ ...nv, m: 'r_dark', s: false }, 2.04, 0.2, 0.2, 0, 0.35, 3.85);                 // front bumper
    this.box({ ...nv, m: 'r_dark', s: false }, 2.04, 0.2, 0.2, 0, 0.35, -3.1);                 // rear bumper
    this.box({ ...nv, m: 'r_dark', s: false }, 1.9, 0.3, 4.9, 0, 0.25, -0.5);                  // underbody
    this.box({ ...w, m: 'r_ppant' }, 0.36, 0.85, 0.24, 0, 0, 0);          // legs
    this.box({ ...w, m: 'r_sh3' }, 0.48, 0.62, 0.3, 0, 0.85, 0);          // work shirt
    this.box({ ...w, m: 'r_skin' }, 0.22, 0.24, 0.22, 0, 1.5, 0);         // head
    this.cyl({ ...w, m: 'r_yellow' }, 0.17, 0.12, 0, 1.72, 0, 'y', 10, 0.12);   // hard hat
    this.box({ ...w, m: 'r_red' }, 0.12, 0.22, 0.42, 0.32, 0.38, 0.05);   // toolbox in the right hand
    this.paths = { van, man };
    return this;
  }

  /** Low-poly ball (icosahedron) centred at (x,y,z): stylized tree crowns. */
  ico(o, r, x, y, z, detail = 0) {
    this.push(o, place(proto(`ico|${detail}`, () => mergeVertices(new THREE.IcosahedronGeometry(1, detail).deleteAttribute('uv'))), x, y, z, 0, 0, 0, r, r, r));
    return this;
  }

  /** Packaged rooftop unit, sized by tonnage: 12.5 t ~ 2.6 x 1.6 x 1.3 m, 5 t ~ 1.9 x 1.2 x 1.05 m. 14 in roof curb, base
   *  rail, air-handler cabinet with service panels, condenser end behind louvred coil guards on three faces with fan
   *  grilles on top, economizer hood on the return end, disconnect on the -z side. (x, y, z): roof surface under the
   *  unit's centre; ry turns it (long axis along x at 0). opts: { fans (default 2, 1 below 1.3 m wide), body (casing
   *  material, default 'duct') }. Returns where the gas and power connect: { gas: [x,y,z], power }. */
  rtuUnit(o, x, y, z, L = 2.6, W = 1.6, H = 1.3, ry = 0, { fans = W > 1.3 ? 2 : 1, body = this.remap ? 'r_rtu' : 'duct' } = {}) {
    const c = Math.cos(ry), s = Math.sin(ry);
    const bx = (oo, w, h, d, lx, yy, lz, rz = 0) => this.box(oo, w, h, d, x + c * lx + s * lz, yy, z - s * lx + c * lz, ry, rz);
    const P = (lx, lz) => [x + c * lx + s * lz, z - s * lx + c * lz];
    const f = { ...o, e: false }, C = 0.9 * L / 2.6;   // condenser section length
    const yc = y + 0.36 + 0.1;                         // cabinet base, on the base rail over the curb
    bx({ ...f, m: 'steel' }, L - 0.3, 0.36, W - 0.3, 0, y, 0);                       // curb
    bx({ ...f, m: 'steel' }, L, 0.1, W, 0, y + 0.36, 0);                             // base rail
    bx({ ...f, m: body }, L - C, H, W, -C / 2, yc, 0);                                // air handler cabinet (no edge lines: they crawled)
    const cx = L / 2 - C / 2;
    bx({ ...f, m: 'steel', s: false }, C - 0.08, H - 0.12, W - 0.08, cx, yc + 0.04, 0);         // condenser coil behind the guards
    bx({ ...f, m: body }, C, 0.1, W, cx, yc + H - 0.1, 0);                            // top deck
    for (const [px, pz] of [[C / 2 - 0.04, -1], [C / 2 - 0.04, 1], [-C / 2 + 0.04, -1], [-C / 2 + 0.04, 1]])
      bx({ ...f, m: body }, 0.08, H - 0.1, 0.08, cx + px, yc, pz * (W / 2 - 0.04));   // corner posts
    for (let i = 0; i < 4; i++) {                                                      // louvres on the end and both sides
      const ly = yc + 0.18 + i * (H - 0.4) / 3;
      bx({ ...f, m: body, fine: true }, 0.03, 0.07, W - 0.1, cx + C / 2 - 0.02, ly, 0);
      for (const sz of [-1, 1]) bx({ ...f, m: body, fine: true }, C - 0.1, 0.07, 0.03, cx, ly, sz * (W / 2 - 0.02));
    }
    const fr = fans > 1 ? Math.min(0.34, W / 4 - 0.04) : Math.min(0.4, W / 2 - 0.12, C / 2 - 0.06);
    for (const sz of (fans > 1 ? [-1, 1] : [0])) {                                     // condenser fan grilles and hubs
      const [u, v] = P(cx, sz * W / 4);
      this.cyl({ ...f, m: 'line', s: false }, fr, 0.06, u, yc + H, v, 'y', 12);
      this.cyl({ ...f, m: body }, 0.07, 0.09, u, yc + H, v, 'y', 6);
    }
    const n = Math.max(2, Math.round((L - C) / 0.6));                                 // service panels on both long sides
    for (let i = 0; i < n; i++) for (const sz of [-1, 1]) {
      const px = -L / 2 + (L - C) * (i + 0.5) / n;
      bx({ ...f, m: body, fine: true }, (L - C) / n - 0.08, H - 0.25, 0.025, px, yc + 0.12, sz * (W / 2 + 0.012));
      bx({ ...f, m: 'line', s: false, fine: true }, 0.05, 0.14, 0.04, px + (L - C) / n / 2 - 0.12, yc + H / 2, sz * (W / 2 + 0.03));
    }
    bx({ ...f, m: body }, 0.32, 0.55, W - 0.25, -L / 2 - 0.1, yc + H - 0.75, 0, -0.45);   // economizer hood
    bx({ ...f, m: 'steel', fine: true }, 0.22, 0.32, 0.14, cx, y + 0.08, -W / 2 + 0.05);              // disconnect on the curb
    const at = (lx, lz) => { const [u, v] = P(lx, lz); return [u, y, v]; };
    return { gas: at(-L / 2 + 0.5, -W / 2 - 0.25), power: at(cx, -W / 2 - 0.05) };
  }

  /** Upblast exhaust fan on its curb (restrooms, back of house); k scales it (1 ~ 0.8 m across the hood). */
  exhaustFan(o, x, y, z, k = 1, m = this.remap ? 'r_duct' : 'duct') {
    const f = { ...o, e: false };
    this.box({ ...f, m: 'steel' }, 0.75 * k, 0.35, 0.75 * k, x, y, z);
    this.cyl({ ...f, m }, 0.36 * k, 0.3 * k, x, y + 0.35, z, 'y', 10, 0.3 * k);
    this.cyl({ ...f, m }, 0.2 * k, 0.22 * k, x, y + 0.35 + 0.3 * k, z, 'y', 10, 0.5 * k);   // windband
    return this;
  }

  anchor(id, x, y, z) {
    this.anchors[id] = new THREE.Vector3(x, y, z);
    return this;
  }

  /** Merge into meshes + edge lines. Returns { groups:[{mesh,lines,from,to,mat,anim,view}], colliders, anchors, pads }. */
  finish() {
    const out = [];
    for (const g of this.groups.values()) {
      const geo = mergeGeometries(g.geos, false);
      g.geos.forEach((x) => x.dispose());
      geo.computeBoundingSphere();
      // flat ground pieces never go see-through while they build: a see-through slab under the edge lines changed how every
      // line over it looked the moment it turned solid (a visible jump); they spread out from their middle instead
      geo.computeBoundingBox();
      const bb = geo.boundingBox;
      if (FLAT.has(g.mat) && bb.max.y - bb.min.y <= 0.2 && g.anim !== 'drop' && !g.move)
        Object.assign(g, { anim: 'spread', mid: [(bb.min.x + bb.max.x) / 2, (bb.min.z + bb.max.z) / 2] });
      const real = typeof g.mat === 'string' && g.mat.startsWith('r_');   // realistic material: world-scale UVs, no edge lines
      if (real && !this.keepUV.has(g.mat)) boxUV(geo, this.uvSwap.has(g.mat));
      const mesh = new THREE.Mesh(geo);
      mesh.castShadow = g.shadow;
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = true;
      let lines = null;
      if (g.edges) {
        lines = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25));
        mesh.add(lines);
      }
      out.push({ mesh, lines, from: g.from, to: g.to, mat: g.mat, anim: g.anim, view: g.view, mid: g.mid, move: g.move, seasons: g.seasons, vc: g.vc, real, e1: g.e1 });
    }
    for (const p of this.paint.values()) {   // one plane per phase range, just above the asphalt; the stage bakes p.rects
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (const r of p.rects) { const e = Math.max(r.w, r.d) / 2; x0 = Math.min(x0, r.x - e); x1 = Math.max(x1, r.x + e); z0 = Math.min(z0, r.z - e); z1 = Math.max(z1, r.z + e); }
      x0 -= 1; x1 += 1; z0 -= 1; z1 += 1;
      const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0.053, (z0 + z1) / 2);
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo);
      mesh.receiveShadow = true;
      out.push({ mesh, lines: null, from: p.from, to: p.to, mat: 'stripe', anim: 'fade', view: p.view, paint: { rects: p.rects, bounds: [x0, x1, z0, z1] } });
    }
    return { groups: out, colliders: this.colliders, anchors: this.anchors, pads: this.pads, paths: this.paths };
  }
}
