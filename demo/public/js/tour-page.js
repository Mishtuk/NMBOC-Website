// Virtual tour page: stage + side panel. The side panel follows the model; the hotspot card lives in the panel.
import { bootStage } from './stage-boot.js';
import { phaseFromQuery, phaseCaption } from './home-core.js';

const $ = (s, r = document) => r.querySelector(s);
const frame = $('[data-stage]');
const root = $('[data-tour-root]');
const panel = $('[data-tour-panel]');
if (frame && root && panel) {
  const data = await (await fetch('/data/tour.json')).json();
  // the 7 no-JS photos double as the panel photos: copy them before the tour rebuilds the root
  const pics = new Map([...root.querySelectorAll('[data-tour-fallback] figure[data-phase]')].map((f) => [Number(f.dataset.phase), f.querySelector('picture')?.cloneNode(true)]));
  const els = { kicker: $('[data-tp-kicker]', panel), n: $('[data-tp-n]', panel), title: $('[data-tp-title]', panel), text: $('[data-tp-text]', panel), photo: $('[data-tp-photo]', panel) };

  function render({ building, phase }) {
    const b = data.buildings.find((x) => x.id === building);
    const ph = data.phases[phase - 1];
    els.kicker.textContent = `${b.name} · ${data.ui.phaseOf.replace('{n}', phase).replace('{total}', data.phases.length)}`;
    els.n.textContent = String(phase);
    els.title.textContent = ph.title;
    els.text.textContent = b.phases[String(phase)] || '';
    els.photo.textContent = '';
    const pic = pics.get(phase);
    if (pic) {
      const frameEl = document.createElement('div');
      frameEl.className = 'frame';
      frameEl.style.setProperty('--ratio', '4/3');
      frameEl.append(pic.cloneNode(true));
      const cap = document.createElement('figcaption');
      cap.textContent = phaseCaption(phase, ph.short);
      els.photo.append(frameEl, cap);
    }
  }

  const slot = (n) => $(`[data-slot="${n}"]`);
  await bootStage({
    frame, root, data, text: $('[data-load-text]'),
    opts: {
      phase: phaseFromQuery(location.search), playAll: true, autoRotate: true,
      slots: { picker: slot('picker'), card: slot('card') },
      onChange: render,
    },
  });
}
