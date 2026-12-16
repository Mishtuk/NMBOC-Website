import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROWS, widthOf } from '../tools/q3-photos.mjs';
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
