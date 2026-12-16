// Projects (r9 H12): native selects (Show ?type=, Brand and State #brand=&state=) filter the job wall and the photo grid together; the count of
// both is announced; "Show all N photos" reveals the grid's waiting photos (hidden="until-found": find-in-page reaches them and opens them all);
// hover phases on the grid. A click on a photo opens the shared photo viewer (viewer.js). Text comes from the page's own markup; nothing from
// the URL is ever shown.
import { typeFromQuery, queryForType, matchesFilters, matchesJob, parseHash, serialiseHash, countLine, INITIAL, moreLabel, phaseSequence, HOVER_START_MS, HOVER_FIRST_MS, HOVER_STEP_MS } from './projects-core.js';
import { loadJobData } from './job-data.js';
import { hoverPlan, jobOf, phaseLine } from './viewer-core.js';

const items = [...document.querySelectorAll('.gallery > li[data-cat]')];
const jobs = [...document.querySelectorAll('.jobwall > li')];
const jobsSec = document.querySelector('#jobs');
const countEl = document.querySelector('[data-count]');
const empty = document.querySelector('[data-empty]');
const grid = document.querySelector('.gallery');
const sel = Object.fromEntries([...document.querySelectorAll('[data-f]')].map((s) => [s.dataset.f, s]));   // { type, brand, state }
const more = document.querySelector('[data-more]');
let expanded = false;   // "Show all" pressed for the current group

const clear = document.querySelector('[data-clear]');
const vals = (s) => [...(s?.options || [])].map((o) => o.value).filter(Boolean);
const known = { brands: vals(sel.brand), states: vals(sel.state) };
const meta = new Map(items.map((li) => [li, { cat: li.dataset.cat, brand: li.dataset.brand || '', state: li.dataset.state || '' }]));
const jobMeta = new Map(jobs.map((li) => [li, { cats: (li.dataset.cats || '').split(' ').filter(Boolean), brand: li.dataset.brand || '', state: li.dataset.state || '' }]));
let brand = '', state = '';   // from the hash (#brand=ross-dress-for-less&state=nj); the type is the ?type= query
const typeNow = () => sel.type?.value || 'all';

function apply(type, push) {
  const f = { type, brand, state };
  const match = items.filter((li) => matchesFilters(meta.get(li), f));
  const n = expanded ? match.length : Math.min(INITIAL, match.length);
  const show = new Set(match.slice(0, n)), wait = new Set(match.slice(n));
  for (const li of items) { if (wait.has(li)) li.setAttribute('hidden', 'until-found'); else li.hidden = !show.has(li); }   // waiting photos stay findable; filtered-out ones do not
  const jm = jobs.filter((li) => matchesJob(jobMeta.get(li), f));
  for (const li of jobs) { li.hidden = !jm.includes(li); li.classList.toggle('jw-lead', li === jobs[0] && jm.length === jobs.length); }   // the lead card only on the full wall
  if (jobsSec) jobsSec.hidden = jm.length === 0;
  if (countEl) countEl.textContent = countLine(jm.length, match.length);   // the count sits in the generated filter row; a page loaded mid-build has none
  if (more) { more.hidden = n >= match.length; more.textContent = moreLabel(match.length); }
  empty.hidden = match.length > 0;
  grid.hidden = match.length === 0;
  if (sel.type) sel.type.value = type;
  if (sel.brand) sel.brand.value = brand;
  if (sel.state) sel.state.value = state;
  if (clear) clear.hidden = !(brand || state || type !== 'all');
  if (push) history[push === 'push' ? 'pushState' : 'replaceState'](null, '', location.pathname + queryForType(type) + serialiseHash({ brand, state }));
}
const fromUrl = () => { ({ brand, state } = parseHash(location.hash, known)); expanded = false; apply(typeFromQuery(location.search), false); };
for (const s of Object.values(sel)) s.addEventListener('change', () => {   // one brand and one state at a time; "All" lifts the filter
  brand = known.brands.includes(sel.brand?.value) ? sel.brand.value : ''; state = known.states.includes(sel.state?.value) ? sel.state.value : '';
  expanded = false; apply(typeNow(), s === sel.type ? 'replace' : 'push');
});
const reset = () => { brand = state = ''; expanded = false; apply('all', 'push'); };
clear?.addEventListener('click', () => { reset(); sel.type?.focus(); });   // the button hides itself, so focus moves to the first select
addEventListener('popstate', fromUrl);   // Back and Forward step through the filter views
more?.addEventListener('click', () => {   // reveal the rest; focus moves to the first new photo so keyboard and screen reader users land there
  const first = items.find((li) => li.getAttribute('hidden') === 'until-found');
  expanded = true; apply(typeNow(), false);
  first?.querySelector('a.thumb').focus();
});
grid?.addEventListener('beforematch', () => { if (!expanded) { expanded = true; apply(typeNow(), false); } });   // find-in-page opened a waiting photo: show them all
document.querySelector('[data-show-all]')?.addEventListener('click', () => { reset(); sel.type?.focus(); });
fromUrl();

// ---- hover class (refine-2 4.1): hovering (or keyboard-focusing) a card zooms out slightly and cross-fades (900 ms) through photos, one per 2.5 s ----
// A card whose photo belongs to a job steps through that job's own photos in phase order (a job with one photo only zooms). A loose photo
// shows one photo per phase 1 to 5 from other jobs. Touch has no hover, so a tap only opens the viewer. Reduced motion: no zoom, no cycling.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const bank = items.map((li) => ({ slug: li.dataset.slug, phase: Number(li.dataset.phase) || 0, li }));
const liBySlug = new Map(bank.map((b) => [b.slug, b.li]));
const cards = new WeakMap();
const loadData = () => loadJobData().catch(() => ({ index: null, phases: [] }));   // without the job data every card keeps the mixed behaviour

function cardOf(li) {
  let c = cards.get(li);
  if (!c) {
    const tag = li.querySelector('figcaption .tag');
    c = { li, frame: li.querySelector('.frame'), tag, saved: [...tag.childNodes].map((n) => n.cloneNode(true)), layers: null, active: false, run: 0, timer: 0 };
    cards.set(li, c);
  }
  return c;
}
function build(c, { index, phases }) {   // first hover: the photos for this card load now (nothing earlier)
  const host = document.createElement('span');
  host.className = 'hv';
  host.setAttribute('aria-hidden', 'true');
  const own = c.li.dataset.slug;
  const job = index ? jobOf(index, own) : null;
  const plan = hoverPlan(own, job ? index.byJob.get(job.id) : [], phaseSequence(items.indexOf(c.li), bank, own));
  c.layers = plan.seq.map((b) => ({ ...b, li: liBySlug.get(b.slug) })).filter((b) => b.li).map((b) => {
    const layer = document.createElement('span');
    layer.className = 'hv-l';
    const pic = b.li.querySelector('picture').cloneNode(true);
    const img = pic.querySelector('img');
    img.loading = 'eager'; img.alt = ''; img.draggable = false; img.removeAttribute('fetchpriority');
    const fx = b.li.querySelector('.frame').style;
    layer.style.setProperty('--fx', fx.getPropertyValue('--fx') || '50%');
    layer.style.setProperty('--fy', fx.getPropertyValue('--fy') || '50%');
    layer.append(pic);
    host.append(layer);
    return { layer, slug: b.slug, line: phaseLine(b.phase, phases.length || 7, phases[b.phase - 1]?.short) };
  });
  c.frame.append(host);
}
function settle(c) {   // ease back (the CSS fade) to the card's own photo and caption
  clearTimeout(c.timer);
  c.li.classList.remove('is-hov');
  delete c.li.dataset.shown;
  for (const l of c.layers || []) l.layer.classList.remove('on');
  c.tag.replaceChildren(...c.saved.map((n) => n.cloneNode(true)));
}
function startCycle(li) {
  if (reducedMotion.matches) return;
  const c = cardOf(li);
  if (c.active) return;
  c.active = true;
  const run = ++c.run;
  const live = () => c.active && c.run === run;
  c.timer = setTimeout(async () => {   // the guard: sweeping the pointer across the grid starts nothing
    li.classList.add('is-hov');   // zoom out (CSS, 600 ms)
    const data = await loadData();
    if (!live()) return;
    if (!c.layers) build(c, data);
    let k = 0;
    const tick = () => {
      if (!live() || !c.layers.length) return;   // one photo: zoom only
      if (k < c.layers.length) {
        c.layers[k].layer.classList.add('on');
        li.dataset.shown = c.layers[k].slug;
        c.tag.textContent = c.layers[k].line;
        k++;
      } else {   // back to the card's own photo, then round again while the pointer stays
        for (const l of c.layers) l.layer.classList.remove('on');
        delete li.dataset.shown;
        c.tag.replaceChildren(...c.saved.map((n) => n.cloneNode(true)));
        k = 0;
      }
      c.timer = setTimeout(tick, HOVER_STEP_MS);
    };
    c.timer = setTimeout(tick, HOVER_FIRST_MS);
  }, HOVER_START_MS);
}
function stopCycle(li) {
  const c = cards.get(li);
  if (!c || !c.active) return;
  c.active = false;
  c.run++;
  settle(c);
}
for (const li of items) {
  li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') startCycle(li); });
  li.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') stopCycle(li); });
  li.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) startCycle(li); });
  li.addEventListener('focusout', () => stopCycle(li));
}
