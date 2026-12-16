// r9 D2 (r8 G16 photo bands, H3 Facility maintenance, H4 National accounts, H6 closers and Examples rows on the four service pages).
// Static checks on the built pages; rendered numbers (band y, page heights, FM still top, LCP, CLS) are in .work/r9/d2/ and the log.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const exists = (p) => fs.existsSync(new URL(`../${p}`, import.meta.url));
const text = (h) => h.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]*>/g, ' ').replace(/&middot;|·/g, '·').replace(/\s+/g, ' ');
const PAGES = ['retail-build-outs', 'commercial-construction', 'facility-maintenance', 'national-accounts'];
const built = Object.fromEntries(PAGES.map((p) => [p, read(`public/${p}.html`)]));
const main = (h) => h.slice(h.indexOf('<main'), h.indexOf('</main>'));
const head = (h) => { const m = main(h), i = m.search(/<h2[\s>]/); return i < 0 ? m : m.slice(0, i); };   // the page head: everything before the first h2
const band = (h) => main(h).match(/<section [^>]*id="photos"[\s\S]*?<\/section>/)[0];
const css = read('public/css/pages.css');

test('G16: one photo band per page, 3 photo slots at 3:2, width and height set, lazy, not in a .sig box', () => {
  for (const p of PAGES) {
    const b = band(built[p]);
    assert.match(b, /<ul class="pband">/, p);
    const imgs = b.replace(/<template>[\s\S]*?<\/template>/g, '').match(/<img [^>]*>/g) || [];   // the first photo of each slot; the rest wait in templates
    assert.equal(imgs.length, 3, `${p}: 3 photos`);
    assert.equal((b.match(/--ratio:3\/2/g) || []).length, 3, `${p}: 3:2`);
    for (const i of imgs) { assert.match(i, /width="\d+" height="\d+"/, p); assert.match(i, /loading="lazy"/, p); }
    assert.ok(!/class="[^"]*\bsig\b/.test(b), `${p}: no crop marks`);
  }
  assert.match(css, /\.pband \{[^}]*grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(css, /@media \(min-width: 820px\) \{ \.pband \{ grid-template-columns: repeat\(3, minmax\(0, 1fr\)\); \} \}/);
});

test('G16: the band sits right after "What\'s included" (or its match); each slot cycles its photos (owner 2026-12-12; Facility maintenance stills, Q3 R2)', () => {
  const after = { 'retail-build-outs': 'id="inc-h"', 'commercial-construction': 'id="inc-h"', 'facility-maintenance': 'id="look-h"', 'national-accounts': 'id="multi-h"' };
  for (const p of PAGES) {
    const m = main(built[p]);
    const inc = m.indexOf(after[p]), ph = m.indexOf('id="photos"');
    assert.ok(inc > 0 && ph > inc, p);
    assert.equal(m.slice(inc, ph).match(/<h2 /g), null, `${p}: no other h2 between`);
    // Q3 R2: Facility maintenance has 7 real maintenance photos for its 7 photo slots, so its band shows 3 stills, each photo once on the page
    if (p === 'facility-maintenance') { assert.equal((band(built[p]).match(/<figure class="fig">/g) || []).length, 3, p); assert.ok(!/data-slides/.test(band(built[p])), p); continue; }
    assert.equal((band(built[p]).match(/<figure class="fig slides slides--loop" data-slides data-play="loop">/g) || []).length, 3, p);
  }
});

test('G16: a band photo with a job page links to it, "Real NMBOC job · brand, town" as the job names them; it cycles only that job\'s photos, never inside the link', () => {
  const rows = JSON.parse(read('public/data/joblog.json')).rows;
  const jobs = JSON.parse(read('public/data/jobs.json'));
  let linked = 0;
  for (const p of PAGES) {
    for (const [, slides, href, words] of band(built[p]).matchAll(/<li class="pb-card">([\s\S]*?)<a class="pb-link" href="\/([^"]+)">([\s\S]*?)<\/a><\/li>/g)) {
      linked++;
      assert.ok(exists(`public/${href}`), href);
      const r = rows.find((x) => x.path === href);
      assert.ok(r, href);
      assert.equal(text(words).trim(), `Real NMBOC job · ${r.name}`, href);
      assert.doesNotMatch(slides, /<a\b|<figcaption/, 'no link around the buttons, no second caption');
      const own = new Set(jobs.find((j) => j.id === r.id).photos.map((x) => x.slug));
      const slugs = [...slides.matchAll(/data-slug="([\w.-]+)"/g)].map((m) => m[1]);
      assert.ok(slugs.length >= 2 && slugs.every((s) => own.has(s)), `${href}: only its own photos`);
    }
  }
  assert.match(css, /\.pb-link::after \{ content: ""; position: absolute; inset: 0; z-index: 1; \}/);
  assert.match(css, /\.pb-card \.slides-vp \{ z-index: 2; pointer-events: none; \}/);
  assert.equal(linked, 6, 'Build-outs and National accounts: 3 each (Ground-up and Maintenance have no job pages yet)');
  for (const p of ['commercial-construction', 'facility-maintenance']) assert.ok(!/<figcaption>/.test(band(built[p])), `${p}: no caption without a named job`);
});

test('G16: no phase dots in page heads; Build-outs keeps its phase-links row; FM jump row gone; still.css, not tour.css', () => {
  for (const p of PAGES) assert.ok(!/class="pl(-row|x)?"/.test(head(built[p])), p);
  assert.match(built['retail-build-outs'], /<div class="phase-links">/);
  assert.ok(!/class="jump"/.test(built['facility-maintenance']));
  for (const p of PAGES.slice(0, 3)) { assert.ok(!/tour\.css/.test(built[p]), p); assert.match(built[p], /href="\/css\/still\.css"/); }
  for (const p of PAGES) assert.match(built[p], /href="\/css\/pages\.css"/, p);
});

test('H3: FM still sits under the head row, first slide not lazy (it is the LCP), list titles are the links', () => {
  const fm = main(built['facility-maintenance']);
  assert.match(fm, /^<main[^>]*>\s*<div class="wrap head head-call">[\s\S]*?<\/div>\s*<\/div>\s*<section class="sec fm-look"/);
  const look = fm.match(/<section class="sec fm-look"[\s\S]*?<\/section>/)[0];
  const still = look.match(/<div class="still"[\s\S]*?<\/figure>/)[0];
  assert.match(still.match(/<img [^>]*>/)[0], /fetchpriority="high"/);
  assert.ok(!/loading="lazy"/.test(still.match(/<img [^>]*>/)[0]));
  assert.match(text(still.match(/<figcaption data-slides-cap>[\s\S]*?<\/figcaption>/)[0]), /^ ?Phase 7 starts on opening day\. These are the parts of a store we keep working once it(&#39;|')s open\. ?$/);
  assert.ok(look.indexOf('class="still"') < look.indexOf('id="look-h"'), 'still left, list right');
  const titles = [...look.matchAll(/<h3><a class="arrow-link" href="\/request-service\.html\?issue=(a-\w+)">/g)].map((m) => m[1]);
  assert.deepEqual(titles, ['a-hvac', 'a-roof', 'a-light', 'a-doors', 'a-plumb']);
  assert.match(look, /Each one opens the service form with the problem chosen\./);
  assert.ok(!/Request service for this/.test(built['facility-maintenance']));
  assert.ok(!/job-anchor-sunnyside-ny-p3-1/.test(band(built['facility-maintenance'])), 'no build-out photo in the band');
  assert.match(css, /main > \.head-call \+ \.sec\.fm-look \{ padding-top: var\(--s-5\); \}/);
  assert.match(css, /\.service \.head-call > \.callblock \{ border: 1px solid var\(--line\); border-top: 3px solid var\(--accent\); \}/);
});

test('H4: NA head photo 4:3 with marks, captioned as the job names it, used in no other page head; facts one sentence', () => {
  const na = built['national-accounts'];
  const fig = head(na).match(/<div class="na-photo sig">[\s\S]*?<\/figure><\/div>/)[0];
  assert.match(fig, /--ratio:4\/3/);
  assert.match(fig, /<figcaption data-slides-cap>Real NMBOC job · Five Below, Staten Island, NY<\/figcaption>/);
  assert.deepEqual([...fig.matchAll(/data-slug="([\w.-]+)"/g)].map((m) => m[1]), ['brand-fivebelow-staten-island-front', 'brand-fivebelow-staten-island-inside'], 'cycles only that job\'s photos');
  assert.match(fig, /fetchpriority="high"/, 'eager: it is the LCP at 1280 and 390 (probe)');
  const slug = 'brand-fivebelow-staten-island-front';
  const tops = ['index', 'about', 'careers', 'commercial-construction', 'facility-maintenance', 'features', 'privacy', '404', 'request-a-bid', 'request-service', 'retail-build-outs', 'tour', 'news'];   // Projects grid not counted (H9)
  for (const t of tops) assert.ok(!head(read(`public/${t}.html`)).includes(slug), t);
  assert.ok(!/<dl class="facts/.test(na), 'no facts block');
  assert.match(text(na), /We work nationwide across the United States, with 24\/7 emergency response, 25 years in business and a 13-month warranty on qualifying projects\./);
  const m = main(na);
  const order = ['<h1>', 'class="lede"', 'href="/request-a-bid.html"', 'na-photo', 'logo-strip', 'na-facts'].map((s) => m.indexOf(s));
  assert.deepEqual([...order].sort((a, b) => a - b), order, '390 order: h1, lede, button, photo, logos, facts');
});

test('H4: NA "What\'s included" keeps five multi-site lines and one sentence linking the three services', () => {
  const inc = main(built['national-accounts']).match(/<section class="rs" aria-labelledby="multi-h">[\s\S]*?<\/section>/)[0];
  assert.equal(inc.match(/<ul class="rules[^"]*">([\s\S]*?)<\/ul>/)[1].match(/<li>/g).length, 5);
  for (const h of ['retail-build-outs', 'commercial-construction', 'facility-maintenance']) assert.match(inc, new RegExp(`<a href="/${h}\\.html">`));
  assert.match(text(inc), /24\/7/); assert.match(text(inc), /Call 24\/7 ?: 888-340-6900/);
});

// Build-outs says "Recent store jobs": kit check-site fails two pages with the same h2 ("Examples" on Build-outs and National accounts)
test('H6: one action band closer per page (A3 markup), no quote or cite; Examples as an .rs link row', () => {
  for (const p of PAGES) {
    const m = main(built[p]);
    const cl = m.match(/<section class="sec dark[^"]*"[\s\S]*?<\/section>/g) || [];
    assert.equal(cl.length, 1, p);
    const bare = cl[0].replace(/<\/?span[^>]*>/g, '');   // nobr.mjs wraps phrases in spans after the build
    assert.match(bare, /^<section class="sec dark closer" aria-labelledby="closer-h"><div class="wrap closer-in"><h2 id="closer-h">[^<]+<\/h2><p class="closer-act"><a class="btn[^"]*" href="[^"]+">[^<]+<\/a> <a class="arrow-link" href="[^"]+">[^<]+<\/a><\/p><\/div><\/section>$/, p);
    assert.ok(m.trimEnd().endsWith(cl[0]), `${p}: closer is the last band`);
    assert.ok(!/<cite|<blockquote|closer-quote|line-end|sales-line/.test(m), p);
    assert.ok(!/class="examples"/.test(m), `${p}: old examples box gone`);
  }
  for (const p of ['retail-build-outs', 'national-accounts']) {
    const ex = main(built[p]).replace(/<\/?span[^>]*>/g, '').match(/<section class="rs" aria-labelledby="ex-h"><h2 id="ex-h">(?:Recent store jobs|Examples)<\/h2><ul class="link-row">([\s\S]*?)<\/ul>(?:<p class="label">Recent work by state<\/p><ul class="link-row">[\s\S]*?<\/ul>)?<\/section>/);
    assert.ok(ex, p);
    const hrefs = [...ex[1].matchAll(/<li><a class="arrow-link" href="\/([^"]+)">/g)].map((x) => x[1]);
    assert.equal(hrefs.length, 3, p);   // the first list only: 3 jobs; the state row (CQ2-6) is checked below
    for (const h of hrefs) assert.ok(exists(`public/${h}`), h);
  }
});

test('H6 X5: no link text more than twice in a list on the four pages', () => {
  for (const p of PAGES) {
    // Ground-up's spine ("See it in 3D" x7) is order D4's (H5), so it is left out here
    for (const list of main(built[p]).replace(/<ol class="spine[\s\S]*?<\/ol>/, '').match(/<(ul|ol)\b[\s\S]*?<\/\1>/g) || []) {
      const seen = {};
      for (const [, a] of list.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)) { const t = text(a.replace(/<span class="vh">[\s\S]*?<\/span>/g, '')).trim(); seen[t] = (seen[t] || 0) + 1; }
      for (const [t, n] of Object.entries(seen)) if (t) assert.ok(n <= 2, `${p}: "${t}" x${n}`);   // logo tiles have no text (aria-label per brand)
    }
  }
});

test('A4 note: the hidden "Turn on 3D view" row is held, so nothing shifts when the script shows it', () => {
  assert.match(css, /\.js \[data-still\] \.still-actions:has\(> \[data-3d-toggle\]\) \{ min-height: var\(--tap\); \}/);
});

test('D2-device: Careers head has an Apply now button to the form', () => {
  const c = read('public/careers.html');
  const panel = c.match(/<section class="photo-band careers-band[\s\S]*?<\/section>/)[0];
  assert.match(panel, /<p class="actions"><a class="btn" href="#apply">Apply now<\/a><\/p>/);
  assert.match(c, /id="apply"/);
});
