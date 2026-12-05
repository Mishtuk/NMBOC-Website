import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { checkField, validate, isEmail, isPhone, isZip, isCount, photosOk, resumeOk, issueFromSearch, ISSUE_TYPES, MAX_PHOTOS, MAX_PHOTO_BYTES, BID_STEPS, REVIEW, stepTitle, stepErrors, advance, goBack, canGo, firstBadStep } from '../public/js/forms-core.js';

const spec = (rule, o = {}) => ({ name: 'x', rule, required: true, message: 'MSG', ...o });

test('required text: empty and spaces fail, anything else passes', () => {
  assert.equal(checkField(spec('text'), ''), 'MSG');
  assert.equal(checkField(spec('text'), '   '), 'MSG');
  assert.equal(checkField(spec('text'), 'N/A'), '');
});
test('optional and empty is fine for every rule', () => {
  for (const r of ['text', 'email', 'phone', 'zip', 'choice', 'files', 'resume']) assert.equal(checkField(spec(r, { required: false }), r === 'files' || r === 'resume' ? [] : ''), '');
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
test('resume: one PDF or Word file, 10 MB at most', () => {
  const f = (name, type, size = 1000) => ({ name, type, size });
  assert.ok(resumeOk([]));
  assert.ok(resumeOk([f('cv.pdf', 'application/pdf')]) && resumeOk([f('cv.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')]) && resumeOk([f('cv.doc', '')]));
  assert.ok(!resumeOk([f('a.pdf', 'application/pdf'), f('b.pdf', 'application/pdf')]), 'one file only');
  assert.ok(!resumeOk([f('cv.pdf', 'application/pdf', MAX_PHOTO_BYTES + 1)]));
  for (const bad of [f('cv.exe', 'application/x-msdownload'), f('cv.pdf.exe', 'application/pdf'), f('cv.svg', 'image/svg+xml'), f('cv.html', 'text/html')]) assert.ok(!resumeOk([bad]), bad.name);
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

test('count: digits only, up to 5', () => {
  for (const ok of ['1', '12', '99999']) assert.ok(isCount(ok), ok);
  for (const bad of ['', '0x1', '1.5', '-3', '100000', '12 sites', '<b>']) assert.ok(!isCount(bad), bad);
});

// ---- step form: pure navigation ----
const S = (name, rule, step, o = {}) => ({ name, rule, step, required: true, message: name + '!', ...o });
const bidSpecs = [S('type', 'choice', 1), S('loc', 'text', 2), S('sites', 'count', 2, { required: false }), S('about', 'text', 3, { min: 10 }), S('email', 'email', 4)];
test('steps: titles, bounds and Back', () => {
  assert.equal(stepTitle(2, 'Where and how big'), 'Step 2 of 4: Where and how big');
  assert.equal(REVIEW, BID_STEPS + 1);
  assert.equal(goBack(3), 2); assert.equal(goBack(1), 1);
});
test('steps: Next validates only its own step and never passes the review', () => {
  const v = { type: '', loc: '', sites: 'x', about: 'short', email: 'nope' };
  assert.deepEqual(stepErrors(bidSpecs, v, 1), { type: 'type!' });
  assert.deepEqual(stepErrors(bidSpecs, v, 2), { loc: 'loc!', sites: 'sites!' });
  assert.deepEqual(stepErrors(bidSpecs, v, 3), { about: 'about!' });
  assert.deepEqual(stepErrors(bidSpecs, v, REVIEW), {});
  assert.equal(advance(1, { type: 'x' }), 1);
  assert.equal(advance(1, {}), 2);
  assert.equal(advance(4, {}), REVIEW);
  assert.equal(advance(REVIEW, {}), REVIEW);
  assert.equal(advance(2, {}, true), REVIEW, 'after Change on the review, Next goes straight back');
  assert.equal(advance(2, { loc: 'x' }, true), 2, 'but not past an error');
});
test('steps: only earlier steps are reachable', () => {
  assert.ok(canGo(1, 3) && canGo(2, 3));
  for (const bad of [3, 4, 0, -1, 1.5, NaN, '1', undefined]) assert.ok(!canGo(bad, 3), String(bad));
});
test('steps: the send check finds the first failing step, 0 when all pass', () => {
  const good = { type: 'a', loc: 'x', sites: '', about: 'ten chars!!', email: 'a@b.co' };
  assert.equal(firstBadStep(bidSpecs, good), 0);
  assert.equal(firstBadStep(bidSpecs, { ...good, email: '' }), 4);
  assert.equal(firstBadStep(bidSpecs, { ...good, about: '', loc: '' }), 2);
});

// ---- the two pages: every control validated by its own markup ----
const page = (n) => fs.readFileSync(new URL(`../src/pages/${n}.html`, import.meta.url), 'utf8');
const attr = (tag, a) => (tag.match(new RegExp(`\\s${a}(?:="([^"]*)")?(?=[\\s>/])`)) || [])[1] ?? (new RegExp(`\\s${a}(?=[\\s>/])`).test(tag) ? '' : undefined);
const unesc = (m) => m.replace(/&rsquo;/g, '\u2019');
/** Every [data-rule] control of a page -> spec (the same way forms.js reads it), plus what its markup must carry. */
function controls(html) {
  const out = [];
  for (const m of html.matchAll(/<(input|select|textarea|fieldset)\b[^>]*>/g)) {
    const tag = m[0];
    if (attr(tag, 'data-rule') === undefined) continue;
    const group = attr(tag, 'data-group');
    out.push({ tag, el: m[1], id: attr(tag, 'id'), name: group || attr(tag, 'name'), rule: attr(tag, 'data-rule'), min: Number(attr(tag, 'data-min')) || 0,
      required: group ? attr(tag, 'data-required') !== undefined : attr(tag, 'required') !== undefined, message: unesc(attr(tag, 'data-err') ?? ''), group: !!group });
  }
  return out;
}
const SAMPLES = {   // [a value that passes, a value that fails] per rule (text uses min: ok is long enough)
  text: ['Acme Retail', ' '], email: ['name@example.com', 'name@'], phone: ['(888) 340-6900', '340-6900'], zip: ['18974', '1897'],
  count: ['12', 'twelve'], choice: ['x', ''], files: [[], new Array(MAX_PHOTOS + 1).fill({ name: 'a.jpg', type: 'image/jpeg', size: 1 })],
  resume: [[], [{ name: 'cv.exe', type: 'application/x-msdownload', size: 1 }]],
};
for (const [file, count] of [['request-service', 18], ['request-a-bid', 12], ['careers', 12]]) {
  test(`${file}: every field validates and is wired for errors and labels`, () => {
    const html = page(file);
    const cs = controls(html);
    assert.equal(cs.length, count);
    for (const c of cs) {
      const [good, bad] = SAMPLES[c.rule];
      const spec = { name: c.name, rule: c.rule, required: c.required, min: c.min, message: c.message };
      const ok = c.rule === 'text' && c.min ? 'x'.repeat(c.min) : good;
      assert.equal(checkField(spec, ok), '', `${c.name} accepts a good value`);
      assert.equal(checkField(spec, c.rule === 'files' || c.rule === 'resume' ? [] : ''), c.required ? c.message : '', `${c.name} empty`);
      if (c.rule === 'text' && !c.min) continue;   // free text has no bad non-empty value
      if (c.rule === 'choice') continue;           // a choice is bad only when empty (above)
      assert.equal(checkField(spec, bad), c.message || '', `${c.name} rejects a bad value`);
      if (c.required || c.rule !== 'files') assert.ok(c.message, `${c.name} has an error message`);
    }
    for (const c of cs) {
      assert.ok(new RegExp(`id="${c.group ? c.name : c.id}-err"`).test(html), `${c.name} has its error element`);
      if (c.group) assert.ok(new RegExp(`data-group="${c.name}"[^>]*>\\s*<legend>`).test(html), `${c.name} group has a legend`);
      else assert.ok(new RegExp(`<label for="${c.id}">`).test(html), `${c.name} has a label`);
      if (c.el === 'input' && !c.group && c.rule !== 'files' && c.rule !== 'resume') assert.ok(attr(c.tag, 'autocomplete') !== undefined, `${c.name} has an autocomplete token`);
      if (c.rule === 'phone') assert.ok(/inputmode="tel"/.test(c.tag) && /type="tel"/.test(c.tag), 'phone: tel + inputmode');
      if (c.rule === 'email') assert.ok(/inputmode="email"/.test(c.tag) && /type="email"/.test(c.tag));
      if (c.rule === 'zip' || c.rule === 'count') assert.ok(/inputmode="numeric"/.test(c.tag), `${c.name}: numeric keyboard`);
    }
  });
  test(`${file}: nothing leaves the page, no inline script or handlers, 911 is never a link`, () => {
    const html = page(file);
    const form = html.match(/<form\b[^>]*>/)[0];
    assert.ok(/method="dialog"/.test(form) && !/\saction=/.test(form) && /novalidate/.test(form), 'form has no action and no native validation');
    assert.ok(!/<script(?![^>]*\ssrc=)/i.test(html) && !/\son[a-z]+=/i.test(html) && !/javascript:/i.test(html));
    assert.ok(!/tel:[^"]*911/.test(html) && !/<a\b[^>]*>[^<]*911/.test(html), '911 is plain text');
    assert.ok(/class="hp"/.test(html), 'honeypot');
    assert.ok(/Nothing is sent: this is a concept site\. What you type stays in this browser tab\./.test(html));
    for (const n of html.match(/\sname="([^"]+)"/g).map((x) => x.slice(7, -1))) assert.ok(!/^(submit|action|method|length|reset|elements|target|encoding|enctype|acceptCharset|noValidate)$/.test(n), n);
  });
}
test('request-a-bid: the nothing-is-sent line is on every step, and there are 4 steps plus a review', () => {
  const html = page('request-a-bid');
  const steps = html.split('<fieldset class="step"').slice(1);
  assert.equal(steps.length, REVIEW);
  for (const st of steps) assert.ok(st.includes('class="nothing"'));
  for (let n = 1; n <= BID_STEPS; n++) assert.ok(html.includes(`<h3 tabindex="-1">${stepTitle(n, html.match(new RegExp(`Step ${n} of 4: ([^<]+)<`))[1])}</h3>`));
  assert.ok(html.includes('Review your request') && html.includes('Send bid request') && html.includes('Check your answers'));
});
test('request-service: every hotspot type in the map is an option of the problem select', () => {
  const html = page('request-service');
  const sel = html.match(/<select id="f-problem"[\s\S]*?<\/select>/)[0];
  const opts = [...sel.matchAll(/<option value="[^"]+">([^<]+)<\/option>/g)].map((m) => m[1]);
  for (const t of new Set(Object.values(ISSUE_TYPES))) assert.ok(opts.includes(t), t);
  assert.equal(opts.length, 9);
});

// Owner (2026-12-03): an "Other" choice opens a text box; hidden (and disabled, so never checked or sent) otherwise.
for (const [file, name, value] of [['request-service', 'problem', 'something-else'], ['request-a-bid', 'project', 'other'], ['careers', 'licenses', 'other']]) {
  test(`${file}: the "${value}" choice of ${name} has a hidden, disabled text box`, () => {
    const html = page(file);
    const box = html.match(new RegExp(`<div class="field other-field" data-other-for="${name}" data-other-value="${value}" hidden>[^]*?</div>`));
    assert.ok(box, 'other box present and hidden');
    assert.ok(/<input [^>]*disabled/.test(box[0]), 'input starts disabled');
    assert.ok(new RegExp(`value="${value}"`).test(html), 'the choice exists');
  });
}

test('both forms have a "What happens next" panel and point emergencies to the 24/7 phone', () => {
  for (const f of ['request-service', 'request-a-bid']) {
    const html = fs.readFileSync(new URL(`../src/pages/${f}.html`, import.meta.url), 'utf8');
    assert.ok(/What happens next|After you send it/.test(html) && /tel:\+18883406900/.test(html), f);
  }
});
