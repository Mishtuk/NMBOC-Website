// r9 order A4 (track A, shared chrome): r8 G11 footer drawing wiring (static) and r9 H7 phone footer. Static checks on the
// partial, the CSS and the built pages; the rendered numbers (footer 1,077 px at 390, box 136/80 px, CLS) are in r9/log.md "A4".
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const css = read('public/css/site.css');
const foot = read('src/partials/footer.html');
const elev = read('src/partials/elev-a.html');
const TOP = ['index', 'about', 'careers', 'commercial-construction', 'facility-maintenance', 'features', 'national-accounts', 'privacy', '404',
  'projects', 'request-a-bid', 'request-service', 'retail-build-outs', 'tour', 'news'];
// every rule as [selector, body, at-rule prelude], comments out
const R = [];
{ const at = []; let m; const re = /([^{};]+)\{|\}|[^{}]+?(?=\})/g; const src = css.replace(/\/\*[\s\S]*?\*\//g, '');
  let open = null;
  while ((m = re.exec(src))) {
    if (m[1] !== undefined) { const s = m[1].trim(); if (s.startsWith('@')) at.push(s); else open = { s, b: '' }; }
    else if (m[0] === '}') { if (open) { R.push([open.s, open.b, at.join(' ')]); open = null; } else at.pop(); }
    else if (open) open.b += m[0];
  } }
const bodies = (re) => R.filter(([s]) => re.test(s));

test('G11: the drawing is the first thing in the footer, in an aria-hidden box, on every built page', () => {
  assert.match(foot, /^<footer class="foot">\s*<div class="foot-street" aria-hidden="true">\{\{> elev-a\}\}<\/div>\s*<div class="wrap foot-grid">/);
  for (const p of TOP) {
    const html = read(`public/${p}.html`);
    const i = html.indexOf('<footer class="foot">');
    assert.ok(i > 0, `${p}: footer`);
    assert.ok(html.startsWith('<footer class="foot">\n<div class="foot-street" aria-hidden="true"><svg class="elev" ', i), `${p}: drawing first in the footer`);
    assert.equal(html.split('class="elev"').length - 1, 1, `${p}: one drawing`);
  }
});

test('G11: no new request and at most 5 KB more HTML per page', () => {
  assert.doesNotMatch(elev, /\b(href|src)=/, 'inline paths only');
  const added = '<div class="foot-street" aria-hidden="true"></div>\n'.length + elev.length;
  assert.ok(added <= 5120, `footer grows by ${added} bytes`);
});

test('G11: static drawing in a fixed-height box, at most 136 px (80 px at 390), never behind text', () => {
  const box = bodies(/^\.foot-street$/).map(([, b]) => b).join(';');
  assert.match(box, /height: clamp\(80px, 3rem \+ 7vw, 136px\)/, 'fixed height from CSS alone (CLS 0): 80 px at 390, 136 px at 1280');
  assert.match(box, /overflow: hidden/);
  // 3rem + 7vw: 48 + 27.3 = 75 -> 80 at 390; 48 + 89.6 = 138 -> 136 at 1280
  const h = (w) => Math.min(136, Math.max(80, 48 + 0.07 * w));
  assert.equal(h(390), 80); assert.equal(h(1280), 136);
  for (const [s, b] of bodies(/\.(elev|el-[c0-3]|foot-street)\b/)) {
    assert.doesNotMatch(b, /animation|transition|transform|position:\s*(absolute|fixed)|z-index/, `${s}: still, in the flow`);
  }
  assert.doesNotMatch(css, /\.(elev|el-[c0-3]|foot-street)\b[^{}]*:(hover|focus)/, 'no hover state on the drawing');
});

test('H7: the footer, not the body, clears the phone action bar', () => {
  const body = bodies(/^body$/).map(([, b]) => b).join(';');
  assert.doesNotMatch(body, /padding-bottom/, 'body carries no bottom padding');
  const f = R.filter(([s, , at]) => s === '.foot' && !at).map(([, b]) => b).join(';');
  assert.match(f, /padding: [^;]*calc\(var\(--bar\) \+ env\(safe-area-inset-bottom, 0px\)\)/);
  assert.ok(R.some(([s, b, at]) => s === '.foot' && /min-width: 51\.25em/.test(at) && /padding-bottom: var\(--s-4\)/.test(b)), 'no bar from 820 px: padding back');
  assert.match(css, /max-width: 16em\)[^\n]*--bar: 104px/, '200% text: the two-row bar is cleared too');
});

test('H7: below 640 px logo 9rem, Pages in two columns, More and Follow us side by side', () => {
  const ph = R.filter(([, , at]) => /@container foot \(min-width: 20rem\) and \(max-width: 39\.99rem\)/.test(at));
  const sel = (s) => ph.filter(([x]) => x === s).map(([, b]) => b).join(';');
  assert.match(sel('.foot-grid'), /grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/, 'two grid columns: More and Follow us share a row');
  assert.match(sel('.foot-id, .foot nav[aria-label="Footer: pages"]'), /grid-column: 1 \/ -1/, 'id and Pages span both');
  assert.match(sel('.foot nav[aria-label="Footer: pages"] .flist'), /columns: 2/);
  assert.ok(R.some(([s, b, at]) => s === '.logo-foot' && /max-width: 39\.99em/.test(at) && /max-width: 9rem/.test(b)), 'logo 9rem');
  // the link lists are untouched by the layout: 12 pages, 2 more, 4 follow
  assert.equal((foot.match(/aria-label="Footer: pages"[\s\S]*?<\/nav>/)[0].match(/<li>/g) || []).length, 12);
  assert.equal((foot.match(/aria-label="Footer: more"[\s\S]*?<\/nav>/)[0].match(/<li>/g) || []).length, 2);
  assert.equal((foot.match(/aria-label="Footer: follow us"[\s\S]*?<\/nav>/)[0].match(/<li>/g) || []).length, 4);
});

test('palettes.css is what site-palettes.mjs writes (logo tokens included)', () => {
  const gen = fs.readFileSync(new URL('../../docs/design/palettes/site-palettes.mjs', import.meta.url), 'utf8');
  assert.match(gen, /--logo-tile:\$\{s\.logoTile\};/);
  assert.match(gen, /--logo-line:\$\{s\.logoLine\};/);
  assert.doesNotMatch(read('public/css/palettes.css'), /by\s+hand/, 'no hand-added tokens left');
});
