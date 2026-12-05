// Share images (review N5): one 1200x630 JPEG per indexable page, cropped from that page's lead photo, written to
// public/media/og/<key>.jpg, plus public/media/og/manifest.json (size and alt that tools/seo.mjs reads for og:image tags).
// Source = the same ogImage the head uses (model.ogImage, or DEFAULT_OG_IMAGE for the static pages), at its largest existing
// webp variant. No upscaling: a source narrower than 1200 px is skipped and reported (AI-upscaled masters are already the
// largest variant when they exist). Unchanged outputs are skipped (newer than their source). Run by build.mjs before seo.mjs.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DEFAULT_OG_IMAGE, PAGES, readData, unesc } from './seo-lib.mjs';
import { buildModels, PUBLIC } from './seo-pages.mjs';

export const OG_W = 1200, OG_H = 630, OG_QUALITY = 80;
const OG_DIR = 'media/og';

/** key for a page path: "" or "index.html" -> "index", "projects/x.html" -> "projects-x", "about.html" -> "about". */
export const ogKey = (rel) => (rel === '' || rel === 'index.html' ? 'index' : rel.replace(/\.html$/, '').replace(/\//g, '-'));

/** Largest existing webp variant of a photo slug: { path, width, height } or null. */
export function largestVariant(slug, root = PUBLIC) {
  const re = new RegExp(`^${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-(\\d+)\\.webp$`);
  const ws = fs.readdirSync(path.join(root, 'media')).map((f) => f.match(re)).filter(Boolean).map((m) => +m[1]).sort((a, b) => a - b);
  if (!ws.length) return null;
  return { path: `/media/${slug}-${ws.at(-1)}.webp`, file: path.join(root, 'media', `${slug}-${ws.at(-1)}.webp`), slug, w: ws.at(-1) };
}

/** Photo slug from a /media/<slug>-<w>.webp path. */
const slugOf = (p) => String(p).replace(/^\/media\//, '').replace(/-\d+\.webp$/, '');

/** Alt text for the share image: the photo's alt (photos.json), else the page title. */
export function altFor(slug, title, root = PUBLIC) {
  const photos = JSON.parse(fs.readFileSync(path.join(root, 'data', 'photos.json'), 'utf8'));
  const p = photos.find((x) => x.slug === slug);
  return unesc(p?.alt || title || 'NMBOC');
}

/** Pages to cover: every indexable page (not noindex in PAGES) with its source photo. */
export function ogPlan(root = PUBLIC) {
  const models = buildModels({ root });
  const byPath = new Map(models.all.map((m) => [m.path, m]));
  const pages = [];
  for (const f of fs.readdirSync(root).filter((f) => f.endsWith('.html')).sort()) pages.push(f);
  const rels = [...pages, ...models.all.map((m) => m.path)];
  const out = [];
  for (const rel of [...new Set(rels)]) {
    const conf = rel === 'index.html' ? PAGES[''] : PAGES[rel];
    if (conf && conf.noindex) continue;
    const m = byPath.get(rel);
    const src = m ? m.ogImage : DEFAULT_OG_IMAGE;
    const slug = slugOf(src);
    const title = m ? m.title : null;
    out.push({ rel, key: ogKey(rel), src, slug, title });
  }
  return out;
}

/** Crop every plan entry; returns { made, skipped, unchanged, manifest }. */
export async function makeOg({ root = PUBLIC, log = console.log } = {}) {
  const dir = path.join(root, OG_DIR);
  fs.mkdirSync(dir, { recursive: true });
  const manifest = {}, skipped = [], noImage = [];
  let made = 0, unchanged = 0;
  for (const e of ogPlan(root)) {
    const v = largestVariant(e.slug, root);
    if (!v) { skipped.push(`${e.rel}: no source variant for ${e.slug}`); noImage.push(e.rel); continue; }
    const meta = await sharp(v.file).metadata();
    if (meta.width < OG_W) { skipped.push(`${e.rel}: ${e.slug} largest variant is ${meta.width}px wide (<${OG_W}), no upscale`); noImage.push(e.rel); continue; }
    const out = path.join(dir, `${e.key}.jpg`);
    const stale = !fs.existsSync(out) || fs.statSync(out).mtimeMs < fs.statSync(v.file).mtimeMs || fs.statSync(out).mtimeMs < fs.statSync(fileURLToPath(import.meta.url)).mtimeMs;
    if (stale) {
      await sharp(v.file).resize(OG_W, OG_H, { fit: 'cover', position: 'attention' }).toColourspace('srgb')
        .jpeg({ quality: OG_QUALITY, mozjpeg: true }).toFile(out);
      made++;
    } else unchanged++;
    manifest[e.rel] = { path: `/${OG_DIR}/${e.key}.jpg`, width: OG_W, height: OG_H, alt: altFor(e.slug, e.title, root) };
  }
  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ ...manifest, _skipped: noImage }, null, 2) + '\n');
  log(`og: ${made} made, ${unchanged} unchanged, ${skipped.length} skipped`);
  for (const s of skipped) log(`og skipped ${s}`);
  return { made, unchanged, skipped, manifest };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await makeOg({ root: process.argv[2] ? path.resolve(process.argv[2]) : PUBLIC });
