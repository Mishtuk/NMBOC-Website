import test from 'node:test';
import assert from 'node:assert/strict';
import { phaseSequence, phaseLine, PHASE_STEPS } from '../public/js/projects-core.js';

const bank = [];
for (const [p, n] of [[1, 3], [2, 7], [3, 8], [4, 7], [5, 9], [6, 10], [7, 7]]) for (let i = 0; i < n; i++) bank.push({ slug: `p${p}-${i}`, phase: p });

test('the hover sequence is one photo per phase 1 to 5, never the card\'s own photo', () => {
  assert.deepEqual(PHASE_STEPS, [1, 2, 3, 4, 5]);
  for (let idx = 0; idx < 30; idx++) {
    const own = bank[idx % bank.length].slug;
    const seq = phaseSequence(idx, bank, own);
    assert.deepEqual(seq.map((b) => b.phase), [1, 2, 3, 4, 5]);
    assert.ok(seq.every((b) => b.slug !== own));
  }
});
test('neighbouring cards get different photos', () => {
  for (let idx = 0; idx < 40; idx++) {
    const a = phaseSequence(idx, bank, 'x'), b = phaseSequence(idx + 1, bank, 'x');
    a.forEach((s, i) => assert.notEqual(s.slug, b[i].slug));
  }
});
test('a phase with no photos is skipped, and the pick is the same every time', () => {
  const small = bank.filter((b) => b.phase !== 3);
  assert.deepEqual(phaseSequence(4, small, 'x').map((b) => b.phase), [1, 2, 4, 5]);
  assert.deepEqual(phaseSequence(4, bank, 'x'), phaseSequence(4, bank, 'x'));
});
test('the caption line reads "Phase N of 7 · name"', () => {
  assert.equal(phaseLine(2, 7, 'Structure and framing'), 'Phase 2 of 7 · Structure and framing');
  assert.equal(phaseLine(2, 7), 'Phase 2 of 7');
});
