// D. "Ivyland HQ": a realistic model of the real site, as built (no phases). Massing, layout and colours follow the owner's
// reference photos (2026-12-05: one aerial, five street views; docs/research/hq-reference.md, D24, realism sheet round 6).
// Hand-built boxes with procedural canvas materials (real.js: split-face block, ribbed metal, asphalt, concrete, lawn...),
// PBR values, a procedural sky and ACES tone mapping (config.realistic -> stage.applyRig). Nothing from any map is in the site.
// Local frame (metres, measured off the aerial at 0.152 m/px): +x east, +z south (the street), origin on the main
// building's centre line. Main building: a 73 x 30 m bar (blue metal, dock doors on the rear) with a 36 x 16 m tan block
// front between two courtyards; the blue gable building 2.3 m east of it; visitor lot in front (one-way aisle, angled
// stalls), fenced work yard with the fleet behind. stage.js turns the root by `yaw`.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng, lightPole } from './common.js';
import { blockTex, ribbedTex, stoneTex, concreteTex, asphaltTex, grassTex, membraneTex, doorTex, chainTex, twigTex, blobTex, aoTex, farmTex, foamTex, weather, std, drain } from '../real.js';

const YAW = (20 * Math.PI) / 180;
const rot = ([x, y, z]) => [x * Math.cos(YAW) + z * Math.sin(YAW), y, -x * Math.sin(YAW) + z * Math.cos(YAW)];

// Home first view (8.2): azimuth 35 deg (front-right), elevation 24 deg, distance = bounding radius x 1.35.
const CENTRE = [11, 2, 2];
const RADIUS = 98;   // buildings, lot, yard and the two streets
const AZ = (35 * Math.PI) / 180, EL = (24 * Math.PI) / 180, DIST = RADIUS * 1.35;
const camLocal = [CENTRE[0] + Math.sin(AZ) * Math.cos(EL) * DIST, CENTRE[1] + Math.sin(EL) * DIST, CENTRE[2] + Math.cos(AZ) * Math.cos(EL) * DIST];
const walk = rot([2, 0, 50]);

export const config = {
  realistic: true,        // own materials + rig (stage.applyRig): ACES, sky, sun, ground
  asBuilt: true,          // no build phases: the stepper hides (or hands over to another building on Home)
  yaw: YAW,
  target: rot(CENTRE),
  cam: rot(camLocal),
  fitW: 52,               // phone: half-width kept in frame (both buildings and the lot at any turn)
  fitTilt: 0.3,           // phone: camera higher so roof and lot fill the frame top (art review r2-3 S1)
  targetCompact: rot([14, 3, 2]),
  minD: 22,
  maxD: 215,
  spin: 1,                // auto-rotate speed: one turn per 60 s
  walk: { x: walk[0], z: walk[2], yaw: YAW },
  bounds: [-60, 82, -68, 68],
  shadow: { r: 78, cx: rot([12, 0, -2])[0], cz: rot([12, 0, -2])[2] },
  // lighting for this building (stage.applyRig): [value] per light / dark theme. r6 (owner: "more vibrant, not so gloomy"): the
  // retail buildings' clear summer day (retail.js RIG, copied: retail.js imports this file) - blue sky, warm sun, sky-blue fill,
  // crisper shadows; blue-hour dusk in the dark theme. The materials stay the photos' own; the lot paint stays worn.
  rig: {
    sky: 'clear',
    env: { light: 0.9, dark: 0.75 },
    hemi: { light: ['#dde6ee', '#8a8474', 1.0], dark: ['#7f8ca6', '#3f4436', 1.1] },   // O25 (C57, CV-M1): near-white sky fill and warm-grey ground bounce, no cool cast; a calmer dusk fill (was #6a88c0, violet greys)
    sun: { light: ['#ffe0b0', 2.65], dark: ['#d9caab', 1.7] },   // O25: dusk sun a touch less red (was #e2c8a8), so dark-theme greys stay neutral, not violet
    amb: { light: 0.03, dark: 0.15 },
    exposure: { light: 1.08, dark: 1.42 },
    shadowR: 3,
    bg: 1,                 // sky background at full strength so it meets the fog at the horizon
    paint: 0.66,           // lot paint (#d9d8d0 x 0.66 = about #b4b3ac) worn through in places (stage.bakePaint)
  },
  fog: [150, 700],        // clear air, as retail.js FOG (r8 G14)
  ground: () => ({ map: groundTex() }),
};

// ---------- materials: textures are built on first use (the HQ only), shared by every material clone ----------
const lazy = (f) => { let v; return () => (v ||= f()); };
export const T = {
  tan: lazy(() => blockTex('#927c66', 1, '#897561', true)), blue: lazy(() => ribbedTex({ base: '#546578', ribs: 4, pitch: 0.3, th: 6.8 })),   // full wall height: real panels run floor to parapet; slate blue (CV-M2: the street views read S 0.13-0.15)
  mroof: lazy(() => ribbedTex({ base: '#d0ccc3', ribs: 3, pitch: 0.4, th: 4, W: 384, H: 512, seed: 9, dirt: 0.05 })),
  stone: lazy(() => stoneTex()), conc: lazy(() => concreteTex()), grass: lazy(() => grassTex(6, 1024, true)),
  asphL: lazy(() => asphaltTex({ base: '#3a3b3e', m: 8, cracks: 3, patches: 2, blotches: 8, seed: 5, tracks: true })),   // fresh lot, as in 100736
  asphR: lazy(() => asphaltTex({ base: '#403d3a', m: 12, cracks: 4, patches: 2, blotches: 14, seed: 15, tracks: true, lightPatches: 3, stains: 8, sealed: 3 })),   // warm dark street, old patching, wet stains, sealed cracks (photos)
  asphY: lazy(() => { const t = asphaltTex({ base: '#65676a', m: 31, S: 1024, cracks: 9, patches: 2, blotches: 9, seed: 25 }); t.map.rotation = t.bump.rotation = 0.52; return t; }),   // r9 M27: a 31 m tile turned 30 degrees (was 8 m, square to the yard: its blotches repeated as a grid)
  roof: lazy(() => membraneTex('#3b4048', 7)), roofF: lazy(() => membraneTex('#59606a', 17)), door: lazy(() => doorTex()), chain: lazy(() => chainTex()), twig: lazy(() => twigTex()), blob: lazy(() => blobTex()), aoStrip: lazy(() => aoTex()), farm: lazy(() => farmTex(41, true)), foam: lazy(() => foamTex()),
};
const maps = (m, t, bump = 0) => { m.map = t.map; if (t.bump && bump) { m.bumpMap = t.bump; m.bumpScale = bump; } return m; };
const plain = (color, rough, metal = 0, snow) => () => { const m = std(color, rough, metal); m.userData.color = color; if (snow) m.userData.snow = snow; return m; };
const textured = (t, rough, metal, bump, o = {}) => () => {
  const m = maps(std('#ffffff', rough, metal), T[t](), bump);
  m.userData.color = '#ffffff';
  if (o.snow) m.userData.snow = o.snow;
  if (o.tint) { m.color.set(o.tint); m.userData.color = o.tint; }
  return o.weather ? weather(m, { key: t, ...o.weather }) : m;
};
const WALL = { topY: 6.8, base: 0.4, baseH: 0.6, band: 0.12, streak: 0.14 };
export const materials = {
  r_tan: textured('tan', 0.93, 0, 1.4, { weather: { ...WALL, base: 0.44, band: 0.34, streak: 0.16 } }),   // more base splash and rain streak; the darker band under the coping also keeps the lighter wall's parapet edge from shimmering at orbit (Tour blink)
  r_tanL: textured('tan', 0.9, 0, 1.6, { tint: '#e4e4e4', weather: { ...WALL, band: 0, streak: 0 } }),   // arch surrounds: same block, a shade darker than the wall (never lighter)
  r_blue: textured('blue', 0.8, 0.04, 0.45, { weather: { ...WALL, band: 0.06, streak: 0.12 } }),
  r_stone: textured('stone', 0.9, 0, 1.2, { weather: { ...WALL, topY: 0.9, band: 0, streak: 0, base: 0.2, baseH: 0.5 } }),
  r_conc: textured('conc', 0.88, 0, 0.8),
  r_cop: textured('conc', 0.8, 0, 0.5, { tint: '#f0eee8' }),   // retail's coping and roofs (retail.js keep list); the HQ's own is r_copW
  r_copW: plain('#f0eee8', 0.8),   // HQ prefinished white coping, sills and caps (on the concrete map it rendered as grey as the wall)
  r_asphL: textured('asphL', 0.93, 0, 1.2), r_asphR: textured('asphR', 0.93, 0, 1.2), r_asphY: textured('asphY', 0.93, 0, 1.0),
  r_grass: textured('grass', 1, 0, 0, { snow: '#e8eef5' }),
  r_roof: textured('roof', 0.6, 0, 0, { snow: '#dde4ec' }), r_roofF: textured('roofF', 0.6, 0, 0, { snow: '#e4eaf0' }),
  r_mroof: textured('mroof', 0.45, 0, 1.0, { snow: '#eef2f6' }),   // GEO-M3: near-white painted steel, a neutral grey base (same lightness) under the blue sky fill; at metalness 0.5 it mirrored the sky as pale blue
  r_door: textured('door', 0.5, 0.2, 0, { weather: { ...WALL, topY: 4.5, band: 0, streak: 0, base: 0.2 } }),
  // chain-link: a faint grey haze (about 20 % wire coverage at 45 % opacity), cars behind it stay clearly visible
  r_chain: () => { const m = maps(std('#6f7479', 0.5, 0.3), T.chain()); Object.assign(m, { alphaTest: 0.02, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide }); m.userData.color = '#6f7479';
    m.customProgramCacheKey = () => 'chainfade';   // past 18 m the diamond mesh (it moired) melts into a flat 12 % grey veil by 40 m
    m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>' + String.fromCharCode(10) + 'float vf = smoothstep(18.0, 40.0, length(vViewPosition)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuse, vf); diffuseColor.a = mix(diffuseColor.a, 0.12, vf);'); };
    return m; },
  // glass: near black, Fresnel reflection of the sky (bright at grazing, dark head-on)
  r_glass: () => { const m = new THREE.MeshPhysicalMaterial({ color: '#1c2329', roughness: 0.04, metalness: 0, envMapIntensity: 1.0, ior: 1.5, reflectivity: 0.5 }); m.userData.color = '#1c2329';
    m.customProgramCacheKey = () => 'glassgrad';   // a vertical reflection gradient: sky-grey toward the top of the pane, dark at the sill (windows stop reading as flat black)
    m.userData.grad = { value: 0.75 };   // the gradient's strength: a uniform, so retail's own glass tunes it on the same program
    m.onBeforeCompile = (sh) => {
      sh.uniforms.gradK = m.userData.grad;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;\nuniform float gradK;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.235, 0.27), smoothstep(0.9, 3.4, vWp.y) * gradK);');
    };
    return m; },
  r_tintg: () => { const m = new THREE.MeshPhysicalMaterial({ color: '#1c232b', roughness: 0.05, metalness: 0, envMapIntensity: 1.4, ior: 1.5, reflectivity: 0.5 }); m.userData.color = '#1c232b'; return m; },
  // contact shadows: a soft dark blob under each car and gradient strips at wall bases (alpha maps), kept clear of the stage's polygon offset
  r_blob: () => { const m = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 1, depthWrite: false, fog: false, alphaMap: T.blob() }); m.userData.color = '#000000'; m.userData.offset = [-3, -3]; m.userData.overlay = true; m.userData.opacity = 0.8; return m; },
  // r10b (owner: "underneath banners, where the main entrance of stores are, illuminate it"): warm light added over what is behind it (entryGlow). Unlit, no depth, no shadow, nothing moves
  r_glow: () => { const m = new THREE.MeshBasicMaterial({ color: '#ffd9a8', transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); m.userData.color = '#ffd9a8'; m.userData.offset = [-3, -3]; m.userData.overlay = true; m.userData.opacity = 0.55; m.userData.dusk = 1.3; m.userData.order = 1.15; return m; },
  r_ao: () => { const m = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 1, depthWrite: false, fog: false, alphaMap: T.aoStrip(), side: THREE.DoubleSide }); m.userData.color = '#000000'; m.userData.offset = [-3, -3]; m.userData.overlay = true; m.userData.opacity = 0.7; return m; },
  r_rim: plain('#9a9ea3', 0.35, 0.6), r_trim: plain('#2a2c2f', 0.8),
  r_car: () => { const m = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.32, metalness: 0.45, envMapIntensity: 0.9, clearcoat: 1, clearcoatRoughness: 0.08, vertexColors: true }); m.userData.color = '#ffffff'; return m; },
  // crown cards: an alpha map of fine twigs only (see twigTex), purple-grey, alpha-to-coverage (MSAA) so far cards fade to a thin haze
  // instead of snapping to leaf shapes; alpha is boosted 1.6x in the shader (an even 30 % grey haze at range, not dark specks)
  // r9 M6: the summer leaves are solid masses now (r_crown); these cards are the bare winter twigs only (snow seasons), so purple-grey again
  r_twig: () => { const m = std('#403b3a', 1); m.alphaMap = T.twig().alphaMap; Object.assign(m, { alphaToCoverage: true, side: THREE.DoubleSide }); m.userData.color = '#403b3a';
    m.customProgramCacheKey = () => 'twigcover';
    m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <alphamap_fragment>', 'diffuseColor.a *= min(1.0, texture2D(alphaMap, vAlphaMapUv).g * 1.6);'); };
    return m; },
  r_farm: () => {   // fades out toward the lot: the lawn's own texture shows inside ~120 m, the farmland takes over beyond ~190 m
    const m = maps(std('#ffffff', 1), T.farm()), c = rot([10, 0, 0]);
    Object.assign(m, { transparent: true, depthWrite: false }); m.userData.color = '#ffffff';
    m.userData.overlay = true;   // r9 M27: always blended (the stage turned a landed piece opaque, so the fade was a hard circle at 100 m)
    m.userData.ground = true;    // far ground: follows the lawn (a hook for the stage's ground colour, r9 M1)
    m.customProgramCacheKey = () => 'farmfade';
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;')
        .replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.a *= smoothstep(120.0, 190.0, length(vWp.xz - vec2(${c[0].toFixed(2)}, ${c[2].toFixed(2)})));`);
    };
    return m;
  },
  r_neigh: plain('#b8b6ae', 0.9), r_neighR: plain('#8d8f92', 0.8), r_tline: plain('#3a4632', 1), r_tline2: plain('#55683a', 1), r_tlineD: plain('#2c3224', 1),
  r_seal: textured('foam', 0.6, 0, 0.5), r_void: plain('#0e1012', 0.5),
  r_pcoat: plain('#2b2f38', 0.9), r_ppant: plain('#23252a', 0.9), r_skin: plain('#c99a7c', 0.8),
  r_white: plain('#e9e9e4', 0.5, 0.05), r_frame: plain('#3a2f28', 0.45, 0.6), r_dark: plain('#1d1f22', 0.6, 0.2), r_steel: plain('#5d6269', 0.55, 0.4),
  r_rtu: plain('#b9b5aa', 0.55, 0.3), r_duct: plain('#a9aeb3', 0.42, 0.7), r_wood: plain('#6d5238', 0.9), r_navy: plain('#1d3566', 0.6),
  r_lamp: plain('#d8d8d4', 0.5, 0.1), r_pine: plain('#2f4b35', 1), r_bark: plain('#4a423c', 1), r_birch: () => { const m = std('#cfcac2', 0.85); m.userData.color = '#cfcac2'; m.customProgramCacheKey = () => 'birch';
    m.onBeforeCompile = (sh) => {   // birch: pale bark with short dark horizontal flecks (lenticels), from a world-space hash
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <color_fragment>', '#include <color_fragment>\nvec3 bc = floor(vec3(vWp.x * 7.0, vWp.y * 26.0, vWp.z * 7.0)); float bn = fract(sin(dot(bc, vec3(12.9898, 78.233, 37.719))) * 43758.5453); diffuseColor.rgb *= 1.0 - 0.72 * step(0.82, bn) * step(fract(vWp.y * 26.0), 0.55) - 0.08 * bn;');
    };
    return m; }, r_edge: plain('#4f6a34', 1), r_mh: plain('#4e4438', 0.9), r_mhR: plain('#3a3530', 0.9), r_mhC: plain('#8a8780', 0.9), r_yel2: plain('#c9a227', 0.7),
  r_sh1: plain('#1d2a4a', 0.85), r_sh2: plain('#a89878', 0.85), r_sh3: plain('#6a6d72', 0.85), r_sh4: plain('#d8d8d4', 0.85), r_jeans: plain('#3c4a5e', 0.9),
  r_red: plain('#c23a30', 0.5, 0.1), r_yellow: plain('#e0b81c', 0.55), r_stain: plain('#625d52', 0.9), r_mulch: plain('#2a2118', 1),
  // r9 M6 / M26 / M33: foliage as solid, smooth-shaded masses (tree crowns, shrubs, conifer boughs), coloured per vertex (shaded underneath and
  // inside, lit on top). No alpha: nothing to sort, speckle or shimmer. Leaf light and shade is three octaves of smooth world-space noise (0.6 m clumps
  // always; 0.2 m sprays inside 90 m; 6 cm leaves inside 34 m), so each octave is gone before it is smaller than a pixel.
  r_crown: () => { const m = std('#ffffff', 1); m.userData.color = '#ffffff'; m.customProgramCacheKey = () => 'crown';
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;\nfloat ch3(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }\nfloat cnz(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(ch3(i), ch3(i + vec3(1, 0, 0)), f.x), mix(ch3(i + vec3(0, 1, 0)), ch3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(ch3(i + vec3(0, 0, 1)), ch3(i + vec3(1, 0, 1)), f.x), mix(ch3(i + vec3(0, 1, 1)), ch3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }').replace('#include <color_fragment>', '#include <color_fragment>\nfloat cvd = length(vViewPosition); diffuseColor.rgb *= max(0.35, 1.0 + (cnz(vWp * 1.6) - 0.5) * 0.7 + (cnz(vWp * 5.5) - 0.5) * 0.55 * (1.0 - smoothstep(25.0, 90.0, cvd)) + (cnz(vWp * 17.0) - 0.5) * 0.5 * (1.0 - smoothstep(8.0, 34.0, cvd)));');
    };
    return m; },
  r_mulchL: plain('#5b4a37', 1),
  r_ada: plain('#3e63a8', 0.8), r_bluepaint: plain('#27559f', 0.45, 0.2), r_cont: plain('#2f5f9a', 0.6, 0.3), r_contR: plain('#8a8c8f', 0.6, 0.3),
};
const groundTex = lazy(() => { const g = T.grass().map.clone(); g.repeat.set(1400 / 20, 1400 / 20); g.needsUpdate = true; return g; });   // beyond 125 m the farmland ring (build) covers it

/** Arched ring: an extruded arch outline with the doorway cut out (a real reveal), centred at (x, z), depth d, turned ry. */
function ring(b, o, wOut, spOut, wIn, spIn, d, x, z, ry) {
  const outer = archPts(wOut, spOut).map(([u, v]) => new THREE.Vector2(u, v === 0 ? -0.1 : v));
  const s = new THREE.Shape(outer);
  s.holes.push(new THREE.Path(archPts(wIn, spIn).map(([u, v]) => new THREE.Vector2(u, v))));
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
  g.deleteAttribute('uv');
  const m = mergeVertices(g.translate(0, 0, -d / 2));
  m.rotateY(ry).translate(x, 0, z);
  b.push(o, m);
}


// ---------- local helpers (kit has boxes and cylinders only) ----------
// Extruded 2D profile [[u,v],...] (u across, v up), depth d along local z, turned ry and moved to (x,y,z). Indexed and
// uv-free so it merges with the kit's boxes.
function prism(b, o, pts, d, x, y, z, ry = 0) {
  const s = new THREE.Shape(pts.map(([u, v]) => new THREE.Vector2(u, v)));
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
  g.deleteAttribute('uv');
  const m = mergeVertices(g.translate(0, 0, -d / 2));
  m.rotateY(ry).translate(x, y, z);
  b.push(o, m);
}
const archPts = (w, spring) => {
  const pts = [[-w / 2, 0], [w / 2, 0]];
  for (let i = 0; i <= 12; i++) { const a = (i / 12) * Math.PI; pts.push([(w / 2) * Math.cos(a), spring + (w / 2) * Math.sin(a)]); }
  return pts;
};
// A point on a wall: dir is the wall's outward side ('S','N','E','W'), wall its z (S/N) or x (E/W), u the position along
// it, off the distance out from it. Returns [x, z, ry] with the piece's width running along the wall.
function on(dir, wall, u, off) {
  if (dir === 'S') return [u, wall + off, 0];
  if (dir === 'N') return [u, wall - off, 0];
  if (dir === 'E') return [wall + off, u, Math.PI / 2];
  return [wall - off, u, Math.PI / 2];
}

// Ambient-occlusion strip (alpha-map gradient, darkest at the foot): from (x0,z0) to (x1,z1) at height y, reaching (dx,dy,dz) away from the line
// (along the ground for a wall foot, up the face for a wall or a kerb). Material r_ao carries its own UVs.
function aoStrip(b, p, x0, z0, x1, z1, y, dx, dy, dz) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([x0, y, z0, x1, y, z1, x0 + dx, y + dy, z0 + dz, x1 + dx, y + dy, z1 + dz], 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 1, 1], 2));
  g.setIndex([0, 1, 3, 0, 3, 2]);
  b.push({ p, m: 'r_ao', e: false, s: false, a: 'fade' }, g);
}

// One shared texture, four 1024 x 512 cells top to bottom: 0 the NMBOC logo (rear wall sign), 1 the wordmark (truck
// boxes), 2 the corner monument's cream face (logo and street address), 3 the flag. Logos are drawn from the site's own
// SVGs at cell size, so they stay sharp at the tour's closest zoom; one texture and one draw call for all of them.
let logoTex = null;
/** Star centres in a W x H canton (4 USC 1): 9 rows, 6 and 5 stars alternating, as [x, y] px from the canton's top left. */
export function starXY(W = 410, H = (512 * 7) / 13) {
  const out = [];
  for (let r = 0; r < 9; r++) for (let k = 0; k < (r % 2 ? 5 : 6); k++) out.push([((r % 2 ? 2 * k + 2 : 2 * k + 1) * W) / 12, ((r + 1) * H) / 10]);
  return out;
}

const CELL = [0, 0, 1024, 512], MID = [80, 0, 864, 512];   // CELL: the whole cell; MID: the cell without its 80 px side strips, where the plates live; a rect is [x, y, w, h] in px from the cell's top left (rectangles per sign: docs/review/3d/atlas.md)

/** A logo-texture plane facing +z before ry; cell 0 logo, 1 wordmark, 2 monument, 3 flag; flip mirrors u (a flag's reverse).
 *  rect: the part of the cell the plane shows (default the whole cell; the plane's w x h are then that part's world size). */
function plane(w, h, x, y, z, ry, cell, flip = false, sx = 1, sy = 1, rect = CELL) {
  const g = new THREE.PlaneGeometry(w, h, sx, sy);
  const uv = g.attributes.uv, [rx, ry0, rw, rh] = rect;
  for (let i = 0; i < uv.count; i++) {
    const u = flip ? 1 - uv.getX(i) : uv.getX(i);
    uv.setX(i, (rx + u * rw) / 1024);
    uv.setY(i, (3 - cell + (512 - ry0 - rh + uv.getY(i) * rh) / 512) / 4);
  }
  return g.rotateY(ry).translate(x, y, z);
}

/** The flag's two faces on a pole at (FX, FZ), top FH: canton at the pole on both, flying west, a static droop and folds.
 *  The offset depends on world x/y only, so both faces move alike and stay 2 cm apart. 8 x 3 segments (+92 tris); the uplight wash
 *  asks for a finer sx x sy grid so its vertices meet the canton's edges. */
export function flagFaces(FX, FZ, FH, sx = 8, sy = 3) {
  return [1, -1].map((sd) => {
    const g = plane(2.3, 1.2, FX - 1.25, FH - 0.75, FZ + sd * 0.01, sd > 0 ? 0 : Math.PI, 3, sd > 0, sx, sy);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const t = (FX - 0.1 - pos.getX(i)) / 2.3, s = (FH - 0.15 - pos.getY(i)) / 1.2;   // t 0 hoist .. 1 fly, s 0 top .. 1 bottom
      pos.setZ(i, pos.getZ(i) + 0.05 * t * Math.sin(2.5 * Math.PI * t));   // soft vertical folds, none at the hoist
      pos.setY(i, pos.getY(i) - 0.1 * t * t * (0.4 + 0.6 * s));            // sag toward the free end, 0.10 m at the lower fly corner
    }
    g.computeVertexNormals();
    return g;
  });
}

/** The access symbol in metres (y up, facing +x), about 0.9 m tall, strokes 0.1 m: a solid head, back, seat, leg and an open wheel. */
function isa(ctx) {
  ctx.fillStyle = ctx.strokeStyle = '#fff'; ctx.lineWidth = 0.1; ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.arc(-0.08, 0.36, 0.085, 0, 6.3); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-0.12, 0.24); ctx.lineTo(-0.1, -0.04); ctx.lineTo(0.16, -0.04); ctx.lineTo(0.26, -0.32); ctx.lineTo(0.38, -0.32);
  ctx.moveTo(-0.11, 0.14); ctx.lineTo(0.12, 0.14); ctx.stroke();
  ctx.beginPath(); ctx.arc(-0.08, -0.2, 0.25, 1.4, 6.63); ctx.stroke();   // open where the seat meets it
}
// The ADA ground pad (C16): w along the aisle (x), h along the 51-degree stall line, the symbol upright for someone in the aisle. Atlas
// cell 1's left strip, the pad's u down the strip (its length) and v across it.
const PAD = { w: 1.7, h: 1.4, th: Math.PI / 2 - (51 * Math.PI) / 180, rect: [4, 520, 64, 144] };
/** A north-row ADA pad centred on (x, z) at height y: v runs from the aisle edge (+z) toward the stall head. */
function groundPad(x, z, y) {
  const s = Math.sin(PAD.th) * PAD.h, c = Math.cos(PAD.th) * PAD.h, [X, Y, RW, RH] = PAD.rect, UV = [[0, 0], [1, 0], [0, 1], [1, 1]];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(UV.flatMap(([u, v]) => [x + (u - 0.5) * PAD.w - (v - 0.5) * s, y, z - (v - 0.5) * c]), 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(UV.flatMap(([u, v]) => [(X + RW * v) / 1024, 1 - (Y + RH * u) / 2048]), 2));
  g.setIndex([0, 1, 3, 0, 3, 2]);
  return g;
}

function logoTexture() {
  if (logoTex) return logoTex;
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 2048;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 1024, 1536);
  ctx.fillStyle = '#efe6cf';   // monument: cream panel
  ctx.fillRect(0, 1024, 1024, 512);
  ctx.fillStyle = '#1d3566';
  ctx.font = 'bold 72px Arial, Helvetica, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('1044 Pulinski Rd', 512, 1024 + 478);
  for (let i = 0; i < 13; i++) { ctx.fillStyle = i % 2 ? '#ffffff' : '#b5333a'; ctx.fillRect(0, 1536 + (i * 512) / 13, 1024, 512 / 13 + 1); }   // flag
  ctx.fillStyle = '#2b3a6b';
  ctx.fillRect(0, 1536, 410, (512 * 7) / 13);
  ctx.fillStyle = '#ffffff';   // 50 five-point stars, one point up, outer radius 15.5 px (0.0616 of the 512 px hoist)
  ctx.beginPath();
  for (const [sx, sy] of starXY()) for (let k = 0; k < 10; k++) {
    const r = k % 2 ? 15.5 * 0.382 : 15.5, a = (k * Math.PI) / 5;
    ctx[k ? 'lineTo' : 'moveTo'](sx + r * Math.sin(a), 1536 + sy - r * Math.cos(a));
  }
  ctx.fill();
  // visitor plates (cell 0 left strip, atlas.md): white, a thin black border, four lines of text mass (no letters, D24)
  for (const [y, lines] of [[8, [56, 26, 58, 36]], [124, [54, 24, 56, 34]]]) {
    ctx.fillStyle = '#e6e6e2'; ctx.fillRect(4, y, 72, 108);
    ctx.strokeStyle = '#1d1f22'; ctx.lineWidth = 2.5; ctx.strokeRect(7, y + 3, 66, 102);
    ctx.fillStyle = '#1d1f22';
    lines.forEach((w, i) => ctx.fillRect(40 - w / 2, y + 15 + i * 22, w, 11));
  }
  // accessible-stall plates on one post (cell 0 left strip [4, 240, 72, 108]): the access symbol, RESERVED, the fine plate; text mass only, no amount
  ctx.fillStyle = '#a9aeb3'; ctx.fillRect(4, 240, 72, 108);
  for (const [y, h, col, ws] of [[279, 38, '#1e6b3f', [52, 40]], [320, 28, '#b3262d', [50, 36]]]) {
    ctx.fillStyle = col; ctx.fillRect(4, y, 72, h); ctx.fillStyle = '#f2f2ee'; ctx.fillRect(6, y + 2, 68, h - 4);
    ctx.fillStyle = col; ws.forEach((w, i) => ctx.fillRect(40 - w / 2, y + 8 + i * 11, w, 6));
  }
  ctx.fillStyle = '#3b6aab'; ctx.fillRect(4, 240, 72, 36);
  ctx.setTransform(30, 0, 0, -30, 40, 258); isa(ctx);
  // the ADA ground pad: blue to the strip's edges (its mips stay blue), the symbol drawn in metres through the pad's shear (groundPad)
  const [X, Y, RW, RH] = PAD.rect, t = Math.tan(PAD.th);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#3b6aab'; ctx.fillRect(0, 514, 72, 156);
  ctx.setTransform(0, RH / PAD.w, RW / (PAD.h * Math.cos(PAD.th)), (RH * t) / PAD.w, X + RW / 2, Y + RH / 2); isa(ctx);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  logoTex = new THREE.CanvasTexture(c);
  logoTex.colorSpace = THREE.SRGBColorSpace;
  logoTex.anisotropy = 8;
  for (const [n, x, y, w, h] of [['nmboc-logo-blue', 87, 22, 850, 467], ['nmboc-wordmark-blue', 87, 534, 850, 467], ['nmboc-logo-blue', 172, 1024 + 8, 680, 373]]) {
    const img = new Image();
    img.onload = () => { ctx.drawImage(img, x, y, w, h); logoTex.needsUpdate = true; };
    img.src = `/NMBOC-Website/media/brand/${n}.svg`;
  }
  return logoTex;
}

/** A sign on a galvanised post at (x, z), its plate facing +z turned by ry: post and plate back are kit pieces (shadows),
 *  the plate face is returned as a logo-atlas plane (cell 0 rect, 0.30 x 0.45 m) for the caller's decal list. */
function signPost(b, p, x, z, ry, rect) {
  const fx = Math.sin(ry), fz = Math.cos(ry);
  b.box({ p, m: 'r_duct', e: false, a: 'drop' }, 0.06, 2.2, 0.06, x, 0, z, ry);                                  // galvanised post, 6 cm, 2.2 m
  b.box({ p, m: 'r_duct', e: false, a: 'drop' }, 0.3, 0.45, 0.05, x + fx * 0.055, 1.73, z + fz * 0.055, ry);      // aluminium plate 5 cm (thin-things rule) touching the post, top 2.18 m
  return plane(0.3, 0.45, x + fx * 0.1, 1.955, z + fz * 0.1, ry, 0, false, 1, 1, rect);   // face 2 cm proud of the plate (standing depth rule)
}

// ---------- Christmas decorations (season 'christmas', D26) ----------
// Built as two plain meshes (lit matte figures, glowing bulbs) that ride on the wall group and show only in that season;
// stage.applyPalette switches anything carrying userData.seasons. Bulbs glow steadily (no flashing).
const RED = '#c8262c', GREEN = '#2f7a3b';
const BULBS = ['#ff4040', '#3dff6a', '#ffd23a', '#4aa8ff', '#ffffff'];
const _m4 = new THREE.Matrix4(), _q4 = new THREE.Quaternion(), _e4 = new THREE.Euler(), _v4 = new THREE.Vector3(), _s4 = new THREE.Vector3();
function piece(list, geo, hex, x, y, z, { rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1 } = {}) {
  geo.deleteAttribute('uv');
  if (geo.index) geo = geo.toNonIndexed();
  geo.applyMatrix4(_m4.compose(_v4.set(x, y, z), _q4.setFromEuler(_e4.set(rx, ry, rz)), _s4.set(sx, sy, sz)));
  const c = new THREE.Color(hex), n = geo.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(a, 3));
  list.push(geo);
}
/** The light cone's strands (C6) as [apex, stake] pairs: 16 from 0.2 m under the flag's lower edge (FH - 1.35) at the pole to stakes 3 m out. */
export function coneStrands(FX, FZ, FH) {
  const top = [FX, FH - 1.55, FZ];
  return Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return [top, [FX + 3 * Math.cos(a), 0.1, FZ + 3 * Math.sin(a)]]; });
}

const _col = new Map(), colour = (hex) => { let c = _col.get(hex); if (!c) _col.set(hex, (c = new THREE.Color(hex))); return c; };
/** A lofted tube through stations [x, y, z, a, b = a, d = a]: half-size a toward the frame's normal (d on the opposite side), b across it. The frame is
 *  carried along the path from a first normal toward `up` (a path in one vertical plane keeps a and d in that plane). col(i, k) colours the quad of
 *  segment i, side k (k 0 starts across, then toward the normal; -1 for an end cap). An end over 3 mm is capped. Smooth normals, no uv, non-indexed. */
function loft(list, st, sides, col, up = [0, 1, 0]) {
  const n = st.length, pos = [], idx = [], tc = [], t = new THREE.Vector3(), t0 = new THREE.Vector3(), nm = new THREE.Vector3(), bn = new THREE.Vector3(), q = new THREE.Quaternion();
  for (let i = 0; i < n; i++) {
    const a = st[Math.max(0, i - 1)], c = st[Math.min(n - 1, i + 1)];
    t.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]).normalize();
    if (i) nm.applyQuaternion(q.setFromUnitVectors(t0, t));
    else {   // first normal: up across the path, or a level axis when the path runs along up
      nm.set(...up).addScaledVector(t, -nm.dot(t));
      if (nm.length() < 0.3) nm.set(...(Math.abs(t.x) < 0.9 ? [1, 0, 0] : [0, 0, 1])).addScaledVector(t, -nm.dot(t));
      nm.normalize();
    }
    t0.copy(t); bn.crossVectors(t, nm);
    const [x, y, z, A, B = A, D = A] = st[i];
    for (let k = 0; k < sides; k++) {
      const w = (k / sides) * Math.PI * 2, s = Math.sin(w), r = (s > 0 ? A : D) * s, b = Math.cos(w) * B;
      pos.push(x + nm.x * r + bn.x * b, y + nm.y * r + bn.y * b, z + nm.z * r + bn.z * b);
    }
  }
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < sides; k++) {
    const a = i * sides + k, b = i * sides + ((k + 1) % sides), h = col(i, k);
    idx.push(a, a + sides, b, b, a + sides, b + sides); tc.push(h, h);
  }
  for (const [e, i] of [[0, 0], [n - 1, n - 2]]) {
    const [x, y, z, A, B = A] = st[e];
    if (Math.max(A, B) < 0.003) continue;
    const m = pos.length / 3, h = col(i, -1);
    pos.push(x, y, z);
    for (let k = 0; k < sides; k++) { const a = e * sides + k, b = e * sides + ((k + 1) % sides); idx.push(m, e ? b : a, e ? a : b); tc.push(h); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const out = g.toNonIndexed(), ca = new Float32Array(out.attributes.position.count * 3);
  tc.forEach((h, j) => { const c = colour(h); for (let v = 0; v < 3; v++) ca.set([c.r, c.g, c.b], (j * 3 + v) * 3); });
  out.setAttribute('color', new THREE.BufferAttribute(ca, 3));
  list.push(out);
}
const tube = (list, pts, r, sides, hex) => loft(list, pts.map((p) => [p.x, p.y, p.z, r]), sides, () => hex);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// A white reindeer at scale 1, facing +x (its left side toward -z): spine stations [x, y, up, down, half-width] from the rump to the nose (deep chest,
// withers hump, broad blunt muzzle; the neck and head lift about the neck base, station 12), leg chains [x, y, r] from inside the body to the hoof
// (knobbed knee and hock, big hooves), antler branches [x, y, z, r] on the +z side.
const DEER = [[-0.6, 0.78, 0.002, 0.002, 0.002], [-0.585, 0.775, 0.06, 0.07, 0.06], [-0.55, 0.765, 0.12, 0.15, 0.115], [-0.47, 0.75, 0.15, 0.2, 0.15],
  [-0.36, 0.735, 0.155, 0.21, 0.16], [-0.24, 0.72, 0.155, 0.2, 0.155], [-0.2, 0.72, 0.157, 0.2, 0.155], [-0.02, 0.72, 0.165, 0.215, 0.165], [0.14, 0.73, 0.175, 0.235, 0.165],
  [0.18, 0.735, 0.178, 0.24, 0.163], [0.29, 0.75, 0.185, 0.25, 0.155], [0.37, 0.78, 0.16, 0.24, 0.135], [0.43, 0.84, 0.125, 0.2, 0.11], [0.48, 0.91, 0.1, 0.15, 0.09],
  [0.53, 0.99, 0.085, 0.115, 0.08], [0.575, 1.06, 0.08, 0.09, 0.074], [0.615, 1.1, 0.082, 0.085, 0.075], [0.68, 1.11, 0.078, 0.08, 0.07], [0.76, 1.08, 0.06, 0.07, 0.056],
  [0.83, 1.045, 0.05, 0.058, 0.05], [0.865, 1.03, 0.042, 0.048, 0.043], [0.875, 1.025, 0.025, 0.03, 0.028]];
const NECK = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.3, 0.6, 0.85];   // share of the head lift per spine station (1 past the list)
const LEG = {
  F: [[0.29, 0.72, 0.085], [0.3, 0.52, 0.062], [0.31, 0.33, 0.042], [0.31, 0.29, 0.04], [0.315, 0.1, 0.031], [0.325, 0.05, 0.036], [0.335, 0, 0.045]],
  H: [[-0.4, 0.76, 0.1], [-0.33, 0.52, 0.07], [-0.43, 0.33, 0.045], [-0.425, 0.29, 0.04], [-0.41, 0.1, 0.031], [-0.4, 0.05, 0.036], [-0.395, 0, 0.045]],
  P: [[0.29, 0.72, 0.085], [0.34, 0.54, 0.062], [0.5, 0.48, 0.042], [0.51, 0.44, 0.04], [0.48, 0.28, 0.031], [0.49, 0.235, 0.036], [0.5, 0.19, 0.045]],   // a front leg raised (prance)
};
const ANT = {
  beam: [[0.64, 1.15, 0.035, 0.031], [0.62, 1.24, 0.08, 0.03], [0.58, 1.35, 0.13, 0.029], [0.56, 1.46, 0.16, 0.028], [0.585, 1.55, 0.168, 0.028], [0.645, 1.61, 0.152, 0.027]],
  brow: [[0.632, 1.205, 0.058, 0.028], [0.7, 1.255, 0.052, 0.027], [0.745, 1.325, 0.046, 0.027]],
  mid: [[0.573, 1.375, 0.138, 0.028], [0.635, 1.44, 0.125, 0.027], [0.665, 1.505, 0.118, 0.027]],
  rear: [[0.563, 1.475, 0.162, 0.028], [0.505, 1.545, 0.19, 0.027]],
  top: [[0.59, 1.56, 0.168, 0.028], [0.585, 1.645, 0.195, 0.027]],
};
// Looks (photos): off-white greige with dark antlers, a red saddle blanket trimmed white and a dark collar; the lead grey-brown with a cream belly and
// throat ruff (fuller throat), pale lower legs, dark hooves, a dark harness (collar and girth), pale antlers 1.12x with a fourth tine.
// Body quads: segment i between spine stations (5-8 the saddle, 12 the collar, 17-18 the face, 19-20 the nose), k 0-5 the upper half (2-3 the back),
// 6 and 11 just under the flanks, 7-10 the belly.
const DEER_W = { body: '#d2cbc0', legMid: '#d2cbc0', legLow: '#cdc6ba', hoof: '#2b2622', tail: '#e6e1d8', antler: '#4a3a2c', ruff: 1, ant: 1, ar: 1, tines: ['beam', 'brow', 'mid', 'top'],
  col: (i, k) => (i >= 19 ? '#2a2420' : i === 18 ? '#b9b0a3' : i === 12 ? '#2c2622' : (i === 5 || i === 8) && k !== 8 && k !== 9 ? '#efebe3'
    : (i === 6 || i === 7) && (k <= 6 || k === 11) ? '#902a2c' : (i === 6 || i === 7) && (k === 7 || k === 10) ? '#efebe3' : i >= 2 && i <= 10 && k >= 7 && k <= 10 ? '#ddd8ce' : '#d2cbc0') };
const DEER_L = { body: '#7a6a5c', legMid: '#6c5d50', legLow: '#cdc2ae', hoof: '#2b2622', tail: '#d9cfbc', antler: '#c2b39b', ruff: 1.35, ant: 1.12, ar: 0.8, tines: ['beam', 'brow', 'mid', 'rear', 'top'],
  col: (i, k) => (i >= 19 ? '#1f1a17' : i >= 17 ? '#5f5246' : i === 12 || i === 9 ? '#3a2622' : i >= 10 && i <= 15 && k >= 6 ? '#ddd2bc' : i >= 2 && i <= 8 && k >= 7 && k <= 10 ? '#d6cab2' : '#7a6a5c') };

/** A reindeer (C7) at scale s, facing +x, standing on y 0 at the origin: one lofted barrel body with the neck and head, four tapered legs, ears, a tail and
 *  branched antlers, detail in vertex colour only. pose 'prance' (front left leg raised, head up) or 'walkL' / 'walkR' (that front leg forward). */
function deer(s, pose, look = DEER_W) {
  const out = [], lift = pose === 'prance' ? 0.22 : 0.04;
  const head = (x, y, w = 1) => { const a = lift * w, c = Math.cos(a), sn = Math.sin(a), dx = x - 0.43, dy = y - 0.79; return [0.43 + dx * c - dy * sn, 0.79 + dx * sn + dy * c]; };   // pivot: the neck base (the body sits 5 cm lower than the tables)
  loft(out, DEER.map(([x, y, a, d, b], i) => { const f = i >= 12 ? 1.18 : 1.06; return [...head(x, y - 0.05, NECK[i] ?? 1), 0, a * f, b * (i >= 12 ? 1.22 : 1.1), d * f * (i >= 12 && i <= 15 ? look.ruff : 1)]; }), 12, look.col);
  const swing = { prance: [0, 0, 0.05, -0.04], walkL: [0.16, -0.04, -0.06, 0.1], walkR: [-0.04, 0.16, 0.1, -0.06] }[pose];   // per leg: front left, front right, hind left, hind right
  [['F', -1], ['F', 1], ['H', -1], ['H', 1]].forEach(([t, sd], j) => {
    const ch = pose === 'prance' && !j ? LEG.P : LEG[t], [px, py] = ch[0], c = Math.cos(swing[j]), sn = Math.sin(swing[j]);
    loft(out, ch.map(([x, y, r]) => [px + (x - px) * c - (y - py) * sn, (py + (x - px) * sn + (y - py) * c) * 0.93, sd * (t === 'F' ? 0.085 : 0.095), r * 1.08]), 8,
      (i) => (i < 1 ? look.body : i < 2 ? look.legMid : i < 5 ? look.legLow : look.hoof), [1, 0, 0]);
  });
  for (const sd of [-1, 1]) {
    for (const n of look.tines) loft(out, ANT[n].map(([x, y, z, r]) => [...head(0.64 + (x - 0.64) * look.ant, 1.12 + (y - 1.15) * look.ant), sd * (0.035 + (z - 0.035) * look.ant), r * look.ar]), 5, () => look.antler);
    const [ex, ey] = head(0.605, 1.115);
    piece(out, new THREE.ConeGeometry(0.028, 0.11, 4).translate(0, 0.055, 0).scale(0.45, 1, 1).rotateX(sd * 1.15).rotateZ(lift), look.body, ex, ey, sd * 0.06);
  }
  piece(out, new THREE.ConeGeometry(0.035, 0.1, 4).translate(0, 0.05, 0).rotateZ(1.75), look.tail, -0.6, 0.75, 0);
  for (const g of out) g.scale(s, s, s);
  return out;
}

/** The sleigh (C7) at the size of a 2.1 x 1.25 m set, facing +x on y 0 at the origin: red side panels with ochre rims, seat, high back and dash between
 *  them, ochre runners curling up at the front, struts and scrolls, a lighter gold rail along each top edge, a lantern post at the rear corner (-z side). */
function sleigh() {
  const out = [], RD = '#9c2b22', OC = '#9a6e30', LT = '#c09444';
  const slab = (pts, d, z, cap, rim, smooth = 0) => {   // a profile extruded d along z, centred on z; caps one colour, rim faces another
    const v = pts.map(([x, y]) => new THREE.Vector2(x, y)), g = new THREE.ExtrudeGeometry(new THREE.Shape(smooth ? new THREE.SplineCurve(v).getPoints(smooth) : v), { depth: d, bevelEnabled: false, curveSegments: 1 });
    g.deleteAttribute('uv'); g.translate(0, 0, z - d / 2);
    const ca = new Float32Array(g.attributes.position.count * 3);
    for (const gr of g.groups) { const c = colour(gr.materialIndex ? rim : cap); for (let i = gr.start; i < gr.start + gr.count; i++) ca.set([c.r, c.g, c.b], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(ca, 3)); g.clearGroups();
    out.push(g);
  };
  const SIDE = [[-0.92, 0.38], [0.4, 0.38], [0.62, 0.48], [0.74, 0.66], [0.77, 0.84], [0.71, 0.93], [0.62, 0.9], [0.58, 0.82], [0.5, 0.72], [0.22, 0.64], [-0.28, 0.6],
    [-0.58, 0.7], [-0.8, 0.98], [-0.92, 1.2], [-0.98, 1.25], [-1.04, 1.21], [-1.03, 0.9], [-0.97, 0.55], [-0.92, 0.38]];
  for (const sd of [-1, 1]) slab(SIDE, 0.045, sd * 0.4525, RD, OC, 28);   // panels 8 cm thick at size, inner faces at z +-0.43
  slab([[-0.62, 0.4], [-0.66, 0.7], [-0.8, 0.98], [-0.93, 1.2], [-0.99, 1.22], [-0.86, 0.98], [-0.72, 0.7], [-0.7, 0.4]], 0.85, 0, RD, RD);   // high back (ends 5 mm clear of the panels)
  slab([[-0.64, 0.4], [-0.3, 0.4], [-0.27, 0.56], [-0.33, 0.61], [-0.62, 0.62]], 0.85, 0, '#721e26', '#721e26');   // seat
  slab([[0.36, 0.39], [0.6, 0.5], [0.7, 0.68], [0.72, 0.84], [0.66, 0.88], [0.58, 0.8], [0.48, 0.7], [0.4, 0.56]], 0.85, 0, RD, RD);   // dash
  piece(out, new THREE.BoxGeometry(1.4, 0.04, 0.85), '#5a121a', -0.25, 0.4, 0);   // floor
  const TOP = [[0.5, 0.72], [0.22, 0.645], [-0.28, 0.605], [-0.58, 0.705], [-0.8, 0.985], [-0.92, 1.205], [-0.985, 1.255]];
  const RUN = [[-1.02, 0.09], [-0.96, 0.03], [-0.8, 0.026], [0.5, 0.026], [0.82, 0.07], [1.02, 0.25], [1.1, 0.55], [1.08, 0.85], [0.98, 1], [0.86, 0.98], [0.8, 0.88], [0.84, 0.78], [0.92, 0.8], [0.93, 0.87]];   // the swan curl in front of the dash
  const scroll = (cx, cy, z, r0, dir) => tube(out, Array.from({ length: 9 }, (_, j) => { const t = j / 8, a = dir * t * 1.2 * Math.PI * 2, r = r0 * (1 - 0.75 * t); return V3(cx + r * Math.cos(a), cy + r * Math.sin(a), z); }), 0.016, 4, OC);
  for (const sd of [-1, 1]) {
    tube(out, new THREE.CatmullRomCurve3(TOP.map(([x, y]) => V3(x, y + 0.008, sd * 0.46)), false, 'centripetal').getPoints(12), 0.018, 4, LT);   // the lighter band
    tube(out, new THREE.CatmullRomCurve3(RUN.map(([x, y]) => V3(x, y, sd * 0.38)), false, 'centripetal').getPoints(16), 0.026, 4, OC);   // runner
    for (const x of [-0.72, -0.15, 0.4]) tube(out, [V3(x, 0.03, sd * 0.38), V3(x + 0.04, 0.2, sd * 0.38), V3(x, 0.39, sd * 0.38)], 0.018, 4, OC);   // struts
    tube(out, [V3(-0.92, 0.39, sd * 0.475), V3(0.42, 0.39, sd * 0.475)], 0.018, 4, OC);   // bottom rail on the panel's lower edge
    scroll(-0.5, 0.5, sd * 0.491, 0.11, 1); scroll(0.12, 0.5, sd * 0.491, 0.11, -1); scroll(-0.91, 0.95, sd * 0.491, 0.08, 1);
  }
  tube(out, [V3(-1, 0.9, -0.5), V3(-1, 1.33, -0.5)], 0.018, 4, OC);   // lantern post and lantern (unlit)
  piece(out, new THREE.CylinderGeometry(0.055, 0.055, 0.025, 6), '#2a2420', -1, 1.34, -0.5);
  piece(out, new THREE.CylinderGeometry(0.048, 0.048, 0.13, 6), '#e6d6a8', -1, 1.415, -0.5);
  piece(out, new THREE.ConeGeometry(0.068, 0.07, 6), '#2a2420', -1, 1.515, -0.5);
  return out;
}

/** Santa (C7) standing, 1.85 m at scale 1, facing +x (right side +z) on y 0: one lofted coat-to-hat body, legs with boots, the right arm raised and waving,
 *  the left hand forward on the reins; white fur, black belt and boots, white beard. */
function santa() {
  const out = [], RD = '#ac2e2a', FUR = '#f2efe9', SKIN = '#e3ae90', BLK = '#1d1b1b';
  const T = [[0.7, 0.25, 0.235, 0.265], [0.79, 0.24, 0.225, 0.255], [0.81, 0.24, 0.222, 0.252], [0.95, 0.262, 0.205, 0.25], [1, 0.266, 0.198, 0.248], [1.07, 0.262, 0.192, 0.244],
    [1.22, 0.225, 0.175, 0.235], [1.37, 0.175, 0.155, 0.235], [1.45, 0.105, 0.105, 0.17], [1.51, 0.072, 0.072, 0.078], [1.55, 0.105, 0.095, 0.098], [1.65, 0.112, 0.1, 0.1],
    [1.73, 0.104, 0.1, 0.1], [1.745, 0.118, 0.118, 0.118], [1.81, 0.116, 0.116, 0.116], [1.83, 0.104, 0.104, 0.104], [1.95, 0.068, 0.068, 0.068, -0.03], [2.04, 0.036, 0.036, 0.036, -0.1], [2.07, 0.002, 0.002, 0.002, -0.15]];
  const front = (k) => k >= 2 && k <= 5, centre = (k) => k === 3 || k === 4;   // ring side k of 16: 0-7 the front half (normal +x)
  loft(out, T.map(([y, a, d, b, x = 0], i) => { const f = i <= 8 ? 1.12 : 1; return [x, y, 0, a * f, b * (i <= 8 ? 1.18 : 1), d * f]; }), 16, (i, k) => (i === 0 || i === 13 || i === 9 || i === 10 ? FUR : i === 4 ? (centre(k) ? '#a07c38' : BLK)
    : i <= 6 && centre(k) ? FUR : i === 7 && front(k) ? FUR : i === 8 && k <= 7 ? FUR : (i === 11 || i === 12) ? (front(k) ? SKIN : FUR) : RD), [1, 0, 0]);
  for (const sd of [-1, 1]) {
    const z = sd * 0.11;
    loft(out, [[0, 0.78, z, 0.1], [0, 0.38, z, 0.088], [0, 0.355, z, 0.1], [0.005, 0.3, z, 0.1], [0.01, 0.28, z, 0.086], [0.03, 0.08, z, 0.11, 0.09, 0.085], [0.07, 0, z, 0.12, 0.075, 0.07]], 8,
      (i) => (i < 1 ? RD : i < 3 ? FUR : BLK), [1, 0, 0]);
  }
  const cuffs = (i) => (i < 2 ? RD : FUR);
  loft(out, [[0, 1.39, 0.2, 0.085], [0.05, 1.58, 0.39, 0.075], [0.04, 1.86, 0.45, 0.066], [0.04, 1.92, 0.455, 0.072], [0.04, 1.96, 0.455, 0.072], [0.04, 2.04, 0.455, 0.062], [0.045, 2.11, 0.45, 0.03]], 6, cuffs);   // waving
  loft(out, [[0, 1.39, -0.2, 0.085], [0.1, 1.14, -0.29, 0.075], [0.27, 1.03, -0.25, 0.066], [0.31, 1.02, -0.245, 0.072], [0.34, 1.015, -0.24, 0.072], [0.41, 1, -0.23, 0.06], [0.46, 0.99, -0.225, 0.03]], 6, cuffs);   // on the reins
  piece(out, new THREE.SphereGeometry(0.11, 8, 6), FUR, 0.075, 1.5, 0, { sx: 0.55, sy: 1.3 });   // beard
  piece(out, new THREE.IcosahedronGeometry(0.04, 0), FUR, -0.15, 2.07, 0);   // pom-pom
  return out;
}

/** The decorations as a generator: a yield per group of pieces (the light cone, each figure, the reins and wreath) so no task runs long; returns the group.
 *  lit(): 0 in the light theme, 1 in the dark at rest (eased with the entrance glow); shown(): false once the host has faded out of a building swap;
 *  depth(): the host's shadow-pass material (the stage gives it one), shared so the figures' shadows add no shader program. */
function* christmasG({ FX, FZ, FH, wreath, lit = () => 0, shown = () => true, depth = () => undefined }) {
  const solid = [], bulbs = [];
  let k = 0;
  const bulb = (x, y, z, r = 0.07) => piece(bulbs, new THREE.OctahedronGeometry(r), BULBS[k++ % BULBS.length], x, y, z);
  // flagpole light cone (owner photos): dark-green wire 4.4 cm thick (16 in a less inky green: sub-pixel at orbit, so fewer and softer keeps the blink at its old level) from under the flag to stakes, 6 warm-clear round bulbs on each; no star
  const up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(), q = new THREE.Quaternion();
  for (const [a, e] of coneStrands(FX, FZ, FH)) {
    d.set(e[0] - a[0], e[1] - a[1], e[2] - a[2]);
    const L = d.length();
    piece(solid, new THREE.CylinderGeometry(0.022, 0.022, L, 4, 1, true).applyQuaternion(q.setFromUnitVectors(up, d.normalize())), '#2a4430', (a[0] + e[0]) / 2, (a[1] + e[1]) / 2, (a[2] + e[2]) / 2);
    for (let i = 1; i <= 6; i++) { const t = (i - 0.3) / 6.4; piece(bulbs, new THREE.IcosahedronGeometry(0.06), '#ffe0a6', a[0] + (e[0] - a[0]) * t, a[1] + (e[1] - a[1]) * t, a[2] + (e[2] - a[2]) * t); }
  }
  yield;
  // the holiday display (C7, owner photos): a grey-brown lead reindeer prancing, three side-by-side pairs of white reindeer with red saddles, the red sleigh
  // with Santa standing behind its high back, waving, dark-green reins; along the lawn's street edge west of the plaza (z 53.0-55.0: every piece 1 m or more
  // inside the curb at 56.1), all facing east toward the pole. Sizes from the 1619 view against the planter and the pole (GEO-M6), not a life-size guess:
  // a white 1.63 m to its antler tips, the lead 1.55x as tall (1.49x the scale: its antlers are bigger), the sleigh 1.68x a 2.1 x 1.25 m set, Santa 3.25 m. No bulbs, no red nose, no sack.
  const place = (geos, x, z, s = 1, ry = 0) => { _m4.compose(_v4.set(x, 0, z), _q4.setFromEuler(_e4.set(0, ry, 0)), _s4.set(s, s, s)); for (const g of geos) solid.push(g.applyMatrix4(_m4)); };
  const WS = 1, LS = WS * 1.49, SS = 1.68, Z0 = 53.95, ZP = [Z0 - 0.45, Z0 + 0.45], LX = -6.3, PX = [-8.95, -11.5, -14.05], SX = -18.6, SZ = 54;
  place(deer(LS, 'prance', DEER_L), LX, Z0);
  yield;
  for (const [p, x] of PX.entries()) for (const [j, z] of ZP.entries()) { place(deer(WS, (p + j) % 2 ? 'walkR' : 'walkL'), x, z); yield; }
  place(sleigh(), SX, SZ, SS);
  yield;
  place(santa(), SX - 2.35, SZ + 0.3, 3.25 / 1.85, Math.PI / 4);   // west of the high back, turned toward the lot (north-east), so the back hides his legs from there
  yield;
  // reins (4.6 cm): from the dash to each pair's chest and on to the lead's, along the outside of each flank, sagging between
  const rein = (a, b) => { const sag = 0.08 + 0.03 * Math.hypot(b[0] - a[0], b[2] - a[2]); loft(solid, Array.from({ length: 7 }, (_, j) => { const t = j / 6; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t, 0.023]; }), 4, () => '#2a4430'); };
  const chest = (x, z, s, sd) => [x + 0.36 * s, 0.86 * s, z + sd * 0.17 * s];
  for (const [j, sd] of [-1, 1].entries()) {
    const pts = [[SX + 0.7 * SS, 0.8 * SS, SZ + sd * 0.38 * SS], ...[...PX].reverse().map((x) => chest(x, ZP[j], WS, sd)), chest(LX, Z0, LS, sd)];
    for (let i = 1; i < pts.length; i++) rein(pts[i - 1], pts[i]);
  }
  // wreath on the blue building's portico pediment
  if (wreath) {
    const [wx, wy, wz] = wreath;
    piece(solid, new THREE.TorusGeometry(0.32, 0.09, 6, 16), GREEN, wx, wy, wz);
    piece(solid, new THREE.BoxGeometry(0.26, 0.14, 0.08), RED, wx, wy - 0.33, wz + 0.08);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; bulb(wx + 0.32 * Math.cos(a), wy + 0.32 * Math.sin(a), wz + 0.1, 0.05); }
  }
  yield;
  const g = new THREE.Group();
  Object.defineProperty(g, 'visible', { get: () => !g.parent || shown(), set() {} });   // SM-X3: leaves with its host in a building swap (no transparency on the figures); seen whole while compiled
  const body = new THREE.Mesh(mergeGeometries(solid, false), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 }));   // matte resin
  body.castShadow = true;   // PF-P3: real shadows on the lawn (the season switch marks the shadow map dirty)
  Object.defineProperty(body, 'customDepthMaterial', { get: depth, set() {} });
  g.add(body);
  yield;
  const bm = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, fog: false }), lamps = new THREE.Mesh(mergeGeometries(bulbs, false), bm);
  lamps.onBeforeRender = () => bm.color.setScalar(0.55 + 0.35 * lit());   // steady: dim by day, glow in the dark theme (0.9, not 1: brighter specks raised the orbit blink)
  g.add(lamps);
  return g;
}

/** Entrance light (r10b): the canopy / soffit lights are on. One additive, vertex-shaded piece per entrance (material r_glow): a wash on the
 *  doors and glazing from the walk (y0) up to the soffit (top), brightest under it, a pool on the walk fading out d metres from the doors,
 *  and `lamps` small bright downlight discs under the soffit, lz in front of the glass. (x, z): the middle of the storefront, just proud of
 *  its glass; w: its width; m: how far the wash spills past each end (keep it small between jambs); ry: which way the front faces. */
export function entryGlow(b, p, x, z, w, top, { d = 3, y0 = 0.15, ry = 0, m = 1, lamps = 0, lz = 1.2, into = null } = {}) {
  const P = [], C = [], I = [];
  const grid = (us, vs, at) => {   // at(u, v) -> [x, y, z, brightness]
    const n0 = P.length / 3;
    for (const v of vs) for (const u of us) { const [px, py, pz, k] = at(u, v); P.push(px, py, pz); C.push(k, k, k); }
    for (let j = 0; j < vs.length - 1; j++) for (let i = 0; i < us.length - 1; i++) { const a = n0 + j * us.length + i, c = a + us.length; I.push(a, a + 1, c + 1, a, c + 1, c); }
  };
  const xs = (mm) => [[-w / 2 - mm, 0], [-w / 2, 0.7], [-w / 4, 1], [0, 1], [w / 4, 1], [w / 2, 0.7], [w / 2 + mm, 0]];
  grid(xs(m), [[y0, 0.16], [(y0 + top) / 2, 0.3], [top, 0.5]], (u, v) => [u[0], v[0], 0, u[1] * v[1]]);                                       // wash on the doors and glass
  const n1 = I.length;
  grid(xs(Math.max(m, 0.8)), [[0, 0.8], [d * 0.35, 0.5], [d * 0.7, 0.18], [d, 0]], (u, v) => [u[0], y0 + 0.02, v[0], u[1] * v[1]]);          // pool on the walk
  if (into) for (let i = n1; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]];   // into: drawn one-sided, so the pool faces up
  for (let i = 0; i < lamps; i++) { const lx = -w / 2 + (w * (i + 0.5)) / lamps; grid([-0.17, 0.17], [-0.17, 0.17], (u, v) => [lx + u, top - 0.015, lz + v, 3.5]); }   // downlights
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
  g.rotateY(ry).translate(x, 0, z);
  if (into) return void into.push(g);   // the caller draws it (the HQ arches: dark theme only, with the flag uplight)
  b.keepUV.add('r_glow');
  b.push({ p, m: 'r_glow', e: false, s: false, a: 'fade', vcol: true }, g);
}

export const build = (b) => drain(buildG(b));
/** build() a section (a car, a tree) per step: Stage.warm runs it in tasks of about 40 ms. */
export function* buildG(b) {
  const p = 0;   // shown in every phase (as built)
  const r = rng(11), tr0 = rng(77);
  let trSrc = tr0; const tr = () => trSrc();   // the saplings swap in their own stream (see there)
  // the kit's own pieces (cars, rooftop units, light poles) ask for palette keys: map them to this building's materials
  b.remap = { trim: 'r_trim', rim: 'r_rim', steel: 'r_steel', line: 'r_dark', concrete: 'r_conc', light: 'r_lamp', car: 'r_car', blob: 'r_blob', ao: 'r_ao', tint: 'r_tintg', wall: 'r_white', duct: 'r_duct', glass: 'r_glass', stone: 'r_stone' };
  b.rcars = true;   // C52 step 1: the retail car spec (as A-C), kinds sedan3 / sedan3b below
  b.uvSwap.add('r_mroof');
  b.keepUV.add('r_blob'); b.keepUV.add('r_ao');   // ground blobs and AO strips carry their own UVs (alpha maps)
  b.keepUV.add('r_twig');   // crown cards use their own 0..1 UVs
  const decals = [];   // logo planes: one merged mesh, added after finish()
  const decal = (w, h, x, y, z, ry, cell, rect) => decals.push(plane(w, h, x, y, z, ry, cell, false, 1, 1, rect));
  const OUT = { S: [0, 1], N: [0, -1], E: [1, 0], W: [-1, 0] };
  const along = (x, z, ry, d) => [x + Math.cos(ry) * d, z - Math.sin(ry) * d];   // d metres along a wall piece's width

  // ===== main building =====
  const H = 6.8;
  const bx0 = -36.5, bx1 = 36.5, bz0 = -22.5, bz1 = 7.5;   // bar 73 x 30 m
  const px0 = -17, px1 = 19, pz1 = 23.8;                   // tan block front 36 x 16.3 m
  b.box({ p, m: 'r_blue', solid: true }, bx1 - bx0, H, bz1 - bz0, (bx0 + bx1) / 2, 0, (bz0 + bz1) / 2);
  b.box({ p, m: 'r_tan', solid: true }, px1 - px0, H, pz1 - bz1, (px0 + px1) / 2, 0, (bz1 + pz1) / 2);
  const tan = { p, m: 'r_tan' };
  b.box(tan, px0 - bx0 + 0.1, H, 0.2, (bx0 + px0) / 2 - 0.05, 0, bz1 + 0.1);   // split-face block skin on the wings' fronts
  b.box(tan, bx1 - px1 + 0.1, H, 0.2, (px1 + bx1) / 2 + 0.05, 0, bz1 + 0.1);
  // foundation: a low concrete course round the base (the walls' darker base is in the wall shader)
  const fnd = { p, m: 'r_conc', e: false, s: false };
  const plinth = (x0, z0, x1, z1) => b.wall(fnd, x0, z0, x1, z1, 0.14, 0.12);
  plinth(bx0, bz0 - 0.06, bx1, bz0 - 0.06); plinth(bx0 - 0.06, bz0, bx0 - 0.06, bz1 + 0.2); plinth(bx1 + 0.06, bz0, bx1 + 0.06, bz1 + 0.2);
  plinth(bx0, bz1 + 0.26, px0, bz1 + 0.26); plinth(px1, bz1 + 0.26, bx1, bz1 + 0.26);
  plinth(px0, pz1 + 0.06, px1, pz1 + 0.06); plinth(px0 - 0.06, bz1 + 0.2, px0 - 0.06, pz1); plinth(px1 + 0.06, bz1 + 0.2, px1 + 0.06, pz1);
  // ambient occlusion at the wall feet (the overcast light has no direct shade): a gradient on the ground (1.8 m) and up the wall (0.6 m)
  const foot = (x0, z0, x1, z1, nx, nz) => {
    aoStrip(b, p, x0 + nx * 0.2, z0 + nz * 0.2, x1 + nx * 0.2, z1 + nz * 0.2, 0.052, nx * 1.8, 0, nz * 1.8);
    aoStrip(b, p, x0 + nx * 0.012, z0 + nz * 0.012, x1 + nx * 0.012, z1 + nz * 0.012, 0.14, 0, 0.6, 0);
  };
  foot(bx0, bz1 + 0.2, px0, bz1 + 0.2, 0, 1); foot(px1, bz1 + 0.2, bx1, bz1 + 0.2, 0, 1); foot(px0, pz1, px1, pz1, 0, 1);
  foot(px0, bz1 + 0.2, px0, pz1, -1, 0); foot(px1, bz1 + 0.2, px1, pz1, 1, 0);
  foot(bx0, bz0, bx0, bz1 + 0.2, -1, 0); foot(bx1, bz0, bx1, bz1 + 0.2, 1, 0); foot(bx0, bz0, bx1, bz0, 0, -1);
  // roof (hq-roof-spec.md, Google Earth 9/2025): charcoal membrane, the east section past x 17.9 re-roofed lighter and
  // faded, a seam line full length at z -15.9 and two fainter ones, tan ponding stains by the east parapet, a rust
  // stain in the block's north-west inside corner, a ruled repair patch; 0.6 m parapets in the wall colours, light coping
  const roof = { p, m: 'r_roof', e: false, s: false, a: 'drop' };
  const EX = 17.9;
  b.box(roof, EX - bx0 - 0.15, 0.06, bz1 - bz0 - 0.3, (bx0 + 0.15 + EX) / 2, H, (bz0 + bz1) / 2);
  b.box({ ...roof, m: 'r_roofF' }, bx1 - 0.15 - EX, 0.06, bz1 - bz0 - 0.3, (EX + bx1 - 0.15) / 2, H, (bz0 + bz1) / 2);
  b.box(roof, px1 - px0 - 0.3, 0.06, pz1 - bz1 + 0.3, (px0 + px1) / 2, H, (bz1 + pz1) / 2 - 0.15);
  const seam = { p, m: 'r_roofF', e: false, s: false, a: 'drop' };
  b.box(seam, bx1 - bx0 - 0.4, 0.03, 0.1, 0, H + 0.06, -15.9);
  for (const z of [-4.5, 3]) b.box(seam, EX - bx0 - 0.4, 0.03, 0.07, (bx0 + EX) / 2, H + 0.06, z);
  b.box(seam, 5, 0.03, 3, 5.5, H + 0.06, 3.5);   // ruled repair patch
  const stain = { p, m: 'r_stain', e: false, s: false, a: 'drop' };
  for (const [w, d, x, z, ry] of [[1.6, 4.2, 35.2, -16.5, 0.1], [1.2, 3.4, 35.4, -11.5, -0.15], [3.2, 2.2, 34.4, 5.6, 0.3], [1.4, 1.1, -16.2, 8.6, 0.6]])
    b.box(stain, w, 0.03, d, x, H + 0.06, z, ry);
  const para = (m, x0, z0, x1, z1) => {   // centre line 0.15 in from the outer face, flush with it
    b.wall({ p, m, e: false, a: 'drop' }, x0, z0, x1, z1, 0.6, 0.3, H);
    b.wall({ p, m: 'r_copW', e: false, a: 'drop' }, x0, z0, x1, z1, 0.16, 0.5, H + 0.6);   // coping, overhanging both faces (a shadow line under it)
  };
  const k = 0.15;
  para('r_blue', bx0 + k, bz0 + k, bx1 - k, bz0 + k); para('r_blue', bx0 + k, bz0 + k, bx0 + k, bz1 - k); para('r_blue', bx1 - k, bz0 + k, bx1 - k, bz1 - k);
  para('r_tan', bx0 + k, bz1 + 0.05, px0 + k, bz1 + 0.05); para('r_tan', px1 - k, bz1 + 0.05, bx1 - k, bz1 + 0.05);   // wings: flush with the block skin
  para('r_tan', px0 + k, bz1 + k, px0 + k, pz1 - k); para('r_tan', px1 - k, bz1 + k, px1 - k, pz1 - k); para('r_tan', px0 + k, pz1 - k, px1 - k, pz1 - k);
  // white corner trim on the blue bar and a base trim
  const trimW = { p, m: 'r_white', e: false };
  for (const [x, z] of [[bx0, bz0], [bx1, bz0], [bx0, bz1], [bx1, bz1]]) b.box(trimW, 0.26, H, 0.26, x, 0, z);
  b.box(trimW, bx1 - bx0, 0.22, 0.05, 0, 0.14, bz0 - 0.03); b.box(trimW, 0.05, 0.22, bz1 - bz0, bx0 - 0.03, 0.14, (bz0 + bz1) / 2); b.box(trimW, 0.05, 0.22, bz1 - bz0, bx1 + 0.03, 0.14, (bz0 + bz1) / 2);

  // ----- windows: dark bronze frame proud of the glass (a real reveal), mullions, a sill; glass reflects the sky -----
  const win = (dir, wall, u, o = {}) => {
    const { w = 0.8, h = 1.7, y = 0.95, cols = 1, rows = 2, frame = 'r_frame', fw = 0.06 } = o;
    const [x0, z0, ry] = on(dir, wall, u, 0.03);
    b.box({ p, m: 'r_glass' }, w - 0.04, h - 0.04, 0.04, x0, y + 0.02, z0, ry);
    const [xf, zf] = on(dir, wall, u, 0.07);
    const F = { p, m: frame, e: false, s: false };
    b.box(F, w, fw, 0.1, xf, y, zf, ry); b.box(F, w, fw, 0.1, xf, y + h - fw, zf, ry);
    for (let i = 0; i <= cols; i++) { const [xx, zz] = along(xf, zf, ry, (i / cols - 0.5) * (w - fw)); b.box(F, fw, h, 0.1, xx, y, zz, ry); }
    for (let j = 1; j < rows; j++) b.box(F, w, fw * 0.7, 0.1, xf, y + (h * j) / rows - fw * 0.35, zf, ry);
    if (o.sill !== false) { const [xs, zs] = on(dir, wall, u, 0.1); b.box({ p, m: 'r_copW', e: false, s: false }, w + 0.2, 0.06, 0.2, xs, y - 0.06, zs, ry); }
  };
  // ----- downspouts: round white pipe with straps, a collector box at the top, an elbow and boot at the ground -----
  const pipeW = { p, m: 'r_white', e: false, s: false };
  const spout = (dir, wall, u, h = H) => {
    const [x, z] = on(dir, wall, u, 0.09), [ox, oz] = OUT[dir];
    b.cyl(pipeW, 0.075, h - 0.5, x, 0.3, z, 'y', 10);
    b.cyl(pipeW, 0.095, 0.28, x, 0, z, 'y', 10);   // boot
    for (const y of [1.0, 2.6, 4.2, h - 0.8]) b.cyl(pipeW, 0.095, 0.05, x, y, z, 'y', 10);   // straps
    b.pipe(pipeW, [x, 0.22, z], [x + ox * 0.32, 0.1, z + oz * 0.32], 0.07);   // elbow, kicks out over the splash block
    b.box(pipeW, 0.3, 0.3, 0.2, x, h - 0.4, z);   // collector head
  };
  // ----- wall packs: small dark housings under the parapet, a lens on the lower edge (off in daylight) -----
  const pack = (dir, wall, u, y = 5.4) => {
    const [x, z, ry] = on(dir, wall, u, 0.13);
    b.box({ p, m: 'r_steel', e: false, s: false }, 0.35, 0.25, 0.2, x, y, z, ry);
    const [x2, z2] = on(dir, wall, u, 0.23);
    b.box({ p, m: 'r_lamp', e: false, s: false }, 0.28, 0.05, 0.03, x2, y + 0.04, z2, ry);
  };

  // ----- arched entries (E4, maps/13 at the 2.07 m door): 3.5 m wide x 3.3 m tall, a 0.3 m radial course of the same block a shade darker,
  // straight jambs and a round head; inside a dark bronze frame a fixed light, a centred glass door and a fixed light, a transom at 2.1 m and the
  // fanlight split by the door's two mullions; dark glass by day, the entry light only in the dark theme (with the flag uplight, finish below) -----
  const AW = 3.5, AS = 1.55, AO = AW - 0.6;   // outer width, springline (outer top AS + AW / 2 = 3.3 m), clear opening
  const ARCH = [['S', bz1 + 0.2, -26.6], ['S', bz1 + 0.2, 26.6], ['S', pz1, 0.5], ['W', px0, 15.8], ['E', px1, 14.9]];
  const night = [];
  const arch = (dir, wall, u) => {
    const at = (off, d = 0) => { const [ax, az, ry] = on(dir, wall, u, off); return [...along(ax, az, ry, d), ry]; };
    const [x, z, ry] = at(0.17);
    ring(b, { p, m: 'r_tanL' }, AW, AS, AO, AS, 0.34, x, z, ry);
    const [gx0, gz0] = at(0.08);
    prism(b, { p, m: 'r_glass' }, archPts(AO - 0.04, AS), 0.04, gx0, 0, gz0, ry);   // glass, its edge under the frame
    const F = { p, m: 'r_frame', e: false, s: false };
    const [rx, rz] = at(0.19);
    ring(b, F, AO + 0.06, AS, AO - 0.12, AS, 0.12, rx, rz, ry);   // frame round the opening, 3 cm into the block
    for (const d of [-0.5, 0.5]) { const [mx, mz] = at(0.17, d); b.box(F, 0.08, 2.84, 0.06, mx, 0.06, mz, ry); }   // door jambs, on up as the fanlight's mullions
    b.box(F, 0.94, 0.1, 0.06, x, 2.1, z, ry);           // transom
    b.box(F, AO - 0.06, 0.12, 0.06, x, 0.06, z, ry);    // bottom rail
    const [hx, hz] = at(0.22, 0.36);
    b.box(F, 0.05, 0.7, 0.05, hx, 0.75, hz, ry);          // pull
    const [tx, tz] = at(0.2);
    b.box({ p, m: 'r_conc', e: false, s: false }, AO + 0.06, 0.06, 0.36, tx, 0, tz, ry);   // threshold
    // lit from inside: just proud of the glass, behind the frame; its corners (1.25, 2.7) stay behind the round head's block, never out on the wall
    const [gx, gz] = at(0.11);
    entryGlow(b, p, gx, gz, AO - 0.5, AS + 1.15, { ry: dir === 'W' ? -ry : ry, m: 0.05, d: 2.6, y0: 0.07, into: night });
  };
  yield;
  for (const a of ARCH) { arch(...a); yield; }

  // slot windows (C12, measured on the street views): dark-framed glass 0.6 x 0.87 m with its head level with the door head, set 9 cm back
  // in a proud block surround 0.8 m wide (a 0.18 m head, top 2.33 m) on a block sill
  const slot = (dir, wall, u) => {
    const at = (off, d = 0) => { const [x, z, ry] = on(dir, wall, u, off); return [...along(x, z, ry, d), ry]; };
    const [gx, gz, ry] = at(0.03);
    b.box({ p, m: 'r_glass' }, 0.6, 0.87, 0.04, gx, 1.28, gz, ry);
    const F = { p, m: 'r_frame', e: false, s: false }, [fx, fz] = at(0.05);
    b.box(F, 0.6, 0.05, 0.06, fx, 1.28, fz, ry); b.box(F, 0.6, 0.05, 0.06, fx, 2.1, fz, ry);
    for (const d of [-0.275, 0.275]) { const [x, z] = at(0.05, d); b.box(F, 0.05, 0.77, 0.06, x, 1.33, z, ry); }
    const S = { p, m: 'r_tanL' }, [sx, sz] = at(0.05);
    b.box(S, 0.8, 0.18, 0.14, sx, 2.15, sz, ry);   // head
    for (const d of [-0.35, 0.35]) { const [x, z] = at(0.05, d); b.box(S, 0.1, 0.87, 0.14, x, 1.28, z, ry); }   // jambs
    const [lx, lz] = at(0.07); b.box(S, 0.86, 0.08, 0.18, lx, 1.2, lz, ry);   // sill
  };
  // slot windows two each side of every south arch, three on each block side face; downspouts and wall packs where the street views show them
  for (const u of [-33.5, -30.7, -22, -20, 20.3, 22.5, 30.4, 32.9]) slot('S', bz1 + 0.2, u);
  for (const d of [-6.9, -4.4, 4.5, 6.9]) slot('S', pz1, ARCH[2][2] + d);
  for (const u of [8.7, 11, 19]) { slot('W', px0, u); slot('E', px1, u); }
  for (const u of [-36.2, -17.4]) spout('S', bz1 + 0.2, u);
  for (const u of [19.4, 36.2]) spout('S', bz1 + 0.2, u);
  for (const u of [-9.5, 9, 14.5]) spout('S', pz1, u);
  for (const u of [-34, -24, 24, 34]) pack('S', bz1 + 0.2, u);
  for (const u of [-14.5, -5.5, 5.8, 14]) pack('S', pz1, u);
  for (const [u, y] of [[-1.8, 4.5], [3.1, 4.9]]) {   // two generic white dome cameras near the centre arch (C15: not the real positions)
    const [x, z, ry] = on('S', pz1, u, 0.06); b.box(pipeW, 0.14, 0.06, 0.12, x, y, z, ry);
    const [dx, dz] = on('S', pz1, u, 0.08); b.ico(pipeW, 0.07, dx, y, dz, 1);
  }

  yield;
  // ----- rear (yard) wall: dock doors at truck-bed height with dark seals, dock plates, bumpers, bollards; two drive-in doors -----
  const seal = { p, m: 'r_seal', e: false, s: false };
  const foam = (o, w, h, d, x, y, z) => {   // a bevelled foam pad: an extruded rounded section, base on y, centred on (x, z)
    const g = new THREE.ExtrudeGeometry(new THREE.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]].map(([u, v]) => new THREE.Vector2(u, v))),
      { depth: d - 0.08, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelOffset: -0.04, bevelSegments: 2 });
    g.deleteAttribute('uv');
    b.push(o, mergeVertices(g.translate(x, y, z - (d - 0.08) / 2 - 0.0)));
  };
  const bol = [];
  const docks = [23.1, 15.9, 1.7, -1.9, -12.4, -16.0, -19.6];   // C19: positions off the rear views and the aerial
  const open = new Set([15.9, -1.9]);   // these two read dark: door rolled up most of the way, the dark dock inside
  for (const u of docks) {
    if (open.has(u)) { b.box({ p, m: 'r_door' }, 2.7, 0.55, 0.1, u, 3.55, bz0 - 0.07); b.box({ p, m: 'r_void', e: false, s: false }, 2.7, 2.45, 0.1, u, 1.1, bz0 - 0.03); }
    else b.box({ p, m: 'r_door' }, 2.7, 3, 0.1, u, 1.1, bz0 - 0.07);
    for (const sd of [-1, 1]) {   // side seals: foam pads 0.30 m deep, bevelled, a yellow guide stripe low on the face
      foam(seal, 0.25, 3.2, 0.3, u + sd * 1.525, 1.1, bz0 - 0.15);
      b.box({ p, m: 'r_void', e: false, s: false }, 0.33, 3.24, 0.04, u + sd * 1.525, 1.08, bz0 - 0.02);   // 4 cm shadow line where the pad meets the wall
      b.box({ p, m: 'r_yel2', e: false, s: false }, 0.05, 0.9, 0.012, u + sd * 1.525, 1.35, bz0 - 0.306);
    }
    foam(seal, 3.3, 0.35, 0.32, u, 4.0, bz0 - 0.16);
    b.box({ p, m: 'r_void', e: false, s: false }, 3.38, 0.39, 0.04, u, 3.98, bz0 - 0.02);                                                               // head seal, 0.35 m
    const inner = { p, m: 'r_void', e: false, s: false };
    b.box(inner, 0.05, 3.0, 0.29, u - 1.375, 1.1, bz0 - 0.15); b.box(inner, 0.05, 3.0, 0.29, u + 1.375, 1.1, bz0 - 0.15); b.box(inner, 2.7, 0.05, 0.29, u, 4.05, bz0 - 0.15);   // darker inner shadow strips
    b.box({ p, m: 'r_steel', e: false, s: false }, 2.4, 0.07, 0.9, u, 1.02, bz0 - 0.45);                         // dock plate
    for (const s of [-1.3, 1.3]) b.box({ p, m: 'r_dark', e: false, s: false }, 0.1, 0.3, 0.25, u + s, 0.7, bz0 - 0.125);   // bumpers: black blocks
    b.box({ p, m: 'r_conc', e: false, s: false, a: 'fade' }, 3.6, 0.07, 2.6, u, 0, bz0 - 1.3);                  // concrete apron
    for (const s of [-1, 1]) { const bxx = u + s * 2.05; if (!bol.some((q) => Math.abs(q - bxx) < 1.5)) bol.push(bxx); }
  }
  for (const x of bol) { b.cyl({ p, m: 'r_yellow', e: false, s: false }, 0.1, 1.15, x, 0, bz0 - 0.9, 'y', 10); b.cyl({ p, m: 'r_yellow', e: false, s: false }, 0.12, 0.05, x, 1.15, bz0 - 0.9, 'y', 10); }
  for (const u of [32.1, -32.9]) {   // drive-in doors, white trim and a concrete ramp
    b.box({ p, m: 'r_door' }, 3.6, 4.3, 0.1, u, 0, bz0 - 0.07);
    b.box(trimW, 0.16, 4.45, 0.2, u - 1.88, 0, bz0 - 0.1); b.box(trimW, 0.16, 4.45, 0.2, u + 1.88, 0, bz0 - 0.1); b.box(trimW, 3.9, 0.16, 0.2, u, 4.3, bz0 - 0.1);
    b.box({ p, m: 'r_conc', e: false, s: false, a: 'fade' }, 4.4, 0.08, 4, u, 0, bz0 - 2);
  }
  for (const u of [27.1, 7.1, -7.7, -28.8]) {   // rear drainage: scupper through the parapet, conductor head, downspout
    spout('N', bz0, u);
    let [x, z, ry] = on('N', bz0, u, 0);
    b.box(pipeW, 0.4, 0.2, 0.5, x, H + 0.12, z, ry);
    [x, z, ry] = on('N', bz0, u, 0.22);
    b.box(pipeW, 0.5, 0.5, 0.36, x, H - 0.55, z, ry);
  }
  for (const u of [32.1, 23.1, 15.9, 1.7, -1.9, -12.4, -16, -19.6, -32.9]) pack('N', bz0, u, 6.3);   // a pack high over almost every door bay
  for (const u of [19.3, -9.7]) {   // man doors: white leaf in a white frame, a dark lever, a concrete stoop
    b.box(trimW, 1.12, 2.26, 0.08, u, 0, bz0 - 0.04);   // fronts 2.5 cm clear of the base trim's
    b.box({ p, m: 'r_lamp', e: false, s: false }, 0.94, 2.14, 0.06, u, 0, bz0 - 0.08);
    b.box({ p, m: 'r_dark', e: false, s: false }, 0.14, 0.05, 0.06, u + 0.32, 1.02, bz0 - 0.13);
    b.box({ p, m: 'r_conc', e: false, s: false, a: 'fade' }, 1.6, 0.1, 1.2, u, 0, bz0 - 0.6);
  }
  for (const u of [12.2, -23.3]) {   // louvre panels: a dark recess behind four steel blades in a steel frame
    b.box({ p, m: 'r_void', e: false, s: false }, 1.5, 1.2, 0.06, u, 3.0, bz0 - 0.02);
    b.box({ p, m: 'r_steel', e: false, s: false }, 1.62, 1.32, 0.04, u, 2.94, bz0 + 0.005);
    for (let i = 0; i < 4; i++) b.box({ p, m: 'r_steel', e: false, s: false }, 1.5, 0.08, 0.08, u, 3.1 + i * 0.28, bz0 - 0.07);
  }
  b.box({ p, m: 'r_dark' }, 3.12, 1.52, 0.08, -0.2, 4.44, bz0 - 0.04);   // sign frame, then the 3.0 x 1.4 m panel with the NMBOC mark, over the two middle docks
  b.box({ p, m: 'r_white' }, 3.0, 1.4, 0.1, -0.2, 4.5, bz0 - 0.05);
  decal(2.5 * 864 / 1024, 1.37, -0.2, 5.2, bz0 - 0.11, Math.PI, 0, MID);

  yield;
  // roof equipment at the spec's positions: 15 packaged units (warm grey, one condenser fan; four turned along z), round
  // exhaust fans, two small curb fans on pipe sleepers, two blank curbs, the red-orange hatch, vent stacks and flues, a
  // grid of pitch pockets and some loose pipe and a ladder lying on the east section
  const unit = { p, a: 'drop' };
  for (const [x, z, lz] of [[-30.4, -18.4], [-12.7, -15], [-3.5, -14, 1], [4.5, -14.1, 1], [13.5, -14.1, 1], [-21.8, -7.5], [-0.8, -8.7], [12.2, -3.3],
    [-28.1, -1.2], [-27.5, 6], [-9.6, 5.5], [33.5, 1.3, 1], [-15.6, 15.8], [12, 12.7], [1.1, 21.9]])
    b.rtuUnit(unit, x, H + 0.06, z, 2.3, 1.6, 1.2, lz ? Math.PI / 2 : 0, { fans: 1, body: 'r_rtu' });
  for (const [x, z, k] of [[-26.4, -8.3, 1.1], [-9.6, -8.6, 1.1], [8.4, -8.9, 1.1], [20.2, -9.1, 1.5], [-13.4, -3.9, 0.7], [35.7, -8.6, 0.7],
    [-1.7, 10.4, 1], [0.4, 10.4, 1], [-4, 14.2, 1], [-1.8, 13.5, 0.6]]) b.exhaustFan(unit, x, H + 0.06, z, k, 'r_white');
  const sleeper = (x, z) => b.box({ p, m: 'r_dark', e: false, s: false, a: 'drop' }, 1.5, 0.15, 0.3, x, H + 0.06, z);
  for (const x of [25.3, 34.3]) {
    sleeper(x, -5.5);
    b.box({ p, m: 'r_rtu', e: false, a: 'drop' }, 0.6, 0.45, 0.6, x, H + 0.21, -5.5);
    b.cyl({ p, m: 'r_dark', e: false, s: false, a: 'drop' }, 0.22, 0.04, x, H + 0.66, -5.5, 'y', 10);
  }
  for (const x of [25.3, 34.4]) { sleeper(x, -2.1); b.box({ p, m: 'r_steel', e: false, a: 'drop' }, 0.9, 0.35, 0.9, x, H + 0.21, -2.1); }
  b.box({ p, m: 'r_duct', e: false, a: 'drop' }, 1.1, 0.3, 1.5, 18.7, H + 0.06, -15.6);   // hatch curb
  b.box({ p, m: 'r_red', e: false, a: 'drop' }, 1.0, 0.08, 1.4, 18.7, H + 0.36, -15.6);  // red-orange lid
  const vent = { p, m: 'r_dark', e: false, s: false, a: 'drop' };
  for (const [x, z, h] of [[-1.7, -18.1, 0.8], [3.3, -17.7, 0.8], [23, -20.8, 0.9], [24.1, -20.8, 0.9], [-18, -3.9, 0.7], [-17.7, -1.4, 0.7],
    [-13.1, 1.9, 0.8], [-8.8, 1.3, 0.7], [1.9, 4.8, 0.7], [19.3, 5.5, 1], [20.5, 5.5, 1], [8.9, -21.5, 0.8]]) b.cyl(vent, 0.07, h, x, H + 0.06, z, 'y', 6);
  b.cyl(vent, 0.15, 2, -13.8, H + 0.06, -8.6, 'y', 8);   // tall flue
  b.cyl(vent, 0.17, 0.15, -13.8, H + 2.06, -8.6, 'y', 8);   // its cap
  b.pipe(vent, [8.9, H + 0.86, -21.5], [8.9, H + 0.86, -21.1], 0.07);   // gooseneck
  for (const x of [-6.5, -5.15, -3.8]) for (const z of [-9.3, -8.3]) b.box(vent, 0.3, 0.12, 0.3, x, H + 0.06, z);   // pitch pockets
  for (const z of [-1.3, -1.0, -0.7]) b.pipe({ p, m: 'r_steel', e: false, s: false, a: 'drop' }, [28.4, H + 0.12, z], [30.5, H + 0.12, z + 0.05], 0.05);
  for (const z of [0.3, 0.7]) b.box({ p, m: 'r_steel', e: false, s: false, a: 'drop' }, 2.1, 0.06, 0.06, 29.45, H + 0.06, z);   // ladder rails
  // roof access hatch rails and a safety post on the west section
  for (const z of [-19.4, -17.8]) b.box({ p, m: 'r_yellow', e: false, s: false, a: 'drop' }, 0.05, 1.0, 0.05, 22.2, H + 0.06, z);

  yield;
  // ===== blue gable building: ribbed metal, stone wainscot, white trim, light grey metal roof =====
  const gx0 = 39.4, gx1 = 57.55, gz0 = -22.4, gz1 = 22.55;   // C21: walls 0.5 m inside the aerial's roof edge (x 38.9..58.05, z -22.9..23.05)
  const gc = (gx0 + gx1) / 2, gw = gx1 - gx0, gl = gz1 - gz0, gzc = (gz0 + gz1) / 2;
  const EAVE = 4.6, RIDGE = 7.4, slope = (RIDGE - EAVE) / (gw / 2);   // street-view heights (rise / eave 0.61)
  prism(b, { p, m: 'r_blue' }, [[-gw / 2, 0], [gw / 2, 0], [gw / 2, EAVE], [0, RIDGE], [-gw / 2, EAVE]], gl, gc, 0, gzc, 0);
  b.box({ p, m: 'r_stone', solid: true }, gw + 0.16, 0.9, gl + 0.16, gc, 0, gzc);
  b.box({ p, m: 'r_copW', e: false }, gw + 0.26, 0.07, gl + 0.26, gc, 0.9, gzc);   // wainscot cap
  const ov = 0.5, t = 0.18;   // roof overhang and sheet thickness
  const ye = EAVE - ov * slope;
  prism(b, { p, m: 'r_mroof', a: 'drop' }, [[-gw / 2 - ov, ye], [0, RIDGE], [gw / 2 + ov, ye], [gw / 2 + ov, ye + t], [0, RIDGE + t], [-gw / 2 - ov, ye + t]], gl + 2 * ov, gc, 0, gzc, 0);
  b.box({ p, m: 'r_white', e: false, a: 'drop' }, 0.5, 0.1, gl + 2 * ov + 0.1, gc, RIDGE + t - 0.08, gzc);   // ridge cap
  for (const z of [gz0 - ov + 0.04, gz1 + ov - 0.04]) for (const sd of [-1, 1])   // rake fascia boards along both gable slopes
    b.strut({ p, m: 'r_white', e: false, a: 'drop' }, [gc + sd * (gw / 2 + ov), ye + t * 0.5, z], [gc, RIDGE + t * 0.5, z], 0.22, 0.07);
  const trim = { p, m: 'r_white', e: false };
  for (const x of [gx0, gx1]) for (const z of [gz0, gz1]) b.box(trim, 0.24, EAVE - 0.9, 0.24, x, 0.9, z);
  for (const x of [gx0 - ov + 0.1, gx1 + ov - 0.1]) b.box(trim, 0.2, 0.22, gl + 2 * ov, x, ye - 0.22, gzc);   // gutters
  for (const z of [gz0 - 0.06, gz1 + 0.06]) b.box(trim, gw, 0.14, 0.06, gc, EAVE - 0.07, z);   // eave-line band across each gable
  for (const f of [0, 0.38, 0.72, 1]) { const z = gz1 - f * gl + (f === 0 ? -0.3 : f === 1 ? 0.3 : 0); spout('E', gx1, z, EAVE); spout('W', gx0, z, EAVE); }
  // high band of horizontal windows on the long sides (white vinyl, 2.0 x 0.7 m, eight lights); none on the west side's open south stretch
  for (const f of [0.09, 0.21, 0.32, 0.43, 0.54, 0.65, 0.76, 0.86, 0.95]) {
    const z = gz1 - f * gl, o = { w: 2.0, h: 0.7, y: 2.6, cols: 4, rows: 2, frame: 'r_white', fw: 0.05 };
    win('E', gx1, z, o);
    if (z < bz1) win('W', gx0, z, o);
  }
  // south gable: four 6-light windows and a small gabled entry portico with glass doors
  for (const f of [0.13, 0.29, 0.63, 0.81]) win('S', gz1, gx0 + f * gw, { w: 1.0, h: 1.6, y: 1.3, cols: 2, rows: 3, frame: 'r_white', fw: 0.05 });
  const pd = 2.4;
  const portico = (x, z, ry, y = 3) => {   // (x, z) the wall face at the doors, ry which way it faces (0 south), y the eave of its little roof
    const c = Math.cos(ry), s = Math.sin(ry), P = (lx, lz) => [x + c * lx + s * lz, z - s * lx + c * lz];
    const at = (o, w, h, d, lx, y0, lz) => { const [px, pz] = P(lx, lz); b.box({ p, ...o }, w, h, d, px, y0, pz, ry); };
    at({ m: 'r_white' }, 2.2, 2.6, 0.1, 0, 0, 0.06);
    at({ m: 'r_glass' }, 1.8, 2.3, 0.12, 0, 0, 0.1);
    at({ m: 'r_frame', e: false }, 0.08, 2.3, 0.14, 0, 0, 0.1);
    for (const lx of [-1.7, 1.7]) { const [px, pz] = P(lx, pd - 0.2); b.cyl({ p, m: 'r_white', e: false }, 0.12, y, px, 0, pz, 'y', 8); }
    let [px, pz] = P(0, pd - 0.1);
    prism(b, { p, m: 'r_white' }, [[-1.95, 0], [1.95, 0], [0, 1.1]], 0.1, px, y, pz, ry);   // pediment
    [px, pz] = P(0, pd / 2);
    prism(b, { p, m: 'r_mroof', a: 'drop' }, [[-2.2, -0.08], [0, 1.18], [2.2, -0.08], [2.2, 0.06], [0, 1.32], [-2.2, 0.06]], pd + 0.3, px, y, pz, ry);
    at({ m: 'r_conc', e: false, s: false }, 4.4, 0.12, pd, 0, 0, pd / 2);
    [px, pz] = P(0, 0.18);
    entryGlow(b, p, px, pz, 2.0, y - 0.05, { ry, m: 0.6, d: pd + 0.6, y0: 0.13, lamps: 1, lz: 1.1 });   // r10b: the portico light is on
  };
  portico(gc, gz1, 0);
  // C21: the west side's open south stretch faces the east courtyard: a second portico (its roof under the eave gutter) and two tall narrow white windows
  portico(gx0, 14, -Math.PI / 2, 2.85);
  for (const z of [10.4, 18.9]) win('W', gx0, z, { w: 0.6, h: 1.7, y: 1.0, cols: 1, rows: 2, frame: 'r_white', fw: 0.08 });
  // north gable: two overhead doors onto the yard
  for (const dx of [-4.5, 4.5]) {
    b.box({ p, m: 'r_door' }, 3.6, 3.9, 0.12, gc + dx, 0, gz0 - 0.07);
    b.box({ p, m: 'r_glass', e: false, s: false }, 3.2, 0.4, 0.04, gc + dx, 2.7, gz0 - 0.15);
    b.box(trimW, 0.14, 4.0, 0.16, gc + dx - 1.85, 0, gz0 - 0.1); b.box(trimW, 0.14, 4.0, 0.16, gc + dx + 1.85, 0, gz0 - 0.1); b.box(trimW, 3.84, 0.14, 0.16, gc + dx, 3.9, gz0 - 0.1);
  }

  yield;
  // ===== ground: streets, lot, walks, curbs (the lawn is the stage's ground plane) =====
  const slab = (m, x0, z0, x1, z1, h = 0.04) => b.box({ p, m, s: false, e: false, a: 'fade' }, x1 - x0, h, z1 - z0, (x0 + x1) / 2, 0, (z0 + z1) / 2);
  const RX0 = 68.6, RX1 = 77.6, RZ0 = 56.1, RZ1 = 65.4, CR = 14;   // east and south streets, curved corner (aerial curb transects and arc fit)
  // r10 (owner: "a seamless map with a road leading into it"): both streets run on to the horizon (700 m, where the fog closes) and cross at
  // the corner; they used to stop at the lot's edge
  slab('r_asphR', -700, RZ0, 700, RZ1);
  slab('r_asphR', RX0, -700, RX1, RZ0); slab('r_asphR', RX0, RZ1, RX1, 700);
  for (const [x0, z0, x1, z1] of [[-700, RZ1, -90, RZ1 + 0.25], [-82, RZ1, -16, RZ1 + 0.25], [-8, RZ1, RX0, RZ1 + 0.25], [RX1, RZ1, 700, RZ1 + 0.25], [RX1, RZ0 - 0.25, 700, RZ0],
    [RX1, -700, RX1 + 0.25, -48.8], [RX1, -41.9, RX1 + 0.25, RZ0], [RX1, RZ1, RX1 + 0.25, 700], [RX0 - 0.25, RZ1, RX0, 700]])
    b.box({ p, m: 'r_conc', s: false, e: false }, x1 - x0, 0.15, z1 - z0, (x0 + x1) / 2, 0, (z0 + z1) / 2);   // kerbs on the far sides (open at the neighbours' drives)
  // C26 roads (aerial top and left edges, Earth maps/01): a north road teeing off the east road at z -75 and running west-north-west (south
  // curb z -71.7 at x 59, -77.8 at x 18), and a west road from the south street north to z 22, then bending north-west into the west
  // neighbour's truck yard. Each sits 2 cm over the street it laps (no coplanar asphalt).
  const NA = Math.atan2(6.1, 40.8), NC = Math.cos(NA), NS = Math.sin(NA);   // the north road heads 8.5 deg north of west
  const nroad = (t, off) => [RX0 - t * NC - off * NS, -75 - t * NS + off * NC];   // t m west along its centre line, off m to its south side
  const [nrx, nrz] = nroad(259.3, 0);
  b.box({ p, m: 'r_asphR', s: false, e: false, a: 'fade' }, 520, 0.06, 9, nrx, 0, nrz, -NA);   // its east end laps the east road by under 1.4 m
  slab('r_asphR', -63.5, 22, -55.7, RZ0);
  b.box({ p, m: 'r_asphR', s: false, e: false, a: 'fade' }, 10, 0.06, 37, -68.8, 0, 10, 0.522);
  // a curb return's asphalt: the square between two kerb lines meeting at (x, z) less the lawn's quarter disc of radius R, one flat piece at
  // the slabs' height (ry turns it: 0 opens toward +x +z)
  const fillet = (m, x, z, R, ry) => b.push({ p, m, s: false, e: false, a: 'fade' }, new THREE.ShapeGeometry(new THREE.Shape().moveTo(0, 0).lineTo(R, 0)
    .absarc(R, -R, R, Math.PI / 2, Math.PI, false).lineTo(0, 0), 4).deleteAttribute('uv').rotateX(-Math.PI / 2).rotateY(ry).translate(x, 0.04, z));
  fillet('r_asphR', RX0, RZ0, CR, Math.PI);
  // visitor lot: angled stalls either side of a one-way aisle (in from the east street, out by the west drive)
  const BX0 = -10.6, BX1 = 10;   // the block-front bed's ends
  const L0 = -41.3, L1 = 47.6, NZ = 26, AZ0 = 32, AZ1 = 37.5, SZ = 43.5;
  slab('r_asphL', L0, NZ, L1, SZ);
  slab('r_asphL', L1, 29.5, RX0, AZ1);           // entry drive
  const XE = -36.3;   // the exit drive's east curb (aerial 100621)
  slab('r_asphL', L0, SZ, XE, RZ0);           // exit drive
  const XR = 6;   // the exit drive's inner corner with the south row: a 6 m curb return (aerial)
  fillet('r_asphL', XE, SZ, XR, 0);
  // the yard and its drive
  const Y0 = -47, Y1 = 59.8, YZ0 = -55.5;
  slab('r_asphY', Y0, YZ0, Y1, bz0);
  slab('r_asphY', Y1, -47, RX0, -38);
  slab('r_asphY', Y0, bz0, bx0, -19);   // the west annex ends at z -19 (aerial): lawn south of it
  // walks
  slab('r_conc', ARCH[2][2] - AW / 2, pz1, ARCH[2][2] + AW / 2, NZ, 0.06);   // the entry walk; the rest of the block front is the bed (planting below) and lawn
  // C20: the courtyard walks (1.36 m) run from the lot to the wing arches; a cross walk butts onto each and runs only to the block's side arch
  const CW = 0.68;
  for (const u of [-27.1, 26.8]) slab('r_conc', u - CW, bz1, u + CW, NZ, 0.06);
  slab('r_conc', -27.1 + CW, 15.2 - CW, px0, 15.2 + CW, 0.06); slab('r_conc', px1, 15.1 - CW, 26.8 - CW, 15.1 + CW, 0.06);
  slab('r_conc', gc - 1.1, gz1 + pd, gc + 1.1, 29.5, 0.06);
  // curbs: light concrete with joints every 3 m; yellow paint on two street stretches
  const curb = { p, m: 'r_conc', s: false, e: false };
  const run = (x0, z0, x1, z1) => b.wall(curb, x0, z0, x1, z1, 0.15, 0.25);
  run(L0, NZ, BX0 - 0.125, NZ); run(BX1 + 0.125, NZ, L1, NZ); run(L0, NZ, L0, RZ0); run(XE, SZ + XR, XE, RZ0);   // the lot meets the bed flush (BX0..BX1); the south row meets the lawn flush, no curb
  run(L1, NZ, L1, 29.5); run(L1, AZ1, L1, SZ); run(L1, 29.5, RX0, 29.5); run(L1, AZ1, RX0, AZ1);
  run(-700, RZ0, -63.5, RZ0); run(-55.7, RZ0, L0, RZ0); run(XE, RZ0, RX0 - CR, RZ0); run(RX0, -700, RX0, -79.6); run(RX0, -70.4, RX0, -47); run(RX0, -38, RX0, 29.5); run(RX0, AZ1, RX0, RZ0 - CR);
  // kerb foot AO on the asphalt side (the lot's two kerbs and the street kerbs)
  const kao = (x0, z0, x1, z1, nx, nz) => aoStrip(b, p, x0 + nx * 0.125, z0 + nz * 0.125, x1 + nx * 0.125, z1 + nz * 0.125, 0.052, nx * 0.55, 0, nz * 0.55);
  kao(L0, NZ, BX0, NZ, 0, 1); kao(BX1, NZ, L1, NZ, 0, 1); kao(-55.7, RZ0, L0, RZ0, 0, 1); kao(XE, RZ0, RX0 - CR, RZ0, 0, 1); kao(RX0, -70, RX0, RZ0 - CR, 1, 0);
  const arc = (cx, cz, R, a0, n) => { for (let i = 0; i < n; i++) {   // a quarter-circle curb in n chords from angle a0
    const a = a0 + ((i + 0.5) / n) * (Math.PI / 2);
    b.box(curb, 0.25, 0.15, 2 * R * Math.sin(Math.PI / (4 * n)) + 0.1, cx + R * Math.sin(a), 0, cz + R * Math.cos(a), a + Math.PI / 2);
  } };
  arc(RX0 - CR, RZ0 - CR, CR, 0, 8); arc(XE + XR, SZ + XR, XR, Math.PI, 4);
  for (const x of [-14, 10]) b.box({ p, m: 'r_yellow', s: false, e: false }, 5, 0.255, 0.27, x, 0, RZ0);
  b.box({ p, m: 'r_yellow', s: false, e: false }, 0.27, 0.255, 5, RX0, 0, 15);

  // turf edge strips (0.4 m, darker, 2 cm proud of the lawn) along the kerbs and walks; manholes on the street and the front lawn
  const edge = (x0, z0, x1, z1) => b.wall({ p, m: 'r_edge', s: false, e: false, a: 'fade' }, x0, z0, x1, z1, 0.02, 0.4);
  edge(-55.7, RZ0 - 0.35, RX0 - CR, RZ0 - 0.35); edge(RX0 - 0.35, -70, RX0 - 0.35, 29.5); edge(RX0 - 0.35, AZ1 + 2, RX0 - 0.35, RZ0 - CR);
  const manhole = (x, z, ring, disc, rr, rd, y) => { b.cyl({ p, m: ring, s: false, e: false, a: 'fade' }, rr, 0.012, x, y, z, 'y', 18); b.cyl({ p, m: disc, s: false, e: false, a: 'fade' }, rd, 0.02, x, y, z, 'y', 18); };
  manhole(12, 60.2, 'r_mhR', 'r_mh', 0.45, 0.4, 0.04); manhole(-14, 62.5, 'r_mhR', 'r_mh', 0.45, 0.4, 0.04);   // street: a cast-iron lid in a dark ring
  manhole(40, 52.4, 'r_mhC', 'r_mh', 0.6, 0.45, 0);   // front lawn: a lid in a concrete collar

  yield;
  // paint (hq-geo rows 8-16): 51-degree stalls on a 3.6 m pitch (both rows lean with the westbound aisle), 24 positions north and 21
  // south. North: one run ADA, hatch, ADA, ADA, hatch, ADA in front of the centre arch, a no-parking hatch at the east courtyard walk,
  // a painted box at the curb; south: a hatch at the walk head. Every hatch is a parallelogram like its stall. Stripes and hatches are the
  // baked paint; the ADA pads (blue, white access symbol) are logo-atlas planes 2.5 cm over the asphalt (the paint bake is one colour).
  const paint = { p, m: 'stripe' };
  const PITCH = 3.6, RY = PAD.th, TAN = Math.tan(RY);
  const rows = [{ z: (NZ + AZ0) / 2, ry: RY, s: 1, head: NZ, x0: -41.9, n: 25 }, { z: (AZ1 + SZ) / 2, ry: -RY, s: -1, head: SZ, x0: -29.6, n: 22 }];
  const xAt = (R, xc, z) => xc + (z - R.z) * TAN * R.s;   // a stripe or stall line given by its x at the row's centre line
  const line = (R, xc, d0, d1) => {   // a stall line from d0 to d1 metres out from the head, clipped to the lot's ends (end stalls meet the curb)
    let za = R.head + R.s * d0, zb = R.head + R.s * d1;
    const zx = (x) => R.z + (x - xc) / (TAN * R.s);
    for (const lim of [L0 + 0.2, L1 - 0.2]) {
      const zl = zx(lim), out = (z) => (lim < 0 ? xAt(R, xc, z) < lim : xAt(R, xc, z) > lim);
      if (out(za)) za = zl; else if (out(zb)) zb = zl;
    }
    const len = Math.abs(zb - za) / Math.cos(RY);
    if (len > 2) b.box(paint, 0.1, 0.01, len, xAt(R, xc, (za + zb) / 2), 0.04, (za + zb) / 2, R.ry);
  };
  const across = (R, mid, d, l = PITCH - 0.1) => {   // a line parallel to the aisle, in 3 butt-joined pieces (short rects keep the baked paint's bounds)
    const z = R.head + R.s * d;
    for (const f of [-1, 0, 1]) b.box(paint, l / 3, 0.01, 0.1, xAt(R, mid, z) + (f * l) / 3, 0.04, z, 0);
  };
  const BOX = [-36, -29];   // the painted 7 x 2.8 m box at the north curb (three lines; the curb closes it)
  const slots = [];
  for (const R of rows) for (let k = 0; k < R.n; k++) {
    const xc = R.x0 + k * PITCH, inBox = R.s > 0 && xAt(R, xc, NZ + 1) > BOX[0] - 0.6 && xAt(R, xc, NZ + 1) < BOX[1] + 0.2;
    line(R, xc, inBox ? 3 : 0.4, 4.9);
    if (k === R.n - 1) break;
    const mid = xc + PITCH / 2, zc = R.head + R.s * 2.6 * Math.cos(RY);   // car centre: nose 0.4 m from the head
    const hx = xAt(R, mid, R.head + R.s * 0.4);
    slots.push({ x: xAt(R, mid, zc), z: zc, ry: R.ry, mid, row: R, i: k, taken: hx - PITCH / 2 < L0 || (R.s > 0 && hx > BOX[0] - 2 && hx < BOX[1]) });   // the west end space and the box's stalls stay empty
  }
  b.box(paint, 0.12, 0.01, 2.8, BOX[0], 0.04, NZ + 1.5).box(paint, 0.12, 0.01, 2.8, BOX[1], 0.04, NZ + 1.5);
  for (const h of [0, 1]) b.box(paint, 3.5, 0.01, 0.12, BOX[0] + 1.75 + h * 3.5, 0.04, NZ + 2.9);
  const hatch = (s) => {   // a parallelogram: head and aisle lines across the stall, rungs square to the stripes every 0.6 m (aerial)
    const R = s.row, l = PITCH * Math.cos(RY) - 0.15;
    for (const d of [0.4, 4.9]) across(R, s.mid, d, PITCH);
    for (let d = 1.3; d < 4.1; d += 0.6) { const z = R.head + R.s * d; b.box(paint, l, 0.01, 0.1, xAt(R, s.mid, z), 0.04, z, R.ry); }
    s.taken = true;
  };
  const ada = new Set();
  for (const s of slots) {
    const run = s.row === rows[0] ? [11, 12, 13, 14, 15, 16].indexOf(s.i) : -1;   // in front of the centre arch
    if (s.row === rows[0] ? s.i === 19 : s.i === 8) { hatch(s); continue; }   // the east courtyard walk; the south walk head
    if (run < 0) continue;
    ada.add(s);
    if (run === 1 || run === 4) { hatch(s); continue; }
    const z = s.row.head + s.row.s * 4;   // the pad near the stall's aisle end
    decals.push(groundPad(xAt(s.row, s.mid, z), z, 0.065));
  }
  const arrow = (x, z) => {
    b.box(paint, 3, 0.01, 0.3, x, 0.04, z);
    b.box(paint, 1.4, 0.01, 0.3, x - 1.05, 0.04, z + 0.45, -Math.PI / 4).box(paint, 1.4, 0.01, 0.3, x - 1.05, 0.04, z - 0.45, Math.PI / 4);
  };
  arrow(4.5, (AZ0 + AZ1) / 2); arrow(61.25, 33.5);   // the drive arrow at 61.25, not the aerial's 63, so the baked paint keeps its size
  b.box(paint, XE - L0 - 0.5, 0.01, 0.45, (L0 + XE) / 2, 0.04, RZ0 - 1.4);

  // visitors' and staff cars: fuller nearer the entry; ADA stalls mostly free; the south row in front of the plaza empty (owner photos, Dec 2026)
  const bodies = [...Array(7).fill('rBlack'), ...Array(5).fill('rGrey'), ...Array(3).fill('rWhite'), ...Array(2).fill('rSilver'), ...Array(2).fill('rRed'), 'rSlate'];   // 35 / 25 / 15 / 10 / 10 / 5 %
  const KINDS = ['sedan3', 'sedan3b', 'suv', 'csuv', 'xsuv'];   // two notchback sedans and three crossover shapes (the retail kinds)
  const park = (x, z, ry, paintKey, kind) => b.car({ p, a: 'drop' }, x + (r() - 0.5) * 0.5, z + (r() - 0.5) * 0.5, ry + (r() - 0.5) * 0.087, paintKey, kind);   // yaw +-2.5 deg, offset +-0.25 m
  for (const s of slots) {
    if (s.taken || (s.row === rows[1] && Math.abs(s.x - 0.5) <= 12) || (ada.has(s) && r() < 0.7)) continue;
    if (r() > 0.78 - Math.abs(s.x - 2) / 120) continue;
    park(s.x, s.z, s.ry, bodies[Math.floor(r() * bodies.length)], KINDS[Math.floor(r() * KINDS.length)]);
    yield;   // a step per car
  }

  yield;
  // ===== work yard: chain-link fence line, the fleet nose-in along the north edge, storage on the west =====
  const post = { p, m: 'r_steel', e: false };
  const fence = (x0, z0, x1, z1) => {   // posts every 3 m, top and bottom rail, alpha-cut diamond mesh (not a solid wall)
    const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / 3));
    for (let i = 0; i <= n; i++) b.cyl(post, 0.05, 2.1, x0 + ((x1 - x0) * i) / n, 0, z0 + ((z1 - z0) * i) / n, 'y', 6);
    b.wall({ p, m: 'r_chain', e: false, s: false }, x0, z0, x1, z1, 1.95, 0.02, 0.1);
    b.wall({ p, m: 'r_steel', e: false, s: false }, x0, z0, x1, z1, 0.05, 0.05, 2.05);
  };
  const FZ = YZ0 - 0.4;
  fence(Y0 - 0.3, FZ, Y1 + 0.4, FZ); fence(Y1 + 0.4, FZ, Y1 + 0.4, -47); fence(Y1 + 0.4, -38, Y1 + 0.4, gz0);
  fence(Y0 - 0.3, FZ, Y0 - 0.3, -19); fence(Y0 - 0.3, -19, bx0, -19);
  const truck = (x, z, ry, box = 'r_white') => {   // box truck: cab, raised box, the wordmark on both sides
    const c = Math.cos(ry), s = Math.sin(ry);
    b.contact(p, x, z, 2.6, 7.6, ry, 0.8);
    const P = (lx, lz) => [x + c * lx + s * lz, z - s * lx + c * lz], at = (o, w, h, d, lz, y, lx = 0) => { const [px, pz] = P(lx, lz); b.box({ p, a: 'drop', ...o }, w, h, d, px, y, pz, ry); };
    at({ m: 'r_void', e: false, s: false, a: undefined }, 1.8, 0.6, 7, 0, 0.3);   // chassis (RE-M5: darker; in the existing r_void group)
    at({ m: box }, 2.4, 2.6, 5, 1, 0.9);
    at({ m: 'r_white' }, 2.2, 2.1, 1.9, -2.6, 0.5);
    at({ m: 'r_glass', e: false }, 2.1, 0.8, 0.9, -3.1, 1.6);
    const AL = { m: 'r_duct', e: false };   // RE-M5: aluminium bottom rail and two panel posts on the box, roll-up door seams, a cab door seam
    at(AL, 2.46, 0.12, 5.04, 1, 0.9);
    for (const lz of [-1, 3]) at(AL, 2.44, 2.5, 0.05, lz, 0.95);
    for (const y of [1.75, 2.6]) at(AL, 2.2, 0.05, 0.03, 3.51, y);
    at({ m: 'r_trim', e: false, s: false }, 2.24, 1.3, 0.05, -2.15, 0.75);
    for (const sd of [-1, 1]) decal(3.6 * 864 / 1024, 1.8, x + s * 1 + c * sd * 1.22, 2.3, z + c * 1 - s * sd * 1.22, ry + sd * Math.PI / 2, 1, MID);
  };
  const van = (x, z, ry) => {
    const c = Math.cos(ry), s = Math.sin(ry);
    b.contact(p, x, z, 2.3, 6, ry, 0.7);
    b.box({ p, m: 'r_white', a: 'drop' }, 2.05, 2.2, 4.3, x + s * 0.6, 0.35, z + c * 0.6, ry);
    b.box({ p, m: 'r_white', a: 'drop' }, 2.05, 1.1, 1.2, x - s * 2.1, 0.35, z - c * 2.1, ry);
    b.box({ p, m: 'r_glass', e: false, a: 'drop' }, 1.9, 0.75, 0.5, x - s * 1.55, 1.5, z - c * 1.55, ry);
  };
  const pickup = (x, z, ry) => {   // white pickup, as plain as the vans: chassis, body, cab with a glass band, the open bed's dark floor
    const c = Math.cos(ry), s = Math.sin(ry), at = (m, w, h, d, lz, y, o = {}) => b.box({ p, m, a: 'drop', ...o }, w, h, d, x + s * lz, y, z + c * lz, ry);
    b.contact(p, x, z, 2.3, 5.8, ry, 0.7);
    at('r_dark', 1.7, 0.4, 4.8, 0, 0.05, { e: false });
    at('r_white', 2.0, 0.75, 5.5, 0, 0.45);
    at('r_white', 1.9, 0.72, 1.8, 0.35, 1.2);
    at('r_glass', 1.94, 0.48, 1.6, 0.35, 1.32, { e: false });
    at('r_dark', 1.8, 0.04, 2.3, -1.5, 1.2, { e: false });
  };
  // nose north (ry = 0: the cab end points to -z)
  const FR = YZ0 + 3.9;
  truck(-21.5, FR, 0); truck(-18, FR, 0); truck(-14.5, FR, 0, 'r_bluepaint');
  for (const x of [-11, -8, -5, -2, 1, 4.5, 7.5]) van(x, FR + 0.6, 0);
  yield;
  for (const x of [15, 18, 23, 26, 29, 35, 38, 44, 47.5, 51, 54.5]) { park(x, FR + 1, Math.PI, bodies[Math.floor(r() * bodies.length)], KINDS[Math.floor(r() * KINDS.length)]); yield; }
  // more of the fleet backed up to the building
  truck(-18, bz0 - 6, 0); truck(-14.8, bz0 - 6, 0); pickup(-11.8, bz0 - 4.1, Math.PI);   // C19: two box trucks at the wall, a pickup backed in
  // storage on the yard's west edge: containers and material stacks; sheds outside the fence's north-west corner
  const store = (m, w, h, d, x, z) => { b.box({ p, m, a: 'drop' }, w, h, d, x, 0, z); b.contact(p, x, z, w + 0.4, d + 0.4, 0, 0.6); };
  store('r_wood', 2.4, 2.6, 6.1, -44.5, -42); store('r_cont', 2.4, 2.6, 6.1, -44.5, -34.5); store('r_contR', 2.4, 2.6, 6.1, -44.5, -27);
  store('r_wood', 2.4, 2.6, 3.6, -44.5, -21.7);
  for (const [x, z, h] of [[-40, -46, 1.2], [-40, -40, 0.8], [-40.5, -31, 1.4], [-40, -24, 0.9]]) store('r_duct', 2.6, h, 4, x, z);
  store('r_wood', 3, 3, 9, -34, -61); store('r_wood', 3, 3, 9, -26, -61); store('r_conc', 4, 1.2, 6, -30, -61);

  yield;
  // light poles along the yard fence (C17: none on the visitor lot, as in the owner photos)
  for (const x of [-10, 30]) lightPole(b, p, x, FZ - 1, 8);
  // a hydrant on the east lawn (the utility poles are in the context block at the end)
  const HX = 65.5, HZ = -24;   // C22: the north end of the east lawn, by the yard fence
  b.cyl({ p, m: 'r_red', e: false }, 0.14, 0.62, HX, 0, HZ, 'y', 10);   // fire hydrant: body, cap, two nozzles
  b.cyl({ p, m: 'r_white', e: false }, 0.16, 0.08, HX, 0.62, HZ, 'y', 10);
  b.cyl({ p, m: 'r_red', e: false }, 0.06, 0.4, HX, 0.4, HZ, 'x', 8);

  yield;
  // trees (photos 100711 / 100736, Earth 9/2025): 15 to 17 m shade trees with a low fork and a tapered branching skeleton (6 levels, each
  // limb two bent sub-segments narrowing to 0.7 of its base). r9 M6: in leaf, the crown is a mass of smooth lumps set on the ends of the
  // third and fourth order limbs, so it follows the skeleton, is full from every side and has no alpha cards (those were pale, see-through
  // and shimmered). In the snow seasons the leaves go, and the two finest limb orders and a haze of twig cards show instead.
  const SNOWY = ['snow', 'christmas'], LEAFY = ['normal'];
  const vn = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const cross = (a, c) => [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]];
  const _tq = new THREE.Quaternion(), _tm = new THREE.Matrix4(), _tu = new THREE.Vector3(0, 1, 0), _td = new THREE.Vector3(), _tp = new THREE.Vector3(), _ts = new THREE.Vector3(1, 1, 1);
  const seg = (a, e, r0, r1, m, season) => {   // tapered limb a -> e (radius r0 at a, r1 at e)
    _td.set(e[0] - a[0], e[1] - a[1], e[2] - a[2]);
    const len = _td.length(), g = new THREE.CylinderGeometry(r1, r0, len, 5, 1, true).deleteAttribute('uv');
    _tq.setFromUnitVectors(_tu, _td.normalize());
    g.applyMatrix4(_tm.compose(_tp.set((a[0] + e[0]) / 2, (a[1] + e[1]) / 2, (a[2] + e[2]) / 2), _tq, _ts));
    b.push({ p, m, e: false, s: false, a: 'drop', season }, g);
  };
  // one foliage lump: a 42-vertex ball with every vertex pushed in or out a little (so no two silhouettes match), smooth normals
  const lumpProto = [0, 1].map((detail) => {   // [small (12 vertices, 20 faces), full (42, 80)]
    const g = new THREE.IcosahedronGeometry(1, detail); g.deleteAttribute('uv'); g.deleteAttribute('normal');
    const m = mergeVertices(g), pos = m.attributes.position, lr = rng(303 + detail);
    for (let i = 0; i < pos.count; i++) { const k = 0.84 + lr() * 0.32; pos.setXYZ(i, pos.getX(i) * k, pos.getY(i) * k, pos.getZ(i) * k); }
    return m;
  });
  const _lc = new THREE.Color(), _lb = new THREE.Color();
  // a lump of radius rh (rv up) at (x, y, z). cen / R: the centre and radius of the whole mass it belongs to: vertices low in it or facing
  // into it are shaded (down to 0.5), the top and the outside are lit (to 1.1). o: push options (material r_crown, vcol).
  const lump = (o, x, y, z, rh, rv, cen, R, hex, small = false) => {
    const g = lumpProto[small ? 0 : 1].clone().rotateX(tr() * 6.2832).rotateY(tr() * 6.2832).scale(rh, rv, rh).translate(x, y, z);
    g.computeVertexNormals();
    const pos = g.attributes.position, nor = g.attributes.normal, col = new Float32Array(pos.count * 3);
    _lb.set(hex).offsetHSL((tr() - 0.5) * 0.035, 0, (tr() - 0.5) * 0.03);
    for (let i = 0; i < pos.count; i++) {
      const dx = pos.getX(i) - cen[0], dy = pos.getY(i) - cen[1], dz = pos.getZ(i) - cen[2], l = Math.hypot(dx, dy, dz) || 1;
      const out = Math.max(0, (dx * nor.getX(i) + dy * nor.getY(i) + dz * nor.getZ(i)) / l), t = Math.min(1, Math.max(0, dy / R * 0.5 + 0.5));
      _lc.copy(_lb).multiplyScalar(0.46 + 0.36 * t + 0.28 * out * Math.min(1, l / R));
      col[i * 3] = _lc.r; col[i * 3 + 1] = _lc.g; col[i * 3 + 2] = _lc.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    b.push(o, g);
  };
  const LEAF = { p, m: 'r_crown', e: false, a: 'drop', vcol: true, season: LEAFY }, SHRUB = { p, m: 'r_crown', e: false, a: 'drop', vcol: true };
  const twigCards = (cx, cy, cz, Rh, Rv, n, size) => {   // winter only: n alpha cards of fine twigs inside the ellipsoid, each sprouting outward
    for (let i = 0; i < n; i++) {
      const th = tr() * 6.2832, ph = Math.acos(2 * tr() - 1), k = 0.2 + 0.8 * Math.cbrt(tr());   // fills the whole dome, a little thicker toward the shell
      const d = [Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)], sz = (1.9 + tr() * 1.2) * size;
      const pt = [cx + d[0] * Rh * k, cy + d[1] * Rv * k, cz + d[2] * Rh * k];
      const up = vn([d[0], d[1] * 0.8 + 0.35, d[2]]);   // grows outward, a little upward
      _tq.setFromUnitVectors(_tu, _td.set(...up));
      const g = new THREE.PlaneGeometry(sz, sz).rotateY(tr() * 6.2832).rotateX((tr() - 0.5) * 1.2).rotateZ((tr() - 0.5) * 1.2);
      g.applyMatrix4(_tm.compose(_tp.set(pt[0], pt[1], pt[2]), _tq, _ts));
      b.push({ p, m: 'r_twig', e: false, s: false, a: 'drop', season: SNOWY }, g);
    }
  };
  const bigTree = (x, z, H, hex = '#4d6534', cards = 90) => {
    const k = H / 16, lens = [0.17 * H, 0.37 * H, 0.26 * H, 0.18 * H, 0.127 * H, 0.09 * H], r0 = 0.28 * k, tips = [];
    const grow = (p0, d0, level, r) => {
      const len = lens[level], m = level < 2 ? 'r_birch' : 'r_bark';
      let q = p0, d = d0, rr = r;
      const pts = [p0], rads = [r];
      for (let i = 0; i < 2; i++) {   // two sub-segments, a +-8 deg bend each, narrowing to 0.7 r
        d = vn([d[0] + (tr() - 0.5) * 0.28, d[1] + (tr() - 0.5) * 0.28, d[2] + (tr() - 0.5) * 0.28]);
        const e = [q[0] + d[0] * len / 2, q[1] + d[1] * len / 2, q[2] + d[2] * len / 2], r1 = r * (i ? 0.7 : 0.85);
        seg(q, e, rr, r1, m, level >= 4 ? SNOWY : undefined);   // the two finest orders only show bare (in leaf they are inside the crown)
        q = e; rr = r1; pts.push(q); rads.push(r1);
      }
      if (level >= 2 && level <= 4) tips.push([q, level]);
      if (level >= 5) return;
      const n = level === 0 ? 2 + (tr() < 0.5 ? 1 : 0) : 3, az0 = tr() * 6.2832, [u, v] = (() => { const a = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], uu = vn(cross(d, a)); return [uu, cross(d, uu)]; })();
      for (let c = 0; c < n; c++) {
        const t = level === 0 ? 2 : [2, 1.45, 0.9][c % 3], i0 = Math.min(1, Math.floor(t)), f = t - i0;   // where on the limb the child leaves (the end, 3/4, 1/2)
        const o = pts[i0].map((w, j) => w + (pts[i0 + 1][j] - w) * f);
        const th = ((25 + tr() * 15) * Math.PI) / 180, az = az0 + (c * 6.2832) / n + (tr() - 0.5) * 0.7;
        const cd = vn([0, 0, 0].map((_, j) => d[j] * Math.cos(th) + (u[j] * Math.cos(az) + v[j] * Math.sin(az)) * Math.sin(th) + (j === 1 ? 0.14 : 0)));
        grow(o, cd, level + 1, 0.6 * r);
      }
    };
    grow([x, 0, z], vn([(tr() - 0.5) * 0.12, 1, (tr() - 0.5) * 0.12]), 0, r0);
    // the crown: its centre and reach from the limb ends, then a lump on every third-order end and on two in three fourth-order ends
    const cen = [0, 1, 2].map((j) => tips.reduce((s, [q]) => s + q[j], 0) / tips.length), R = Math.max(...tips.map(([q]) => Math.hypot(q[0] - cen[0], q[1] - cen[1], q[2] - cen[2]))) + 0.08 * H;
    tips.forEach(([q, level], i) => {   // second-order ends: the inner mass; third: the main clumps; fourth: small sprays on the outside
      if (level === 4 && i % 3 === 0) return;
      const rh = (level === 2 ? 0.17 + tr() * 0.03 : level === 3 ? 0.1 + tr() * 0.03 : 0.076 + tr() * 0.036) * H, out = level === 4 ? 0.03 : 0;
      lump(LEAF, q[0] + (q[0] - cen[0]) * out, q[1] + (q[1] - cen[1]) * out, q[2] + (q[2] - cen[2]) * out, rh, rh * (0.62 + tr() * 0.2), cen, R, hex);
    });
    lump(LEAF, cen[0], cen[1] - 0.02 * H, cen[2], 0.21 * H, 0.16 * H, cen, R, hex);   // a core mass: no daylight straight through the middle
    twigCards(x, 0.62 * H, z, 0.4 * H, 0.33 * H, cards, k * 1.0);
  };
  yield; bigTree(-43, 14, 6.5); yield; bigTree(-20.7, 20.5, 6, '#465f31'); yield; bigTree(22, 20.5, 6, '#536a35'); yield;   // r10 owner: smaller trees, at the roof line (were 15 to 17 m), each on its own lawn: one stood in the lot's stalls, one on its kerb, one over the west walk
  trSrc = rng(78);   // saplings on their own stream: the list can change without moving any later tree, figure or car
  const young = (x, z) => {
    // staked sapling: a thin grey-brown trunk, a central leader and 3-4 side whips (all seasons), a second-order whip on each side whip
    // (bare seasons only: 7-9 whips in two orders), and in leaf a small open crown of 8-10 lumps along them, clear trunk below it
    seg([x, 0, z], [x, 2.3, z], 0.05, 0.04, 'r_bark');
    const n = 3 + (tr() < 0.5 ? 1 : 0), a0 = tr() * 6.2832, cen = [x, 2.8, z];
    const at = (P, f) => { const s = f < 0.5 ? 0 : 1, u = f * 2 - s; return P[s].map((w, k) => w + (P[s + 1][k] - w) * u); };
    const whip = (o, d, len, r, season) => {   // two bent sub-segments narrowing to r 0.025 (nothing at orbit under 5 cm across); its 3 points
      const P = [o];
      for (let j = 0; j < 2; j++) {
        d = vn([d[0] + (tr() - 0.5) * 0.3, d[1] + 0.1 + (tr() - 0.5) * 0.15, d[2] + (tr() - 0.5) * 0.3]);   // bends a little, and up
        P.push(P[j].map((w, k) => w + d[k] * len / 2)); seg(P[j], P[j + 1], r - (r - 0.025) * j / 2, r - (r - 0.025) * (j + 1) / 2, 'r_bark', season);
      }
      return P;
    };
    const bud = (q) => { const rh = 0.3 + tr() * 0.05; lump(LEAF, x + (q[0] - x) * 0.75, q[1], z + (q[2] - z) * 0.75, rh, rh * 1.15, cen, 1.3, '#5b7438', true); };
    const L = whip([x, 2.3, z], [0, 1, 0], 1.8, 0.04); bud(L[1]); bud(L[2]);
    for (let i = 0; i < n; i++) {
      const th = 0.45 + tr() * 0.2, az = a0 + i * 2.4 + (tr() - 0.5) * 0.4, len = 1.2 - 0.2 * i / (n - 1);
      const P = whip(at(L, 0.08 + 0.5 * i / (n - 1)), [Math.sin(th) * Math.cos(az), Math.cos(th), Math.sin(th) * Math.sin(az)], len, 0.032); bud(P[1]); bud(P[2]);
      const az2 = az + (tr() < 0.5 ? -1 : 1) * (0.6 + tr() * 0.4), th2 = th + 0.25;
      whip(at(P, 0.5), [Math.sin(th2) * Math.cos(az2), Math.cos(th2), Math.sin(th2) * Math.sin(az2)], 0.7 + tr() * 0.2, 0.027, SNOWY);
    }
    b.cyl({ p, m: 'r_mulchL', e: false, s: false, a: 'fade' }, 0.6, 0.04, x, 0, z, 'y', 8);   // a ring of brown mulch (was near-black and read as a dot from above)
    for (const d of [-0.5, 0.5]) b.cyl({ p, m: 'r_wood', e: false, s: false, fine: true }, 0.03, 1.6, x + d, 0, z, 'y', 4);
  };
  for (const [x, z] of [[4.2, 45.5], [8, 52.8], [15.1, 48.1], [17.6, 53.1], [20.9, 52.8], [24.6, 45.3], [28.1, 50.9], [34.1, 52.9], [36.5, 47.1], [43.3, 45.8], [46.6, 52.9]]) young(x, z);   // the aerial's staked saplings (none west of the walk)
  for (const z of [19.8, 8.4, 0.7, -7.5, -23.4]) young(65, z);
  young(56.5, 41); young(61, 47.5);
  trSrc = tr0; for (let i = 0; i < 1102; i++) tr0();   // skip the 1102 draws the earlier sapling list took, so later pieces stay as tuned
  yield;
  // r9 M26: a spruce is a stack of drooping bough skirts, not three cones: each tier a fan from the stem out to a jagged rim (long boughs
  // and short ones in turn, the long ones hanging lower), smooth-shaded, dark at the stem and under the tier above, lighter at the tips,
  // closed underneath by a dark cap. tiers x 4 x segs triangles.
  const spruce = (o, x, z, h, tiers = 10, segs = 9, shade = 1, wide = 1, tint = [1, 1, 1]) => {   // tint: a per-channel factor (far haze)
    const y0 = h * 0.09, R0 = h * (0.19 + tr() * 0.035) * wide, step = (h - y0) / tiers, n = segs * 2;
    for (let i = 0; i < tiers; i++) {
      const f = i / tiers, r = R0 * Math.pow(1 - f, 0.9) + h * 0.012, yr = y0 + step * i, ya = Math.min(h, yr + step * (i === tiers - 1 ? 1 : 2.15)), a0 = tr() * 6.2832;
      const P = [0, ya, 0], C = [0.62, 0.62, 0.62], I = [];
      for (let k = 0; k < n; k++) {   // rim: long boughs (even k) and short ones between them
        const a = a0 + (k / n) * 6.2832, long = k % 2 === 0, rr = r * (long ? 0.92 + tr() * 0.2 : 0.6 + tr() * 0.14), yy = yr - (long ? r * (0.2 + tr() * 0.12) : -r * 0.08);
        P.push(Math.cos(a) * rr, yy, Math.sin(a) * rr); const c = long ? 1.22 + tr() * 0.14 : 0.86; C.push(c, c, c);
      }
      for (let k = 0; k < n; k++) I.push(0, 1 + ((k + 1) % n), 1 + k);
      const c0 = n + 1;   // underside cap: its own rim vertices (a crisp edge), dark toward the stem
      for (let k = 0; k < n; k++) { P.push(P[(1 + k) * 3], P[(1 + k) * 3 + 1], P[(1 + k) * 3 + 2]); C.push(0.5, 0.5, 0.5); }
      P.push(0, yr + r * 0.25, 0); C.push(0.3, 0.3, 0.3);
      for (let k = 0; k < n; k++) I.push(c0 + n, c0 + k, c0 + ((k + 1) % n));
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
      g.setAttribute('color', new THREE.Float32BufferAttribute(C.map((c, j) => c * shade * (0.9 + 0.2 * f) * tint[j % 3]), 3));
      b.push({ ...o, vcol: true }, g.translate(x, 0, z));
    }
  };
  const pine = (x, z, h) => {
    const k = h * (0.85 + tr() * 0.3);
    b.cyl({ p, m: 'r_bark', e: false, a: 'drop' }, 0.03 * k, k * 0.22, x, 0, z, 'y', 6, 0.02 * k);
    spruce({ p, m: 'r_pine', e: false, a: 'drop' }, x, z, k);
  };
  // C24: the evergreens stand in a cluster north-west of the yard's corner (aerial); west of the building is open mown lawn
  for (const [x, z, h] of [[-58, -52, 9], [-53, -58, 11], [-60, -62, 8], [-55, -66, 10], [-49, -62, 9], [-45, -69, 11], [-58, -72, 8], [-51, -74, 10], [-44, -76, 9]]) pine(x, z, h * 0.7);   // r10 owner: smaller


  yield;
  // ===== context beyond the lot: farmland, a dark tree line, neighbouring warehouses (the model is not on an endless carpet) =====
  const cx0 = 10, cz0 = 0;
  // r10: no farmland ring any more (a round change of ground 100 m out): the lawn is one piece of land to the horizon (stage ground plane)
  const ts = rng(5);
  const FAR = { p, m: 'r_crown', e: false, s: false, a: 'fade', vcol: true };
  // a broadleaf tree as four lumps (r9: was three or four flat discs over a dark one): two for the crown, a small one on its shoulder, a
  // shaded one to the ground (left out on a trunk); a2 turns the shoulder
  const farTree = (tx, tz, th, a2, hex, trunk = false) => {
    const cen = [tx, th * 0.55, tz];
    lump(FAR, tx, th * 0.6, tz, th * 0.36, th * 0.34, cen, th * 0.5, hex);
    lump(FAR, tx + Math.cos(a2) * th * 0.27, th * 0.5, tz + Math.sin(a2) * th * 0.27, th * 0.29, th * 0.27, cen, th * 0.5, hex);
    lump(FAR, tx - Math.cos(a2) * th * 0.2, th * 0.8, tz - Math.sin(a2) * th * 0.2, th * 0.2, th * 0.18, cen, th * 0.5, hex, !trunk);   // full detail when seen near
    if (!trunk) lump(FAR, tx, th * 0.2, tz, th * 0.24, th * 0.22, cen, th * 0.5, hex, true);
  };
  // C53: aerial perspective on the ring (colour only): each tree is mixed toward a pale grey-green haze, more the farther out, so the
  // horizon reads as distance and meets the fog instead of standing as one dark wall
  const HAZE = new THREE.Color('#9faea3'), TL = new THREE.Color('#3a4632');
  for (let i = 0; i < 230; i++) {   // tree line 250 to 400 m out, in clumps with gaps
    if (i % 23 === 0) yield;
    const a = ts() * Math.PI * 2, d = 250 + ts() * 150;
    if (Math.sin(a * 5 + 1) + Math.sin(a * 11) * 0.5 < -0.6) continue;   // gaps
    let tx = cx0 + Math.cos(a) * d, tz = cz0 + Math.sin(a) * d;
    const th = 5 + ts() * 3.5, conifer = ts() < 0.34, k = 0.12 + 0.28 * (d - 250) / 150;
    if (Math.abs(tz - 61.5) < 30 || Math.abs(tx - 75.35) < 30) continue;   // r10: not on the two streets
    const off = -(tx - RX0) * NS + (tz + 75) * NC;   // C26: off the north road (stepped aside, so the tree count and its random draws stay)
    if (tx < RX0 && Math.abs(off) < 14) { const sg = off < 0 ? -1 : 1; tx -= NS * sg * 16; tz += NC * sg * 16; }
    if (conifer) spruce({ p, m: 'r_tline', e: false, s: false, a: 'fade' }, tx, tz, th * 1.25, 3, 5, 1.1, 1.45, ['r', 'g', 'b'].map((c) => 1 - k + k * HAZE[c] / TL[c]));   // r9 M26: the near spruces' bough tiers, three of them and fuller (was a cone on a darker ring)
    else { const a2 = ts() * 6.2832, hex = ts() < 0.5 ? '#44592f' : '#4c6133'; farTree(tx, tz, th, a2, new THREE.Color(hex).lerp(HAZE, k)); }
  }
  for (const [x, z, w, d] of [[225, -5, 40, 60], [235, 112, 36, 50], [30, -175, 60, 40], [-75, -190, 60, 40]]) {   // light-grey warehouses, 6 m tall
    b.box({ p, m: 'r_neigh', e: false, s: false, a: 'fade' }, w, 6, d, x, 0, z);
    b.box({ p, m: 'r_neighR', e: false, s: false, a: 'fade' }, w - 1, 0.3, d - 1, x, 6, z);
    for (let k = 0; k < 3; k++) b.box({ p, m: 'r_neighR', e: false, s: false, a: 'fade' }, 3, 1.2, 2, x - w / 3 + k * (w / 3), 6.3, z + d / 5);
    b.box({ p, m: 'r_neighR', e: false, s: false, a: 'fade' }, w + 0.1, 0.7, d + 0.1, x, 5.5, z);   // darker parapet line
    const ax = Math.abs(x - cx0) > Math.abs(z - cz0), sg = ax ? Math.sign(cx0 - x) : Math.sign(cz0 - z);   // dock doors on the wall facing the site
    for (let k = 0; k < 3; k++) { const u = (k - 1) * 9; ax ? b.box({ p, m: 'r_dark', e: false, s: false, a: 'fade' }, 0.3, 3.2, 3, x + sg * (w / 2), 0, z + u) : b.box({ p, m: 'r_dark', e: false, s: false, a: 'fade' }, 3, 3.2, 0.3, x + u, 0, z + sg * (d / 2)); }
  }

  yield;
  // people for scale: a few standing figures (1.75 m, dark clothes) near the entries
  const person = (x, z, ry, tall = 1) => {
    const f = (m, e) => ({ p, m, e: false, s: false, a: 'drop', ...e });
    const shirt = 'r_sh' + (1 + Math.floor(tr() * 4)), legs = tr() < 0.5 ? 'r_jeans' : 'r_ppant';
    for (const sd of [-1, 1]) b.cyl(f(legs), 0.085, 0.82 * tall, x + Math.cos(ry) * sd * 0.1, 0, z - Math.sin(ry) * sd * 0.1, 'y', 6);   // legs
    b.cyl(f(shirt), 0.2, 0.68 * tall, x, 0.8 * tall, z, 'y', 8, 0.17);   // torso
    for (const sd of [-1, 1]) b.cyl(f(shirt), 0.055, 0.62 * tall, x + Math.cos(ry) * sd * 0.26, 0.82 * tall, z - Math.sin(ry) * sd * 0.26, 'y', 5);   // arms
    b.ico(f('r_skin'), 0.115 * tall, x, 1.63 * tall, z, 1);   // head
    b.contact(p, x, z, 0.6, 0.45, ry, 0.25);
  };
  person(-1.4, 26.4, 0.2); person(1.1, 25.9, -0.4, 0.97); person(-26.6, 10.1, 0.3);

  // r9 M33 (Street View 13): clipped shrubs in a mulch bed each side of the three front arches, and a galvanised sign post at the head
  // of each accessible stall (access symbol, RESERVED and fine plates as text mass)
  const planting = (ax, wz, half) => {   // ax: the arch centre, wz: the wall face, half: how far the bed runs each side
    for (const sd of [-1, 1]) {
      const x0 = ax + sd * (AW / 2 + 0.2), x1 = ax + sd * half;
      b.box({ p, m: 'r_mulchL', e: false, s: false, a: 'fade' }, Math.abs(x1 - x0), 0.09, 0.95, (x0 + x1) / 2, 0, wz + 0.5);
      for (let u = 0.75, i = 0; u < half - 2.75; u += 1.45 + tr() * 0.25, i++) {
        const sx = x0 + sd * u, big = i < 2, rh = big ? 0.72 + tr() * 0.1 : 0.45 + tr() * 0.1, hh = big ? 1.45 + tr() * 0.25 : 0.8 + tr() * 0.15;
        lump(SHRUB, sx, hh * 0.52, wz + 0.52, rh, hh * 0.56, [sx, hh * 0.45, wz + 0.5], hh * 0.7, big ? '#3f6630' : '#6f8a64');
      }
    }
  };
  // the block-front bed (C14): grey river rock against the wall from BX0 to BX1 (the walk at the arch apart), the lot flush with it; rounded
  // broadleaf evergreens 1.35-1.65 m under the windows (the upper half of the glass stays clear), grey-green dwarf conifers in front, a bare
  // red-stem shrub at each end
  const W0 = ARCH[2][2] - AW / 2, W1 = ARCH[2][2] + AW / 2, RK = { p, m: 'r_stone' };
  b.box(RK, W0 - BX0, 0.03, NZ - pz1, (BX0 + W0) / 2, 0, (pz1 + NZ) / 2); b.box(RK, BX1 - W1, 0.03, NZ - pz1, (W1 + BX1) / 2, 0, (pz1 + NZ) / 2);
  const rock = [{ p, m: 'r_conc', e: false, s: false }, { p, m: 'r_copW', e: false, s: false }];
  for (let i = 0; i < 48; i++) {   // loose rocks, most along the lot edge: 20 faces each, two tones on two existing keys
    let x = BX0 + 0.2 + tr() * (BX1 - BX0 - 0.4); if (x > W0 - 0.15 && x < W1 + 0.15) x += x < ARCH[2][2] ? -AW / 2 - 0.2 : AW / 2 + 0.2;
    const z = i < 32 ? NZ - 0.12 - tr() * 0.35 : pz1 + 0.3 + tr() * (NZ - pz1 - 0.6), r = 0.09 + tr() * 0.08;
    const g = lumpProto[0].clone().scale(r, r * 0.55, r * (0.8 + tr() * 0.4)).rotateY(tr() * 6.2832).translate(x, 0.03, z); g.computeVertexNormals();
    b.push(rock[i % 3 ? 0 : 1], g);
  }
  const shrub = (x, h, w, hex, z = pz1 + 0.75) => lump(SHRUB, x, h * 0.48, z, w / 2, h * 0.5, [x, h * 0.4, z], h * 0.65, hex);
  for (const [x, h, w] of [[-8.3, 1.35, 1.3], [-6.4, 1.45, 1.35], [-4.3, 1.5, 1.3], [-2.3, 1.65, 1.4], [3.3, 1.65, 1.4], [5.1, 1.5, 1.35], [7.3, 1.4, 1.3]]) {
    shrub(x, h, w, h > 1.45 ? '#3d5f2f' : '#46683a');
    lump(SHRUB, x + (tr() - 0.5) * 0.5, h * 0.8, pz1 + 0.85, w * 0.28, h * 0.22, [x, h * 0.4, pz1 + 0.75], h * 0.65, '#46683a', true);   // a shoulder: no two alike
  }
  for (const x of [-7.4, -3.3, 4.2, 6.3]) shrub(x, 0.62, 0.8, '#67796b', pz1 + 1.45);
  const stems = (x) => {   // red twigs fanning up from the base, coloured on the shrub key (no new key); 5 cm at the base, 4 cm at the tip
    const red = new THREE.Color('#8c3528');
    for (let i = 0; i < 9; i++) {
      const a = tr() * 6.2832, l = 1.1 + tr() * 0.45, lean = 0.12 + tr() * 0.28, z = pz1 + 0.7;
      _td.set(Math.cos(a) * lean, 1, Math.sin(a) * lean * 0.7).normalize();
      const g = new THREE.CylinderGeometry(0.02, 0.025, l, 5, 1, true).deleteAttribute('uv');
      g.applyMatrix4(_tm.compose(_tp.set(x + _td.x * l / 2, _td.y * l / 2, z + _td.z * l / 2), _tq.setFromUnitVectors(_tu, _td), _ts));
      const n = g.attributes.position.count, col = new Float32Array(n * 3);
      for (let k = 0; k < n; k++) { const t = 0.55 + 0.45 * (g.attributes.position.getY(k) / (l * 0.95)); col.set([red.r * t, red.g * t, red.b * t], k * 3); }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      b.push(SHRUB, g);
    }
  };
  stems(BX0 + 0.5); stems(BX1 - 0.45);
  planting(ARCH[0][2], bz1 + 0.2, 5.0); planting(ARCH[1][2], bz1 + 0.2, 5.0);
  for (const s of slots) if (s.row === rows[0] && ada.has(s) && !s.taken) decals.push(signPost(b, p, xAt(s.row, s.mid, NZ), NZ - 0.45, 0, [4, 240, 72, 108]));

  // corner monument sign on the lawn by the entry drive (owner photo 112834): cream face, dark blue frame and posts
  const navy = { p, m: 'r_navy' };
  const MX = 58.9, MZ = 44.1;   // C22: panel on two posts facing the south street
  for (const dx of [-1.35, 1.35]) b.box(navy, 0.16, 1.9, 0.16, MX + dx, 0, MZ);
  b.box(navy, 2.7, 1.38, 0.12, MX, 0.46, MZ);
  for (const sd of [1, -1]) decal(2.5, 1.25, MX, 1.15, MZ + sd * 0.065, sd > 0 ? 0 : Math.PI, 2);
  for (let i = 1; i <= 4; i++) b.cyl({ p, m: 'r_pine', e: false }, 0.06, 1.1, MX + 2.4 + i * 0.8, 0, MZ - 0.5 - i * 0.25, 'y', 6);   // green posts running east from the sign, in front of the pad
  b.box({ p, m: 'r_conc', e: false, s: false, a: 'fade' }, 5, 0.06, 3.8, 62.2, 0, 39.9);   // flat concrete pad beside the entry drive

  yield;
  // front-lawn plaza on the walk axis (owner photos 1615-1619): a round block planter with the flagpole, a paver ring widened east and west
  // into bench pads, a paver walk from the lot with a small flare, two-course charcoal borders; no walk south of the ring (lawn to the street)
  const FX = 0.5, FZ2 = 52.4, PT = 0.66, FH = PT + 10.2;   // pole 4.05 x the planter's 2.52 m width over its top (both 1619 and 1615 read 4.05)
  const pav = { p, m: 'r_conc', s: false, e: false, a: 'fade' }, bord = { p, m: 'r_mhR', s: false, e: false, a: 'fade' };
  const flat = (o, geo, y) => b.push(o, geo.deleteAttribute('uv').translate(FX, y, FZ2));
  flat(pav, new THREE.CylinderGeometry(2.35, 2.35, 0.08, 16), 0.04);   // ring (tops at 0.08: 2 cm over the walk and pads it laps)
  flat(bord, new THREE.LatheGeometry([new THREE.Vector2(2.35, 0), new THREE.Vector2(2.65, 0), new THREE.Vector2(2.65, 0.08), new THREE.Vector2(2.35, 0.08), new THREE.Vector2(2.35, 0)], 16), 0);
  const strip = (o, x0, z0, x1, z1) => b.box(o, x1 - x0, 0.06, z1 - z0, (x0 + x1) / 2, 0, (z0 + z1) / 2);   // butt-joined paving boxes, tops 0.06
  strip(pav, FX - 0.65, SZ + 0.9, FX + 0.65, 50.6); strip(bord, FX - 0.95, SZ + 0.9, FX - 0.65, 50.3); strip(bord, FX + 0.65, SZ + 0.9, FX + 0.95, 50.3);   // 1.9 m walk
  const fl = new THREE.BoxGeometry(1, 0.06, 0.9).deleteAttribute('uv'), fp = fl.attributes.position;   // the flare: 3.1 m at the lot, 1.9 m at the walk
  for (let i = 0; i < fp.count; i++) fp.setX(i, fp.getX(i) * (fp.getZ(i) < 0 ? 3.1 : 1.9));
  b.push(pav, fl.translate(FX, 0.03, SZ + 0.45));
  for (const sd of [-1, 1]) {   // bench pads east and west, bordered on their outer sides
    const xi = FX + sd * 1.6, xo = FX + sd * 4.1, xb = xo + sd * 0.3, [a0, a1] = [Math.min(xi, xo), Math.max(xi, xo)];
    strip(pav, a0, FZ2 - 1.7, a1, FZ2 + 1.7);
    strip(bord, Math.min(xo, xb), FZ2 - 2, Math.max(xo, xb), FZ2 + 2);
    strip(bord, a0, FZ2 - 2, a1, FZ2 - 1.7); strip(bord, a0, FZ2 + 1.7, a1, FZ2 + 2);
  }
  // plaza furniture: a generic black receptacle west of the walk head, two visitor plates facing the lot, three plaza benches
  const blk = { p, m: 'r_dark', e: false, a: 'drop' }, cap = { p, m: 'r_trim', e: false, s: false, a: 'drop' };   // cap: the planter cap's charcoal group, for the bench seats and backs
  b.cyl(blk, 0.225, 0.2, FX - 2.1, 0, SZ + 0.35, 'y', 8, 0.12).cyl(blk, 0.05, 0.62, FX - 2.1, 0.2, SZ + 0.35, 'y', 4).cyl(blk, 0.085, 0.23, FX - 2.1, 0.82, SZ + 0.35, 'y', 6, 0.07);   // receptacle at the walk head, 1.05 m
  // plaza benches, built for depth safety: solid seat and back (no slats, no arms), two end frames; every face 3 cm or more from any other,
  // feet sunk 3 cm into the pad (nothing coplanar with it). Profile u across the bench (front +u), v up; length along z
  const rr = (u0, u1, v0, v1, r) => [[u1 - r, v0 + r], [u1 - r, v1 - r], [u0 + r, v1 - r], [u0 + r, v0 + r]].flatMap(([u, v], k) =>   // rounded rectangle, 4 points a corner
    [0, 1, 2, 3].map((j) => { const a = ((k - 1 + j / 3) * Math.PI) / 2; return [u + r * Math.cos(a), v + r * Math.sin(a)]; }));
  const bench = (x, z, ry) => {
    prism(b, cap, rr(-0.21, 0.21, 0.4, 0.47, 0.025), 1.5, x, 0, z, ry);              // seat slab, 45-47 cm, rounded edges
    prism(b, cap, rr(-0.26, -0.18, 0.43, 0.86, 0.025), 1.44, x, 0, z, ry);           // back panel rising out of the seat's rear (no see-through slot to shimmer at orbit)
    for (const s of [-0.63, 0.63]) prism(b, blk, [[0.1, 0.03], [0.16, 0.03], [0.16, 0.44], [-0.15, 0.44], [-0.22, 0.82], [-0.32, 0.82], [-0.32, 0.03], [-0.27, 0.03], [-0.27, 0.3], [0.1, 0.3]], 0.06,
      x + Math.sin(ry) * s, 0, z + Math.cos(ry) * s, ry);                                // end frame: front leg, apron and the rear post into the back
  };
  bench(FX + 3.35, FZ2 - 0.82, Math.PI); bench(FX + 3.35, FZ2 + 0.82, Math.PI); bench(FX - 3.35, FZ2, 0);   // two end to end on the east pad facing west, one on the west facing east
  decals.push(signPost(b, p, FX + 2.4, SZ + 0.5, Math.PI, [4, 8, 72, 108]), signPost(b, p, FX - 7, SZ + 2.5, Math.PI, [4, 124, 72, 108]));
  b.cyl({ p, m: 'r_conc', a: 'drop' }, 1.2, PT - 0.14, FX, 0.08, FZ2, 'y', 16);               // planter: light-grey block face (no grey coursed key on D, so plain concrete; 'drop' shares the yard store's group, no extra draw call), 2.4 m across, 0.6 m tall
  b.cyl({ p, m: 'r_trim', e: false, s: false, a: 'drop' }, 1.26, 0.06, FX, PT - 0.06, FZ2, 'y', 16);   // charcoal cap, 6 cm overhang
  for (let i = 0; i < 7; i++) {   // cut-back perennials, dormant: low flattened clumps, straw and tan, two dark evergreens on the far side from the lot
    const a = (i / 7) * Math.PI * 2 + 0.3, sx = FX + 0.65 * Math.cos(a), sz = FZ2 + 0.65 * Math.sin(a);
    lump(SHRUB, sx, PT + 0.16, sz, 0.42 + tr() * 0.06, 0.22 + tr() * 0.05, [FX, PT + 0.1, FZ2], 1.2, i === 1 || i === 3 ? '#34492a' : i % 2 ? '#917856' : '#7a6442');
  }
  b.cyl({ p, m: 'r_white', e: false }, 0.09, FH - 0.6, FX, 0.6, FZ2, 'y', 8, 0.045);   // white pole, 0.18 m tapering to 0.09 m
  b.ico({ p, m: 'r_yel2', s: false, e: false }, 0.11, FX, FH + 0.1, FZ2, 1);   // gold ball, 0.22 m (r_yel2: shared with the dock stripes and the retail builds, so left as it was)
  decals.push(...flagFaces(FX, FZ2, FH));
  b.box({ p, m: 'r_dark', e: false, s: false }, 0.22, 0.14, 0.18, FX - 0.75, PT, FZ2 - 0.2);   // flag uplight in the planter, west of the pole
  // its glow (dark theme only, see the finish below): a warm wash on both flag faces, brightest low at the hoist, and the lens
  // 10 x 13 so vertex lines fall on the canton's edges (t 0.4, row 7 of 13). Over the canton the wash takes the navy's own hue (CANTON
  // scales r, g, b; tapered over its outer cell), as lit navy cloth reflects: the plain warm wash turned it violet-grey. Stripes keep it whole
  const CANTON = [0.4, 0.6, 1.6];
  const uplight = flagFaces(FX, FZ2, FH, 10, 13).map((g, i) => {
    g.deleteAttribute('uv'); g.translate(0, 0, i ? -0.03 : 0.03);
    const pos = g.attributes.position, c = new Float32Array(pos.count * 3);
    for (let j = 0; j < pos.count; j++) {
      const t = (FX - 0.1 - pos.getX(j)) / 2.3, s = (FH - 0.15 - pos.getY(j)) / 1.2, row = Math.floor(j / 11);
      const e = Math.min(1, Math.max(0, (t - 0.3) / 0.1, row - 6)), v = 0.07 * (0.6 + 0.4 * s) * (1 - 0.45 * t);
      for (let ch = 0; ch < 3; ch++) c[j * 3 + ch] = v * (CANTON[ch] + (1 - CANTON[ch]) * e);
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    return g;
  });
  const lens = new THREE.PlaneGeometry(0.16, 0.12).deleteAttribute('uv').rotateX(-Math.PI / 2).translate(FX - 0.75, PT + 0.145, FZ2 - 0.2);
  lens.setAttribute('color', new THREE.BufferAttribute(new Float32Array(12).fill(1.6), 3));
  uplight.push(lens, ...night);

  b.contact(p, (bx0 + bx1) / 2, (bz0 + bz1) / 2, bx1 - bx0, bz1 - bz0, 0, 3).contact(p, (px0 + px1) / 2, (bz1 + pz1) / 2, px1 - px0, pz1 - bz1, 0, 2)
    .contact(p, gc, gzc, gw, gl, 0, 3);

  yield;
  // ===== the neighbours, pole lines and trees round the site (O13: C24-C26, GEO-M1, GEO-M7; aerial 100621, Earth maps/01, owner photos 1615-1619) =====
  // C26: the building across the south street, plain (no sign, name or coloured door): one long storey on the HQ's own split-face key, its
  // lower section at the east end set back 2 m, a membrane roof inside a coped parapet, a few rooftop units; entries and paired slot windows
  // only as dark plates 7 cm proud; its own front walk and lot (7 cm up), a lawn strip to the street. Placed from the 1618 / 1619 bearings.
  const nb = (x0, x1, z0, z1, h) => {
    const w = { p, m: 'r_tan' }, t = 0.3, cop = { p, m: 'r_copW', e: false, a: 'drop' };
    b.box(w, x1 - x0, h + 0.6, t, (x0 + x1) / 2, 0, z0 + t / 2); b.box(w, x1 - x0, h + 0.6, t, (x0 + x1) / 2, 0, z1 - t / 2);
    for (const x of [x0 + t / 2, x1 - t / 2]) b.box(w, t, h + 0.6, z1 - z0 - 2 * t, x, 0, (z0 + z1) / 2);
    b.box({ p, m: 'r_roof', e: false, s: false, a: 'drop' }, x1 - x0 - 2 * t, 0.06, z1 - z0 - 2 * t, (x0 + x1) / 2, h - 0.06, (z0 + z1) / 2);
    b.wall(cop, x0 + t / 2, z0 + t / 2, x1 - t / 2, z0 + t / 2, 0.16, 0.5, h + 0.6); b.wall(cop, x0 + t / 2, z1 - t / 2, x1 - t / 2, z1 - t / 2, 0.16, 0.5, h + 0.6);
    for (const x of [x0 + t / 2, x1 - t / 2]) b.wall(cop, x, z0 + t / 2, x, z1 - t / 2, 0.16, 0.5, h + 0.6);
  };
  // front wall and roof heights fitted in the 1619 pose against the planter and pole: about 5.8 m to the coping, the lower section 4.1 m
  const SN = 92, SH = 5.0, LH = 3.3;
  nb(-105, -7.5, SN, SN + 42, SH); nb(-7.5, 14, SN + 2, SN + 30, LH);
  const plate = { p, m: 'r_dark', e: false, s: false };
  for (const [x, z] of [[-24, SN], [-52, SN], [-84, SN], [7, SN + 2]]) b.box(plate, 2.0, 2.6, 0.1, x, 0, z - 0.02);   // entries
  for (const [x, z] of [[-13, SN], [-34, SN], [-42, SN], [-63, SN], [-73, SN], [-95, SN], [1, SN + 2]])
    for (const d of [-0.6, 0.6]) b.box(plate, 0.7, 1.3, 0.1, x + d, 1.5, z - 0.02);   // paired slot windows
  for (const [x, z] of [[-90, 104], [-62, 112], [-36, 100], [-15, 121], [6, 110]]) b.box({ p, a: 'drop', e: false, m: 'r_rtu' }, 2.3, 1.2, 1.6, x, x > -7.5 ? LH : SH, z);
  slab('r_conc', -105, SN - 1.6, -7.5, SN, 0.09); slab('r_conc', -7.5, SN + 0.4, 14, SN + 2, 0.09);   // front walks
  slab('r_asphL', -107, 71, 16, SN - 1.6, 0.07); slab('r_asphL', -7.5, SN - 1.6, 16, SN + 0.4, 0.07);   // front lot
  for (const [x0, x1] of [[-90, -82], [-16, -8]]) slab('r_asphL', x0, RZ1 + 0.25, x1, 71, 0.07);   // its two drives
  for (const x of [-67.8, -38.5, -11, 3]) { b.car({ p, a: 'drop' }, x + (r() - 0.5) * 0.5, SN - 4.4, (r() - 0.5) * 0.087, bodies[Math.floor(r() * bodies.length)], KINDS[Math.floor(r() * KINDS.length)], 1); yield; }   // a few cars nose in, the far-car loft (1.2k tris)

  // GEO-M1 (Earth maps/01): east, across the east road, a long plain warehouse (west wall x 109, z -47..17) with a two-row lot and a drive
  // in from the road; west, past the west road, a pale-roofed building with its north-east corner cut on the diagonal and a truck yard
  // along that face. The far warehouses' keys (light grey walls, grey roof, dark doors), no signs.
  const far = (m) => ({ p, m, e: false, s: false, a: 'fade' });
  b.box(far('r_neigh'), 52, 6.2, 64, 135, 0, -14.6); b.box(far('r_neighR'), 51, 0.3, 63, 135, 6.2, -14.6); b.box(far('r_neighR'), 52.1, 0.7, 64.1, 135, 5.6, -14.6);
  for (const z of [-36, -12, 8]) b.box(far('r_dark'), 0.3, 3.2, 3, 109, 0, z);
  for (const [x, z] of [[122, -30], [140, -4], [150, -30]]) b.box(far('r_neighR'), 3, 1.2, 2, x, 6.5, z);
  slab('r_asphL', 88.8, -41.9, 108.8, 24.6, 0.06); slab('r_asphL', RX1 + 0.25, -48.8, 108.8, -41.9, 0.06);
  const west = (m, h, y) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape([[-116, -3], [-84.3, -3], [-67.7, 17], [-67.7, 24.2], [-116, 24.2]].map(([x, z]) => new THREE.Vector2(x, -z))), { depth: h, bevelEnabled: false });
    g.deleteAttribute('uv'); b.push(far(m), mergeVertices(g).rotateX(-Math.PI / 2).translate(0, y, 0)); };   // plan outline (x, z) extruded up
  west('r_neigh', 6, 0); west('r_neighR', 0.3, 6);
  for (const u of [0.3, 0.5, 0.7]) b.box(far('r_dark'), 3, 3.2, 0.3, -84.3 + 16.6 * u, 0, -3 + 20 * u, -0.878);   // dock doors on the cut face
  slab('r_asphL', -110, 28.7, -63.5, 52, 0.06);   // its lot, south of it

  yield;
  // C25: wooden pole lines (weathered grey-brown, a cross-arm, two insulators) on the north road's south verge, the east road's east side and
  // the south street's far side, and a guyed pole on the near side west of the exit drive (aerial shadow, 1618); none across from the plaza
  // (1619). No line wires: at orbit range they are sub-pixel, and with them the Tour blink rose by 1-2 in both themes (X1)
  const wood = { p, m: 'r_bark', e: false, a: 'drop' };
  const poles = (pts, n = pts.length) => pts.slice(0, n).forEach(([x, z], i) => {   // the first n of pts
    const [nx, nz] = pts[i + 1] || pts[i - 1], ry = Math.atan2(nx - x, nz - z);   // the arm across the line
    b.cyl(wood, 0.14, 10.2, x, 0, z, 'y', 7, 0.11); b.box(wood, 2.4, 0.12, 0.14, x, 9.4, z, ry);
    for (const s of [-0.95, 0.95]) b.cyl({ p, m: 'r_dark', e: false, s: false }, 0.05, 0.16, x + Math.cos(ry) * s, 9.52, z - Math.sin(ry) * s, 'y', 5);
  });
  poles([31, 71, 111, 151].map((t) => nroad(t, 7)));
  poles([-117, -78, -39, 1, 28, 68, 108].map((z) => [81.5, z]));
  poles([[-178, 67.6], [-138, 67.6], [-98, 67.6], [-58, 67.6]]); poles([[26, 67.6], [54, 67.6]]);
  poles([[-52, 55.75], [-58, 67.6]], 1);   // the near-side pole, its arm across the street
  b.pipe({ p, m: 'r_steel', e: false, s: false, fine: true }, [-52, 8.9, 55.75], [-49, 0.05, 49.75], 0.02, 4);   // its guy (4 cm, mid grey)
  b.pipe({ p, m: 'r_yellow', s: false, e: false }, [-49.8, 2.4, 51.34], [-49, 0.05, 49.75], 0.05, 6);   // and the guy's yellow guard

  // C24 / GEO-M7: two trees between the yard's north fence and the north road, a large one on the east road's east side: the far ring's
  // lump tree on a bark trunk (never bigTree, the heaviest tree in the scene)
  for (const [x, z, th, hex] of [[11.6, -70, 9, '#4c6133'], [50.5, -68, 7, '#44592f'], [89, 26, 14, '#4a5f30']]) {
    b.cyl({ p, m: 'r_bark', e: false, a: 'drop' }, 0.025 * th, 0.5 * th, x, 0, z, 'y', 7, 0.015 * th);
    farTree(x, z, th, tr() * 6.2832, hex, true);
  }

  // logos: one mesh with the shared texture, riding on a white-painted group (its phase, motion and fade)
  // (b.finish() runs this too: Builder.finish drains this.finishG)
  const finishG = b.finishG.bind(b);
  b.finishG = function* () {
    const res = yield* finishG();
    const host = res.groups.find((g) => g.mat === 'r_white');
    if (!host || !decals.length) return res;
    yield;
    const mat = new THREE.MeshStandardMaterial({ map: logoTexture(), roughness: 0.7, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const mesh = new THREE.Mesh(mergeGeometries(decals, false), mat);
    mesh.onBeforeRender = () => { const m = host.mesh.material; if (m) mat.opacity = m.opacity; };
    host.mesh.add(mesh);
    const glow = res.groups.find((g) => g.mat === 'r_glow');
    const on = () => { const m = glow && glow.mesh.material, u = m && m.userData; return u && u.dusk ? Math.min(1, Math.max(0, (m.opacity / u.opacity - 1) / (u.dusk - 1))) : 0; };   // 0 in the light theme (no dusk factor), 1 in the dark at rest
    if (glow) {   // the flag uplight: dark theme only, eased with the entrance glow (its opacity carries the stage's k and its dusk factor)
      const gm = materials.r_glow();
      Object.assign(gm, { vertexColors: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: THREE.FrontSide });   // front only: one draw (a double-sided blend draws twice), the host's front-pass program
      const lamp = new THREE.Mesh(mergeGeometries(uplight, false), gm);
      lamp.renderOrder = gm.userData.order + 0.01;   // after the flag decals
      Object.defineProperty(lamp, 'visible', { get: () => on() > 0, set() {} });   // read when the frame is listed: no draw call in the light theme
      lamp.onBeforeRender = () => { gm.opacity = glow.mesh.material.opacity * on(); };
      glow.mesh.add(lamp);
    }
    yield;
    // the Christmas decorations (PF-P2): built here only when the page loads in the season; else the slot stays empty and Stage.applyPalette
    // runs userData.build (a generator returning the group) on the first switch into it, compiles its shaders, then adds it
    const slot = new THREE.Group();
    slot.userData.seasons = ['christmas'];
    slot.visible = document.documentElement.dataset.season === 'christmas';
    const build = () => christmasG({ FX, FZ: FZ2, FH, wreath: [gc, 3.5, gz1 + pd + 0.02], lit: on, shown: () => host.mesh.material.opacity >= 0.5, depth: () => host.mesh.customDepthMaterial });
    host.mesh.add(slot);
    if (slot.visible) slot.add(yield* build()); else slot.userData.build = build;
    return res;
  };
}
