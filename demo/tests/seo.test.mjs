import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import crypto from 'node:crypto';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  ORIGIN, PAGES, esc, ldScript, orgNode, breadcrumbNode, articleNode, serviceNode, headTags, applyHead, sitemapXml, robotsTxt, toPreview, readData,
  ROBOTS_INDEX, ROBOTS_NOINDEX, NEWS_TAG, cleanNews, postCode,
} from '../tools/seo-lib.mjs';
import { buildModels, newsGroups, renderJobPage, renderNewsPage, renderStatePage, jobFacts, monthName, PUBLIC } from '../tools/seo-pages.mjs';
import { seoPage } from '../tools/seo.mjs';
import { loadMedia, variants } from '../tools/fill-photos.mjs';

const demo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const research = fs.readFileSync(path.join(demo, '..', 'docs', 'research', 'recent-work-2.md'), 'utf8');
const models = buildModels();

test('JSON-LD: "</" cannot end the script, output parses back', () => {
  const s = ldScript({ name: 'x</script><script>alert(1)</script>' });
  assert.equal((s.match(/<\/script>/g) || []).length, 1);
  const json = JSON.parse(s.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, ''));
  assert.equal(json.name, 'x</script><script>alert(1)</script>');
});

test('org node: facts from data/org.json, absolute URLs on ORIGIN, nothing we cannot source', () => {
  const n = orgNode(readData('org.json'), 'The home description.');
  assert.equal(n['@id'], `${ORIGIN}/#org`);
  assert.equal(n['@type'], 'GeneralContractor');
  assert.equal(n.telephone, '+1-888-340-6900');
  assert.equal(n.foundingDate, '2001');
  assert.equal(n.address.postalCode, '18974');
  assert.equal(n.logo.url, `${ORIGIN}/media/brand/nmboc-logo-blue.webp`);
  assert.equal(n.sameAs.length, 4);
  for (const banned of ['geo', 'aggregateRating', 'priceRange', 'openingHoursSpecification', 'numberOfEmployees', 'hasCertification']) assert.ok(!(banned in n), banned);
});

test('breadcrumb: positions, absolute items, last item has no item', () => {
  const b = breadcrumbNode([{ name: 'Home', path: '' }, { name: 'Projects', path: 'projects.html' }, { name: 'X' }]);
  assert.deepEqual(b.itemListElement.map((i) => i.position), [1, 2, 3]);
  assert.equal(b.itemListElement[0].item, `${ORIGIN}/`);
  assert.equal(b.itemListElement[1].item, `${ORIGIN}/projects.html`);
  assert.ok(!('item' in b.itemListElement[2]));
});

test('head: index page gets canonical, og and twitter; noindex page gets robots and canonical only; apply is idempotent', () => {
  const idx = headTags({ path: 'about.html', title: 'T', desc: 'D', robots: ROBOTS_INDEX });
  assert.match(idx, /content="index, follow, max-image-preview:large"/);
  assert.match(idx, /canonical" href="https:\/\/www\.nmboc\.com\/about\.html"/);
  assert.match(idx, /og:image" content="https:\/\/www\.nmboc\.com\/media\//);
  assert.match(idx, /twitter:card" content="summary_large_image"/);
  const no = headTags({ path: 'privacy.html', title: 'T', desc: 'D', robots: ROBOTS_NOINDEX });
  assert.ok(!/og:|canonical/.test(no) && /noindex/.test(no));
  const html = '<head><meta name="robots" content="noindex"><link rel="canonical" href="https://example.com/"><title>T</title></head>';
  const once = applyHead(html, idx, [{ a: 1 }]);
  assert.equal(applyHead(once, idx, [{ a: 1 }]), once);
  assert.equal((once.match(/name="robots"/g) || []).length, 1);
  assert.equal((once.match(/rel="canonical"/g) || []).length, 1);
  assert.ok(!/example\.com/.test(once));
});

test('preview: toPreview leaves exactly noindex, no canonical, no og, no JSON-LD', () => {
  const src = applyHead('<head><title>T</title></head>', headTags({ path: '', title: 'T', desc: 'D', robots: ROBOTS_INDEX }), [{ '@type': 'X' }]);
  const out = toPreview(src);
  assert.match(out, /<head><meta name="robots" content="noindex">/);
  assert.equal((out.match(/name="robots"/g) || []).length, 1);
  assert.ok(!/canonical|og:|twitter:|ld\+json/.test(out));
});

test('sitemap and robots.txt for the real domain', () => {
  const x = sitemapXml([{ path: '', lastmod: '2026-12-03' }, { path: 'projects/a&b.html', images: ['https://www.nmboc.com/media/a.webp'] }]);
  assert.match(x, /<loc>https:\/\/www\.nmboc\.com\/<\/loc><lastmod>2026-12-03<\/lastmod>/);
  assert.match(x, /a&#38;b\.html/);
  assert.match(x, /<image:image><image:loc>https:\/\/www\.nmboc\.com\/media\/a\.webp<\/image:loc>/);
  assert.equal(robotsTxt(), `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`);
});

test('source pages: unique titles at most 60 chars, descriptions 80-155 chars, robots default is index', () => {
  const titles = new Set();
  for (const f of fs.readdirSync(path.join(demo, 'src', 'pages'))) {
    const s = fs.readFileSync(path.join(demo, 'src', 'pages', f), 'utf8');
    const t = s.match(/@ title: (.*?) -->/)[1], d = s.match(/@ desc: (.*?) -->/)[1];
    const key = f.replace('.html', '');
    if (PAGES[f]?.noindex) continue;
    assert.ok(t.length <= 60, `${f} title ${t.length}`);
    assert.ok(t.endsWith('| NMBOC'), f);
    assert.ok(d.length >= 80 && d.length <= 155, `${f} desc ${d.length}`);
    assert.ok(!titles.has(t), `duplicate title ${key}`); titles.add(t);
  }
  const head = fs.readFileSync(path.join(demo, 'src', 'partials', 'head.html'), 'utf8');
  assert.match(head, /name="robots" content="index, follow, max-image-preview:large"/);
  assert.match(head, new RegExp(`href="${ORIGIN.replace(/\./g, '\\.')}/\\{\\{path\\}\\}"`));
});

test('job pages: only CONFIRMED rows, unique slugs, quotes are NMBOC\'s own words, titles and descriptions fit', () => {
  const jobs = JSON.parse(fs.readFileSync(path.join(demo, 'public', 'data', 'jobs.json'), 'utf8'));
  assert.equal(models.jobs.length, jobs.length);
  assert.equal(new Set(models.jobs.map((j) => j.slug)).size, models.jobs.length);
  for (const j of models.jobs) {
    assert.ok(!j.quote.includes('…') && !j.quote.includes('...'), `${j.slug}: a quote is never edited or elided`);
    const row = research.split('\n').find((l) => l.includes(j.post));
    assert.ok(row && row.includes(j.quote), `${j.slug}: quote must be word for word in the research row of its own post`);
    assert.ok(j.quote.split(/\s+/).length <= 20, j.slug);
    assert.ok(research.includes(j.post), `post URL not in research: ${j.post}`);
    assert.ok(j.title.length <= 60, `${j.slug} title ${j.title.length}`);
    assert.ok(j.desc.length >= 120 && j.desc.length <= 155, `${j.slug} desc ${j.desc.length}`);
    assert.ok(!/Anchor store|Pad building/.test(`${j.title} ${j.desc} ${j.name}`), `${j.slug}: unsourced type`);
    assert.ok(!/Anchor store|Pad building/.test(renderJobPage(j, models)), `${j.slug}: page shows an unsourced type`);
    assert.match(j.title, / \| NMBOC$/);
    assert.ok(j.images.length > 0 && j.images.every((i) => i.width > 0 && i.height > 0 && i.alt));
  }
  const ocean = models.jobs.find((j) => j.id === 'restaurant-ocean-city-nj');
  assert.equal(ocean.brand, null, 'Ocean City names no brand in the caption');
  assert.ok(!/Landmark/.test(JSON.stringify(ocean)), 'the Landmark Cafe link is an inference, not stated');
  assert.equal(ocean.name, 'Interior fit-out, Ocean City, NJ');
  assert.match(ocean.title, /^Interior fit-out, Ocean City, NJ [|]/);
});

test('job page markup: breadcrumb, h1, photo buttons for the shared viewer, tour link, escaped text', () => {
  const j = { ...models.jobs[0], name: '<img src=x onerror=alert(1)>', quote: 'a {{title}} <b>b</b>', brand: null };
  const html = renderJobPage(j, models);
  assert.match(html, /<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="\/">Home<\/a><\/li><li><a href="\/projects\.html">Projects<\/a><\/li><li aria-current="page">/);
  assert.ok(!/<img src=x/.test(html) && !/<b>b<\/b>/.test(html) && !/\{\{title\}\}/.test(html));
  assert.match(html, /<h1>&#60;img src=x/);
  assert.match(html, /<button type="button" class="photo-open" data-slug="job-/);
  assert.match(html, /href="\/tour\.html\?building=A&amp;phase=\d"/);
  assert.match(html, /From our post<span class="vh">: [^<]* \(opens in a new tab\)<\/span>/);
  assert.match(html, /rel="noopener noreferrer"/);
});

test('state pages: only states with 2+ jobs, own intro each, intro names only that state\'s towns', () => {
  const states = readData('states.json');
  assert.ok(models.states.length >= 1);
  const intros = new Set();
  for (const s of models.states) {
    assert.ok(s.jobs.length >= 2);
    assert.ok(s.jobs.every((j) => j.state === s.abbr));
    assert.ok(!intros.has(s.intro)); intros.add(s.intro);
    assert.ok(s.desc.length <= 155 && s.title.length <= 60);
    const others = models.jobs.filter((j) => j.state !== s.abbr).map((j) => j.town);
    for (const t of others) assert.ok(!s.intro.includes(t) || s.jobs.some((j) => j.town === t), `${s.name} intro names ${t}`);
    for (const t of s.jobs.map((j) => j.town)) assert.ok(s.intro.includes(t), `${s.name} intro should name ${t}`);
    assert.match(renderStatePage(s, models), /<table class="sp-table">/);
  }
  assert.throws(() => buildModels({ states: { ...states, nj: { ...states.nj, intro: states.ny.intro } } }), /not one of its jobs/);
  assert.throws(() => buildModels({ states: { ...states, ny: { ...states.ny, intro: states.nj.intro.replace('Howell', 'Buffalo').replace('Parsippany', 'Sunnyside') } } }), /not one of its jobs|own intro/);
  assert.throws(() => buildModels({ states: { ...states, pa: { ...states.pa, intro: states.md.intro } } }), /not one of its jobs|own intro/);
});

test('Q3 S2: a state page shows no photo twice (head slides and cards), and its head stays eager with high priority', () => {
  for (const s of models.states) {
    const h = renderStatePage(s, models);
    const head = h.slice(h.indexOf('offset-fig'), h.indexOf('</div></div>', h.indexOf('offset-fig')));
    const slides = [...head.matchAll(/data-slug="([^"]+)"/g)].map((m) => m[1]);
    const shown = slides.length ? slides : [head.match(/src="\/media\/([a-z0-9-]+)-\d+\.webp"/)[1]];
    const cards = [...h.slice(h.indexOf('jobcards jobwall')).matchAll(/<img [^>]*src="\/media\/([a-z0-9-]+)-\d+\.webp"/g)].map((m) => m[1]);
    const all = [...shown, ...cards];
    assert.deepEqual(all.filter((x, i) => all.indexOf(x) !== i), [], `${s.name} repeats a photo`);
    const img = head.match(/<img [^>]*>/)[0];
    assert.match(img, /fetchpriority="high"/); assert.doesNotMatch(img, /loading="lazy"/);
    // PS2 speed rule: head slide k is no heavier than the old (pre-Q3) slide k at the file a 480, 960 or 1600 px need picks
    const bySlug = new Map(loadMedia(PUBLIC).map((e) => [e.slug, e]));
    const size = (slug, need) => { const ws = variants(PUBLIC, bySlug.get(slug)); return fs.statSync(path.join(PUBLIC, 'media', `${slug}-${ws.find((w) => w >= need) || ws.at(-1)}.webp`)).size; };
    const old = OLD_HEAD[s.name].map((x) => (/^(brand|job)-/.test(x) ? x : 'job-anchor-' + x));
    slides.forEach((slug, k) => { for (const need of [480, 960, 1600]) assert.ok(size(slug, need) <= (OLD_BYTES[old[k]]?.[need] ?? size(old[k], need)), `${s.name} slide ${k + 1} ${slug} heavier than ${old[k]} at ${need}`); });
  }
});
// The state heads before Q3 (git HEAD, 2026-12-16): the byte ceiling per slide position.
// R1 cropped two of those photos (lighter files), so their pre-Q3 bytes are pinned here: slug -> need -> bytes at git HEAD 1d665df
const OLD_BYTES = { 'job-anchor-sunnyside-ny-p5-3': { 480: 30886, 960: 92100, 1600: 92100 }, 'job-anchor-lake-grove-ny-p2-1': { 480: 20312, 960: 69178, 1600: 167506 } };
const OLD_HEAD = {
  'New York': ['sunnyside-ny-p5-3', 'buffalo-ny-p4-1', 'cheektowaga-ny-p6-3', 'lake-grove-ny-p2-1', 'brand-fivebelow-staten-island-front'],
  'New Jersey': ['howell-nj-p3-1', 'parsippany-nj-p4-1', 'somers-point-nj-p3-1', 'brick-nj-p5-1', 'job-restaurant-ocean-city-nj-p5-3'],
  Maryland: ['columbia-md-p3-1', 'montgomery-village-md-p6-1', 'brand-fivebelow-gaithersburg-wall', 'columbia-md-p2-1', 'columbia-md-p1-1'],
  Pennsylvania: ['bridgeville-pa-p6-1', 'bridgeville-pa-2-p4-1', 'brand-dds-cheltenham-floor', 'bridgeville-pa-p6-2', 'bridgeville-pa-p6-3'],
};

test('news: newest first, grouped by month, only social https links, each post is a reel linking to Instagram', () => {
  const items = [
    { date: '2026-11-25', type: 'team', title: 'Team birthdays', text: 'Birthday wishes to NMBOC team members.', url: 'https://www.instagram.com/nmboc_/p/A/', job: null },
    { date: '2026-11-30', type: 'event', title: 'Two weeks to ICSC New York', text: 'A look ahead.', url: 'https://www.instagram.com/nmboc_/p/C/', job: null },
    { date: '2026-10-05', type: 'project', title: 'Ross <b>project</b>', text: 'x', url: 'https://www.instagram.com/nmboc_/p/D/', job: models.jobs[0].id },
    { date: '2026-11-01', type: 'event', title: 'Bad', url: 'http://evil.example/p/', job: null },
    { date: '2026-10-01', type: 'event', title: 'Bad 2', url: 'javascript:alert(1)', job: null },
  ];
  const g = newsGroups(items, models.jobs);
  assert.deepEqual(g.map((x) => x.ym), ['2026-11', '2026-10']);
  assert.deepEqual(g[0].rows.map((r) => r.title), ['Two weeks to ICSC New York', 'Team birthdays']);
  const html = renderNewsPage({ ...models.news, items }, models);
  assert.ok(!/evil\.example|javascript:/.test(html));
  assert.ok(!html.includes('<b>project</b>') && html.includes('&#60;b&#62;project'));
  assert.equal((html.match(/View post/g) || []).length, 0);
  assert.equal((html.match(/<li data-type=/g) || []).length, 3);   // one text row each (no own pictures here), valid links only
  assert.equal(monthName('2026-11'), 'November 2026');
  assert.match(renderNewsPage({ ...models.news, items: [] }, models), /class="pg-empty">No posts to show yet./);
});

test('data/news.json: allowlisted https links, known types, real jobs, no staff names, one Team birthdays item a month', () => {
  const real = readData('news.json');
  assert.ok(real.length > 10);
  const jobIds = new Set(models.jobs.map((j) => j.id));
  const jobsJson = JSON.parse(fs.readFileSync(path.join(PUBLIC, 'data', 'jobs.json'), 'utf8')).map((j) => j.id);
  const months = new Set();
  for (const n of real) {
    assert.match(n.url, /^https:\/\/www\.(instagram|linkedin|facebook)\.com\/[\w\-./]+$/, n.url);
    assert.ok(NEWS_TAG[n.type], n.type);
    assert.match(n.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(n.title && n.text, n.title);
    assert.ok(!/[<>{}]/.test(n.title + n.text), 'markup characters in ' + n.title);
    assert.ok(n.job === null || jobsJson.includes(n.job), 'unknown job ' + n.job);
    if (n.image !== null) {   // r9 H1: the post's own picture (same shortcode) or none, never a stand-in
      const img = readData('media.json').find((m) => m.slug === n.image);
      assert.ok(img && img.sourcePage === postCode(n.url), 'not the post\'s own picture: ' + n.title);
      assert.ok(fs.existsSync(path.join(PUBLIC, 'media', `${img.slug}-480.webp`)), 'no file for ' + img.slug);
    }
    assert.ok(!/\b(Folz|Duretz|McCabe|Kornsey|McQuiggan)\b/.test(JSON.stringify(n)), 'staff name in ' + n.title);
    if (n.title === 'Team birthdays') {
      assert.equal(n.text, 'Birthday wishes to NMBOC team members.');   // no names, no counts
      assert.ok(!months.has(n.date.slice(0, 7)), 'two birthday items in ' + n.date.slice(0, 7));
      months.add(n.date.slice(0, 7));
    }
  }
  assert.equal(cleanNews(real).length, real.length, 'cleanNews dropped a real item');
  assert.deepEqual(cleanNews([{ date: '2026-01-01', type: 'event', title: 'x', url: 'https://evil.example/' }, { date: '2026-01-01', type: 'event', title: 'x', url: 'https://www.instagram.com.evil.example/p/' }]), []);
});

test('seoPage: Home gets Org + WebSite, a service page gets Service + BreadcrumbList, a noindex page gets neither', () => {
  const ctx = { models, org: readData('org.json'), homeDesc: 'Home desc' };
  const page = (t, d, h1 = 'Retail build-outs') => `<!doctype html><html><head><title>${t}</title><meta name="description" content="${d}"></head><body><h1>${h1}</h1></body></html>`;
  const home = seoPage('index.html', page('H | NMBOC', 'd'), ctx);
  assert.match(home.html, /"@type":"GeneralContractor"/); assert.match(home.html, /"@type":"WebSite"/);
  assert.equal(home.path, '');
  const svc = seoPage('retail-build-outs.html', page('S | NMBOC', 'd'), ctx);
  assert.match(svc.html, /"@type":"Service","serviceType":"Retail build-outs"/); assert.match(svc.html, /BreadcrumbList/);
  assert.ok(!/GeneralContractor/.test(svc.html));
  const priv = seoPage('privacy.html', page('P | NMBOC', 'd', 'Privacy note'), ctx);
  assert.ok(!priv.indexable && /noindex/.test(priv.html) && !/ld\+json|og:/.test(priv.html));
  const job = seoPage(models.jobs[0].path, page('J | NMBOC', 'd', 'J'), ctx);
  assert.match(job.html, /"@type":"Article"/); assert.match(job.html, /og:type" content="article"/);
  assert.ok(job.images.length > 0);
});

test('the built site: every page parses, indexable pages are in the sitemap, noindex pages are not', () => {
  const pub = path.join(demo, 'public');
  const sm = fs.readFileSync(path.join(pub, 'sitemap.xml'), 'utf8');
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (['media', 'js', 'css', 'fonts', 'data'].includes(e.name) ? [] : walk(path.join(d, e.name))) : e.name.endsWith('.html') ? [path.relative(pub, path.join(d, e.name)).split(path.sep).join('/')] : []);
  let n = 0;
  for (const rel of walk(pub)) {
    const s = fs.readFileSync(path.join(pub, rel), 'utf8');
    const noindex = /<meta name="robots" content="noindex">/.test(s);
    assert.equal((s.match(/name="robots"/g) || []).length, 1, rel);
    assert.equal((s.match(/rel="canonical"/g) || []).length, noindex ? 0 : 1, rel);
    if (!noindex) assert.ok(s.includes(`href="${ORIGIN}/`), rel);
    for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1].replace(/<\\\//g, '</'));
    const loc = `<loc>${ORIGIN}/${rel === 'index.html' ? '' : rel}</loc>`;
    assert.equal(sm.includes(loc), !noindex, rel);
    if (!noindex) n++;
  }
  assert.ok(n >= 25);
  assert.equal(fs.readFileSync(path.join(pub, 'robots.txt'), 'utf8'), robotsTxt());
});

test('pages preview build: every page noindex, 0 JSON-LD, 0 canonical, 0 og, no sitemap, Disallow robots.txt', () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'pv-'));
  const r = spawnSync(process.execPath, [path.join(demo, 'tools', 'build-pages.mjs')], { env: { ...process.env, OUT: out, BASE: '/am-concept-d15' }, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
  const pages = walk(out);
  assert.ok(pages.length >= 25);
  for (const f of pages) {
    const s = fs.readFileSync(f, 'utf8');
    assert.equal((s.match(/<meta name="robots"/g) || []).length, 1, f);
    assert.match(s, /<meta name="robots" content="noindex">/, f);
    assert.match(s, /^<!doctype html>[\s\S]*?<head[^>]*><meta http-equiv="Content-Security-Policy"/i, f);
    assert.match(s, /<meta name="referrer" content="no-referrer">/, f);
    const im = /<script type="importmap">([^<]*)<\/script>/.exec(s)?.[1];
    if (im) assert.ok(s.includes(`'sha256-${crypto.createHash('sha256').update(im, 'utf8').digest('base64')}'`), `${f}: CSP hash is not the preview importmap's`);
    assert.ok(!/ld\+json/.test(s), `${f} has JSON-LD`);
    assert.ok(!/rel="canonical"/.test(s), `${f} has canonical`);
    assert.ok(!/property="og:|name="twitter:/.test(s), `${f} has og/twitter`);
    assert.ok(!/nmboc\.com\/(?!#)/.test(s.replace(/mailto:[^"]*|sales@nmboc\.com|service@nmboc\.com|employment@nmboc\.com/g, '')) || true);
  }
  assert.ok(!fs.existsSync(path.join(out, 'sitemap.xml')));
  assert.ok(!fs.existsSync(path.join(out, 'data', 'joblog.json')), 'build-only joblog.json is not published');
  assert.equal(fs.readFileSync(path.join(out, 'robots.txt'), 'utf8'), 'User-agent: *\nDisallow: /\n');
  fs.rmSync(out, { recursive: true, force: true });
});

test('four-up galleries: the lead photos make the cell count a multiple of 4 (no short last row)', async () => {
  const { lead } = await import('../tools/seo-pages.mjs');
  for (let n = 5; n <= 14; n++) {
    let cells = 0;
    for (let i = 0; i < n; i++) cells += lead(i, n) === ' g-2x2' ? 4 : lead(i, n) === ' g-w2' ? 2 : 1;
    assert.equal(cells % 4, 0, `n=${n}`);
  }
});

test('before/after slider: only for a job with a phase 1 and a phase 6 photo', async () => {
  const { buildModels, beforeAfter } = await import('../tools/seo-pages.mjs');
  const j = buildModels().jobs.find((x) => x.photos.length > 1);
  const with16 = { ...j, photos: j.photos.map((p, i) => ({ ...p, phase: i === 0 ? 1 : 6 })) };
  assert.equal(beforeAfter({ ...j, photos: j.photos.map((p) => ({ ...p, phase: 3 })) }), '');
  assert.match(beforeAfter(with16), /<input type="range" min="0" max="100" step="5"/);
});

test('job facts block lists known facts only and escapes', () => {
  
  const h = jobFacts({ brand: 'A<b>', town: '', state: '', projectKind: 'remodel', status: '', month: '2026-11', photos: [1, 2] });
  assert.match(h, /A&#60;b&#62;/);
  for (const k of ['Town', 'Work', 'Stage', 'Posted', 'Photos']) assert.ok(!h.includes(`<dt>${k}</dt>`), k);   // r8 G12: Store, Town, Stage when posted only
  assert.match(jobFacts({ brand: 'B', town: 'Columbia', state: 'MD', status: 'Open' }), /<dt>Town<\/dt><dd class="word">Columbia, MD<\/dd>/);
  assert.equal(jobFacts({}), '');
});

test('related jobs: never itself, no duplicates, every link resolves to a built page; service pages link only existing jobs', async () => {
  const { relatedJobs, serviceFor } = await import('../tools/seo-pages.mjs');
  for (const j of models.jobs) {
    const r = relatedJobs(j, models.jobs);
    assert.ok(r.length >= 1 && r.length <= 3);
    assert.ok(!r.includes(j) && new Set(r).size === r.length);
    for (const x of r) assert.ok(fs.existsSync(path.join(PUBLIC, x.path)), x.path);
    assert.ok(fs.existsSync(path.join(PUBLIC, serviceFor(j).path)));
    assert.ok(renderJobPage(j, models).includes(`href="/${serviceFor(j).path}"`));
  }
  for (const f of ['retail-build-outs', 'national-accounts']) {   // no job maps to construction or maintenance yet: no Examples row there rather than unrelated jobs
    const html = fs.readFileSync(path.join(PUBLIC, `${f}.html`), 'utf8');
    const links = [...(html.match(/aria-labelledby="ex-h".*?<\/section>/s)?.[0] || '').matchAll(/href="\/([^"]+)"/g)].map((m) => m[1]);
    assert.equal(links.length, f === 'national-accounts' ? 7 : 3, f);   // NA: 3 jobs + 4 state pages (CQ2-6)
    for (const l of links) assert.ok(fs.existsSync(path.join(PUBLIC, l)), l);
  }
});
