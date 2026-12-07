// Writes public/data/photos.json: the compact photo list the job photo viewer reads (phase, category, job, alt, size variants).
//   node tools/photo-index.mjs [dir=public]       (run by tools/build.mjs; photos without a webp on disk are left out)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadMedia, variants, loadStoreNames } from './fill-photos.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const pct = (v) => Math.round(Math.min(100, Math.max(0, +v <= 1 ? +v * 100 : +v)));

export function buildPhotoIndex(root = ROOT, media = loadMedia(root, true).filter((e) => e.category !== 'news' || e.brand), names = loadStoreNames(root)) {
  return media.map((e) => ({ e, w: variants(root, e) })).filter((x) => x.w.length).map(({ e, w }) => {
    const f = e.focal || e.focus || {};
    const out = { slug: e.slug, phase: Number(e.phase) >= 1 ? Number(e.phase) : 0, cat: e.category || '' };
    if (typeof e.job === 'string' && e.job) out.job = e.job;
    if (typeof e.brand === 'string' && /^[a-z0-9-]+$/.test(e.brand)) out.brand = e.brand;   // brands.json slug: the photo shows that brand's store
    if (out.brand) {   // brand viewer: finished store or still in progress, and the caption "Store, Town ST" from store-names.json
      if (e.finish === 'finished' || e.finish === 'progress') out.finish = e.finish;
      const n = Object.hasOwn(names, e.slug) ? names[e.slug] : null;
      if (n && typeof n.name === 'string') out.cap = n.name + (typeof n.town === 'string' && n.town ? ', ' + n.town.replace(/,\s*([A-Z]{2})$/, ' $1') : '');
    }
    out.alt = e.alt || '';
    out.w = w;
    if (e.width > 0 && e.height > 0) { out.width = e.width; out.height = e.height; }
    if (Number.isFinite(+f.x) && Number.isFinite(+f.y)) { out.fx = pct(f.x); out.fy = pct(f.y); }
    return out;
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = path.resolve(process.argv[2] || ROOT);
  const list = buildPhotoIndex(dir);
  fs.mkdirSync(path.join(dir, 'data'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'data', 'photos.json'), JSON.stringify(list));
  console.log(`photo index: ${list.length} photos (${list.filter((p) => p.job).length} with a job)`);
}
