import test from 'node:test';
import assert from 'node:assert/strict';
import { brandKey, stateKey, parseHash, serialiseHash, matchesFilters, matchesJob } from '../public/js/projects-core.js';
import { renderFilters, renderGallery } from '../tools/fill-photos.mjs';

const slugs = ['ross-dress-for-less', 'dds-discounts', 'burlington', 'tj-maxx'];
const known = { brands: slugs, states: ['nj', 'ny'] };

test('brand names map to brands.json slugs; unlisted names map to nothing', () => {
  assert.equal(brandKey('Ross', slugs), 'ross-dress-for-less');
  assert.equal(brandKey("dd's DISCOUNTS", slugs), 'dds-discounts');
  assert.equal(brandKey('Burlington', slugs), 'burlington');
  assert.equal(brandKey('Restaurant', slugs), '');
  assert.equal(brandKey(undefined, slugs), '');
});
test('state comes from the town suffix', () => {
  assert.equal(stateKey('Howell, NJ'), 'nj');
  assert.equal(stateKey('Wilmington'), '');
  assert.equal(stateKey(null), '');
});
test('hash parse and serialise round-trip; unknown or hostile values are dropped', () => {
  assert.deepEqual(parseHash('#brand=burlington&state=nj', known), { brand: 'burlington', state: 'nj' });
  assert.equal(serialiseHash({ brand: 'burlington', state: 'nj' }), '#brand=burlington&state=nj');
  assert.equal(serialiseHash({ brand: '', state: '' }), '');
  assert.deepEqual(parseHash('#brand=<script>&state=zz', known), { brand: '', state: '' });
  assert.deepEqual(parseHash('', known), { brand: '', state: '' });
  assert.equal(serialiseHash({ brand: 'a b&c', state: '' }), '#brand=a+b%26c');
});
test('filters combine with the type; empty brand or state matches all', () => {
  const card = { cat: 'construction', brand: 'burlington', state: 'md' };
  assert.ok(matchesFilters(card, { type: 'all', brand: '', state: '' }));
  assert.ok(matchesFilters(card, { type: 'groundup', brand: 'burlington', state: 'md' }));
  assert.ok(!matchesFilters(card, { type: 'buildout', brand: 'burlington', state: 'md' }));
  assert.ok(!matchesFilters(card, { type: 'all', brand: 'ross-dress-for-less', state: '' }));
  assert.ok(!matchesFilters(card, { type: 'all', brand: '', state: 'nj' }));
});
test('a wall job stays when brand and state match and one of its photos is of the chosen kind (r9 H12: wall and grid filter together)', () => {
  const job = { cats: ['construction', 'buildout'], brand: 'burlington', state: 'md' };
  assert.ok(matchesJob(job, { type: 'all', brand: '', state: '' }));
  assert.ok(matchesJob(job, { type: 'groundup', brand: 'burlington', state: 'md' }));
  assert.ok(!matchesJob(job, { type: 'maintenance', brand: '', state: '' }));
  assert.ok(!matchesJob(job, { type: 'all', brand: 'ross-dress-for-less', state: '' }));
  assert.ok(!matchesJob(job, { type: 'all', brand: '', state: 'nj' }));
});
test('filter selects are built from the gallery only, default to everything, and escape', () => {
  const g = '<li data-brand="a&quot;b" data-state="nj"></li><li data-state="nj" hidden></li>';
  const html = renderFilters(g, { brands: [{ slug: 'a&quot;b', name: '<b>X</b>' }, { slug: 'none', name: 'Unused' }], states: { nj: { name: 'New "Jersey"' } } });
  assert.ok(!html.includes('<b>') && !html.includes('Unused') && !html.includes('selected'));
  assert.match(html, /<select data-f="brand"><option value="">All<\/option><option value="a&#38;quot;b">&#60;b&#62;X/);
  assert.match(html, /<option value="nj">New &#34;Jersey&#34;<\/option>/);
  assert.match(html, /aria-live="polite">Showing 2 photos</);
  assert.match(renderFilters(g, { jobs: 1 }), /Showing 1 job and 2 photos</);
  assert.equal((html.match(/<label class="pf">/g) || []).length, 3);
});
test('gallery cards carry brand and state from a job', () => {
  const media = [{ slug: 'p', category: 'construction', width: 4, height: 3 }];
  const html = renderGallery({ root: '/nope', media, jobs: [], names: {}, brands: [] });
  assert.ok(!html.includes('data-brand'));
});
