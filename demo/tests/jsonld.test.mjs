import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkDir, checkFile } from '../tools/qa/jsonld-check.mjs';

const demo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const wrap = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

test('every JSON-LD block in the built source pages passes Google field checks', () => {
  const r = checkDir(path.join(demo, 'public'));
  assert.ok(r.blocks > 30, 'expected JSON-LD on the source build');
  assert.deepEqual(r.errors, []);
});

test('checker catches the usual mistakes', () => {
  const bad = (o) => checkFile('x.html', wrap({ '@context': 'https://schema.org', ...o })).errors.length > 0;
  assert.ok(bad({ '@type': 'Article', headline: 'h', datePublished: 'yesterday', image: ['https://www.nmboc.com/a.webp'] }));
  assert.ok(bad({ '@type': 'WebSite', name: '', url: 'https://www.nmboc.com/' }));
  assert.ok(bad({ '@type': 'WebSite', name: 'n', url: '/relative' }));
  assert.ok(bad({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 2, name: 'a', item: 'https://www.nmboc.com/' }] }));
  assert.ok(!bad({ '@type': 'WebSite', name: 'n', url: 'https://www.nmboc.com/' }));
});
