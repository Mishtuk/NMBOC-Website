// r8 order C2 (G7 stage part, G10, G14) and the r9 leftovers in the tour's files.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const stage = read('public/js/tour/stage.js'), css = read('public/css/hero.css');

test('G7: the WebGL drawing and the SVG first paint use the same line strengths', () => {
  const m = /DRAW_LINE = \{ grid: ([\d.]+), c: ([\d.]+), s: ([\d.]+), 0: ([\d.]+), 1: ([\d.]+), 2: ([\d.]+) \}/.exec(stage);
  assert.ok(m, 'stage.js DRAW_LINE');
  const [grid, c, s, r0, r1, r2] = m.slice(1).map(Number);
  const op = (cls) => { const r = new RegExp(`\\.${cls}\\b[^{]*\\{[^}]*stroke-opacity:\\s*([\\d.]+)`).exec(css); assert.ok(r, `hero.css .${cls}`); return Number(r[1]); };
  assert.deepEqual({ grid, c, s, r0, r1, r2 }, { grid: op('bp-grid'), c: op('bp-c'), s: op('bp-s'), r0: op('bp-0'), r1: op('bp-1'), r2: op('bp-2') });
  assert.equal(op('bp-3'), r2);
  assert.ok(r1 > r2 && r1 > r0 && r0 > c && s <= 0.34, 'structure reads first; the storefront sits at the context weight or lower');
  assert.doesNotMatch(stage, /pal\.dark \? 0\.16/, 'one grid strength in light and dark, as the SVG has');
});

test('G10: the ghost storefront is the front face only, small, with no lettering', () => {
  const svg = read('src/partials/blueprint-a.html');
  const p = /<path class="bp-l bp-s"[^>]*\/>/.exec(svg);
  assert.ok(p, 'blueprint-a.html has the bp-s path (node tools/blueprint.mjs)');
  assert.ok(p[0].length <= 2048, `bp-s path is ${p[0].length} bytes (2 KB at most)`);
  assert.doesNotMatch(svg, /<(text|tspan|image)\b/i);
  const fn = /export function storefront\(\) \{([\s\S]*?)\n\}/.exec(read('public/js/tour/buildings/anchor.js'));
  assert.ok(fn, 'anchor.js storefront()');
  assert.match(fn[1], /const z = 0\.42,/, 'one plane: the front face');
  assert.ok((fn[1].match(/\bL\(/g) || []).length <= 8, 'a handful of lines: glazing, mullions, transom, entrance');
});

test('G14: the sharper hero is the desktop path only and gives way on a slow GPU', () => {
  assert.match(stage, /const DESK = \{ minW: 1100, budgets: \[[\d.e, ]+\], ms: \d+, tour: [\d.e]+ \}/);
  assert.match(stage, /async sharpen\(\) \{\s+if \(window\.innerWidth < DESK\.minW \|\| !this\.palette\) return;/);
  assert.doesNotMatch(stage, /this\.sharpen\(\)/, 'not from enableProgress: hero.js awaits it after its warm-up and tier');
  assert.match(read('public/js/hero.js'), /if \(ms <= 20\) await s\.sharpen\(\);.*\s+let ratio = s\.renderer\.getPixelRatio\(\);/);
  assert.match(stage, /if \(this\.sharpMs <= DESK\.ms\) break;\s+set\(was\);/);
});

test('O9: the hero awaits linked shaders, settled then fading, before its warm-up frames', () => {
  const pc = /async precompile\(\) \{([\s\S]*?)\n  \}/.exec(stage)[1];
  // O304: the fading pass in 16-mesh steps, each chunk flipped and flipped back in its own step (try/finally), a switch stops it
  assert.match(pc, /await r\.compileAsync\(this\.scene, this\.camera\);[\s\S]*await steps\(\(function\* \(\) \{ for \(let i = 0; i < list\.length; i \+= 16\) \{ if \(st\.cur !== cur\) return; [^\n]*flip\(ms, true\); try \{ ps\.push\(r\.compileAsync\(part\(i\), cam, sc\)\); \} finally \{ flip\(ms, false\); \} yield; \} \}\)\(\)\);[\s\S]*await Promise\.all\(ps\);/, 'settled awaited first; the flip is undone in the same step');
  assert.match(read('public/js/hero.js'), /await s\.precompile\(\);[\s\S]*?s\.renderer\.setScissor\(0, 0, 1, 1\)/);
});

test('r9: hotspots wait for the build to settle, not for the phase 7 care visit', () => {
  assert.match(stage, /busy\(\) \{ return !!\(this\.moving \|\| this\.tween\); \}/);
  assert.match(read('public/js/tour/index.js'), /if \(stage\.busy\(\) && list\.length\)/);
});

test('r9: a phase or building arrival pauses the slow rotation (no drift off the framing)', () => {
  const idx = read('public/js/tour/index.js');
  assert.ok((idx.match(/\bhold\(\);/g) || []).length >= 3, 'setBuilding, setPhase and the HQ phase press all hold');
  assert.match(idx, /const hold = \(\) => \{ if \(stage && stage\.autoRotate && !stage\.paused\) setPaused\(true\); \};/);
});

test('r9: tour.css keeps the 14 px floor and 48 px targets', () => {
  const t = read('public/css/tour.css');
  const small = [...t.matchAll(/font(?:-size)?:[^;}]*?(?<![\d.])(0?\.\d+)rem/g)].filter((m) => Number(m[1]) < 0.875).map((m) => m[0]);
  assert.deepEqual(small, [], 'no type under .875rem');
  assert.doesNotMatch(t, /min-height:\s*44px/);
});
