import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fillPhotos, fillBuildValues, foundingYear } from '../tools/fill-photos.mjs';

const demo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const none = { warn: () => {} };

test('founding year comes from CONTEXT.md', () => {
  assert.equal(foundingYear(path.join(demo, '..', 'CONTEXT.md')), 2001);
  assert.equal(foundingYear(path.join(os.tmpdir(), 'no-such-context.md')), null);
});

test('[[years]] is the build year minus the founding year, in the site time zone', () => {
  const ctx = path.join(demo, '..', 'CONTEXT.md');
  assert.equal(fillBuildValues('<b>[[years]]</b> years', { now: new Date('2026-12-10T15:00:00Z'), contextFile: ctx }), '<b>25</b> years');
  assert.equal(fillBuildValues('[[years]]', { now: new Date('2027-03-01T12:00:00Z'), contextFile: ctx }), '26');
  // New Year's Eve evening in Pennsylvania is already 2027 in UTC: the site year is still 2026
  assert.equal(fillBuildValues('[[years]]', { now: new Date('2027-01-01T03:00:00Z'), contextFile: ctx }), '25');
});

test('[[asof]] is a <time> with the build year, no badge', () => {
  const out = fillBuildValues('As of [[asof]].', { now: new Date('2026-12-10T15:00:00Z') });
  assert.equal(out, 'As of <time datetime="2026">2026</time>.');
  assert.equal(fillBuildValues('[[asof]]', { now: new Date('2027-01-01T03:00:00Z') }), '<time datetime="2026">2026</time>');
});

test('a missing founding line leaves the marker and warns; other text is untouched', () => {
  const warned = [];
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'bv-')), 'CONTEXT.md');
  fs.writeFileSync(f, 'nothing about a founding year here');
  const out = fillBuildValues('x [[years]] y [[photo]]', { contextFile: f, warn: (m) => warned.push(m) });
  assert.equal(out, 'x [[years]] y [[photo]]');
  assert.equal(warned.length, 1);
});

test('fillPhotos fills both values on a page', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'bv-'));
  const html = fillPhotos('<p>[[years]] years, as of [[asof]]</p>', { root, media: [], tour: null, jobs: [], now: new Date('2026-06-01T12:00:00Z'), ...none });
  assert.equal(html, '<p>25 years, as of <time datetime="2026">2026</time></p>');
});

test('the built Home page has no unfilled build-value marker', () => {
  for (const p of ['index.html', 'tour.html']) assert.doesNotMatch(fs.readFileSync(path.join(demo, 'public', p), 'utf8'), /\[\[(years|asof)\]\]/, p);
});

// jobs.json "cover" (r7 K13): the Ross Sunnyside card shows the Ross storefront, not a photo with another chain's sign
test('jobs.json cover names a photo of its own job; Ross Sunnyside is the Ross storefront', () => {
  const jobs = JSON.parse(fs.readFileSync(path.join(demo, 'public', 'data', 'jobs.json'), 'utf8'));
  for (const j of jobs.filter((x) => x.cover)) assert.ok(j.photos.some((p) => p.slug === j.cover), `${j.id}: cover ${j.cover}`);
  assert.equal(jobs.find((j) => j.id === 'anchor-sunnyside-ny').cover, 'job-anchor-sunnyside-ny-p5-3');
});

test('job cards use the cover field when a job has one', () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'bv-'));
  const root = path.join(base, 'public');
  fs.mkdirSync(path.join(root, 'media'), { recursive: true });
  fs.mkdirSync(path.join(root, 'data'));
  for (const s of ['a-p1-1', 'a-p5-1', 'a-p5-3']) for (const w of [480, 960]) fs.writeFileSync(path.join(root, 'media', `${s}-${w}.webp`), 'x');
  fs.writeFileSync(path.join(root, 'data', 'joblog.json'), JSON.stringify({ rows: [{ id: 'a', month: '2026-09', status: 'Open', client: 'Ross', town: 'Sunnyside', state: 'NY', path: 'projects/ross.html' }] }));
  const media = ['a-p1-1', 'a-p5-1', 'a-p5-3'].map((slug) => ({ slug, sizes: [480, 960], width: 960, height: 720, alt: slug }));
  const photos = [{ slug: 'a-p1-1', phase: 1 }, { slug: 'a-p5-1', phase: 5 }, { slug: 'a-p5-3', phase: 5 }];
  const card = (cover) => fillPhotos('[[jobcards n=1]]', { root, media, tour: null, now: new Date(), ...none, jobs: [{ id: 'a', photos, ...(cover ? { cover } : {}) }] });
  assert.match(card(), /a-p5-1-/);               // no cover field: the latest-phase rule
  assert.match(card('a-p5-3'), /a-p5-3-/);
  assert.doesNotMatch(card('a-p5-3'), /a-p5-1-/);
  assert.match(card('nope'), /a-p5-1-/);         // a cover that is not in the job is ignored
});
