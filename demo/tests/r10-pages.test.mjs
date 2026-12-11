// Round 10 (Projects, About, Careers, News): footer list not numbered by page CSS, a news post never shows its own picture twice,
// news photos never shown from a source smaller than their stored width, About's own words under "Leadership team".
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('page CSS never styles the footer list (.flist belongs to site.css; pages.css numbered every footer on 10 pages)', () => {
  for (const f of ['pages.css', 'seo-pages.css', 'layout.css']) assert.doesNotMatch(read(`public/css/${f}`), /\.flist\b/, f);
  assert.match(read('public/features.html'), /<ol class="feat-list">/);
  assert.doesNotMatch(read('public/features.html'), /<ol class="flist">/);
});

test('news post page: the "See this job" card cover is not the post picture when the job has another photo', () => {
  const html = read('public/news/sierra-in-bridgeville-pa-is-open.html');
  const head = html.match(/<div class="offset-fig[^"]*"><div class="frame"[\s\S]*?<img src="\/media\/([\w-]+?)-\d+\.webp"/)[1];
  const card = html.match(/<ul class="jobcards ni-job">[\s\S]*?<img src="\/media\/([\w-]+?)-\d+\.webp"/)[1];
  assert.notEqual(card, head);
});

test('news media: every stored width is at least as wide as the widest file (no plain upscales left)', () => {
  const media = JSON.parse(read('data/media.json'));
  for (const slug of ['news-dy2istzfht7', 'news-ddmv3wzo_ac']) {
    const e = media.find((m) => m.slug === slug);
    assert.ok(e.upscaled && e.width >= Math.max(...e.sizes), slug);
  }
});

test('About: NMBOC\'s own about text sits under "Leadership team"', () => {
  assert.match(read('public/about.html'), /<h2 id="lead-h">Leadership team<\/h2><p class="sec-lede">Family-owned and leadership-driven, we combine/);
});
