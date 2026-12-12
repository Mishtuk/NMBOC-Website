// Home hero, Build-as-you-scroll (docs/design/hero-r3.md): markup contract, modes, and the pure build helpers.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { groupT, groupHL, cameraAt, CAM_KEYS, dampPhi, phaseAt, lightAt, MAX_RATE } from '../public/js/tour/transition.js';
import { phiFromScroll, heroMode, HERO_K, captionMarks } from '../public/js/hero-core.js';

const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
const hero = html.slice(html.indexOf('<section class="build"'), html.indexOf('</section>', html.indexOf('id="build-end"')));
const css = readFileSync(new URL('../public/css/hero.css', import.meta.url), 'utf8');
const js = readFileSync(new URL('../public/js/hero.js', import.meta.url), 'utf8');

test('hero: static poster first (the inline drawing, every mode), canvas decorative and hidden until WebGL', () => {
  assert.match(hero, /<div class="build__paper" role="img" aria-label="[^"]{20,}"><svg class="bp draw"[^>]*aria-hidden="true">.*<path class="bp-l /s);
  // r6 T3: one look from the first frame. No other poster to swap from, nothing that draws itself in on load
  assert.ok(!/build__still/.test(hero + css), 'no finished-store still in the hero');
  assert.ok(!/html\.build-scroll \.build__paper \{ display|\.build__paper \{ display: none/.test(css), 'the drawing shows in every mode');
  assert.ok(!/@keyframes bp-(draw|dim|fade|grow)/.test(css), 'no load animation on the drawing, rule or cue');
  assert.match(hero, /<canvas class="build__canvas" aria-hidden="true" hidden>/);
  assert.ok(!/<script/.test(hero), 'no inline script in the hero (CSP)');
  assert.match(html, /<head>.*<link rel="stylesheet" href="\/css\/hero\.css"><script src="\/js\/hero-mode\.js"><\/script>/s);
});

test('hero: h1 is real text, first; skip link is the first focusable and lands after the build', () => {
  assert.match(hero, /<h1 id="home-h1">We build your stores\. Then we keep them open\.<\/h1>/);
  const firstFocusable = /<(a|button)\b[^>]*>/.exec(hero)[0];
  assert.match(firstFocusable, /class="skip build__skip" href="#build-end"/);
  assert.match(hero, /id="build-end" tabindex="-1"/);
  assert.ok(hero.indexOf('id="build-end"') > hero.indexOf('id="phase-7"'), 'skip target follows the last card');
});

test('hero: timeline dots are real links in a labelled nav, one per phase card, 48 px targets', () => {
  assert.match(hero, /<nav class="build__timeline" aria-label="Build phases">\s*<p class="build__cue"[^>]*>.*?<\/p>(<p class="build__go">.*?<\/p>)?\s*<div class="build__rail">\s*<ol class="build__dots">/);
  const dots = [...hero.matchAll(/<a class="build__dot" href="#phase-(\d)" aria-label="Phase \1: [^"]+"( aria-current="step")?>/g)].map((m) => Number(m[1]));
  assert.deepEqual(dots, [1, 2, 3, 4, 5, 6, 7]);
  for (let k = 1; k <= 7; k++) assert.match(hero, new RegExp(`<article class="build__step" id="phase-${k}" data-phase="${k}" aria-labelledby="phase-${k}-h">`));
  assert.ok(!/role="button"|<div(?![^>]*class="slides-vp")[^>]*tabindex="0"/.test(hero), 'no fake controls (a phase card slideshow is a real focusable carousel)');
  assert.match(css, /\.build__dot \{[^}]*min-width: 48px; min-height: 48px;/);
  assert.match(hero, /<p class="build__steps" hidden><button type="button" class="btn btn-2" data-step="-1">Previous phase<\/button><button type="button" class="btn btn-2" data-step="1">Next phase<\/button><\/p>/);
});

test('hero first paint (r7 K14): phase 1 marked in the HTML, the how-to line in the stepper box, a drawing strip above the phone lede', () => {
  const dots = [...hero.matchAll(/<a class="build__dot"[^>]*>/g)].map((m) => m[0]);
  assert.match(dots[0], /aria-current="step"/);
  assert.ok(dots.slice(1).every((d) => !/aria-current/.test(d)), 'only phase 1 is current before any scroll');
  assert.match(hero, /<p class="build__now" aria-hidden="true"><b>(<span class="nobr">)?Phase 1(<\/span>)?<\/b> &middot; Site and demolition<\/p>/);
  assert.match(js, /const on = Math\.max\(1, n\);/, 'hero.js keeps phase 1 marked until the build passes it');
  // the how-to line sits in the stepper box, not in the intro card
  const panel = hero.slice(hero.indexOf('<div class="build__panel">'), hero.indexOf('<div class="build__frame'));
  const nav = hero.slice(hero.indexOf('<nav class="build__timeline"'), hero.indexOf('</nav>'));
  assert.ok(!/build__cue/.test(panel), 'no cue in the card');
  assert.match(nav, /<p class="build__cue" aria-hidden="true"><span class="build__cue-s">Scroll to watch it go up<\/span><span class="build__cue-t">Pick a phase to build it<\/span><\/p>/);
  // reduced motion or a short screen (tap mode) shows the tap line, never the scroll line (D20)
  assert.match(css, /\.build__cue > span \{ display: none; \}\s*html\.build-scroll \.build__cue-s, html\.build-tap \.build__cue-t \{ display: inline; \}/);
  // phones: a band of the stage's own drawing (<use>, so one SVG in the page) above the lede, phone scroll layout only
  assert.match(panel, /<div class="build__strip" aria-hidden="true"><svg [^>]*focusable="false"><use href="#bp-a"\/><\/svg><\/div>\s*<p class="lede">/);
  assert.match(hero, /<div class="build__paper"[^>]*><svg class="bp draw"[^>]*><g id="bp-a">/);
  assert.match(css, /\.build__strip \{ display: none; \}/);
  assert.match(css, /@media \(max-width: 699px\) \{\s*html\.build-scroll \.build__strip \{ display: block; height: clamp\(140px, 100svh - 484px, 200px\);/);
});

test('hero stepper labels (r7 K25): 14 px, shown only when the longest word fits its column', () => {
  assert.match(css, /\.build__lbl \{ display: none; font: 600 var\(--step--1\)\/1\.3 var\(--font-body\);/);
  assert.match(readFileSync(new URL('../public/css/site.css', import.meta.url), 'utf8'), /--step--1:\.875rem;/);
  assert.ok(!/\.build__lbl \{[^}]*white-space: nowrap/.test(css), 'a line longer than its column wraps at a space');
  // "demolition" is about 72 px at 14 px: 7 columns of 75 px = 33rem at a 16 px root (1100 px wide: 76 px a column)
  assert.match(css, /@container tl \(min-width: 33rem\) \{ \.build__lbl \{ display: block; \} \.build__now \{ display: none; \} \}/);
  // the pinned phone / tablet row is one fixed height: labels only where that height holds them
  assert.match(css, /@media \(max-width: 639px\) \{ html\.build-scroll \.build__lbl \{ display: none; \} \}\s*@media \(min-width: 640px\) \{ html\.build-scroll \.build \{ --tl-h: 5\.625rem; \} \}/);
});

test('hero: every phase card has real NMBOC photos with alt text and an honest caption; they cycle (owner 2026-12-12)', () => {
  const cards = [...hero.matchAll(/<article class="build__step"[\s\S]*?<\/article>/g)].map((m) => m[0]);
  assert.equal(cards.length, 7);
  const jobs = JSON.parse(readFileSync(new URL('../public/data/jobs.json', import.meta.url), 'utf8'));
  for (const c of cards) {
    assert.match(c, /<img (?:draggable="false" )?src="\/media\/[\w.-]+-\d+\.webp" alt="[^"]{12,}"[^>]*loading="lazy"/);
    const cap = c.match(/<figcaption data-slides-cap>Real NMBOC job( · (Ross, Parsippany, NJ|Sierra, Bridgeville, PA|Burlington, Columbia, MD|Ross, Howell, NJ|HomeGoods, Brick, NJ|Ross, Sunnyside, NY))?<\/figcaption>/);
    assert.ok(cap, 'caption');
    assert.match(c, /<figure class="fig slides slides--loop" data-slides data-play="loop">/, 'a loop, with its Pause control');
    const slugs = [...c.matchAll(/<li class="slide[^"]*"[^>]*data-slug="([\w.-]+)"/g)].map((m) => m[1]);
    assert.ok(slugs.length >= 2, 'at least two photos');
    const phase = c.match(/data-phase="(\d)"/)[1];
    for (const s of slugs) {   // a named job's card shows only that job's photos, and only from this card's phase
      const own = jobs.find((j) => j.photos.some((p) => p.slug === s));
      if (own) assert.equal(String(own.photos.find((p) => p.slug === s).phase), phase, `${s} is phase ${phase}`);
      if (cap[2]) assert.ok(own && `${own.client}, ${own.town}` === cap[2], `${s} belongs to ${cap[2]}`);
    }
  }
  assert.ok(!/<h[1-3][^>]*>\s*The \w/.test(hero), 'no "The" + word headings');
});

test('reduced motion disables the scroll mapping: tap mode, no pin, no scroll-linked motion', () => {
  assert.equal(heroMode({ reduced: true, height: 1200 }), 'tap');
  assert.equal(heroMode({ reduced: false, height: 500 }), 'tap');   // short viewport or 200% zoom
  assert.equal(heroMode({ reduced: false, height: 800 }), 'scroll');
  // phones: scroll only when the pinned caption fits under the model (else the tap layout, every phase one tap away)
  assert.equal(heroMode({ reduced: false, height: 844, width: 390 }), 'scroll');
  assert.equal(heroMode({ reduced: false, height: 664, width: 390 }), 'scroll');   // iPhone Safari with its toolbars
  assert.equal(heroMode({ reduced: false, height: 640, width: 360 }), 'tap');
  assert.equal(heroMode({ reduced: false, height: 700, width: 320 }), 'tap');
  assert.equal(heroMode({ reduced: false, height: 600, width: 1280 }), 'scroll');
  const mode = readFileSync(new URL('../public/js/hero-mode.js', import.meta.url), 'utf8');
  assert.match(mode, /prefers-reduced-motion: reduce/);
  assert.match(mode, /data-motion/);
  // the pin and the scroll-driven pieces exist only under html.build-scroll
  for (const m of css.matchAll(/([^{}]+)\{[^}]*position: sticky/g)) assert.match(m[1], /html\.build-scroll|html:not\(\.build-scroll\)/);
  assert.match(js, /addEventListener\('scroll', \(\) => \{ if \(mode === 'scroll'\) wake\(\); \}/);
  assert.match(js, /if \(mode === 'scroll'\) \{\s*phiT = phiFromScroll/);
  // every keyframe animation in the hero runs only when motion is allowed
  const noPref = css.slice(css.indexOf('@media (prefers-reduced-motion: no-preference)'));
  for (const m of css.matchAll(/animation: (bp-[\w-]+)/g)) {
    if (m[1] === 'bp-lift') continue;   // scroll-timeline offset of the timeline strip, scroll mode only (never under reduce)
    assert.ok(noPref.includes(m[0]), `${m[1]} sits under no-preference`);
  }
  // the Home news row (B4) snaps inside its own sideways scroller; it never takes over the page scroll
  assert.ok(!/scroll-snap|preventDefault\(\)[^;]*wheel|addEventListener\('wheel'/.test(js + css.replace(/^\.nrow[^\n]*$/gm, '')), 'no scroll-jacking');
});

test('phiFromScroll: 0 before the section, k at card k, linear between, clamped at 7', () => {
  const marks = [100, 600, 1100, 1600, 2100, 2600, 3100, 3600];
  assert.equal(phiFromScroll(0, marks), 0);
  assert.equal(phiFromScroll(350, marks), 0.5);
  for (let k = 1; k <= 7; k++) assert.equal(phiFromScroll(marks[k], marks), k);
  assert.equal(phiFromScroll(1350, marks), 2.5);
  assert.equal(phiFromScroll(9e9, marks), 7);
  assert.equal(phiFromScroll(500, null), 0);
  // phones: phase 1 lands as the caption pins, then one phase every run / 6.5, phase 7 half a step before it lets go
  const cm = captionMarks(0, 520, 2600);
  assert.equal(cm.length, 8);
  assert.deepEqual([cm[0], cm[1], cm[2], cm[7]], [0, 520, 920, 520 + 2400]);
  assert.ok(HERO_K >= 1 && HERO_K < 1.6);
});

test('groupT: hidden before its window, complete at its phase, monotone, leaves after its last phase', () => {
  for (const mat of ['earth', 'steel', 'wall', 'roof', 'glass', 'light']) {
    for (let k = 1; k <= 7; k++) {
      const g = { from: k, to: 7, mat };
      assert.equal(groupT(g, k - 0.76), 0);
      assert.equal(groupT(g, k), 1, `${mat} complete at phase ${k}`);
      let prev = 0;
      for (let p = k - 1; p <= k; p += 0.01) { const t = groupT(g, p); assert.ok(t >= prev - 1e-12); prev = t; }
    }
  }
  const fence = { from: 1, to: 4, mat: 'duct' };
  assert.equal(groupT(fence, 4.5), 1);   // stays until the next phase's base pieces are in, then fades (no gap)
  assert.equal(groupT(fence, 4.8), 0);
  assert.equal(groupT({ from: 0, to: 7, mat: 'asphalt' }, 0), 1);
  assert.equal(groupT({ from: 4, to: 5, mat: 'roof', view: 'walk' }, 4.5), 0);
  assert.equal(groupHL({ from: 6, to: 7, mat: 'wall' }, 6), 0);
  assert.ok(groupHL({ from: 3, to: 7, mat: 'steel' }, 3) > 0.9);
});

test('cameraAt: hits every key, continuous, no overshoot, under 30 degrees a second at the speed cap', () => {
  CAM_KEYS.forEach((c, k) => { const v = cameraAt(k); assert.ok(Math.abs(v.az - c.az) < 1e-9 && Math.abs(v.el - c.el) < 1e-9 && Math.abs(v.dist - c.dist) < 1e-9); });
  let maxStep = 0;
  for (let p = 0; p < 7; p += 0.001) {
    const a = cameraAt(p), b = cameraAt(p + 0.001);
    maxStep = Math.max(maxStep, Math.abs(b.az - a.az), Math.abs(b.el - a.el));
    const k = Math.floor(p);
    for (const ch of ['az', 'el', 'dist']) {
      const lo = Math.min(CAM_KEYS[k][ch], CAM_KEYS[k + 1][ch]), hi = Math.max(CAM_KEYS[k][ch], CAM_KEYS[k + 1][ch]);
      assert.ok(a[ch] >= lo - 1e-9 && a[ch] <= hi + 1e-9, `${ch} stays between its keys`);
    }
  }
  assert.ok((maxStep / 0.001) * MAX_RATE <= 90, 'angular speed bounded');
});

test('damping: smooth, never faster than 3 phases a second; current phase has hysteresis', () => {
  let x = 0;
  for (let i = 0; i < 600; i++) { const n = dampPhi(x, 7, 1 / 60); assert.ok(n - x <= MAX_RATE / 60 + 1e-12); x = n; }
  assert.ok(Math.abs(x - 7) < 1e-3);
  assert.equal(phaseAt(2, 2.52), 2);
  assert.equal(phaseAt(2, 2.56), 3);
  assert.equal(phaseAt(3, 2.47), 3);
  assert.equal(phaseAt(3, 2.44), 2);
  assert.equal(phaseAt(1, 5.2), 5);
});

test('lighting: one rig for every phase (owner 2026-12-04); only the drawing crossfade and a soft opening-day glow move', () => {
  assert.equal(lightAt(0).draw, 1);
  for (const phi of [1, 2, 3, 4, 5, 6, 7]) assert.equal(lightAt(phi).draw, 0);
  assert.deepEqual(Object.keys(lightAt(3)).sort(), ['draw', 'lit'], 'no sky, sun angle or intensity ramp');
  let prev = lightAt(0);
  for (let phi = 0; phi <= 7; phi += 0.01) {   // continuous and monotone: no jumps however fast phi moves
    const L = lightAt(phi);
    assert.ok(L.draw <= prev.draw + 1e-12 && L.lit >= prev.lit - 1e-12);
    assert.ok(Math.abs(L.draw - prev.draw) < 0.05 && Math.abs(L.lit - prev.lit) < 0.05);
    prev = L;
  }
  const stage = readFileSync(new URL('../public/js/tour/stage.js', import.meta.url), 'utf8');
  assert.ok(!/sunGold|skyDusk|skyGold/.test(stage), 'no time-of-day colours left');
});

test('hero: phase-7 care circles are real buttons with aria-expanded, and every popover link is a real issue id', async () => {
  const { careHotspots } = await import('../public/js/home-core.js');
  const { issueFromSearch } = await import('../public/js/forms-core.js');
  const care = readFileSync(new URL('../public/js/hero-care.js', import.meta.url), 'utf8');
  const stage = readFileSync(new URL('../public/js/tour/stage.js', import.meta.url), 'utf8');
  assert.match(care, /createElement\('button'\);\s*btn\.type = 'button';/);
  assert.match(care, /btn\.setAttribute\('aria-expanded', 'false'\);\s*btn\.setAttribute\('aria-controls', pop\.id\);/);
  assert.match(care, /pop\.setAttribute\('role', 'dialog'\);/);
  assert.match(care, /e\.key === 'Escape'/);
  assert.match(care, /if \(!reduced\(\)\) pop\.animate/, 'no grow under reduced motion');
  assert.ok(!/innerHTML[^;]*h\.(label|text)/.test(care), 'tour.json text only through textContent');
  const tour = JSON.parse(readFileSync(new URL('../public/data/tour.json', import.meta.url), 'utf8'));
  const spots = careHotspots(tour.buildings.find((b) => b.id === 'A'));
  assert.equal(spots.length, 5);
  const rings = /for \(const id of \[([^\]]+)\]\)/.exec(stage.slice(stage.indexOf('this.ringAt = {}')))[1];
  for (const h of spots) {
    const hit = issueFromSearch(new URL(h.href, 'http://x').search);
    assert.ok(hit && hit.id === h.id, `${h.href} maps to a Request service issue`);
    assert.ok(rings.includes(`'${h.anchor}'`), `${h.anchor} has a ring to sit on`);
  }
  assert.match(css, /\.build__hot \{[^}]*width: var\(--tap\); height: var\(--tap\);/);
});
