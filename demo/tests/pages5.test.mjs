import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { typeFromQuery, queryForType, matchesType, countLine, position, step, bandIndex, INITIAL, moreLabel, TYPES } from '../public/js/projects-core.js';
import { teamFromQuery, queryForTeam, cleanRoles, filterRoles, countLine as roleCount, roleId, PAY_LINE } from '../public/js/careers-core.js';
import { eventTags, isPast } from '../public/js/dates.js';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('projects: ?type= is one of five or ignored; nothing is echoed', () => {
  assert.equal(typeFromQuery('?type=completed'), 'completed');
  for (const bad of ['', '?type=', '?type=TEAM', '?type=<script>', '?type=__proto__', '?types=completed']) assert.equal(typeFromQuery(bad), 'all', bad);
  assert.equal(queryForType('all'), ''); assert.equal(queryForType('buildout'), '?type=buildout'); assert.equal(queryForType('x'), '');
  assert.ok(TYPES.every((t) => matchesType(t, t)) && matchesType('all', 'team') && !matchesType('buildout', 'completed'));
});
test('projects: count line, lightbox position and ring, band slot', () => {
  assert.equal(countLine(1), 'Showing 1 photo'); assert.equal(countLine(24), 'Showing 24 photos'); assert.equal(countLine(0), 'Showing 0 photos');
  assert.equal(position(0, 24), '1 of 24');
  assert.equal(step(0, 5, -1), 4); assert.equal(step(4, 5, 1), 0);
  assert.equal(bandIndex(16), 8); assert.equal(bandIndex(56), 8); assert.equal(bandIndex(5), 5);
  assert.equal(countLine(16, 56), 'Showing 16 of 56 photos'); assert.equal(moreLabel(56), 'Show all 56 photos'); assert.equal(INITIAL, 16);
});
test('projects page: every media photo once (one card per job as its cover) is in the grid, the 4 log rows only, no source comments or client names', () => {
  const html = read('public/projects.html');
  const media = JSON.parse(read('data/media.json'));
  const jobs = JSON.parse(read('public/data/jobs.json'));
  assert.equal((html.match(/<li data-cat=/g) || []).length, media.length);   // a job's cover photo is its card, never also a loose photo (art review r1-1 #2)
  const slugs = [...html.matchAll(/<li data-cat="[^"]*" data-slug="([^"]*)"/g)].map((m) => m[1]);
  assert.equal(new Set(slugs).size, slugs.length, 'no photo appears twice');
  assert.equal((html.match(/<li data-cat="[^"]*" data-slug="[^"]*" data-phase="\d" data-job=/g) || []).length, jobs.length);
  assert.equal((html.match(/class="phase-tag"/g) || []).length, 4);
  assert.ok(!/<!--\s*source:/i.test(html) && !/<!--[\s\S]*?(Middletown|Bridgeville|Brick|Cheektowaga|HomeGoods|Marshalls|Sierra)/.test(html));
  const log = html.match(/<section class="recent-band"[\s\S]*?<\/section>/)[0];
  for (const n of ['Middletown', 'Bridgeville', 'Brick', 'Cheektowaga', 'HomeGoods', 'Marshalls', 'Sierra']) assert.ok(!log.includes(n), n);
  for (const p of [4, 6, 1]) assert.ok(log.includes(`href="/tour.html?phase=${p}"`));
  assert.ok(html.includes('<h1>Projects</h1>') && !/<dialog class="lb"/.test(html), 'the shared viewer builds its own dialog');
});
test('careers: ?team=, role cleaning, filter, count, ids', () => {
  assert.equal(teamFromQuery('?team=office'), 'office');
  for (const bad of ['', '?team=', '?team=Field', '?team=<b>', '?team=__proto__']) assert.equal(teamFromQuery(bad), 'all', bad);
  assert.equal(queryForTeam('all'), ''); assert.equal(queryForTeam('field'), '?team=field');
  const roles = cleanRoles([{ title: ' A ', team: 'field' }, { title: 'B', team: 'office' }, { title: 'C', team: 'x' }, { title: '', team: 'field' }, { team: 'field' }, null, 'x', { title: 'D'.repeat(121), team: 'field' }]);
  assert.deepEqual(roles, [{ title: 'A', team: 'field' }, { title: 'B', team: 'office' }]);
  assert.deepEqual(cleanRoles({ not: 'an array' }), []);
  assert.equal(filterRoles(roles, 'all').length, 2); assert.equal(filterRoles(roles, 'office')[0].title, 'B');
  assert.equal(roleCount(1), 'Showing 1 role'); assert.equal(roleCount(10), 'Showing 10 roles');
  assert.equal(roleId('Welder/Fabricator'), 'welder-fabricator'); assert.equal(PAY_LINE, 'Pay depends on the role and your experience. We’ll go over it with you when we talk.');
});
test('roles.json: 5 field + 5 office, all well-formed; the form lists the same pay rule', () => {
  const raw = JSON.parse(read('public/data/roles.json'));
  const roles = cleanRoles(raw);
  assert.equal(roles.length, raw.length);
  assert.equal(filterRoles(roles, 'field').length, 5); assert.equal(filterRoles(roles, 'office').length, 5);
  assert.equal(new Set(roles.map((r) => roleId(r.title))).size, roles.length, 'option values are unique');
  assert.ok(!/\$|\d{2,}\s*\/\s*h|per hour|salary/i.test(JSON.stringify(raw)), 'no pay figure');
});
test('careers page: pay question is optional, nothing-is-sent line and noscript are there, no SSN or date of birth field', () => {
  const html = read('src/pages/careers.html');
  assert.ok(/<label for="f-pay">Questions about pay or benefits\? <span class="req">\(optional\)<\/span>/.test(html));
  assert.ok(!/id="f-pay"[^>]*required/.test(html));
  assert.ok(html.includes('Nothing is sent: this is a concept site. What you type stays in this browser tab.'));
  assert.ok(html.includes('<noscript><p class="nothing">This concept form needs JavaScript; call'));
  assert.ok(!/social security number<\/label>|date of birth<\/label>|name="(ssn|dob)"/i.test(html));
  for (const f of ['request-service', 'request-a-bid']) assert.ok(read(`src/pages/${f}.html`).includes('This concept form needs JavaScript; call'), f);
});
test('about events: Next on the first row still ahead, Recently once past (site time zone)', () => {
  assert.deepEqual(eventTags(['2026-12-10', '2026-11-18'], '2026-12-03'), ['Next', 'Recently']);
  assert.deepEqual(eventTags(['2026-12-10', '2026-11-18'], '2026-12-10'), ['Next', 'Recently'], 'the last day itself is not past');
  assert.deepEqual(eventTags(['2026-12-10', '2026-11-18'], '2026-12-11'), ['Recently', 'Recently']);
  assert.deepEqual(eventTags(['2027-01-05', '2027-02-05'], '2026-12-03'), ['Next', '']);
  assert.ok(isPast('2026-11-18', '2026-12-03'));
});
test('new scripts never write text as HTML', () => {
  for (const f of ['projects.js', 'careers.js', 'about.js', 'projects-core.js', 'careers-core.js']) {
    const src = read(`public/js/${f}`).replace(/^\s*\/\/.*$/gm, '');
    assert.ok(!/innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function/.test(src), f);
  }
});
