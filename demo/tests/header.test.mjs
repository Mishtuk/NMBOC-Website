import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const pages = fs.readdirSync(new URL('../public/', import.meta.url)).filter((n) => n.endsWith('.html') && n !== 'tour-dev.html');

test('every page: one header row, the emergency tel link in it once, no strip, no Colors or Apply in the header; no theme switch', () => {
  for (const f of pages) {
    const html = read(`public/${f}`);
    const head = /<header class="site-head">[\s\S]*?<\/header>/.exec(html)?.[0];
    assert.ok(head, `${f}: header`);
    assert.ok(!/class="strip/.test(head), `${f}: the strip is gone`);
    assert.ok(/<a class="hdr-emerg" href="tel:\+18883406900">/.test(head), `${f}: emergency link in the main row`);
    assert.ok(!/colors-btn colors-btn-[dm]/.test(head) && !head.split('<dialog')[0].includes('Apply for a job'), `${f}: no Apply or Colors button in the header row`);
    assert.ok(/alt="NMBOC home"/.test(head) && /nmboc-wordmark-blue\.svg/.test(head) && /nmboc-wordmark-white\.svg/.test(head), `${f}: wordmark logo with alt`);
    assert.equal((head.match(/href="tel:/g) || []).length, 1, `${f}: one tel link in the header`);
    assert.ok(!/data-theme-set|data-theme-switch|theme-lbl/.test(head), `${f}: no theme switch in the header`);
    assert.ok(head.includes('class="chev"'), `${f}: Services chevron is an svg`);
    assert.ok(head.includes('>Close</button>') && !head.includes('Close menu'), `${f}: Menu dialog Close`);
  }
});

test('two theme buttons per page (header from 820px up, fifth action bar cell below that), with both icons and a label', () => {
  for (const f of pages) {
    const html = read(`public/${f}`);
    assert.equal((html.match(/data-theme-fab/g) || []).length, 2, `${f}: a header button and the bar cell`);
    const head = /<header class="site-head">[\s\S]*?<\/header>/.exec(html)[0];
    assert.equal((head.match(/data-theme-fab/g) || []).length, 1, `${f}: one theme button in the header`);
    assert.ok(head.indexOf('class="hdr-emerg"') < head.indexOf('data-theme-fab') && head.indexOf('data-theme-fab') < head.indexOf('class="hbtns"'), `${f}: right after the phone number`);
    const fab = /<button type="button" class="theme-fab" data-theme-fab aria-label="Switch to dark theme">[\s\S]*?<\/button>/.exec(html);
    assert.ok(fab, `${f}: theme button markup`);
    assert.ok(fab[0].includes('class="i-moon"') && fab[0].includes('class="i-sun"'), `${f}: both icons`);
    const bar = /<nav class="actionbar"[\s\S]*?<\/nav>/.exec(html)[0];
    assert.ok(bar.includes('data-theme-fab'), `${f}: the bar one is inside the action bar (r8 G1), last in its tab order`);
    assert.ok(!/aria-pressed/.test(fab[0]), `${f}: no aria-pressed (the label carries the state)`);
  }
});

test('the action bar Call cell is the emergency line', () => {
  const html = read('public/index.html');
  assert.ok(html.includes('aria-label="Emergency line, call 888-340-6900, answered 24/7">Emergency</a>'));
});

test('phone by the forms: service carries the number (the form only: one line); bid (r9 H17) and careers do not', () => {
  const svc = read('public/request-service.html');
  assert.equal((svc.match(/class="form-call form-call-service"/g) || []).length, 1, 'in the form, not repeated in the aside');
  assert.ok(/form-call-service[^\n]*\s*<p class="nothing">Nothing is sent/.test(svc), 'right before the Nothing is sent line');
  const bid = read('public/request-a-bid.html');
  assert.ok(!/form-call/.test(bid), 'r9 H17: the "Prefer to talk? Call" strip is gone from the bid form');
  assert.ok(!/form-call/.test(read('public/careers.html')));
});

test('site.js: a sentinel observer toggles the header shadow; the theme button uses a view transition only when motion is allowed', () => {
  const js = read('public/js/site.js');
  assert.ok(js.includes('head-sentinel') && js.includes('is-scrolled') && !js.includes('--util-h'));
  assert.ok(/startViewTransition\(\(\) => setTheme\(next\)\)/.test(js) && /!reduced\.matches/.test(js));
});

test('css: theme button spec and no text arrows in the header', () => {
  const css = read('public/css/site.css');
  assert.ok(/\.theme-fab\.hdr-theme \{[^}]*width: 48px; height: 48px[^}]*border-radius: 50%/.test(css));
  assert.ok(/html:not\(\.js\) \.theme-fab \{ display: none; \}/.test(css));
  assert.ok(/@media print \{ \.theme-fab \{ display: none; \} \}/.test(css));
  assert.ok(!/\.util-/.test(css), 'no util rules left');
});

test('fix 1: Colors trigger in the footer on every page; theme button is an action bar cell; logo sized in px', () => {
  for (const f of pages) {
    const html = read(`public/${f}`);
    assert.ok(/<button type="button" class="colors-btn foot-colors" data-colors-open aria-expanded="false" aria-controls="colors-panel">/.test(html), `${f}: footer Colors`);
  }
  const css = read('public/css/site.css');
  assert.ok(/\.actionbar \.theme-fab \{ flex: 0 0 56px; min-height: var\(--bar-h\);/.test(css), 'a 56px bar cell, as tall as the others');
  assert.ok(!/\.theme-fab[^{]*\{[^}]*position: fixed/.test(css), 'nothing floats');
  assert.ok(/\.brand \.logo \{ display: block; width: auto; height: 52px; \}/.test(css) && /min-width: 68\.75em\) \{ \.brand \.logo \{ height: 60px/.test(css), 'logo px heights');
  assert.ok(!/.concept-bar { display: none; }/.test(css), 'the concept bar shows at every width');
  assert.ok(/@media \(max-height: 34em\) \{ \.site-head \{ position: static; \} \}/.test(css));
});
