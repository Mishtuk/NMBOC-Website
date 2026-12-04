import test from 'node:test';
import assert from 'node:assert/strict';
import { easeInOut, phaseDiff, shownIn, pose, stepToward, enterDelay, rank, lerpAngle, stagger, glowAt, ENTER, LEAVE, LEAD, STEP, MAX_PHASE, GLOW_PEAK, GLOW_RISE, GLOW_DUR, RETURN_WAIT, RETURN_DUR } from '../public/js/tour/transition.js';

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
  assert.ok(LEAVE <= ENTER);
  // W6 review 1: a staged build the eye can follow, never longer than MAX_PHASE
  const longest = Math.max(...['earth', 'steel', 'wall', 'roof', 'glass', 'light', 'other'].map((m) => enterDelay(m))) + ENTER;
  assert.ok(longest >= 0.9 && longest <= MAX_PHASE + 1e-9, `phase transition ${longest}s`);
  assert.ok(enterDelay('light', true) + ENTER <= 1);   // a building swap stays quick
  assert.ok(rank('earth') < rank('steel') && rank('steel') < rank('wall') && rank('roof') < rank('glass'));
});

test('auto-return: waits ~3 s, eases slowly, turns the short way round', () => {
  assert.ok(RETURN_WAIT >= 2500 && RETURN_WAIT <= 4000);
  assert.ok(RETURN_DUR >= 1.5 && RETURN_DUR <= 2.5);
  assert.ok(Math.abs(lerpAngle(3, -3, 1) - (3 + (2 * Math.PI - 6))) < 1e-9);
  assert.ok(Math.abs(lerpAngle(3, -3, 0.5) - Math.PI) < 0.3);
  assert.equal(lerpAngle(0.2, 0.6, 0.5), 0.4);
});

test('stagger: delays follow the order of the ranks that change, total within 1.6 s', () => {
  const enter = [{ mat: 'glass' }, { mat: 'steel' }, { mat: 'glass' }, { mat: 'light' }];
  const order = stagger(enter);
  assert.deepEqual(order, [rank('steel'), rank('glass'), rank('light')]);
  assert.equal(enterDelay('steel', false, order), LEAD);   // the first changing rank starts first, no empty steps before it
  assert.ok(Math.abs(enterDelay('glass', false, order) - (LEAD + STEP)) < 1e-9);
  assert.ok(Math.abs(enterDelay('light', false, order) - (LEAD + 2 * STEP)) < 1e-9);
  assert.ok(Math.abs(enterDelay('light', false, order) + ENTER - 1.13) < 1e-9);   // 3 changing groups: about 1.1 s
  const all = stagger(['earth', 'steel', 'wall', 'roof', 'glass', 'light', 'x1', 'x2'].map((m) => ({ mat: m })));
  for (const m of ['earth', 'steel', 'wall', 'roof', 'glass', 'light']) assert.ok(enterDelay(m, false, all) + ENTER <= MAX_PHASE + 1e-9);
  assert.deepEqual(stagger([]), []);
});

test('highlight: one rise and one fall, never above .7, gone after rise + 1.2 s', () => {
  for (const peak of [GLOW_PEAK.light, GLOW_PEAK.dark]) {
    assert.ok(peak <= 0.7);
    let max = 0, turns = 0, prev = 0, dir = 0;
    for (let s = 0; s <= 2; s += 1 / 120) {
      const v = glowAt(s, peak);
      assert.ok(v >= 0 && v <= 0.7 + 1e-9);
      max = Math.max(max, v);
      const d = Math.sign(v - prev);
      if (d && d !== dir) { if (dir) turns++; dir = d; }
      prev = v;
    }
    assert.equal(turns, 1, 'one peak');
    assert.ok(max > peak * 0.95);
    assert.equal(glowAt(0, peak), 0);
    assert.equal(glowAt(GLOW_RISE + GLOW_DUR, peak), 0);
  }
});
