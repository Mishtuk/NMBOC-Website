// Adds a 768w webp next to every 1600w one (phone hero size; Lighthouse phone = 412 css px x 1.75 dpr). Run from demo/.
import fs from 'node:fs'; import sharp from 'sharp';
const O = 'public/media/'; let n = 0;
const files = fs.readdirSync(O);
for (const f of files) {
  const m = /^(.*)-1600\.webp$/.exec(f); if (!m) continue;
  const out = `${O}${m[1]}-768.webp`; if (fs.existsSync(out)) continue;
  const { width } = await sharp(O + f).metadata(); if (width <= 800) continue;
  await sharp(O + f).resize({ width: 768 }).webp({ quality: 72 }).toFile(out); n++;
}
console.log('made', n);
