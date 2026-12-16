// Q3b B1: the card table (data/card-plan.json) from the solver: related rows and card photos that spread the photos over the site.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildModels, renderJobPage, renderStatePage, renderNewsItemPage, CARD_PLAN, plannedRelated, relatedJobs } from '../tools/seo-pages.mjs';

const demo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const models = buildModels();
const jobs = models.jobs, byId = new Map(jobs.map((j) => [j.id, j]));
const byPath = new Map(jobs.map((j) => [j.path, j]));
const ONLY = 'job-anchor-lake-grove-ny-p2-1';   // Lake Grove has one photo: its post and its card must show it
assert.ok(CARD_PLAN.skip.length >= 20, 'skip list present: the skip test must not pass on an empty set');
const skip = new Set(CARD_PLAN.skip);
const coverOf = (j) => (j.photos.find((p) => p.slug === j.coverSlug) || [...j.photos].sort((a, b) => b.phase - a.phase)[0]).slug;
const tier = (j, k) => (j.brand && k.brand === j.brand ? 0 : k.state === j.state ? 1 : j.status && k.status === j.status ? 2 : 3);
const body = (html) => [...html.matchAll(/<img [^>]*?src="\/media\/([a-z0-9-]+)-\d+\.webp" alt="[^"]/g)].map((m) => m[1]);   // photos with alt text: menu thumbnails (alt="") are navigation

test('card plan: every card photo belongs to its job and is never a skip photo (a cover aside)', () => {
  const pages = new Set([...jobs.map((j) => j.path), ...models.states.map((s) => s.path), ...models.newsItems.filter((m) => m.job).map((m) => m.path)]);
  for (const [page, cards] of Object.entries(CARD_PLAN.cards)) {
    assert.ok(pages.has(page), `${page} is a page`);
    for (const [id, slug] of Object.entries(cards)) {
      const j = byId.get(id);
      assert.ok(j?.photos.some((p) => p.slug === slug), `${page}: ${slug} is a photo of ${id}`);
      assert.ok(!skip.has(slug) || coverOf(j) === slug, `${page}: ${slug} is a skip photo`);
    }
  }
});

test('card plan: every related row is 3 distinct other jobs and keeps the tiers brand > state > stage > rest', () => {
  assert.equal(Object.keys(CARD_PLAN.related).length, jobs.length);
  for (const j of jobs) {
    const ids = CARD_PLAN.related[j.path];
    assert.equal(new Set(ids).size, 3, j.path);
    assert.ok(!ids.includes(j.id), j.path);
    const chosen = ids.map((id) => byId.get(id)), worst = Math.max(...chosen.map((k) => tier(j, k)));
    for (const k of jobs) if (k !== j && !chosen.includes(k)) assert.ok(tier(j, k) >= worst, `${j.path}: ${k.id} outranks a chosen job`);
    const shown = plannedRelated(j, jobs);   // shown in relatedJobs' own tier order
    assert.deepEqual(shown.map((k) => k.id).sort(), [...ids].sort());
    assert.deepEqual(shown.map((k) => tier(j, k)), shown.map((k) => tier(j, k)).sort((a, b) => a - b));
  }
  const j = jobs[0];   // a stale or broken entry falls back to today's rule
  const keep = CARD_PLAN.related[j.path];
  for (const bad of [undefined, ['nope', 'nope', 'nope'], [j.id, keep[0], keep[1]], [keep[0], keep[0], keep[1]]]) {
    CARD_PLAN.related[j.path] = bad;
    assert.deepEqual(plannedRelated(j, jobs), relatedJobs(j, jobs));
  }
  CARD_PLAN.related[j.path] = keep;
});

test('card plan: no job, state or news page shows a photo twice in its body (state head slides included)', () => {
  const pages = [...jobs.map((j) => [j.path, renderJobPage(j, models)]), ...models.states.map((s) => [s.path, renderStatePage(s, models)]),
    ...models.newsItems.map((m) => [m.path, renderNewsItemPage(m, models)])];
  assert.ok(pages.length > 70);
  for (const [p, html] of pages) {
    const own = new Set(byPath.get(p)?.photos.map((x) => x.slug));   // a job page's own head and gallery show its own photos twice by design; nothing else repeats
    const s = body(html).filter((x) => !own.has(x) && x !== ONLY);
    assert.deepEqual(s.filter((x, i) => s.indexOf(x) !== i), [], p);
    if (p.startsWith('projects/')) assert.equal((html.match(/<li class="jobcard/g) || []).length, 3, `${p}: 3 related cards`);
  }
});

test('card plan: Home, Projects and Tour walls keep each job cover', () => {
  for (const f of ['index.html', 'projects.html', 'tour.html']) {
    const html = fs.readFileSync(path.join(demo, 'public', f), 'utf8');
    const cards = [...html.matchAll(/<li class="jobcard[^"]*"[^>]*>(.*?)<\/li>/gs)].map((m) => m[1]);
    assert.ok(cards.length >= 4, f);
    for (const c of cards) {
      const j = jobs.find((x) => c.includes(`href="/${x.path}"`)), s = /<img src="\/media\/([a-z0-9-]+)-\d+\.webp"/.exec(c)?.[1];
      assert.equal(s, coverOf(j), `${f}: ${j.path}`);
    }
  }
});

test('card plan: rendering is stable (two model builds give identical pages)', () => {
  const again = buildModels();
  const html = (m) => [...m.jobs.map((j) => renderJobPage(j, m)), ...m.states.map((s) => renderStatePage(s, m)), ...m.newsItems.map((n) => renderNewsItemPage(n, m))].join('\n');
  assert.equal(html(again), html(models));
});

test('card plan: a state page without its plan entry shows no head-slide photo on a card (Pennsylvania)', () => {
  const st = models.states.find((s) => s.path === 'where-we-build/pennsylvania.html'), saved = CARD_PLAN.cards[st.path];
  assert.ok(saved, 'Pennsylvania has a plan entry');
  delete CARD_PLAN.cards[st.path];
  try {
    const s = body(renderStatePage(st, models));
    assert.deepEqual(s.filter((x, i) => s.indexOf(x) !== i), []);
    assert.equal(s.filter((x) => x === 'job-anchor-bridgeville-pa-p6-1').length, 1, 'the head photo shows once, not again on the Bridgeville card');
  } finally { CARD_PLAN.cards[st.path] = saved; }
});
