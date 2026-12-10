// Shared realistic look of the retail buildings (A anchor, B inline, C pad). Used only when the tour page asks for it (stage option
// `photo`, config.real): the same builds, with procedural materials, the HQ's sky and lighting, real-world car models, contact
// shadows and AO decals. Everything is drawn in code (real.js); the HQ's cars, glass, asphalt, trees and people are reused as they are.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { plasterTex, brickTex, soilTex, ribbedTex, membraneTex, concreteTex, grassTex, farmTex, blockTex, leafTex, hedgeTex, weather, std } from '../real.js';
import { materials as HQM } from './hq.js';

const lazy = (f) => { let v; return () => (v ||= f()); };
const maps = (m, t, bump = 0) => { m.map = t.map; if (t.bump && bump) { m.bumpMap = t.bump; m.bumpScale = bump; } return m; };
const plain = (color, rough, metal = 0, snow) => () => { const m = std(color, rough, metal); m.userData.color = color; if (snow) m.userData.snow = snow; return m; };
const hash = (m, fragment) => {   // world-position hash shader tweak (leaf breakup)
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <color_fragment>', '#include <color_fragment>\n' + fragment);
  };
  return m;
};

/** The kit's palette keys (cars, trees, poles, units, roofs) mapped onto the realistic materials below; a building adds its own overrides. */
export const REMAP = {
  trim: 'r_trim', rim: 'r_rim', steel: 'r_steel', line: 'r_dark', concrete: 'r_conc', light: 'r_lamp', car: 'r_car', blob: 'r_blob', ao: 'r_ao', tint: 'r_tintg',
  wall: 'r_panel', duct: 'r_duct', glass: 'r_glass', ghost: 'r_nbr', ghostGlass: 'r_glass', asphalt: 'r_asphL', earth: 'r_dirt', floor: 'r_floor', roof: 'r_cop',
  gas: 'r_yellowm', accent: 'r_accent', conifer: 'r_pine', bark: 'r_bark', leaf: 'r_leaf', snow: 'r_snow', leafc: 'r_leafc', leafcore: 'r_core', tail: 'r_red', wood: 'r_ply', tree: 'r_mulch', stone: 'r_stone',
};
/** Materials that bring their own UVs (alpha-map decals) or swap the flat-face UVs. */
export const KEEP_UV = ['r_blob', 'r_ao', 'r_leafc', 'r_tlineC', 'r_pile', 'r_pileG'];

// ---- lighting rig (stage.applyRig): a clear summer day (owner r6 T2: "more vibrant, not so gloomy"): blue sky, a warm key sun with
// crisper shadows, sky-blue fill; the dark theme is a blue-hour dusk (r6 ad-1 #8: one step brighter and greener than r6 T2). The retail lots are fresher, so the paint is less worn ----
export const RIG = {
  sky: 'clear',
  env: { light: 0.9, dark: 0.75 },
  hemi: { light: ['#d4e4f4', '#7d8a58', 1.0], dark: ['#6a84b4', '#3d4a2a', 1.1] },
  sun: { light: ['#ffe6c2', 2.4], dark: ['#dcc6ae', 1.6] },
  amb: { light: 0.03, dark: 0.15 },
  exposure: { light: 1.08, dark: 1.42 },
  shadowR: 3, bg: 1, paint: 0.8,
};
export const FOG = [200, 820];   // clear air: the haze starts further out than under the HQ's overcast
const lawn = lazy(() => { const g = grassTex(6, 1024, true).map; g.repeat.set(1400 / 20, 1400 / 20); g.needsUpdate = true; return g; });
export const ground = () => ({ map: lawn() });

/** Materials for one building. o: { panel (tilt-up paint), trim (cornice, pilasters), eifs, accent (sign band, canopy fascia), brick, nbr (neighbours),
 *  topY (parapet height for the wall shader), center [x, z] (where the farmland ring is centred) }. */
export function makeMaterials(o = {}) {
  const { panel = '#cfc9bc', trim = '#8f897d', eifs = '#d6cfbf', accent = '#2f4f72', brick = '#8a4f3d', nbr = '#b9b3a6', topY = 8.9, center = [0, 0], block = '#8b8882' } = o;
  const T = {
    panel: lazy(() => plasterTex({ base: '#ffffff', seed: 51, reveal: 1.8, tile: 3.6 })), eifs: lazy(() => plasterTex({ base: '#ffffff', seed: 52, tile: 3.6, speck: 5000, grainAmp: 18 })),
    brick: lazy(() => brickTex({ base: brick, seed: 61 })), block: lazy(() => blockTex(block, 3, '#8a867e')), soil: lazy(() => soilTex()), gravel: lazy(() => soilTex({ base: '#8a8780', stones: 1.4, seed: 72 })),
    deck: lazy(() => ribbedTex({ base: '#aeb3b8', ribs: 4, pitch: 0.15, th: 1.2, W: 256, H: 256, seed: 8, dirt: 0.04 })),
    tpo: lazy(() => membraneTex('#a7aaa7', 27)), cast: lazy(() => concreteTex('#a4a198', 14, false)), floor: lazy(() => concreteTex('#b8b6ae', 24)),
    farm: lazy(() => farmTex(41, true)), cmu: lazy(() => blockTex('#9a9893', 4, '#7f7b74')), leaf: lazy(() => leafTex()), hedge: lazy(() => hedgeTex()),
  };
  const WALL = { topY, base: 0.36, baseH: 0.7, band: 0.1, streak: 0.12 };
  const tex = (t, rough, metal, bump, e = {}) => () => {
    const m = maps(std('#ffffff', rough, metal), T[t](), bump);
    m.userData.color = '#ffffff';
    if (e.snow) m.userData.snow = e.snow;
    if (e.tint) { m.color.set(e.tint); m.userData.color = e.tint; }
    return e.weather ? weather(m, { key: t + (e.key || ''), ...e.weather }) : m;
  };
  const cards = (color, tag) => () => {   // alpha leaf cards (alpha to coverage, as the HQ's twig cards): vertex colours or the plain colour
    const m = std(color, 1), t = T.leaf();
    Object.assign(m, { map: t.map, alphaMap: t.alphaMap, alphaToCoverage: true, alphaTest: 0.45, side: THREE.DoubleSide }); m.userData.color = color;   // alphaTest with A2C: a crisp, thin edge (no pale fringe)
    m.customProgramCacheKey = () => 'leafcards';
    m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <alphamap_fragment>', 'diffuseColor.a *= min(1.0, texture2D(alphaMap, vAlphaMapUv).g * 1.8);'); };
    return m;
  };
  const keep = ['r_trim', 'r_rim', 'r_steel', 'r_dark', 'r_conc', 'r_lamp', 'r_car', 'r_blob', 'r_ao', 'r_tintg', 'r_duct', 'r_glass', 'r_asphL', 'r_asphR', 'r_pine', 'r_bark', 'r_birch',
    'r_red', 'r_yellow', 'r_white', 'r_frame', 'r_rtu', 'r_cop', 'r_stone', 'r_mulch', 'r_skin', 'r_sh1', 'r_sh2', 'r_sh3', 'r_sh4', 'r_jeans', 'r_ppant', 'r_chain', 'r_void', 'r_edge', 'r_ada', 'r_yel2',
    'r_door', 'r_seal', 'r_navy', 'r_wood', 'r_grass', 'r_roof', 'r_roofF', 'r_mhC', 'r_mh', 'r_mhR', 'r_neigh', 'r_neighR', 'r_tline', 'r_tline2', 'r_tlineD', 'r_cont', 'r_contR', 'r_stain', 'r_bluepaint'];
  const m = {};
  for (const k of keep) m[k] = HQM[k];
  Object.assign(m, {
    r_panel: tex('panel', 0.88, 0, 0.5, { tint: panel, weather: WALL }),   // painted tilt-up concrete with 1.8 m reveals
    r_trimP: tex('panel', 0.85, 0, 0.4, { tint: trim, weather: { ...WALL, band: 0, key: 't' } }),   // cornice, pilasters, coping bands
    r_eifs: tex('eifs', 0.9, 0, 0.7, { tint: eifs, weather: { ...WALL, key: 'e' } }),   // sand-finish EIFS
    r_nbr: tex('panel', 0.9, 0, 0.4, { tint: nbr, weather: { ...WALL, key: 'n' } }),   // the neighbours' walls
    r_block: tex('block', 0.93, 0, 1.2, { weather: { ...WALL, topY: 1.2, band: 0, streak: 0, base: 0.2, baseH: 0.4, key: 'b' } }),   // split-face wainscot
    r_brick: tex('brick', 0.9, 0, 1.0, { weather: { ...WALL, key: 'k' } }),
    r_cmu: tex('cmu', 0.93, 0, 1.0),   // grey CMU party walls (0.4 x 0.2 m coursing)
    r_leafc: cards('#ffffff'),
    r_tlineC: () => { const m = std('#3a4834', 1); Object.assign(m, { alphaMap: T.hedge().alphaMap, alphaToCoverage: true, alphaTest: 0.5, side: THREE.DoubleSide }); m.userData.color = '#3a4834'; return m; },
    r_dirt: tex('soil', 1, 0, 1.2), r_gravel: tex('gravel', 1, 0, 1.4), r_pile: tex('soil', 1, 0, 1.2), r_pileG: tex('gravel', 1, 0, 1.4),   // piles bring planar world UVs
    r_deck: tex('deck', 0.45, 0.7, 0.6),   // galvanized 1.5 in metal deck
    r_tpo: tex('tpo', 0.55, 0, 0, { snow: '#eef2f6' }),   // white single-ply roof
    // r7 K2: the ghosted deck over a roof cut-away (phases 4-5): the closed deck's ribs, faint, so the roof reads closed and the
    // work inside shows through. Always blended, no depth, no shadow; drawn after the interior and its edge lines.
    r_ghost: () => {
      const m = maps(std('#eef3f7', 0.5, 0.1), T.deck());
      Object.assign(m, { transparent: true, depthWrite: false });
      Object.assign(m.userData, { color: '#eef3f7', overlay: true, opacity: 0.3, order: 1.25 });
      return m;
    },
    r_cast: tex('cast', 0.9, 0, 0.8),   // formed concrete (footings, walls, curbs): no joints
    r_floor: tex('floor', 0.4, 0, 0.3),
    r_prim: plain('#8d8f8c', 0.55, 0.35), r_spr: plain('#6e2a22', 0.6, 0.3), r_vest: plain('#c9ea2e', 0.7), r_vesto: plain('#ff7a1a', 0.7), r_ptoilet: plain('#3f7f97', 0.55), r_screen: plain('#2a4333', 0.9), r_post: plain('#a3a7ab', 0.5, 0.6),
    r_core: plain('#46692c', 1), r_sign: plain('#8c949a', 0.6, 0.1), r_oxide: plain('#7a4a3b', 0.6, 0.3),   // shop-primed grey joists, red-oxide columns and beams
    r_stud: plain('#b8bdc2', 0.4, 0.85), r_gyp: plain('#e1dfd8', 0.95), r_ply: plain('#b08d58', 0.85), r_ceil: plain('#e6e5e0', 0.95),
    r_yellowm: plain('#d9a517', 0.55, 0.2), r_orange: plain('#d4631f', 0.7), r_accent: plain(accent, 0.45, 0.25), r_snow: plain('#eef2f6', 1),
    r_turf: plain('#64883f', 1, 0, '#e8eef5'), r_tlineS: plain('#456a36', 1), r_led: plain('#f1efe8', 0.5, 0.1), r_form: plain('#c2a574', 0.9), r_fab: plain('#232425', 0.9),
    r_leaf: () => hash(std('#5a8a38', 1), 'float lo = 0.5 + 0.5 * sin(vWp.x * 1.7 + sin(vWp.z * 1.3) * 2.0) * cos(vWp.y * 2.3 + vWp.z * 1.9); float ln = fract(sin(dot(floor(vWp * 7.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453); diffuseColor.rgb *= (0.62 + 0.4 * lo + 0.2 * ln) * (0.62 + 0.45 * smoothstep(1.5, 8.0, vWp.y));'),
    r_shrub: () => hash(std('#4a7a32', 1), 'vec3 lc = floor(vWp * 5.0); float ln = fract(sin(dot(lc, vec3(12.9898, 78.233, 37.719))) * 43758.5453); diffuseColor.rgb *= 0.66 + 0.55 * ln;'),
    r_farmX: () => {   // fades out toward the lot: the lawn shows inside ~110 m, the farmland takes over beyond ~180 m
      const f = maps(std('#ffffff', 1), T.farm());
      Object.assign(f, { transparent: true, depthWrite: false }); f.userData.color = '#ffffff'; f.userData.snow = '#e8eef5';
      f.customProgramCacheKey = () => `farmfade${center[0]}|${center[1]}`;
      f.onBeforeCompile = (sh) => {
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;')
          .replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.a *= smoothstep(110.0, 180.0, length(vWp.xz - vec2(${center[0].toFixed(1)}, ${center[1].toFixed(1)})));`);
      };
      return f;
    },
  });
  return m;
}

// ---------- site helpers (photo builds only) ----------
/** A soft AO gradient strip (alpha map r_ao, darkest at the first edge) from (x0,z0) to (x1,z1) at height y, reaching (dx,dy,dz) away from the line. */
export function aoStrip(b, p, x0, z0, x1, z1, y, dx, dy, dz) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([x0, y, z0, x1, y, z1, x0 + dx, y + dy, z0 + dz, x1 + dx, y + dy, z1 + dz], 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 1, 1], 2));
  g.setIndex([0, 1, 3, 0, 3, 2]);
  b.push({ p, m: 'r_ao', e: false, s: false, a: 'fade' }, g);
}
/** AO at a wall's foot: on the ground (1.8 m) and up the wall (0.6 m). The wall runs (x0,z0) to (x1,z1); (nx,nz) is its outward normal. */
export function foot(b, p, x0, z0, x1, z1, nx, nz, gr = 1.8) {
  aoStrip(b, p, x0 + nx * 0.2, z0 + nz * 0.2, x1 + nx * 0.2, z1 + nz * 0.2, 0.052, nx * gr, 0, nz * gr);
  aoStrip(b, p, x0 + nx * 0.012, z0 + nz * 0.012, x1 + nx * 0.012, z1 + nz * 0.012, 0.14, 0, 0.6, 0);
}
/** AO round the four sides of a rectangular building (sides listed in `skip` as 'N' 'S' 'E' 'W' left out, e.g. party walls). */
export function footRect(b, p, x0, z0, x1, z1, skip = '', gr = 1.8) {
  if (!skip.includes('S')) foot(b, p, x0, z1, x1, z1, 0, 1, gr);
  if (!skip.includes('N')) foot(b, p, x0, z0, x1, z0, 0, -1, gr);
  if (!skip.includes('E')) foot(b, p, x1, z0, x1, z1, 1, 0, gr);
  if (!skip.includes('W')) foot(b, p, x0, z0, x0, z1, -1, 0, gr);
}
/** A staked or standing person (1.75 m scale figure, small enough in frame that the rigid capsule does not matter). */
export function person(b, p, x, z, ry, k, tall = 1, y = 0) {
  const f = (m) => ({ p, m, e: false, s: false, a: 'drop' });
  const shirt = 'r_sh' + (1 + Math.floor(k * 4) % 4), legs = k < 0.5 ? 'r_jeans' : 'r_ppant';
  for (const sd of [-1, 1]) b.cyl(f(legs), 0.085, 0.82 * tall, x + Math.cos(ry) * sd * 0.1, y, z - Math.sin(ry) * sd * 0.1, 'y', 6);
  b.cyl(f(shirt), 0.2, 0.68 * tall, x, y + 0.8 * tall, z, 'y', 8, 0.17);
  for (const sd of [-1, 1]) b.cyl(f(shirt), 0.055, 0.62 * tall, x + Math.cos(ry) * sd * 0.26, y + 0.82 * tall, z - Math.sin(ry) * sd * 0.26, 'y', 5);
  b.ico(f('r_skin'), 0.115 * tall, x, y + 1.63 * tall, z, 1);
  b.contact(p, x, z, 0.6, 0.45, ry, 0.25);
}
/** Shrub: a smooth squashed blob (r_shrub) on a mulch disc. */
const _blob = lazy(() => { const g = new THREE.IcosahedronGeometry(1, 1); g.deleteAttribute('uv'); g.deleteAttribute('normal'); const m = mergeVertices(g); m.computeVertexNormals(); return m; });
export function shrub(b, p, x, z, r = 0.6, h = 0.8, y = 0) {
  b.push({ p, m: 'r_shrub', e: false, a: 'grow' }, _blob().clone().scale(r, h * 0.6, r).translate(x, y + h * 0.5, z));
}
/** A planting bed: mulch (r_mulch) with a row of shrubs along its length. */
export function bed(b, p, x0, z0, x1, z1, every = 1.4, r = 0.55, y = 0) {
  b.box({ p, m: 'r_mulch', e: false, s: false, a: 'fade' }, Math.abs(x1 - x0), 0.05, Math.abs(z1 - z0), (x0 + x1) / 2, y, (z0 + z1) / 2);
  const along = Math.abs(x1 - x0) >= Math.abs(z1 - z0), len = along ? Math.abs(x1 - x0) : Math.abs(z1 - z0), n = Math.max(1, Math.floor(len / every));
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, jx = Math.sin(i * 12.9) * 0.12;
    if (along) shrub(b, p, Math.min(x0, x1) + len * t, (z0 + z1) / 2 + jx, r * (0.85 + 0.3 * ((i * 7) % 3) / 2), 0.7 + 0.15 * (i % 2), y);
    else shrub(b, p, (x0 + x1) / 2 + jx, Math.min(z0, z1) + len * t, r * (0.85 + 0.3 * ((i * 7) % 3) / 2), 0.7 + 0.15 * (i % 2), y);
  }
}
/** The world beyond the site: a farmland ring fading in at 110 to 180 m and a thin, dark tree line at 220 to 300 m (cheap: 6-sided cones). */
export function farContext(b, cx, cz, rng) {
  const p = 0, ts = rng(5);
  b.push({ p, m: 'r_farmX', s: false, a: 'fade' }, new THREE.RingGeometry(90, 700, 64, 3).rotateX(-Math.PI / 2).translate(cx, 0.05, cz));
  const up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), v3 = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < 46; i++) {   // low, wide clusters of foliage cards, dark grey-green (the hedgerow seen from the lot)
    const a = ts() * Math.PI * 2, d = 220 + ts() * 90;
    if (Math.sin(a * 5 + 1) + Math.sin(a * 11) * 0.5 < -0.6) continue;
    const tx = cx + Math.cos(a) * d, tz = cz + Math.sin(a) * d, th = 7 + ts() * 5, w = 9 + ts() * 7, o = { p, m: 'r_tlineC', e: false, s: false, a: 'fade' };
    b.push({ p, m: 'r_blob', e: false, s: false, a: 'fade' }, new THREE.PlaneGeometry(w * 1.7, w * 0.8).rotateX(-Math.PI / 2).translate(tx, 0.07, tz));   // dark ground band under the cluster
    for (let k = 0; k < 6; k++) {
      const sz = w * (0.7 + ts() * 0.5), ox = (ts() - 0.5) * w * 1.1, oy = sz * 0.25 - th * 0.15 + ts() * th * 0.55, oz = (ts() - 0.5) * w * 0.7;   // sunk 15 % of the height into the ground
      q.setFromUnitVectors(up, v3.set((ts() - 0.5) * 0.8, 1, (ts() - 0.5) * 0.8).normalize());
      b.push(o, new THREE.PlaneGeometry(sz, sz * 0.5).rotateY(ts() * 3.14).applyMatrix4(m4.compose(v3.set(tx + ox, oy, tz + oz), q, one)));
    }
  }
}
/** A road round a rectangle (x0..x1, z0..z1 is its OUTER edge), width w, with a light concrete kerb on the inner edge: the site is a parcel, not an island. */
export function roadRing(b, x0, x1, z0, z1, w = 11) {
  const o = { p: 0, m: 'r_asphR', e: false, s: false, a: 'fade' }, k = { p: 0, m: 'r_conc', e: false, s: false };
  b.box(o, x1 - x0, 0.04, w, (x0 + x1) / 2, 0, z0 + w / 2); b.box(o, x1 - x0, 0.04, w, (x0 + x1) / 2, 0, z1 - w / 2);
  b.box(o, w, 0.04, z1 - z0 - 2 * w, x0 + w / 2, 0, (z0 + z1) / 2); b.box(o, w, 0.04, z1 - z0 - 2 * w, x1 - w / 2, 0, (z0 + z1) / 2);
  const ix0 = x0 + w, ix1 = x1 - w, iz0 = z0 + w, iz1 = z1 - w;
  b.box(k, ix1 - ix0 + 0.25, 0.15, 0.25, (ix0 + ix1) / 2, 0, iz0); b.box(k, ix1 - ix0 + 0.25, 0.15, 0.25, (ix0 + ix1) / 2, 0, iz1);
  b.box(k, 0.25, 0.15, iz1 - iz0, ix0, 0, (iz0 + iz1) / 2); b.box(k, 0.25, 0.15, iz1 - iz0, ix1, 0, (iz0 + iz1) / 2);
}
/** A flat roof slab (single-ply membrane) on a ghost box, so its top is not a wall texture. */
export function roofCap(b, cx, cz, w, d, y) {
  b.box({ p: 0, m: 'r_tpo', e: false, s: false }, w - 0.3, 0.08, d - 0.3, cx, y, cz);
  for (const [bw, bd, bx, bz] of [[w, 0.3, cx, cz - d / 2 + 0.15], [w, 0.3, cx, cz + d / 2 - 0.15], [0.3, d, cx - w / 2 + 0.15, cz], [0.3, d, cx + w / 2 - 0.15, cz]])
    b.box({ p: 0, m: 'r_cop', e: false, s: false }, bw, 0.25, bd, bx, y, bz);   // coping round the edge
}
