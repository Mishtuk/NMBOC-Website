// Careers: roles from data/roles.json (text via textContent), Field / Office filter (?team=), "Apply" preselects the role.
import { teamFromQuery, queryForTeam, cleanRoles, filterRoles, countLine, teamLabel, roleId } from './careers-core.js';

const list = document.querySelector('[data-roles]');
const count = document.querySelector('[data-count]');
const empty = document.querySelector('[data-empty]');
const select = document.querySelector('select[name="role"]');
const radios = [...document.querySelectorAll('.filter input[name="team"]')];
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (cls) n.className = cls; return n; };

let roles = [];
try { roles = cleanRoles(await (await fetch('/NMBOC-Website/data/roles.json')).json()); } catch { /* shows the empty state */ }

for (const r of roles) {   // the form's Role list: General interest + every role
  const o = el('option', r.title);
  o.value = roleId(r.title);
  select.append(o);
}

function apply(team, push) {
  const rows = filterRoles(roles, team);
  list.textContent = '';
  for (const t of ['field', 'office']) {   // r9 H11: one column per team; its heading replaces the per-row label
    const group = rows.filter((r) => r.team === t);
    if (!group.length) continue;
    const col = el('div', undefined, 'role-col');
    const ul = el('ul', undefined, 'role-list');
    for (const r of group) {
      const li = el('li', undefined, 'role');
      const a = el('a', undefined, 'role-card');
      a.href = '#apply';   // the click also preselects the role in the form
      const info = el('span', undefined, 'role-info');
      const h = el('h4');
      // no line starts with "/", and no break after the hyphen in "Construction-Service" (a word joiner, which breaks only as a last resort at 200% text; owner item 10)
      h.textContent = r.title.replace(/ \/ /g, ' / ').replace('Construction-Service', 'Construction-⁠Service');
      info.append(h);
      if (r.note) info.append(el('span', r.note, 'role-note'));
      const go = el('span', 'Apply', 'btn btn-2 role-go');
      go.append(el('span', `: ${r.title}`, 'vh'));
      a.append(info, go);
      a.addEventListener('click', (e) => {
        e.preventDefault();
        select.value = roleId(r.title);
        const head = document.getElementById('apply-h');
        head.scrollIntoView({ block: 'start' });
        head.focus();
        history.replaceState(null, '', location.pathname + location.search + '#apply');
      });
      li.append(a);
      ul.append(li);
    }
    col.append(el('h3', teamLabel(t)), ul);
    list.append(col);
  }
  count.textContent = roles.length ? countLine(rows.length) : '';
  empty.hidden = rows.length > 0;
  list.hidden = rows.length === 0;
  for (const r of radios) r.checked = r.value === team;
  if (push) history.replaceState(null, '', location.pathname + queryForTeam(team) + location.hash);
}
radios.forEach((r) => r.addEventListener('change', () => apply(r.value, true)));
apply(teamFromQuery(location.search), false);
