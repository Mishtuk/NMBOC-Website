// data/placeholders.json {slug: "#rrggbb"}: each photo's average colour from its narrowest webp, so a photo loads over its own colour, not a grey box (C10).
//   node tools/placeholders.mjs        (build.mjs runs it before fill-photos)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const demo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const media = path.join(demo, 'public', 'media');
const out = {};
const smallest = new Map();   // slug -> its narrowest webp (-480 for photos, e.g. -960 for the 3D stills)
for (const f of fs.readdirSync(media)) {
  const m = /^(.+)-(\d+)\.webp$/.exec(f);
  if (m && !(smallest.get(m[1])?.w <= +m[2])) smallest.set(m[1], { w: +m[2], f });
}
for (const [slug, { f }] of [...smallest].sort()) {
  const m = [0, slug];
  const { data } = await sharp(path.join(media, f)).resize(1, 1, { fit: 'cover' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  out[m[1]] = '#' + [...data.subarray(0, 3)].map((v) => v.toString(16).padStart(2, '0')).join('');
}
fs.writeFileSync(path.join(demo, 'data', 'placeholders.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`placeholders: ${Object.keys(out).length} colours`);
