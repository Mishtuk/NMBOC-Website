// O305: real.js prelink() compiles with a HalfFloat LinearSRGB target bound (the state PMREM fromScene renders in), puts the previous
// target back whatever compileAsync does, and never rejects (a failure falls through to fromScene's own link).
import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.MessageChannel = class { constructor() { this.port1 = {}; this.port2 = { postMessage: () => setTimeout(() => this.port1.onmessage()) }; } };   // Node's own keeps the process alive
const THREE = await import('three');
const { prelink } = await import('../public/js/tour/real.js');

const fake = (compile) => {
  const prev = { prev: true }, r = { target: prev, seen: null };
  r.getRenderTarget = () => r.target;
  r.setRenderTarget = (t) => { r.target = t; };
  r.compileAsync = (scene, cam) => { r.seen = r.target; return compile(scene, cam); };
  return { r, prev };
};

for (const [name, compile] of [
  ['resolves', () => Promise.resolve()],
  ['rejects', () => Promise.reject(new Error('x'))],
  ['throws', () => { throw new Error('x'); }],
]) {
  test(`prelink: compileAsync ${name} -> previous target restored, no rejection`, async () => {
    const { r, prev } = fake(compile);
    await prelink(r, new THREE.Scene(), new THREE.PerspectiveCamera());
    assert.equal(r.target, prev);
    assert.equal(r.seen.texture.type, THREE.HalfFloatType);
    assert.equal(r.seen.texture.colorSpace, THREE.LinearSRGBColorSpace);
  });
}

test('prelink: the target is back before compileAsync settles (frames between draw to the canvas)', async () => {
  let done;
  const { r, prev } = fake(() => new Promise((ok) => { done = ok; }));
  const p = prelink(r, new THREE.Scene(), new THREE.PerspectiveCamera());
  while (!done) await new Promise((ok) => setTimeout(ok));
  assert.equal(r.target, prev);
  done(); await p;
});
