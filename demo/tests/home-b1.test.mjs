// r9 order B1 (r8 G7 hero part): the quieter hero panel, links in the stepper box, line strengths, no auto-rotation on Home.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const html = read('../public/index.html');
const hero = html.slice(html.indexOf('<section class="build"'), html.indexOf('</section>', html.indexOf('id="build-end"')));
const panel = hero.slice(hero.indexOf('<div class="build__panel">') + 26, hero.indexOf('<div class="build__frame'));
const plain = (s) => s.replace(/<span class="nobr">([^<]*)<\/span>/g, '$1');   // the build wraps short phrases in no-break spans
const css = read('../public/css/hero.css');
const wide = css.slice(css.indexOf('/* B1: 1100 and up */'));

test('B1 panel: five things at 1100 and up (eyebrow and rule, h1, lede, buttons with Apply, one emergency line)', () => {
  const kids = [...panel.matchAll(/^<(p|span|h1|div) class="([^"]+)"|^<h1 /gm)].map((m) => m[2] || 'h1');
  assert.deepEqual(kids, ['eyebrow build__eyebrow', 'build__dim', 'h1', 'build__strip', 'lede', 'actions', 'emergency-line', 'build__foot']);
  // the phone strip shows only below 700 and the old foot only below 1100: what is left at 1100 is the five things
  assert.match(css, /^\.build__strip \{ display: none; \}/m);
  assert.match(wide, /\.build__foot \{ display: none; \}/);
  const actions = /<p class="actions">(.*?)<\/p>/.exec(panel)[1];
  assert.equal((actions.match(/class="btn( btn-2)?"/g) || []).length, 2);
  assert.match(actions, /<a class="link-row build__apply" href="\/careers\.html#apply">Apply for a job<\/a>$/);
  assert.equal((panel.match(/class="emergency-line"/g) || []).length, 1);
  // lede: two lines at 1280 that still name retail, national brands and the three services
  const lede = /<p class="lede">([^<]+)<\/p>/.exec(plain(panel))[1];
  assert.ok(lede.length <= 100, `lede is short (${lede.length} chars)`);
  for (const w of ['Retail build-outs', 'ground-up stores', '24/7 maintenance', 'national brands']) assert.ok(lede.includes(w), w);
});

test('B1 emergency line: same words, no fill, 2 px error rule, at every width', () => {
  assert.match(plain(panel), /<p class="emergency-line">Fire, gas smell or someone hurt\? Call 911 first\. Store emergency\? Call <a href="tel:\+18883406900">888-340-6900<\/a>, answered 24\/7\.<\/p>/);
  assert.match(css, /^\.build__panel \.emergency-line \{[^}]*background: none;[^}]*border-left: 2px solid var\(--error\);/m);
});

test('B1 tour and skip links: once each for any width (foot below 1100, stepper box from 1100), tab order after the phone', () => {
  const nav = hero.slice(hero.indexOf('<nav class="build__timeline"'), hero.indexOf('</nav>'));
  const go = /<p class="build__go">(.*?)<\/p>/.exec(nav);
  assert.ok(go, 'the links sit in the stepper box');
  assert.ok(nav.indexOf('build__go') < nav.indexOf('build__rail'), 'before the dots');
  assert.equal(go[1], '<a class="arrow-link" href="/tour.html">Open the full tour</a><a class="link-row build__skip-link" href="#build-end">Skip the build</a>');
  // exactly two copies of each, one in the foot and one in the box, and the two are never shown at the same width
  const foot = /<p class="build__foot">(.*?)<\/p>/.exec(panel)[1];
  assert.equal(foot, go[1]);
  const outside = (hero.split('<article')[0]).replace(foot, '').replace(go[1], '');
  assert.ok(!/href="\/tour\.html"|class="link-row build__skip-link"/.test(outside), 'no third copy above the cards');
  assert.match(css, /^\.build__go \{ display: none;/m);
  assert.match(wide, /\.build__go \{ display: flex;/);
  // tab order at 1100: buttons, Apply, emergency phone, tour, skip, dots (DOM order; the foot copy is display: none there)
  const order = ['href="/request-service.html"', 'href="/request-a-bid.html"', 'build__apply', 'tel:+18883406900', 'class="build__go"', 'class="build__dot"'].map((s) => hero.indexOf(s));
  assert.deepEqual([...order].sort((a, b) => a - b), order);
});

test('B1 line strengths (r8 direction 4.3): structure strongest, context and storefront at the context weight', () => {
  const op = (sel) => Number(new RegExp(`${sel.replace(/[.()]/g, '\\$&')} \\{[^}]*stroke-opacity: ([\\d.]+)`).exec(css)?.[1]);
  assert.equal(op('.bp-grid'), 0.09);
  assert.equal(op(':is(.bp-c, .bp-s)'), 0.34);
  assert.equal(op('.bp-0'), 0.5);
  assert.equal(op('.bp-1'), 1);
  assert.equal(op(':is(.bp-2, .bp-3)'), 0.55);
});

test('B1 Home h1 (r9 P-home-1): 59 to 64 px from 1280 in a column that keeps it three lines, the phone size untouched', () => {
  assert.match(css, /\.build \.build__panel h1 \{ font: 600 clamp\(2\.375rem, 1rem \+ 2\.5vw, 3\.25rem\)\/1\.02 var\(--font-display\);/);
  assert.match(wide, /@media \(min-width: 1280px\) \{\s*\.build \{ --h1: clamp\(3\.25rem, 2\.2rem \+ 1\.9vw, 4rem\); --col-w: calc\(var\(--h1\) \* 7\.75 \+ 4rem\); \}\s*\.build \.build__panel h1 \{ font-size: var\(--h1\); line-height: 1; \}/);
});

test('B1 no auto-rotation on load (WCAG 2.2.2): Home never asks the stage to turn by itself', () => {
  const home = read('../public/js/home.js'), heroJs = read('../public/js/hero.js');
  assert.match(home, /autoRotate: false/);
  assert.ok(!/autoRotate: true|setAutoRotate\(true\)/.test(home + heroJs));
  assert.ok(!/autoRotate/.test(heroJs), 'the Home hero stage has no auto-rotation call at all');
});

test('B1 no hover box-shadow in the hero (r8 G4)', () => {
  for (const m of css.matchAll(/([^{}]+)\{([^}]*)\}/g)) if (/:hover/.test(m[1])) assert.ok(!/box-shadow/.test(m[2]), m[1].trim());
});
