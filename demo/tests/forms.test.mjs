import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { checkField, validate, isEmail, isPhone, isZip, photosOk, issueFromSearch, ISSUE_TYPES, MAX_PHOTOS, MAX_PHOTO_BYTES } from '../public/js/forms-core.js';

const spec = (rule, o = {}) => ({ name: 'x', rule, required: true, message: 'MSG', ...o });

test('required text: empty and spaces fail, anything else passes', () => {
  assert.equal(checkField(spec('text'), ''), 'MSG');
  assert.equal(checkField(spec('text'), '   '), 'MSG');
  assert.equal(checkField(spec('text'), 'N/A'), '');
});
test('optional and empty is fine for every rule', () => {
  for (const r of ['text', 'email', 'phone', 'zip', 'choice', 'files']) assert.equal(checkField(spec(r, { required: false }), r === 'files' ? [] : ''), '');
});
test('minimum length counts trimmed characters', () => {
  const s = spec('text', { min: 10 });
  assert.equal(checkField(s, ' short '), 'MSG');
  assert.equal(checkField(s, 'ten chars!'), '');
});
test('email', () => {
  for (const ok of ['name@example.com', 'a.b+c@sub.example.org']) assert.ok(isEmail(ok), ok);
  for (const bad of ['', 'name', 'name@', '@example.com', 'a b@example.com', 'a@b', 'a@b.c', '<x>@example.com', 'a@b.com,c@d.com', 'a'.repeat(250) + '@x.com']) assert.ok(!isEmail(bad), bad);
});
test('phone needs 10 to 15 digits and only phone characters', () => {
  for (const ok of ['888-340-6900', '(888) 340 6900', '+1 888 340 6900', '8883406900 x12']) assert.ok(isPhone(ok), ok);
  for (const bad of ['340-6900', 'call me maybe 8883406900', '<script>8883406900</script>', '1'.repeat(16)]) assert.ok(!isPhone(bad), bad);
});
test('zip', () => {
  assert.ok(isZip('18974') && isZip('18974-1234'));
  for (const bad of ['1897', '189745', 'abcde', '18974-12']) assert.ok(!isZip(bad), bad);
});
test('photos: up to 5, JPG PNG HEIC WebP, 10 MB each', () => {
  const f = (name, type, size = 1000) => ({ name, type, size });
  assert.ok(photosOk([]));
  assert.ok(photosOk([f('a.jpg', 'image/jpeg'), f('b.png', 'image/png'), f('c.heic', ''), f('d.webp', 'image/webp')]));
  assert.ok(!photosOk(Array.from({ length: MAX_PHOTOS + 1 }, () => f('a.jpg', 'image/jpeg'))));
  assert.ok(!photosOk([f('a.jpg', 'image/jpeg', MAX_PHOTO_BYTES + 1)]));
  assert.ok(!photosOk([f('a.pdf', 'application/pdf')]));
  assert.ok(!photosOk([f('a.exe.svg', 'image/svg+xml')]));
});
test('validate returns only failing fields', () => {
  const specs = [spec('text', { name: 'a', message: 'A' }), spec('email', { name: 'b', message: 'B' }), spec('phone', { name: 'c', message: 'C', required: false })];
  assert.deepEqual(validate(specs, { a: '', b: 'x@y.com', c: '' }), { a: 'A' });
  assert.deepEqual(validate(specs, { a: 'ok', b: 'nope', c: '123' }), { b: 'B', c: 'C' });
});

test('?issue= accepts only the fixed hotspot list and never returns the raw value', () => {
  assert.deepEqual(issueFromSearch('?issue=a-hvac'), { id: 'a-hvac', type: 'Heating or cooling' });
  assert.deepEqual(issueFromSearch('?x=1&issue=c-kitchen'), { id: 'c-kitchen', type: 'Something else' });
  for (const bad of ['', '?issue=', '?issue=A-HVAC', '?issue=a-hvac%20', '?issue=<script>alert(1)</script>', '?issue=__proto__', '?issue=constructor', '?issue=toString', '?issue=a-hvac&issue=zzz', '?issues=a-hvac']) {
    const r = issueFromSearch(bad);
    // the repeated-parameter case reads the first value, which is on the list; every other bad value is null
    if (bad === '?issue=a-hvac&issue=zzz') assert.equal(r.id, 'a-hvac'); else assert.equal(r, null, bad);
  }
});
test('hotspot map matches the 14 phase-7 hotspots in tour.json', () => {
  const tour = JSON.parse(fs.readFileSync(new URL('../public/data/tour.json', import.meta.url), 'utf8'));
  const ids = tour.buildings.flatMap((b) => b.hotspots).filter((h) => h.phases.includes(7)).map((h) => h.id).sort();
  assert.deepEqual(ids, Object.keys(ISSUE_TYPES).sort());
});

test('inert input: forms.js and the tour never write typed or URL text as HTML', () => {
  for (const f of ['../public/js/forms.js', '../public/js/forms-core.js', '../public/js/tour/hotspots.js', '../public/js/tour/still.js']) {
    const src = fs.readFileSync(new URL(f, import.meta.url), 'utf8').replace(/^\s*\/\/.*$/gm, '');   // comments may name the sinks
    assert.ok(!/innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function/.test(src), `${f} uses an HTML sink`);
  }
  assert.ok(/issueFromSearch/.test(fs.readFileSync(new URL('../public/js/forms.js', import.meta.url), 'utf8')));
});
