// E. "Sunnyside, NY": a realistic model of a real job, as built (no phases), the HQ's method (T4; spec docs/research/store-refs/
// sunnyside-ny.md). An urban street-front store in a long red-brick retail block: brick base and piers, black-framed window
// ribbons with a clerestory row, a dark metal band, smooth red upper wall, a white corner pier and a white stucco entry bay
// with an arched transom. Sizes are ESTIMATES read off the job photos (no plan, no map: D24). Generic sign box only, no
// name or logo on the building. Street, sidewalks and the neighbours are plain massing.
// Local frame (metres): the storefront faces +z on z = 0, the store spans x -30..30, z -45..0; sidewalk z 0..5, street z 5..17.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng } from './common.js';
import { REMAP, KEEP_UV, RIG, FOG, makeMaterials, foot, person } from './retail.js';
import { asphaltTex, brickTex, std } from '../real.js';

const lazy = (f) => { let v; return () => (v ||= f()); };
const groundTex = lazy(() => { const t = asphaltTex({ base: '#6f6e6a', m: 12, S: 512, cracks: 2, patches: 2, blotches: 10, seed: 91 }).map; t.repeat.set(1400 / 12, 1400 / 12); t.needsUpdate = true; return t; });

// orbit view from across the street, front-right (as the photos p5-1 / p5-3 look along the frontage)
const T0 = [6, 3, -6], AZ = (27 * Math.PI) / 180, EL = (18 * Math.PI) / 180, DIST = 84;
export const config = {
  realistic: true,
  asBuilt: true,
  target: T0,
  cam: [T0[0] + Math.sin(AZ) * Math.cos(EL) * DIST, T0[1] + Math.sin(EL) * DIST, T0[2] + Math.cos(AZ) * Math.cos(EL) * DIST],
  fitW: 36,
  fitTilt: 0.2,
  minD: 14,
  maxD: 190,
  spin: 1,
  walk: { x: 22, z: 11, yaw: 0 },
  bounds: [-80, 80, -80, 45],
  shadow: { r: 80, cx: 0, cz: -8 },
  rig: { ...RIG, paint: 0.85 },
  fog: FOG,
  ground: () => ({ map: groundTex() }),
};

const red2 = lazy(() => brickTex({ base: '#8f6a55', seed: 63 }));   // the neighbours' buff-brown brick
const tex = (t, rough, bump, tint = '#ffffff') => () => { const m = std(tint, rough, 0); m.map = t().map; m.bumpMap = t().bump; m.bumpScale = bump; m.userData.color = tint; return m; };
export const materials = {
  ...makeMaterials({ panel: '#a24c43', trim: '#3a3d42', eifs: '#e9e8e3', accent: '#1f64c8', brick: '#a5534a', nbr: '#b7aa98', topY: 10.3 }),
  r_brick2: tex(red2, 0.9, 1.0),
  r_glassG: () => { const m = new THREE.MeshPhysicalMaterial({ color: '#2f5a50', roughness: 0.06, metalness: 0, envMapIntensity: 1.5, ior: 1.5, reflectivity: 0.5 }); m.userData.color = '#2f5a50'; return m; },
  r_black: () => { const m = std('#17181a', 0.5, 0.4); m.userData.color = '#17181a'; return m; },
  r_signB: () => { const m = std('#1f64c8', 0.45, 0.1); m.userData.color = '#1f64c8'; return m; },
  r_cap: () => { const m = std('#b26a5e', 0.8, 0); m.userData.color = '#b26a5e'; return m; },
  r_poster: () => { const m = std('#2a6fd0', 0.7, 0); m.userData.color = '#2a6fd0'; return m; },
  r_posterO: () => { const m = std('#e8741e', 0.7, 0); m.userData.color = '#e8741e'; return m; },
  r_roofN: () => { const m = std('#8b8a86', 0.85, 0); m.userData.color = '#8b8a86'; m.userData.snow = '#e4eaf0'; return m; },   // grey tar roofs round about
  r_green: () => { const m = std('#2f6b3c', 0.5, 0.3); m.userData.color = '#2f6b3c'; return m; },
};

/** A flat plate with an arched top (a segmental arch rising `rise` over width w) or its inverse (a lintel with an arched underside),
 *  extruded `t` deep toward +z from z0. Returns an indexed geometry without UVs, like the kit's boxes. */
function archPlate(cx, w, y0, y1, rise, t, z0, under = false) {
  const s = new THREE.Shape(), hw = w / 2, n = 16;
  const R = (hw * hw + rise * rise) / (2 * rise), yc = (under ? y0 : y1 - rise) + rise - R;   // circle through the springs and the crown
  const arc = (i) => { const x = -hw + (w * i) / n; return [x, yc + Math.sqrt(R * R - x * x)]; };
  if (!under) {   // glass: square bottom, arched top
    s.moveTo(-hw, y0); s.lineTo(hw, y0);
    for (let i = n; i >= 0; i--) s.lineTo(...arc(i));
  } else {        // lintel - square top, arched bottom
    s.moveTo(-hw, y1); s.lineTo(-hw, y0);
    for (let i = 0; i <= n; i++) s.lineTo(...arc(i));
    s.lineTo(hw, y1);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 1 });
  g.deleteAttribute('uv');
  g.translate(cx, 0, z0);
  return { g: mergeVertices(g), top: (x) => { const k = x - cx; return Math.abs(k) >= hw ? y1 - rise : yc + Math.sqrt(R * R - k * k); } };
}

export function build(b) {
  const p = 0, r = rng(23);
  b.remap = { ...REMAP, wall: 'r_white', glass: 'r_glass' };
  for (const k of KEEP_UV) b.keepUV.add(k);
  b.hero = [[34, 48]];
  b.cams = [config.cam, [22, 1.7, 11], [-31, 1.6, 4.6]];
  const o = (m, x = {}) => ({ p, m, e: false, ...x });
  const S = { s: false };
  const roof = (cx, cz, w, d, y) => {   // grey membrane inside a dark coping (the neighbours: only the store has the white roof)
    b.box(o('r_roofN', S), w - 0.4, 0.05, d - 0.4, cx, y, cz);
    for (const [bw, bd, bx, bz] of [[w + 0.1, 0.35, cx, cz - d / 2], [w + 0.1, 0.35, cx, cz + d / 2], [0.35, d, cx - w / 2, cz], [0.35, d, cx + w / 2, cz]]) b.box(o('r_trim', S), bw, 0.4, bd, bx, y - 0.1, bz);
  };

  // ===== store (x -30..30, z -45..0) =====
  const X0 = -30, X1 = 30, Z0 = -45, H = 9.4, PAR = 10.3;
  b.box(o('r_panel', { solid: true }), X1 - X0, H, -Z0, 0, 0, Z0 / 2);                  // smooth red masonry shell
  for (const [w, d, x, z] of [[X1 - X0, 0.35, 0, -0.18], [X1 - X0, 0.35, 0, Z0 + 0.18], [0.35, -Z0, X0 + 0.18, Z0 / 2], [0.35, -Z0, X1 - 0.18, Z0 / 2]]) {
    b.box(o('r_panel'), w, PAR - H, d, x, H, z);                                         // parapet
    b.box(o('r_trim', S), w + 0.1, 0.12, d + 0.14, x, PAR, z);                            // dark metal coping
  }
  b.box(o('r_tpo', S), X1 - X0 - 0.7, 0.06, -Z0 - 0.7, 0, H, Z0 / 2);                     // white single-ply roof
  for (const z of [-12, -26]) for (const x of [-19, -7, 5, 17]) b.rtuUnit({ p, e: false }, x + (z === -26 ? 3 : 0), H + 0.06, z, 2.8, 1.7, 1.3, Math.PI / 2);
  b.box(o('r_duct', S), 1.2, 1.4, 1.2, -26, H, -38);                                     // roof hatch / stair bulkhead
  b.box(o('r_panel'), 3.2, 2.6, 3.4, 24, H, -36);                                        // elevator / stair penthouse

  // ---- facade, brick zone (y 0..4.4) with window groups ----
  const BR = o('r_brick'), Z = 0.22;                                                      // brick skin proud of the shell
  const groups = [[-27.6, -18.7], [-17.8, -8.9], [-8.0, 0.9], [1.8, 10.7], [11.6, 15.2]];   // window openings (x) between brick piers
  const WY0 = 1.15, WT = 3.3, WY1 = 4.15, BAND = 4.4;
  b.box(BR, 46, WY0, Z, -6.5, 0, Z / 2);                                                  // base course under the windows
  b.box(o('r_cap', S), 46, 0.1, Z + 0.16, -6.5, WY0 - 0.06, Z / 2 + 0.04);              // bullnose sill cap
  b.box(o('r_brick', { tint: '#7d3e37' }), 46, 0.35, Z + 0.04, -6.5, 0, Z / 2);         // darker soldier course at the sidewalk
  b.box(BR, 46, BAND - WY1, Z, -6.5, WY1, Z / 2);                                         // brick over the clerestory
  let px = -29.5;
  for (const [a, c] of groups) { b.box(BR, a - px, WY1 - WY0, Z, (a + px) / 2, WY0, Z / 2); px = c; }
  b.box(BR, 16.4 - px, WY1 - WY0, Z, (16.4 + px) / 2, WY0, Z / 2);
  b.box(o('r_black', S), 46, 0.26, 0.42, -6.5, BAND, 0.2);                               // dark metal band over the windows
  for (const [a, c] of groups) {
    const w = c - a, cx = (a + c) / 2;
    b.box(o('r_glass'), w, WY1 - WY0, 0.06, cx, WY0, 0.05);
    const F = o('r_black', S), big = Math.max(1, Math.round(w / 2.9)), small = Math.max(1, Math.round(w / 1.1));
    b.box(F, w, 0.09, 0.14, cx, WY0, 0.12); b.box(F, w, 0.09, 0.14, cx, WY1 - 0.09, 0.12); b.box(F, w, 0.08, 0.14, cx, WT, 0.12);
    for (let i = 0; i <= big; i++) b.box(F, 0.09, WT - WY0, 0.14, a + (w * i) / big, WY0, 0.12);
    for (let i = 0; i <= small; i++) b.box(F, 0.06, WY1 - WT, 0.12, a + (w * i) / small, WT, 0.12);
    // window posters inside the glass (flat colour panels, no names): a few blue, one orange
    if (w > 5) for (let i = 0; i < 2; i++) { const qx = a + w * (0.25 + 0.5 * i) + (r() - 0.5) * 0.6; b.box(o(i && r() < 0.4 ? 'r_posterO' : 'r_poster', S), 1.05, 1.25, 0.02, qx, 1.75, 0.09); }
  }
  foot(b, p, X0, 0.4, 16.4, 0.4, 0, 1, 1.2);

  // ---- white corner pier (x -31..-29) with the fire-department connection and a camera ----
  const W = o('r_eifs');
  b.box(W, 2.1, PAR + 0.25, 0.9, -30.05, 0, 0.25);
  b.box(W, 2.3, 1.6, 1.0, -30.05, 0, 0.3);                                                // wider base with a ledge
  b.box(o('r_trim', S), 2.2, 0.08, 1.0, -30.05, PAR + 0.25, 0.25);
  b.box(o('r_black', S), 0.55, 0.32, 0.04, -29.7, 0.55, 0.81);                            // FDC plate
  for (const dx of [-0.12, 0.12]) b.cyl(o('r_green', S), 0.06, 0.1, -29.7 + dx, 0.65, 0.88, 'z', 8);
  b.box(o('r_white', S), 0.5, 0.35, 0.02, -29.2, 1.9, 0.81);                              // sprinkler sign
  b.box(o('r_white', S), 0.36, 0.14, 0.18, -28.75, 3.6, 0.32);                            // security camera on an arm
  b.box(o('r_white', S), 0.36, 0.5, 0.02, -27.6, 1.8, 0.24);                              // "fire dept connection" sign on the brick

  // ---- entry bay (x 16.4..29.6): white stucco surround, arched transom, storefront ----
  const E0 = 16.4, E1 = 29.6, EC = (E0 + E1) / 2, PW = 1.25, TOP = 11.3, SF = 4.7, SPR = 9.0, RISE = 1.1;
  for (const x of [E0 + PW / 2, E1 - PW / 2]) b.box(W, PW, TOP, 0.75, x, 0, 0.3);          // pilasters, proud of the wall
  const iw = E1 - E0 - 2 * PW;
  const lintel = archPlate(EC, iw, SPR, TOP, RISE, 0.55, 0.05, true);
  b.push(W, lintel.g);                                                                    // head with an arched underside
  b.box(W, E1 - E0 + 0.3, 0.3, 0.85, EC, TOP - 0.3, 0.32);                                // cap moulding
  b.box(W, iw, 0.55, 0.6, EC, SF - 0.05, 0.3);                                            // ledge over the storefront
  const glass = archPlate(EC, iw, SF + 0.5, SPR + RISE, RISE, 0.06, 0.02);
  b.push(o('r_glassG'), glass.g);
  const F = o('r_black', S), cols = 12;
  for (let i = 0; i <= cols; i++) { const x = EC - iw / 2 + (iw * i) / cols; b.box(F, 0.1, glass.top(x) - SF - 0.5, 0.12, x, SF + 0.5, 0.1); }
  for (const y of [6.1, 7.2, 8.3, 9.3]) b.box(F, iw * (y > 9 ? 0.78 : 1), 0.08, 0.12, EC, y, 0.1);
  // generic sign box over the transom (plain blue, no name, no logo), with its raceway
  b.box(o('r_signB', { s: true }), 6.2, 1.8, 0.22, EC, 6.6, 0.25);
  b.box(o('r_black', S), 5.2, 0.14, 0.16, EC, 6.42, 0.2);
  // storefront (y 0..4.65): brick returns at the sides, black aluminium, two pairs of doors, transom lights
  const sx0 = E0 + PW, sx1 = E1 - PW;
  b.box(o('r_brick'), 0.9, SF, 0.5, sx0 + 0.45, 0, 0.25); b.box(o('r_brick'), 0.9, SF, 0.5, sx1 - 0.45, 0, 0.25);
  const g0 = sx0 + 0.9, g1 = sx1 - 0.9, gw = g1 - g0;
  b.box(o('r_glass'), gw, SF - 0.15, 0.06, EC, 0.15, 0.1);
  b.box(F, gw, 0.15, 0.2, EC, 0, 0.12);
  b.box(F, gw, 0.12, 0.16, EC, 2.6, 0.15); b.box(F, gw, 0.12, 0.16, EC, SF - 0.12, 0.15);
  const mx = 6;
  for (let i = 0; i <= mx; i++) b.box(F, 0.1, SF, 0.16, g0 + (gw * i) / mx, 0, 0.15);
  for (const dx of [-1.1, 1.1]) {   // door pairs: push bars and a dark mat
    for (const sd of [-0.45, 0.45]) b.box(o('r_rim', S), 0.6, 0.04, 0.05, EC + dx + sd, 1.05, 0.22);
    b.box(F, 0.05, 2.45, 0.14, EC + dx, 0.15, 0.17);
  }
  for (const qx of [g0 + 0.9, g1 - 1.0]) b.box(o('r_poster', S), 1.2, 1.6, 0.02, qx, 0.7, 0.14);   // window posters (no names)
  b.box(o('r_white', S), 0.36, 0.14, 0.18, sx1 - 0.2, SF - 0.6, 0.6);                    // camera at the door
  // brick from the bay to the party wall, and the store's own short end of the frontage
  b.box(BR, X1 - E1 + 0.4, BAND, Z, (E1 + X1) / 2 + 0.2, 0, Z / 2);
  foot(b, p, E0, 0.75, E1, 0.75, 0, 1, 1.2);

  // ===== neighbours (plain massing, no signs) =====
  // west: the same brick block continues (other tenants): brick base, dark glazing, red upper wall, lower parapet
  b.box(o('r_panel', { solid: true }), 32, 8.6, 45, -47.2, 0, -22.5);
  b.box(BR, 32, 4.2, Z, -47.2, 0, Z / 2);
  for (const [a, c] of [[-61, -52], [-50.5, -41.5], [-40, -32.4]]) {
    b.box(o('r_glass'), c - a, 2.6, 0.06, (a + c) / 2, 1.0, Z + 0.03);
    b.box(o('r_black', S), c - a, 0.1, 0.12, (a + c) / 2, 3.6, Z + 0.06);
    for (let i = 0; i <= 3; i++) b.box(o('r_black', S), 0.08, 2.6, 0.12, a + ((c - a) * i) / 3, 1.0, Z + 0.06);
  }
  b.box(o('r_black', S), 32, 0.22, 0.38, -47.2, 4.2, 0.18);
  roof(-47.2, -22.5, 32, 45, 8.6);
  foot(b, p, -63.2, 0.3, -31.1, 0.3, 0, 1, 1.2);
  // east: a four-storey apartment block over shops (buff brick, punched windows), set on the corner of the side street
  const AX0 = 30.2, AX1 = 58, AH = 14.2;
  b.box(o('r_brick2', { solid: true }), AX1 - AX0, AH, 40, (AX0 + AX1) / 2, 0, -20);
  roof((AX0 + AX1) / 2, -20, AX1 - AX0, 40, AH);
  for (let fl = 0; fl < 3; fl++) for (let i = 0; i < 9; i++) {
    const x = AX0 + 1.8 + i * 3.05, y = 4.9 + fl * 3.1;
    b.box(o('r_glass'), 1.2, 1.6, 0.06, x, y, 0.02);
    b.box(o('r_conc', S), 1.4, 0.1, 0.16, x, y - 0.1, 0.06);                               // stone sills
    if (fl === 0) b.box(o('r_glass'), 0.06, 1.6, 1.2, AX1 + 0.02, y, -4 - i * 3.6);      // side-street windows
  }
  b.box(o('r_glass'), AX1 - AX0 - 2, 3.0, 0.06, (AX0 + AX1) / 2 + 0.4, 0.4, 0.04);       // ground-floor shop glass
  b.box(o('r_black', S), AX1 - AX0, 0.5, 0.25, (AX0 + AX1) / 2, 3.6, 0.12);
  foot(b, p, AX0, 0.2, AX1, 0.2, 0, 1, 1.2);
  // the block behind (rooftops seen over the store), the far side of the street at the ends only (the orbit looks across it), and the
  // city round about as plain low blocks out to the haze (no open plain at the horizon)
  b.box(o('r_brick2'), 120, 7, 24, -4, 0, -60); roof(-4, -60, 120, 24, 7);
  for (const [x, w, h, m] of [[-62, 24, 11, 'r_brick2'], [-36, 26, 4.6, 'r_nbr'], [-9, 26, 4.2, 'r_brick2'], [17, 24, 4.6, 'r_nbr'], [41, 22, 4.4, 'r_brick2']]) {
    b.box(o(m), w, h, 16, x, 0, 30); roof(x, 30, w, 16, h);   // one-storey shops opposite (low: the orbit looks over them), a taller corner block
    if (h > 6) for (let i = 0; i < Math.floor(w / 3); i++) for (let fl = 1; fl < Math.floor((h - 1) / 3.2); fl++) b.box(o('r_glass'), 1.1, 1.5, 0.06, x - w / 2 + 1.5 + i * 3, 1.2 + fl * 3.2, 21.97);
    b.box(o('r_glass'), w - 3, 2.6, 0.06, x, 0.5, 21.97);
    b.box(o('r_black', S), w, 0.6, 0.2, x, 3.3, 21.95);
  }
  for (let i = 0; i < 70; i++) {
    const a = r() * Math.PI * 2, d = 95 + r() * 170, x = Math.cos(a) * d, z = Math.sin(a) * d - 10, w = 18 + r() * 26, dd = 14 + r() * 22, h = 6 + r() * r() * 22;
    if (z > 20 && Math.abs(x) < 40) continue;   // keep the view over the street open
    b.box(o(r() < 0.5 ? 'r_brick2' : 'r_nbr', S), w, h, dd, x, 0, z, Math.round(r()) * 0.02);
    b.box(o(r() < 0.6 ? 'r_roofN' : 'r_tpo', S), w - 0.3, 0.05, dd - 0.3, x, h, z);
  }
  // ===== street: sidewalks, kerbs, roadway, side street =====
  b.box(o('r_conc', S), 141, 0.15, 5, -9.5, 0, 2.5);                                     // sidewalk with saw-cut joints (to the side street)
  b.box(o('r_conc', S), 141, 0.15, 4, -9.5, 0, 20);
  b.box(o('r_cast', S), 141, 0.18, 0.25, -9.5, 0, 5.0);                                  // kerbs
  b.box(o('r_cast', S), 141, 0.18, 0.25, -9.5, 0, 18);
  b.box(o('r_asphR', S), 160, 0.04, 13, 0, 0, 11.5);                                      // one-way roadway
  b.box(o('r_asphR', S), 12, 0.04, 75, 67, 0, -32.5);                                     // side street
  b.box(o('r_conc', S), 3, 0.15, 45, 59.5, 0, -20);                                      // its sidewalk along the apartments
  b.box(o('r_cast', S), 0.25, 0.18, 45, 61, 0, -20);
  for (let i = 0; i < 10; i++) b.box(o('r_white', S), 0.55, 0.01, 3.2, 61.9 + i * 1.15, 0.045, 2.5);   // crosswalk over the side street
  b.box(o('r_white', S), 60, 0.01, 0.12, -4, 0.045, 7.6);                                 // parking lane line

  // street trees in steel-edged pits every 9 m (summer crowns), the post box, the street kiosk, poles, cars, people
  for (const x of [-56, -47, -38, -25, -16, -7, 2, 11, 34, 43, 52]) {
    b.box(o('r_dirt', S), 1.3, 0.16, 1.3, x, 0, 3.6);
    b.box(o('r_steel', S), 1.4, 0.17, 0.06, x, 0, 2.93); b.box(o('r_steel', S), 1.4, 0.17, 0.06, x, 0, 4.27);
    b.tree({ p }, x, 3.6, 9.5, 'deciduous');
  }
  b.box(o('r_red', S), 0.55, 1.1, 0.5, 14.2, 0.15, 4.0); b.cyl(o('r_red', S), 0.275, 0.5, 14.2, 1.25, 4.0, 'z', 10);   // newspaper / post box
  b.box(o('r_steel'), 0.95, 2.9, 0.32, -11.5, 0.15, 4.3);                                 // street kiosk with screens both sides (blank)
  for (const dz of [-0.17, 0.17]) b.box(o('r_glass', S), 0.75, 1.5, 0.02, -11.5, 1.2, 4.3 + dz);
  for (const [x, z] of [[-20.5, 4.55], [27, 4.55], [57.8, 4.55]]) {   // sign poles (blank plates)
    b.cyl(o('r_post', S), 0.04, 3.2, x, 0.15, z, 'y', 6);
    b.box(o('r_white'), 0.6, 0.45, 0.03, x, 2.6, z + 0.05);
  }
  for (const x of [-44, -8, 31]) {   // street lights: a tall grey pole at the kerb with a cobra head over the roadway
    b.cyl(o('r_steel'), 0.11, 8.6, x, 0.15, 4.65, 'y', 8, 0.07);
    b.strut(o('r_steel', S), [x, 8.4, 4.65], [x, 8.9, 6.6], 0.08);
    b.box(o('r_steel', S), 0.45, 0.18, 0.95, x, 8.75, 7.0);
    b.box(o('r_lamp', S), 0.32, 0.03, 0.7, x, 8.72, 7.0);
  }
  b.cyl(o('r_red', S), 0.14, 0.7, 30.6, 0.15, 4.5, 'y', 8);                               // hydrant
  const paints = ['carSilver', 'wall', 'carDark', 'carBlue', 'carSilver', 'carDark', 'carRed', 'wall', 'carSilver'];
  let ci = 0;
  for (const x of [-52, -45.6, -39, -24, -17.6, 3.5, 9.8, 36, 42.5, 49]) b.carReal({ p }, x, 6.4, Math.PI / 2, paints[ci++ % paints.length], undefined, 1);
  for (const x of [-30, -6, 20, 40]) b.carReal({ p }, x, 16.4, Math.PI / 2, paints[ci++ % paints.length], undefined, 1);
  for (const x of [-60, 6]) b.carReal({ p }, x, 11.5, Math.PI / 2, paints[ci++ % paints.length], undefined, 1);   // traffic
  [[-22, 1.8, 0.3], [-4, 3.2, 3.4], [8.5, 1.6, 1.6], [21.8, 2.4, 3.0], [23.4, 2.0, 2.9], [38, 2.6, -1.5], [-36, 2.2, 1.7]]
    .forEach(([x, z, ry], i) => person(b, p, x, z, ry, (i * 0.37 + 0.11) % 1, 1, 0.15));
}
