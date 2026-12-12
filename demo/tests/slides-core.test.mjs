import test from 'node:test';
import assert from 'node:assert/strict';
import { wrapIndex, stepIndex, pickIndex, axisOf, commitDrag, dragSpeed, firstDelay, fadeFor, canAutoAdvance, canHoverCycle, playOf, LOOP_MS, HOVER_STEP_MS, HOVER_FADE_MS } from '../public/js/slides-core.js';

test('slide index wraps both ways', () => {
  assert.equal(stepIndex(5, 6, 1), 0);
  assert.equal(stepIndex(0, 6, -1), 5);
  assert.equal(wrapIndex(-7, 6), 5);
});
test('a slide another slideshow is showing is skipped, in the same direction', () => {
  const slugs = ['a', 'b', 'c', 'd'];
  assert.equal(pickIndex(0, 4, 1, slugs, new Set()), 1);
  assert.equal(pickIndex(0, 4, 1, slugs, new Set(['b'])), 2);
  assert.equal(pickIndex(0, 4, -1, slugs, new Set(['d'])), 2);
  assert.equal(pickIndex(0, 4, 1, slugs, new Set(['b', 'c', 'd'])), 1, 'every candidate taken: the plain next one');
});
test('drag: 8 px decides the axis, horizontal needs 1.2 times the vertical travel', () => {
  assert.equal(axisOf(5, 3), '');
  assert.equal(axisOf(12, 4), 'drag');
  assert.equal(axisOf(-20, 3), 'drag');
  assert.equal(axisOf(8, 0), 'drag');   // exactly at the start distance still counts as a horizontal drag
  assert.equal(axisOf(3, 14), 'scroll');
  assert.equal(axisOf(10, 9), 'scroll');
});
test('drag threshold: 20 percent of the width, or a quick flick of more than 24 px', () => {
  assert.equal(commitDrag(-61, 300, 0), true);
  assert.equal(commitDrag(-59, 300, 0), false);
  assert.equal(commitDrag(-30, 300, -0.8), true);
  assert.equal(commitDrag(-20, 300, -0.8), false);
  assert.equal(commitDrag(-30, 300, -0.3), false);
  assert.equal(dragSpeed([{ x: 0, t: 0 }, { x: -50, t: 100 }]), -0.5);
  assert.equal(dragSpeed([{ x: 0, t: 0 }]), 0);
  assert.equal(dragSpeed([{ x: 0, t: 0 }, { x: -10, t: 400 }, { x: -60, t: 450 }]), -1);
});
test('auto-advance: staggered start, fades, and every condition has to hold', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(firstDelay), [6500, 7800, 9100, 10400, 11700, 6500]);
  assert.equal(LOOP_MS, 6500);
  assert.equal(fadeFor('auto', false), 1200);
  assert.equal(fadeFor('hover', false), 900);
  assert.equal(fadeFor('out', false), 400);
  assert.ok(fadeFor('hover', false) >= 600 && HOVER_STEP_MS === 2500 && HOVER_FADE_MS === 900, 'epilepsy-safe: crossfades 600 ms or more');
  assert.equal(fadeFor('arrow', false), 350);
  assert.equal(fadeFor('auto', true), 0);
  const ok = { motionOk: true, paused: false, onScreen: true, tabVisible: true, inside: false };
  assert.equal(canAutoAdvance(ok), true);
  for (const k of ['motionOk', 'onScreen', 'tabVisible']) assert.equal(canAutoAdvance({ ...ok, [k]: false }), false, k);
  for (const k of ['paused', 'inside']) assert.equal(canAutoAdvance({ ...ok, [k]: true }), false, k);
  assert.equal(canAutoAdvance({ ...ok, motionOk: false }), false, 'reduced motion: never auto');
});
test('two classes: only "hover" is hover; the hover cycle needs a pointer or key focus and motion', () => {
  assert.equal(playOf('hover'), 'hover');
  for (const v of ['loop', undefined, '', 'x']) assert.equal(playOf(v), 'loop');
  assert.equal(canHoverCycle({ motionOk: true, pointerType: 'mouse' }), true);
  assert.equal(canHoverCycle({ motionOk: true, pointerType: 'key' }), true);
  assert.equal(canHoverCycle({ motionOk: true, pointerType: 'touch' }), false, 'touch: still, a tap opens');
  assert.equal(canHoverCycle({ motionOk: false, pointerType: 'mouse' }), false, 'reduced motion: nothing moves');
});
