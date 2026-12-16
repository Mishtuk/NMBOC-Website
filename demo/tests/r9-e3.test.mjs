// r9 order E3 (track E): H1 News page, Home news row markup, H2 news post pages, H22 slideshows (E part), and the Projects
// console TypeError found by check-site (projects.js ran on a page whose filter row was not filled in yet).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { newsEntries, readData, ownImage } from '../tools/seo-lib.mjs';
import { buildModels, renderNewsItemPage, renderNewsPage, NEWS_FIRST, PUBLIC } from '../tools/seo-pages.mjs';

const read = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');
const media = readData('media.json');
const rows = newsEntries(readData('news.json'));
const news = read('news.html');
const main = (h) => h.slice(h.indexOf('<main'), h.indexOf('</main>'));

test('H1: News opens on "Project updates" cards, then "More news" text rows (r9 R18); every post exactly once, none added', () => {
  const m = main(news);
  const h2 = [...m.matchAll(/<h2 id="([^"]+)"[^>]*>([^<]*)</g)].map((x) => x[2]);
  assert.deepEqual(h2.slice(0, 2), ['Project updates', 'More news']);
  const cards = [...m.matchAll(/<li class="ncard[^"]*" data-type="(\w+)"/g)].map((x) => x[1]);
  const text = [...m.matchAll(/<li data-type="(\w+)"><time/g)].map((x) => x[1]);
  assert.equal(cards.length + text.length, rows.length, 'count equals the news data');
  assert.ok(cards.every((t) => t === 'project'), 'cards are Project posts');
  assert.equal(cards.length, rows.filter((r) => r.type === 'project' && ownImage(r, media)).length);
  assert.equal(text.filter((t) => t !== 'project').length, rows.filter((r) => r.type !== 'project').length);
  const links = [...m.matchAll(/<a href="\/(news\/[^"]+)">/g)].map((x) => x[1]);
  assert.deepEqual([...links].sort(), rows.map((r) => r.path).sort(), 'each post links its own page once');
  assert.ok(m.indexOf('id="n-proj"') < m.indexOf('id="n-co"'));
});

test('H1: first 12 cards shown, the rest hidden="until-found" behind a real 48 px "Show all N project updates" button and a polite count', () => {
  const cards = [...news.matchAll(/<li class="ncard[^"]*"[^>]*>/g)].map((x) => x[0]);
  assert.ok(cards.length > NEWS_FIRST && NEWS_FIRST === 12);
  cards.forEach((c, i) => assert.equal(c.includes('hidden="until-found"'), i >= 12, `card ${i + 1}`));
  assert.match(news, new RegExp(`<button type="button" class="btn btn-2" data-show-more>Show all ${cards.length} project updates</button>`));
  assert.match(news, new RegExp(`<p class="fcount" data-more-count aria-live="polite">Showing 12 of ${cards.length} project updates</p>`));
  const js = fs.readFileSync(path.join(PUBLIC, 'js', 'news.js'), 'utf8');
  assert.match(js, /querySelector\('a'\)\?\.focus\(\)/, 'focus moves to the first new card');
  assert.match(js, /beforematch/, 'find-in-page reveals them all');
  assert.match(fs.readFileSync(path.join(PUBLIC, 'css', 'site.css'), 'utf8'), /\.btn\s*\{[^}]*min-height:\s*(48px|var\(--tap\))/, '.btn is 48 px');
});

test('H1: a card shows only its own post\'s picture; a square one is .ncard--sq; no play glyph, View post, description, gradient', () => {
  for (const [, slug, href] of news.matchAll(/<li class="ncard[^"]*"[^>]*><div class="ncard-img"[^>]*><picture><source[^>]*><img src="\/media\/([\w-]+?)-\d+\.webp"[\s\S]*?<a href="\/([^"]+)">/g)) {
    const post = rows.find((r) => r.path === href);
    assert.equal(ownImage(post, media)?.slug, slug, `${href}: own picture`);
  }
  for (const [, cls, slug] of news.matchAll(/<li class="(ncard[^"]*)"[^>]*><div class="ncard-img"[^>]*><picture><source[^>]*><img src="\/media\/([\w-]+?)-\d+\.webp"/g)) {
    const e = media.find((x) => x.slug === slug);
    assert.equal(cls.includes('ncard--sq'), Math.abs(e.width / e.height - 1) < 0.05 || e.category === 'news', slug);   // square, or a post cover (often a graphic): whole
  }
  const m = main(news);
  for (const bad of [/View post/, /play/i, /reel/, /gradient/, /class="ncard-d/]) assert.doesNotMatch(m, bad);
  assert.equal((m.match(/<p class="ncard-meta"><time datetime="\d{4}-\d\d-\d\d">[A-Z][a-z]+ \d{1,2}, \d{4}<\/time> · Project update<\/p>/g) || []).length,
    (m.match(/class="ncard[ "]/g) || []).length);
});

test('H1: a Project post with no own picture becomes a text row (fixture); company rows carry date, type and title link only', () => {
  const models = buildModels();
  const items = [{ date: '2026-11-02', type: 'project', title: 'No picture job', text: 't', url: 'https://www.instagram.com/nmboc_/p/QQ/', job: null, image: 'comp-floor-glass' },
    { date: '2026-11-01', type: 'team', title: 'Team <b>day</b>', text: 't', url: 'https://www.instagram.com/nmboc_/p/QR/', job: null, image: null }];
  const html = renderNewsPage({ ...models.news, items }, models);
  assert.doesNotMatch(html, /class="ncard/);
  assert.match(html, /<li data-type="project"><time datetime="2026-11-02">Nov 2<\/time><span class="nl-type status">Project update<\/span><a href="\/news\/no-picture-job.html">No picture job<\/a><\/li>/);
  assert.match(html, /<h3 class="nl-m">November 2026<\/h3>/);
  assert.ok(html.includes('Team &#60;b&#62;day') && !html.includes('<b>day'));
});

test('Home row: [[news n=8 row]] emits the H1 card markup (B4 lays it out)', () => {
  const home = read('index.html');
  const at = home.indexOf('<ul class="ncards">');
  assert.ok(at > 0 && home.indexOf('id="news-h"') < at);
  const row = home.slice(at, home.indexOf('</ul>', at));
  assert.equal((row.match(/<li class="ncard/g) || []).length, 8);
  assert.doesNotMatch(row, /View post|reel/);
});

test('H2: news post pages: "More news" with Newer / Older, same-type links, no facts row, no "Before and after", A3 pair; square graphic whole', () => {
  const models = buildModels();
  for (const m of models.newsItems) {
    const html = read(m.path);
    assert.doesNotMatch(html, /<h2[^>]*>Before and after/, m.path);
    assert.doesNotMatch(html, /class="facts/, m.path);
    assert.match(html, /<h2 id="ni-more">More news<span class="vh">/);
    if (m.newer) assert.ok(html.includes(`<span class="label">Newer</span> <a class="arrow-link" href="/${m.newer.path}">`), m.path);
    if (m.older) assert.ok(html.includes(`<span class="label">Older</span> <a class="arrow-link" href="/${m.older.path}">`), m.path);
    const pair = m.type === 'hiring' ? '<a class="btn" href="/careers.html#roles-h">See open roles</a><a class="btn btn-2" href="/news.html">All news</a>'   // r10: a hiring post leads to Careers
      : '<a class="btn" href="/news.html">All news</a><a class="btn btn-2" href="/projects.html">All projects</a>';
    assert.ok(html.includes(`<nav class="next2" aria-labelledby="ni-next"><div class="wrap"><h2 id="ni-next">Where to next?</h2><p class="actions">${pair}</p></div></nav>`), m.path);   // r9 R2: two buttons, as every other "Where to next?"
    assert.doesNotMatch(html, /class="wrap next-pair/);
    if (m.photo) assert.equal(m.photo.slug, ownImage(rows.find((r) => r.path === m.path), media).slug, 'own picture only');
    if (m.photo?.square) assert.match(html, /<div class="offset-fig ni-sq"><div class="frame" style="--ratio:1\/1;/);
    if (m.photo && !m.photo.square) assert.doesNotMatch(html, /ni-sq/);
    // CQ2-1: "More ... posts" = same type, same job first then nearest date, at most 3, never the Newer or Older link
    const at = html.indexOf('<h3 class="ni-same">'), sameLinks = at < 0 ? [] : [...html.slice(at, html.indexOf('</ul>', at)).matchAll(/<li><a class="arrow-link" href="\/([^"]+)">/g)].map((x) => x[1]);
    assert.ok(sameLinks.length <= 3, m.path);
    for (const p of sameLinks) {
      assert.equal(rows.find((r) => r.path === p)?.type, m.type, `${m.path} -> ${p}`);
      assert.ok(p !== m.newer?.path && p !== m.older?.path && p !== m.path, `${m.path} -> ${p}`);
    }
  }
  const sq = models.newsItems.filter((m) => m.photo?.square);
  assert.ok(sq.length >= 1, 'square graphics exist to test');   // R1: the 9/11 recap and Somers May 27 posts became text-only, 1 square photo post left
  assert.match(fs.readFileSync(path.join(PUBLIC, 'css', 'seo-pages.css'), 'utf8'), /\.offset > \.offset-fig\.ni-sq \{ margin-inline: 0; \}[\s\S]*\.ni-sq \.frame img \{ object-fit: contain; \}/);
});

test('H2: a post that names a job with a page shows the G5 job card under "See this job"', () => {
  const models = buildModels();
  const withJob = models.newsItems.filter((m) => m.job);
  assert.ok(withJob.length >= 3);
  for (const m of withJob) {
    const html = read(m.path);
    assert.match(html, /<h2 id="ni-job">See this job<span class="vh">/, m.path);
    const sec = html.slice(html.indexOf('id="ni-job"'), html.indexOf('id="ni-more"'));
    assert.match(sec, /<li class="jobcard">[\s\S]*<p class="pl-row"><span class="pl" role="img"/);
    assert.ok(sec.includes(`href="/${m.job.path}"`));
  }
  const none = models.newsItems.find((m) => !m.job);
  assert.doesNotMatch(renderNewsItemPage(none, models), /ni-job/);
});

test('H2: below 640 the current crumb and its separator are hidden on pages with 3+ crumbs (news post, job, brand, state)', () => {
  const css = fs.readFileSync(path.join(PUBLIC, 'css', 'seo-pages.css'), 'utf8');
  assert.match(css, /@media \(max-width: 639px\) \{ \.crumbs li:nth-child\(n\+3\)\[aria-current\] \{ display: none; \} \}/);
  assert.match(css, /\.crumbs li \+ li::before/, 'the separator is drawn by the current li itself, so it goes with it');
  for (const dir of ['news', 'projects', 'brands', 'where-we-build']) {
    const f = fs.readdirSync(path.join(PUBLIC, dir)).find((x) => x.endsWith('.html'));
    assert.match(read(`${dir}/${f}`), /<nav class="crumbs" aria-label="Breadcrumb"><ol><li>.*?<\/li><li>.*?<\/li><li aria-current="page">/, dir);
  }
});

test('news.json image ties: the post\'s own picture or null; never a stand-in', () => {
  for (const n of readData('news.json')) if (n.image !== null && !n.graphic) assert.ok(ownImage(n, media), `${n.title}: ${n.image}`);
  for (const code of ['DaN5iXKDlX6', 'DVtm3BHDlON']) assert.equal(readData('news.json').find((n) => n.url.includes(code)).image, null, 'a video still with a play glyph is no picture');
  const proj = news.slice(news.indexOf('id="n-proj"'), news.indexOf('id="n-co"')), list = news.slice(news.indexOf('id="n-co"'));
  assert.doesNotMatch(proj, /<li data-type=/, 'r9 R18: nothing sits between the Show all button and the next heading');
  assert.match(list, /<h3 class="nl-m">March 2026<\/h3><ul class="nlist">[\s\S]*?<li data-type="project"><time datetime="2026-03-10">Mar 10<\/time><span class="nl-type status">Project update<\/span><a href="\/news\/new-ross-store-opens-in-lake-grove-ny.html">/, 'a Project post with no own picture is a row in its month');
});

// ---- H22 slides (E part): drive slides.js with a tiny fake DOM; record every timer it sets ----
async function slideshow(reduce, count = 1) {
  const timers = [], fns = [], obs = [];
  const el = (extra = {}) => ({ hidden: false, dataset: {}, style: { setProperty() {}, transform: '' }, classList: { add() {}, remove() {}, toggle() {} },
    addEventListener() {}, setAttribute() {}, toggleAttribute() {}, querySelector: () => null, querySelectorAll: () => [], ...extra });
  const mk = () => { const slides = [el({ dataset: { slug: 'a' } }), el({ dataset: { slug: 'b' } })];
    return el({ dataset: { play: 'loop' }, closest: () => null, matches: () => false, getClientRects: () => [1],
      querySelector: (q) => (q === '.slides-vp' || q === '.slides-track' ? el() : null), querySelectorAll: (q) => (q.includes('.slide') ? slides : []) }); };
  const roots = Array.from({ length: count }, mk);
  const g = globalThis, saved = { document: g.document, matchMedia: g.matchMedia, IntersectionObserver: g.IntersectionObserver, setTimeout: g.setTimeout, clearTimeout: g.clearTimeout };
  g.document = { hidden: false, addEventListener() {}, querySelectorAll: (q) => (q === '[data-slides]' ? roots : []) };
  g.matchMedia = () => ({ matches: reduce, addEventListener() {} });
  g.IntersectionObserver = class { constructor(cb) { obs.push(cb); } observe() {} };
  g.setTimeout = (fn, ms) => { timers.push(ms); fns.push(fn); return timers.length; };
  g.clearTimeout = () => {};
  await import(`../public/js/slides.js?${reduce}-${Math.random()}`);
  // obs[0] = "near" (warms the next photos), obs[1] = "seen" (on screen, threshold 0.5)
  return { timers, fire: (i) => fns[i](), seen: (v, i = 0) => obs[1]([{ target: roots[i], isIntersecting: v }]), restore: () => Object.assign(g, saved) };
}

test('H22: a loop never advances under reduced motion, even on screen', async () => {
  const s = await slideshow(true);
  try { s.seen(true); assert.deepEqual(s.timers, []); } finally { s.restore(); }
});

test('H22: a loop runs only while on screen; first change after 6.5 s; crossfade unchanged', async () => {
  const s = await slideshow(false);
  try {
    assert.deepEqual(s.timers, [], 'nothing scheduled before it is seen');
    s.seen(false); assert.deepEqual(s.timers, [], 'off screen: no timer');
    s.seen(true); assert.deepEqual(s.timers, [6500], 'on screen: one change in 6.5 s');
  } finally { s.restore(); }
  assert.match(fs.readFileSync(path.join(PUBLIC, 'js', 'slides-core.js'), 'utf8'), /LOOP_MS = 6500;[\s\S]*LOOP_FADE_MS = 1200;/);
});

test('Cycling photos: two tiles that come back on screen together restart on their own staggered delays, never in step', async () => {
  const s = await slideshow(false, 2);
  try {
    s.seen(true, 0); s.seen(true, 1);
    assert.deepEqual(s.timers, [6500, 7800], 'first changes 1.3 s apart');
    s.fire(0); s.fire(1);
    assert.deepEqual(s.timers.slice(2), [6500, 6500], 'then every 6.5 s');
    s.seen(false, 0); s.seen(false, 1); s.seen(true, 0); s.seen(true, 1);
    assert.deepEqual(s.timers.slice(-2), [6500, 7800], 'back on screen: the stagger again, not both at 6.5 s');
  } finally { s.restore(); }
});

test('H22: no slideshow in the Home hero stage or intro (the phase cards below it cycle their photos: owner 2026-12-12)', () => {
  const home = read('index.html');
  const hero = home.slice(home.indexOf('<main'), home.indexOf('class="build__track"'));
  assert.ok(hero.length > 1000);
  assert.doesNotMatch(hero, /data-slides|data-play/);
});

// ---- Projects: check-site saw "TypeError: Cannot set properties of null (setting 'textContent')" ----
// Cause: since E2 the photo count lives in the generated filter row ([[gallery-filters]]). build.mjs writes projects.html first with
// the marker unfilled (stamp, then fill-photos), so a page load during a build had no [data-count] and projects.js threw at load.
test('Projects: projects.js loads without error when the filter row is not on the page (no [data-count])', async () => {
  const el = () => ({ hidden: false, textContent: '', dataset: {}, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [] });
  const g = globalThis, saved = { document: g.document, matchMedia: g.matchMedia, addEventListener: g.addEventListener, history: g.history, location: g.location };
  g.document = { querySelector: (s) => (s === '[data-count]' || s === '[data-clear]' ? null : el()), querySelectorAll: () => [] };
  g.matchMedia = () => ({ matches: false, addEventListener() {} });
  g.addEventListener = () => {};
  g.history = { pushState() {}, replaceState() {} };
  g.location = { hash: '', search: '', pathname: '/projects.html' };
  try { await assert.doesNotReject(import(`../public/js/projects.js?nocount-${Math.random()}`)); } finally { Object.assign(g, saved); }
});

// ---- r9 fix pass, track E (review-1 R2): graphic posts show no picture anywhere ----
test('R2: a post marked graphic (logo or collage, stored cut) has no picture on News, Home or its own page', () => {
  const g = readData('news.json').filter((n) => n.graphic);
  assert.ok(g.length >= 7, 'the photo editor\'s list is in the data');
  const home = read('index.html');
  for (const n of g) {
    assert.equal(ownImage(n, media), null, n.title);
    const page = read(rows.find((r) => r.url === n.url).path);
    assert.ok(!page.includes(`/media/${n.image}-`), `${n.title}: own page`);
    assert.ok(!news.includes(`/media/${n.image}-`) && !home.includes(`/media/${n.image}-`), `${n.title}: News and Home`);
  }
  assert.match(fs.readFileSync(path.join(PUBLIC, 'css', 'seo-pages.css'), 'utf8'), /\.ni-head \.offset-fig \{ margin-top: var\(--s-5\); \}/, 'a picture that stays never touches the header');
});

test('CQ2-1: posts about one job link each other (same job first, then nearest date)', () => {
  const link = (from, to) => assert.ok(read(`news/${from}.html`).includes(`href="/news/${to}.html"`), `${from} -> ${to}`);
  link('ross-project-in-somers-point-nj-may-8-2026', 'ross-project-in-somers-point-nj-may-27-2026');
  link('new-ross-store-opens-in-lake-grove-ny', 'ross-project-in-lake-grove-ny');
});
