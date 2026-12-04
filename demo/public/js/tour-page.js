// Virtual tour page: stage + side panel. The side panel follows the model; the hotspot card lives in the panel.
import { bootStage } from './stage-boot.js';
import { phaseFromQuery, phaseCaption, firstSentence, asBuilt, phasedBuilding, buildingFromQuery, modelCardText } from './home-core.js';
import { fillCover, fillCare } from './panel.js';
import { initSlides } from './slides.js';
import { loadJobData } from './job-data.js';
import { jobPhotoNode, openHint } from './job-slides.js';

const $ = (s, r = document) => r.querySelector(s);
const frame = $('[data-stage]');
const root = $('[data-tour-root]');
const panel = $('[data-tour-panel]');
if (frame && root && panel) {
  const data = await (await fetch('/data/tour.json')).json();
  const jobs = await loadJobData().catch(() => null);   // job photos for the panel; without them the nmboc.com photos stay
  const jobNodes = new Map();   // "A4" -> the panel photo for that building + phase (null when no job has one)
  const jobPhoto = (building, phase) => {
    const k = `${building}${phase}`;
    if (!jobNodes.has(k)) jobNodes.set(k, jobs ? jobPhotoNode(jobs.index, building, phase) : null);
    return jobNodes.get(k);
  };
  // the 7 no-JS photos double as the panel photos: copy them (the slideshow, else the single picture) before the tour rebuilds the root
  const pics = new Map([...root.querySelectorAll('[data-tour-fallback] figure[data-phase]')].map((f) => [Number(f.dataset.phase), (f.querySelector('[data-slides]') || f.querySelector('picture'))?.cloneNode(true)]));
  const hqFig = $('[data-tp-hq]', panel);   // the public HQ photo (as on About), shown while the HQ model is up
  const coverRow = $('.covered', panel);
  const els = { kicker: $('[data-tp-kicker]', panel), n: $('[data-tp-n]', panel), title: $('[data-tp-title]', panel), text: $('[data-tp-text]', panel), photo: $('[data-tp-photo]', panel), cover: $('[data-tp-cover]', panel), hot: $('[data-tp-hot]', panel), hotList: $('[data-tp-hotlist]', panel) };
  const index = $('[data-phase-index]');
  const piList = $('[data-pi-list]');
  let tour = null;
  let photoKey = '';   // what the panel photo shows (job photos for a building + phase, or the nmboc.com photos for a phase): the same key keeps the slideshow where it is

  function render({ building, phase }) {
    const b = data.buildings.find((x) => x.id === building);
    const built = asBuilt(b);
    els.n.hidden = coverRow.hidden = els.photo.hidden = built;
    if (hqFig) hqFig.hidden = !built;
    if (built) {   // Ivyland HQ: as built only (call 12); the phase index keeps the phased store's lines and any press loads it
      els.kicker.textContent = data.ui.hqKicker;
      els.title.textContent = b.name;
      els.text.textContent = data.ui.hqNote;
      fillCare(els.hot, els.hotList, b, 0, '');
      renderIndex(phasedBuilding(data.buildings), 0);
      return;
    }
    const ph = data.phases[phase - 1];
    els.kicker.textContent = `${b.name} · ${data.ui.phaseOf.replace('{n}', phase).replace('{total}', data.phases.length)}`;
    els.n.textContent = String(phase);
    els.title.textContent = ph.title;
    els.text.textContent = b.phases[String(phase)] || '';
    fillCover(els.cover, phase);
    fillCare(els.hot, els.hotList, b, phase, data.ui.requestService);
    renderIndex(b, phase);
    const pic = pics.get(phase);
    const jp = jobPhoto(building, phase);
    const key = jp ? `job-${building}${phase}` : `phase-${phase}`;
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
        frameEl.append(pic.cloneNode(true));
        const cap = document.createElement('figcaption');
        cap.textContent = phaseCaption(phase, ph.short);   // a slideshow rewrites this per slide (data-slides-cap)
        if (pic.matches?.('[data-slides]')) cap.setAttribute('data-slides-cap', '');
        els.photo.append(frameEl, cap);
        initSlides(els.photo);
      }
    }
  }

  // 7-column phase index under the stepper: numeral, name, first sentence of the phase text; a click jumps the stage to that phase
  function renderIndex(b, current) {
    piList.textContent = '';
    for (const ph of data.phases) {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      if (ph.n === current) btn.setAttribute('aria-current', 'true');
      const n = document.createElement('span');
      n.className = 'numeral';
      n.setAttribute('aria-hidden', 'true');
      n.textContent = String(ph.n);
      const name = document.createElement('strong');
      name.textContent = ph.short;
      const line = document.createElement('span');
      line.className = 'pi-line';
      line.textContent = firstSentence(b.phases[String(ph.n)] || '');
      const vh = document.createElement('span');
      vh.className = 'vh';
      vh.textContent = `Phase ${ph.n}: `;
      btn.append(n, vh, name, line);
      btn.addEventListener('click', () => {
        tour?.setPhase(ph.n);
        frame.scrollIntoView({ block: 'start' });   // instant: nothing scrolls on its own
        els.title.focus({ preventScroll: true });
      });
      li.append(btn);
      piList.append(li);
    }
    index.hidden = false;
  }

  const slot = (n) => $(`[data-slot="${n}"]`);
  tour = await bootStage({
    frame, root, data, text: $('[data-load-text]'),
    opts: {
      phase: phaseFromQuery(location.search) ?? 6, playAll: true, autoRotate: true,
      building: buildingFromQuery(location.search, data.buildings.map((x) => x.id)) ?? 'A',   // ?building=D opens the HQ
      slots: { picker: slot('picker'), card: slot('card') },
      onChange: render,
    },
  });

  // Project models (refine-2 8.6): one card per job, a line still of its store type until the job's own model exists
  const pm = $('[data-pm]');
  const pmList = $('[data-pm-list]');
  const jobList = await fetch('/data/jobs.json').then((r) => (r.ok ? r.json() : [])).catch(() => []);
  const byId = new Map(data.buildings.map((x) => [x.id, x]));
  if (tour && pm && pmList && Array.isArray(jobList)) {
    const motionOK = () => !matchMedia('(prefers-reduced-motion: reduce)').matches && document.documentElement.dataset.motion !== 'off';
    jobList.forEach((job, i) => {
      const b = byId.get(job.building);
      if (!b || asBuilt(b) || !/^[A-C]$/.test(job.building)) return;
      const { title, meta } = modelCardText(job);
      const li = document.createElement('li');
      li.className = 'pm-card';
      const fr = document.createElement('div');
      fr.className = 'pm-frame';
      const img = document.createElement('img');
      const base = `/media/model-line-${job.building.toLowerCase()}`;
      img.src = `${base}-480.webp`;
      img.srcset = `${base}-480.webp 480w, ${base}-960.webp 960w`;
      img.sizes = '(min-width: 1100px) 22vw, (min-width: 640px) 33vw, 50vw';
      img.width = 480; img.height = 360;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      const chip = document.createElement('span');
      chip.className = 'pm-chip';
      chip.textContent = data.ui.modelToCome;
      fr.append(img, chip);
      const h = document.createElement('h3');
      h.id = `pm-${i}`;
      h.textContent = title;
      const m = document.createElement('p');
      m.className = 'pm-meta';
      m.textContent = meta;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-2';
      btn.textContent = data.ui.openModel.replace('{type}', b.name);
      btn.setAttribute('aria-describedby', h.id);
      btn.addEventListener('click', () => {
        tour.setBuilding(b.id);
        frame.scrollIntoView({ block: 'start', behavior: motionOK() ? 'smooth' : 'auto' });
        root.querySelector('canvas')?.focus({ preventScroll: true });
      });
      li.append(fr, h, m, btn);
      pmList.append(li);
    });
    pm.hidden = !pmList.children.length;
  }
}
