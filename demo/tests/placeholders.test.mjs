import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const pub = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
test('every photo <img> on Home and Projects carries a --ph colour', () => {
  for (const p of ['index.html', 'projects.html']) {
    const imgs = [...fs.readFileSync(path.join(pub, p), 'utf8').matchAll(/<img [^>]*\/media\/[\w.-]+-\d+\.webp"[^>]*>/g)].map((m) => m[0]);
    assert.ok(imgs.length > 0, p);
    for (const i of imgs.filter((x) => !/width="56"|\/media\/model-/.test(x)))   /* 56px menu thumbs (header partial) and the hand-written 3D stage poster */ assert.match(i, /style="--ph:#[0-9a-f]{6}"/, i.slice(0, 120));
  }
});
