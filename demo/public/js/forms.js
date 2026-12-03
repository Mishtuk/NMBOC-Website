// Concept-site forms: validate in the browser, then show the "not sent" panel. Nothing leaves the page.
// Everything typed is written with textContent only, never innerHTML. Markup contract (pages):
//   <form class="form-form" data-form="service" data-team="the service team" novalidate>
//     <div class="err-summary" role="alert" hidden><h2 tabindex="-1"></h2><ul></ul></div>
//     <div class="field"><label for="f-x">Label <span class="req">(required)</span></label>
//       <input id="f-x" name="x" data-rule="text|email|phone|zip|choice|files" data-min="10" data-err="Message." required>
//       <p class="err" id="f-x-err" hidden></p></div>
//     radio group: <fieldset class="field" role="radiogroup" data-group="urgency" data-rule="choice" data-err="..." data-required> ... <p class="err" hidden>
//     honeypot: <input class="hp" name="website" tabindex="-1" autocomplete="off">
//   </form>
import { checkField, issueFromSearch } from './forms-core.js';

const SUMMARY = 'Please fix these before sending:';
const NOT_SENT = 'Not sent: this is a concept site';

const txt = (el, label) => {   // a label's own text without its (required) / hint children
  const c = el.cloneNode(true);
  c.querySelectorAll('.req, .hint, .vh').forEach((n) => n.remove());
  return c.textContent.replace(/\s+/g, ' ').trim() || label;
};

function el(tag, text, cls) {
  const n = document.createElement(tag);
  if (text !== undefined) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}

function fieldsOf(form) {
  const out = [];
  const seen = new Set();
  for (const c of form.querySelectorAll('[data-rule], [data-group]')) {
    if (c.classList.contains('hp')) continue;
    const group = c.dataset.group || (c.type === 'radio' ? c.name : '');
    const name = group || c.name;
    if (!name || seen.has(name)) continue;
    seen.add(name);
    const box = group ? form.querySelector(`[data-group="${CSS.escape(name)}"]`) || c.closest('fieldset') : c;
    const holder = c.closest('.field') || box;
    out.push({
      name, box, holder, group: !!group,
      rule: box.dataset.rule || c.dataset.rule || 'text',
      required: group ? box.hasAttribute('data-required') : c.required,
      min: Number(box.dataset.min || c.dataset.min) || 0,
      message: box.dataset.err || c.dataset.err || 'Check this field.',
      err: holder.querySelector('.err'),
      first: group ? form.querySelector(`input[name="${CSS.escape(name)}"]`) : c,
    });
  }
  return out;
}

function valueOf(f, form) {
  if (f.rule === 'files') return [...(f.box.files || [])].map((x) => ({ name: x.name, type: x.type, size: x.size }));
  if (f.group) return form.querySelector(`input[name="${CSS.escape(f.name)}"]:checked`)?.value || '';
  return f.box.value;
}

function shown(f, form) {   // what the visitor sees, for the summary (never the raw markup)
  if (f.rule === 'files') return [...(f.box.files || [])].map((x) => x.name).join(', ');
  if (f.group) {
    const r = form.querySelector(`input[name="${CSS.escape(f.name)}"]:checked`);
    return r ? txt(r.closest('label') || r, r.value) : '';
  }
  if (f.box.tagName === 'SELECT') return f.box.value ? f.box.selectedOptions[0].textContent.trim() : '';
  return f.box.value.trim();
}

function setError(f, msg) {
  const ctl = f.box;
  if (msg) {
    f.err.textContent = `Error: ${msg}`;
    f.err.hidden = false;
    ctl.setAttribute('aria-invalid', 'true');
    ctl.setAttribute('aria-describedby', f.err.id || (f.err.id = `${f.name}-err`));
  } else {
    f.err.textContent = '';
    f.err.hidden = true;
    ctl.removeAttribute('aria-invalid');
    ctl.removeAttribute('aria-describedby');
  }
}

function initForm(form) {
  const fields = fieldsOf(form);
  const summary = form.querySelector('.err-summary');
  const team = form.dataset.team || 'the team';
  let tried = false;
  let panel = null;

  const run = (f) => { const m = checkField(f, valueOf(f, form)); setError(f, m); return m; };
  fields.forEach((f) => {
    f.box.addEventListener(f.group ? 'change' : 'blur', () => (tried || f.group ? run(f) : (f.box.value.trim() && run(f))));
    if (!f.group) f.box.addEventListener('input', () => { if (f.box.getAttribute('aria-invalid')) run(f); });
  });

  function showSummary(bad) {
    summary.querySelector('h2').textContent = SUMMARY;
    const ul = summary.querySelector('ul');
    ul.textContent = '';
    for (const f of bad) {
      const a = el('a', f.message);
      a.href = `#${f.first.id}`;
      a.addEventListener('click', (e) => { e.preventDefault(); f.first.focus(); });
      const li = el('li');
      li.append(a);
      ul.append(li);
    }
    summary.hidden = false;
    summary.querySelector('h2').focus();
  }

  function showSent() {
    panel = el('section', undefined, 'sent');
    panel.setAttribute('aria-labelledby', 'sent-h');
    const h = el('h2', NOT_SENT);
    h.id = 'sent-h';
    h.tabIndex = -1;
    const dl = el('dl');
    for (const f of fields) {
      const v = shown(f, form);
      if (!v) continue;
      const row = el('div');
      const lab = f.group ? f.holder.querySelector('legend') : form.querySelector(`label[for="${CSS.escape(f.box.id)}"]`);
      row.append(el('dt', lab ? txt(lab, f.name) : f.name), el('dd', v));
      dl.append(row);
    }
    const help = el('p', 'Need help now? Call ');
    const tel = el('a', '888-340-6900');
    tel.href = 'tel:+18883406900';
    help.append(tel, '.');
    const back = el('button', 'Edit the form', 'btn btn-2');
    back.type = 'button';
    back.addEventListener('click', () => { panel.remove(); panel = null; form.hidden = false; (fields[0]?.first || form).focus(); });
    panel.append(h, el('p', `On the live site, this would go straight to ${team}. Nothing has left your browser. Here is what you entered:`), dl, back, help);
    form.hidden = true;
    form.after(panel);
    h.focus();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    tried = true;
    const bad = fields.filter((f) => run(f));
    if (bad.length) { showSummary(bad); return; }
    summary.hidden = true;
    if (form.querySelector('.hp')?.value) return;   // honeypot: a bot filled it; show nothing, send nothing
    showSent();
  });

  prefill(form);
}

// ?issue=<hotspot id> from the tour: exact match on the fixed list in forms-core; anything else is ignored and never shown.
async function prefill(form) {
  const note = form.querySelector('[data-issue-note]');
  const sel = form.querySelector('select[name="problem"]');
  const hit = issueFromSearch(location.search);
  if (!note || !sel || !hit) return;
  const opt = [...sel.options].find((o) => o.textContent.trim() === hit.type);
  if (!opt) return;
  sel.value = opt.value;
  let label = '';
  try {
    const data = await (await fetch('/data/tour.json')).json();
    label = data.buildings.flatMap((b) => b.hotspots || []).find((h) => h.id === hit.id)?.label || '';
  } catch { /* the note still shows, without the label */ }
  note.textContent = '';
  note.append(`From the virtual tour: ${label || hit.type}. We chose the type of problem for you; change it if it's wrong. `);
  const clear = el('button', 'Clear', 'btn btn-2');
  clear.type = 'button';
  clear.addEventListener('click', () => { sel.value = ''; note.hidden = true; history.replaceState(null, '', location.pathname); sel.focus(); });
  note.append(clear);
  note.hidden = false;
}

document.querySelectorAll('form[data-form]').forEach(initForm);
