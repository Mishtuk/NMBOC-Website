import test from 'node:test';
import assert from 'node:assert/strict';
import { getJson } from '../public/js/job-data.js';

test('getJson shares one fetch per url and does not cache a rejection', async () => {
  let calls = 0, ok = false;
  globalThis.fetch = async () => { calls++; return { ok, json: async () => ({ a: 1 }) }; };
  await assert.rejects(getJson('/x.json'));
  await assert.rejects(getJson('/x.json'));
  assert.equal(calls, 2);   // the failure was not kept
  ok = true;
  const [a, b] = await Promise.all([getJson('/x.json'), getJson('/x.json')]);
  assert.equal(a, b);
  await getJson('/x.json');
  assert.equal(calls, 3);   // one fetch for every later caller
});
