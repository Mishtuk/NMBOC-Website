// O203 (D2-2): the Tour boot compiles the current building's shaders in tasks and primes the first draw before the reveal (order 15's tier() is held back until the owner OKs it).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const stage = read('public/js/tour/stage.js'), idx = read('public/js/tour/index.js');

test('boot: lazy setBuilding, setPhase, then the sliced compile', () => {
  assert.match(idx, /stage\.setBuilding\(state\.building, state\.phase, false, true\);[^\n]*\n\s*stage\.setPhase\(state\.phase, true\);\n\s*await stage\.compileSliced\(\);\n/);
  assert.match(stage, /if \(!this\.cur\.warm && !lazy\) \{ this\.cur\.warm = true; this\.renderer\.compile\(this\.scene, this\.camera\);/, 'a switch (lazy false) still compiles at once');
});

test('compileSliced: steps() tasks, a hang falls through, warm only for its building, scissor and layers reset in finally', () => {
  const m = /async compileSliced\(\) \{([\s\S]*?)\n  \}\n/.exec(stage)[1];
  assert.match(m, /await steps\(/);
  assert.doesNotMatch(m, /setTimeout\([^,]*,\s*0\)|setTimeout\([^,)]*\)/, 'no setTimeout 0');
  assert.match(m, /Promise\.race\(\[Promise\.all\(ps\), new Promise\(\(ok, no\) => setTimeout\(no, 2000/);
  assert.match(m, /if \(this\.cur !== cur\) return;\n\s*cur\.warm = true;/, 'warm only when the building did not change');
  assert.match(m, /if \(st\.cur !== cur\) return;/g);
  assert.match(m, /\} finally \{ list\.forEach\(\(o, j\) => \{ o\.layers\.mask = mask\[j\]; \}\); r\.setScissorTest\(false\); \}/);
  assert.match(m, /catch \(e\) \{ console\.warn/, 'a reject never stops the boot');
});
