// Shared realistic look of the retail buildings (A anchor, B inline, C pad). Used only when the tour page asks for it (stage option
// `photo`, config.real): the same builds, with procedural materials, the HQ's sky and lighting, real-world car models, contact
// shadows and AO decals. Everything is drawn in code (real.js); the HQ's cars, glass, asphalt, trees and people are reused as they are.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { plasterTex, brickTex, soilTex, ribbedTex, membraneTex, concreteTex, grassTex, farmTex, blockTex, asphaltTex, weather, std } from '../real.js';
import { materials as HQM } from './hq.js';
export { entryGlow } from './hq.js';
import { worker, local } from './site.js';

const lazy = (f) => { let v; return () => (v ||= f()); };
const TEX = {}, memo = (k, f) => () => (TEX[k] ||= f());   // one texture per recipe for all the buildings (each used to bake its own copy on its first visit)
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
// crisper shadows, near-white sky fill (O25: the sky-blue fill was a cool cast); the dark theme is a blue-hour dusk (r6 ad-1 #8: one step brighter and greener than r6 T2). The retail lots are fresher, so the paint is less worn ----
export const RIG = {
  sky: 'clear',
  env: { light: 0.9, dark: 0.75 },
  hemi: { light: ['#dde6ee', '#8a8474', 1.0], dark: ['#7f8ca6', '#3f4436', 1.1] },   // O25 (C57, CV-M1): near-white sky fill and warm-grey ground bounce, no cool cast; a calmer dusk fill (was #6a88c0, violet greys)
  sun: { light: ['#ffe0b0', 2.65], dark: ['#d9caab', 1.7] },   // O25: dusk sun a touch less red (was #e2c8a8), so dark-theme greys stay neutral, not violet
  amb: { light: 0.03, dark: 0.15 },
  exposure: { light: 1.08, dark: 1.42 },
  shadowR: 3, bg: 1, paint: 0.92,
};
export const FOG = [150, 700];   // clear air. r8 G14: the haze is complete where the 1400 m ground plane ends (700 m), so the ground has no far edge, and starts at 150 m so the far tree lines (215 to 300 m) sit back in it (was 200 to 820)
const lawn = lazy(() => { const g = grassTex(6, 1024, true).map; g.repeat.set(1400 / 20, 1400 / 20); g.needsUpdate = true; return g; });
export const ground = () => ({ map: lawn() });

/** Materials for one building. o: { panel (tilt-up paint), trim (cornice, pilasters), eifs, accent (sign band, canopy fascia), brick, nbr (neighbours),
 *  topY (parapet height for the wall shader), center [x, z] (where the farmland ring is centred) }. */
export function makeMaterials(o = {}) {
  const { panel = '#cfc9bc', trim = '#8f897d', eifs = '#d6cfbf', accent = '#2f4f72', brick = '#8a4f3d', nbr = '#b9b3a6', topY = 8.9, center = [0, 0], block = '#8b8882' } = o;
  const T = {
    panel: memo('panel', () => plasterTex({ base: '#ffffff', seed: 51, reveal: 1.8, tile: 3.6 })), eifs: memo('eifs', () => plasterTex({ base: '#ffffff', seed: 52, tile: 3.6, speck: 5000, grainAmp: 18 })),
    brick: memo('brick' + brick, () => brickTex({ base: brick, seed: 61 })), block: memo('block' + block, () => blockTex(block, 3, '#8a867e')),
    // r9 M11: bare ground on a 16 m tile with no tyre-rut bands, the lot on a 16 m tile with no track bands (the 8 m tiles read as a plaid and a grid of blotches)
    soil: memo('soil', () => soilTex({ m: 16, ruts: false })), gravel: memo('gravel', () => soilTex({ base: '#8a8780', stones: 1.4, seed: 72, m: 16, ruts: false })),
    asph: memo('asph', () => asphaltTex({ base: '#3d3b39', m: 16, cracks: 8, patches: 4, blotches: 8, seed: 5 })),
    road: memo('road', () => asphaltTex({ base: '#403d3a', m: 24, cracks: 9, patches: 4, blotches: 10, seed: 15, lightPatches: 4, stains: 8, sealed: 4 })),   // the street: the HQ's recipe on a 24 m tile, no track bands
   // M19: a warm grey, so a lane in shade does not go navy under the blue sky
    deck: memo('deck', () => ribbedTex({ base: '#aeb3b8', ribs: 4, pitch: 0.15, th: 1.2, W: 256, H: 256, seed: 8, dirt: 0.04 })),
    tpo: memo('tpo', () => membraneTex('#c8cac6', 27)), cast: memo('cast', () => concreteTex('#a4a198', 14, false)), floor: memo('floor', () => concreteTex('#b8b6ae', 24)),
    farm: memo('farm', () => farmTex(41, true)), cmu: memo('cmu', () => blockTex('#9a9893', 4, '#7f7b74')),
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
  const keep = ['r_glow', 'r_trim', 'r_rim', 'r_steel', 'r_dark', 'r_conc', 'r_lamp', 'r_car', 'r_blob', 'r_ao', 'r_tintg', 'r_duct', 'r_glass', 'r_asphR', 'r_pine', 'r_bark', 'r_birch',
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
    // D206: storefront glass read milky beige at walking range: the entrance wash laid over it by day, and the HQ glass's sky-grey
    // gradient over 4-5 m panes. Own instances on the same programs (the HQ keeps its O7 glass); the dark-theme glow stays 0.55 x 1.3
    r_glass: () => { const m = Object.assign(HQM.r_glass(), { envMapIntensity: 0.55, roughness: 0.08 }); m.userData.grad.value = 0.25; return m; },
    r_glow: () => { const m = HQM.r_glow(); Object.assign(m.userData, { opacity: 0.1, dusk: 7.15 }); return m; },
    // r9 M5: tree crowns are opaque lobes (kit.leafCrown) with a soft leaf dapple: broad light and shade, and a finer one that fades out by 60 m (nothing sub-pixel to shimmer)
    r_leafc: crown('#ffffff', 'vec3 lq = vWp * 7.0; lq += 1.6 * sin(lq.yzx * 0.61 + 1.7); float l1 = sin(vWp.x * 2.3 + sin(vWp.y * 1.9) * 1.7) * sin(vWp.z * 2.1 + sin(vWp.x * 1.7) * 1.3); float l2 = sin(lq.x) * sin(lq.y + 1.3 * sin(lq.z)) * sin(lq.z + 0.7 * sin(lq.x)); diffuseColor.rgb *= 1.0 + 0.12 * l1 + 0.34 * l2 * (1.0 - smoothstep(18.0, 55.0, length(vViewPosition)));'),
    r_tlineC: plain('#ffffff', 1),   // r9 M10: the far tree line, opaque rounded crowns tinted per crown (farContext)
    // r9 M19: the lit colour is pulled 70 % to grey, so a lane in shade (lit by the blue sky alone) reads as asphalt, not as navy water
    r_asphL: () => hash(tex('asph', 1, 0, 1.2)(), DETILE, 'outgoingLight = mix(outgoingLight, vec3(dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722))) * vec3(1.03, 1.0, 0.97), 0.7);'),
    r_asphR: () => hash(tex('road', 1, 0, 1.2)(), DETILE, 'outgoingLight = mix(outgoingLight, vec3(dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722))) * vec3(1.03, 1.0, 0.97), 0.7);'),
    r_dirt: () => hash(tex('soil', 1, 0, 1.2)(), DETILE), r_gravel: () => hash(tex('gravel', 1, 0, 1.4)(), DETILE), r_pile: tex('soil', 1, 0, 1.2), r_pileG: tex('gravel', 1, 0, 1.4),   // piles bring planar world UVs
    r_deck: tex('deck', 0.45, 0.7, 0.6),   // galvanized 1.5 in metal deck
    r_tpo: tex('tpo', 0.55, 0, 0, { snow: '#eef2f6' }),   // white single-ply roof (C41: base #c8cac6, reads white in sun; was #a7aaa7, blue-grey)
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
    r_leaf: () => hash(std('#4f9434', 1), 'float lo = 0.5 + 0.5 * sin(vWp.x * 1.7 + sin(vWp.z * 1.3) * 2.0) * cos(vWp.y * 2.3 + vWp.z * 1.9); float ln = fract(sin(dot(floor(vWp * 7.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453); diffuseColor.rgb *= (0.62 + 0.4 * lo + 0.2 * ln) * (0.62 + 0.45 * smoothstep(1.5, 8.0, vWp.y));'),
    r_shrub: () => hash(std('#44822e', 1), 'vec3 lc = floor(vWp * 5.0); float ln = fract(sin(dot(lc, vec3(12.9898, 78.233, 37.719))) * 43758.5453); diffuseColor.rgb *= 0.66 + 0.55 * ln;'),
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
/** C47: a clump of annuals about 0.5 m across: a low leafy mound dotted with blooms, muted red, yellow or warm white (no pink or violet).
 *  On the shade trees' leaf key (r_leafc, vertex colour, season normal), so at phase 6 it costs no draw call and is gone in snow like the leaves. */
const BLOOM = ['#9a4632', '#c9a640', '#dcd8cc', '#8e3e2e', '#bf9c3c', '#d4cfc2'];   // reds leaning orange, so a shaded side under the blue sky never turns magenta
const _dot = lazy(() => { const g = new THREE.IcosahedronGeometry(1, 0); g.deleteAttribute('uv'); g.deleteAttribute('normal'); const m = mergeVertices(g); m.computeVertexNormals(); return m; });
export function flowers(b, p, x, z, i, y = 0) {
  const o = { p, m: 'r_leafc', e: false, season: ['normal'] }, c = BLOOM[i % BLOOM.length];
  b.push({ ...o, tint: '#4e7a36' }, _blob().clone().scale(0.25, 0.14, 0.22).translate(x, y + 0.11, z));
  for (let k = 0; k < 6; k++) {   // blooms over the top, 8-9 cm (over the 6 cm thin-things floor)
    const a = k * 2.4 + i, r = k ? 0.15 : 0;
    b.push({ ...o, tint: c }, _dot().clone().scale(0.085, 0.065, 0.085).translate(x + r * Math.cos(a), y + 0.23 - r * 0.15, z + r * 0.9 * Math.sin(a)));
  }
}
/** A planting bed: mulch (r_mulch) with a row of shrubs along its length, and `fl` flower clumps along its front (+z, or +x) edge. */
export function bed(b, p, x0, z0, x1, z1, every = 1.4, r = 0.55, y = 0, fl = 0) {
  b.box({ p, m: 'r_mulch', e: false, s: false, a: 'fade' }, Math.abs(x1 - x0), 0.05, Math.abs(z1 - z0), (x0 + x1) / 2, y, (z0 + z1) / 2);
  const along = Math.abs(x1 - x0) >= Math.abs(z1 - z0), len = along ? Math.abs(x1 - x0) : Math.abs(z1 - z0), n = Math.max(1, Math.floor(len / every));
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, jx = Math.sin(i * 12.9) * 0.12, jun = i % 3 === 2;   // C50: every third plant a low, wide juniper
    const sr = jun ? r * 1.45 : r * (0.85 + 0.3 * ((i * 7) % 3) / 2), sh = jun ? 0.45 : 0.7 + 0.15 * (i % 2);
    if (along) shrub(b, p, Math.min(x0, x1) + len * t, (z0 + z1) / 2 + jx, sr, sh, y);
    else shrub(b, p, (x0 + x1) / 2 + jx, Math.min(z0, z1) + len * t, sr, sh, y);
  }
  for (let j = 0; j < fl; j++) {
    const u = Math.min(along ? x0 : z0, along ? x1 : z1) + len * (j + 0.5) / fl, e = (along ? Math.max(z0, z1) : Math.max(x0, x1)) - 0.25;
    flowers(b, p, along ? u : e, along ? e : u, j, y + 0.05);
  }
}
/** The world beyond the site (r10, owner: "a seamless map", no "circular things"): the lawn runs on to the horizon as one piece of land
 *  (the stage's ground plane; the fog closes where it ends), and tree lines stand along straight field lines parallel to the streets, 215 m
 *  out and beyond, with a soft shade band under each. C53: no two runs alike: a woodlot (two staggered rows, 12-19 m, darker) or a hedgerow
 *  (6-10 m), its canopy rising and falling along the run with now and then a taller tree; and beyond them, 470-560 m out in the haze,
 *  wide low masses of far woods (fogged, no shadow). st: the streets() of this site, so no crown stands on a roadway. */
export function farContext(b, cx, cz, rng, st) {
  const p = 0, ts = rng(5), col = new THREE.Color(), T = { p, m: 'r_tlineC', e: false, s: false, a: 'fade' };
  const road = (x, z, m = 9) => st && ((z > st.z0 - m && z < st.z0 + (st.w || 11) + m) || (x > st.x0 - m && x < st.x0 + (st.w || 11) + m));
  const crown = (x, z, h, w, d, c) => b.push({ ...T, tint: '#' + c.getHexString() }, _blob().clone().scale(w, h * 0.62, d).translate(x, h * 0.42, z));
  for (const [alongX, off] of [[1, -225], [1, -345], [1, 250], [1, 370], [0, -235], [0, -360], [0, 255], [0, 380]]) {
    for (let run = 0, at = -400 + ts() * 60; run < 3 && at < 380; run++) {
      const len = 55 + ts() * 95, mid = at + len / 2, wood = ts() < 0.45, pts = [];
      const base = wood ? 12 + ts() * 7 : 6 + ts() * 4, pitch = wood ? 13 : 8.5, rows = wood ? 2 : 1, ph = ts() * 6, tone = wood ? '#3f5e35' : ts() < 0.3 ? '#566b3a' : '#4a6a3a';
      const n = Math.round(len / pitch);
      at += len + 70 + ts() * 150;
      for (let r = 0; r < rows; r++) for (let k = 0; k < n; k++) {
        if (r && (k * 7 + n) % 5 > 2) continue;   // the back row is broken: about 3 crowns in 5
        const t = (k + 0.5 + r * 0.5) / n - 0.5, u = mid + len * t, o2 = (rows > 1 ? (r - 0.5) * 9 : 0) + (ts() - 0.5) * 5;
        const h = base * (0.78 + 0.3 * Math.sin(u * 0.07 + ph)) * (ts() < 0.12 ? 1.35 : 0.9 + ts() * 0.2), w = (wood ? 8.5 : 6) + ts() * 4;
        pts.push([alongX ? cx + u : cx + off + o2, alongX ? cz + off + o2 : cz + u, h, w, (ts() - 0.5) * 0.04, (ts() - 0.5) * 0.06]);
      }
      if (pts.some(([x, z]) => road(x, z))) continue;   // a run that would cross a street is left out whole
      const dep = rows > 1 ? 26 : 16;
      b.push({ p, m: 'r_blob', e: false, s: false, a: 'fade' }, new THREE.PlaneGeometry(alongX ? len + 14 : dep, alongX ? dep : len + 14).rotateX(-Math.PI / 2).translate(alongX ? cx + mid : cx + off, 0.07, alongX ? cz + off : cz + mid));   // shade under the run
      for (const [x, z, h, w, hue, lum] of pts) crown(x, z, h, alongX ? w : w * 0.9, alongX ? w * 0.9 : w, col.set(tone).offsetHSL(hue, 0, lum));
    }
  }
  for (const [alongX, off] of [[1, -500], [1, 530], [0, -515], [0, 545]]) {   // far woods: broad, merged domes of uneven height (5k tris or fewer)
    for (let u = -330 + ts() * 40; u < 330;) {   // past about 330 m along (600 m away) the haze has them
      const w = 32 + ts() * 18, h = 14 + ts() * 10, x = alongX ? cx + u : cx + off + (ts() - 0.5) * 30, z = alongX ? cz + off + (ts() - 0.5) * 30 : cz + u;
      u += w * (1.05 + ts() * 0.5);
      if (road(x, z, w + 9)) continue;
      const g = _blob().clone(), q = g.attributes.position;   // a lumpy top, not a smooth lens: each vertex in or out by up to 18 %
      for (let i = 0; i < q.count; i++) { const k = 1 + (ts() - 0.5) * 0.36 * Math.max(0, q.getY(i) + 0.3); q.setXYZ(i, q.getX(i) * k, q.getY(i) * k, q.getZ(i) * k); }
      g.computeVertexNormals();
      b.push({ ...T, tint: '#' + col.set('#3d5a3a').offsetHSL((ts() - 0.5) * 0.03, -0.05, (ts() - 0.5) * 0.05).getHexString() }, g.scale(alongX ? w : w * 0.7, h * 0.62, alongX ? w * 0.7 : w).translate(x, h * 0.12, z));   // sunk to below its waist: a dome, never a lens with pointed ends
    }
  }
}
/** r10 (owner: "a seamless map with a road leading into it"): the parcel stands on a street corner. One street runs east-west along the
 *  front (z0 .. z0 + w) and one north-south on the east (x0 .. x0 + w), both to the horizon (700 m, where the fog closes): a kerbed
 *  sidewalk on the parcel side, kerbs on the far sides, a yellow centre line. drives: [xa, xb, zLot] driveway aprons from the lot's
 *  edge to the front street; lanes: [za, zb, xLot] the same to the side street. Was roadRing: a closed road round the parcel that led nowhere. */
export function streets(b, { z0, x0, w = 11, drives = [], lanes = [] }) {
  const E = 700, L = 260, z1 = z0 + w, x1 = x0 + w, f = { p: 0, e: false, s: false };
  const A = { ...f, m: 'r_asphR', a: 'fade' }, D = { ...f, m: 'r_asphL', a: 'fade' }, K = { ...f, m: 'r_conc' }, Y = { ...f, m: 'r_yel2' }, WH = { ...f, m: 'r_white' };
  const runs = (a, c, gaps) => { const out = []; let s = a; for (const [g0, g1] of [...gaps].sort((u, v) => u[0] - v[0])) { out.push([s, g0]); s = g1; } out.push([s, c]); return out; };
  b.box(A, 2 * E, 0.04, w, 0, 0, z0 + w / 2);
  b.box(A, w, 0.04, E + z0, x0 + w / 2, 0, (z0 - E) / 2); b.box(A, w, 0.04, E - z1, x0 + w / 2, 0, (z1 + E) / 2);
  for (const [a, c] of runs(-E, x0, drives)) b.box(K, c - a, 0.15, 2, (a + c) / 2, 0, z0 - 1);            // front sidewalk; its street edge is the kerb
  for (const [a, c] of runs(-E, z0 - 2, lanes)) b.box(K, 2, 0.15, c - a, x0 - 1, 0, (a + c) / 2);         // side-street sidewalk
  for (const [a, c] of [[-E, x0], [x1, E]]) b.box(K, c - a, 0.15, 0.25, (a + c) / 2, 0, z1 + 0.125);      // far kerbs
  b.box(K, E - x1, 0.15, 0.25, (x1 + E) / 2, 0, z0 - 0.125);
  for (const [a, c] of [[-E, z0], [z1, E]]) b.box(K, 0.25, 0.15, c - a, x1 + 0.125, 0, (a + c) / 2);
  b.box(K, 0.25, 0.15, E - z1, x0 - 0.125, 0, (z1 + E) / 2);
  for (const [a, c] of [[-L, x0 - 5], [x1 + 5, L]]) b.box(Y, c - a, 0.02, 0.3, (a + c) / 2, 0.05, z0 + w / 2);   // centre lines, stopped short of the crossing
  for (const [a, c] of [[-L, z0 - 5], [z1 + 5, L]]) b.box(Y, 0.3, 0.02, c - a, x0 + w / 2, 0.05, (a + c) / 2);
  b.box(WH, 0.45, 0.01, w / 2 - 0.5, x0 - 3, 0.045, z0 + w * 0.75); b.box(WH, w / 2 - 0.5, 0.01, 0.45, x0 + w * 0.25, 0.045, z0 - 3);   // stop bars at the crossing
  for (const [a, c, zl] of drives) {
    b.box(D, c - a, 0.04, z0 - zl, (a + c) / 2, 0, (zl + z0) / 2);
    for (const x of [a, c]) b.box(K, 0.25, 0.15, z0 - zl, x, 0, (zl + z0) / 2);
    b.box(WH, (c - a) / 2 - 0.5, 0.01, 0.45, a + (c - a) * 0.75, 0.045, z0 - 1.2);                          // the way out stops at the street
  }
  for (const [a, c, xl] of lanes) {
    b.box(D, x0 - xl, 0.04, c - a, (xl + x0) / 2, 0, (a + c) / 2);
    for (const z of [a, c]) b.box(K, x0 - xl, 0.15, 0.25, (xl + x0) / 2, 0, z);
  }
  return { z0, x0, w };
}
/** A flat roof slab (single-ply membrane) on a ghost box, so its top is not a wall texture. */
export function roofCap(b, cx, cz, w, d, y) {
  b.box({ p: 0, m: 'r_tpo', e: false, s: false }, w - 0.3, 0.08, d - 0.3, cx, y, cz);
  for (const [bw, bd, bx, bz] of [[w, 0.3, cx, cz - d / 2 + 0.15], [w, 0.3, cx, cz + d / 2 - 0.15], [0.3, d, cx - w / 2 + 0.15, cz], [0.3, d, cx + w / 2 - 0.15, cz]])
    b.box({ p: 0, m: 'r_cop', e: false, s: false }, bw, 0.25, bd, bx, y, bz);   // coping round the edge
}
/** Rooftop gear on a strip centre's neighbour roofs (C49, was inline.js): per bay [sx, ax] (side, bay centre |x|) 1 to 2 RTUs on curbs,
 *  a yellow gas line with a branch to each, exhaust stubs with caps, 2 drains and, on every second bay, a hatch. y: the roof top.
 *  The z positions fit a 24 m deep roof (z -24..0). p0 'fade' option sets, so a build that already has them pays no draw call. */
export function roofGear(b, ry, bays) {
  const rs = { p: 0, e: false, s: false };
  bays.forEach(([sx, ax], k) => {
    const bx = sx * ax, u = (d) => bx + sx * d;   // bay centre, and an offset that mirrors across the strip
    const rt = (x, z, L, W, H) => b.rtuUnit({ p: 0, a: 'fade' }, x, ry, z, L, W, H, 0);
    rt(u(-1.8), -7 - (k % 2) * 1.5, 2.4, 1.5, 1.15); if (k % 2 === 0) rt(u(1.5), -16 + (k % 3) * 1.2, 2.0, 1.3, 1.05);   // 1 to 2 per bay
    const gx = u(3.9), gz0 = -4, gz1 = -16 + (k % 3) * 1.2;
    b.pipe({ ...rs, m: 'r_yellowm', fine: true }, [gx, ry + 0.25, gz0], [gx, ry + 0.25, gz1], 0.05, 6);
    for (const z of [-5.5, -9, -12.5, gz1]) b.box({ ...rs, m: 'r_dark' }, 0.16, 0.2, 0.16, gx, ry, z);   // pipe supports
    b.pipe({ ...rs, m: 'r_yellowm', fine: true }, [gx, ry + 0.25, -7 - (k % 2) * 1.5], [u(-1.8 + 0.7), ry + 0.25, -7 - (k % 2) * 1.5], 0.04, 6);
    b.pipe({ ...rs, m: 'r_yellowm', fine: true }, [gx, ry + 0.25, gz1], [u(1.5 + 0.5), ry + 0.25, gz1], 0.04, 6);
    for (const [x, z, h] of [[u(-4.6), -5, 0.55], [u(-4.2), -19.5, 0.7], [u(4.6), -21, 0.5]]) { b.cyl({ ...rs, m: 'r_steel' }, 0.14, h, x, ry, z, 'y', 6); b.cyl({ ...rs, m: 'r_dark' }, 0.22, 0.05, x, ry + h, z, 'y', 6); }   // exhaust stubs with caps
    for (const [x, z] of [[u(-4), -11.5], [u(4), -11.5]]) { b.cyl({ ...rs, m: 'r_dark' }, 0.34, 0.025, x, ry, z, 'y', 10); b.cyl({ ...rs, m: 'r_steel' }, 0.19, 0.12, x, ry, z, 'y', 8, 0.05); }   // drains
    if (k % 2 === 0) { b.box({ ...rs, m: 'r_steel' }, 0.95, 0.4, 1.15, u(-0.5), ry, -20.5); b.box({ ...rs, m: 'r_steel' }, 1.05, 0.08, 1.25, u(-0.5), ry + 0.4, -20.5); }   // roof hatch
  });
}
/** Raised parapet blocks (C42): for each [x0, x1, rise], a block in the wall's own finish from y up `rise`, 5 cm proud of the face at z
 *  and of both ends, d deep, under a coping cap that overhangs it 10 cm. Its foot is an exact abutment; no face is coplanar with another. */
export function parapetSteps(b, wall, cap, z, y, d, steps) {
  for (const [a, c, rise] of steps) {
    const x0 = Math.min(a, c), x1 = Math.max(a, c), zc = z + 0.05 - d / 2;
    b.box(wall, x1 - x0 + 0.1, rise, d, (x0 + x1) / 2, y, zc);
    b.box(cap, x1 - x0 + 0.3, 0.18, d + 0.2, (x0 + x1) / 2, y + rise, zc);
  }
}
/** A shopping-centre pylon sign (C45), panels facing local +-z: a plinth and two piers in the centre's own wall finish, a dark cabinet
 *  between them holding n blank tenant panels on both faces in two off-white tones (the top one larger; never letters), and a
 *  two-step cornice. Only option sets every retail centre already has at p0 (signBand's frame, the neighbour walls, roofCap's coping). */
export function pylon(b, x, z, ry, w = 2.6, h = 7.5, n = 5) {
  const f = local(b, x, z, ry), W = { p: 0, m: 'ghost' }, C = { p: 0, m: 'r_cop', e: false, s: false }, pw = 0.45, d = 0.9, y0 = 1.2, y1 = h - 0.75, cw = w - 2 * pw;
  f.box(W, w + 0.1, y0, d + 0.1, 0, 0, 0);                                              // plinth, 5 cm proud of the piers
  for (const s of [-1, 1]) f.box(W, pw, y1 - y0, d, s * (cw + pw) / 2, y0, 0);          // piers
  f.box({ p: 0, m: 'r_frame', e: false, a: 'fade' }, cw, y1 - y0, 0.5, 0, y0, 0);       // cabinet: abuts the piers, 0.2 m back from their faces
  const gap = 0.08, ph = (y1 - y0 - gap * (n + 1)) / (n + 0.6);
  for (let i = 0, y = y1 - gap; i < n; i++) {
    const hh = i ? ph : ph * 1.6; y -= hh;
    f.box({ p: 0, m: i % 2 ? 'r_lamp' : 'r_white', e: false, s: false }, cw - 0.16, hh, 0.58, 0, y, 0);   // panel, 4 cm proud of the cabinet
    y -= gap;
  }
  f.box(C, w + 0.2, 0.22, d + 0.2, 0, y1, 0); f.box(C, w + 0.5, 0.3, d + 0.5, 0, y1 + 0.22, 0);   // cornice band, then the wider cap
}
