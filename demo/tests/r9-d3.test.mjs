// r9 D3 (H10 About, H11 Careers, H6 closers on both). Static checks on sources and the built pages.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const text = (h) => h.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
const about = read('public/about.html');
const careers = read('public/careers.html');
const css = read('public/css/pages.css');

test('H10: "What you can count on" deleted, with its icon cards and placeholder pills', () => {
  assert.ok(!/What you can count on|count-grid|count-card|trust-h/.test(about));
  assert.ok(!/placeholder|owner to fill|data-note|ph-tag/i.test(about));
});

test('H10: head facts are 25 years, 13-month warranty, 24/7 response, Nationwide; years from [[years]]', () => {
  const src = read('src/pages/about.html').match(/<dl class="facts">[\s\S]*?<\/dl>/)[0];
  assert.match(src, /<dd class="word">\[\[years\]\] years<\/dd>/);
  const head = text(about.match(/<dl class="facts">[\s\S]*?<\/dl>/)[0]).trim();
  assert.equal(head, 'In business 25 years Warranty on qualifying projects 13-month Emergency response 24/7 Coverage Nationwide');
});

test('H10: the map renders (headed check, log D3), so it stays and the CSP keeps frame-src for it', () => {
  const map = /<iframe [^>]*src="https:\/\/www\.google\.com\/maps\?q=1044%20Pulinski/.test(about);
  assert.ok(map, 'map box stays (owner asked for it)');
  assert.equal(/frame-src https:\/\/www\.google\.com;/.test(read('public/_headers')), map, 'frame-src open only while the map is there');
});

test('H10: head photo 16/10 below 820; table headers never break; Jobs column at least 3.5rem', () => {
  assert.match(css, /@media \(max-width: 819px\) \{ \.about-hero \.offset-fig \.frame \{ aspect-ratio: 16 \/ 10; \} \}/);
  assert.match(css, /\.areas th, \.areas th:nth-child\(2\) \{ white-space: nowrap; overflow-wrap: normal; \}/);
  assert.match(css, /\.areas :is\(th, td\):nth-child\(2\) \{ width: 3\.5rem; \}/);
  // 200% text (check-site): the table scrolls in its own box, and the "Prefer email?" address breaks
  assert.match(css, /\.where-build \.joblog-wrap \{ overflow-x: auto; \}/);
  assert.match(css, /\.hire \.sec-lede a \{ overflow-wrap: anywhere; \}/);
});

test('H11: no role thumbnails; a Field and an Office column from 1100, the column heading replaces the row label', () => {
  const js = read('public/js/careers.js');
  assert.ok(!/new Image|role-img|PHOTO|teamLabel\(r\.team\)/.test(js), 'no photo, no per-row label');
  assert.match(js, /for \(const t of \['field', 'office'\]\)/);
  assert.match(js, /col\.append\(el\('h3', teamLabel\(t\)\), ul\)/);
  assert.match(css, /@media \(min-width: 1100px\) \{ \.role-cols \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\); \} \}/);
  assert.match(careers, /<div class="role-cols" data-roles><\/div>/);
  // every role has an existing label, so two columns are allowed (H11: else one column)
  assert.ok(JSON.parse(read('public/data/roles.json')).every((r) => r.team === 'field' || r.team === 'office'));
});

test('H11: "2 minutes" twice (head ledger, form heading); no "What happens next"; no Apply now / Email us pair', () => {
  assert.equal((careers.match(/2 minutes/g) || []).length, 2);
  assert.match(careers, /<dd>About 2 minutes<\/dd>/);
  assert.match(careers, /<h2 id="apply-h" tabindex="-1">Apply in about 2 minutes<\/h2>/);
  assert.ok(!/What happens next|next-steps/.test(careers));
  assert.ok(!/>Email us</.test(careers));
  assert.equal((careers.match(/>Apply now</g) || []).length, 1, 'only the head button (r9 D2-device), not the old pair above the form');
  assert.match(careers, /Prefer email\? Write to <a href="mailto:employment@nmboc\.com">/);
  assert.match(careers, /<section id="apply" /);
  assert.match(careers, /href="\/careers\.html#apply"/, 'the header Apply link still lands on the form');
  for (const m of careers.match(/<[^>]*\bdata-note\b[^>]*>/g) || []) assert.match(m, /\bhidden\b/, 'placeholder boxes hidden');
});

test('H6: About and Careers end in the A3 action band: one h2, one .btn, one text link, no cite', () => {
  for (const [f, html] of [['about', about], ['careers', careers]]) {
    const all = html.match(/<section class="sec dark closer"[\s\S]*?<\/section>/g) || [];
    assert.equal(all.length, 1, f);
    const c = all[0];
    assert.match(c, /^<section class="sec dark closer" aria-labelledby="close-h"><div class="wrap closer-in"><h2 id="close-h">[^<]+<\/h2><p class="closer-act"><a class="btn" href="[^"]+">[^<]+<\/a> <a class="arrow-link" href="[^"]+"[^>]*>/, f);
    assert.equal((c.match(/class="btn"/g) || []).length, 1, f);
    assert.equal((c.match(/<a /g) || []).length, 2, f);
    assert.ok(!/<cite|<blockquote/.test(c), f);
    assert.ok(!/^The \w/.test(text(c.match(/<h2[^>]*>([^<]+)/)[1])), f);
    assert.ok(/<\/section>\s*<\/main>/.test(html.slice(html.indexOf(c))), `${f}: closer is the last band`);
  }
  assert.ok(!/line-end/.test(about), 'old strip with two bare links gone');
});
