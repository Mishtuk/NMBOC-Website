// r9 order B4 (Home): r8 G9 brand wall and news row, r8 G20 LCP decision. Static checks on the built page and the B4 CSS;
// the rendered wall, the Tab walk through the row and the LCP numbers are in r9/log.md B4.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { rowEnds } from '../public/js/news-core.js';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const html = read('../public/index.html');
const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
const css = read('../public/css/hero.css');
const b4 = css.slice(css.indexOf('/* B4: Home brand wall'));
const brands = JSON.parse(read('../public/data/brands.json'));
const wall = main.slice(main.indexOf('<section class="sec wall"'), main.indexOf('</section>', main.indexOf('<section class="sec wall"')));
const lists = [...wall.matchAll(/<ul class="logos">(.*?)<\/ul>/gs)].map((m) => [...m[1].matchAll(/<img [^>]*alt="([^"]*)"/g)].map((a) => a[1]));
const key = (s) => s.toLowerCase().replace(/&#39;|[^a-z0-9]/g, '');
const abc = (a) => [...a].sort((x, y) => x.localeCompare(y, 'en', { sensitivity: 'base' }));

test('G9 wall: heading makes no claim; row one = the CONTEXT chains with a logo, A to Z; the rest on a second line, A to Z; alt kept', () => {
  const h2 = wall.match(/<h2[^>]*>(.*?)<\/h2>/s)?.[1] || '';
  assert.equal(h2, 'Some of the brands we work for');
  assert.ok(!/leading|trusted/i.test(wall), 'no "leading" or "trusted"');
  assert.ok(!/^The\s/.test(h2));
  const chains = read('../../CONTEXT.md').match(/multi-site retail brands\s*\(([^)]*)\)/s)[1].split(',').map((s) => key(s));
  const isChain = (b) => chains.some((c) => key(b.name).startsWith(c));
  const names = brands.map((b) => b.name.replace(/'/g, '&#39;'));
  assert.equal(lists.length, 2, 'two [[brands]] lists');
  const one = brands.filter(isChain).map((b) => b.name.replace(/'/g, '&#39;'));
  assert.ok(one.length >= 13, `${one.length} chains with logos`);
  assert.deepEqual(lists[0], abc(one), 'row one: the chains, alphabetical');
  assert.deepEqual(lists[1], abc(names.filter((n) => !one.includes(n))), 'second line: landlords and others, alphabetical');
  assert.equal(lists[0].length + lists[1].length, brands.length, 'every logo once');
  assert.ok(lists.flat().every((a) => a.length > 0), 'every logo keeps its alt text');
});

test('G9 wall CSS: 4 across under 640, 5 from 640, 7 from 1100; the second line smaller; logos unaltered, tile from --logo-tile', () => {
  const rules = b4.slice(0, b4.indexOf('/* News row'));
  assert.match(rules, /^\.wall \.logos li \{ flex-basis: calc\(\(100% - 3 \* var\(--s-2\)\) \/ 4\); \}/m, '4 columns at 390');
  assert.match(rules, /@media \(min-width: 640px\) \{[^}]*\}[^@]*\.wall \.logos li \{ flex-basis: calc\(\(100% - 4 \* var\(--s-2\)\) \/ 5\); \}/s);
  assert.match(rules, /\.wall \.logos li \{ flex-basis: calc\(\(100% - 6 \* var\(--s-2\)\) \/ 7\); \}/);
  const k = (sel) => [...rules.matchAll(new RegExp(`${sel} \\{ --k: ([.\\d]+);`, 'g'))].map((m) => +m[1]);
  const one = k('\\.wall \\.logos'), two = k('\\.wall \\.logos \\+ \\.logos');
  assert.equal(one.length, 3); assert.equal(two.length, 3);
  one.forEach((v, i) => assert.ok(two[i] < v, `second line smaller at step ${i}`));
  const bare = rules.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.ok(!/filter|invert|opacity|background|mix-blend/.test(bare), 'no filter, invert, opacity or own tile colour');
});

test('G9 news row: the 8 E3 .ncard cards in one snapping row of whole cards, two arrow buttons, no focus trap, no auto-advance', () => {
  const row = main.slice(main.indexOf('aria-labelledby="news-h"'), main.indexOf('</section>', main.indexOf('<div class="nrow">')));   // r9 R1: the buttons moved up beside "All news"
  assert.equal((row.match(/<li class="ncard/g) || []).length, 8);
  const btns = [...row.matchAll(/<button type="button" class="btn btn-2 btn-icon" data-dir="(-?1)" aria-label="([^"]+)">/g)].map((m) => [m[1], m[2]]);
  assert.deepEqual(btns, [['-1', 'Previous news'], ['1', 'Next news']]);
  assert.match(row, /<p class="nrow-ctl" hidden>/, 'buttons hidden until reels.js runs');
  const rules = b4.slice(b4.indexOf('/* News row'));
  assert.match(rules, /scroll-snap-type: x mandatory/);
  assert.match(rules, /\.nrow \.ncard \{ scroll-snap-align: start; \}/);
  assert.match(rules, /grid-auto-columns: calc\(\(100% - \(var\(--n\) - 1\) \* var\(--s-4\)\) \/ var\(--n\)\)/, 'n whole cards per view');
  assert.deepEqual([...rules.matchAll(/--n: (\d)/g)].map((m) => +m[1]), [1, 2, 3]);
  const js = read('../public/js/reels.js').replace(/^\/\/.*$/gm, '');
  assert.ok(!/keydown|focusin|focusout|tabindex|inert|preventDefault|\.focus\(/.test(js), 'nothing holds or moves focus');
  assert.ok(!/setTimeout|setInterval|requestAnimationFrame/.test(js), 'no auto-advance');
  assert.match(js, /prefers-reduced-motion: reduce/);
  assert.ok(html.includes('<script type="module" src="/js/reels.js"></script>'));
});

test('G9 news row ends: rowEnds() turns Previous off at the start and Next off at the end', () => {
  assert.deepEqual(rowEnds(0, 400, 1200), { prev: false, next: true });
  assert.deepEqual(rowEnds(400, 400, 1200), { prev: true, next: true });
  assert.deepEqual(rowEnds(799.5, 400, 1200), { prev: true, next: false });
  assert.deepEqual(rowEnds(0, 400, 400), { prev: false, next: false });
});

test('G9 Ross: every Sunnyside Ross card on Home uses job-anchor-sunnyside-ny-p5-3; no Guitar Center frame (p5-1, p5-2) on Home', () => {
  const cards = main.split(/(?=<(?:li|article) class="(?:ncard|jobcard))/).slice(1);
  const ross = cards.filter((c) => /Ross[^<]{0,40}Sunnyside/.test(c.slice(0, c.search(/<\/(?:li|article)>/))));
  assert.ok(ross.length >= 1, 'a Ross Sunnyside card is on Home');
  for (const c of ross.filter((x) => x.startsWith('<li class="jobcard'))) assert.match(c.slice(0, c.search(/<\/(?:li|article)>/)), /job-anchor-sunnyside-ny-p5-3-/);   // fix B: a Ross news card may carry its own post photo (p1-1); the Guitar Center rule below stays
  assert.ok(!/job-anchor-sunnyside-ny-p5-[12]-/.test(main));
});

test('G20 LCP: measured element is the h1 at 1280 and 390, so no image gets fetchpriority (log B4)', () => {
  assert.ok(!/fetchpriority/.test(main));
});

test('kill test kept the storefront from 640 (no K): the .bp-s rule is live, hidden only on phones', () => {
  assert.match(read('../../docs/review/r9/kill-test-g10.md'), /\| 1280 \| PASS \| PASS \|/);
  assert.match(css, /@media \(max-width: 639\.98px\) \{ \.bp-s \{ display: none; \} \}/);
});
