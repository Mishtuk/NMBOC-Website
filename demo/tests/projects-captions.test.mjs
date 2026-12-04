import test from 'node:test';
import assert from 'node:assert/strict';
import { renderGallery, loadMedia, loadStoreNames } from '../tools/fill-photos.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const GENERIC = /^(Finished store|Build-out|Construction|Maintenance|Facility|Team|Project)$/;

test('every non-job Projects card has a store name or specific description, never a generic label', () => {
  const html = renderGallery({ root, media: loadMedia(root), tour: null, jobs: [], names: loadStoreNames(root) });
  const cards = [...html.matchAll(/<li [^>]*data-slug="([^"]+)"[^>]*>.*?<figcaption title="([^"]*)"/g)];
  assert.ok(cards.length > 50);
  for (const [, slug, title] of cards) assert.ok(title && !GENERIC.test(title), `${slug}: "${title}"`);
});
test('store names are escaped', () => {
  const media = [{ slug: 'x', category: 'completed', width: 4, height: 3 }];
  const html = renderGallery({ root: '/nope', media, jobs: [], names: { x: { name: '<b>"x"</b>', town: null, how: 'alt' } } });
  assert.ok(!html.includes('<b>'));
});
