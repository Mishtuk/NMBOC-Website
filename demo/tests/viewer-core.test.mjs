import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { makeIndex, jobOf, jobLine, placeName, captionOf, byPhase, photoSet, viewModel, LOOSE_HEADING, tourPhotos, hoverPlan, sample, spread, coverOf, srcsetOf, midSrc } from '../public/js/viewer-core.js';

const read = (p) => JSON.parse(fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'));
const ph = (slug, phase, job = '', cat = 'buildout') => ({ slug, phase, cat, job, alt: slug, w: [480, 960, 1600] });
// A: j1 (phases 1,2,2,5), j2 (5,5,5), j3 (5 x3); B: j4 (4); old photos: o1..o3
const photos = [
  ph('j1-1', 1, 'j1'), ph('j1-2a', 2, 'j1'), ph('j1-2b', 2, 'j1'), ph('j1-5', 5, 'j1'),
  ph('j2-5a', 5, 'j2'), ph('j2-5b', 5, 'j2'), ph('j2-5c', 5, 'j2'),
  ph('j3-5a', 5, 'j3'), ph('j3-5b', 5, 'j3'), ph('j3-5c', 5, 'j3'),
  ph('j4-5', 5, 'j4'), ph('j4-4', 4, 'j4'),
  ph('o1', 5, '', 'buildout'), ph('o2', 5, '', 'completed'), ph('o3', 0, '', 'team'), ph('o4', 5, '', 'buildout'),
];
const jobs = [
  { id: 'j1', storeType: 'Anchor store', building: 'A', town: 'Bridgeville, PA', photos: [{ slug: 'j1-5', phase: 5 }, { slug: 'j1-1', phase: 1 }, { slug: 'j1-2a', phase: 2 }, { slug: 'j1-2b', phase: 2 }] },
  { id: 'j2', storeType: 'Anchor store', building: 'A', town: 'Howell, NJ', photos: ['j2-5a', 'j2-5b', 'j2-5c'].map((s) => ({ slug: s, phase: 5 })) },
  { id: 'j3', storeType: 'Anchor store', building: 'A', town: 'Brick, NJ', photos: ['j3-5a', 'j3-5b', 'j3-5c'].map((s) => ({ slug: s, phase: 5 })) },
  { id: 'j4', storeType: 'Strip-center store', building: 'B', town: 'Middletown, PA', photos: [{ slug: 'j4-4', phase: 4 }, { slug: 'j4-5', phase: 5 }] },
];
const index = makeIndex(photos, jobs);
const slugs = (list) => list.map((p) => p.slug);

test('job lookup: a job photo finds its job, an old photo finds none', () => {
  assert.equal(jobOf(index, 'j2-5b').id, 'j2');
  assert.equal(jobOf(index, 'o1'), null);
  assert.equal(jobOf(index, 'nope'), null);
  assert.equal(jobLine(jobs[0]), 'Anchor store, Bridgeville PA');
  assert.equal(placeName('Montgomery Village, MD'), 'Montgomery Village MD');
  assert.equal(placeName('Somewhere'), 'Somewhere');
});
test('a job lists its photos in phase order, whatever order jobs.json has', () => {
  assert.deepEqual(slugs(index.byJob.get('j1')), ['j1-1', 'j1-2a', 'j1-2b', 'j1-5']);
  assert.deepEqual(byPhase([{ phase: 3, n: 'a' }, { phase: 1, n: 'b' }, { phase: 3, n: 'c' }]).map((p) => p.n), ['b', 'a', 'c']);
  assert.deepEqual(makeIndex(null, null).photos.size, 0);
});
test('viewer captions: "Phase N · name", else the category', () => {
  const phases = [{ short: 'Site and demolition' }, { short: 'Structure and framing' }];
  assert.equal(captionOf({ phase: 2, cat: 'buildout' }, phases), 'Phase 2 · Structure and framing');
  assert.equal(captionOf({ phase: 2, cat: 'buildout' }), 'Phase 2');
  assert.equal(captionOf({ phase: 0, cat: 'team' }), 'Our team');
  const vm = viewModel(index, 'j1-2b', phases);
  assert.equal(vm.heading, 'Anchor store, Bridgeville PA');
  assert.equal(vm.sub, undefined, 'no sub line (Q4)');
  assert.equal(vm.at, 2);
  assert.deepEqual(vm.items.map((i) => i.slug), ['j1-1', 'j1-2a', 'j1-2b', 'j1-5']);
  assert.equal(viewModel(index, 'missing'), null);
});
test('photo set (Q4): a job photo opens its whole job in phase order, whatever group it was clicked in', () => {
  const set = photoSet(index, 'j1-2b', ['o1', 'j1-2b', 'j2-5a']);
  assert.equal(set.job.id, 'j1');
  assert.deepEqual(slugs(set.items), ['j1-1', 'j1-2a', 'j1-2b', 'j1-5']);
  assert.equal(set.at, 2);
  assert.deepEqual(photoSet(index, 'j1-2b'), set, 'no group: the same job set');
});
test('photo set (Q4): a photo with no job opens the no-job photos of its group, in group order, no repeats', () => {
  const group = ['j1-1', 'o2', 'missing', 'o1', 'model-a-1', 'o2', 'j2-5a', 'o3'];
  const set = photoSet(index, 'o1', group);
  assert.equal(set.job, null);
  assert.deepEqual(slugs(set.items), ['o2', 'o1', 'o3'], 'job photos, unknown slugs and repeats left out');
  assert.equal(set.at, 1);
  assert.equal(photoSet(index, 'o3', group).at, 2);
});
test('photo set (Q4): a no-job photo not in its group, or with no group, opens alone; an unknown slug opens nothing', () => {
  assert.deepEqual(slugs(photoSet(index, 'o4', ['o1', 'o2']).items), ['o4']);
  assert.equal(photoSet(index, 'o4', ['o1', 'o2']).at, 0);
  assert.deepEqual(slugs(photoSet(index, 'o4').items), ['o4']);
  assert.deepEqual(slugs(photoSet(index, 'o4', []).items), ['o4']);
  assert.equal(photoSet(index, 'unknown', ['unknown']), null);
  assert.equal(photoSet(index, 'model-a-1', ['model-a-1']), null, 'a 3D still is not in the index');
});
test('viewer heading (Q6): a job names the job; a no-job set keeps one fixed heading whatever the categories', () => {
  const vm = viewModel(index, 'o1', [], ['o1', 'o2', 'o3']);
  assert.equal(vm.heading, LOOSE_HEADING);
  assert.equal(LOOSE_HEADING, 'Photos from NMBOC job sites');
  assert.deepEqual(vm.items.map((i) => i.caption), ['Phase 5', 'Phase 5', 'Our team'], 'each caption carries its own phase or category');
  assert.equal(viewModel(index, 'o1').items.length, 1);
  assert.equal(viewModel(index, 'j4-5', [], ['o1']).heading, 'Strip-center store, Middletown PA');
  assert.deepEqual(Object.keys(viewModel(index, 'j4-5')).sort(), ['at', 'heading', 'items'], 'no related or sub (Q4)');
});
test('spread takes one from each group in turn', () => {
  assert.deepEqual(spread(['a1', 'a2', 'a3', 'b1', 'c1', 'c2'], (x) => x[0], 5), ['a1', 'b1', 'c1', 'a2', 'c2']);
  assert.deepEqual(spread([], (x) => x, 3), []);
});
test('tour panel photos: building type + phase, spread across jobs, capped', () => {
  assert.deepEqual(slugs(tourPhotos(index, 'A', 5)), ['j1-5', 'j2-5a', 'j3-5a', 'j2-5b', 'j3-5b', 'j2-5c', 'j3-5c']);
  assert.equal(tourPhotos(index, 'A', 5, 3).length, 3);
  assert.deepEqual(slugs(tourPhotos(index, 'B', 5)), ['j4-5']);
  assert.deepEqual(tourPhotos(index, 'C', 1), []);
  assert.deepEqual(tourPhotos(index, 'A', 7), []);
});
test('hover: a card in a job cycles that job own photos by phase (one photo: zoom only), else the mixed pick', () => {
  const mixed = [{ slug: 'm1', phase: 1 }, { slug: 'm2', phase: 2 }];
  const own = hoverPlan('j1-5', index.byJob.get('j1'), mixed);
  assert.equal(own.mode, 'job');
  assert.deepEqual(slugs(own.seq), ['j1-1', 'j1-2a', 'j1-2b'], 'phase order, never the card\'s own photo');
  const small = hoverPlan('j4-5', index.byJob.get('j4'), mixed);
  assert.equal(small.mode, 'job', 'a job with 2 photos cycles its own too');
  assert.ok(small.seq.length === 1 && small.seq[0].slug !== 'j4-5');
  assert.deepEqual(hoverPlan('x', [{ slug: 'x', phase: 3 }], mixed), { mode: 'job', seq: [] }, 'one photo: only zooms');
  assert.deepEqual(hoverPlan('o1', [], mixed), { mode: 'mixed', seq: mixed }, 'no job: mixed');
  const big = Array.from({ length: 14 }, (_, i) => ({ slug: `b${i}`, phase: 1 + Math.floor(i / 2) }));
  const long = hoverPlan('b13', big, mixed).seq;
  assert.equal(long.length, 6);
  assert.ok(long.every((p, i) => !i || p.phase >= long[i - 1].phase), 'still in phase order after sampling');
  assert.deepEqual(sample([1, 2, 3], 6), [1, 2, 3]);
  assert.deepEqual(sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3), [1, 5, 9]);
});
test('job card cover is the latest-phase photo (the first listed at that phase)', () => {
  assert.equal(coverOf([{ slug: 'a', phase: 1 }, { slug: 'b', phase: 5 }, { slug: 'c', phase: 5 }, { slug: 'd', phase: 3 }]).slug, 'b');
  assert.equal(coverOf([]), null);
});
test('image sources use the sizes a photo has', () => {
  assert.equal(srcsetOf({ slug: 'x', w: [480, 960] }), '/media/x-480.webp 480w, /media/x-960.webp 960w');
  assert.equal(midSrc({ slug: 'x', w: [480, 960, 1600] }), '/media/x-960.webp');
  assert.equal(midSrc({ slug: 'x', w: [480] }), '/media/x-480.webp');
});
test('the built data hangs together: every job photo is in photos.json under its job, in a real phase, and a job caption names its client from the data', () => {
  const p = read('public/data/photos.json'), j = read('public/data/jobs.json');
  const idx = makeIndex(p, j);
  for (const job of j) {
    assert.ok(['A', 'B', 'C'].includes(job.building), job.id);
    assert.ok(job.photos.length >= 1);
    for (const x of job.photos) {
      const e = idx.photos.get(x.slug);
      assert.ok(e, `${x.slug} missing from photos.json`);
      assert.equal(e.job, job.id);
      assert.equal(e.phase, x.phase);
      assert.ok(x.phase >= 1 && x.phase <= 7);
    }
    assert.ok(jobLine(job).startsWith(`${job.client || job.storeType}, `), job.id);
    assert.ok(job.client, `${job.id} has a client`);
  }
  for (const job of j) assert.equal(photoSet(idx, job.photos[0].slug).items.length, job.photos.length, `${job.id}: the viewer set is the whole job`);
});
test('Q4: the viewer has three rows only and a visible counter; no strips', () => {
  const src = fs.readFileSync(new URL('../public/js/viewer.js', import.meta.url), 'utf8');
  assert.match(src, /dlg\.append\(top, stage, cap\)/);
  assert.match(src, /el\('span', 'pv-count'\)/);
  assert.ok(!/More from this job|Related work|pv-sub/.test(src));
});
