// r9 fix pass, track E (docs/review/r9/review-1.md section 2): R3 Projects lead, R7 brand and state pages, R8 job rail,
// R9 job page "In 3D", R10 related cards. R2 and R18 are in r9-e3.test.mjs (news).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildModels, PUBLIC } from '../tools/seo-pages.mjs';

const read = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');
const css = read('css/seo-pages.css');
const models = buildModels();
const main = (h) => h.slice(h.indexOf('<main'), h.indexOf('</main>'));

test('R3: Projects lead is Home\'s lead: 16:9 cover over both columns, title --step-1, no absolute picture; neighbour shares subgrid rows', () => {
  assert.match(css, /\.jobwall > \.jw-lead \{ grid-column: span 2; \}\s*\.jobwall > \.jw-lead \.frame \{ aspect-ratio: 16 \/ 9; \}\s*\.jobwall > \.jw-lead h3 \{ font-size: var\(--step-1\); \}/);
  assert.match(css, /\.jobwall > \.jw-lead, \.jobwall > \.jw-lead \+ li \{ grid-row: span 2; display: grid; grid-template-rows: subgrid; \}/);
  assert.match(css, /\.jobwall > \.jw-lead \+ li \.frame \{ aspect-ratio: auto; height: 100%; \}/);
  assert.doesNotMatch(css, /jw-lead picture|jw-lead \{[^}]*grid-template-columns/, 'no absolute picture, no two-column inner grid');
  const lead = /<li class="jobcard jw-lead sig"[\s\S]*?<\/li>/.exec(read('projects.html'))[0];
  assert.match(lead, /sizes="\(min-width: 1100px\) clamp\(806px, 41\.5vw, 1061px\)/);
});

test('R7: brand head has Request a bid and All projects; counts only as numerals; brand site a plain link at the end', () => {
  for (const b of models.brands) {
    const html = read(b.path), m = main(html);
    const headEnd = m.indexOf('</div>\n<div class="offset-fig">');
    const headPart = m.slice(0, headEnd);
    assert.match(headPart, /<p class="actions"><a class="btn" href="\/request-a-bid.html">Request a bid<\/a> <a class="arrow-link" href="\/projects.html">All projects<\/a><\/p>/, b.path);
    const dds = [...headPart.matchAll(/<dd( class="word")?>([^<]*)<\/dd>/g)];
    assert.equal(dds.length, 3);
    for (const [, word, v] of dds) if (!word) assert.match(v, /^\d+$/, `${b.path}: numeral cells are counts`);
    assert.match(headPart, /<dt>Latest post<\/dt><dd class="word">[A-Z][a-z]+ \d{4}<\/dd>/);
    assert.doesNotMatch(headPart, /target="_blank"/, 'no head button that leaves the site');
    if (/^https:\/\//.test(b.brand.url || '')) assert.ok(m.indexOf('<p class="bp-visit">') > m.lastIndexOf('</section>'), `${b.path}: brand site link after the last section`);
    if (b.extras.length && b.extras.length < 3) assert.doesNotMatch(m, /id="bp-more"/, `${b.path}: loose photos join the last group`);
  }
});

test('R7: jobs tables read link, Stage when posted, Posted, Photos with th scope; state head says "Since YYYY"; foot row starts "All states"', () => {
  const pages = [...models.brands, ...models.states].map((x) => read(x.path));
  for (const h of pages) assert.match(h, /<thead><tr><th scope="col">(Town|Job)<\/th><th scope="col">Stage when posted<\/th><th scope="col">Posted<\/th><th scope="col">Photos<\/th><\/tr><\/thead>/);
  for (const s of models.states) {
    const h = read(s.path);
    assert.match(h, /<dt>Posted<\/dt><dd class="word">Since \d{4}<\/dd>/);
    assert.doesNotMatch(h, /\d{4}–\d\d/, 'no "2023-26"');
    assert.match(h, /<p class="sp-links"><a class="arrow-link" href="\/about.html#where-h">All states<\/a>/);
  }
  assert.match(css, /\.sp-table-wrap \{ max-width: 52rem; \}/);
  assert.match(css, /@media \(max-width: 639px\) \{[^}]*\.sp-table thead \{/, 'rows stack on phones');
});

test('R8: job rail 21rem, name and count stacked, no hyphen break, "rough-in" kept whole', () => {
  assert.match(css, /\.sp-rail \{ display: grid; grid-template-columns: 21rem minmax\(0, 1fr\);/);
  assert.match(css, /\.sp-idx \.plx \.ct \{ grid-column: 3;/);
  assert.match(css, /\.sp-idx \.plx \.nm \{ hyphens: none; \}/);
  const j = models.jobs.find((x) => x.photos.some((p) => p.phase === 3));
  assert.match(read(j.path), /<span class="nm">Mechanical, electrical and plumbing <span class="nobr">rough-in<\/span><\/span>/);
});

test('R9: "In 3D" sits in the grid (no offset bleed); order heading, sentence, still, caption, link', () => {
  for (const j of models.jobs.slice(0, 4)) {
    const h = read(j.path), sec = h.slice(h.indexOf('aria-labelledby="sp-3d"'), h.indexOf('</section>', h.indexOf('aria-labelledby="sp-3d"')));
    assert.match(sec.replace(/<\/?span class="nobr">|<\/?span>/g, ''), /<div class="wrap sp-3d">\s*<h2 id="sp-3d">In 3D[\s\S]*<p class="sec-lede">[\s\S]*<figure class="sp-3d-fig">[\s\S]*<figcaption>(?:A typical (?:anchor store|strip-center store|pad building) in 3D, not this building\.|This job in 3D, modelled from our job photos; sizes are estimates\.)<\/figcaption><\/figure>\s*<p class="sp-3d-go"><a class="arrow-link"/);
    assert.doesNotMatch(sec, /offset/);
  }
  assert.match(css, /\.sp-3d \{ display: grid;[^}]*grid-template-columns: minmax\(0, 30rem\); \}/);
  assert.match(css, /\.sp-3d-fig \.frame \{ border: 1px solid var\(--line\); \}/);
});

test('R10: job "Related work" and state job cards are the shared job card with the phase line; old sp-card gone', () => {
  for (const p of [models.jobs[0].path, models.states[0].path]) {
    const h = read(p);
    assert.match(h, /<ul class="jobcards jobwall"><li class="jobcard"/, p);
    assert.match(h, /<li class="jobcard"[^>]*>[\s\S]*?<p class="label"><time class="status" datetime="\d{4}-\d\d">[A-Z][a-z]{2} \d{4}<\/time>[\s\S]*?<h3><a href="\/projects\/[\w-]+\.html">[\s\S]*?<p class="pl-row"><span class="pl" role="img"/, p);
    assert.doesNotMatch(h, /sp-card/);
  }
});

test('CQ2-1: five-below brand page keeps the Staten Island post link without the short quote', () => {
  const h = fs.readFileSync('public/brands/five-below.html', 'utf8');
  assert.equal((h.match(/CyTLsP5Mf8r/g) || []).length, 1);
  assert.doesNotMatch(h, /latest completion/);
});
