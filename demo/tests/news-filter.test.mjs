import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { TYPES, parseHash, serialiseHash, matches, countLine } from '../public/js/news-core.js';
import { buildModels, renderNewsFilters, PUBLIC } from '../tools/seo-pages.mjs';
import { NEWS_TAG, newsEntries, readData, ownImage } from '../tools/seo-lib.mjs';

test('filter types are exactly the news.json types; hash round-trips, hostile values dropped', () => {
  assert.deepEqual([...TYPES].sort(), Object.keys(NEWS_TAG).sort());
  assert.ok(readData('news.json').every((n) => TYPES.includes(n.type)));
  assert.equal(parseHash('#type=team'), 'team');
  assert.equal(serialiseHash('team'), '#type=team');
  assert.equal(parseHash('#type=<script>'), '');
  assert.equal(serialiseHash('x'), '');
  assert.ok(matches('team', '') && matches('team', 'team') && !matches('team', 'event'));
  assert.equal(countLine(3, 55), 'Showing 3 of 55 posts');
  assert.equal(countLine(55, 55), 'Showing 55 posts');
});

test('built news.html: chips default unpressed, every post has a data-type, counts add up', () => {
  const html = fs.readFileSync(path.join(PUBLIC, 'news.html'), 'utf8');
  assert.ok(!html.includes('aria-pressed="true"') && html.includes('data-clear hidden'));
  const rows = newsEntries(readData('news.json'));
  assert.equal([...html.matchAll(/<li (?:class="ncard[^"]*" )?data-type="(\w+)"/g)].length, rows.length, 'every post once: a card or a text row');
  assert.match(html, new RegExp(`Showing ${rows.length} posts`));
  const f = renderNewsFilters(rows);
  for (const t of new Set(rows.map((r) => r.type))) assert.ok(f.includes(`data-type="${t}"`));
});

test('Home news row (H1 cards): the 8 newest project posts with their own picture not already on Home (type=project, r9 Fix B R1), in order, each linking to its news page', () => {
  const rows = newsEntries(readData('news.json'));
  const media = readData('media.json');
  const html = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  const at = html.indexOf('<ul class="ncards">'), end = html.indexOf('</ul>', at);
  const row = html.slice(at, end), rest = html.slice(0, at) + html.slice(end);
  const used = new Set([...rest.matchAll(/\/media\/([\w.-]+?)-\d+\.webp/g)].map((x) => x[1]));
  const want = rows.filter((r) => r.type === 'project' && ownImage(r, media) && !used.has(r.image)).slice(0, 8);
  const links = [...row.matchAll(/<h3 class="ncard-t"><a href="([^"]*)">/g)].map((x) => x[1]);
  assert.deepEqual(links, want.map((r) => `/${r.path}`));
  for (const l of links) assert.ok(fs.existsSync(path.join(PUBLIC, l)), l);
});
