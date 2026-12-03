import test from 'node:test';
import assert from 'node:assert/strict';
import { easeInOut, phaseDiff, shownIn, pose, stepToward, enterDelay, rank, lerpAngle, ENTER, LEAVE, RETURN_WAIT, RETURN_DUR } from '../public/js/tour/transition.js';

const G = [
  { id: 'site', from: 0, to: 7, mat: 'earth' },
  { id: 'steel', from: 3, to: 7, mat: 'steel' },
  { id: 'scaffold', from: 3, to: 4, mat: 'steel' },
  { id: 'roof', from: 4, to: 7, mat: 'roof' },
  { id: 'glass', from: 5, to: 7, mat: 'glass' },
  { id: 'walkOnly', from: 1, to: 7, mat: 'wall', view: 'walk' },
];
const ids = (a) => a.map((g) => g.id).sort();

test('easeInOut: 0 -> 0, 1 -> 1, symmetric, monotonic', () => {
  assert.equal(easeInOut(0), 0);
  assert.equal(easeInOut(1), 1);
  assert.ok(Math.abs(easeInOut(0.5) - 0.5) < 1e-12);
  for (let t = 0; t < 1; t += 0.05) assert.ok(easeInOut(t + 0.05) >= easeInOut(t));
  assert.ok(Math.abs(easeInOut(0.2) + easeInOut(0.8) - 1) < 1e-12);
});

test('phaseDiff: forward, backward and multi-step jumps are one combined set', () => {
  assert.deepEqual(ids(phaseDiff(G, 2, 3).enter), ['scaffold', 'steel']);
  assert.deepEqual(ids(phaseDiff(G, 4, 5).leave), ['scaffold']);
  assert.deepEqual(ids(phaseDiff(G, 4, 5).enter), ['glass']);
  const jump = phaseDiff(G, 1, 7);
  assert.deepEqual(ids(jump.enter), ['glass', 'roof', 'steel']);   // scaffold (3-4) never shows on a 1 -> 7 jump
  assert.deepEqual(jump.leave, []);
  const back = phaseDiff(G, 7, 3);
  assert.deepEqual(ids(back.enter), ['scaffold']);
  assert.deepEqual(ids(back.leave), ['glass', 'roof']);
  assert.ok(!shownIn(G[5], 3, 'orbit') && shownIn(G[5], 3, 'walk'));
});

test('pose: settled ends equal the instant state, mid-way rises or sinks', () => {
  for (const a of ['grow', 'drop', 'fade']) for (const d of [1, -1]) {
    assert.deepEqual(pose(a, 1, d), { opacity: 1, scaleY: 1, y: 0 });
    assert.equal(pose(a, 0, d).opacity, 0);
  }
  assert.ok(pose('grow', 0.5).scaleY < 1);
  assert.ok(pose('drop', 0.5, 1).y > 0);
  assert.ok(pose('drop', 0.5, -1).y < 0);   // leaving pieces sink
});

test('stepToward: reaches the target exactly, interrupt-safe, within the time budget', () => {
  let t = 0, n = 0;
  while (t !== 1 && n < 1000) { t = stepToward(t, 1, 1 / 60); n++; }
  assert.equal(t, 1);
  assert.ok(n / 60 <= ENTER + 0.02);
  t = stepToward(0.4, 0, 1);   // a long frame never overshoots
  assert.equal(t, 0);
  assert.ok(LEAVE < ENTER);
  // the longest phase transition (last group's delay + rise) stays within ~0.9 s
  const longest = Math.max(...['earth', 'steel', 'wall', 'roof', 'glass', 'light', 'other'].map((m) => enterDelay(m))) + ENTER;
  assert.ok(longest >= 0.5 && longest <= 0.9, `phase transition ${longest}s`);
  assert.ok(enterDelay('light', true) + ENTER <= 0.9);
  assert.ok(rank('earth') < rank('steel') && rank('steel') < rank('wall') && rank('roof') < rank('glass'));
});

test('auto-return: waits ~3 s, eases slowly, turns the short way round', () => {
  assert.ok(RETURN_WAIT >= 2500 && RETURN_WAIT <= 4000);
  assert.ok(RETURN_DUR >= 1.5 && RETURN_DUR <= 2.5);
  assert.ok(Math.abs(lerpAngle(3, -3, 1) - (3 + (2 * Math.PI - 6))) < 1e-9);
  assert.ok(Math.abs(lerpAngle(3, -3, 0.5) - Math.PI) < 0.3);
  assert.equal(lerpAngle(0.2, 0.6, 0.5), 0.4);
});
