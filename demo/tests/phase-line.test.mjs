// r8 G5, G12, r9 H12: the phase line on job cards (Home, Tour, the Projects wall), the job page phase index. Reads the built pages (node tools/build.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { phaseSpan, phaseRow } from '../tools/fill-photos.mjs';

const pub = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const read = (p) => fs.readFileSync(path.join(pub, p), 'utf8');
const rows = JSON.parse(read('data/joblog.json')).rows;
const phases = JSON.parse(read('data/tour.json')).phases;
const txt = (h) => h.replace(/<[^>]+>/g, '');   // tools/nobr.mjs wraps short tails ("phase 6") in spans
const onOf = (pl) => [...pl.matchAll(/<i( class="on")?><\/i>/g)].map((m, i) => (m[1] ? i + 1 : 0)).filter(Boolean);

test('phase wording: ruling examples', () => {
  const words = (n) => phaseRow(n).match(/aria-label="([^"]+)"/)[1];
  assert.equal(words([1, 1, 1, 1, 2, 3, 3]), '7 photos from phases 1 to 3');
  assert.equal(words([5]), '1 photo from phase 5');
  assert.equal(words([1, 2, 2, 3, 5, 5]), '6 photos from phases 1 to 3 and 5');
  assert.equal(phaseSpan([2, 3]), 'phases 2 and 3');
  assert.equal(phaseSpan([1, 3, 6]), 'phases 1, 3 and 6');
});

test('job cards on Home and Tour: seven dots, label = visible words, no store type, Columbia MD 1 2 3, Sunnyside NY 1 2 3 5', () => {
  const seen = new Map();
  for (const page of ['index.html', 'tour.html']) {
    const html = read(page);
    const cards = [...html.matchAll(/<li class="jobcard">[\s\S]*?<\/li>/g)].map((m) => m[0]);
    assert.ok(cards.length >= 4, page);
    for (const c of cards) {
      assert.ok(!/jobcard-d|Anchor store|Strip-center store|Pad building|Store project/.test(c), `${page}: old sentence or store type`);
      const pl = c.match(/<span class="pl" role="img" aria-label="([^"]+)">((?:<i[^>]*><\/i>){7})<\/span>\n<span>(.*?)<\/span><\/p>/s);
      assert.ok(pl, `${page}: phase line markup`);
      assert.equal(txt(pl[3]), pl[1], 'aria-label is the visible words');
      seen.set(c.match(/href="\/([^"]+)"/)[1], onOf(pl[2]));
    }
  }
  const dotsFor = (id) => seen.get(rows.find((r) => r.id === id).path);
  assert.deepEqual(dotsFor('anchor-columbia-md'), [1, 2, 3]);
  assert.deepEqual(dotsFor('anchor-sunnyside-ny'), [1, 2, 3, 5]);
});

test('Projects job wall (r9 H12): the job cards carry the phase line (the log table is gone), dots match the job page', () => {
  const html = read('projects.html');
  assert.ok(!/<table class="joblog"|jl-ph/.test(html));
  const cards = [...html.matchAll(/<li class="jobcard[^>]*>[\s\S]*?<\/li>/g)].map((m) => m[0]);
  assert.equal(cards.length, rows.length);
  cards.forEach((c, i) => {
    const pl = c.match(/<span class="pl" role="img" aria-label="([^"]+)">((?:<i[^>]*><\/i>){7})<\/span>\n<span class="status">(.*?)<\/span><\/p>/s);   // class="status": a value several jobs share (kit list rule)
    assert.ok(pl, rows[i].id);
    assert.equal(txt(pl[3]), pl[1], 'aria-label is the visible words');
    assert.deepEqual(onOf(pl[2]), [...new Set(rows[i].phases)].sort((a, b) => a - b));
    assert.ok(c.includes(`href="/${rows[i].path}"`));
  });
});

test('job pages: rail of 7 rows, counts add up to the photo total, each link lands on a photo whose caption names that phase', () => {
  for (const r of rows) {
    const html = read(r.path);
    const nav = html.match(/<nav class="sp-idx" aria-label="Photos by build phase"><ol class="plx">([\s\S]*?)<\/ol><p class="plx-say">Sorted by build phase, as read from each photo\.<\/p><\/nav>/);
    assert.ok(nav, `${r.path}: rail`);
    assert.ok(html.indexOf('class="sp-idx"') < html.indexOf('class="sp-grid sp-gal sp-ph"'), 'rail before the grid in the DOM');
    const lis = [...nav[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
    assert.equal(lis.length, 7);
    const grid = html.match(/<ul class="sp-grid sp-gal sp-ph"[^>]*>([\s\S]*?)<\/ul>/)[1];
    const total = (grid.match(/<li[ >]/g) || []).length;
    assert.equal(total, r.phases.length, `${r.path}: grid shows every photo`);
    let sum = 0;
    lis.forEach((li, i) => {
      const n = i + 1, ct = li.match(/<span class="ct">([^<]+)<\/span>/)[1];
      if (li.startsWith('<a ')) {
        const c = +ct.match(/^(\d+) photos?$/)[1];
        sum += c;
        assert.match(li, new RegExp(`^<a href="#ph-${n}">`));
        const target = grid.match(new RegExp(`<li id="ph-${n}">[\\s\\S]*?<figcaption class="ph-first"><span class="num">0${n}</span>(.*?)</figcaption>`));
        assert.ok(target, `${r.path}: #ph-${n} target`);
        assert.equal(txt(target[1]).trim(), phases[n - 1].title);
        assert.equal([...grid.matchAll(/<figcaption>(.*?)<\/figcaption>/g)].filter((m) => txt(m[1]) === `Phase ${n}`).length, c - 1);
      } else {
        assert.equal(ct, 'no photos posted');
        assert.ok(!grid.includes(`id="ph-${n}"`));
      }
    });
    assert.equal(sum, total, `${r.path}: counts add up`);
    for (const h of ['Photos', 'In 3D', 'Related work']) assert.match(html, new RegExp(`>${h}<span class="vh">.+?</h2>`), `${r.path}: heading ${h}, unique name for the kit's duplicate-heading check`);
    assert.ok(/<figcaption>A typical (?:anchor store|strip-center store|pad building) in 3D, not this building\.<\/figcaption>/.test(html.replace(/<\/?span[^>]*>/g, '')) || html.includes('<figcaption>This job in 3D, modelled from our job photos; sizes are estimates.</figcaption>'));   // nobr.mjs wraps "pad building" in a span
    assert.ok(!/content-visibility/.test(html));
  }
});
