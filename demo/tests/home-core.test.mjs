import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { coveredBy, hotspotHref, careHotspots, phaseFromQuery, phaseFromHash, phaseCaption, firstSentence } from '../public/js/home-core.js';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const tour = JSON.parse(read('public/data/tour.json'));

test('covered by (r8 section 5): 1 and 3-6 retail and construction, 2 construction only, 7 maintenance', () => {
  assert.deepEqual(coveredBy(1).map((c) => c.text), ['Retail build-outs', 'Ground-up retail']);
  assert.deepEqual(coveredBy(2).map((c) => c.text), ['Ground-up retail']);
  assert.deepEqual(coveredBy(4).map((c) => c.text), ['Retail build-outs', 'Ground-up retail']);
  assert.deepEqual(coveredBy(7).map((c) => c.text), ['Facility maintenance']);
});

test('hotspot links accept only plain ids; every phase-7 hotspot in tour.json gets one', () => {
  assert.equal(hotspotHref('a-hvac'), '/request-service.html?issue=a-hvac');
  for (const bad of ['', 'x-hvac', 'a-HVAC', 'a-hvac&x=1', '../a-hvac', undefined]) assert.equal(hotspotHref(bad), null, String(bad));
  for (const b of tour.buildings) assert.equal(careHotspots(b).length, b.hotspots.filter((h) => h.phases.includes(7)).length);
});

test('?phase=N is 1-7 or ignored', () => {
  assert.equal(phaseFromQuery('?phase=3'), 3);
  for (const q of ['', '?phase=0', '?phase=8', '?phase=x', '?phase=2.5']) assert.equal(phaseFromQuery(q), undefined, q);
  assert.equal(phaseCaption(4, 'Close-in and finishes'), 'Phase 4 · Close-in and finishes');
});

test('tour.json stepper names follow COPY', () => {
  assert.deepEqual(tour.phases.map((p) => p.short), ['Site and demolition', 'Structure and framing', 'MEP rough-in', 'Close-in and finishes', 'Fixtures and storefront', 'Opening day', 'Ongoing care 24/7']);
});

test('no-JS words in the pages match tour.json (7 phase cards in the Home hero, 7 figures on the tour page)', () => {
  const A = tour.buildings[0];
  const home = read('src/pages/index.html');
  for (const p of tour.phases) {   // D20: the hero is the phases section; every card is plain HTML
    // r8 G8: one sentence per card; phase 1 covers a remodel and a new pad (r8 section 5), the rest are tour.json's first sentence
    const say = p.n === 1 ? 'On a remodel we strip out the old interior; on a new pad we clear the site and set footings.' : firstSentence(A.phases[p.n]);
    assert.ok(home.includes(`<p>${say}</p>`), `Home phase ${p.n} text`);
    assert.ok(home.includes(`<span class="build__num" aria-hidden="true">0${p.n}</span> <span><span class="vh">Phase ${p.n}: </span>${p.title}</span></h2>`), `Home phase ${p.n} title`);
  }
  const page = read('src/pages/tour.html');
  assert.equal((page.match(/<figure data-phase="[1-7]">/g) || []).length, 7);
  for (const p of tour.phases) assert.ok(page.includes(`<strong>${p.title}</strong>${A.phases[p.n]}</figcaption>`), `phase ${p.n}`);
});

test('first sentence: one line per phase, every building', () => {
  assert.equal(firstSentence('Lights on, lot striped, doors open. We hand over a store.'), 'Lights on, lot striped, doors open.');
  assert.equal(firstSentence('No full stop'), 'No full stop');
  for (const b of tour.buildings) for (const t of Object.values(b.phases)) assert.ok(firstSentence(t).length > 10 && firstSentence(t).length < t.length + 1);
});

test('tour hash #p= is 1 to 7 or ignored, like ?phase=', () => {
  assert.equal(phaseFromHash('#b=A&p=3'), 3);
  for (const h of ['', '#b=Z&p=99', '#p=0', '#p=x', '#p=2.5', '#p=', '#b=A']) assert.equal(phaseFromHash(h), undefined, h);
});
