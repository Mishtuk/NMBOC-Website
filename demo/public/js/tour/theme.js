// Reads the tour's colours from CSS custom properties on <html> and derives the scene palette.
import * as THREE from 'three';

export const SCENE_VARS = {
  sky: ['--tour-sky', '#eef1f4'],
  ground: ['--tour-ground', '#d9dde2'],
  wall: ['--tour-wall', '#f7f7f5'],
  steel: ['--tour-steel', '#5b6673'],
  accent: ['--tour-accent', '#c8742c'],
  glass: ['--tour-glass', '#9fb7c9'],
  line: ['--tour-line', '#2b3440'],
};

let probe;
// Resolve any CSS colour syntax (hex, rgb, hsl, oklch, color-mix...) by painting one pixel.
function cssToColor(str, fallback) {
  if (!probe) {
    const c = document.createElement('canvas');
    c.width = c.height = 1;
    probe = c.getContext('2d', { willReadFrequently: true });
  }
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = fallback;
  probe.fillStyle = (str || '').trim() || fallback;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
  return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
}

const mix = (a, b, t) => a.clone().lerp(b, t);
// p.ground of the default scheme (site.css --tour-ground, light and dark) on the day the realistic ground textures were painted. Not a
// knob: change the ground colour in the token or in readPalette's p.ground line, never here.
const GROUND_REF = { light: mix(new THREE.Color('#B7C0CB'), new THREE.Color('#a3c784'), 0.7), dark: mix(new THREE.Color('#232B37'), new THREE.Color('#243a26'), 0.6) };

export function readPalette() {
  const cs = getComputedStyle(document.documentElement);
  const base = {};
  for (const [k, [v, fb]] of Object.entries(SCENE_VARS)) base[k] = cssToColor(cs.getPropertyValue(v), fb);
  const white = new THREE.Color(1, 1, 1);
  const glowVar = cs.getPropertyValue('--tour-glow').trim();
  // Is the scene dark? (designer may ship a dark sky) -> keep derived tones on the right side.
  const dark = base.sky.getHSL({}).l < 0.35;
  const lift = dark ? 0.12 : 0.5;
  const season = document.documentElement.dataset.season || 'normal';
  const p = {
    season,
    dark,
    sky: base.sky,
    ground: base.ground,
    wall: base.wall,
    steel: base.steel,
    accent: base.accent,
    glass: base.glass,
    line: base.line,
    concrete: mix(base.wall, base.ground, 0.55),
    asphalt: dark ? mix(base.ground, base.sky, 0.45) : mix(base.ground, base.line, 0.38),
    // r9 H16: bare soil is a solid brown mid-tone pulled a little toward the theme's ground (was ground + accent: a blue pad that read
    // as glass). Only the drawn model uses it (the Home hero's phase 1 pad and heaps); the realistic look maps earth to its own material.
    earth: mix(new THREE.Color(dark ? '#52473c' : '#917b65'), base.ground, dark ? 0.3 : 0.2),
    ghost: mix(base.wall, base.ground, 0.62),
    ghostGlass: mix(base.glass, base.ground, 0.55),
    floor: mix(base.wall, base.ground, 0.25),
    roof: mix(base.wall, base.ground, 0.42),   // roof reads a step darker than the walls in both themes
    stripe: mix(base.wall, white, lift),
    light: mix(base.wall, white, lift),
    tree: mix(base.wall, base.ground, 0.4),
    foliage: mix(base.ground, new THREE.Color('#6f8a72'), 0.3),   // HQ trees: muted green-grey, still a model
    // HQ walls and roof in the real building's colours (owner r3: from public map views), pulled toward the theme
    clad: mix(base.wall, new THREE.Color('#3556a0'), dark ? 0.6 : 0.85),     // blue metal-panel warehouse walls
    stucco: mix(base.wall, new THREE.Color('#d4c09e'), dark ? 0.6 : 0.75),   // tan office front
    lawn: dark ? mix(base.ground, new THREE.Color('#2f4a2c'), 0.6) : mix(base.ground, new THREE.Color('#93b07a'), 0.72),   // HQ grass: muted green
    navy: mix(base.wall, new THREE.Color('#1d3566'), dark ? 0.55 : 0.92),   // HQ monument sign frame
    stone: mix(base.wall, new THREE.Color('#9c988f'), dark ? 0.5 : 0.75),   // grey fieldstone wainscot on the blue gable building
    tar: dark ? mix(base.ground, base.wall, 0.28) : mix(base.steel, base.ground, 0.12),   // dark flat membrane roof
    duct: mix(base.steel, base.wall, 0.5),
    wood: mix(base.wall, base.accent, 0.28),
    warm: mix(base.accent, white, 0.55),
    // new-piece highlight in daylight: a mid blue that reads on white walls and on navy steel alike (W6 review 2)
    car: base.wall,   // car paints are vertex-colour multipliers on it (kit.js PAINT)
    tail: mix(new THREE.Color('#a8322b'), base.steel, dark ? 0.3 : 0.15),   // fire department connection, HQ roof hatch
    gas: mix(new THREE.Color('#d4ad3a'), base.wall, dark ? 0.35 : 0.2),     // gas piping (safety yellow, muted)
    snow: mix(base.wall, white, dark ? 0.22 : 0.45),                          // season-only snow caps
    tint: mix(base.glass, base.line, dark ? 0.3 : 0.34),                      // car windows (tinted)
    glow: glowVar ? cssToColor(glowVar, '#4a7fc9') : mix(base.accent, new THREE.Color('#6fa8ff'), 0.45),   // --tour-glow if a palette sets one
  };
  p.tarFaded = mix(p.tar, base.wall, dark ? 0.12 : 0.2);   // HQ: the re-roofed east section and membrane seams
  p.bark = mix(mix(base.steel, new THREE.Color('#6e5a49'), 0.55), base.ground, dark ? 0.1 : 0.2);
  // owner r6 T2 ("more vibrant, not so gloomy"): the drawn model sits in a clear day, a soft blue sky over green ground, glass
  // that carries the sky's blue (a blue-hour dusk in the dark theme). The page's own --tour-sky stays the drawing's paper.
  p.paper = base.sky;
  p.sky = mix(base.sky, new THREE.Color(dark ? '#1f3558' : '#a6cdef'), dark ? 0.75 : 0.72);
  p.ground = mix(base.ground, new THREE.Color(dark ? '#243a26' : '#a3c784'), dark ? 0.6 : 0.7);
  p.glass = mix(base.glass, new THREE.Color(dark ? '#3a5f8a' : '#7fb2e0'), 0.55);
  p.lawn = mix(p.lawn, new THREE.Color(dark ? '#2c4a26' : '#7fae58'), 0.55);
  p.foliage = mix(p.foliage, new THREE.Color(dark ? '#355a34' : '#76a35a'), 0.55);
  // lot trees: canopy a shade deeper than the lawn green, evergreens deeper still, bark a warm grey-brown
  p.leaf = dark ? mix(p.lawn, new THREE.Color('#3a5c3a'), 0.3) : mix(p.lawn, new THREE.Color('#4f7a3c'), 0.3);
  p.conifer = mix(p.leaf, new THREE.Color(dark ? '#16281e' : '#2f4a3a'), 0.45);
  // r9 M1: the realistic look's ground (lawn, parking islands, far fields) follows the ground token too. Its textures were painted
  // for today's ground, GROUND_REF, so the tint is 1 there (nothing changes); a new ground colour, set in --tour-ground or in the
  // p.ground line above, moves every realistic ground surface by the same ratio (stage.js: applyRig and GROUND).
  const ref = GROUND_REF[dark ? 'dark' : 'light'];
  p.groundTint = new THREE.Color(p.ground.r / ref.r, p.ground.g / ref.g, p.ground.b / ref.b);
  if (season === 'snow' || season === 'christmas') snowOver(p, base, dark);
  return p;
}

// Snow (D26): ground, lawns, roofs and tree crowns go snow-white (a pale blue-grey at dusk); lots stay ploughed but a
// little lighter; walls, glass, steel and paint keep their colours so the model still reads.
function snowOver(p, base, dark) {
  const snow = dark ? mix(base.ground, new THREE.Color('#b4c1d2'), 0.5) : mix(base.wall, new THREE.Color('#e6edf5'), 0.6);
  const cap = dark ? mix(base.wall, new THREE.Color('#ffffff'), 0.22) : mix(base.wall, new THREE.Color('#ffffff'), 0.4);
  p.ground = snow;
  p.lawn = snow;
  p.earth = mix(p.earth, snow, 0.45);
  p.asphalt = mix(p.asphalt, snow, dark ? 0.12 : 0.16);
  p.roof = cap;
  p.tar = mix(cap, p.tar, 0.12);
  p.tarFaded = mix(cap, p.tarFaded, 0.1);
  p.foliage = mix(p.foliage, cap, 0.55);
  p.tree = mix(p.tree, cap, 0.5);
  p.conifer = mix(p.conifer, cap, 0.3);   // snow-dusted evergreens (deciduous trees go bare: their crowns are summer-only)
}

// Calls fn whenever the page theme changes (data-theme / data-scheme / class / style on <html>, or OS scheme).
export function watchTheme(fn) {
  let raf = 0;
  const kick = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => fn(readPalette())); };
  const mo = new MutationObserver(kick);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-scheme', 'data-season', 'class', 'style'] });
  const mq = matchMedia('(prefers-color-scheme: dark)');
  mq.addEventListener('change', kick);
  return () => { mo.disconnect(); mq.removeEventListener('change', kick); cancelAnimationFrame(raf); };
}
