// data/placeholders.json {slug: "#rrggbb"}: each photo's average colour from its -480 webp, so a photo loads over its own colour, not a grey box (C10).
//   node tools/placeholders.mjs        (build.mjs runs it before fill-photos)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const demo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const media = path.join(demo, 'public', 'media');
const out = {};
for (const f of fs.readdirSync(media).sort()) {
  const m = /^(.+)-480\.webp$/.exec(f);
  if (!m) continue;
  const { data } = await sharp(path.join(media, f)).resize(1, 1, { fit: 'cover' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  out[m[1]] = '#' + [...data.subarray(0, 3)].map((v) => v.toString(16).padStart(2, '0')).join('');
}
fs.writeFileSync(path.join(demo, 'data', 'placeholders.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`placeholders: ${Object.keys(out).length} colours`);
