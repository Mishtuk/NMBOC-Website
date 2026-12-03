import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fillPhotos, loadMedia, parseMarker } from '../tools/fill-photos.mjs';

function site(files, media) {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'fp-'));
  const root = path.join(base, 'public');   // media.json lives beside public/, never inside it
  fs.mkdirSync(path.join(root, 'media'), { recursive: true });
  fs.mkdirSync(path.join(base, 'data'));
  for (const f of files) fs.writeFileSync(path.join(root, 'media', f), 'x');
  if (media !== undefined) fs.writeFileSync(path.join(base, 'data', 'media.json'), JSON.stringify(media));
  return root;
}
const tour = { buildings: [{ id: 'A', name: 'Anchor store' }], phases: [{}, {}, {}, { title: 'Close-in and finishes' }] };
const all = (s) => [480, 960, 1600].map((w) => `${s}-${w}.webp`);

test('marker attributes parse, quoted values included', () => {
  assert.deepEqual(parseMarker(' cat=buildout n=2 ratio=4/3 caption="Phase 4 · Finishes" first'), { cat: 'buildout', n: '2', ratio: '4/3', caption: 'Phase 4 · Finishes', first: true });
});

test('no media.json: 3D still when a model exists, else an empty frame', () => {
  const root = site(all('model-a-4'));
  assert.deepEqual(loadMedia(root), []);
  const still = fillPhotos('[[photo cat=buildout model=a-4]]', { root, tour });
  assert.match(still, /<img src="\/media\/model-a-4-960\.webp" alt="3D model of the anchor store at phase 4, close-in and finishes"/);
  assert.match(still, /<figcaption>3D model<\/figcaption>/);
  assert.match(still, /480w, \/media\/model-a-4-960\.webp 960w, \/media\/model-a-4-1600\.webp 1600w/);
  const empty = fillPhotos('[[photo cat=team ratio=16/9]]', { root, tour });
  assert.match(empty, /class="frame is-empty" style="--ratio:16\/9"/);
  assert.match(empty, /Photo to come/);
});

test('media.json as an array: picks the nth match of category and phase, focal point, lazy vs first', () => {
  const root = site([...all('p1'), ...all('p2')], [
    { slug: 'p1', category: 'buildout', phase: 4, width: 2000, height: 1500, alt: 'First', focal: { x: 0.25, y: 0.75 } },
    { slug: 'p2', category: 'buildout', phase: 5, width: 2000, height: 1500, alt: 'Second' },
  ]);
  const a = fillPhotos('[[photo cat=buildout n=2]]', { root, tour });
  assert.match(a, /alt="Second"/);
  assert.match(a, /loading="lazy"/);
  const b = fillPhotos('[[photo cat=buildout phase=4 first]]', { root, tour });
  assert.match(b, /alt="First"/);
  assert.match(b, /fetchpriority="high"/);
  assert.doesNotMatch(b, /loading="lazy"/);
  assert.match(b, /--fx:25\.0%;--fy:75\.0%/);
});

test('media.json as an object keyed by slug works; a small source lists only variants it can fill', () => {
  const root = site(all('tiny'), { tiny: { category: 'team', width: 480, height: 640, alt: 'Crew' } });
  const html = fillPhotos('[[photo cat=team]]', { root, tour });
  assert.match(html, /srcset="\/media\/tiny-480\.webp 480w"/);
  assert.doesNotMatch(html, /960w/);
});

test('a photo whose files are missing is skipped, not linked', () => {
  const root = site([], [{ slug: 'ghost', category: 'team', alt: 'x' }]);
  assert.match(fillPhotos('[[photo cat=team]]', { root, tour }), /is-empty/);
});

test('alt text is escaped and a path-like slug in media.json is ignored', () => {
  const root = site(all('ok'), [{ slug: 'ok', category: 'team', width: 2000, height: 1000, alt: '"><script>alert(1)</script>' }, { slug: '../evil', category: 'team', alt: 'no' }]);
  const html = fillPhotos('[[photo cat=team]]', { root, tour });
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /alt="&#34;&#62;&#60;script&#62;/);
  assert.equal(loadMedia(root).length, 1);
});

test('a bad ratio or model value falls back safely', () => {
  const root = site([]);
  const html = fillPhotos('[[photo ratio="4/3;background:red" model=../x]]', { root, tour });
  assert.match(html, /--ratio:4\/3"/);
  assert.match(html, /is-empty/);
});

test('slug picks one photo; bare returns only the picture (a page frame wraps it)', () => {
  const root = site([...all('p1'), ...all('p2')], [
    { slug: 'p1', category: 'completed', phase: 6, width: 2000, height: 1500, alt: 'First' },
    { slug: 'p2', category: 'completed', phase: 6, width: 2000, height: 1500, alt: 'Second' },
  ]);
  const one = fillPhotos('[[photo slug=p2 bare first]]', { root, tour });
  assert.match(one, /^<picture>.*alt="Second".*fetchpriority="high"/);
  assert.doesNotMatch(one, /<figure|<figcaption|class="frame/);
  assert.match(fillPhotos('[[photo slug=p1 cat=completed phase=6]]', { root, tour }), /alt="First"/);
  assert.match(fillPhotos('[[photo slug=nope bare]]', { root, tour }), /is-empty/);   // bare only applies to a real photo
});
