// r9 order B3 (Home below the hero): r8 section 5 fact in coveredBy(), r8 G6 services chart, r8 G8 Home cuts and cards,
// r9 H15 Latest jobs. Static checks on the built page; page heights at 1280 and 390 are measured in the browser (r9/log.md B3).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { coveredBy } from '../public/js/home-core.js';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const html = read('../public/index.html');
const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
const css = read('../public/css/hero.css');
const b3 = css.slice(css.indexOf('/* B3: Home below the hero'));
const txt = (s) => s.replace(/<\/?(span|b|time|a)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const onOf = (dots) => [...dots.matchAll(/<i( class="on")?><\/i>/g)].map((m, i) => (m[1] ? i + 1 : 0)).filter(Boolean);
const section = (id) => { const i = main.indexOf(`id="${id}"`); return main.slice(main.lastIndexOf('<section', i), main.indexOf('</section>', i)); };
const chart = section('services');
const rows = [...chart.matchAll(/<p class="pl-row"><span class="pl" role="img" aria-label="([^"]+)">((?:<i[^>]*><\/i>){7})<\/span>\r?\n<span>(.*?)<\/span><\/p>/g)];

test('one fact: chart labels, coveredBy() and the build-outs page all say a build-out covers 1, 3, 4, 5, 6', () => {
  const BO = [1, 3, 4, 5, 6];
  const row = (name) => rows.find((r) => r[1].startsWith(`${name}:`));
  assert.deepEqual(onOf(row('Retail build-outs')[2]), BO, 'chart dots');
  assert.equal(row('Retail build-outs')[1], 'Retail build-outs: phases 1 and 3 to 6 of 7', 'chart label');
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7].filter((n) => coveredBy(n).some((c) => c.text === 'Retail build-outs')), BO, 'coveredBy()');
  const rbo = read('../src/pages/retail-build-outs.html');
  const links = rbo.slice(rbo.indexOf('<div class="phase-links">'), rbo.indexOf('</div>', rbo.indexOf('<div class="phase-links">')));
  assert.deepEqual([...links.matchAll(/<span class="numeral" aria-hidden="true">(\d)<\/span>/g)].map((m) => +m[1]), BO, '.phase-links');
  // the other two rows follow the same rule
  assert.deepEqual(onOf(row('Ground-up retail')[2]), [1, 2, 3, 4, 5, 6].filter((n) => coveredBy(n).some((c) => c.text === 'Ground-up retail')));
  assert.deepEqual(onOf(row('Facility maintenance')[2]), [7]);
  assert.deepEqual(coveredBy(7).map((c) => c.text), ['Facility maintenance']);
});

test('G6 chart: three tracks, label = service + the visible words, numbered header hidden, lede, plain ground-up line', () => {
  assert.equal(rows.length, 3);
  for (const r of rows) {
    const [name, said] = r[1].split(': ');
    assert.equal(said[0].toUpperCase() + said.slice(1), txt(r[3]), `${name}: visible words match the label`);
  }
  assert.match(chart, /<li class="chart-h" aria-hidden="true"><span>Service<\/span><span class="chart-n">(<span>\d<\/span>){7}<\/span><\/li>/);
  assert.ok(chart.includes("A store's life in seven phases, and which of our services takes each one."), 'lede');
  assert.ok(!/schedule accountability|quality execution|operational readiness/.test(main), 'ground-up jargon gone');
  // dots: 12 px on a 2.25rem pitch from 1100, 10 px below; no guides, no motion, no hover in the chart rules
  assert.match(b3, /\.chart \.pl \{ --d: 10px;/);
  assert.match(b3, /\.chart \.pl \{ --d: 12px; --gap: calc\(var\(--pitch\) - var\(--d\)\)/);
  const chartCss = b3.slice(0, b3.indexOf('/* r9 H15')).replace(/\/\*[\s\S]*?\*\//g, '');
  assert.ok(!/:hover|transition|animation|guide|::after/.test(chartCss), 'no hover, motion or column guides');
});

test('G8: five sections after the hero, in order; facts band, career row and closer links gone', () => {
  const after = [...main.matchAll(/<section class="([^"]*)"(?: id="([^"]*)")?[^>]*>/g)].slice(1).map((m) => m[2] || m[1]);
  assert.equal(after.length, 5, after.join(' | '));
  assert.equal(after[0], 'services');
  assert.equal(after[1], 'job-log');
  assert.ok(/\[\[brands|class="logos|logo-/.test(main.slice(main.indexOf('<section class="sec wall"'), main.indexOf('id="news-h"'))), 'brand wall third');
  assert.ok(main.indexOf('id="news-h"') > main.indexOf('facts-line'), 'news row fourth');
  assert.match(after[4], /closer/);
  assert.ok(!/facts-band|home-career|need-links|rail-phone|Nationwide project capabilities|NMBOC in four facts/.test(main));
});

test('G8 facts line under the wall: years from [[years]], as-of <time>, Nationwide linked to Where we build', () => {
  const line = main.match(/<p class="facts-line">.*?<\/p>/s)?.[0] || '';
  const year = +new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric' }).format(new Date());
  assert.ok(line.includes(`${year - 2001} years in business since 2001, as of <time datetime="${year}">${year}</time>`), line);
  assert.match(txt(line), /24\/7 emergency response/);
  assert.match(txt(line), /13-month warranty on qualifying projects/);
  assert.match(line, /<a href="\/about\.html#where-h">Nationwide<\/a>/);
  assert.ok(read('../public/about.html').includes('id="where-h"'), 'the link target exists');
  assert.ok(!/\[\[(years|asof)\]\]/.test(html));
});

test('G8 no photo twice on Home (every <img> in main, slideshow slides included)', () => {
  const slugs = [...main.matchAll(/<img\b[^>]*?\bsrc="\/media\/([a-z0-9-]+?)-\d+\.(?:webp|jpe?g|png)"/g)].map((m) => m[1]);
  assert.ok(slugs.length > 20);
  const twice = slugs.filter((s, i) => slugs.indexOf(s) !== i);
  assert.deepEqual(twice, []);
});

test('G8 repeats at 1280: phone at most 4 times (the Something-needs-fixing card too, CQ2-6), "Request service" at most 4 (header, hero, closer, footer list)', () => {
  // what shows at 1280: no scripts or JSON-LD, no closed menu dialog, no phone action bar (display: none from 51.25em), no .vh text
  const shown = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<dialog[\s\S]*?<\/dialog>/g, '')
    .replace(/<nav class="actionbar"[\s\S]*?<\/nav>/g, '').replace(/<span class="vh">[^<]*<\/span>/g, '');
  const words = shown.replace(/<[^>]+>/g, ' ');
  assert.ok(/@media \(min-width: 51\.25em\) \{\s*\.actionbar \{ display: none; \}/.test(read('../public/css/site.css')), 'action bar hidden at 1280');
  assert.ok((words.match(/888-340-6900/g) || []).length <= 4, 'phone');
  assert.ok((words.match(/Request service(?! for)/g) || []).length <= 4, '"Request service"');
  const links = [...shown.matchAll(/<a\b[^>]*>([^<]*)<\/a>/g)].map((m) => m[1].trim()).filter((t) => /^Request service$/.test(t));
  assert.equal(links.length, 4, 'exactly those words on the four links');
  assert.ok(!/Request a service|Request Service/.test(words), 'one wording');
});

test('G8 phase cards: numeral, title, one sentence, caption; no "Phase N of 7" or "Covered by"; h2 name says the phase', () => {
  const cards = [...main.matchAll(/<article class="build__step"[\s\S]*?<\/article>/g)].map((m) => m[0]);
  assert.equal(cards.length, 7);
  cards.forEach((c, i) => {
    assert.ok(!/Phase \d of 7|Covered by|class="covered"|build__of/.test(c), `card ${i + 1}`);
    const h2 = c.match(/<h2 [^>]*>([\s\S]*?)<\/h2>/)[1];
    assert.match(h2, new RegExp(`^<span class="build__num" aria-hidden="true">0${i + 1}</span> <span><span class="vh">`), `card ${i + 1}: numeral hidden, hidden phase words first`);
    assert.match(txt(h2.replace(/<span class="build__num"[^>]*>\d+<\/span>/, '')), new RegExp(`^Phase ${i + 1}: \\S`), `card ${i + 1}: name says the phase`);
    const body = c.slice(c.indexOf('</h2>'));
    const p = [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => txt(m[1]));
    assert.equal(p.length, 1, `card ${i + 1}: one sentence`);
    assert.equal((p[0].match(/[.!?](\s|$)/g) || []).length, 1, `card ${i + 1}: one sentence`);
  });
  assert.match(txt(cards[0]), /On a remodel we strip out the old interior; on a new pad we clear the site and set footings\./);
  assert.ok(!/href="\/tour\.html"/.test(cards[6]), 'phase 7 card: no second tour link');
});

test('H15 Latest jobs: five cards, the newest leads two columns at 16:9 (16:10 under 640), title --step-1', () => {
  const jobs = section('job-log');
  assert.equal((jobs.match(/<li class="jobcard">/g) || []).length, 5);
  assert.match(b3, /#job-log \.jobcard:first-child \{ grid-column: span 2; \}/);
  assert.match(b3, /#job-log \.jobcard:first-child \.frame \{ aspect-ratio: 16 \/ 9; \}/);
  assert.match(b3, /@media \(max-width: 639px\) \{ #job-log \.jobcard:first-child \.frame \{ aspect-ratio: 16 \/ 10; \} \}/);
  assert.match(b3, /#job-log \.jobcard:first-child h3 \{ font-size: var\(--step-1\); \}/);
});

test('closer (H6 for Home): heading kept, three cards, no cite or quote, no links under it, the Apply card carries the career line', () => {
  const closer = main.slice(main.indexOf('<section class="sec dark closer"'));
  assert.match(closer, /<h2 id="need-h">What do you need today\?<\/h2>/);
  assert.equal((closer.match(/<li class="need-card">/g) || []).length, 3);
  assert.ok(!/<cite|<blockquote|need-links|arrow-link/.test(closer));
  assert.match(txt(closer), /Looking for work We welcome people starting or growing a career in retail construction and field operations\. Applying takes about 2 minutes on a phone\. Apply/);
});
