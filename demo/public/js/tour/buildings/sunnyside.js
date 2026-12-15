// E. "Sunnyside, NY": a realistic model of a real job, as built (no phases), the HQ's method (T4; spec docs/research/store-refs/
// sunnyside-ny.md). An urban street-front store in a long red retail block: ground-face block base, black-framed window
// runs with a clerestory row between white piers, a charcoal head band, a red upper wall with a maroon top, a white corner pier and a white stucco entry bay
// with an arched transom. Sizes are ESTIMATES read off the job photos (no plan, no map: D24). Generic sign box only, no
// name or logo on the building. Street, sidewalks and the neighbours are plain massing.
// Local frame (metres): the storefront faces +z on z = 0, the store spans x -30..30, z -45..0; sidewalk z 0..5, main road z 5..28.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng } from './common.js';
import { REMAP, KEEP_UV, RIG, FOG, makeMaterials, foot, person, shrub, entryGlow, ground as lawn } from './retail.js';
import { brickTex, blockTex, membraneTex, weather, std, drain } from '../real.js';

const lazy = (f) => { let v; return () => (v ||= f()); };
const roofTex = lazy(() => membraneTex('#8b8a86', 29));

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
  ground: lawn,   // r6 ad-2 item 3: the retail clear-day lawn beyond the block (was a grey asphalt slab to the horizon)
};

const red2 = lazy(() => brickTex({ base: '#8f6a55', seed: 63 }));   // the neighbours' buff-brown brick
// C28: the store's base is red ground-face block (0.4 x 0.2 m, running bond, light mortar), not brick. The 512 px canvases are
// resampled to 448 px so the block set takes less texture memory than the brick set it replaces (576 x 384); 280 px/m is plenty.
const shrink = (t) => { const c = document.createElement('canvas'); c.width = c.height = 448; c.getContext('2d').drawImage(t.image, 0, 0, 448, 448); t.image = c; };
const gface = lazy(() => { const t = blockTex('#9a645c', 9, '#c4b8ab'); shrink(t.map); shrink(t.bump); return t; });
// r6 t4b: the city round about had blank walls (toy blocks). A facade tile in code: two bays by two floors (6 x 6.4 m) of punched
// windows with sills and lintels, sky-tinted glass, some blinds and lit rooms; white base, tinted per material. UVs are metres.
const facadeTex = lazy(() => {
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d'), rnd = rng(77), k = S / 6.4;
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 900; i++) { x.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.08)'; x.fillRect(rnd() * S, rnd() * S, 2, 2); }
  for (let fl = 0; fl < 2; fl++) for (let bay = 0; bay < 2; bay++) {
    const wx = (bay * 3 + 0.9) * k, wy = S - (fl * 3.2 + 2.6) * k, ww = 1.2 * k, wh = 1.6 * k;   // canvas y runs down; v = metres up
    x.fillStyle = 'rgba(0,0,0,0.22)'; x.fillRect(wx - 0.1 * k, wy - 0.18 * k, ww + 0.2 * k, 0.14 * k);   // lintel
    x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(wx - 0.12 * k, wy + wh, ww + 0.24 * k, 0.1 * k);   // stone sill
    const g = x.createLinearGradient(0, wy, 0, wy + wh), lit = rnd() < 0.2;
    g.addColorStop(0, lit ? '#8a8270' : '#5d6f80'); g.addColorStop(1, lit ? '#4b4436' : '#1f2730');
    x.fillStyle = g; x.fillRect(wx, wy, ww, wh);
    if (rnd() < 0.4) { x.fillStyle = 'rgba(225,220,205,0.85)'; x.fillRect(wx, wy, ww, wh * (0.25 + rnd() * 0.5)); }   // blinds
    x.fillStyle = 'rgba(30,30,30,0.9)'; x.fillRect(wx + ww / 2 - 1, wy, 2, wh); x.fillRect(wx, wy + wh * 0.55, ww, 2);   // sash bars
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.repeat.set(1 / 6, 1 / 6.4);
  return t;
});
// r9 M7: the window pattern fades toward the wall's mean tone as it gets small on screen (from 8 px a window down to 3 px, by the UV
// derivative, so far blocks and walls seen edge-on go quiet): tiny dark windows crawling over pale walls were the worst shimmer on any model
const facade = (tint) => () => {
  const m = std(tint, 0.9, 0); m.map = facadeTex(); m.userData.color = tint;
  m.customProgramCacheKey = () => 'facadefade';
  m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', 'vec4 fc = texture2D(map, vMapUv); vec2 fw = fwidth(vMapUv); fc.rgb = mix(fc.rgb, vec3(0.8), 0.86 * smoothstep(0.02, 0.06, max(fw.x, fw.y))); diffuseColor *= fc;'); };
  return m;
};
const tex = (t, rough, bump, tint = '#ffffff') => () => { const m = std(tint, rough, 0); m.map = t().map; m.bumpMap = t().bump; m.bumpScale = bump; m.userData.color = tint; return m; };
export const materials = {
  ...makeMaterials({ panel: '#a24c43', trim: '#3a3d42', eifs: '#e9e8e3', accent: '#1f64c8', brick: '#a5534a', nbr: '#b7aa98', topY: 10.3 }),
  r_brick: () => weather(tex(gface, 0.9, 1.0)(), { topY: 10.3, base: 0.36, baseH: 0.7, band: 0.1, streak: 0.12 }),   // same weather numbers as makeMaterials' walls: same program
  r_brick2: tex(red2, 0.9, 1.0),
  r_maroon: () => { const m = std('#5e3230', 0.85, 0); m.userData.color = '#5e3230'; return m; },   // C29: the maroon top of the upper wall (E only)
  r_glassG: () => { const m = new THREE.MeshPhysicalMaterial({ color: '#4a5f58', roughness: 0.06, metalness: 0, envMapIntensity: 1.5, ior: 1.5, reflectivity: 0.5 }); m.userData.color = '#4a5f58'; return m; },   // C32: grey-green, not emerald
  r_black: () => { const m = std('#17181a', 0.5, 0.4); m.userData.color = '#17181a'; return m; },
  r_signB: () => { const m = std('#1f64c8', 0.45, 0.1); m.userData.color = '#1f64c8'; return m; },
  r_cap: () => { const m = std('#b26a5e', 0.8, 0); m.userData.color = '#b26a5e'; return m; },
  r_poster: () => { const m = std('#2a6fd0', 0.7, 0); m.userData.color = '#2a6fd0'; return m; },
  r_posterO: () => { const m = std('#e8741e', 0.7, 0); m.userData.color = '#e8741e'; return m; },
  r_roofN: () => { const t = roofTex(), m = std('#ffffff', 0.85, 0); m.map = t.map; m.bumpMap = t.bump; m.bumpScale = 0.4; m.userData.color = '#ffffff'; m.userData.snow = '#e4eaf0'; return m; },   // grey tar roofs round about (textured: patches, seams)   // grey tar roofs round about
  r_facA: facade('#b89a7a'), r_facB: facade('#9a6450'), r_facC: facade('#cdc6b6'), r_facD: facade('#8e8a84'),
  // store glass you can see into (r6 t4b: the flat dark glass): a blended, sky-reflecting pane over a lit sales floor 2.5 m deep
  r_glassS: () => { const m = new THREE.MeshPhysicalMaterial({ color: '#3a4c5a', roughness: 0.03, metalness: 0, envMapIntensity: 2.0, ior: 1.5, reflectivity: 0.6 }); m.userData.color = '#3a4c5a'; m.userData.overlay = true; m.userData.opacity = 0.45; return m; },
  // lit from inside (a faint emissive: the sun never reaches past the glass)
  r_inside: () => { const m = std('#d8d5cd', 0.9, 0, { emissive: '#d8d5cd', emissiveIntensity: 0.35 }); m.userData.color = '#d8d5cd'; return m; },
  r_insideD: () => { const m = std('#6a6c70', 0.9, 0, { emissive: '#6a6c70', emissiveIntensity: 0.3 }); m.userData.color = '#6a6c70'; return m; },
  r_rack: () => { const m = std('#b4bac4', 0.7, 0.1, { emissive: '#b4bac4', emissiveIntensity: 0.3 }); m.userData.color = '#b4bac4'; return m; },
  r_tank: () => { const m = std('#6f5a44', 0.95, 0); m.userData.color = '#6f5a44'; return m; },
  r_green: () => { const m = std('#3a7a46', 0.8, 0.05); m.userData.color = '#3a7a46'; return m; },   // painted green (bike lanes, dumpsters, FDC caps): rough, not metallic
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

export const build = (b) => drain(buildG(b));
export function* buildG(b) {
  const p = 0, r = rng(23);
  b.remap = { ...REMAP, wall: 'r_white', glass: 'r_glass' };
  for (const k of KEEP_UV) b.keepUV.add(k);
  b.hero = [[34, 48]];
  b.cams = [config.cam, [22, 1.7, 11], [-31, 1.6, 4.6]];
  const o = (m, x = {}) => ({ p, m, e: false, ...x });
  const S = { s: false };

  // ===== store (x -30..30, z -45..0) =====
  const X0 = -30, X1 = 30, Z0 = -45, H = 9.4, PAR = 10.3;
  const IN = 2.5;                                                                          // the sales floor seen through the windows
  const E0 = -13.6, E1 = -0.4;                                                             // C31: the entry bay, about 15 m from the corner (was the east end)
  b.box(o('r_panel', { solid: true }), X1 - X0, H, -Z0 - IN, 0, 0, (Z0 - IN) / 2);       // smooth red masonry shell
  b.box(o('r_panel'), X1 - X0, H - 4.4, IN, 0, 4.4, -IN / 2);                             // the upper wall over the glazed front
  for (const [a, c] of [[-29, E0], [E1, X1]]) b.box(o('r_maroon', S), c - a, PAR - 7.1, 0.08, (a + c) / 2, 7.1, -0.01);   // C29: maroon top of the upper wall, 3 cm proud (no mid-height band: not confirmed)
  // ---- inside the glass (r6 t4b): floor, ceiling with light rows, back wall, gondola shelving ----
  b.box(o('r_inside', S), 59, 0.02, IN, 0, 0.01, -IN / 2);
  b.box(o('r_inside', S), 59, 0.08, IN, 0, 4.15, -IN / 2);
  b.box(o('r_insideD', S), 59, 4.15, 0.06, 0, 0, -IN + 0.05);
  for (let x = -28; x < 29; x += 4.2) b.box(o('r_lamp', S), 3.2, 0.03, 0.35, x, 4.12, -1.3);
  b.cyl(o('r_white', S), 0.3, 58, 0, 3.6, -1.95, 'x', 10);                               // C33: white spiral duct under the deck
  b.cyl(o('r_red', S), 0.07, 58, 0, 3.95, -0.85, 'x', 8);                                // C33: red sprinkler main
  for (let x = -27.5; x < 15; x += 5.4) { b.box(o('r_rack', S), 3.8, 1.5, 0.5, x, 0, -1.75); b.box(o(r() < 0.5 ? 'r_poster' : 'r_cap', S), 3.6, 0.9, 0.04, x, 0.4, -1.48); }
  for (const [w, d, x, z] of [[X1 - X0, 0.35, 0, -0.18], [X1 - X0, 0.35, 0, Z0 + 0.18], [0.35, -Z0, X0 + 0.18, Z0 / 2], [0.35, -Z0, X1 - 0.18, Z0 / 2]]) {
    b.box(o('r_panel'), w, PAR - H, d, x, H, z);                                         // parapet
    b.box(o('r_trim', S), w + 0.1, 0.12, d + 0.14, x, PAR, z);                            // dark metal coping
  }
  b.box(o('r_tpo', S), X1 - X0 - 0.7, 0.06, -Z0 - 0.7, 0, H, Z0 / 2);                     // white single-ply roof
  for (const z of [-12, -26]) for (const x of [-19, -7, 5, 17]) b.rtuUnit({ p, e: false }, x + (z === -26 ? 3 : 0), H + 0.06, z, 2.8, 1.7, 1.3, Math.PI / 2);
  b.box(o('r_duct', S), 1.2, 1.4, 1.2, -26, H, -38);                                     // roof hatch / stair bulkhead
  b.box(o('r_panel'), 3.2, 2.6, 3.4, 24, H, -36);                                        // elevator / stair penthouse

  // ---- facade, block zone (y 0..4.4) with window runs ----
  const BR = o('r_brick'), Z = 0.22;                                                      // ground-face block skin proud of the shell (C28; key name kept)
  // C31 lengths (shortcut: provisional, read off the job photos; replace after a Street View read of the facade): run 1 from the corner
  // pier to the bay, about 13 m; run 2 from the bay to the tenant line, about 14 m; run 3 the next tenant's, behind a white pier
  const groups = [[-27.6, E0 - 0.8], [E1 + 0.8, 14.4], [15.4, 29.2]];
  const WY0 = 1.15, WT = 3.3, WY1 = 4.15, BAND = 4.4;
  for (const [a, c] of [[-29.5, E0 + 0.1], [E1 - 0.1, 30.4]]) {
    b.box(o('r_brick', { solid: true }), c - a, WY0, Z, (a + c) / 2, 0, Z / 2);         // block base under the windows (the walk stops at the glass)
    b.frustum(o('r_trim', S), c - a, 0.42, c - a, 0.22, BAND + 0.26 - WY1, (a + c) / 2, WY1, 0.2, 0, -0.1);   // C29: charcoal sloped metal fascia straight on the window head (p5-1), on E's dark trim key
  }
  // block piers at the corner, either side of the bay and at the party wall; a white pier at the tenant line, 4 cm proud of the block
  for (const [a, c] of [[-29.5, groups[0][0]], [groups[0][1], E0], [E1, groups[1][0]], [groups[2][1], 30.4]]) b.box(BR, c - a, WY1 - WY0, Z + 0.5, (a + c) / 2, WY0, (Z - 0.5) / 2);
  b.box(o('r_eifs'), groups[2][0] - groups[1][1], BAND, Z + 0.54, (groups[1][1] + groups[2][0]) / 2, 0, (Z + 0.04 - 0.5) / 2);
  for (const [a, c] of groups) {
    const w = c - a, cx = (a + c) / 2;
    b.box(o('r_glassS', S), w, WY1 - WY0, 0.03, cx, WY0, 0.05);
    b.frustum(BR, w, 0.44, w, 0.3, 0.2, cx, WY0 - 0.18, 0.12, 0, -0.07);                // C28: projecting sloped block sill, 0.2 m, its top 2 cm over the base
    const F = o('r_black', S), big = Math.max(1, Math.round(w / 2.9)), small = big * 3;   // C31: one black-framed opening, three clerestory lights over each tall one
    b.box(F, w, 0.09, 0.14, cx, WY0, 0.12); b.box(F, w, 0.09, 0.14, cx, WY1 - 0.09, 0.12); b.box(F, w, 0.08, 0.14, cx, WT, 0.12);
    // end jambs 15 cm, whole and full height inside the opening (a jamb half buried in the white pier left a 4.5 cm black sliver that shimmered at orbit)
    for (const x of [a + 0.075, c - 0.075]) b.box(F, 0.15, WY1 - WY0, 0.14, x, WY0, 0.12);
    for (let i = 1; i < big; i++) b.box(F, 0.09, WT - WY0, 0.14, a + (w * i) / big, WY0, 0.12);
    for (let i = 1; i < small; i++) b.box(F, 0.06, WY1 - WT, 0.12, a + (w * i) / small, WT, 0.12);
    // window posters inside the glass (flat colour panels, no names): blue, and orange in run 1 (p5-1)
    if (w > 5) for (let i = 0; i < 2; i++) { const qx = a + w * (0.25 + 0.5 * i) + (r() - 0.5) * 0.6; b.box(o(i && (r() < 0.4 || a < -20) ? 'r_posterO' : 'r_poster', S), 1.05, 1.25, 0.02, qx, 1.75, 0.09); }
  }
  foot(b, p, X0, 0.4, E0, 0.4, 0, 1, 1.2); foot(b, p, E1, 0.4, X1, 0.4, 0, 1, 1.2);

  // ---- white corner pier (x -31..-29) with the fire-department connection and a camera ----
  const W = o('r_eifs');
  b.box(W, 2.1, PAR + 0.25, 0.9, -30.05, 0, 0.25);
  b.box(W, 2.3, 1.15, 1.0, -30.05, 0, 0.3);                                               // C33: plinth 1.15 m
  b.frustum(W, 2.3, 1.0, 2.14, 0.9, 0.08, -30.05, 1.15, 0.3, 0, -0.03);                   // with a chamfered cap
  b.box(o('r_trim', S), 2.2, 0.08, 1.0, -30.05, PAR + 0.25, 0.25);
  b.box(o('r_black', S), 0.55, 0.32, 0.04, -29.7, 0.55, 0.81);                            // FDC plate
  for (const dx of [-0.12, 0.12]) b.cyl(o('r_green', S), 0.06, 0.1, -29.7 + dx, 0.65, 0.88, 'z', 8);
  b.box(o('r_white', S), 0.5, 0.35, 0.02, -29.2, 1.9, 0.71);                              // sprinkler sign (on the pier face, was 9 cm off it)
  b.box(o('r_white', S), 0.36, 0.14, 0.18, -28.75, 3.6, 0.32);                            // security camera on an arm
  b.box(o('r_white', S), 0.36, 0.5, 0.02, -27.6, 1.8, 0.24);                              // "fire dept connection" sign on the brick

  // ---- entry bay (x E0..E1): white stucco surround, arched transom, storefront ----
  const EC = (E0 + E1) / 2, PW = 1.25, TOP = 11.3, SF = 4.7, SPR = 9.0, RISE = 1.1;
  for (const x of [E0 + PW / 2, E1 - PW / 2]) b.box(W, PW, TOP, 0.75, x, 0, 0.3);          // pilasters, proud of the wall
  const iw = E1 - E0 - 2 * PW;
  const lintel = archPlate(EC, iw, SPR, TOP, RISE, 0.55, 0.05, true);
  b.push(W, lintel.g);                                                                    // head with an arched underside
  b.box(W, E1 - E0 + 0.3, 0.3, 0.85, EC, TOP - 0.3, 0.32);                                // cap moulding
  b.box(W, iw, 0.55, 0.6, EC, SF - 0.05, 0.3);                                            // ledge over the storefront
  b.box(W, iw, 0.14, 0.78, EC, SF + 0.5, 0.36);                                           // C32: its projecting upper tier (a two-tier cornice)
  const glass = archPlate(EC, iw, SF + 0.5, SPR + RISE, RISE, 0.06, 0.02);
  b.push(o('r_glassG'), glass.g);
  const F = o('r_black', S), cols = 8;                                                    // C32: about 8 x 4 lights
  for (let i = 0; i <= cols; i++) { const x = EC - iw / 2 + (iw * i) / cols; b.box(F, 0.1, glass.top(x) - SF - 0.5, 0.12, x, SF + 0.5, 0.1); }
  for (const y of [6.2, 7.2, 8.2]) b.box(F, iw, 0.08, 0.12, EC, y, 0.1);
  // generic sign box over the transom (plain blue, no name, no logo), with its raceway
  b.box(o('r_signB', { s: true }), 6.2, 1.8, 0.22, EC, 6.6, 0.25);
  b.box(o('r_black', S), 5.2, 0.14, 0.16, EC, 6.42, 0.2);
  // storefront (y 0..4.65): block returns at the sides, black aluminium, a centre door pair, two rows of square transom lights
  const sx0 = E0 + PW, sx1 = E1 - PW;
  b.box(o('r_brick'), 0.9, SF, 0.5, sx0 + 0.45, 0, 0.25); b.box(o('r_brick'), 0.9, SF, 0.5, sx1 - 0.45, 0, 0.25);
  const g0 = sx0 + 0.9, g1 = sx1 - 0.9, gw = g1 - g0;
  b.box(o('r_glassS', S), gw, SF - 0.15, 0.03, EC, 0.15, 0.1);
  b.box(F, gw, 0.15, 0.2, EC, 0, 0.12);
  b.box(F, gw, 0.12, 0.16, EC, 2.6, 0.15); b.box(F, gw, 0.08, 0.16, EC, 3.65, 0.15); b.box(F, gw, 0.12, 0.16, EC, SF - 0.12, 0.15);
  const mx = 6;
  for (let i = 0; i <= mx; i++) b.box(F, 0.1, SF, 0.16, g0 + (gw * i) / mx, 0, 0.15);
  for (let i = 0; i < mx; i++) b.box(F, 0.07, SF - 2.72, 0.14, g0 + (gw * (i + 0.5)) / mx, 2.72, 0.15);   // transom lights about square
  for (const sd of [-0.45, 0.45]) b.box(o('r_rim', S), 0.6, 0.04, 0.05, EC + sd, 1.05, 0.22);   // the centre door pair's push bars (its meeting stile is the mullion)
  b.box(o('r_signB', { s: true }), 0.06, 0.5, 0.8, E0 - 0.15, 3.0, 0.62);                 // C32: blank blue blade plate left of the bay
  for (const qx of [g0 + 0.9, g1 - 1.0]) b.box(o('r_poster', S), 1.2, 1.6, 0.02, qx, 0.7, 0.14);   // window posters (no names)
  b.box(o('r_white', S), 0.36, 0.14, 0.18, sx1 - 0.2, SF - 0.6, 0.6);                    // camera at the door
  entryGlow(b, p, EC, 0.27, gw, SF - 0.1, { d: 3.4, m: 0.6, lamps: 4, lz: 0.2 });          // r10b (owner: light under the banner at the main entrance): downlights under the ledge
  foot(b, p, E0, 0.75, E1, 0.75, 0, 1, 1.2);

  yield;   // D201: a slice before the roofs, before the city and per city block (E's first task was 114 ms at x4)
  // ===== roofs (r9 M20: the neighbours' roofs were blank grey planes, a third of the default frame) =====
  const rr = rng(91), ROOF3 = [[1, 0.97, 0.92], [0.9, 0.875, 0.83], [0.8, 0.78, 0.745]];   // linear multipliers, as the old greys
  /** A real flat roof on a w x d box whose walls stop at `deck`: a 0.6 m parapet in the wall material under a pale coping (it casts a shadow line),
   *  the membrane, a low party wall between tenant bays, and in each bay a rooftop unit or a skylight, an exhaust fan, vent pipes and a
   *  re-roofed patch; `bulk` adds a stair bulkhead with a door. Everything merges into materials already in the scene. */
  const roofKit = (cx, cz, w, d, deck, wallM, { bays = Math.max(1, Math.round(w / 12)), bulk = false, memb = 'r_roofN', units = 0.7, lite = false } = {}) => {
    // RE-M3: one of three muted warm membrane tones per roof (the cool greys read baby blue under the sky), a patch a shade off it
    const base = 0.8 + rr() * 0.2, tone = new THREE.Color(...ROOF3[Math.min(2, Math.floor((1 - base) * 15))]), grey = (v) => '#' + tone.clone().multiplyScalar(v).getHexString();
    b.box(o(memb, { ...S, tint: grey(1) }), w - 0.5, 0.05, d - 0.5, cx, deck, cz);
    for (const [bw, bd, bx, bz] of [[w, 0.3, cx, cz - d / 2 + 0.15], [w, 0.3, cx, cz + d / 2 - 0.15], [0.3, d - 0.6, cx - w / 2 + 0.15, cz], [0.3, d - 0.6, cx + w / 2 - 0.15, cz]]) {
      b.box(o(wallM), bw, 0.6, bd, bx, deck, bz);
      b.box(o('r_cast', S), bw + 0.12, 0.08, bd + 0.12, bx, deck + 0.6, bz);
    }
    const bw = w / bays, y = deck + 0.05;
    for (let i = 0; i < bays; i++) {
      const x0 = cx - w / 2 + i * bw, mx = x0 + bw / 2, zr = (k) => cz + (k - 0.5) * (d - 5);   // zr: a z across the bay, 2.5 m clear of the parapets
      if (i) b.box(o('r_cast', S), 0.25, 0.35, d - 0.6, x0, deck, cz);
      b.box(o(memb, { ...S, tint: grey(0.84 + rr() * 0.3) }),   // a re-roofed or weathered patch, 2 cm proud of the field
        bw * (0.35 + rr() * 0.4), 0.02, d * (0.2 + rr() * 0.3), mx + (rr() - 0.5) * bw * 0.2, y, zr(0.2 + rr() * 0.6));
      const uz = zr(0.25 + rr() * 0.5);
      if (rr() < units) {
        const ux = mx + (rr() - 0.5) * bw * 0.3, turn = rr() < 0.5;
        if (!lite) b.rtuUnit({ p, e: false }, ux, y, uz, 2.4, 1.5, 1.1, turn ? 0 : Math.PI / 2);
        else { b.box(o('r_steel', S), turn ? 2.1 : 1.2, 0.3, turn ? 1.2 : 2.1, ux, y, uz); b.box(o('r_rtu'), turn ? 2.4 : 1.5, 1.05, turn ? 1.5 : 2.4, ux, y + 0.3, uz); }   // a plain cabinet on a curb (blocks beyond the street)
      }
      else { b.box(o('r_cast', S), 1.5, 0.3, 2.7, mx, y, uz); b.box(o('r_glass'), 1.3, 0.07, 2.5, mx, y + 0.3, uz); }   // a skylight on a curb
      if (lite) continue;
      if (rr() < 0.45) b.exhaustFan({ p }, mx + bw * 0.25, y, zr(rr() < 0.5 ? 0.12 : 0.88), 0.9);
      for (let k = 0, n = 1 + Math.floor(rr() * 3); k < n; k++) b.cyl(o('r_steel', { ...S, fine: true }), 0.07, 0.45 + rr() * 0.4, mx + (rr() - 0.5) * bw * 0.7, y, zr(rr()), 'y', 6);   // vent stacks
    }
    if (bulk) {
      const bx = cx + (rr() - 0.5) * w * 0.4, bz = cz - d / 2 + 3.4 + rr() * 2;
      b.box(o(wallM.startsWith('r_fac') ? 'r_nbr' : wallM), 3.0, 2.7, 4.6, bx, y, bz); b.box(o('r_cast', S), 3.3, 0.12, 4.9, bx, y + 2.7, bz);
      b.box(o('r_black', S), 0.95, 2.05, 0.06, bx, y, bz + 2.32);
    }
  };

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
  roofKit(-47.2, -22.5, 32, 45, 8.6, 'r_panel', { bays: 3, bulk: true });
  foot(b, p, -63.2, 0.3, -31.1, 0.3, 0, 1, 1.2);
  // east: a four-storey apartment block over shops (buff brick, punched windows), set on the corner of the side street
  const AX0 = 30.2, AX1 = 58, AH = 14.2;
  b.box(o('r_brick2', { solid: true }), AX1 - AX0, AH, 40, (AX0 + AX1) / 2, 0, -20);
  roofKit((AX0 + AX1) / 2, -20, AX1 - AX0, 40, AH, 'r_brick2', { bays: 2, bulk: true, units: 0.3 });
  for (let fl = 0; fl < 3; fl++) for (let i = 0; i < 9; i++) {
    const x = AX0 + 1.8 + i * 3.05, y = 4.9 + fl * 3.1;
    b.box(o('r_glass'), 1.2, 1.6, 0.06, x, y, 0.02);
    b.box(o('r_conc', S), 1.4, 0.1, 0.16, x, y - 0.1, 0.06);                               // stone sills
    b.box(o('r_glass'), 0.06, 1.6, 1.2, AX1 + 0.02, y, -4 - i * 3.6);                     // side-street windows, every floor (was the first only)
    b.box(o('r_conc', S), 0.16, 0.1, 1.4, AX1 + 0.06, y - 0.1, -4 - i * 3.6);
  }
  b.box(o('r_glass'), AX1 - AX0 - 2, 3.0, 0.06, (AX0 + AX1) / 2 + 0.4, 0.4, 0.04);       // ground-floor shop glass
  b.box(o('r_black', S), AX1 - AX0, 0.5, 0.25, (AX0 + AX1) / 2, 3.6, 0.12);
  foot(b, p, AX0, 0.2, AX1, 0.2, 0, 1, 1.2);

  yield;
  // ===== the city (r9 M7): a street grid of whole blocks, not loose slabs on a lawn =====
  // Streets every 142 m east-west (12 m wide; the store's side street is one) and every 89.5 m north-south (13 m; the store's street is one).
  // One asphalt base under everything; each block is a kerb-high concrete pad (its sidewalks and yards) carrying two rows of buildings back
  // to back over a rear yard. Heights are whole floors of the facade tile, low inside the camera's orbit, taller further out.
  const XS = [-359, -217, -75, 67, 209, 351], RZ = 16.5, ZS = [-346.5, -257, -167.5, -78, RZ, 101, 190.5, 280];   // RZ: the main road's centre line
  const hw = (z) => (z === RZ ? 11.5 : 6.5);                                                // half widths: the main road 23 m (C30), the rest 13 m
  b.box(o('r_asphR', S), 734, 0.04, 654, -4, 0, -33.25);
  for (const x of XS) b.box(o('r_asphR', S), 12, 0.04, 1400, x, 0, 0);   // r10: the grid's streets run on to the horizon past the last blocks (they stopped at the base's edge)
  for (const z of ZS) b.box(o('r_asphR', S), 1400, 0.04, 2 * hw(z), 0, 0, z);
  const FAC = ['r_facA', 'r_facB', 'r_facC', 'r_facD'], ROOFT = ['#dcd6ca', '#bdb8ae', '#9d9991'];   // RE-M3: three muted warm tones (were five, cool)
  /** One building x0..x1, z0..z1 of n floors. Near (inside 150 m): parapet, textured membrane and roof kit; far: a plain roof one tone, a bulkhead. */
  const building = (x0, x1, z0, z1, n, m) => {
    const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, deck = n * 3.2 + 0.3, dist = Math.hypot(cx - 6, cz + 6);
    if (dist < 150) {
      b.box(o(m, { solid: dist < 120 }), w, deck, d, cx, 0, cz);
      roofKit(cx, cz, w, d, deck, m, { bulk: n > 1, units: 0.55, lite: true });
      return;
    }
    b.box(o(m), w, deck + 0.6, d, cx, 0, cz);
    b.box(o('r_roofN', { ...S, tint: ROOFT[Math.floor(r() * ROOFT.length)] }), w - 0.5, 0.05, d - 0.5, cx, deck + 0.6, cz);
    b.box(o('r_cast', S), 2.8, 2.5, 4.2, cx + (r() - 0.5) * w * 0.5, deck + 0.6, cz + (r() - 0.5) * d * 0.4);                 // stair bulkhead
    if (n >= 6) { const tx = cx + (r() - 0.5) * w * 0.4, tz = cz + (r() - 0.5) * d * 0.4;                                      // a timber water tank on a steel stand (the city's rooftops)
      b.box(o('r_steel', S), 2.6, 1.6, 2.6, tx, deck + 0.6, tz); b.cyl(o('r_tank', S), 1.5, 3.2, tx, deck + 2.2, tz, 'y', 10); b.cyl(o('r_roofN', { ...S, tint: '#6f6e6b' }), 1.6, 0.9, tx, deck + 5.4, tz, 'y', 10, 0.05); }
  };
  /** An open asphalt lot on a block pad (top 0.15), lifted clear of it by distance (SM-X6: 5 cm within 150 m, up to 0.3 m at 400 m). */
  const lot = (a, c, z0, z1) => { const lift = Math.min(0.3, Math.max(0.05, 0.05 + (Math.hypot((a + c) / 2 - 6, (z0 + z1) / 2 + 6) - 150) * 0.001)); b.box(o('r_asphR', S), c - a, 0.15 + lift, z1 - z0, (a + c) / 2, 0, (z0 + z1) / 2); };
  /** A row of buildings x0..x1 between z0 and z1, party wall to party wall, now and then a yard gap. */
  const row = (x0, x1, z0, z1, maxFl = 99) => {
    for (let x = x0; x < x1 - 8;) {
      const w = Math.min(x1 - x, 18 + r() * 24), e = x1 - (x + w) < 14 ? x1 : x + w, cx = (x + e) / 2, dist = Math.hypot(cx - 6, (z0 + z1) / 2 + 6);
      const cap = Math.min(maxFl, dist < 95 ? 3 : dist < 150 ? 5 : 8), n = Math.max(2, Math.min(cap, 2 + Math.floor(r() * r() * 8)));
      if (r() > 0.1) building(x, e, z0, z1, n, FAC[Math.floor(r() * 4)]);                                                      // one in ten is an open yard
      x = e;
    }
  };
  for (let i = 0; i < XS.length - 1; i++) for (let j = 0; j < ZS.length - 1; j++) {
    yield;
    const x0 = XS[i] + 6, x1 = XS[i + 1] - 6, z0 = ZS[j] + hw(ZS[j]), z1 = ZS[j + 1] - hw(ZS[j + 1]), mid = (z0 + z1) / 2;
    b.box(o('r_conc', S), x1 - x0, 0.15, z1 - z0, (x0 + x1) / 2, 0, mid);                                                      // the block's pad: sidewalks and yards
    if (i === 2 && j === 3) { row(-65, 57, z0 + 4, -48.5, 3); continue; }                                                    // the store's own block: only the row on the street behind
    if (j === 4 && i > 0 && i < 4) {                                                                                          // across the main road the walk-ups thin out (C30): a car lot west of the next side street, low shops east of it, one low row behind
      if (i === 1) lot(x0 + 4, x1 - 4, z0 + 4, mid - 2); else if (i === 3) row(x0 + 4, x1 - 4, z0 + 4, mid - 4, 2);
      row(x0 + 4, x1 - 4, mid + 6, z1 - 4, 2); continue;
    }
    row(x0 + 4, x1 - 4, z0 + 4, mid - 4); row(x0 + 4, x1 - 4, mid + 4, z1 - 4);
  }
  // ===== across the main road (C30; plain massing, no signs or badges): open dealer lots flush to the far walk (z 28..32), a low white-roofed
  // showroom 29 x 19 m set 8 m back behind its front lot, and a fuel canopy with a small pad building on the east corner
  const flat = (x0, x1, z0, z1, h, m) => {   // a plain flat-roofed box: white membrane, a 0.6 m parapet in the wall material, pale coping
    const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    b.box(o(m, { solid: true }), w, h, d, cx, 0, cz);
    b.box(o('r_tpo', S), w - 0.5, 0.05, d - 0.5, cx, h, cz);
    for (const [bw, bd, bx, bz] of [[w, 0.3, cx, z0 + 0.15], [w, 0.3, cx, z1 - 0.15], [0.3, d - 0.6, x0 + 0.15, cz], [0.3, d - 0.6, x1 - 0.15, cz]]) {
      b.box(o(m), bw, 0.6, bd, bx, h, bz); b.box(o('r_cast', S), bw + 0.12, 0.08, bd + 0.12, bx, h + 0.6, bz);
    }
  };
  for (const [a, c, z1] of [[-66, -33, 58], [-33, 2, 40], [2, 31, 56], [34, 60, 60]]) lot(a, c, 32, z1);
  const SX0 = -31, SX1 = -2, SZ0 = 40;
  flat(SX0, SX1, SZ0, SZ0 + 19, 5.6, 'r_eifs');
  b.box(o('r_glass'), SX1 - SX0 - 2, 3.9, 0.06, (SX0 + SX1) / 2, 0.45, SZ0 - 0.07);             // the showroom's glass front, toward the road
  for (let i = 0; i <= 9; i++) b.box(o('r_trim', S), 0.1, 3.9, 0.12, SX0 + 1 + (i * (SX1 - SX0 - 2)) / 9, 0.45, SZ0 - 0.08);
  b.box(o('r_rtu'), 2.4, 1.1, 1.5, -22, 5.65, 50); b.box(o('r_rtu'), 2.4, 1.1, 1.5, -11, 5.65, 52);
  const FX = 47, FZ = 41;                                                                       // fuel canopy 18 x 10 m, 5.2 m clear, deep white fascia
  b.box(o('r_white'), 18, 0.9, 10, FX, 5.2, FZ);
  for (const dx of [-5.5, 5.5]) {
    for (const dz of [-2.5, 2.5]) b.box(o('r_steel'), 0.45, 5.0, 0.45, FX + dx, 0.2, FZ + dz);
    b.box(o('r_conc', S), 1.2, 0.2, 6.5, FX + dx, 0.2, FZ);                                     // pump island
    for (const dz of [-1.6, 1.6]) b.box(o('r_white', S), 0.6, 1.7, 0.9, FX + dx, 0.4, FZ + dz); // pumps, blank
  }
  flat(41.5, 52.5, 51, 58, 3.6, 'r_nbr');                                                       // its pad building
  // dealer-lot cars in the far model, C55 shares (white, black and grey about a quarter each, then silver, blue, red); one build slice each
  const LOTP = ['rWhite', 'rBlack', 'rGrey', 'rSilver', 'rWhite', 'rBlack', 'rGrey', 'rSlate', 'rWhite', 'rRed', 'rGrey', 'rBlack', 'rSilver', 'rWhite'];
  const LOTC = [[-63, 35], [-60.3, 35], [-57.6, 35], [-54.9, 35], [-52.2, 35], [-27, 34.6], [-24.3, 34.6], [-21.6, 34.6], [-12.4, 34.6], [-9.7, 34.6], [6, 35], [8.7, 35], [11.4, 35]];   // 14 with the one at the pumps (tris budget)
  for (let i = 0; i < LOTC.length; i++) { b.carReal({ p }, LOTC[i][0], LOTC[i][1], Math.PI, LOTP[i], undefined, 1); yield; }   // noses to the road
  b.carReal({ p }, FX - 3.9, FZ - 0.5, 0, LOTP[13], undefined, 1); yield;                    // one at the pumps

  // ===== main road (C30; shortcut: provisional plan from satellite, about 23 m kerb to kerb, 3 lanes each way; replace after a Street View read):
  // per side a kerb-protected green bike lane 1.8 m, a 0.4 m separator kerb, a parking lane 2.4 m and two 3.4 m travel lanes; double yellow centre
  b.box(o('r_cast', S), 130, 0.18, 0.25, -4, 0, RZ - 11.5);                              // kerbs along the main road
  b.box(o('r_cast', S), 130, 0.18, 0.25, -4, 0, RZ + 11.5);
  b.box(o('r_cast', S), 0.25, 0.18, 76, 61, 0, -33);                                     // and the side street
  for (const sd of [-1, 1]) {
    b.box(o('r_green', S), 124, 0.07, 1.75, -5, 0, RZ + sd * 10.5);                      // green bike lane, 3 cm over the asphalt
    b.box(o('r_cast', S), 124, 0.15, 0.4, -5, 0, RZ + sd * 9.4);                          // its separator kerb
  }
  b.box(o('r_yel2', S), 124, 0.015, 0.3, -5, 0.05, RZ);                                  // the double yellow as one 0.3 m band (two 10 cm lines shimmered at orbit range)
  const PT = { p, m: 'stripe' };                                                           // white marks in the baked lot paint
  for (const z of [RZ - 6.8, RZ + 6.8]) for (let x = -67; x < 57; x += 12.4) b.box(PT, 12.4, 0.01, 0.12, x + 6.2, 0.04, z);   // parking lane edge lines, in 12 m pieces (the bake sizes its canvas by each piece's longest side)
  for (const z of [RZ - 3.4, RZ + 3.4]) for (let x = -66; x < 55; x += 12.2) b.box(PT, 3.05, 0.01, 0.12, x + 1.5, 0.04, z);   // lane dashes, 3 m every 12 m
  for (let i = 0; i < 10; i++) b.box(PT, 0.55, 0.01, 3.2, 61.9 + i * 1.15, 0.04, 2.5);   // crosswalk over the side street
  for (let i = 0; i < 19; i++) b.box(PT, 3.2, 0.01, 0.55, 58.5, 0.04, 6.1 + i * 1.15);   // and over the main road at the corner
  // the service alley behind the store (3.5 m, on the block pad): rear doors with wall packs, two dumpsters, downspouts
  for (const x of [-22, -2, 18]) { b.box(o('r_black', S), 1.0, 2.2, 0.06, x, 0.15, Z0 - 0.03); b.box(o('r_lamp', S), 0.3, 0.2, 0.15, x, 2.9, Z0 - 0.08); }
  b.box(o('r_trim', S), 3.0, 3.2, 0.08, 8, 0.15, Z0 - 0.04);                               // a roll-up receiving door
  for (const x of [-12, -9.4]) b.box(o('r_green', S), 2.2, 1.4, 1.5, x, 0.15, Z0 - 1.2);
  for (const x of [-28, -9, 10, 28]) b.cyl(o('r_trim', S), 0.07, H - 0.3, x, 0.15, Z0 - 0.1, 'y', 6);

  // steel-edged kerbside planters every 9 m (beside the walking path, 2.9 m clear to the storefront), the post box, the street kiosk, poles, cars, people
  for (const x of [-56, -47, -38, -25, -16, 2, 11, 20, 34, 43, 52]) {
    b.box(o('r_dirt', S), 1.3, 0.16, 1.3, x, 0, 3.6);
    b.box(o('r_steel', S), 1.4, 0.17, 0.06, x, 0, 2.93); b.box(o('r_steel', S), 1.4, 0.17, 0.06, x, 0, 4.27);
    shrub(b, p, x, 3.6, 0.55, 0.85, 0.16);   // r10b (owner: no trees on the sidewalk): a low shrub in each kerbside planter; the 9.5 m trees covered the walk and hung over the parked cars
  }
  b.box(o('r_red', S), 0.55, 1.1, 0.5, 14.2, 0.15, 4.0); b.cyl(o('r_red', S), 0.275, 0.5, 14.2, 1.25, 4.0, 'z', 10);   // newspaper / post box
  b.box(o('r_steel'), 0.95, 2.9, 0.32, -11.5, 0.15, 4.3);                                 // street kiosk with screens both sides (blank)
  for (const dz of [-0.17, 0.17]) b.box(o('r_glass', S), 0.75, 1.5, 0.02, -11.5, 1.2, 4.3 + dz);
  for (const [x, z] of [[-20.5, 4.55], [27, 4.55], [57.8, 4.55]]) {   // sign poles (blank plates)
    b.cyl(o('r_post', S), 0.04, 3.2, x, 0.15, z, 'y', 6);
    b.box(o('r_white'), 0.6, 0.45, 0.03, x, 2.6, z + 0.05);
  }
  b.cyl(o('r_post', S), 0.04, 3.4, 5.6, 0.15, 4.55, 'y', 6); b.box(o('r_white'), 0.45, 0.8, 0.03, 5.6, 2.45, 4.6);   // C33: bus-stop pole, blank plate
  for (const x of [-44, -18, 24]) {   // street lights: a tall grey pole at the kerb with a cobra head over the roadway (none in front of the bay)
    b.cyl(o('r_steel'), 0.11, 8.6, x, 0.15, 4.65, 'y', 8, 0.07);
    b.strut(o('r_steel', S), [x, 8.4, 4.65], [x, 8.9, 6.6], 0.08);
    b.box(o('r_steel', S), 0.45, 0.18, 0.95, x, 8.75, 7.0);
    b.box(o('r_lamp', S), 0.32, 0.03, 0.7, x, 8.72, 7.0);
  }
  b.cyl(o('r_red', S), 0.14, 0.7, 30.6, 0.15, 4.5, 'y', 8);                               // hydrant
  const paints = ['rSilver', 'rWhite', 'rBlack', 'rNavy', 'rGrey', 'rWhite', 'rRed', 'rSlate', 'rBlack', 'rSilver', 'rWhite'];   // the realistic US mix (was the flat legacy paints)
  let ci = 0;
  for (const x of [-52, -45.6, -39, -24, -17.6, 36, 42.5, 49]) b.carReal({ p }, x, RZ - 8, -Math.PI / 2, paints[ci++ % paints.length], undefined, 3);   // the store side's parking lane (none at the bus stop): near model (mirrors, bumper trim), with the traffic
  for (const x of [-30, -6, 20, 40]) b.carReal({ p }, x, RZ + 8, Math.PI / 2, paints[ci++ % paints.length], undefined, 1);
  b.carReal({ p }, 6, RZ - 1.7, -Math.PI / 2, paints[ci++ % paints.length], undefined, 1); b.carReal({ p }, -60, RZ + 1.7, Math.PI / 2, paints[ci++ % paints.length], undefined, 1);   // traffic, one each way
  [[-22, 1.8, 0.3], [-4, 3.2, 3.4], [8.5, 1.6, 1.6], [-7.8, 2.4, 3.0], [-6.2, 2.0, 2.9], [38, 2.6, -1.5], [-36, 2.2, 1.7]]
    .forEach(([x, z, ry], i) => person(b, p, x, z, ry, (i * 0.37 + 0.11) % 1, 1, 0.15));
}
