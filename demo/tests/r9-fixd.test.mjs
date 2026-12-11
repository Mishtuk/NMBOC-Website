// r9 fix pass, track D (review-1 R5, R6, R13 to R17, R23, R24). Static checks on the built pages and pages.css.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const main = (h) => h.slice(h.indexOf('<main'), h.indexOf('</main>'));
const text = (h) => h.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
const css = read('public/css/pages.css');
const page = (p) => main(read(`public/${p}.html`)).replace(/<\/?span[^>]*>/g, '');   // nobr.mjs wraps phrases in spans after the build

test('R5 / H5: every service page has at most four .rs rows and at most one statement; Build-outs has no jump row', () => {
  for (const p of ['retail-build-outs', 'commercial-construction', 'facility-maintenance']) {
    const m = page(p);
    assert.ok((m.match(/class="rs"/g) || []).length <= 4, `${p}: .rs rows`);
    assert.ok((m.match(/class="statement/g) || []).length <= 1, `${p}: statements`);
  }
  const m = page('retail-build-outs');
  assert.ok(!/class="[^"]*\bjump\b/.test(m), 'no jump row');
  assert.ok(!/What we do|Building inside an open store/.test(m), 'rows merged or deleted');
  const st = m.match(/<p class="statement svc-statement">([\s\S]*?)<\/p>/);
  assert.ok(st, 'one statement');
  assert.equal(text(st[1]).trim(), 'Our proprietary In-Store Productivity Audit evaluates customer traffic flow, peak hours, and employee movement to develop construction strategies that reduce disruption and protect revenue.', 'word for word from nmboc.com/why-nmboc');
  const how = m.match(/<section id="how"[\s\S]*?<\/section>/)[0];
  assert.match(how, /We run the In-Store Productivity Audit/, 'the audit is step 2');
  assert.match(how, /<div class="phase-links">/);
  assert.match(css, /\.statement\.svc-statement \{[^}]*max-width: none; font-size: var\(--step-2\); color: var\(--text\);/);
});

test('R13 / H5: Ground-up spine: names are the links, no "See it in 3D", one intro link; numerals --step-2 600 accent in 3.5rem', () => {
  const m = main(read('public/commercial-construction.html'));
  assert.ok(!/See it in 3D/.test(m));
  const names = [...m.matchAll(/<li><span class="numeral" aria-hidden="true">(\d)<\/span><div><h3><a href="\/tour\.html\?phase=(\d)[^"]*">([\s\S]*?)<\/a><\/h3>/g)];
  assert.equal(names.length, 7);
  for (const [, n, ph] of names) assert.equal(n, ph);
  assert.deepEqual(names.map((x) => text(x[3]).trim()), ['Site and demolition', 'Structure and framing', 'Mechanical, electrical and plumbing rough-in', 'Close-in and finishes', 'Fixtures and storefront', 'Opening day', 'Ongoing care, 24/7']);
  assert.equal((m.match(/See these phases in 3D/g) || []).length, 1);
  assert.match(css, /\.spine li \{ grid-template-columns: 3\.5rem minmax\(0, 1fr\); \}/);
  assert.match(css, /\.spine \.numeral \{ font-size: var\(--step-2\); font-weight: 600;[^}]*color: var\(--accent\); font-variant-numeric: tabular-nums/);
  assert.match(css, /\.spine h3 a \{[^}]*min-height: var\(--tap\)/);
});

test('R14: National accounts: logos and facts in the head column, photo band "Rollout photos" with a lede and an all-photos link', () => {
  const m = page('national-accounts');
  const head = m.slice(0, m.indexOf('<div class="wrap rs-wrap">'));
  assert.match(head, /<div class="wrap head-split na-head">/);
  assert.match(head, /<div class="logo-strip na-brands">/);
  assert.match(head, /class="na-facts"/);
  const band = m.match(/<section id="photos"[\s\S]*?<\/section>/)[0];
  assert.match(band, /<div class="split-head">\s*<h2 id="photos-h">Rollout photos<\/h2>\s*<p class="sec-lede">/);
  assert.match(band, /<a class="arrow-link" href="\/projects\.html">All project photos<\/a>/);
  assert.ok(!/Brands we build for/.test(m));
  assert.match(css, /\.na-head > \.na-photo \{ grid-column: 2; grid-row: 1 \/ span 2; \}/);
});

test('R15: headings have room above their rule (Facility maintenance list, bid aside)', () => {
  assert.match(css, /\.fm-look h2 \{ padding-bottom: var\(--s-2\); \}/);
  assert.match(css, /\.bid-aside h2 \+ \.rules \{ margin-top: var\(--s-2\); \}/);
});

test('R16 / H17: bid page: no call strip, aside in three blocks, phone at most twice in main', () => {
  const m = page('request-a-bid');
  assert.ok(!/form-call/.test(m));
  const aside = m.match(/<aside class="aside-rules bid-aside"[\s\S]*?<\/aside>/)[0];
  assert.deepEqual([...aside.matchAll(/<h2>([^<]+)<\/h2>/g)].map((x) => x[1]), ['What helps us quote', 'After you send it', 'Prefer to talk?']);
  assert.ok(text(aside).trim().endsWith('answered 24/7.'), 'store-emergency sentence last');
  assert.ok((m.match(/888-340-6900/g) || []).length <= 2, 'phone at most twice in main');
  assert.match(m, /Step 1 of 4: Project/);
  assert.match(css, /\.bid form fieldset\.step \{ border-top: 0; \}/);
});

test('R17 / H18: 404: three buttons, one "Where to next?" line of four links, centred in 60svh', () => {
  const m = page('404');
  assert.match(m, /<p class="actions"><a class="btn" href="\/request-service\.html">Request service<\/a><a class="btn btn-2" href="\/">Go to Home<\/a><a class="btn btn-2 btn-call" href="tel:\+18883406900">Call 888-340-6900<\/a><\/p>/);
  const nav = m.match(/<nav class="next2"[\s\S]*?<\/nav>/)[0];
  assert.match(nav, /<h2 id="nf-next">Where to next\?<\/h2>/);
  assert.deepEqual([...nav.matchAll(/<a class="arrow-link" href="[^"]+">([^<]+)<\/a>/g)].map((x) => x[1]), ['Projects', 'Virtual tour', 'Services', 'Careers']);
  assert.ok(!/class="jump"/.test(m));
  assert.match(css, /\.error-page main \{ min-height: 60svh; display: flex; flex-direction: column; justify-content: center;/);
});

test('R23 / H18: Privacy: each form name links to its form; no heavy rule between sections', () => {
  const m = page('privacy');
  for (const href of ['/request-service.html#form', '/request-a-bid.html#form', '/careers.html#apply']) assert.match(m, new RegExp(`<h2><a href="${href}">`));
  assert.match(css, /\.priv > section \+ section \{ border-top: 0; \}/);
  assert.match(m, /<nav class="next2" aria-labelledby="pv-next"><div class="wrap"><h2 id="pv-next">Where to next\?<\/h2><ul class="link-row">/);
});

test('R24: Careers closer does not repeat Apply; form-side slideshow starts off any page head and hides below 820', () => {
  const m = page('careers');
  const cl = m.match(/<section class="sec dark closer"[\s\S]*?<\/section>/)[0];
  assert.match(text(cl), /Not ready to apply yet\?/);
  assert.match(cl, /<a class="btn" href="mailto:employment@nmboc\.com">/);
  assert.match(cl, /<a class="arrow-link" href="#roles-h">See open roles<\/a>/);
  const aside = m.match(/<aside class="apply-aside"[\s\S]*?<\/aside>/)[0];
  const first = aside.match(/<img [^>]*src="[^"]*\/([a-z0-9-]+?)-\d+\.(webp|jpg)"/)?.[1] || aside.match(/data-slug="([^"]+)"/)?.[1];
  assert.ok(first && first !== 'maint-stair-rail', `first slide ${first}`);
  assert.match(css, /@media \(max-width: 819px\) \{ \.apply-aside \{ display: none; \} \}/);
});

test('R6 / H18: About this concept: order, four headed groups of four, one link each, true item 9, "Where to next?"', () => {
  const m = page('features');
  const h2 = [...m.matchAll(/<h2 id="[^"]+">([^<]+)<\/h2>/g)].map((x) => x[1]);
  assert.deepEqual(h2, ['What is in the concept', 'Facts to confirm with NMBOC', 'Owner notes', 'Try the color sets', 'Where to next?']);
  const feat = m.match(/<section class="wrap sec-tight" aria-labelledby="feat-h">[\s\S]*?<\/div>\s*<\/section>/)[0];
  assert.match(feat, /<h2 id="feat-h">What is in the concept<\/h2>\s*<p class="sec-lede">The seven phases are this concept/);
  const groups = [...feat.matchAll(/<section class="fgroup"[\s\S]*?<\/section>/g)].map((x) => x[0]);
  assert.deepEqual(groups.map((g) => g.match(/<h3 [^>]*>([^<]+)<\/h3>/)[1]), ['For a store that needs service', 'For a buyer planning work', 'For a job seeker', 'Under the hood']);
  for (const g of groups) {
    assert.equal((g.match(/<li>/g) || []).length, 4);
    assert.equal((g.match(/<a /g) || []).length, 1, 'one link per group');
    assert.ok(!/class="tag"|<dt/.test(g), 'no labels');
    assert.ok(!/%/.test(text(g)), 'no percentages');
  }
  assert.ok(!/without naming clients|short log of recent jobs/.test(m));
  assert.match(text(feat), /dated jobs and their photos/);
});
