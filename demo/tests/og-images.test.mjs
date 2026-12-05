import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const demo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(demo, 'public');
const manifest = JSON.parse(fs.readFileSync(path.join(PUBLIC, 'media/og/manifest.json'), 'utf8'));
const skipped = new Set(manifest._skipped);
const indexable = fs.readdirSync(PUBLIC).filter((f) => f.endsWith('.html') && !/^(404|features|privacy|tour-dev)\.html$/.test(f))
  .concat(fs.readdirSync(path.join(PUBLIC, 'projects')).map((f) => `projects/${f}`), fs.readdirSync(path.join(PUBLIC, 'brands')).map((f) => `brands/${f}`),
    fs.readdirSync(path.join(PUBLIC, 'where-we-build')).map((f) => `where-we-build/${f}`));

test('every indexable page has a 1200x630 og:image and twitter:image that exists, except the reported skips', async () => {
  for (const rel of indexable) {
    const html = fs.readFileSync(path.join(PUBLIC, rel), 'utf8');
    const m = html.match(/<meta property="og:image" content="https:\/\/www\.nmboc\.com(\/media\/og\/[^"]+)">/);
    if (skipped.has(rel)) { assert.equal(m, null, `${rel} is skipped but has og:image`); continue; }
    assert.ok(m, `${rel} has no og:image`);
    assert.match(html, /<meta name="twitter:image" content="https:\/\/www\.nmboc\.com\/media\/og\//, `${rel} twitter:image`);
    assert.match(html, /og:image:alt/, `${rel} og:image:alt`);
    const file = path.join(PUBLIC, m[1]);
    assert.ok(fs.existsSync(file), `${rel}: ${m[1]} missing`);
    const meta = await sharp(file).metadata();
    assert.deepEqual([meta.width, meta.height, meta.format], [1200, 630, 'jpeg'], rel);
  }
});
