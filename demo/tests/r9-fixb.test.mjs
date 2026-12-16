// r9 fix pass, track B (Home): review-1 R1, R4, R11, R12, R25. Static checks on the built page, hero.css and the logo files;
// rendered numbers and close-ups are in docs/review/r9/log.md "Fix B".
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const html = read('../public/index.html');
const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
const css = read('../public/css/hero.css').replace(/\r/g, '');
const sec = (id) => { const i = main.indexOf(id); return main.slice(main.lastIndexOf('<section', i), main.indexOf('</section>', i)); };

test('R1: the Home news row shows project photo posts only, all 4:3 (no graphic); arrows on the heading line beside "All news"', () => {
  assert.match(css, /^\.nrow \.ncard:not\(\[data-type="project"\]\), \.nrow \.ncard--sq \{ display: none; \}$/m);
  const news = sec('id="news-h"');
  const shown = [...news.matchAll(/<li class="(ncard[^"]*)" data-type="(\w+)"/g)].filter((m) => m[2] === 'project' && !/ncard--sq/.test(m[1]));
  assert.ok(shown.length >= 3, `${shown.length} project photo cards: a full row at 1280`);
  const head = news.slice(news.indexOf('<div class="split-head">'), news.indexOf('<div class="nrow">'));
  assert.match(head, /<h2 id="news-h">News from NMBOC<\/h2><div class="split-side nrow-top"><a class="arrow-link" href="\/news.html">All news<\/a><p class="nrow-ctl" hidden>/);
  assert.ok(!news.slice(news.indexOf('<div class="nrow">')).includes('nrow-ctl'), 'nothing under the cards');
  assert.match(css, /\.nrow-ctl\[hidden\] \{ display: none; \}/, 'no dead buttons without script');
  assert.match(read('../public/js/reels.js'), /row\.closest\('section'\)\.querySelector\('\.nrow-ctl'\)/);
});

test('R4: from 640 the Latest jobs cards share two subgrid rows; the lead\'s neighbour stretches its cover to the lead\'s', () => {
  assert.match(css, /@media \(min-width: 640px\) \{ #job-log \.jobcard \{ grid-row: span 2; grid-template-rows: subgrid; \} #job-log \.jobcard:nth-child\(2\) \.frame \{ aspect-ratio: auto; contain: size; \} \}/);
});

test('R11: the three services chart photos are stills: no loop, no slide list, no control; first photo kept with its size', () => {
  const ways = sec('id="ways-h"');
  assert.ok(!/data-play|data-slides|slides-ctl|<template>|tabindex/.test(ways));
  const imgs = [...ways.matchAll(/<img src="\/media\/([\w-]+?)-\d+\.webp"[^>]*width="(\d+)" height="(\d+)"/g)].map((m) => m[1]);
  assert.deepEqual(imgs, ['job-anchor-brick-nj-p5-1', 'cons-steel-frame-crane', 'maint-scaffold-repair']);   // Q3b B2: the ground-up card shows a ground-up photo (index:113)
  const src = read('../src/pages/index.html');
  assert.ok(!src.slice(src.indexOf('id="services"'), src.indexOf('id="job-log"')).includes('[[slides'), 'no slideshow marker in the chart');
});

test('R25: the eyebrow keeps "Ivyland, PA · 25 years" on one line; a lone last logo sits centred (site.css .logos)', () => {
  assert.match(main, /<p class="eyebrow build__eyebrow">Retail contractor for national brands &middot; <span class="nobr">Ivyland, PA &middot; 25 years<\/span><\/p>/);
  assert.match(read('../public/css/site.css'), /^\.logos \{ display: flex; flex-wrap: wrap; justify-content: center;/m);
  assert.ok(!/\.wall \.logos \{[^}]*justify-content/.test(css), 'Home does not undo the centring');
});

test('R12: logo files with opaque white corners are only the two logged for the photo editor (allied, homegoods)', async () => {
  const dir = new URL('../public/media/brands-color/', import.meta.url);
  const white = [];
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.webp'))) {
    const { data, info } = await sharp(fileURLToPath(new URL(f, dir))).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const px = (x, y) => data.subarray((y * info.width + x) * 4, (y * info.width + x) * 4 + 4);
    const c = [px(0, 0), px(info.width - 1, 0), px(0, info.height - 1), px(info.width - 1, info.height - 1)];
    if (c.filter((p) => p[3] > 200 && Math.min(p[0], p[1], p[2]) > 235).length >= 2) white.push(f);
  }
  assert.deepEqual(white.sort(), ['allied.webp', 'homegoods.webp'], 'a new white-box logo: swap in a clear-background file');
});
