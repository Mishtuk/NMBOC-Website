// Virtual tour page: stage + side panel. The side panel follows the model; the hotspot card lives in the panel.
import { bootStage } from './stage-boot.js';
import { phaseFromQuery, phaseCaption, firstSentence } from './home-core.js';
import { fillCover, fillCare } from './panel.js';
import { initSlides } from './slides.js';
import { getJson, loadJobData } from './job-data.js';
import { jobPhotoNode, openHint } from './job-slides.js';
import { scopeIndex, photoKey as keyOf } from './tour/photos.js';

const $ = (s, r = document) => r.querySelector(s);
const buildingFromQuery = (search, data) => {
  const id = (new URLSearchParams(search).get('building') || '').toUpperCase();
  return data.buildings.some((b) => b.id === id) ? id : undefined;
};
const motionOK = () => !matchMedia('(prefers-reduced-motion: reduce)').matches && document.documentElement.dataset.motion !== 'off';

// Project models (r9 H14, P-tour-2): a job with its own 3D model keeps a thumbnail card, listed first (the card opens that model). Every
// other job is listed once, as a link to its job page, beside one still of a typical store, with one "Open the ... model" button. No job
// is listed under the strip or pad model: no job type is confirmed (r9 mediation 21). Every text goes in with textContent.
function renderModels(host, jobs, rows, data, open) {
  const box = host.querySelector('[data-models-list]');
  const typical = data.buildings.find((b) => b.id === 'A');
  if (!box || !jobs?.length || !typical) return;
  const page = new Map((rows || []).map((r) => [r.id, r]));
  const own = jobs.filter((j) => j.model);
  const rest = jobs.filter((j) => !j.model && page.has(j.id));
  box.textContent = '';
  const still = (id, sizes) => {
    const img = document.createElement('img');   // phase 6 is the finished, sunny view of each model
    const base = `/NMBOC-Website/media/model-${id.toLowerCase()}-6`;
    img.src = `${base}-480.webp`;
    img.srcset = `${base}-480.webp 480w, ${base}-960.webp 960w`;
    img.sizes = sizes;
    img.width = 960; img.height = 720;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    return img;
  };
  if (own.length) {
    const list = document.createElement('ul');
    list.className = 'models-own';
    for (const job of own) {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'model-card';
      btn.dataset.model = job.model;
      const frameEl = document.createElement('span');
      frameEl.className = 'model-frame';
      const tag = document.createElement('span');
      tag.className = 'model-tag';
      frameEl.append(still(job.model, '(min-width: 820px) 12rem, 30vw'), tag);
      const name = document.createElement('span');
      name.className = 'model-town';
      name.textContent = page.get(job.id)?.name || `${job.client}, ${job.town}`;
      btn.append(frameEl, name);
      btn.addEventListener('click', () => open(job.model));
      li.append(btn);
      list.append(li);
    }
    box.append(list);
  }
  if (rest.length) {
    const group = document.createElement('div');
    group.className = 'model-group';
    const h = document.createElement('h3');
    h.id = 'models-typical';
    h.textContent = data.ui.modelsOther;
    const fig = document.createElement('span');
    fig.className = 'model-frame model-still';
    fig.append(still(typical.id, '12rem'));
    const list = document.createElement('ul');
    list.className = 'models-links';
    for (const job of rest) {
      const r = page.get(job.id);
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `/${r.path}`;
      a.textContent = r.name;   // "brand, town"
      li.append(a);
      list.append(li);
    }
    const act = document.createElement('p');
    act.className = 'model-act';
    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'btn btn-2';
    openBtn.textContent = data.ui.modelsOpen.replace('{type}', typical.name.toLowerCase());
    openBtn.addEventListener('click', () => open(typical.id));
    act.append(openBtn);
    group.append(h, fig, list, act);
    box.append(group);
  }
  host.hidden = !box.children.length;
}
const frame = $('[data-stage]');
const root = $('[data-tour-root]');
const panel = $('[data-tour-panel]');
if (frame && root && panel) {
  const data = await getJson('/NMBOC-Website/data/tour.json');
  const jobs = await loadJobData().catch(() => null);   // job photos for the panel; without them the nmboc.com photos stay
  // r7 K12: only job photos that fit the model's phase (tour.json photoCats: site work and structure take construction photos), else
  // the phase's own photos: Pad phase 1 ("clear and grade the pad") no longer shows a bank interior gutted to the slab
  const jobIndex = jobs ? scopeIndex(jobs.index, data.phases) : null;
  const jobNodes = new Map();   // "A4" -> the panel photo for that building + phase (null when no job has one)
  const jobPhoto = (building, phase) => {
    const k = `${building}${phase}`;
    if (!jobNodes.has(k)) jobNodes.set(k, jobIndex ? jobPhotoNode(jobIndex, building, phase) : null);
    return jobNodes.get(k);
  };
  // the 7 no-JS photos double as the panel photos: copy them (the slideshow, else the single picture) before the tour rebuilds the root
  const inert = document.implementation.createHTMLDocument('');   // nodes imported from it load no images until adopted into the live document
  const pics = new Map([...root.querySelectorAll('[data-tour-fallback] figure[data-phase]')].map((f) => [Number(f.dataset.phase), (f.querySelector('[data-slides]') || f.querySelector('picture')) && inert.importNode(f.querySelector('[data-slides]') || f.querySelector('picture'), true)]));
  const els = { kicker: $('[data-tp-kicker]', panel), n: $('[data-tp-n]', panel), title: $('[data-tp-title]', panel), text: $('[data-tp-text]', panel), photo: $('[data-tp-photo]', panel), cover: $('[data-tp-cover]', panel), hot: $('[data-tp-hot]', panel), hotList: $('[data-tp-hotlist]', panel) };
  const index = $('[data-phase-index]');
  const piList = $('[data-pi-list]');
  let tour = null;
  // what the panel photo shows (job photos for a building + phase, or the nmboc.com photos for a phase): the same key keeps the slideshow
  // where it is. r7 K12: the default view's photo is in the page already ([[tourphoto]], data-key), so the script keeps that one too.
  let photoKey = els.photo.dataset.key || '';

  const covered = els.cover.closest('.covered');
  const hqBox = $('[data-tp-hq]', panel);   // HQ selected: "See a store built" + the three store types (review 1 #4)
  function render({ building, phase, asBuilt }) {
    const b = data.buildings.find((x) => x.id === building);
    const ph = data.phases[phase - 1];
    panel.toggleAttribute('data-as-built', !!asBuilt);
    els.photo.setAttribute('data-live', '');   // r7 K12: the panel shows this view now (a link to another view kept the page's default hidden)
    if (hqBox) hqBox.hidden = true;
    if (covered) covered.hidden = !!asBuilt;
    if (asBuilt) {   // Ivyland HQ (refine-2 8.1): as built only, no phase, no photo, no hotspots
      els.kicker.textContent = '';   // the title already names it
      els.n.textContent = '';
      els.title.textContent = b.name;
      els.text.textContent = b.note || '';
      els.hot.hidden = true;
      if (hqBox) hqBox.hidden = false;
      els.photo.textContent = '';
      photoKey = '';
      renderIndex(data.buildings.find((x) => !x.asBuilt), 0);
      return;
    }
    els.kicker.textContent = `${b.name} · ${data.ui.phaseOf.replace('{n}', phase).replace('{total}', data.phases.length)}`;
    els.n.textContent = String(phase).padStart(2, '0');
    els.title.textContent = ph.title;
    els.text.textContent = b.phases[String(phase)] || '';
    fillCover(els.cover, phase);
    fillCare(els.hot, els.hotList, b, phase, data.ui.requestService);
    renderIndex(b, phase);
    const pic = pics.get(phase);
    const jp = jobPhoto(building, phase);
    const key = keyOf(!!jp, building, phase);
    if (key !== photoKey || !els.photo.firstChild) {
      photoKey = key;
      els.photo.textContent = '';
      if (jp) {
        const frameEl = document.createElement('div');
        frameEl.className = 'frame';
        frameEl.style.setProperty('--ratio', '4/3');
        frameEl.append(jp.node);
        const cap = document.createElement('figcaption');
        cap.textContent = jp.caption;
        if (jp.count > 1) cap.setAttribute('data-slides-cap', '');
        els.photo.append(frameEl, cap, openHint());
        initSlides(els.photo);
      } else if (pic) {
        const frameEl = document.createElement('div');
        frameEl.className = 'frame';
        frameEl.style.setProperty('--ratio', '4/3');
        frameEl.append(document.importNode(pic, true));
        const cap = document.createElement('figcaption');
        cap.textContent = phaseCaption(phase, ph.short);   // a slideshow rewrites this per slide (data-slides-cap)
        if (pic.matches?.('[data-slides]')) cap.setAttribute('data-slides-cap', '');
        els.photo.append(frameEl, cap);
        initSlides(els.photo);
      }
    }
    els.photo.setAttribute('data-ready', '');   // first photo is in: the panel photo may paint (refine-2 4.6)
  }

  // r8 G13: Seven phases is a plain index, 7 ruled rows, one button each (number, name, the phase's first sentence for the building on
  // the stage). A row sets the phase and brings the stage into view; the current row has aria-current="step". Built once; a change only
  // moves aria-current and rewrites the sentences. The phase changes from three places only: stepper, Previous and Next, these rows.
  const goPhase = (n) => { if (n >= 1 && n <= data.phases.length) tour?.setPhase(n); };
  const rows = data.phases.map((ph) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pi-row';
    const num = document.createElement('span');
    num.className = 'pi-n';
    num.setAttribute('aria-hidden', 'true');
    num.textContent = String(ph.n).padStart(2, '0');
    const name = document.createElement('span');
    name.className = 'pi-t';
    name.id = `pi-t${ph.n}`;
    name.textContent = ph.short;
    const desc = document.createElement('span');
    desc.className = 'pi-d';
    desc.id = `pi-d${ph.n}`;
    btn.setAttribute('aria-labelledby', name.id);
    btn.setAttribute('aria-describedby', desc.id);
    btn.append(num, name, desc);
    btn.addEventListener('click', () => {
      goPhase(ph.n);
      frame.scrollIntoView({ block: 'start', behavior: motionOK() ? 'smooth' : 'auto' });
      els.title.focus({ preventScroll: true });
    });
    li.append(btn);
    piList.append(li);
    return { n: ph.n, btn, desc };
  });
  function renderIndex(b, current) {
    for (const r of rows) {
      r.desc.textContent = firstSentence(b.phases[String(r.n)] || '');
      if (r.n === current) r.btn.setAttribute('aria-current', 'step'); else r.btn.removeAttribute('aria-current');   // current 0 (HQ): none
    }
    index.hidden = false;
  }

  // r7 K1: the loading still (tour.css "Round 6 T3b") ends for good here, not only through its CSS fade, which the site's reduced-motion
  // rule removes (and which would come back if the viewer turned motion off later): at the viewer's first change, or once the fade is over.
  const firstDone = () => { frame.dataset.first = 'done'; };
  const slot = (n) => $(`[data-slot="${n}"]`);
  tour = await bootStage({
    frame, root, data, text: $('[data-load-text]'),
    opts: {
      phase: phaseFromQuery(location.search) ?? 6, playAll: true,
      autoRotate: true,   // offers the Rotate toggle; nothing turns on load (r8 G13: index.js mounts the stage paused)
      building: buildingFromQuery(location.search, data),   // ?building=D opens the Ivyland HQ model
      phaseBuilding: 'A',   // from HQ a phase press opens the Anchor store (call 4, both pages)
      slots: { picker: slot('picker'), card: slot('card') },
      onChange: (s) => { render(s); if (tour) firstDone(); },   // tour is set once the stage is up: the mount's own first render keeps the still
    },
  });
  setTimeout(firstDone, motionOK() ? 750 : 200);   // the fade runs .2s + .5s; reduced motion swaps at .2s (the canvas has drawn by then)

  els.photo.setAttribute('data-ready', '');   // also when the model never mounted (no render ran)
  els.photo.setAttribute('data-live', '');
  const openBuilding = (id) => {
    const api = tour || root.__tour;
    if (api) api.setBuilding(id);
    frame.scrollIntoView({ block: 'start', behavior: motionOK() ? 'smooth' : 'auto' });
    els.title.focus({ preventScroll: true });
  };
  for (const btn of panel.querySelectorAll('[data-open-b]')) btn.addEventListener('click', () => openBuilding(btn.dataset.openB));
  const models = $('[data-models]');
  if (models) {
    const get = (u) => getJson(u).catch(() => null);
    const [jobList, log] = await Promise.all([get('/NMBOC-Website/data/jobs.json'), get('/NMBOC-Website/data/joblog.json')]);
    renderModels(models, jobList, log?.rows, data, openBuilding);
  }
}
