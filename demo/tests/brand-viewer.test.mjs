import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { monthLabel, safeUrl, safeJobPath, safeBrandPath, safeLogo, jobLine, brandView } from '../public/js/brand-viewer-core.js';
import { buildModels, renderBrandPage, brandWork } from '../tools/seo-pages.mjs';

const demo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const brands = JSON.parse(fs.readFileSync(path.join(demo, 'public', 'data', 'brands.json'), 'utf8'));
const work = JSON.parse(fs.readFileSync(path.join(demo, 'public', 'data', 'brand-work.json'), 'utf8'));

test('brand viewer: only https links, known job paths and logo files survive; anything else is dropped', () => {
  assert.equal(safeUrl('https://www.burlington.com/'), 'https://www.burlington.com/');
  for (const bad of ['http://x.com', 'javascript:alert(1)', 'https://x.com/" onclick="x', 'https://x.com/ a', '//x.com', null, 5]) assert.equal(safeUrl(bad), null, String(bad));
  assert.equal(safeJobPath('/projects/ross-howell-nj.html'), '/projects/ross-howell-nj.html');
  assert.equal(safeJobPath('/projects/../x.html'), null);
  assert.equal(safeBrandPath('/brands/x.html'), '/brands/x.html');
  assert.equal(safeBrandPath('javascript:1'), null);
  assert.equal(safeLogo('media/brands-color/x.webp'), '/media/brands-color/x.webp');
  assert.equal(safeLogo('//evil/x.webp'), null);
});

test('brand viewer: a name with markup stays plain text in the model, a bad url is dropped, an empty brand says so', () => {
  const b = [{ name: '<img src=x onerror=alert(1)>', slug: 'x', file: 'media/brands-color/x.webp', width: 10, height: 5, url: 'http://insecure.example' }];
  const v = brandView('x', b, {});
  assert.equal(v.name, '<img src=x onerror=alert(1)>');   // brand-viewer.js sets it with textContent, so it can never become an element
  assert.equal(v.url, null);
  assert.equal(v.empty, 'We have no photos of <img src=x onerror=alert(1)> stores on this site yet.');
  assert.equal(brandView('nope', b, {}), null);
  const w = { x: { page: '/brands/x.html', jobs: [{ name: 'A', path: '/projects/a.html', month: '2026-10', photos: ['p1', 'p2'] }, { name: 'bad', path: 'https://evil', month: '2026-10', photos: ['p'] }, { name: 'none', path: '/projects/n.html', month: '2026-10', photos: [] }] } };
  const v2 = brandView('x', b, w);
  assert.deepEqual(v2.cards.map((j) => [j.name, j.href, j.line]), [['A', '/projects/a.html', 'In construction · October 2026 · 2 photos']]);
  assert.equal(v2.empty, ''); assert.equal(v2.page, '/brands/x.html');
});

test('brand viewer: finished-store photos come first, then in-progress; loose photos are named by caption; capped', () => {
  const b = [{ name: 'X', slug: 'x', file: 'media/brands-color/x.webp', width: 10, height: 5 }];
  const photos = new Map([['f1', { cap: 'X, Town PA', finish: 'finished' }], ['p1', { cap: 'X', finish: 'progress' }], ['f2', {}]]);
  const w = { x: { page: null, extras: ['p1', 'f1', 'f2'], jobs: [{ name: 'Job in progress', path: '/projects/a.html', month: '2026-10', photos: ['a'] }, { name: 'Job done', path: '/projects/b.html', month: '2026-06', finished: true, photos: ['b'] }] } };
  const v = brandView('x', b, w, photos);
  assert.deepEqual(v.cards.map((c) => [c.name, c.finished]), [['X, Town PA', true], ['X store', true], ['Job done', true], ['X', false], ['Job in progress', false]]);
  assert.equal(v.cards[2].line, 'Finished store · June 2026 · 1 photo');
  const many = { x: { extras: Array.from({ length: 9 }, (_, i) => `p${i}`), jobs: [] } };
  assert.equal(brandView('x', b, many, photos).cards.length, 6);
});

test('brand viewer: month label and card line', () => {
  assert.equal(monthLabel('2025-12'), 'December 2025'); assert.equal(monthLabel('2026-13'), ''); assert.equal(monthLabel('x'), '');
  assert.equal(jobLine({ month: '2026-05', photos: ['a'] }), 'May 2026 · 1 photo');
});

test('brands.json: 27 colour logos that exist, https urls only, the icon-only marks carry their name', () => {
  assert.equal(brands.length, 27);
  for (const b of brands) {
    assert.ok(fs.existsSync(path.join(demo, 'public', b.file)), b.file);
    assert.match(b.file, /^media\/brands-color\//);
    if (b.url) assert.ok(safeUrl(b.url), b.slug);
  }
  for (const s of ['metro-commercial', 'pretium']) assert.equal(brands.find((b) => b.slug === s).nameLabel, true);
});

test('brand pages: only brands with a CONFIRMED job, facts computed from the jobs, captions "Brand, Town, ST", no partner wording', () => {
  const models = buildModels();
  const slugs = models.brands.map((b) => b.slug).sort();
  assert.deepEqual(slugs, ['burlington', 'dds-discounts', 'five-below', 'homegoods', 'marshalls', 'ross-dress-for-less', 'sierra', 'starbucks']);
  for (const b of models.brands) {
    assert.ok(b.jobs.length >= 1);
    assert.ok(b.title.length <= 60 && b.desc.length <= 155, b.slug);
    assert.ok(brands.some((x) => x.slug === b.slug), 'brand slug is in brands.json');
    const html = renderBrandPage(b, models);
    assert.ok(html.includes(`<h1>Our work for ${b.name.replace(/'/g, "&#39;")}</h1>`));
    assert.ok(html.includes(`<dt>Jobs on this site</dt><dd>${b.jobs.length}</dd>`));
    for (const j of b.jobs) assert.ok(html.includes(`<h3 class="label bp-cap">${j.name.replace(/'/g, "&#39;")}</h3>`));   // one caption per job group, never repeated per photo
    assert.doesNotMatch(html, /partner|trusted by|\bsince\b|square f|contract value/i);
    assert.doesNotMatch(html, /Stores<\/dt>/);
    if (b.brand.url) assert.match(html, /rel="noopener noreferrer"[^>]*>Visit [^<]*<span class="vh"> \(opens in a new tab\)/);
  }
  const ross = models.brands.find((b) => b.slug === 'ross-dress-for-less');
  assert.equal(ross.jobs.length, 5); assert.deepEqual(ross.states, ['NJ', 'NY']);
  assert.ok(models.brands.every((b) => models.all.includes(b)), 'in the sitemap/JSON-LD pass');
});

test('brand-work.json (built) matches the models: page link, job paths, cover photo first', () => {
  const models = buildModels();
  assert.deepEqual(work, JSON.parse(JSON.stringify(brandWork(models))));
  for (const [slug, w] of Object.entries(work)) {
    if (w.jobs.length) assert.equal(w.page, `/brands/${slug}.html`);
    else { assert.equal(w.page, null); assert.ok(w.extras.length, 'a brand without a page lists gallery photos'); }
    for (const j of w.jobs) assert.ok(fs.existsSync(path.join(demo, 'public', j.path)), j.path);
  }
});
