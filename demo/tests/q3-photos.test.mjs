import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROWS, ROWS2, widthOf } from '../tools/q3-photos.mjs';
const demo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const media = JSON.parse(fs.readFileSync(path.join(demo, 'data/media.json'), 'utf8'));
const tenants = JSON.parse(fs.readFileSync(path.join(demo, 'public/data/brands.json'), 'utf8')).map((b) => b.name);

test('Q3 picks batch 1: 15 rows, each in media.json with its nmboc.com upload as source and every listed webp on disk', () => {
  assert.equal(ROWS.length, 15);
  for (const r of ROWS) {
    const e = media.find((m) => m.slug === r.slug);
    assert.ok(e, r.slug);
    assert.match(e.source, /^https:\/\/www\.nmboc\.com\/wp-content\/uploads\/2026\/06\/[^/]+$/, r.slug);
    assert.ok(e.sizes.length >= (r.max < 960 ? 2 : 3) && e.sizes.every((w) => [480, 768, 960, 1600].includes(w)), r.slug);
    assert.ok(Math.max(...e.sizes) <= widthOf(e.width, r), `${r.slug}: no rung wider than the picture or max`);
    for (const w of e.sizes) assert.ok(fs.existsSync(path.join(demo, `public/media/${r.slug}-${w}.webp`)), `${r.slug}-${w}`);
    for (const t of tenants) assert.ok(!e.alt.toLowerCase().includes(t.toLowerCase()), `${r.slug} alt names ${t}`);
  }
});

test('Q3 picks batch 1: challenge fixes (lift photo held at 960 with its alt, crops, atrium never leads)', () => {
  const by = (s) => media.find((m) => m.slug === s);
  assert.deepEqual([by('maint-facade-lift').sizes.at(-1), by('maint-facade-lift').alt], [960, 'Boom lift at a stone-trimmed shopping-center facade under repair']);
  assert.equal(by('build-atrium-entry').sizes.at(-1), 768);   // a worker's face is ~16 px at 960, so the top rung is 768
  assert.deepEqual([by('build-reface-yellow-band').width, by('build-reface-yellow-band').height], [1940, 1455]);
  assert.deepEqual([by('build-facade-wrap').width, by('build-facade-wrap').height], [1800, 1350]);
  assert.ok(JSON.parse(fs.readFileSync(path.join(demo, 'data/photo-flags.json'), 'utf8')).noLead.includes('build-atrium-entry'));
});

test('Q3 picks batch 2: 10 rows (the trifold #8 failed its check), sources, rungs on disk, job data and cover pins', () => {
  assert.equal(ROWS2.length, 10);
  const jobs = JSON.parse(fs.readFileSync(path.join(demo, 'public/data/jobs.json'), 'utf8')), names = JSON.parse(fs.readFileSync(path.join(demo, 'data/store-names.json'), 'utf8'));
  for (const r of ROWS2) {
    const e = media.find((m) => m.slug === r.slug);
    assert.ok(e, r.slug);
    assert.match(e.source, /^https:\/\/www\.(nmboc\.com\/wp-content\/uploads\/2026\/06\/[^/]+|instagram\.com\/nmboc_\/p\/[\w-]+\/)$/, r.slug);
    assert.ok(Math.max(...e.sizes) <= widthOf(e.width, r), `${r.slug}: no rung wider than the picture or max`);
    for (const w of e.sizes) assert.ok(fs.existsSync(path.join(demo, `public/media/${r.slug}-${w}.webp`)), `${r.slug}-${w}`);
    if (r.job) {
      assert.equal(jobs.find((j) => j.id === r.job)?.photos.find((p) => p.slug === r.slug)?.phase, r.phase, `${r.slug} in jobs.json`);
      assert.ok(names[r.slug]?.town, `${r.slug} in store-names.json`);
    }
  }
  const by = (s) => media.find((m) => m.slug === s), job = (id) => jobs.find((j) => j.id === id);
  assert.ok(!by('build-sales-floor-fixtures'));
  assert.deepEqual(by('comp-corner-tower-stone').sizes, [480]);   // no x4: it reshaped the logo beside the letters
  assert.equal(by('comp-sandwich-shop').sizes.at(-1), 960);
  assert.deepEqual([by('build-tyvek-lift').width, by('build-tyvek-lift').height, by('build-tyvek-lift').sizes], [816, 612, [480, 768]]);
  assert.deepEqual([job('anchor-somers-point-nj').cover, job('restaurant-ocean-city-nj').cover], ['job-anchor-somers-point-nj-p3-1', 'job-restaurant-ocean-city-nj-p5-3']);
  const g = job('pad-galloway-nj').photos.map((p) => p.slug);
  assert.ok(g.indexOf('brand-starbucks-galloway-demo') < g.indexOf('brand-starbucks-galloway-gutted'));   // the demo stays the Galloway cover
  assert.ok(!/landmark|cafe/i.test(by('job-restaurant-ocean-city-nj-p5-7').alt) && by('job-restaurant-ocean-city-nj-p5-7').alt.startsWith('Interior fit-out, Ocean City NJ:'));
});

test('Q3 picks batch 2: added Five Below progress photos never become og:image (og follows jobs.json order)', () => {
  const og = (p) => /<meta property="og:image" content="[^"]*\/media\/([a-z0-9-]+)-\d+\.webp"/.exec(fs.readFileSync(path.join(demo, 'public', p), 'utf8'))?.[1];
  assert.equal(og('projects/five-below-staten-island-ny.html'), 'brand-fivebelow-staten-island-front');
  assert.equal(og('projects/five-below-gaithersburg-md.html'), 'brand-fivebelow-gaithersburg-wall');
  assert.equal(og('brands/five-below.html'), 'brand-fivebelow-staten-island-front');
});
