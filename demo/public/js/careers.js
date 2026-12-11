// Careers: roles from data/roles.json (text via textContent), Field / Office filter (?team=), "Apply" preselects the role.
import { teamFromQuery, queryForTeam, cleanRoles, filterRoles, countLine, teamLabel, roleId } from './careers-core.js';

const list = document.querySelector('[data-roles]');
const count = document.querySelector('[data-count]');
const empty = document.querySelector('[data-empty]');
const select = document.querySelector('select[name="role"]');
const radios = [...document.querySelectorAll('.filter input[name="team"]')];
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (cls) n.className = cls; return n; };

let roles = [];
try { roles = cleanRoles(await (await fetch('/data/roles.json')).json()); } catch { /* shows the empty state */ }

for (const r of roles) {   // the form's Role list: General interest + every role
  const o = el('option', r.title);
  o.value = roleId(r.title);
  select.append(o);
}

// a photo per role from the media library: keyword first, else by team
const PHOTO = [[/carpenter/i, 'cons-framing-crew'], [/electric/i, 'build-ceiling-conduit'], [/superintendent/i, 'team-field-measure'], [/weld/i, 'cons-steel-frame-lift'], [/warehouse|driver/i, 'build-shell-materials'], [/facility/i, 'maint-cabinet-repair'], [/coordinator/i, 'maint-ceiling-lift'], [/administrative|accounting/i, 'facility-nmboc-building'], [/project manager/i, 'comp-strip-center']];
const photoFor = (r) => (PHOTO.find(([re]) => re.test(r.title)) || [0, r.team === 'field' ? 'cons-framing-crew' : 'comp-floor-glass'])[1];

function apply(team, push) {
  const rows = filterRoles(roles, team);
  list.textContent = '';
  for (const r of rows) {
    const li = el('li', undefined, 'role');
    const a = el('a', undefined, 'role-card');
    a.href = '#apply';   // the same target as the Apply link used to have; the click also preselects the role in the form
    const pic = el('span', undefined, 'role-img');
    const im = new Image();
    const slug = photoFor(r);
    im.alt = ''; im.width = 480; im.height = 360; im.loading = 'lazy'; im.decoding = 'async';
    im.src = `/media/${slug}-480.webp`; im.srcset = `/media/${slug}-480.webp 480w, /media/${slug}-960.webp 960w`; im.sizes = '(min-width: 820px) 12rem, 40vw';
    pic.append(im);
    const info = el('span', undefined, 'role-info');
    const h = el('h3');
    // no line starts with "/", and no break after the hyphen in "Construction-Service" (a word joiner, which breaks only as a last resort at 200% text; owner item 10)
    h.textContent = r.title.replace(/ \/ /g, ' / ').replace('Construction-Service', 'Construction-⁠Service');
    info.append(h, el('span', teamLabel(r.team), 'label'));
    if (r.note) info.append(el('span', r.note, 'role-note'));
    const go = el('span', 'Apply', 'btn btn-2 role-go');
    go.append(el('span', `: ${r.title}`, 'vh'));
    a.append(pic, info, go);
    a.addEventListener('click', (e) => {
      e.preventDefault();
      select.value = roleId(r.title);
      const head = document.getElementById('apply-h');
      head.scrollIntoView({ block: 'start' });
      head.focus();
      history.replaceState(null, '', location.pathname + location.search + '#apply');
    });
    li.append(a);
    list.append(li);
  }
  count.textContent = roles.length ? countLine(rows.length) : '';
  empty.hidden = rows.length > 0;
  list.hidden = rows.length === 0;
  for (const r of radios) r.checked = r.value === team;
  if (push) history.replaceState(null, '', location.pathname + queryForTeam(team) + location.hash);
}
radios.forEach((r) => r.addEventListener('change', () => apply(r.value, true)));
apply(teamFromQuery(location.search), false);
