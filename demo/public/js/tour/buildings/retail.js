// Shared realistic look of the retail buildings (A anchor, B inline, C pad). Used only when the tour page asks for it (stage option
// `photo`, config.real): the same builds, with procedural materials, the HQ's sky and lighting, real-world car models, contact
// shadows and AO decals. Everything is drawn in code (real.js); the HQ's cars, glass, asphalt, trees and people are reused as they are.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { plasterTex, brickTex, soilTex, ribbedTex, membraneTex, concreteTex, grassTex, farmTex, blockTex, asphaltTex, weather, std } from '../real.js';
import { materials as HQM } from './hq.js';
import { worker } from './site.js';

const lazy = (f) => { let v; return () => (v ||= f()); };
const maps = (m, t, bump = 0) => { m.map = t.map; if (t.bump && bump) { m.bumpMap = t.bump; m.bumpScale = bump; } return m; };
const plain = (color, rough, metal = 0, snow) => () => { const m = std(color, rough, metal); m.userData.color = color; if (snow) m.userData.snow = snow; return m; };
const hash = (m, fragment, lit = '') => {   // world-position shader tweak (leaf breakup, ground de-tiling); vWp is the world position; lit: a tweak to the lit colour (outgoingLight)
  m.customProgramCacheKey = () => fragment + lit;   // one program per tweak (three keys programs on the hook's source, which is the same text for all of these)
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <color_fragment>', '#include <color_fragment>\n' + fragment).replace('#include <opaque_fragment>', lit + '\n#include <opaque_fragment>');
  };
  return m;
};

/** The kit's palette keys (cars, trees, poles, units, roofs) mapped onto the realistic materials below; a building adds its own overrides. */
export const REMAP = {
  trim: 'r_trim', rim: 'r_rim', steel: 'r_steel', line: 'r_dark', concrete: 'r_conc', light: 'r_lamp', car: 'r_car', blob: 'r_blob', ao: 'r_ao', tint: 'r_tintg',
  wall: 'r_panel', duct: 'r_duct', glass: 'r_glass', ghost: 'r_nbr', ghostGlass: 'r_glass', asphalt: 'r_asphL', earth: 'r_dirt', floor: 'r_floor', roof: 'r_cop',
  gas: 'r_yellowm', accent: 'r_accent', conifer: 'r_pine', bark: 'r_bark', leaf: 'r_leaf', snow: 'r_snow', leafc: 'r_leafc', tail: 'r_red', wood: 'r_ply', tree: 'r_mulch', stone: 'r_stone',
};
/** Materials that bring their own UVs (alpha-map decals) or swap the flat-face UVs. */
export const KEEP_UV = ['r_blob', 'r_ao', 'r_leafc', 'r_tlineC', 'r_pile', 'r_pileG'];   // r_leafc, r_tlineC: opaque crowns, no UVs at all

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
export const FOG = [150, 700];   // clear air. r8 G14: the haze is complete where the 1400 m ground plane ends (700 m), so the ground has no far edge, and starts at 150 m so the far tree lines (215 to 300 m) sit back in it (was 200 to 820)
const lawn = lazy(() => { const g = grassTex(6, 1024, true).map; g.repeat.set(1400 / 20, 1400 / 20); g.needsUpdate = true; return g; });
export const ground = () => ({ map: lawn() });

/** Materials for one building. o: { panel (tilt-up paint), trim (cornice, pilasters), eifs, accent (sign band, canopy fascia), brick, nbr (neighbours),
 *  topY (parapet height for the wall shader), center [x, z] (where the farmland ring is centred) }. */
export function makeMaterials(o = {}) {
  const { panel = '#cfc9bc', trim = '#8f897d', eifs = '#d6cfbf', accent = '#2f4f72', brick = '#8a4f3d', nbr = '#b9b3a6', topY = 8.9, center = [0, 0], block = '#8b8882' } = o;
  const T = {
    panel: lazy(() => plasterTex({ base: '#ffffff', seed: 51, reveal: 1.8, tile: 3.6 })), eifs: lazy(() => plasterTex({ base: '#ffffff', seed: 52, tile: 3.6, speck: 5000, grainAmp: 18 })),
    brick: lazy(() => brickTex({ base: brick, seed: 61 })), block: lazy(() => blockTex(block, 3, '#8a867e')),
    // r9 M11: bare ground on a 16 m tile with no tyre-rut bands, the lot on a 16 m tile with no track bands (the 8 m tiles read as a plaid and a grid of blotches)
    soil: lazy(() => soilTex({ m: 16, ruts: false })), gravel: lazy(() => soilTex({ base: '#8a8780', stones: 1.4, seed: 72, m: 16, ruts: false })),
    asph: lazy(() => asphaltTex({ base: '#45423d', m: 16, cracks: 8, patches: 4, blotches: 8, seed: 5 })),
    road: lazy(() => asphaltTex({ base: '#403d3a', m: 24, cracks: 9, patches: 4, blotches: 10, seed: 15, lightPatches: 4, stains: 8, sealed: 4 })),   // the street: the HQ's recipe on a 24 m tile, no track bands
   // M19: a warm grey, so a lane in shade does not go navy under the blue sky
    deck: lazy(() => ribbedTex({ base: '#aeb3b8', ribs: 4, pitch: 0.15, th: 1.2, W: 256, H: 256, seed: 8, dirt: 0.04 })),
    tpo: lazy(() => membraneTex('#a7aaa7', 27)), cast: lazy(() => concreteTex('#a4a198', 14, false)), floor: lazy(() => concreteTex('#b8b6ae', 24)),
    farm: lazy(() => farmTex(41, true)), cmu: lazy(() => blockTex('#9a9893', 4, '#7f7b74')),
  };
  const WALL = { topY, base: 0.36, baseH: 0.7, band: 0.1, streak: 0.12 };
  const tex = (t, rough, metal, bump, e = {}) => () => {
    const m = maps(std('#ffffff', rough, metal), T[t](), bump);
    m.userData.color = '#ffffff';
    if (e.snow) m.userData.snow = e.snow;
    if (e.tint) { m.color.set(e.tint); m.userData.color = e.tint; }
    return e.weather ? weather(m, { key: t + (e.key || ''), ...e.weather }) : m;
  };
  // slow world-space waves over a tiled ground texture, so no two tiles look the same from the air (M11)
  const DETILE = 'float dn = sin(vWp.x * 0.117 + sin(vWp.z * 0.071) * 2.1) * sin(vWp.z * 0.093 + sin(vWp.x * 0.053) * 1.7) + 0.5 * sin(vWp.x * 0.31 + vWp.z * 0.23) * sin(vWp.z * 0.37 - vWp.x * 0.19); diffuseColor.rgb *= 1.0 + 0.09 * dn;';
  const crown = (color, glsl) => () => { const m = hash(std(color, 1), glsl); m.userData.color = color; return m; };   // opaque, vertex-coloured foliage
  const keep = ['r_trim', 'r_rim', 'r_steel', 'r_dark', 'r_conc', 'r_lamp', 'r_car', 'r_blob', 'r_ao', 'r_tintg', 'r_duct', 'r_glass', 'r_asphR', 'r_pine', 'r_bark', 'r_birch',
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
    // r9 M5: tree crowns are opaque lobes (kit.leafCrown) with a soft leaf dapple: broad light and shade, and a finer one that fades out by 60 m (nothing sub-pixel to shimmer)
    r_leafc: crown('#ffffff', 'vec3 lq = vWp * 7.0; lq += 1.6 * sin(lq.yzx * 0.61 + 1.7); float l1 = sin(vWp.x * 2.3 + sin(vWp.y * 1.9) * 1.7) * sin(vWp.z * 2.1 + sin(vWp.x * 1.7) * 1.3); float l2 = sin(lq.x) * sin(lq.y + 1.3 * sin(lq.z)) * sin(lq.z + 0.7 * sin(lq.x)); diffuseColor.rgb *= 1.0 + 0.12 * l1 + 0.34 * l2 * (1.0 - smoothstep(18.0, 55.0, length(vViewPosition)));'),
    r_tlineC: plain('#ffffff', 1),   // r9 M10: the far tree line, opaque rounded crowns tinted per crown (farContext)
    // r9 M19: the lit colour is pulled 70 % to grey, so a lane in shade (lit by the blue sky alone) reads as asphalt, not as navy water
    r_asphL: () => hash(tex('asph', 1, 0, 1.2)(), DETILE, 'outgoingLight = mix(outgoingLight, vec3(dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722))) * vec3(1.03, 1.0, 0.97), 0.7);'),
    r_asphR: () => hash(tex('road', 1, 0, 1.2)(), DETILE, 'outgoingLight = mix(outgoingLight, vec3(dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722))) * vec3(1.03, 1.0, 0.97), 0.7);'),
    r_dirt: () => hash(tex('soil', 1, 0, 1.2)(), DETILE), r_gravel: () => hash(tex('gravel', 1, 0, 1.4)(), DETILE), r_pile: tex('soil', 1, 0, 1.2), r_pileG: tex('gravel', 1, 0, 1.4),   // piles bring planar world UVs
    r_deck: tex('deck', 0.45, 0.7, 0.6),   // galvanized 1.5 in metal deck
    r_tpo: tex('tpo', 0.55, 0, 0, { snow: '#eef2f6' }),   // white single-ply roof
    // r7 K2: the ghosted deck over a roof cut-away (phases 4-5): the closed deck's ribs, faint, so the roof reads closed and the
    // work inside shows through. Always blended, no depth, no shadow; drawn after the interior and its edge lines.
    r_ghost: () => {
      const m = maps(std('#eef3f7', 0.5, 0.1), T.deck());
      Object.assign(m, { transparent: true, depthWrite: false });
      Object.assign(m.userData, { color: '#eef3f7', overlay: true, opacity: 0.58, order: 1.25 });   // r9 M4: 0.3 was close to invisible over bright steel (the roof read as missing)
      return m;
    },
    r_cast: tex('cast', 0.9, 0, 0.8),   // formed concrete (footings, walls, curbs): no joints
    r_slab: tex('floor', 0.85, 0, 0.3, { tint: '#8f8c85' }),   // an old slab, worn grey (inline store, before the new floor)
    r_floor: tex('floor', 0.4, 0, 0.3),
    r_prim: plain('#8d8f8c', 0.55, 0.35), r_spr: plain('#6e2a22', 0.6, 0.3), r_vest: plain('#c9ea2e', 0.7), r_vesto: plain('#ff7a1a', 0.7), r_ptoilet: plain('#3f7f97', 0.55), r_screen: plain('#2a4333', 0.9), r_post: plain('#a3a7ab', 0.5, 0.6),
    r_sign: plain('#8c949a', 0.6, 0.1), r_oxide: plain('#7a4a3b', 0.6, 0.3),   // shop-primed grey joists, red-oxide columns and beams
    r_stud: plain('#b8bdc2', 0.4, 0.85), r_gyp: plain('#e1dfd8', 0.95), r_ply: plain('#b08d58', 0.85), r_ceil: plain('#e6e5e0', 0.95),
    r_yellowm: plain('#d9a517', 0.55, 0.2), r_orange: plain('#d4631f', 0.7), r_accent: plain(accent, 0.45, 0.25), r_snow: plain('#eef2f6', 1),
    r_tlineS: plain('#456a36', 1), r_led: plain('#f1efe8', 0.5, 0.1), r_form: plain('#c2a574', 0.9), r_fab: plain('#232425', 0.9),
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
/** A standing person for scale (r9 M24): the site crew's jointed figure in plain clothes (site.worker, civ), so arms hang by the
 *  body and the head sits on a neck. Was a cylinder with stick arms and a floating head. */
export function person(b, p, x, z, ry, k, tall = 1, y = 0) { worker(b, p, x, z, ry, k, tall, y, true); }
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
/** The world beyond the site: a farmland ring fading in at 110 to 180 m and, at 215 to 300 m, hedgerows: runs of rounded crowns with a soft
 *  shade band under each run. r9 M10: opaque crowns (were alpha cards: stepped edges, shimmer, lone dark sprites on open grass). */
export function farContext(b, cx, cz, rng) {
  const p = 0, ts = rng(5), col = new THREE.Color();
  b.push({ p, m: 'r_farmX', s: false, a: 'fade' }, new THREE.RingGeometry(90, 700, 64, 3).rotateX(-Math.PI / 2).translate(cx, 0.05, cz));
  for (let i = 0; i < 9; i++) {
    const a = (i + ts() * 0.7) * Math.PI * 2 / 9, d = 215 + ts() * 85, len = 50 + ts() * 90, dir = a + Math.PI / 2 + (ts() - 0.5) * 0.9, n = Math.round(len / 6.5);
    const x0 = cx + Math.cos(a) * d, z0 = cz + Math.sin(a) * d, ux = Math.cos(dir), uz = Math.sin(dir);
    b.push({ p, m: 'r_blob', e: false, s: false, a: 'fade' }, new THREE.PlaneGeometry(16, len + 14).rotateX(-Math.PI / 2).rotateY(Math.PI / 2 - dir).translate(x0, 0.07, z0));   // shade under the run
    for (let k = 0; k < n; k++) {
      const t = (k + 0.5) / n - 0.5, h = 7 + ts() * 6, w = 5 + ts() * 4.5, off = (ts() - 0.5) * 5;
      col.set('#4d6340').offsetHSL((ts() - 0.5) * 0.04, 0, (ts() - 0.5) * 0.06);
      b.push({ p, m: 'r_tlineC', e: false, s: false, a: 'fade', tint: '#' + col.getHexString() },
        _blob().clone().scale(w, h * 0.62, w * 0.9).translate(x0 + ux * len * t - uz * off, h * 0.42, z0 + uz * len * t + ux * off));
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
