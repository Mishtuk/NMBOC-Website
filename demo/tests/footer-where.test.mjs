import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('footer "Where we work" lists exactly the states in data/states.json', () => {
  const states = JSON.parse(fs.readFileSync(new URL('../data/states.json', import.meta.url), 'utf8'));
  const names = Object.entries(states).filter(([k]) => !k.startsWith('_')).map(([, s]) => s.name);
  const footer = fs.readFileSync(new URL('../src/partials/footer.html', import.meta.url), 'utf8');
  const m = footer.match(/<p class="foot-where">Where we work: ([^<]*)\.<\/p>/);
  assert.ok(m, 'foot-where line present');
  assert.deepEqual(m[1].split(', '), names);
});
