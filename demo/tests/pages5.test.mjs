import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { typeFromQuery, queryForType, matchesType, countLine, position, step, INITIAL, moreLabel, TYPES } from '../public/js/projects-core.js';
import { teamFromQuery, queryForTeam, cleanRoles, filterRoles, countLine as roleCount, roleId, PAY_LINE } from '../public/js/careers-core.js';
import { eventTags, isPast } from '../public/js/dates.js';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('projects: ?type= is one of four or ignored; old links map over; nothing is echoed', () => {
  assert.equal(typeFromQuery('?type=groundup'), 'groundup');
  assert.equal(typeFromQuery('?type=construction'), 'groundup'); assert.equal(typeFromQuery('?type=completed'), 'all');
  for (const bad of ['', '?type=', '?type=TEAM', '?type=<script>', '?type=__proto__', '?types=completed']) assert.equal(typeFromQuery(bad), 'all', bad);
  assert.equal(queryForType('all'), ''); assert.equal(queryForType('buildout'), '?type=buildout'); assert.equal(queryForType('x'), '');
  assert.ok(TYPES.length === 4 && TYPES.every((t) => matchesType(t, t === 'groundup' ? 'construction' : t)) && matchesType('all', 'team') && !matchesType('buildout', 'completed') && !matchesType('groundup', 'completed'));
});
test('projects: count line, lightbox position and ring', () => {
  assert.equal(countLine(1), 'Showing 1 photo'); assert.equal(countLine(24), 'Showing 24 photos'); assert.equal(countLine(0), 'Showing 0 photos');
  assert.equal(position(0, 24), '1 of 24');
  assert.equal(step(0, 5, -1), 4); assert.equal(step(4, 5, 1), 0);
  assert.equal(countLine(17, 56), 'Showing 17 of 56 photos'); assert.equal(moreLabel(56), 'Show all 56 photos'); assert.equal(INITIAL, 17);
});
test('projects page: every media photo once (one card per job as its cover) is in the grid, the Job log lists every job, no source comments', () => {
  const html = read('public/projects.html');
  const media = JSON.parse(read('data/media.json')).filter((m) => m.category !== 'news');   // news covers belong to the reels only
  const jobs = JSON.parse(read('public/data/jobs.json'));
  assert.equal((html.match(/<li data-cat=/g) || []).length, media.length);   // a job's cover photo is its card, never also a loose photo (art review r1-1 #2)
  const slugs = [...html.matchAll(/<li data-cat="[^"]*" data-slug="([^"]*)"/g)].map((m) => m[1]);
  assert.equal(new Set(slugs).size, slugs.length, 'no photo appears twice');
  assert.equal((html.match(/<li data-cat="[^"]*" data-slug="[^"]*" data-phase="\d" data-job=/g) || []).length, jobs.length);
  assert.ok(!/<!--\s*source:/i.test(html) && !/<!--[\s\S]*?(Middletown|Bridgeville|Brick|Cheektowaga|HomeGoods|Marshalls|Sierra)/.test(html));
  const log = html.match(/<section class="sec tint" id="job-log"[\s\S]*?<\/section>/)[0];
  const rows = JSON.parse(read('public/data/joblog.json')).rows;
  assert.equal((log.match(/<tr role="row"><td/g) || []).length, rows.length, 'every job is a row');
  assert.ok(log.includes('<h2 id="joblog-h">Job log</h2>') && !html.includes('recent-band'));
  const types = html.match(/<select data-f="type">([\s\S]*?)<\/select>/)[1];
  assert.deepEqual([...types.matchAll(/<option value="([a-z]+)"/g)].map((m) => m[1]), ['all', 'buildout', 'groundup', 'maintenance'], 'four kinds; "Completed" is a card tag, not a filter');
  assert.ok(/<select data-f="brand">/.test(html) && /<select data-f="state">/.test(html) && !/name="type"|class="chip"/.test(html), 'r8 G15: native selects, no chips or radios');
  assert.match(html, /<p class="fcount" data-count role="status" aria-live="polite">/);
  assert.ok(/<span class="cap-name">[^<]* · Finished/.test(html) && /<span class="cap-name">[^<]*In progress/.test(html), 'line 2 carries the stage');
  assert.ok(!html.includes('cap-n">Retail interior') && !html.includes('hv-hint'));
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

test('about + careers (refine-2 7.3, 7.4): stand-ins are labelled, safety has no numbers, areas table is from jobs, careers aside', () => {
  const about = read('public/about.html');
  const safety = about.match(/<li class="count-card is-ph" data-note hidden>[\s\S]*?Safety record[\s\S]*?<\/li>/)[0];
  assert.ok(!/\d/.test(safety.replace(/<[^>]*>/g, '')), 'no numbers, badges or logos in the safety note');
  assert.equal((about.match(/<ol class="serve[ "]/g) || []).length, 1);
  const areas = JSON.parse(read('public/data/joblog.json')).areas;
  assert.equal(areas.reduce((n, a) => n + a.count, 0), JSON.parse(read('public/data/joblog.json')).rows.length);
  assert.ok(about.includes('href="/tour.html?building=D">See our headquarters in 3D<'));
  assert.ok(areas.every((a, i) => i === 0 || areas[i - 1].count > a.count || (areas[i - 1].count === a.count && areas[i - 1].abbr < a.abbr)), 'sorted by count then name');
  const careers = read('public/careers.html');
  assert.ok(careers.indexOf('class="head-photo"') < careers.indexOf('<h1>Careers</h1>'), 'top image comes before the h1');
  assert.ok(/<aside class="apply-aside"[\s\S]*What happens next[\s\S]*We read every application/.test(careers));
  assert.ok(read('public/features.html').includes('Safety record (EMR)'));
});
