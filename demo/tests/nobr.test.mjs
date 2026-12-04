import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { nobr } from '../tools/nobr.mjs';

const w = (t) => `<span class="nobr">${t}</span>`;

test('wraps short phrases in text nodes only', () => {
  const html = '<p title="Ground-up work">Ground-up and build-outs, Phase 6 at Ivyland, PA. Call 24/7.</p>';
  const out = nobr(html);
  assert.ok(out.includes(`<p title="Ground-up work">${w('Ground-up')} and ${w('build-outs')}, ${w('Phase 6')} at ${w('Ivyland, PA')}. Call ${w('24/7')}.</p>`));
});

test('leaves head, script, style, tel links and JSON-LD alone', () => {
  const html = '<head><title>Ground-up</title><script type="application/ld+json">{"a":"Ground-up"}</script></head><body><style>/* ground-up */</style><a href="tel:+18883406900">888-340-6900</a> <p>888-340-6900</p></body>';
  const out = nobr(html);
  assert.equal(out, html.replace('<p>888-340-6900</p>', `<p>${w('888-340-6900')}</p>`));
});

test('is idempotent and never wraps inside words or hyphen chains', () => {
  const once = nobr('<p>Close-in, 13-month, Strip center, pad building, Ivyland HQ, ground-up-built, rebuild-out</p>');
  assert.equal(nobr(once), once);
  assert.ok(once.includes(w('Close-in')) && once.includes(w('13-month')) && once.includes(w('Strip center')) && once.includes(w('pad building')) && once.includes(w('Ivyland HQ')));
  assert.ok(!once.includes(w('ground-up')) && !once.includes('rebuild-' + w('out')));
});

test('no U+2011 (the font subset has no glyph) in the page sources or the site css', () => {
  for (const f of ['src/pages', 'src/partials', 'public/css'].flatMap((d) => fs.readdirSync(d).map((n) => `${d}/${n}`)).filter((f) => /\.(html|css)$/.test(f))) {
    assert.ok(!fs.readFileSync(f, 'utf8').includes('‑'), f);
  }
});

test('buttons and labels are left alone (css already nowrap); other parents get one plain span around the text run', () => {
  assert.equal(nobr('<button class="b">See phase 7, ongoing care</button>'), '<button class="b">See phase 7, ongoing care</button>');
  assert.equal(nobr('<a class="btn" href="/x">See phase 7, ongoing care</a>'), `<a class="btn" href="/x"><span>See ${w('phase 7')}, ongoing care</span></a>`);
  assert.equal(nobr('<label><input type="radio"><span class="x">Build-outs</span></label>').includes('nobr'), true);
  assert.equal(nobr('<fieldset class="filter"><span>Ground-up</span></fieldset>'), '<fieldset class="filter"><span>Ground-up</span></fieldset>');
  // a flex <li> must still see one item, so the spaces around the phrase survive
  assert.equal(nobr('<li>Ground-up retail</li>'), `<li><span>${w('Ground-up')} retail</span></li>`);
});

test('a call button gets a nowrap number; a plain tel link stays untouched', () => {
  assert.equal(nobr('<a class="btn btn-call" href="tel:+18883406900">Call 24/7: 888-340-6900</a>'), `<a class="btn btn-call" href="tel:+18883406900"><span>Call ${w('24/7')}: ${w('888-340-6900')}</span></a>`);
  assert.equal(nobr('<a href="tel:+18883406900">888-340-6900</a>'), '<a href="tel:+18883406900">888-340-6900</a>');
});
