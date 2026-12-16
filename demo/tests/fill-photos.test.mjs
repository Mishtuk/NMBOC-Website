import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fillPhotos, loadMedia, parseMarker, areasTable, coverSizes } from '../tools/fill-photos.mjs';

function site(files, media) {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'fp-'));
  const root = path.join(base, 'public');   // media.json lives beside public/, never inside it
  fs.mkdirSync(path.join(root, 'media'), { recursive: true });
  fs.mkdirSync(path.join(base, 'data'));
  for (const f of files) fs.writeFileSync(path.join(root, 'media', f), 'x');
  if (media !== undefined) fs.writeFileSync(path.join(base, 'data', 'media.json'), JSON.stringify(media));
  return root;
}
const tour = { buildings: [{ id: 'A', name: 'Anchor store' }], phases: [{}, {}, {}, { title: 'Close-in and finishes' }] };
const all = (s) => [480, 960, 1600].map((w) => `${s}-${w}.webp`);

test('marker attributes parse, quoted values included', () => {
  assert.deepEqual(parseMarker(' cat=buildout n=2 ratio=4/3 caption="Phase 4 · Finishes" first'), { cat: 'buildout', n: '2', ratio: '4/3', caption: 'Phase 4 · Finishes', first: true });
});

test('no media.json: 3D still when a model exists, else an empty frame', () => {
  const root = site(all('model-a-4'));
  assert.deepEqual(loadMedia(root), []);
  const still = fillPhotos('[[photo cat=buildout model=a-4]]', { root, tour });
  assert.match(still, /<img src="\/media\/model-a-4-960\.webp" alt="3D model of the anchor store at phase 4, close-in and finishes"/);
  assert.match(still, /<figcaption>3D model<\/figcaption>/);
  assert.match(still, /480w, \/media\/model-a-4-960\.webp 960w, \/media\/model-a-4-1600\.webp 1600w/);
  const empty = fillPhotos('[[photo cat=team ratio=16/9]]', { root, tour });
  assert.match(empty, /class="frame is-empty" style="--ratio:16\/9"/);
  assert.match(empty, /Photo to come/);
});

test('media.json as an array: picks the nth match of category and phase, focal point, lazy vs first', () => {
  const root = site([...all('p1'), ...all('p2')], [
    { slug: 'p1', category: 'buildout', phase: 4, width: 2000, height: 1500, alt: 'First', focal: { x: 0.25, y: 0.75 } },
    { slug: 'p2', category: 'buildout', phase: 5, width: 2000, height: 1500, alt: 'Second' },
  ]);
  const a = fillPhotos('[[photo cat=buildout n=2]]', { root, tour });
  assert.match(a, /alt="Second"/);
  assert.match(a, /loading="lazy"/);
  const b = fillPhotos('[[photo cat=buildout phase=4 first]]', { root, tour });
  assert.match(b, /alt="First"/);
  assert.match(b, /fetchpriority="high"/);
  assert.doesNotMatch(b, /loading="lazy"/);
  assert.match(b, /--fx:25\.0%;--fy:75\.0%/);
});

test('media.json as an object keyed by slug works; a small source lists only variants it can fill', () => {
  const root = site(all('tiny'), { tiny: { category: 'team', width: 480, height: 640, alt: 'Crew' } });
  const html = fillPhotos('[[photo cat=team]]', { root, tour });
  assert.match(html, /srcset="\/media\/tiny-480\.webp 480w"/);
  assert.doesNotMatch(html, /960w/);
});

test('a photo whose files are missing is skipped, not linked', () => {
  const root = site([], [{ slug: 'ghost', category: 'team', alt: 'x' }]);
  assert.match(fillPhotos('[[photo cat=team]]', { root, tour }), /is-empty/);
});

test('alt text is escaped and a path-like slug in media.json is ignored', () => {
  const root = site(all('ok'), [{ slug: 'ok', category: 'team', width: 2000, height: 1000, alt: '"><script>alert(1)</script>' }, { slug: '../evil', category: 'team', alt: 'no' }]);
  const html = fillPhotos('[[photo cat=team]]', { root, tour });
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /alt="&#34;&#62;&#60;script&#62;/);
  assert.equal(loadMedia(root).length, 1);
});

test('a bad ratio or model value falls back safely', () => {
  const root = site([]);
  const html = fillPhotos('[[photo ratio="4/3;background:red" model=../x]]', { root, tour });
  assert.match(html, /--ratio:4\/3"/);
  assert.match(html, /is-empty/);
});

test('slug picks one photo; bare returns only the picture (a page frame wraps it)', () => {
  const root = site([...all('p1'), ...all('p2')], [
    { slug: 'p1', category: 'completed', phase: 6, width: 2000, height: 1500, alt: 'First' },
    { slug: 'p2', category: 'completed', phase: 6, width: 2000, height: 1500, alt: 'Second' },
  ]);
  const one = fillPhotos('[[photo slug=p2 bare first]]', { root, tour });
  assert.match(one, /^<picture>.*alt="Second".*fetchpriority="high"/);
  assert.doesNotMatch(one, /<figure|<figcaption|class="frame/);
  assert.match(fillPhotos('[[photo slug=p1 cat=completed phase=6]]', { root, tour }), /alt="First"/);
  assert.match(fillPhotos('[[photo slug=nope bare]]', { root, tour }), /is-empty/);   // bare only applies to a real photo
});

const tour2 = { ...tour, phases: [{}, {}, {}, { title: 'Close-in and finishes', short: 'Close-in and finishes' }] };
const six = ['s1', 's2', 's3', 's4', 's5', 's6'];
const slideSite = () => site([...six.flatMap(all), ...all('model-a-4')], six.map((s, i) => ({ slug: s, category: 'buildout', phase: 4, width: 2000, height: 1500, alt: `Photo ${i + 1}`, focal: { x: 0.5, y: 0.25 } })));
const warns = () => { const w = []; w.warn = (m) => w.push(m); return w; };

test('slides: one image ships, the rest wait in templates, controls start hidden, captions follow the phase', () => {
  const root = slideSite(), w = warns();
  const html = fillPhotos('[[slides slugs="s1,s2,s3,s4,s5,model:a-4" ratio=4/3 caption=auto first label="Build-out photos"]]', { root, tour: tour2, warn: w.warn });
  assert.match(html, /^<figure class="fig slides slides--loop" data-slides data-play="loop"><div class="frame" style="--ratio:4\/3">/);
  assert.equal((html.match(/<template>/g) || []).length, 5);
  assert.equal((html.match(/<li class="slide is-on"/g) || []).length, 1);
  assert.match(html, /aria-label="Build-out photos"/);
  assert.match(html, /data-slug="s1" data-cap="Phase 4 · Close-in and finishes"/);
  assert.match(html, /data-slug="model-a-4" data-cap="Phase 4 · 3D model"/);
  assert.match(html, /fetchpriority="high"/);
  assert.equal((html.match(/fetchpriority/g) || []).length, 1);
  assert.match(html, /<figure class="fig slides slides--loop" data-slides data-play="loop">/, 'loop is the default');
  assert.match(html, /<div class="slides-ctl"><button type="button" class="slides-prev" aria-label="Previous photo" hidden>.*<\/button><button type="button" class="slides-play" aria-label="Pause slideshow" hidden>.*<\/button><button type="button" class="slides-next" aria-label="Next photo" hidden>/, 'one cluster: prev, pause, next');
  assert.ok(html.indexOf('slides-ctl') < html.indexOf('slides-track'), 'cluster before the slides');
  assert.doesNotMatch(html, /slides-count|slides-bar|\d \/ \d/, 'no n / N counter');
  const hov = fillPhotos('[[slides slugs="s1,s2,s3,s4" play=hover]]', { root, tour: tour2, warn: () => {} });
  assert.match(hov, /<figure class="fig slides slides--hover" data-slides data-play="hover">/);
  assert.doesNotMatch(hov, /slides-ctl|slides-prev|slides-play/, 'hover class: no controls');
  assert.match(html, /aria-label="6 of 6"/);
  assert.match(html, /<figcaption data-slides-cap>Phase 4 · Close-in/);
  assert.match(html, /draggable="false"/);
  assert.deepEqual([...w], []);
});
test('slides: a fixed caption, bare mode, cat/phase/from/n, and the few-photos rules', () => {
  const root = slideSite(), w = warns();
  const fixed = fillPhotos('[[slides cat=buildout phase=4 n=3 from=2 caption="Phase 7 · Care"]]', { root, tour, warn: w.warn });
  assert.match(fixed, /aria-label="Photos: Phase 7 · Care"/);
  assert.deepEqual([...fixed.matchAll(/data-slug="(s\d)"/g)].map((m) => m[1]), ['s2', 's3', 's4']);
  assert.match(w.join('|'), /3 slide\(s\) resolved/);
  const bare = fillPhotos('[[slides slugs="s1,s2,s3,s4,s5" bare caption=auto]]', { root, tour, warn: warns().warn });
  assert.match(bare, /^<div class="slides slides--loop slides-bare" data-slides data-play="loop">/);
  assert.doesNotMatch(bare, /<figure|<figcaption/);
  const one = fillPhotos('[[slides slugs="s1,nope" ratio=1/1]]', { root, tour, warn: warns().warn });
  assert.doesNotMatch(one, /data-slides/);
  assert.match(one, /<figure class="fig"><div class="frame" style="--ratio:1\/1;--fx/);
  assert.match(fillPhotos('[[slides slugs="zzz"]]', { root, tour, warn: warns().warn }), /is-empty/);
});
test('slides: alt text is escaped and a low-resolution photo in a wide slot is warned about', () => {
  const root = site(all('lo'), [{ slug: 'lo', category: 'buildout', width: 480, height: 640, alt: '"><b>x</b>' }]);
  const w = warns();
  const html = fillPhotos('[[slides slugs="lo" sizes="(min-width: 820px) 40vw, 100vw"]]', { root, tour, warn: w.warn });
  assert.doesNotMatch(html, /<b>x/);
  assert.match(w.join('|'), /only 480px wide but the slot is 40vw/);
});
test('brands: colour logo tiles on brands.json, names escaped, missing files skipped, link only for a brand with a page', () => {
  const root = site([]);
  fs.mkdirSync(path.join(root, 'media', 'brands-color'), { recursive: true });
  fs.mkdirSync(path.join(root, 'data'), { recursive: true });
  for (const f of ['a', 'b']) fs.writeFileSync(path.join(root, 'media', 'brands-color', f + '.webp'), 'x');
  fs.writeFileSync(path.join(root, 'data', 'brands.json'), JSON.stringify([
    { name: 'Dee "D" <b>', slug: 'a', file: 'media/brands-color/a.webp', width: 200, height: 50, url: 'https://a.example/' },
    { name: 'Icon', slug: 'b', file: 'media/brands-color/b.webp', width: 50, height: 50, nameLabel: true },
    { name: 'Ghost', slug: 'g', file: 'media/brands-color/g.webp', width: 1, height: 1 },
  ]));
  fs.writeFileSync(path.join(root, 'data', 'brand-work.json'), JSON.stringify({ b: { page: '/brands/b.html', jobs: [{}] }, a: { page: 'javascript:alert(1)', jobs: [], extras: ['x'] } }));
  const html = fillPhotos('[[brands more]]', { root, tour, warn: warns().warn });
  assert.match(html, /^<ul class="logos">/);
  assert.ok(html.includes('<button type="button" class="logo-btn" data-brand="a" aria-haspopup="dialog" aria-label="Dee &#34;D&#34; &#60;b&#62;: our work and their website"><img src="/media/brands-color/a.webp" alt="Dee &#34;D&#34; &#60;b&#62;"'));
  assert.ok(html.includes('<a class="logo-btn" href="/brands/b.html" data-brand="b" aria-label="Icon: our work"><img '));
  assert.ok(html.includes('<span class="logo-name">Icon</span></a>'));   // icon-only mark: the name shows
  assert.doesNotMatch(html, /javascript:|Ghost|<b>/);   // a bad page path never becomes a link
  assert.match(html, /and more/);
  assert.match(fillPhotos('[[brands slugs="a"]]', { root, tour, warn: warns().warn }).replace(/x/,'x'), /data-brand="a"/);
  fs.writeFileSync(path.join(root, 'data', 'brand-work.json'), '{}');
  assert.match(fillPhotos('[[brands]]', { root, tour, warn: warns().warn }), /<li><span class="logo-btn logo-plain"><img [^>]*alt="Icon"/);   // no photos: plain logo, alt kept
});


test('[[jobwall]] (r9 H12): every joblog.json row as a job card, the first one the lead; brand, state and photo categories on each; cells escaped', () => {
  const root = site([...all('a1'), ...all('a2'), ...all('b1')], [
    { slug: 'a1', category: 'construction', phase: 1, width: 2000, height: 1500, alt: 'Demo' }, { slug: 'a2', category: 'completed', phase: 6, width: 2000, height: 1500, alt: 'Open' },
    { slug: 'b1', category: 'buildout', phase: 3, width: 1500, height: 2000, alt: 'Framing' }]);
  fs.mkdirSync(path.join(root, 'data'));
  const row = (id, client, status) => ({ id, month: '2026-03', client, town: 'Ivyland', state: 'PA', status, phases: [1, 6], path: `projects/${id}.html`, name: `${client}, Ivyland, PA` });
  fs.writeFileSync(path.join(root, 'data', 'joblog.json'), JSON.stringify({ rows: [row('ja', '<img src=x onerror=1>', 'Open'), row('jb', 'Ross', ''), row('none', 'No photos', 'Open')] }));
  fs.writeFileSync(path.join(root, 'data', 'brands.json'), JSON.stringify([{ slug: 'ross-dress-for-less', name: 'Ross' }]));
  const jobs = [{ id: 'ja', town: 'Ivyland, PA', client: 'X', photos: [{ slug: 'a1', phase: 1 }, { slug: 'a2', phase: 6 }] }, { id: 'jb', town: 'Howell, NJ', client: 'Ross', photos: [{ slug: 'b1', phase: 3 }] }];
  const out = fillPhotos('[[jobwall]]', { root, jobs, warn() {} });
  const cards = out.match(/<li class="jobcard[\s\S]*?<\/li>/g);
  assert.equal(cards.length, 2, 'a job with no photo on disk gets no card');
  assert.match(out, /^<ul class="jobcards jobwall"><li class="jobcard jw-lead sig" data-state="pa" data-cats="construction completed">/);
  assert.match(cards[1], /^<li class="jobcard" data-brand="ross-dress-for-less" data-state="nj" data-cats="buildout">/);
  assert.match(cards[0], /src="\/media\/a2-960\.webp"/, 'cover = the latest-phase photo');
  assert.match(cards[0], /fetchpriority="high"/); assert.doesNotMatch(cards[0], /loading="lazy"/);
  assert.ok(!out.includes('<img src=x') && out.includes('&#60;img'));
  assert.match(cards[0], /<time class="status" datetime="2026-03">Mar 2026<\/time> &middot; Open<\/p>/);
  assert.match(cards[1], /<time class="status" datetime="2026-03">Mar 2026<\/time><\/p>/, 'no status stated: the date alone');
  assert.match(cards[1], /<h3><a href="\/projects\/jb\.html">Ross, Ivyland,&nbsp;PA/);
  assert.doesNotMatch(out, /--fx:50\.0%/);
});

test('[[news]] (r9 H1 card): newest posts with their OWN picture, escaped, title links to the post page; no stand-in, no View post', () => {
  const own = (slug, code, w = 1440, h = 1080) => ({ slug, width: w, height: h, sourcePage: code, alt: 'Alt ' + slug, focal: { x: 0.5, y: 0.5 } });
  const root = site([...all('p-a'), ...all('p-b'), ...all('sq-c'), ...all('stand-in')], [own('p-a', 'A'), own('p-b', 'B'), own('sq-c', 'C', 1100, 1100), own('stand-in', 'ZZ')]);
  fs.writeFileSync(path.join(root, '..', 'data', 'news.json'), JSON.stringify([
    { date: '2026-11-01', type: 'project', title: 'Old <script>', text: 'x', url: 'https://www.instagram.com/nmboc_/p/A/', job: null, image: 'p-a' },
    { date: '2026-11-30', type: 'event', title: 'New', text: 'y', url: 'https://www.instagram.com/nmboc_/p/B/', job: null, image: 'p-b' },
    { date: '2026-11-20', type: 'event', title: 'Square', text: 'y', url: 'https://www.instagram.com/nmboc_/p/C/', job: null, image: 'sq-c' },
    { date: '2026-11-25', type: 'team', title: 'Stand-in', text: 'y', url: 'https://www.instagram.com/nmboc_/p/D/', job: null, image: 'stand-in' },
    { date: '2026-11-26', type: 'team', title: 'No image', text: 'y', url: 'https://www.instagram.com/nmboc_/p/E/', job: null, image: null },
    { date: '2026-12-01', type: 'event', title: 'Evil', text: 'z', url: 'javascript:alert(1)', job: null, image: 'p-b' },
  ]));
  const out = fillPhotos('[[news n=3]]', { root, warn() {} });
  assert.match(out, /^<ul class="ncards"><li class="ncard" data-type="event"><div class="ncard-img"/);
  assert.deepEqual([...out.matchAll(/<h3 class="ncard-t"><a href="([^"]*)">([^<]*)<\/a><\/h3>/g)].map((m) => [m[1], m[2]]),
    [['/news/new.html', 'New'], ['/news/square.html', 'Square'], ['/news/old-script.html', 'Old &#60;script&#62;']]);
  assert.match(out, /<p class="ncard-meta"><time datetime="2026-11-01">November 1, 2026<\/time> · Project update<\/p>/);
  assert.equal((out.match(/class="ncard ncard--sq"/g) || []).length, 1, 'a square picture is never cropped');
  assert.ok(!/stand-in|Stand-in|No image|Evil|javascript:|<script>|View post|reel/.test(out), 'no stand-in picture, no post without its own picture, no bad link');
});

test('[[news n=8 row]] (H1 markup for B4): the same cards; a post whose picture is already on the page is left out, never given another', () => {
  const own = (slug, code) => ({ slug, width: 1440, height: 1080, sourcePage: code, alt: 'Alt ' + slug });
  const root = site([...all('p-0'), ...all('p-1'), ...all('p-2')], [own('p-0', 'P0'), own('p-1', 'P1'), own('p-2', 'P2')]);
  fs.writeFileSync(path.join(root, '..', 'data', 'news.json'), JSON.stringify([0, 1, 2].map((i) => (
    { date: `2026-11-0${i + 1}`, type: 'project', title: i === 2 ? '<b>x</b>' : `Post ${i}`, text: 'y', url: `https://www.instagram.com/nmboc_/p/P${i}/`, job: null, image: `p-${i}` }))));
  const out = fillPhotos('[[photo slug=p-1]]\n[[news n=8 row]]', { root, warn() {} });
  const row = out.slice(out.indexOf('<ul class="ncards">'));
  assert.deepEqual([...row.matchAll(/data-type="project"><div class="ncard-img"[^>]*><picture><source[^>]*><img src="\/media\/([\w-]+)-960/g)].map((m) => m[1]), ['p-2', 'p-0']);
  assert.ok(!row.includes('<b>x') && row.includes('&#60;b&#62;'));
  assert.doesNotMatch(row, /data-reels|aria-roledescription|reel/);
});

test('[[areas]] table: state link only where a page exists, every cell escaped', () => {
  const out = areasTable([{ abbr: 'NJ', name: 'New Jersey', path: 'where-we-build/new-jersey.html', count: 5, towns: ['Howell', '<b>x</b>'] }, { abbr: 'DE', name: '', path: null, count: 1, towns: ['Dover'] }]);
  assert.match(out, /<a href="\/where-we-build\/new-jersey\.html">New Jersey<span class="vh"> jobs<\/span><\/a>/);
  assert.ok(!out.includes('<b>x') && out.includes('&#60;b&#62;'));
  assert.equal((out.match(/<a /g) || []).length, 1);
  assert.match(out, /<th scope="col">State<\/th><th scope="col">Jobs<\/th><th scope="col">Towns<\/th>/);
});

test('[[gallery]] (r9 H12): one caption pattern, the name on line 1 and "Phase N" on line 2 as on job pages; no inferred stage; every tile lazy with its size', () => {
  const root = site([...all('m1'), ...all('c1'), ...all('b1')], [
    { slug: 'm1', category: 'maintenance', width: 2000, height: 1500, alt: 'Repair' },
    { slug: 'c1', category: 'completed', phase: 6, width: 2000, height: 1500, alt: 'Store' },
    { slug: 'b1', category: 'buildout', phase: 3, width: 2000, height: 1500, alt: 'Framing' },
  ]);
  const html = fillPhotos('[[gallery]]', { root, tour, jobs: [{ id: 'j', town: 'Howell, NJ', client: 'Ross', photos: [{ slug: 'b1', phase: 3 }] }] });
  const card = (s) => html.split('</li>').find((c) => c.includes(`data-slug="${s}"`));
  assert.match(card('b1'), /<span class="cap-n">Ross, Howell, NJ<\/span><span class="cap-name">Phase 3<\/span>/);
  assert.match(card('c1'), /<span class="cap-n">Finished store<\/span><span class="cap-name">Phase 6<\/span>/);
  assert.match(card('m1'), /<span class="cap-n">Maintenance<\/span><span class="cap-name"><\/span>/, 'the kind of work is not said twice');
  assert.doesNotMatch(html, /In progress|· Finished|\d photos?</);
  assert.equal((html.match(/<img /g) || []).length, 3);
  assert.equal((html.match(/<img [^>]*width="2000" height="1500"[^>]*loading="lazy"/g) || []).length, 3);
  assert.match(card('b1'), /sizes="\(min-width: 1100px\) 389px, \(min-width: 640px\) 41\.3vw, 61\.3vw"/, 'a 4:3 photo in a square tile asks for 4/3 of the tile width (D13)');
});
test('[[gallery]] order and Show all: one photo from each of the newest jobs first (never a cover or a no-lead photo), then the jobs, then loose photos; the rest wait', () => {
  const ph = (slug, phase) => ({ slug, category: 'buildout', phase, width: 1000, height: 1000, alt: slug });
  const media = [ph('loose', 0)], files = [...all('loose')], jobs = [], rows = [];
  for (let k = 9; k >= 1; k--) {   // job j1 is the newest; listed oldest first to prove the order comes from joblog.json
    const id = `j${k}`, photos = [{ slug: `${id}-a`, phase: 2 }, { slug: `${id}-b`, phase: 5 }, { slug: `${id}-c`, phase: 4 }];
    for (const p of photos) { media.push(ph(p.slug, p.phase)); files.push(...all(p.slug)); }
    jobs.push({ id, town: 'Howell, NJ', client: 'Ross', photos });
  }
  for (let k = 1; k <= 9; k++) rows.push({ id: `j${k}`, month: '2026-01', client: 'Ross', town: 'Howell', state: 'NJ', status: '', phases: [2, 4, 5], path: `projects/j${k}.html` });
  const root = site(files, media);
  fs.mkdirSync(path.join(root, 'data'));
  fs.writeFileSync(path.join(root, 'data', 'joblog.json'), JSON.stringify({ rows }));
  fs.writeFileSync(path.join(root, '..', 'data', 'photo-flags.json'), JSON.stringify({ noLead: ['j2-c'] }));
  const html = fillPhotos('[[gallery]]|[[gallery-more]]|[[gallery-filters]]', { root, tour, jobs, warn() {} });
  const lis = [...html.matchAll(/<li data-cat="[^"]*" data-slug="([^"]+)"[^>]*?( hidden="until-found")?>/g)];
  assert.equal(lis.length, 28); assert.equal(new Set(lis.map((m) => m[1])).size, 28, 'every photo once');
  assert.deepEqual(lis.slice(0, 8).map((m) => m[1]), ['j1-c', 'j2-a', 'j3-c', 'j4-c', 'j5-c', 'j6-c', 'j7-c', 'j8-c'], 'covers (-b, phase 5) and the no-lead photo are skipped');
  assert.ok(lis.slice(0, 8).every((m) => !m[2]) && lis.slice(8).every((m) => m[2]), 'first 8 shown, the rest hidden="until-found"');
  assert.deepEqual(lis.slice(8, 11).map((m) => m[1]), ['j1-b', 'j1-a', 'j2-b'], 'then each job, newest first, latest phase first');
  assert.equal(lis[27][1], 'loose');
  assert.match(html, /<button type="button" class="btn btn-2" data-more>Show all 28 photos<\/button>/);
  assert.match(html, /aria-live="polite">Showing 9 jobs and 28 photos<\/p>/);
});
test('coverSizes (D8): a photo wider than its box asks for a wider file; conditions are left alone; a narrower photo changes nothing', () => {
  const S = '(min-width: 1100px) 24rem, (min-width: 640px) 46vw, 100vw';
  assert.equal(coverSizes(S, { width: 1600, height: 900 }, 4 / 3), '(min-width: 1100px) 32rem, (min-width: 640px) 61.3vw, 133.3vw');
  assert.equal(coverSizes(S, { width: 900, height: 1600 }, 4 / 3), S);
  assert.equal(coverSizes(S, { width: 1200, height: 900 }, 4 / 3), S);
  assert.equal(coverSizes('96px', { width: 1600, height: 900 }, 9 / 16), '303px');
  assert.equal(coverSizes(S, {}, 1), S);
});
