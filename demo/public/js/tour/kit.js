// Procedural geometry kit. Every piece is tagged with the phases it is visible in, a palette material and an
// entry animation; pieces sharing those tags are merged into one mesh so a whole building stays ~50 draw calls.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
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

// ---------- realistic cars: side profiles (front x, y up; origin at the front ground point) ----------
// nose: from the front bottom up the bonnet; fb: windscreen base; rb: rear of the shoulder (backlight / tailgate base); tail: down the rear;
// ft, rt: roof front and back. Lower body = the profile with the cabin cut off at the shoulder; the cabin is lofted separately.
// 2015+ shapes: a rounded, sloped nose with a high leading edge (0.9 m), a short hood, a fast windscreen (about 28 deg) running into the A-pillar,
// a high beltline, short overhangs and big wheels (r 0.37 to 0.38) in tight arches.
const SUV = { L: 4.9, W: 1.95, yb: 0.42, wr: 0.38, trim: 0.25, ax: [0.95, 3.9], nose: [[0, 0.42], [0, 0.6], [0.11, 0.92], [1.2, 1.04]], fb: [1.5, 1.08], rb: [4.78, 1.2], tail: [[4.9, 1.1], [4.9, 0.42]], ft: [2.62, 1.7], rt: [4.4, 1.69] };
const scaleSpec = (s, kx, ky, kw) => ({ ...s, L: s.L * kx, W: s.W * kw, yb: s.yb * ky, trim: 0.23, wr: 0.36, ax: s.ax.map((a) => a * kx),
  nose: s.nose.map(([a, b]) => [a * kx, b * ky]), fb: [s.fb[0] * kx, s.fb[1] * ky], rb: [s.rb[0] * kx, s.rb[1] * ky], tail: s.tail.map(([a, b]) => [a * kx, b * ky]),
  ft: [s.ft[0] * kx, s.ft[1] * ky], rt: [s.rt[0] * kx, s.rt[1] * ky] });
const CARSPEC = {
  sedan: { L: 4.9, W: 1.87, yb: 0.36, wr: 0.36, trim: 0.18, ax: [0.98, 3.9], nose: [[0, 0.36], [0, 0.54], [0.1, 0.86], [1.15, 0.95]], fb: [1.65, 0.98], rb: [4.45, 1.03], tail: [[4.9, 1.0], [4.9, 0.36]], ft: [2.72, 1.46], rt: [3.85, 1.45] },
  suv: SUV,
  csuv: scaleSpec(SUV, 4.4 / 4.9, 1.62 / 1.75, 1.8 / 1.95),
};
for (const s of Object.values(CARSPEC)) s.hr = (s.W / 2 - 0.1) * 0.82;   // roof half-width
const CARPARTS = new Map();
const chaikin = (pts, n) => {
  for (let k = 0; k < n; k++) {
    const o = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; o.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); }
    o.push(pts[pts.length - 1]); pts = o;
  }
  return pts;
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
/** A flat quad a-b-c-d facing away from `centre`, pushed `off` m along its normal. */
function quadGeo(a, b, c, d, centre, off = 0) {
  const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).normalize();
  const mid = a.clone().add(c).multiplyScalar(0.5);
  if (n.dot(mid.sub(centre)) < 0) { n.negate(); [b, d] = [d, b]; }
  const q = [a, b, c, d].map((v) => v.clone().addScaledVector(n, off));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(q.flatMap((v) => v.toArray()), 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(q.flatMap(() => n.toArray()), 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
}
const crease = (g, deg = 35) => mergeVertices(toCreasedNormals(g, (deg * Math.PI) / 180));
function carParts(kind) {
  if (CARPARTS.has(kind)) return CARPARTS.get(kind);
  const S = CARSPEC[kind], { L, W, yb, wr, trim, ax, nose, fb, rb, tail, ft, rt, hr } = S, hb = W / 2 - 0.1, parts = [];
  CARPARTS.set(kind, parts);
  const Z = (xf) => L / 2 - xf, ar = wr + 0.04, yc = wr, th0 = Math.asin(Math.min(1, Math.max(-1, (yb - yc) / ar)));
  // the lower body: nose, bonnet, shoulder, tail over the top (corners rounded), then the bottom with a wheel arch at each axle
  const top = chaikin([...nose, fb, rb, ...tail.slice(0, -1), [tail[tail.length - 1][0], tail[tail.length - 1][1]]], 3);   // 3 passes: a rounded nose and a soft shoulder, no hard crease
  const bottom = [];
  for (const a of [...ax].reverse()) {
    for (let i = 0; i <= 10; i++) { const t = th0 + (i / 10) * (Math.PI - 2 * th0); bottom.push([a + ar * Math.cos(t), yc + ar * Math.sin(t)]); }
  }
  const sh = (pts) => pts.map(([xf, y]) => new THREE.Vector2(Z(xf), y));
  const extr = (pts, depth, bev) => {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts), bev ? { depth: depth - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 3 } : { depth, bevelEnabled: false });
    g.deleteAttribute('uv');
    return g.translate(0, 0, bev ? -(depth - 2 * bev) / 2 : -depth / 2).rotateY(-Math.PI / 2);
  };
  const body = extr(sh([...top, ...bottom]), W, 0.06);
  const pos = body.attributes.position;   // tumblehome: the upper body narrows toward the shoulder line
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); if (y > 0.6) pos.setX(i, pos.getX(i) * (1 - (0.07 * Math.min(1, (y - 0.6) / 0.45)))); }
  parts.push(['paint', crease(body, 60)]);
  // cabin: roof, windscreen, backlight and sides, narrower at the roof
  const zf = Z(fb[0]), zr = Z(rb[0]), ztf = Z(ft[0]), ztr = Z(rt[0]), ctr = V3(0, (fb[1] + ft[1]) / 2, (zf + zr) / 2);
  const P = (s, f, r) => ({ fb: V3(s * hb, fb[1], zf), ft: V3(s * hr, ft[1], ztf), rt: V3(s * hr, rt[1], ztr), rb: V3(s * hb, rb[1], zr) });
  const L_ = P(-1), R_ = P(1);
  const lerp = (p, q, t) => p.clone().lerp(q, t);
  const win = (c00, c10, c11, c01, u0, u1, v0, v1, off) => {   // a sub-window of a quad, bilinear
    const at = (u, v) => lerp(lerp(c00, c10, u), lerp(c01, c11, u), v);
    return quadGeo(at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1), ctr, off);
  };
  const rl = ztf - ztr, roofG = new THREE.PlaneGeometry(2 * hr, rl, 6, 4).rotateX(-Math.PI / 2).deleteAttribute('uv');   // roof with a 5 cm crown across its width
  const rp = roofG.attributes.position;
  for (let i = 0; i < rp.count; i++) { const u = rp.getX(i) / hr, t = (rp.getZ(i) + rl / 2) / rl; rp.setXYZ(i, rp.getX(i), rt[1] + (ft[1] - rt[1]) * t + 0.05 * (1 - u * u), rp.getZ(i) + (ztf + ztr) / 2); }
  roofG.computeVertexNormals();
  const paintQ = [roofG, quadGeo(L_.fb, R_.fb, R_.ft, L_.ft, ctr), quadGeo(L_.rb, R_.rb, R_.rt, L_.rt, ctr), quadGeo(L_.fb, L_.ft, L_.rt, L_.rb, ctr), quadGeo(R_.fb, R_.ft, R_.rt, R_.rb, ctr)];
  parts.push(['paint', mergeGeometries(paintQ, false)]);
  const glass = [win(L_.fb, R_.fb, R_.ft, L_.ft, 0.05, 0.95, 0.07, 0.92, 0.02), win(L_.rb, R_.rb, R_.rt, L_.rt, 0.07, 0.93, 0.12, 0.86, 0.02)];
  for (const E of [L_, R_]) for (const [u0, u1] of [[0.05, 0.485], [0.515, 0.95]]) glass.push(win(E.fb, E.rb, E.rt, E.ft, u0, u1, 0.14, 0.9, 0.02));
  parts.push(['glass', mergeGeometries(glass, false)]);
  // lower cladding: rocker and both bumpers, wrapping the arches (SUVs 0.30 m, sedan 0.22 m)
  const ytr = yb + trim, fl = ar + 0.06, tt = [], flare = Math.sqrt(Math.max(0, fl * fl - (ytr - yc) * (ytr - yc)));
  tt.push([-0.012, ytr]);
  for (const a of ax) {
    tt.push([a - flare, ytr]);
    const t0 = Math.asin((ytr - yc) / fl);
    for (let i = 1; i < 8; i++) { const t = Math.PI - t0 - (i / 8) * (Math.PI - 2 * t0); tt.push([a + fl * Math.cos(t), yc + fl * Math.sin(t)]); }
    tt.push([a + flare, ytr]);
  }
  tt.push([L + 0.012, ytr]);
  const tb = [[L + 0.012, yb - 0.02]];
  for (const a of [...ax].reverse()) for (let i = 0; i <= 8; i++) { const t = th0 + (i / 8) * (Math.PI - 2 * th0); tb.push([a + (ar - 0.01) * Math.cos(t), yc + (ar - 0.01) * Math.sin(t)]); }
  tb.push([-0.012, yb - 0.02]);
  parts.push(['trim', crease(extr(sh([...tt, ...tb]), W + 0.02, 0), 30)]);
  // underbody wall behind the wheels (dark inside the arches)
  const x0 = ax[0] - ar - 0.02, x1 = ax[1] + ar + 0.02, uh = yc + ar - 0.04;
  parts.push(['under', new THREE.BoxGeometry(W - 0.58, uh - 0.1, x1 - x0).translate(0, (uh + 0.1) / 2, Z((x0 + x1) / 2))]);
  const cyl = (r, h, px, py, pz) => new THREE.CylinderGeometry(r, r, h, 20).deleteAttribute('uv').rotateZ(Math.PI / 2).translate(px, py, pz);
  for (const sx of [-1, 1]) for (const a of ax) {   // tyre, then a five-spoke rim: silver ring, dark well, spokes and a hub, inset 4 cm behind the body face
    const wx = sx * (W / 2 - 0.16), fx = sx * (W / 2 - 0.045), wz = Z(a);
    parts.push(['tyre', new THREE.CylinderGeometry(wr, wr, 0.24, 20).deleteAttribute('uv').rotateZ(Math.PI / 2).translate(wx, wr, wz)]);
    parts.push(['rim', cyl(wr * 0.74, 0.02, fx, wr, wz)]);
    parts.push(['under', cyl(wr * 0.6, 0.022, fx + sx * 0.004, wr, wz)]);
    parts.push(['rim', cyl(0.045, 0.03, fx + sx * 0.008, wr, wz)]);
    for (let k = 0; k < 5; k++) {
      const an = (k * 2 * Math.PI) / 5 + 0.3, sp = new THREE.BoxGeometry(0.014, wr * 0.6, 0.04).deleteAttribute('uv').translate(0, wr * 0.3, 0).rotateX(an);
      parts.push(['rim', sp.translate(fx + sx * 0.012, wr, wz)]);
    }
  }
  const bx = (w, h, d, px, py, pz) => new THREE.BoxGeometry(w, h, d).deleteAttribute('uv').translate(px, py, pz);
  // the fascia leans back 20 deg: lamps and grille sit on it (x of the nose profile at their height)
  const fxAt = (y) => { const [p0, p1] = [nose[1], nose[2]]; return p0[0] + (p1[0] - p0[0]) * Math.min(1, Math.max(0, (y - p0[1]) / (p1[1] - p0[1]))); };
  const ly = nose[2][1] - 0.13, gy = nose[2][1] - 0.3;
  for (const sx of [-1, 1]) {
    parts.push(['lamp', bx(0.3, 0.09, 0.05, sx * (W / 2 - 0.3), ly, Z(fxAt(ly)) - 0.012)]);
    const ty = tail[0][1] - 0.14;
    parts.push(['tail', bx(0.3, 0.1, 0.04, sx * (W / 2 - 0.24), ty, -L / 2 - 0.005)]);
    parts.push(['paint', bx(0.16, 0.11, 0.12, sx * (W / 2 + 0.02), fb[1] + 0.1, zf - 0.08)]);   // mirrors at the A-pillar base
    if (kind !== 'sedan') parts.push(['rail', bx(0.05, 0.05, rt[0] - ft[0] - 0.3, sx * (hr - 0.06), ft[1] + 0.025, (ztf + ztr) / 2)]);   // roof rails
  }
  if (kind !== 'sedan') parts.push(['paint', bx(2 * hr - 0.16, 0.05, 0.16, 0, rt[1] + 0.03, ztr - 0.07)]);   // rear spoiler lip over the tailgate glass
  parts.push(['trim', bx(W - 0.9, 0.14, 0.04, 0, gy, Z(fxAt(gy)) - 0.012)]);   // grille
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
    this.remap = null;        // { paletteKey: 'r_key' }: a realistic building maps the kit's palette keys (cars, trees, poles) to its own materials
    this.keepUV = new Set();  // r_ materials that bring their own UVs (alpha cards)
    this.uvSwap = new Set();  // r_ materials whose flat faces get (z, x) UVs (roof ribs running across the ridge)
  }

  push(o, geo) {
    if (o.fine && !this.fine) return;
    if (this.remap && this.remap[o.m]) o = { ...o, m: this.remap[o.m] };
    const [a, b] = range(o.p);
    const anim = o.a || 'grow';
    const k = `${a}|${b}|${o.m}|${anim}|${o.v || ''}|${o.e === false ? 0 : 1}|${o.s === false ? 0 : 1}|${o.move || ''}|${o.season || ''}|${o.tint ? 't' : ''}`;
    if (o.tint) {   // per-piece colour multiplier (vertex colours)
      const c = new THREE.Color(o.tint), n = geo.attributes.position.count, col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    }
    let g = this.groups.get(k);
    if (!g) {
      g = { from: a, to: b, mat: o.m, anim, view: o.v || null, edges: o.e !== false && !o.m.startsWith('r_'), shadow: o.s !== false, move: o.move || null, seasons: o.season || null, vc: !!o.tint, geos: [] };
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
  car(o, x, z, ry = 0, body = 'wall', kind) {
    if (this.remap) return this.carReal(o, x, z, ry, body, kind);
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

  /** Realistic car (buildings that set b.remap). kind 'sedan' | 'suv' | 'csuv' (compact SUV), built once per kind from side
   *  profiles (see carParts) and cloned per car: raked windscreen, a cabin narrower than the body with real glass, dark lower
   *  cladding, wheels in arches. Placement jitter (yaw, offset) comes from the caller. */
  carReal(o, x, z, ry, body, kind) {
    const h = Math.abs((Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1);
    kind = kind || (h < 0.4 ? 'sedan' : h < 0.75 ? 'suv' : 'csuv');
    const tint = PAINT[LEGACY[body] || body] || PAINT.wall;
    const paint = { ...o, m: 'car', e: false, tint }, tail = { ...o, m: 'car', e: false, tint: PAINT.rTail };
    const M = {
      paint, tail, trim: { ...o, m: 'trim', e: false, s: false }, under: { ...o, m: 'line', e: false, s: false },
      glass: { ...o, m: 'tint', e: false }, lamp: { ...o, m: 'light', e: false, s: false }, tyre: { ...o, m: 'line', e: false, s: false },
      rim: { ...o, m: 'rim', e: false, s: false }, rail: { ...o, m: 'steel', e: false, s: false },
    };
    this.contact(o.p, x, z, 2.1, 4.6, ry, 0.7);
    this.contact(o.p, x, z, 1.7, 3.9, ry, 0.3);   // tighter, darker core under the body
    for (const [role, geo] of carParts(kind)) this.push(M[role], place(geo.clone(), x, 0, z, ry));
    const sp = CARSPEC[kind], [rf, rr] = [sp.ft, sp.rt], zc = sp.L / 2 - (rf[0] + rr[0]) / 2, c = Math.cos(ry), s = Math.sin(ry);
    this.box({ ...o, m: 'snow', e: false, s: false, season: SNOWY }, 2 * sp.hr - 0.2, 0.05, rr[0] - rf[0] - 0.1, x + s * zc, rf[1] + 0.005, z + c * zc, ry);   // snow on the roof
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
    const leaf = { ...o, m: 'leaf', e: false, season: ['normal'] };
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
      blob(h * 0.22, tip[0], tip[1] + h * 0.02, tip[2], 1);
    }
    blob(h * 0.32, x, th + h * 0.36, z, 1);   // crown core
    blob(h * 0.2, x + Math.cos(t0) * h * 0.06, th + h * 0.5, z + Math.sin(t0) * h * 0.06, 1);
    return this;
  }

  /** Phase 7 care visit: a service van (built at the origin, nose +z) and a handyman, each moved along its path by the
   *  stage. van: [[x,z],...] from the lot entrance to a stall near the door; man: from the van's door into the store. */
  careVisit(van, man) {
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
  rtuUnit(o, x, y, z, L = 2.6, W = 1.6, H = 1.3, ry = 0, { fans = W > 1.3 ? 2 : 1, body = 'duct' } = {}) {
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
  exhaustFan(o, x, y, z, k = 1, m = 'duct') {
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
      out.push({ mesh, lines, from: g.from, to: g.to, mat: g.mat, anim: g.anim, view: g.view, mid: g.mid, move: g.move, seasons: g.seasons, vc: g.vc, real });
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
