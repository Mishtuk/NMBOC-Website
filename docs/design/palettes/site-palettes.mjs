// Builds demo/public/css/palettes.css (the Colors tab) from pal.mjs + pal2.mjs and checks WCAG 2.2 AA on every pair.
//   node docs/design/palettes/site-palettes.mjs          -> writes the CSS, prints the contrast report, exits 1 on any fail
// Harbor Navy is the default :root in site.css and is not repeated here (only its preview chips are).
// Slate & Steel and Spruce keep the exact values site.css had for data-scheme b and c.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { P as P1 } from './pal.mjs';
import { P as P2 } from './pal2.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(here, '../../../demo/public/css/palettes.css');

// ---- colour maths ----
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) => '#' + c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const mix = (a, b, t) => hex(rgb(a).map((v, i) => v * (1 - t) + rgb(b)[i] * t));   // t = share of b
const lum = (h) => { const c = rgb(h).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

// ---- palette list: order = order in the Colors tab ----
const LIST = [
  ['navy', P1.navy], ['slate', P1.slate], ['spruce', P1.spruce], ['cyanotype', P2.cyanotype], ['teal', P2.teal],
  ['blueprint', P1.blueprint], ['olive', P2.olive], ['terracotta', P2.terracotta], ['graphite', P1.graphite], ['hivis', P2.hivis],
];
// exact site.css values for the default and the two schemes already shipped (b -> slate, c -> spruce)
const FIXED = {
  navy: {
    light: { bg: '#F4F5F7', surface: '#FFFFFF', bg2: '#E6EAF0', text: '#141821', muted: '#4F5866', line: '#D2D8E0', field: '#6F7A8A', accent: '#1E3A64', accentInk: '#FFFFFF', focus: '#1E3A64', error: '#B42318', band: '#16243A', bandText: '#EEF2F7', bandAccent: '#A9C2E4', bandAccentInk: '#0B1626' },
    dark: { bg: '#0F1217', surface: '#181C23', bg2: '#161B23', text: '#E9EDF2', muted: '#A6AFBC', line: '#2E3542', field: '#7A8496', accent: '#A9C2E4', accentInk: '#0B1626', focus: '#C6D6EC', error: '#FF9B8F', band: '#22304A', bandText: '#E9EDF2', bandAccent: '#A9C2E4', bandAccentInk: '#0B1626' } },
  slate: { light: { field: '#727A80', focus: '#35586E', error: '#B42318' }, dark: { field: '#7A858B', focus: '#C3D5DF', error: '#FF9B8F' } },
  spruce: { light: { field: '#6E7872', focus: '#2B5A4A', error: '#B42318' }, dark: { field: '#77837D', focus: '#BADCCD', error: '#FF9B8F' } },
};

// field: the darkest-needed mix of muted toward the page that still gives 3:1 on surface, bg and bg2
function field(s) {
  for (let t = 0.45; t >= 0; t -= 0.01) { const f = mix(s.muted, s.bg, t); if ([s.surface, s.bg, s.bg2].every((b) => cr(f, b) >= 3.2)) return f; }
  return s.muted;
}
function tokens(id, p, mode) {
  const s = { ...p[mode], ...(FIXED[id]?.[mode] || {}) };
  if (!s.field) s.field = field(s);
  if (!s.focus) s.focus = mode === 'light' ? s.accent : mix(s.accent, '#FFFFFF', 0.3);
  if (!s.error) s.error = mode === 'light' ? '#B42318' : '#FF9B8F';
  const sig = s.signal;
  // 3D tour scene colours (read by js/tour/theme.js); same roles as Harbor Navy's hand-set values
  const t = mode === 'light'
    ? { sky: mix(s.bg2, s.surface, 0.15), ground: mix(s.bg2, s.muted, 0.33), wall: mix(s.surface, s.bg, 0.5), steel: mix(s.muted, s.field, 0.2),
        accent: sig ? mix(sig, s.bandAccent, 0.4) : mix(s.accent, s.bandAccent, 0.3), glass: mix(s.accent, s.bg2, 0.5), line: mix(s.text, s.accent, 0.25) }
    : { sky: mix(s.bg, '#000000', 0.2), ground: mix(s.bg, s.line, 0.6), wall: mix(s.muted, s.bg, 0.25), steel: mix(s.muted, s.text, 0.1),
        accent: sig || s.accent, glass: mix(s.bg, s.accent, 0.22), line: mix(s.text, s.accent, 0.25) };
  return { s, t };
}

// ---- checks: every pair the site uses ----
const PAIRS = [['text', 'bg', 4.5], ['text', 'surface', 4.5], ['text', 'bg2', 4.5], ['muted', 'bg', 4.5], ['muted', 'surface', 4.5], ['muted', 'bg2', 4.5],
  ['accent', 'bg', 4.5], ['accent', 'surface', 4.5], ['accent', 'bg2', 4.5], ['accentInk', 'accent', 4.5], ['focus', 'bg', 3], ['focus', 'surface', 3], ['focus', 'bg2', 3],
  ['field', 'surface', 3], ['field', 'bg', 3], ['field', 'bg2', 3], ['error', 'surface', 4.5], ['error', 'bg', 4.5],
  ['bandText', 'band', 4.5], ['bandMuted', 'band', 4.5], ['bandAccent', 'band', 4.5], ['bandAccentInk', 'bandAccent', 4.5], ['signal', 'bg', 3], ['signal', 'surface', 3]];
let fails = 0; const report = [];
const css = [];
const decl = (s, t, withTour = true) => {
  const out = [`--bg:${s.bg}; --surface:${s.surface}; --bg2:${s.bg2}; --text:${s.text}; --muted:${s.muted}; --line:${s.line}; --field:${s.field}; --accent:${s.accent}; --accent-ink:${s.accentInk}; --focus:${s.focus}; --error:${s.error};`,
    `--band:${s.band}; --band-text:${s.bandText}; --band-accent:${s.bandAccent}; --band-accent-ink:${s.bandAccentInk};${s.signal ? ` --signal:${s.signal};` : ''} --logo-tile:${s.logoTile};${s.logoLine ? ` --logo-line:${s.logoLine};` : ''}`];
  if (withTour) out.push(`--tour-sky:${t.sky}; --tour-ground:${t.ground}; --tour-wall:${t.wall}; --tour-steel:${t.steel}; --tour-accent:${t.accent}; --tour-glass:${t.glass}; --tour-line:${t.line};`);
  return out.map((l) => '  ' + l).join('\n');
};
const built = {};
for (const [id, p] of LIST) {
  built[id] = {};
  for (const mode of ['light', 'dark']) {
    const { s, t } = tokens(id, p, mode);
    s.bandMuted = mix(s.bandText, s.band, 0.22);   // .dark/.foot --muted = color-mix(band-text 78%, band)
    // r9 H8 logo tile: a component tone from existing colours, not a palette colour (no contrast pair); dark has no tile border
    if (mode === 'light') s.logoTile = '#FFFFFF'; else { s.logoTile = 'color-mix(in srgb, #fff 88%, var(--bg))'; s.logoLine = 'transparent'; }
    built[id][mode] = { s, t };
    const bad = PAIRS.filter(([a, b]) => s[a] && s[b]).map(([a, b, m]) => [a, b, m, cr(s[a], s[b])]).filter((x) => x[3] < x[2]);
    const min = Math.min(...PAIRS.filter(([a, b, m]) => s[a] && s[b] && m === 4.5).map(([a, b]) => cr(s[a], s[b])));
    fails += bad.length;
    report.push(`${(p.name + ' ' + mode).padEnd(30)} text pairs min ${min.toFixed(2)}${bad.length ? '  FAIL ' + bad.map((x) => `${x[0]}/${x[1]} ${x[3].toFixed(2)}`).join(', ') : ''}`);
  }
}

css.push(`/* Colors tab palettes (refine-1). Generated by docs/design/palettes/site-palettes.mjs: edit there, then re-run.
   Load after site.css. Harbor Navy is the default :root in site.css (no data-scheme attribute).
   Specificity follows site.css: light :root[data-scheme] (0,2,0); dark variants (0,3,0) so they beat the light block
   whatever the order. Every block sets the full token set, so nothing leaks from the default palette.
   Contrast (WCAG 2.2 AA): text/accent/error pairs >= 4.5:1, focus, field and signal >= 3:1, light and dark, all checked.
   r9 H8: --logo-tile (light #FFFFFF; dark white 88% over --bg) and dark --logo-line:transparent are in every block (tests/r9-a3). */`);
const ids = LIST.map(([id]) => id).filter((id) => id !== 'navy');
css.push('\n/* ---- light ---- */');
for (const id of ids) { const { s, t } = built[id].light; css.push(`:root[data-scheme="${id}"] { /* ${LIST.find((x) => x[0] === id)[1].name} */\n${decl(s, t)} }`); }
css.push('\n/* ---- dark: device setting (no saved theme) ---- */\n@media (prefers-color-scheme: dark) {');
for (const id of ids) { const { s, t } = built[id].dark; css.push(`:root:not([data-theme="light"])[data-scheme="${id}"] { color-scheme: dark;\n${decl(s, t)} }`); }
css.push('}\n\n/* ---- dark: chosen with the Light/Dark switch ---- */');
for (const id of ids) { const { s, t } = built[id].dark; css.push(`:root[data-theme="dark"][data-scheme="${id}"] { color-scheme: dark;\n${decl(s, t)} }`); }

// swatch chips for the Colors tab cards: bg, accent, band, band-accent of each palette, in the current mode
const chip = (sel, s) => `${sel} { --sw1:${s.bg}; --sw2:${s.accent}; --sw3:${s.band}; --sw4:${s.bandAccent}; }`;
css.push('\n/* ---- Colors tab chips (.pal-sw[data-pal]) ---- */');
for (const [id] of LIST) css.push(chip(`.pal-sw[data-pal="${id}"]`, built[id].light.s));
css.push('@media (prefers-color-scheme: dark) {');
for (const [id] of LIST) css.push(chip(`:root:not([data-theme="light"]) .pal-sw[data-pal="${id}"]`, built[id].dark.s));
css.push('}');
for (const [id] of LIST) css.push(chip(`:root[data-theme="dark"] .pal-sw[data-pal="${id}"]`, built[id].dark.s));

// theme-color for the browser bar (site.js reads --bg after a change; listed for reference)
fs.writeFileSync(OUT, css.join('\n') + '\n');
console.log(report.join('\n'));
console.log(`wrote ${path.relative(process.cwd(), OUT)}; fails: ${fails}`);
process.exitCode = fails ? 1 : 0;
