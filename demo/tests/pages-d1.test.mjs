// r9 D1 (r8 G17 + r7 item 5): About and Careers read as finished with owner notes off.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { notesOn } from '../public/js/careers-core.js';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const NOTE = /<(li|p)\b[^>]*\bdata-note hidden>[\s\S]*?<\/\1>/g;
// what a visitor sees with notes off: hidden notes, scripts and tags removed
const visible = (html) => html.replace(NOTE, '').replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]*>/g, ' ');

test('D1: no "Placeholder" or owner-to-fill text visible on built About and Careers with notes off', () => {
  for (const f of ['about', 'careers']) {
    const html = read(`public/${f}.html`);
    assert.ok(!/placeholder|owner to fill|to be confirmed|wording pending|stand-ins/i.test(visible(html)), f);
    assert.ok(!/ph-tag/.test(html), `${f}: no .ph-tag pills`);
    // every owner note is hidden in the markup, so the page is finished before any JS runs
    for (const m of html.match(/<[^>]*\bdata-note\b[^>]*>/g) || []) assert.ok(/\bhidden\b/.test(m), `${f}: ${m}`);  }
  assert.equal((read('public/about.html').match(/data-note hidden/g) || []).length, 0, 'About: its 3 notes went with "What you can count on" (r9 H10)');
  assert.equal((read('public/careers.html').match(/data-note hidden/g) || []).length, 3, 'Careers: 3 notes');
  assert.ok(!/Placeholder photos/.test(read('public/careers.html')), 'false "Placeholder photos" line deleted');
});

test('D1: owner-ph boxes only inside hidden notes', () => {
  const html = read('public/careers.html').replace(NOTE, '');
  assert.ok(!/owner-ph/.test(html));
});

test('D1: About head is one statement; leadership is text with no initials tiles; no Safety row', () => {
  const about = read('public/about.html');
  assert.ok(!/We do not just build structures/.test(about));
  const head = about.match(/<section class="dark about-hero[\s\S]*?<\/section>/)[0];
  assert.equal((head.match(/class="statement"/g) || []).length, 1);
  assert.ok(head.includes('We help protect your brand, your business and your bottom line.'));
  assert.ok(!/class="(lede|sec-lede)"/.test(head), 'no second or third statement');
  assert.ok(!/tm-frame|tm-ini|Photo to come/.test(about), 'no initials tiles');
  const team = about.match(/<ul class="team[^"]*"[\s\S]*?<\/ul>/)[0];
  assert.equal((team.match(/<li><h3>[^<]+<\/h3><span class="label tag">[^<]+<\/span>/g) || []).length, 8);
  assert.ok(!/id="safe-h"/.test(about), 'duplicate Safety row gone');
  assert.ok(/<iframe [^>]*google\.com\/maps/.test(about), 'map box stays (owner asked for it)');
});

test('D1: notes switch is a real button, off by default; ?notes= wins over the saved choice', () => {
  const feat = read('public/features.html');
  assert.ok(/<button type="button"[^>]*aria-pressed="false"[^>]*data-notes-switch>/.test(feat));
  assert.ok(feat.includes('They are not a published NMBOC process.'), 'r8 section 5 phase sentence');
  for (const f of ['careers', 'features']) assert.ok(read(`public/${f}.html`).includes('src="/js/careers-notes.js"'), f);
  assert.equal(notesOn('', null), false);
  assert.equal(notesOn('', '1'), true);
  assert.equal(notesOn('?notes=1', null), true);
  assert.equal(notesOn('?notes=0', '1'), false);
  assert.equal(notesOn('?notes=yes', null), false);
});

test('D1: Careers layout: Admin and Accounting show the HQ photo; kinds share a top line; field grid 3 + 2', () => {
  assert.ok(!/new Image|role-img/.test(read('public/js/careers.js')), 'r9 H11: no role thumbnails (was: Admin and Accounting show the HQ photo)');
  const css = read('public/css/pages.css');
  assert.ok(/\.kinds-grid > \.kind:nth-child\(2\) \{ margin-top: 0; \}/.test(css));
  assert.ok(/li\.fs4, \.field-strip \.fs-row > li\.fs5 \{ grid-column: auto \/ span 3; \}/.test(css));
});
