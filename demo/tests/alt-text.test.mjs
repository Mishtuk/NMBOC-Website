import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const m = JSON.parse(fs.readFileSync(new URL('../data/media.json', import.meta.url), 'utf8'));
test('every photo alt is specific and within limits', () => {
  for (const e of m) {
    assert.ok(e.alt && e.alt.trim(), `${e.slug}: empty alt`);
    assert.ok(e.alt.length <= 125, `${e.slug}: ${e.alt.length} chars`);
    assert.ok(!/image of|photo of|\.(webp|jpe?g|png)\b/i.test(e.alt), `${e.slug}: banned wording`);
  }
});
