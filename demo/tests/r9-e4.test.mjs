// r9 order E4 (track E): H12 Projects job wall and photo grid, H6 Projects closer, plus the add-ons that live in track E files
// (News phone rows, cover-crop sizes D8/D13, Home lead card sizes). Reads the built pages (node tools/build.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INITIAL } from '../public/js/projects-core.js';

const demo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(demo, p), 'utf8');
const html = read('public/projects.html');
const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
const css = read('public/css/seo-pages.css');
const rows = JSON.parse(read('public/data/joblog.json')).rows;
const jobs = JSON.parse(read('public/data/jobs.json'));
const wall = html.match(/<ul class="jobcards jobwall">[\s\S]*?<\/ul>/)[0];
const cards = [...wall.matchAll(/<li class="jobcard[^>]*>[\s\S]*?<\/li>/g)].map((m) => m[0]);
const grid = html.match(/<ul class="gallery">[\s\S]*?<\/ul>/)[0];
const tiles = [...grid.matchAll(/<li data-cat="[^"]*" data-slug="([^"]+)"[^>]*>[\s\S]*?<\/li>/g)].map((m) => ({ slug: m[1], html: m[0], waiting: / hidden="until-found">/.test(m[0].slice(0, m[0].indexOf('>') + 1)) }));
const coverOf = (c) => c.match(/<img src="\/media\/([\w.-]+?)-\d+\.webp"/)[1];

test('H12 wall: the first section is every job as the shared job card, newest first; the title is the link; no job log table', () => {
  assert.ok(html.indexOf('id="jobs"') < html.indexOf('id="photos"'), 'the wall comes before the photo grid');
  assert.equal(cards.length, jobs.length); assert.equal(cards.length, rows.length);
  const months = cards.map((c) => c.match(/<time class="status" datetime="(\d{4}-\d{2})">/)[1]);
  assert.deepEqual(months, [...months].sort().reverse(), 'newest first');
  cards.forEach((c, i) => {
    assert.match(c, /^<li class="jobcard( jw-lead sig)?"[^>]*><div class="frame" style="--ratio:4\/3[^"]*"><picture>/, 'cover first');
    const a = [...c.matchAll(/<a /g)];
    assert.equal(a.length, 1, 'one link per card');
    assert.ok(c.includes(`<h3><a href="/${rows[i].path}">`), 'the title is the link');
    assert.match(c, /<p class="pl-row"><span class="pl" role="img" aria-label="\d+ photos? from phases? [^"]+">(<i( class="on")?><\/i>){7}<\/span>/, 'r8 G5 phase line');
  });
  assert.equal((wall.match(/jw-lead/g) || []).length, 1); assert.ok(cards[0].includes('jw-lead'), 'the newest job leads');
  assert.ok(!/<table class="joblog"|\[\[joblog|jl-ph|Job log/.test(html));
});

test('H12: no "Store project" and no store type anywhere on Projects', () => {
  const words = main.replace(/<[^>]+>/g, ' ');   // what the page says (image alt text describes the photo and is not a label)
  assert.equal((words.match(/Store project|Anchor store|Strip-center store|Pad building|store type/gi) || []).length, 0);
  assert.ok(!/storeType|data-type=/.test(main));
  assert.equal((read('public/js/projects.js') + read('public/js/projects-core.js')).match(/Store project|storeType/g), null);
});

test('H12: a card shows a status only where the job data states one', () => {
  const meta = JSON.parse(read('data/job-meta.json'));
  cards.forEach((c, i) => {
    const stated = meta[rows[i].id]?.status || '';
    const label = c.match(/<p class="label">(.*?)<\/p>/)[1];
    if (stated) assert.ok(label.endsWith(` &middot; ${stated}`), rows[i].id); else assert.ok(!label.includes('&middot;'), `${rows[i].id}: date alone`);
  });
});

test('H12 wall layout: 3 columns from 1100, 2 from 640 (site.css), compact rows with a 96 px square cover below 640', () => {
  assert.match(read('public/css/site.css'), /@media \(min-width: 640px\) \{ \.jobcards \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\); \} \}/);
  assert.match(css, /@media \(min-width: 1100px\) \{\s*\.jobwall \{ grid-template-columns: repeat\(3, minmax\(0, 1fr\)\); \}/);
  const phone = css.match(/@media \(max-width: 639px\) \{[^\n]*\n(\s+\.jobwall[^\n]*\n)+\}/)[0];
  assert.match(phone, /\.jobwall \.jobcard \{ grid-template-columns: 96px minmax\(0, 1fr\);/);
  assert.match(phone, /\.jobwall \.frame \{ aspect-ratio: 1; \}/);
  assert.match(read('public/css/site.css'), /\.jobcard h3 a::after \{ content: ""; position: absolute; inset: 0;/, 'the whole card or row is the one link');
  assert.match(css, /\.jobwall > li\[hidden\] \{ display: none; \}/, 'a filtered-out job really goes');
  assert.doesNotMatch(css.slice(css.indexOf('r9 H12 Projects')), /transform|box-shadow|gradient|backdrop-filter|transition|animation/, 'no new motion or effect');
});

test('H12 filters: Brand and State are native selects in one row with an announced count; wall cards and photos carry what they filter on', () => {
  const row = html.match(/<div class="wrap filters2 pfilt" data-filters>[\s\S]*?<\/div>/)[0];
  assert.match(row, /<select data-f="brand">/); assert.match(row, /<select data-f="state">/);
  assert.match(row, new RegExp(`<p class="fcount" data-count role="status" aria-live="polite">Showing ${rows.length} jobs and ${tiles.length} photos</p>`));
  assert.match(css, /\.pfilt \{ display: grid; grid-template-columns: repeat\(3, minmax\(0, 1fr\)\);/, 'one row at every width');
  const brandOpts = [...row.match(/<select data-f="brand">(.*?)<\/select>/)[1].matchAll(/value="([^"]+)"/g)].map((m) => m[1]);
  const stateOpts = [...row.match(/<select data-f="state">(.*?)<\/select>/)[1].matchAll(/value="([^"]+)"/g)].map((m) => m[1]);
  for (const c of cards) {
    const st = c.match(/ data-state="([a-z]{2})"/), br = c.match(/ data-brand="([^"]+)"/);
    assert.ok(st && stateOpts.includes(st[1]), 'every job has a state the State select offers');
    if (br) assert.ok(brandOpts.includes(br[1]));
    assert.match(c, / data-cats="[a-z ]+"/);
    if (br) assert.ok(tiles.some((t) => t.html.includes(`data-brand="${br[1]}"`) && t.html.includes(`data-state="${st[1]}"`)), 'the same brand and state exist in the grid');
  }
});

// ---- projects.js against a tiny fake page: the selects filter the wall and the grid together; Show all; find-in-page ----
async function fakePage(run) {
  const mk = (dataset = {}) => {
    const attrs = new Map(), cls = new Set(), on = {};
    const o = { dataset, on, focused: 0, textContent: '', value: '', classList: { toggle: (c, v) => (v ? cls.add(c) : cls.delete(c)), contains: (c) => cls.has(c), add: (c) => cls.add(c), remove: (c) => cls.delete(c) },
      get hidden() { return attrs.has('hidden'); }, set hidden(v) { if (v) attrs.set('hidden', ''); else attrs.delete('hidden'); },
      setAttribute: (k, v) => attrs.set(k, String(v)), getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null), addEventListener: (t, fn) => { on[t] = fn; }, focus() { o.focused++; },
      querySelector: (s) => (s === 'a.thumb' ? (o.link ||= mk()) : mk()), querySelectorAll: () => [] };
    return o;
  };
  const photo = (brand, state, cat = 'buildout') => mk({ cat, brand, state, slug: `p${Math.random()}`, phase: '3' });
  const items = [...Array.from({ length: 10 }, () => photo('ross', 'nj')), ...Array.from({ length: 3 }, () => photo('burlington', 'md')), photo('', '', 'maintenance')];
  const wallJobs = [mk({ brand: 'ross', state: 'nj', cats: 'buildout construction' }), mk({ brand: 'burlington', state: 'md', cats: 'buildout' }), mk({ brand: 'ross', state: 'nj', cats: 'completed' })];
  const sel = (f, values) => Object.assign(mk({ f }), { options: values.map((value) => ({ value })) });
  const selects = [sel('type', ['all', 'buildout', 'groundup', 'maintenance']), sel('brand', ['', 'ross', 'burlington']), sel('state', ['', 'nj', 'md'])];
  selects[0].value = 'all';
  const one = { '#jobs': mk(), '[data-count]': mk(), '[data-empty]': mk(), '.gallery': mk(), '[data-more]': mk(), '[data-clear]': mk(), '[data-show-all]': mk() };
  const all = { '.gallery > li[data-cat]': items, '.jobwall > li': wallJobs, '[data-f]': selects };
  const pushed = [];
  const g = globalThis, saved = { document: g.document, matchMedia: g.matchMedia, addEventListener: g.addEventListener, history: g.history, location: g.location };
  g.document = { querySelector: (s) => one[s] || null, querySelectorAll: (s) => all[s] || [] };
  g.matchMedia = () => ({ matches: false, addEventListener() {} });
  g.addEventListener = () => {};
  g.history = { pushState: (a, b, url) => pushed.push(url), replaceState: (a, b, url) => pushed.push(url) };
  g.location = { hash: '', search: '', pathname: '/projects.html' };
  try { await import(`../public/js/projects.js?e4-${Math.random()}`); await run({ items, wallJobs, selects, one, pushed }); } finally { Object.assign(g, saved); }
}
const state = (li) => (li.getAttribute('hidden') === null ? 'shown' : li.getAttribute('hidden') === 'until-found' ? 'waiting' : 'gone');

test('H12 projects.js: first 8 photos shown and the rest waiting (find-in-page can reach them); the selects filter the wall and the grid together; the count says both', async () => {
  await fakePage(({ items, wallJobs, selects, one, pushed }) => {
    assert.deepEqual(items.map(state), [...Array(INITIAL).fill('shown'), ...Array(items.length - INITIAL).fill('waiting')]);
    assert.ok(wallJobs.every((j) => !j.hidden) && wallJobs[0].classList.contains('jw-lead'));
    assert.equal(one['[data-count]'].textContent, 'Showing 3 jobs and 14 photos');
    assert.equal(one['[data-more]'].textContent, 'Show all 14 photos'); assert.equal(one['[data-more]'].hidden, false);
    selects[1].value = 'burlington'; selects[1].on.change();   // a keyboard user changes the Brand select
    assert.deepEqual(wallJobs.map((j) => j.hidden), [true, false, true]);
    assert.ok(!wallJobs[0].classList.contains('jw-lead'), 'no lead card on a filtered wall');
    assert.deepEqual(items.map(state), [...Array(10).fill('gone'), 'shown', 'shown', 'shown', 'gone'], 'a filtered-out photo is hidden for good, not waiting');
    assert.equal(one['[data-count]'].textContent, 'Showing 1 job and 3 photos');
    assert.equal(one['[data-more]'].hidden, true); assert.equal(one['[data-clear]'].hidden, false);
    assert.equal(pushed.at(-1), '/projects.html#brand=burlington');
    selects[1].value = ''; selects[0].value = 'maintenance'; selects[0].on.change();   // no job has maintenance photos: the wall section goes
    assert.equal(one['#jobs'].hidden, true);
    assert.equal(one['[data-count]'].textContent, 'Showing 1 photo');
    one['[data-clear]'].on.click();
    assert.equal(one['#jobs'].hidden, false); assert.equal(one['[data-count]'].textContent, 'Showing 3 jobs and 14 photos');
    assert.equal(selects[0].focused, 1, 'Clear hides itself, so focus goes to the first select');
  });
});

test('H12 projects.js: "Show all N photos" reveals every photo and moves focus to the first new one; a find-in-page match does the same reveal', async () => {
  await fakePage(({ items, one }) => {
    one['[data-more]'].on.click();
    assert.ok(items.every((li) => state(li) === 'shown'));
    assert.equal(items[INITIAL].link.focused, 1, 'focus on the first new photo');
    assert.equal(one['[data-more]'].hidden, true);
  });
  await fakePage(({ items, one }) => {
    assert.equal(state(items[INITIAL]), 'waiting');
    one['.gallery'].on.beforematch();   // the browser fires this on a hidden="until-found" photo that find-in-page (or a text link) matched
    assert.ok(items.every((li) => state(li) === 'shown'));
  });
});

test('H12 photo grid: first 8 photos, newest job first, no wall cover among them; the rest wait with hidden="until-found" behind a real button', () => {
  assert.equal(INITIAL, 8);
  assert.ok(tiles.slice(0, 8).every((t) => !t.waiting) && tiles.slice(8).every((t) => t.waiting));
  const covers = new Set(cards.map(coverOf));
  const jobOf = new Map(jobs.flatMap((j) => j.photos.map((p) => [p.slug, j.id])));
  const noLead = new Set(JSON.parse(read('data/photo-flags.json')).noLead);
  const at = tiles.slice(0, 8).map((t) => { assert.ok(!covers.has(t.slug), `${t.slug} is a wall cover`); assert.ok(!noLead.has(t.slug)); return rows.findIndex((r) => r.id === jobOf.get(t.slug)); });
  assert.ok(at.every((i) => i >= 0), 'each of the first 8 belongs to a job');
  assert.deepEqual(at, [...at].sort((a, b) => a - b), 'newest job first'); assert.equal(new Set(at).size, 8, 'one photo per job');
  assert.equal(new Set(tiles.map((t) => t.slug)).size, tiles.length, 'every photo once');
  assert.ok(covers.size === cards.length && [...covers].every((s) => tiles.some((t) => t.slug === s)), 'the covers are still in the grid, further down');
  assert.match(html, new RegExp(`<div class="gallery-end"><button type="button" class="btn btn-2" data-more>Show all ${tiles.length} photos</button></div>`));
  assert.match(css, /\.pj-photos \.gallery > li\[hidden="until-found"\] \{ position: absolute; \}/);
  assert.match(html, /<noscript><style>\.gallery > li\[hidden\] \{ position: static; content-visibility: visible; \}/, 'without scripts every photo shows');
});

test('H12 images: only the first three wall covers load at once; everything below is lazy; every image has its width and height', () => {
  const imgs = (h) => [...h.matchAll(/<img [^>]*>/g)].map((m) => m[0]);
  const w = imgs(wall), g = imgs(grid);
  assert.equal(w.length, cards.length); assert.equal(g.length, tiles.length);
  assert.ok(w.slice(0, 3).every((i) => !i.includes('loading="lazy"')) && w[0].includes('fetchpriority="high"'));
  assert.ok(w.slice(3).every((i) => i.includes('loading="lazy"')) && g.every((i) => i.includes('loading="lazy"')));
  for (const i of [...w, ...g]) assert.match(i, / width="\d+" height="\d+"/);
});

test('H12 content-visibility: on the photo grid and the wall cards below the first row, with a size; never on an anchor target', () => {
  assert.match(css, /\.jobwall > li:nth-child\(n\+4\) \{ content-visibility: auto; contain-intrinsic-size: auto [\d.]+rem;/);
  assert.match(css, /\.pj-photos \.gallery \{ content-visibility: auto; contain-intrinsic-size: auto [\d.]+rem; overflow-clip-margin: 10px; \}/);
  assert.equal((css.match(/content-visibility: auto/g) || []).length, 2, 'nowhere else in this file (job pages have none: r8 G12)');
  assert.ok(!/ id="/.test(wall) && !/ id="/.test(grid), 'no id inside either list: jump links land on the sections');
  for (const id of ['jobs', 'photos']) assert.equal((html.match(new RegExp(` id="${id}"`, 'g')) || []).length, 1);
  assert.match(html, /<section class="sec pj-jobs" id="jobs"/); assert.match(html, /<section class="sec tint pj-photos" id="photos"/);
  assert.match(html, /<a class="arrow-link" href="#photos">Skip to all photos<\/a>/, 'jump link from the wall head to the grid');
});

test('H12 captions: one pattern, the name then "Phase N" (the job pages\' words); no inferred "Finished" / "In progress", no per-tile photo count', () => {
  for (const t of tiles) assert.match(t.html, /<figcaption title="[^"]+"><span class="tag"><span class="cap-n">[^<]+<\/span><span class="cap-name">(Phase [1-7]|Maintenance|Facility|Team|)<\/span><\/span><\/figcaption>/, t.slug);
  assert.ok(tiles.filter((t) => /cap-name">Phase [1-7]</.test(t.html)).length > 100);
  assert.doesNotMatch(grid, /In progress|· Finished|\d+ photos?</);
  assert.match(read('public/projects/ross-sunnyside-ny.html'), /<figcaption><span>(<span class="nobr">)?Phase 5</);
});

test('H12 / scan S24: built pages from fill-photos carry no default focal point inline', () => {
  for (const p of ['public/projects.html', 'public/index.html', 'public/news.html']) assert.equal((read(p).match(/--fx:50(\.0)?%;--fy:50(\.0)?%/g) || []).length, 0, p);
});

test('H6: the Projects closer is the A3 action band (h2, one button, one text link); the self-quote is gone', () => {
  const m = html.match(/<section class="sec dark closer" aria-labelledby="close-h"><div class="wrap closer-in"><h2 id="close-h">((?:[^<]|<span class="nobr">|<\/span>)+)<\/h2><p class="closer-act"><a class="btn" href="\/request-a-bid\.html">Request a bid<\/a> <a class="arrow-link" href="\/tour\.html">([^<]+)<\/a><\/p><\/div><\/section>\s*<\/main>/);
  assert.ok(m, 'A3 closer markup, last band of main');
  assert.ok(!/^The /.test(m[1]));
  assert.ok(!/blockquote|<cite|pull-quote|closer-quote|big box retail specialist/.test(main));
  assert.equal((main.match(/<h2[ >]/g) || []).length, 3, 'Jobs, All photos, the closer');
});

test('add-on, B3 note: the Home lead job card asks for a two-column image; the other cards keep the column size', () => {
  const home = [...read('public/index.html').matchAll(/<li class="jobcard">[\s\S]*?<\/li>/g)].map((m) => m[0]);
  assert.ok(home.length >= 4);
  assert.match(home[0], /sizes="\(min-width: 1100px\) clamp\(806px, 41\.5vw, 1061px\), 100vw"/);
  for (const c of home.slice(1)) assert.match(c, /sizes="\(min-width: 1100px\) clamp\(\d+px, [\d.]+vw, \d+px\), \(min-width: 640px\) [\d.]+vw, [\d.]+vw"/);
});

test('add-on, D8: a news photo wider than its 4:3 card asks for a wider file; the News page uses 96 px rows on phones', () => {
  const news = read('public/news.html');
  const wide = news.match(/<li class="ncard"[^>]*>(?:(?!<\/li>)[\s\S])*?job-anchor-bridgeville-pa-p5-1-(?:(?!<\/li>)[\s\S])*?<\/li>/);
  assert.ok(wide, 'the 16:9 Sierra photo card');
  assert.match(wide[0], /sizes="\(min-width: 1100px\) clamp\(512px, 26\.4vw, 674px\), \(min-width: 640px\) 61\.3vw, clamp\(128px, 6\.6vw, 169px\)"/);
  assert.ok([...news.matchAll(/<li class="ncard[^>]*>[\s\S]*?sizes="([^"]+)"/g)].every((m) => /\(\d+px, [\d.]+vw, \d+px\)$/.test(m[1])), 'every News page card: a px size below 640');
  const phone = css.match(/@media \(max-width: 639px\) \{[^\n]*\n(\s+\.n-sec[^\n]*\n)+\}/)[0];
  assert.match(phone, /\.n-sec \.ncard \{ display: grid; grid-template-columns: 96px minmax\(0, 1fr\);/);
  assert.match(phone, /\.n-sec \.ncard-img \{ grid-row: 1 \/ span 2; aspect-ratio: 1; \}/);
});

test('add-on, device review D14: the old news dots and the Projects chips are gone from the built pages', () => {
  assert.ok(!read('public/index.html').includes('reels-dots'));
  assert.ok(!html.includes('class="chip"'));
  assert.match(read('public/css/site.css'), /\.chip \{ min-height: var\(--tap\); min-width: var\(--tap\);/, 'News type chips: 48 px both ways');
});
