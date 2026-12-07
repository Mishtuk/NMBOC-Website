// Construction-site pieces for the realistic retail tour buildings (A, B, C; photo build only): open-web joists with sprinkler mains hung
// below, a 20 t excavator, a mobile crane, a box truck, a pickup, workers in hi-vis, portable toilets, material pallets, fences.
// All geometry is plain boxes, struts and pipes from the kit (merged by material), so every piece costs a few hundred triangles.
// Units are metres; a "local" frame puts a piece at (x, z) turned ry, with +z as its nose (like the kit's cars).

import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

/** A frame to build one rigid piece in: boxes, struts and pipes are given in the piece's own coordinates (lx across, y up, lz along). */
export function local(b, x, z, ry = 0) {
  const c = Math.cos(ry), s = Math.sin(ry);
  const P = (lx, y, lz) => [x + c * lx + s * lz, y, z - s * lx + c * lz];
  return {
    P,
    box: (o, w, h, d, lx, y, lz, dry = 0, rz = 0) => { const q = P(lx, y, lz); b.box(o, w, h, d, q[0], y, q[2], ry + dry, rz); },
    strut: (o, A, B, w, d = w) => b.strut(o, P(...A), P(...B), w, d),
    pipe: (o, A, B, r, seg = 6) => b.pipe(o, P(...A), P(...B), r, seg),
    axle: (o, lx, y, lz, r, wd, seg = 12) => b.pipe(o, P(lx - wd / 2, y, lz), P(lx + wd / 2, y, lz), r, seg),   // a wheel or roller turning about the local x axis
    frustum: (o, wb, db, wt, dt, h, lx, y, lz, dz = 0) => { const q = P(lx, y, lz); b.frustum(o, wb, db, wt, dt, h, q[0], y, q[2], ry, dz); },
  };
}

// ---------- steel ----------
/** An open-web bar joist: two angle chords (0.1 m) and a Warren web, 0.6 m deep. ax 'x': runs from a0 to a1 along x at z = c; 'z': along z at x = c.
 *  y: bottom of the bottom chord. o: push options (material r_prim, a: 'drop'). The web is tagged fine (left out on small screens). */
export function joist(b, o, ax, a0, a1, c, y, d = 0.6) {
  const pt = (t, yy) => (ax === 'x' ? [t, yy, c] : [c, yy, t]), mid = (a0 + a1) / 2, len = a1 - a0;
  // each chord is a pair of 0.08 m angles (a flat leg and an upright leg, 1 cm steel) with a 3 cm gap, not one round-looking bar
  const at = (w, h, yy, off) => (ax === 'x' ? b.box(o, len, h, w, mid, yy, c + off) : b.box(o, w, h, len, c + off, yy, mid));
  for (const sd of [-1, 1]) {
    at(0.08, 0.012, y, sd * 0.055); at(0.012, 0.08, y, sd * 0.02);   // bottom chord: flat leg out, upright leg up
    at(0.08, 0.012, y + d - 0.012, sd * 0.055); at(0.012, 0.08, y + d - 0.08, sd * 0.02);   // top chord
  }
  const n = Math.max(2, Math.round(len / 0.7)), w = { ...o, fine: true };
  for (let i = 0; i < n; i++) {
    const t0 = a0 + (len * i) / n, t1 = a0 + (len * (i + 1)) / n, lo = y + 0.06, hi = y + d - 0.06;
    b.strut(w, pt(t0, i % 2 ? hi : lo), pt(t1, i % 2 ? lo : hi), 0.035, 0.035);   // Warren zigzag
  }
}
/** A pipe from a to b (same height) hung on rod hangers every `every` m from a joist chord at height yc: sprinkler mains and branch lines. */
export function hung(b, o, a, c, r, yc, every = 3) {
  b.pipe(o, a, c, r, 6);
  const len = Math.hypot(c[0] - a[0], c[2] - a[2]), n = Math.max(1, Math.round(len / every));
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = a[0] + (c[0] - a[0]) * t, z = a[2] + (c[2] - a[2]) * t;
    b.box({ ...o, fine: true }, 0.025, yc - a[1], 0.025, x, a[1], z);
  }
}

// ---------- equipment ----------
/** 20 t crawler excavator, 9.6 m long with the boom out: tracks with rounded ends (2.9 m over the tracks), a turntable, a house with a
 *  counterweight, a glazed cab in a frame, a two-part boom with its cylinders, a stick and a toothed bucket. Nose along local +z. */
export function excavator(b, p, x, z, ry = 0) {
  const f = local(b, x, z, ry), Y = { p, m: 'r_yellowm', e: false, a: 'drop' }, K = { ...Y, m: 'r_dark', s: false }, G = { ...Y, m: 'r_glass' }, S = { ...Y, m: 'r_steel' };
  for (const sx of [-1, 1]) {   // tracks: a frame between two rounded ends, the shoes darker on the outside
    f.box(K, 0.6, 0.9, 3.5, sx * 1.15, 0, 0);
    for (const sz of [-1, 1]) f.axle(K, sx * 1.15, 0.45, sz * 1.75, 0.45, 0.6, 12);
    f.box(S, 0.06, 0.12, 3.8, sx * 1.46, 0.82, 0);   // track guard
  }
  f.box(K, 2.3, 0.45, 2.6, 0, 0.35, 0);   // lower frame between the tracks
  { const q = f.P(0, 0.8, 0.2); b.cyl(K, 1.0, 0.22, q[0], 0.8, q[2], 'y', 16); }   // slew ring
  f.box(Y, 2.7, 0.4, 3.5, 0, 1.0, -0.15);   // house deck
  f.box(Y, 2.6, 1.0, 1.25, 0, 1.4, -1.35);   // engine cover
  f.frustum(Y, 2.7, 1.0, 2.5, 0.8, 0.4, 0, 1.0, -2.1);   // rounded counterweight
  f.box(K, 2.4, 0.1, 0.3, 0, 2.4, -1.4);   // exhaust and air intake
  f.box(Y, 1.25, 0.5, 1.3, -0.8, 1.4, 0.8);   // cab: lower sill, glazed frame, roof
  f.box(G, 1.17, 0.88, 1.22, -0.8, 1.9, 0.82);
  for (const [px, pz] of [[-1.4, 0.2], [-0.2, 0.2], [-1.4, 1.4], [-0.2, 1.4]]) f.box(K, 0.07, 0.9, 0.07, px, 1.9, pz);
  f.box(K, 0.03, 0.8, 0.03, -1.42, 1.95, 0.8); f.box(K, 0.03, 0.03, 0.5, -1.43, 2.4, 0.55);   // door line and handle
  f.box(Y, 1.4, 0.08, 1.5, -0.8, 2.78, 0.8);
  f.box(K, 0.6, 0.06, 0.3, 0.2, 1.4, 1.4);   // boom foot
  // boom (two parts), stick, bucket, cylinders
  const A = [0.3, 1.45, 1.5], B = [0.3, 3.4, 3.8], C = [0.3, 4.05, 5.6], D = [0.3, 1.9, 6.9];
  f.strut(Y, A, B, 0.5, 0.46); f.strut(Y, B, C, 0.44, 0.4); f.strut(Y, C, D, 0.34, 0.32);
  f.axle(Y, 0.3, B[1], B[2], 0.3, 0.5, 12); f.axle(Y, 0.3, C[1], C[2], 0.23, 0.42, 12);   // knuckle and stick pivot: no gaps at the joints
  b.contact(p, x, z, 3.4, 4.6, ry, 0.5);   // tracks sit on the ground
  f.pipe(S, [0.3, 1.5, 1.95], [0.3, 3.0, 3.3], 0.1, 6); f.pipe(S, [0.3, 3.9, 4.6], [0.3, 3.0, 6.0], 0.09, 6);   // boom and stick cylinders
  f.pipe(K, [0.3, 3.3, 3.6], [0.3, 3.5, 3.9], 0.1, 6);
  const [dx, dy, dz] = D;
  f.box(S, 0.95, 0.7, 0.85, dx, dy - 0.75, dz + 0.1, 0, 0.0);   // bucket
  f.box(K, 1.0, 0.1, 0.3, dx, dy - 1.1, dz + 0.5);              // cutting edge
  for (let i = 0; i < 4; i++) f.box(S, 0.08, 0.16, 0.2, dx - 0.36 + i * 0.24, dy - 1.2, dz + 0.58);   // teeth
}

/** All-terrain mobile crane on a five-axle carrier, set up at (x, z) with the carrier along x, four outriggers on pads, a turret with an operator's
 *  cab and counterweight, and a telescopic boom from the turret to `tip`, with a hoist line and a hook block. */
export function crane(b, p, x, z, tip) {
  const f = local(b, x, z, Math.PI / 2), Y = { p, m: 'r_yellowm', e: false, a: 'drop' }, K = { ...Y, m: 'r_dark', s: false }, G = { ...Y, m: 'r_glass' }, S = { ...Y, m: 'r_steel' };
  f.box(K, 1.3, 0.45, 11, 0, 0.55, 0);   // carrier frame
  f.box(Y, 2.6, 0.75, 8.2, 0, 1.0, -1.3);   // body and tool boxes
  f.box(Y, 2.5, 1.55, 2.1, 0, 1.0, 4.4);   // cab
  f.box(G, 2.2, 0.75, 0.06, 0, 1.65, 5.47); for (const sx of [-1, 1]) f.box(G, 0.05, 0.7, 1.3, sx * 1.26, 1.65, 4.5);
  f.box(K, 2.6, 0.2, 0.3, 0, 0.7, 5.5);   // bumper
  for (const lz of [4.5, 3.0, -1.4, -3.0, -4.6]) for (const sx of [-1, 1]) { f.axle(K, sx * 1.15, 0.55, lz, 0.55, 0.45, 12); f.axle(S, sx * 1.15, 0.55, lz, 0.28, 0.5, 8); }
  for (const lz of [3.4, -3.9]) {   // outriggers: beam out to each side, a jack and a timber pad
    f.box(S, 7.0, 0.25, 0.3, 0, 0.55, lz);
    for (const sx of [-1, 1]) { f.axle(S, sx * 3.4, 0.4, lz, 0.14, 0.3, 6); f.pipe(S, [sx * 3.4, 0.14, lz], [sx * 3.4, 0.7, lz], 0.13, 6); f.box({ ...Y, m: 'r_ply' }, 1.0, 0.14, 1.0, sx * 3.4, 0, lz); }
  }
  { const q = f.P(0, 1.75, 0.2); b.cyl(K, 1.3, 0.2, q[0], 1.75, q[2], 'y', 14); }   // slew ring
  f.box(Y, 2.6, 1.3, 3.8, 0, 1.95, -1.6);   // turret
  f.box(K, 2.5, 1.5, 1.0, 0, 1.95, -4.1);   // counterweight
  f.box(Y, 1.2, 1.4, 1.5, -1.3, 2.4, 0.5); f.box(G, 1.22, 0.9, 1.3, -1.3, 2.65, 0.55);   // operator's cab on the left
  const r = f.P(0, 3.0, 0.2), len = Math.hypot(tip[0] - r[0], tip[1] - r[1], tip[2] - r[2]), at = (t) => r.map((v, i) => v + (tip[i] - v) * t);
  b.strut(Y, at(0), at(0.45), 0.9, 0.85); b.strut(Y, at(0.4), at(0.75), 0.72, 0.68); b.strut(Y, at(0.7), at(1), 0.55, 0.52);   // telescopic sections
  b.pipe({ ...S, p }, f.P(0, 2.3, -0.1), at(0.28), 0.13, 6);   // luffing cylinder
  b.box({ ...K }, 0.9, 0.9, 0.9, tip[0], tip[1] - 0.5, tip[2]);   // boom head
  b.pipe(K, [tip[0], tip[1] - 0.5, tip[2]], [tip[0], tip[1] - 7.7, tip[2]], 0.025, 4);   // hoist line
  b.box(K, 0.5, 0.5, 0.4, tip[0], tip[1] - 8.2, tip[2]);   // hook block
  return len;
}

/** A pickup truck (crossover cab, open bed with a liner), nose along local +z. tint: body paint (vertex colour on the car material). */
export function pickup(b, p, x, z, ry = 0, tint = '#d9dadb') {
  const f = local(b, x, z, ry), o = { p, e: false, a: 'drop' }, P = { ...o, m: 'car', tint }, K = { ...o, m: 'r_dark', s: false }, G = { ...o, m: 'r_glass' };
  f.box(K, 1.7, 0.3, 5.0, 0, 0.3, 0);   // underbody
  f.box(P, 2.0, 0.6, 5.5, 0, 0.5, 0);   // body sides
  f.frustum(P, 2.0, 1.4, 1.96, 1.05, 0.28, 0, 1.1, 2.0);   // sloped hood
  f.frustum(G, 1.95, 1.9, 1.8, 1.2, 0.8, 0, 1.1, 0.5, -0.1);   // greenhouse, raked screen
  f.box(P, 1.86, 0.07, 1.35, 0, 1.88, 0.4);   // roof
  for (const sx of [-1, 1]) { f.box(P, 0.08, 0.42, 2.4, sx * 0.96, 1.1, -1.6); f.box(P, 0.12, 0.1, 0.18, sx * 1.05, 1.5, 1.2); }   // bed sides, mirrors
  f.box(P, 2.0, 0.42, 0.08, 0, 1.1, -0.5); f.box(P, 2.0, 0.46, 0.08, 0, 1.1, -2.78);   // bulkhead, tailgate
  f.box(K, 1.84, 0.03, 2.2, 0, 1.1, -1.6);   // bed liner
  f.box(K, 2.04, 0.2, 0.22, 0, 0.42, 2.78); f.box(K, 2.04, 0.2, 0.22, 0, 0.42, -2.78);   // bumpers
  for (const sx of [-1, 1]) f.box({ ...o, m: 'r_lamp', s: false }, 0.4, 0.1, 0.05, sx * 0.7, 1.0, 2.76);   // headlamps
  for (const lz of [1.7, -1.7]) for (const sx of [-1, 1]) { f.axle(K, sx * 0.9, 0.38, lz, 0.38, 0.26, 10); f.axle({ ...o, m: 'r_rim', s: false }, sx * 1.03, 0.38, lz, 0.2, 0.03, 8); }
}

/** A white box truck (a 6 m box on a conventional cab with a sloped hood and a raked windscreen, mirrors, a roll-up rear door), nose along local +z. */
export function boxTruck(b, p, x, z, ry = 0) {
  const f = local(b, x, z, ry), o = { p, e: false, a: 'drop' }, W = { ...o, m: 'r_white' }, K = { ...o, m: 'r_dark', s: false }, G = { ...o, m: 'r_glass' };
  f.box(K, 1.1, 0.35, 9.4, 0, 0.7, 0);   // frame rails
  f.box(W, 2.45, 2.5, 6.4, 0, 1.15, -1.5);   // the box
  f.box({ ...o, m: 'r_navy' }, 2.48, 0.22, 6.0, 0, 1.0, -1.5);   // a body-side stripe
  f.box({ ...o, m: 'r_deck' }, 2.1, 2.2, 0.05, 0, 1.3, -4.72);   // roll-up door, ribbed
  f.box(K, 2.4, 0.18, 0.2, 0, 0.62, -4.8);   // rear bumper bar
  f.box(W, 2.3, 1.1, 1.7, 0, 0.9, 2.4);   // cab lower
  f.frustum(G, 2.2, 1.7, 2.0, 1.25, 0.85, 0, 2.0, 2.3, -0.2);   // greenhouse, raked windscreen
  f.box(W, 2.05, 0.07, 1.3, 0, 2.82, 2.15);
  f.frustum(W, 2.2, 1.5, 2.1, 1.2, 0.45, 0, 1.2, 3.65, 0.1);   // sloped hood
  f.box(K, 2.3, 0.3, 0.25, 0, 0.62, 4.5);   // bumper
  f.box({ ...o, m: 'r_dark', s: false }, 1.4, 0.35, 0.05, 0, 1.45, 4.35);   // grille
  for (const sx of [-1, 1]) {
    f.box(K, 0.1, 0.5, 0.25, sx * 1.3, 2.0, 3.3); f.box(K, 0.05, 0.35, 0.2, sx * 1.37, 2.4, 3.3);   // mirror arm and head
    f.box({ ...o, m: 'r_lamp', s: false }, 0.4, 0.14, 0.04, sx * 0.8, 1.15, 4.46);
    for (const lz of [3.6, -2.8, -3.9]) { f.axle(K, sx * 1.05, 0.5, lz, 0.5, 0.35, 12); f.axle({ ...o, m: 'r_rim', s: false }, sx * 1.22, 0.5, lz, 0.28, 0.03, 8); }
    f.box(K, 0.4, 0.95, 1.3, sx * 1.02, 0.55, 3.55);   // front wheel arch, dark behind the tyre
  }
}

/** A heap of spoil or rubble: a lumpy cone on a polar grid (about 30 deg slopes, round top, edge at ground level, smooth noise on the outline and the
 *  height), world XZ planar UVs so it carries the same soil tile as the ground (no box-projection bands), vertex colours darker toward the base. s: radius, h: height. */
export function pile(b, o, x, z, s, h = s * 0.7, seed = 1) {
  const RG = 6, SG = 20, P = new Float32Array((1 + RG * SG) * 3), C = new Float32Array((1 + RG * SG) * 3), U = new Float32Array((1 + RG * SG) * 2), ix = [];
  const put = (k, px, py, pz, dark) => {
    P.set([px, py, pz], k * 3); U.set([x + px, z + pz], k * 2);
    const c = dark * (0.93 + 0.14 * Math.sin(5.3 * px + 3.1 * pz + seed));
    C.set([c, c, c], k * 3);
  };
  const top = h / 1.3;
  put(0, 0, top * 1.3 * (1 + 0.05 * Math.sin(seed)), 0, 1);
  for (let i = 1; i <= RG; i++) for (let j = 0; j < SG; j++) {
    const th = (j / SG) * Math.PI * 2, rr = i / RG;
    const R = s * (1 + 0.16 * Math.sin(3 * th + seed) + 0.09 * Math.sin(5 * th + 2 * seed) + 0.05 * Math.sin(8 * th - seed));
    const px = Math.cos(th) * R * rr, pz = Math.sin(th) * R * rr;
    const lump = 1 + 0.12 * Math.sin(2.1 * px + 1.3 * pz + seed) * Math.cos(1.7 * pz - px) + 0.06 * Math.sin(5.1 * px - 4.3 * pz);
    const y = i === RG ? 0 : top * (1 - rr) * (1 + 0.3 * (1 - rr) * (1 - rr)) * lump;
    put(1 + (i - 1) * SG + j, px, Math.max(0, y), pz, 0.7 + 0.3 * (1 - rr));
  }
  const at = (i, j) => (i === 0 ? 0 : 1 + (i - 1) * SG + (j % SG));
  for (let j = 0; j < SG; j++) ix.push(0, at(1, j + 1), at(1, j));
  for (let i = 1; i < RG; i++) for (let j = 0; j < SG; j++) ix.push(at(i, j), at(i + 1, j + 1), at(i + 1, j), at(i, j), at(i, j + 1), at(i + 1, j + 1));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2));
  g.setIndex(ix); g.computeVertexNormals();
  b.push({ e: false, vcol: true, ...o }, g.translate(x, 0, z));
}

/** A portable toilet: a 1.15 x 1.15 m cabin, white roof, door seam. */
export function toilet(b, p, x, z, ry = 0) {
  const f = local(b, x, z, ry), o = { p, e: false, a: 'drop' };
  f.box({ ...o, m: 'r_ptoilet' }, 1.15, 2.2, 1.15, 0, 0.1, 0); f.box({ ...o, m: 'r_white' }, 1.25, 0.1, 1.25, 0, 2.3, 0);
  f.box({ ...o, m: 'r_dark', s: false }, 0.7, 1.9, 0.03, 0, 0.15, 0.585); f.box({ ...o, m: 'r_dark', s: false }, 0.2, 0.2, 0.03, 0.15, 2.0, -0.585);
  b.contact(p, x, z, 1.5, 1.5, ry, 0.4);
}

// ---------- people and materials ----------
/** Two-bone IK: the joint (knee or elbow) between a and the target t for bones l1 and l2, bending toward `pole`. Returns [joint, reachable target]. */
function ik(a, t, l1, l2, pole) {
  let d = [t[0] - a[0], t[1] - a[1], t[2] - a[2]], D = Math.hypot(...d);
  const R = l1 + l2 - 0.005;
  if (D > R) { d = d.map((v) => (v * R) / D); D = R; t = a.map((v, i) => v + d[i]); }
  const u = d.map((v) => v / D), a1 = (l1 * l1 - l2 * l2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, l1 * l1 - a1 * a1));
  const dot = pole[0] * u[0] + pole[1] * u[1] + pole[2] * u[2], pv = pole.map((v, i) => v - u[i] * dot), pl = Math.hypot(...pv) || 1;
  return [a.map((v, i) => v + u[i] * a1 + (pv[i] / pl) * h), t];
}
/** A worker with joints (human proportions, 1.75 m): thighs and shins, upper arms and forearms bent at the knee and elbow, boots, a torso shirt under a
 *  slightly larger hi-vis vest shell, a head, and a hard hat (a dome with a 3 cm brim and a short peak). Three poses by seed k: standing (one leg
 *  0.15 m forward, elbows bent 15 to 30 degrees), carrying a board in both hands, kneeling and bending over the work. y: standing level. */
export function worker(b, p, x, z, ry, k = 0.3, tall = 1, y = 0) {
  const f = local(b, x, z, ry), o = { p, e: false, s: false, a: 'drop' }, pose = Math.floor(k * 100) % 3;
  const shirt = 'r_sh' + (1 + Math.floor(k * 4) % 4), legs = k < 0.5 ? 'r_jeans' : 'r_ppant', S = (v) => [v[0] * tall, y + v[1] * tall, v[2] * tall];
  const pt = (A, B, r, m, seg = 6) => b.pipe({ ...o, m }, f.P(...S(A)), f.P(...S(B)), r * tall, seg);
  // [hip height, hip z, torso pitch (rad, forward)], left and right ankle, left and right hand
  const T = [[0.93, 0, 0.04, [-0.1, 0.05, 0.075], [0.1, 0.05, -0.075], [-0.28, 0.9, 0.2], [0.28, 0.93, 0.0]],
    [0.93, 0, 0.1, [-0.1, 0.05, 0.1], [0.1, 0.05, -0.1], [-0.22, 1.03, 0.42], [0.22, 1.03, 0.42]],
    [0.55, -0.12, 0.75, [-0.1, 0.05, -0.6], [0.1, 0.05, 0.4], [-0.2, 0.5, 0.45], [0.22, 0.46, 0.4]]][pose];
  const [hy, hz, pitch, aL, aR, hL, hR] = T, tdir = [0, Math.cos(pitch), Math.sin(pitch)];
  for (const [sd, ank0] of [[-1, aL], [1, aR]]) {   // legs: thigh 0.43, shin 0.45
    const hip = [sd * 0.1, hy, hz];
    let knee, ank = ank0;
    if (pose === 2 && sd === -1) { knee = [-0.1, 0.07, hz + 0.12]; ank = [-0.1, 0.06, hz - 0.31]; } else [knee, ank] = ik(hip, ank0, 0.43, 0.45, [0, 0, 1]);
    pt(hip, knee, 0.075, legs); pt(knee, ank, 0.06, legs);
    b.box({ ...o, m: 'r_dark' }, 0.12 * tall, 0.08 * tall, 0.28 * tall, ...[f.P(...S([ank[0], 0, ank[2] + 0.06]))].flatMap((q) => [q[0], q[1] + 0, q[2]]), ry);   // boot
  }
  const hip = [0, hy + 0.02, hz], sh = hip.map((v, i) => v + tdir[i] * 0.5), neck = sh.map((v, i) => v + tdir[i] * 0.04);
  // torso: a taper from the hips (0.32 x 0.19) to the shoulders (0.40 x 0.21) leaning with the pitch; the vest is a shell 2 cm larger all round over its lower 0.1 to 0.47 m
  const taper = (m, t0, t1, g) => {
    const w = (t) => 0.32 + 0.16 * t, d = (t) => 0.19 + 0.04 * t, base = S(hip.map((v, i) => v + tdir[i] * t0)), q = f.P(...base), L = t1 - t0;
    b.frustum({ ...o, m }, (w(t0) + g) * tall, (d(t0) + g) * tall, (w(t1) + g) * tall, (d(t1) + g) * tall, L * Math.cos(pitch) * tall, q[0], base[1], q[2], ry, L * Math.sin(pitch) * tall);
  };
  taper(shirt, 0, 0.5, 0);
  taper(k > 0.5 ? 'r_vesto' : 'r_vest', 0.1, 0.47, 0.04);
  pt(sh, neck.map((v, i) => v + tdir[i] * 0.14), 0.05, 'r_skin', 6);   // neck
  for (const [sd, hand] of [[-1, hL], [1, hR]]) {   // arms: upper arm 0.3, forearm 0.27, elbows bent back
    const [el, hh] = ik([sd * 0.22, sh[1] - 0.04, sh[2]], hand, 0.3, 0.27, [sd * 0.4, -0.2, -1]);
    const sw = [sd * 0.22, sh[1] - 0.04, sh[2]];
    pt(sw, el, 0.05, shirt, 5); pt(el, hh, 0.042, 'r_skin', 5);
    b.ico({ ...o, m: 'r_skin' }, 0.045 * tall, ...f.P(...S(hh)), 0);
  }
  const hd = neck.map((v, i) => v + tdir[i] * 0.15 + (i === 2 ? 0.03 : 0));   // head, ahead of the shoulders when bending
  b.ico({ ...o, m: 'r_skin' }, 0.105 * tall, ...f.P(...S(hd)), 1);
  const hat = { ...o, m: k * 7 % 1 > 0.5 ? 'r_white' : 'r_yellow' }, hq = f.P(...S([hd[0], hd[1] + 0.05, hd[2]]));
  b.cyl(hat, 0.125 * tall, 0.05 * tall, hq[0], hq[1], hq[2], 'y', 10, 0.115 * tall);   // dome: two stacked tapers
  b.cyl(hat, 0.115 * tall, 0.06 * tall, hq[0], hq[1] + 0.05 * tall, hq[2], 'y', 10, 0.04 * tall);
  b.cyl(hat, 0.155 * tall, 0.02 * tall, hq[0], hq[1], hq[2], 'y', 10);   // brim, 3 cm wider than the dome
  const pk = f.P(...S([hd[0], hd[1] + 0.05, hd[2] + 0.14]));
  b.box(hat, 0.12 * tall, 0.02 * tall, 0.07 * tall, pk[0], pk[1], pk[2], ry);   // short peak
  if (pose === 1) {   // a 1.9 m board carried across the front at hip height in both hands
    b.strut({ ...o, m: 'r_ply' }, f.P(...S([-0.95, 1.03, 0.42])), f.P(...S([0.95, 1.03, 0.42])), 0.04, 0.16);
  }
  b.contact(p, x, z, 0.6, 0.45, ry, 0.25);
}
/** Workers at the listed spots: [x, z, ry, y?]. */
export function crew(b, p, list) { list.forEach(([x, z, ry, y = 0], i) => worker(b, p, x, z, ry, ((i * 0.37 + 0.11) % 1), 0.97 + 0.04 * (i % 3), y)); }

/** A pallet with a load. kind: rebar, joists, duct, pipe, drywall, glass, studs. ry turns it; the load runs along local x (2.4 or 6 m). */
export function pallet(b, p, x, z, ry, kind) {
  const f = local(b, x, z, ry), o = { p, e: false, a: 'drop' }, T = { ...o, m: 'r_ply' };
  const dunnage = (len, w) => { for (const lz of [-w / 2 + 0.1, 0, w / 2 - 0.1]) f.box(T, len, 0.12, 0.1, 0, 0, lz); };
  if (kind === 'rebar') { dunnage(6.2, 0.9); f.box({ ...o, m: 'r_oxide' }, 6, 0.38, 0.7, 0, 0.12, 0); f.box({ ...o, m: 'r_oxide' }, 6, 0.32, 0.6, 0, 0.5, 0); for (const lx of [-2, 0, 2]) f.box({ ...o, m: 'r_steel' }, 0.03, 0.74, 0.76, lx, 0.1, 0); }
  else if (kind === 'joists') { dunnage(7.5, 0.9); for (let i = 0; i < 3; i++) f.box({ ...o, m: 'r_prim' }, 7.2, 0.6, 0.12, 0, 0.12 + i * 0.0, -0.3 + i * 0.3); for (const lx of [-2.4, 2.4]) f.box({ ...o, m: 'r_steel' }, 0.03, 0.7, 0.9, lx, 0.1, 0); }
  else if (kind === 'duct') { for (const lx of [-1.0, 1.0]) f.box({ ...o, m: 'r_steel' }, 0.08, 0.5, 0.8, lx, 0, 0); f.box(T, 2.6, 0.1, 0.9, 0, 0.5, 0); f.box({ ...o, m: 'r_duct' }, 2.4, 0.5, 0.7, 0, 0.6, 0); f.box({ ...o, m: 'r_duct' }, 2.4, 0.4, 0.5, 0, 1.1, 0); }
  else if (kind === 'pipe') { dunnage(6.2, 0.9); for (let i = 0; i < 6; i++) f.pipe({ ...o, m: 'r_spr' }, [-3, 0.2 + 0.12 + (i % 2) * 0.0 + Math.floor(i / 3) * 0.2, -0.25 + (i % 3) * 0.25], [3, 0.32 + Math.floor(i / 3) * 0.2, -0.25 + (i % 3) * 0.25], 0.1, 6); }
  else if (kind === 'drywall') { f.box(T, 2.5, 0.14, 1.3, 0, 0, 0); f.box({ ...o, m: 'r_gyp' }, 2.44, 0.95, 1.22, 0, 0.14, 0); f.box({ ...o, m: 'r_gyp' }, 2.44, 0.55, 1.22, 0, 1.1, 0); f.box({ ...o, m: 'r_steel' }, 2.5, 0.03, 0.05, 0, 1.64, 0.2); }
  else if (kind === 'glass') { for (const lx of [-1.2, 0, 1.2]) { f.box(T, 0.12, 2.1, 1.0, lx, 0, 0); f.box({ ...o, m: 'r_glass' }, 0.04, 1.9, 0.9, lx + 0.07, 0.1, 0); } f.box(T, 3.6, 0.14, 1.1, 0, 0, 0); }
  else if (kind === 'studs') { f.box(T, 3.2, 0.12, 0.7, 0, 0, 0); f.box({ ...o, m: 'r_stud' }, 3.05, 0.6, 0.5, 0, 0.12, 0); }
}

// ---------- fences ----------
/** A site fence run (x0,z0)-(x1,z1): posts every 3 m with a dark-green privacy screen between them (opaque, as on real jobs) and a top rail. */
export function fence(b, p, x0, z0, x1, z1, h = 1.9) {
  const o = { p, e: false, s: false, a: 'fade' }, len = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(len / 3));
  b.wall({ ...o, m: 'r_screen' }, x0, z0, x1, z1, h - 0.1, 0.05, 0.05);
  for (let i = 0; i <= n; i++) b.cyl({ ...o, m: 'r_post', a: 'drop' }, 0.04, h, x0 + ((x1 - x0) * i) / n, 0, z0 + ((z1 - z0) * i) / n, 'y', 6);
  b.wall({ ...o, m: 'r_post', a: 'drop' }, x0, z0, x1, z1, 0.05, 0.05, h);
}

// ---------- storefronts and signs ----------
/** Bronze mullions on about a 1.5 m grid over a glass front (centred cx, width w, from y0, height h, the glass at depth z), a transom bar and a door pair at the middle. */
export function mullions(b, p, cx, w, y0, h, z, doorAt = cx) {
  const o = { p, m: 'r_frame', e: false, s: false }, n = Math.max(1, Math.round(w / 1.5)), tr = Math.min(2.4, h - 0.5);
  for (let i = 0; i <= n; i++) b.box(o, 0.07, h, 0.12, cx - w / 2 + (w * i) / n, y0, z + 0.06);
  b.box(o, w, 0.07, 0.12, cx, y0 + tr, z + 0.06); b.box(o, w, 0.08, 0.12, cx, y0, z + 0.06);
  b.box({ ...o, m: 'r_dark' }, 1.9, 0.12, 0.2, doorAt, y0 + tr - 0.12, z + 0.1);   // door header
  for (const sx of [-1, 1]) b.box(o, 0.05, tr - 0.1, 0.1, doorAt + sx * 0.97, y0 + 0.04, z + 0.14);   // door stiles
  b.box(o, 0.05, tr - 0.1, 0.1, doorAt, y0 + 0.04, z + 0.14);
}
/** A blank sign band set back 5 cm in a 10 cm frame, with a dark raceway line underneath: it casts a contact line, not a flat sticker. */
export function signBand(b, p, cx, y, w, h, z, panel = 'r_sign', a = 'drop', text = false) {
  const o = { p, e: false, s: false, a }, f = { ...o, m: 'r_frame', s: true };
  b.box({ ...o, m: panel, s: true }, w, h, 0.05, cx, y, z);
  b.box(f, w + 0.2, 0.1, 0.14, cx, y + h, z); b.box(f, w + 0.2, 0.1, 0.14, cx, y - 0.1, z);
  for (const sx of [-1, 1]) b.box(f, 0.1, h + 0.2, 0.14, cx + sx * (w / 2 + 0.05), y - 0.1, z);
  b.box({ ...o, m: 'r_dark' }, w * 0.8, 0.1, 0.16, cx, y - 0.24, z - 0.02);   // raceway
  if (text) {   // generic channel-letter blocks (a wordmark stand-in: no name, no logo): cream bars of varying width on the panel
    let x = cx - w * 0.34;
    for (let i = 0; i < 9 && x < cx + w * 0.34 - 0.2; i++) {
      const lw = (0.22 + 0.12 * ((i * 5) % 4)) * (h / 1.0) + 0.1;
      b.box({ ...o, m: 'r_white' }, lw, h * 0.46, 0.04, x + lw / 2, y + h * 0.27, z + 0.04);
      if (i % 3 === 1) b.box({ ...o, m: panel }, lw * 0.4, h * 0.16, 0.05, x + lw / 2, y + h * 0.42, z + 0.045);   // counter of the letter
      x += lw + 0.1 * (h / 1.0 + 0.5);
    }
  }
}

// ---------- demolition ----------
/** A 30-yard roll-off container (6.7 x 2.4 x 1.8 m) on skid rails, ribbed sides, with a heap of debris showing over the rim; long axis along local x. */
export function rolloff(b, p, x, z, ry = 0, fill = true) {
  const f = local(b, x, z, ry), o = { p, e: false, a: 'drop' }, K = { ...o, m: 'r_dark', s: false };
  for (const sz of [-0.9, 0.9]) f.box(K, 7.0, 0.14, 0.18, 0, 0, sz);   // skid rails
  f.box({ ...o, m: 'r_cont' }, 6.7, 1.65, 2.4, 0, 0.14, 0);
  for (let i = 0; i < 8; i++) f.box(K, 0.08, 1.7, 2.5, -2.85 + i * 0.82, 0.14, 0);   // ribs
  f.box(K, 6.8, 0.08, 2.5, 0, 1.76, 0);   // rim
  if (fill) { f.box({ ...o, m: 'r_gravel' }, 6.0, 0.45, 2.0, 0, 1.8, 0); for (let i = 0; i < 5; i++) f.box({ ...o, m: 'r_ply' }, 1.5 + (i % 3) * 0.5, 0.06, 0.12, -2 + i * 1.0, 2.2 + (i % 2) * 0.1, -0.5 + (i % 3) * 0.5, 0.3 * i); }
  b.contact(p, x, z, 7.4, 3.0, ry, 0.6);
}
/** Plywood boarding over an opening (x0..x1, y0..y1) at depth z: 4 x 8 ft sheets with 2 cm gaps, furring across the joints. */
export function board(b, p, x0, x1, y0, y1, z) {
  const o = { p, e: false, a: 'drop' };
  for (let x = x0; x < x1 - 0.01; x += 1.22) for (let y = y0; y < y1 - 0.01; y += 2.44) {
    const w = Math.min(1.22, x1 - x), h = Math.min(2.44, y1 - y);
    b.box({ ...o, m: 'r_ply' }, w - 0.02, h - 0.02, 0.05, x + w / 2, y, z);
  }
  for (const y of [y0 + 2.44 - 0.05, y0 + 0.1]) b.box({ ...o, m: 'r_wood', s: false }, x1 - x0, 0.09, 0.03, (x0 + x1) / 2, y, z + 0.04);
}
