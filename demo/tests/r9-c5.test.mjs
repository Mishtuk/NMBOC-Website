// r9 order C5 (H16): the Home hero's phases 1 and 2 read as a site. No see-through volume: in daylight the future store shows only
// as its shell's edge lines and the storefront face (G10), both at the context weight; the soil pad and heaps are solid mid-tones.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { groupT, lightAt } from '../public/js/tour/transition.js';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const stage = read('public/js/tour/stage.js');

test('H16: in daylight only the shell keeps its drawing, at the context weight; every other group has none', () => {
  assert.doesNotMatch(stage, /PROG_GHOST/, 'the .12 ghost of every group is gone');
  assert.match(stage, /const SHELL = \(g\) => g\.mat === 'wall' && g\.from === 2;/);
  assert.match(stage, /g\.ghostDay = SHELL\(g\) \? DRAW_LINE\.c : 0;/);
  assert.match(stage, /const o = \(g\.ghostDay \+ \(g\.ghostK - g\.ghostDay\) \* draw\) \* \(1 - t\);/, 'phi 0 keeps the G7 strengths (draw = 1), a built group has no drawing (t = 1)');
  for (const phi of [1, 2, 3]) assert.equal(lightAt(phi).draw, 0, `phi ${phi} is daylight`);
  const shell = { from: 2, to: 7, mat: 'wall' };
  assert.equal(groupT(shell, 1), 0, 'phase 1: the walls are not there, their outline is');
  assert.equal(groupT(shell, 2), 1, 'phase 2: the walls stand, the outline is gone');
});

test('H16: the storefront face (G10) keeps the context weight until the real glazing is in', () => {
  const m = /const FRONT_UNTIL = \{ from: (\d), to: (\d), mat: '(\w+)' \};/.exec(stage);
  assert.ok(m, 'stage.js FRONT_UNTIL');
  const until = { from: +m[1], to: +m[2], mat: m[3] };
  assert.match(stage, /const o = DRAW_LINE\.s \* \(1 - groupT\(FRONT_UNTIL, phi\)\);/);
  assert.equal(groupT(until, 0), 0, 'first frame: full weight, as the SVG');
  for (const phi of [1, 2, 3, 4]) assert.equal(groupT(until, phi), 0, `phase ${phi}: still a drawing`);
  assert.equal(groupT(until, 5), 1, 'phase 5: the built storefront replaces it');
});

test('H16: soil is a solid brown mid-tone, and the heaps are soil, not white cones', () => {
  const earth = /\n\s*earth: ([^\n]+)/.exec(read('public/js/tour/theme.js'));
  assert.ok(earth, 'theme.js earth');
  assert.doesNotMatch(earth[1], /accent/, 'no accent in the soil (it made a blue pad)');
  const hex = [...earth[1].matchAll(/#([0-9a-f]{6})/g)].map((x) => x[1]);
  assert.equal(hex.length, 2, 'a dark and a light soil');
  for (const h of hex) {
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    assert.ok(r > g && g > b, `#${h} is a brown`);
    assert.ok(r >= 0x40 && r <= 0xb0, `#${h} is a mid-tone`);
  }
  const anchor = read('public/js/tour/buildings/anchor.js');
  assert.match(anchor, /else pile\(b, \{ p: \[1, 1\], m: 'earth' \}, x, z, s, s \* 0\.7, x, \{ RG: 2, SG: 9, gain: [\d.]+ \}\);/);
  assert.doesNotMatch(anchor, /R\('concrete', 'r_gravel'\)/);
  assert.ok(9 + 2 * 9 * (2 - 1) <= 28, 'a heap is no more triangles than the 7-sided cone it replaces (28)');
  assert.match(read('public/js/tour/buildings/site.js'), /export function pile\(b, o, x, z, s, h = s \* 0\.7, seed = 1, \{ RG = 6, SG = 20, gain = 1 \} = \{\}\)/, 'the tour look keeps its heap');
});
