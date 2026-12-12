// O6: real.js slow recipes (generators) through sliced(): the same draws in the same order as a plain call, a fresh result per call.
import test from 'node:test';
import assert from 'node:assert/strict';

let log = [];   // every 2D call and property set on the fake canvases, in order
const ctx = new Proxy({}, {
  get: (_, k) => k === 'getImageData' ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
    : k.startsWith?.('create') ? () => ({ addColorStop: (...a) => log.push(['stop', ...a]) })
    : (...a) => log.push([k, ...a.map((v) => (v && v.data ? v.data.length : v))]),
  set: (_, k, v) => (log.push([k, typeof v === 'object' ? 'gradient' : v]), true),
});
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx }) };
globalThis.MessageChannel = class { constructor() { this.port1 = {}; this.port2 = { postMessage: () => setTimeout(() => this.port1.onmessage()) }; } };   // Node's own keeps the process alive
const R = await import('../public/js/tour/real.js');
const grass = () => R.grassTex(6, 64, true);

test('sliced() draws what a plain call draws, in the same order', async () => {
  log = []; const plain = grass(), a = log;
  log = []; const cut = await R.sliced(grass), b = log;
  assert.ok(a.length > 1000);
  assert.deepEqual(b, a);
  assert.notEqual(cut.map, plain.map);
});

test('a maker that calls one recipe twice gets two results, and two sliced() at once share one build', async () => {
  log = []; grass(); const one = log.length;
  log = [];
  const [[p, q], r] = await Promise.all([R.sliced(() => [grass(), grass()]), R.sliced(grass)]);
  assert.equal(new Set([p.map, q.map, r.map]).size, 3);
  assert.ok(log.length <= 3 * one, 'no recipe built more than once per result');
  await assert.rejects(R.sliced(() => { throw new Error('x'); }), /x/);
});
