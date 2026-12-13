// r7 item 1 (docs/review/r7/ruling.md): the tour page works for every visitor.
// K1 reduced motion cuts to the chosen building and phase; K11 phone caption, two control rows and the phase pill in view;
// K12 the panel photo is in the page, fits the stage at 1280 and fits the model's phase; K10 "MEP rough-in" never breaks.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { staticTourUI, bandHTML, stepsHTML, nobrHyphens, moreLabel, playHTML, pad2 } from '../public/js/tour/ui.js';
import { scopeIndex, panelPhotoHTML, photoKey, PHOTO_HINT } from '../public/js/tour/photos.js';
import { makeIndex, tourPhotos } from '../public/js/viewer-core.js';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const data = JSON.parse(read('public/data/tour.json'));
const css = read('public/css/tour.css');

// ---------- K1 ----------
test('K1: the loading still ends without its CSS fade (site.css turns every animation off under reduced motion)', () => {
  assert.match(read('public/css/site.css'), /prefers-reduced-motion: reduce\)[^{]*\{[^}]*animation: none !important/, 'the reason for this fix moved: recheck K1');
  assert.match(css, /\[data-stage\]\[data-first="done"\] \.tour-stage::before \{ content: none; \}/);
  const page = read('public/js/tour-page.js');
  assert.match(page, /frame\.dataset\.first = 'done'/);
  assert.match(page, /onChange: \(s\) => \{ render\(s\); if \(tour\) firstDone\(\); \}/, 'the first change by the viewer drops the still at once');
  assert.match(page, /setTimeout\(firstDone, motionOK\(\) \? 750 : 200\)/, 'after the fade (or at once under reduced motion) the still goes for good');
});

test('K1: under reduced motion a phase change is one cut, framing included; with motion the camera keeps its place', async () => {
  const { mountTour } = await import('../public/js/tour/index.js');
  assert.equal(typeof mountTour, 'function');
  const src = read('public/js/tour/index.js');
  const at = src.indexOf('stage.setPhase(n);');
  assert.ok(at > 0 && src.indexOf("if (stage.reduced && state.view === 'orbit') stage.resetView(true);", at) > at, 'api.setPhase re-frames under reduced motion');
  // stage.js: reduced motion makes building swaps and phase changes instant (no tween); the Home hero's model is not touched
  const stage = read('public/js/tour/stage.js');
  assert.match(stage, /instant = instant \|\| this\.reduced \|\| !this\.cur;/);
  assert.match(stage, /this\.updateTargets\(instant \|\| this\.reduced\);/);
});

test('K1: tools/shoot-models.mjs shoots the model stills with no Reset click', () => {
  const shoot = read('tools/shoot-models.mjs');
  assert.ok(!/data-act="reset"/.test(shoot), 'the Reset-click workaround is back');
});

// ---------- K10 ----------
test('K10: a hyphenated phase name never breaks at its hyphen, and no U+2011 (the font has no glyph)', () => {
  assert.equal(nobrHyphens('MEP rough-in'), 'MEP <span class="nobr">rough-in</span>');
  assert.equal(nobrHyphens('Close-in and finishes'), '<span class="nobr">Close-in</span> and finishes');
  assert.equal(nobrHyphens('Ongoing care 24/7'), 'Ongoing care 24/7');
  const steps = stepsHTML(data, 't', 6);
  assert.ok(steps.includes('<span class="tour-step-t">MEP <span class="nobr">rough-in</span></span>'));
  for (const [, label] of steps.matchAll(/<span class="tour-step-t">((?:[^<]|<span class="nobr">[^<]*<\/span>)*)<\/span>/g)) {   // every visible name
    assert.ok(!/[^\s>-]+-[^\s<-]+/.test(label.replace(/<span class="nobr">[^<]*<\/span>/g, '')), `unwrapped hyphen in "${label}"`);
  }
  assert.equal([...steps.matchAll(/<span class="tour-step-t">/g)].length, 7);
  assert.ok(!read('public/data/tour.json').includes('‑'));
  assert.match(read('public/css/site.css'), /\.nobr \{ white-space: nowrap; \}/);
});

test('K10/K25: the tour stepper names are 14px, in columns wide enough for two lines', () => {
  const block = /@container \(min-width: 44rem\) \{\s*\.tour-page \.tour-band \.tour-rule \{ grid-template-columns: repeat\(7, ([\d.]+)rem\); \}[\s\S]*?\.tour-page \.tour-band \.tour-step-t \{ font-size: ([\d.]+)rem;/.exec(css);
  assert.ok(block, 'tour stepper block not found');
  assert.equal(Number(block[2]) * 16, 14);
  assert.ok(Number(block[1]) * 16 * 7 + 24 <= 740 - 24, 'the stepper fits the 740px stage at 1100');
});

// ---------- K11 ----------
test('K11: the stepper carries a "06 Opening day" caption (server markup and live markup alike)', () => {
  assert.equal(pad2(6), '06');
  const live = bandHTML(data, 'x', 0);
  assert.match(live, /<p class="tour-band-cap" aria-hidden="true"><span class="tour-band-cap-n"><\/span><span class="tour-band-cap-t"><\/span><\/p>/);
  const band = staticTourUI(data, 'band');
  assert.match(band, /<span class="tour-band-cap-n">06<\/span><span class="tour-band-cap-t">Opening day<\/span>/);
  const idx = read('public/js/tour/index.js');
  assert.match(idx, /ui\.capN\.textContent = asBuilt \? '' : pad2\(state\.phase\); ui\.capT\.textContent = asBuilt \? b\.name : ph\.short;/);
  // shown where the stepper shows numbers only; the on-model label that says the same goes there
  assert.match(css, /@container \(min-width: 44rem\) \{ \.tour-page \.tour-band-cap \{ display: none; \} \}/);
  assert.match(css, /@container \(max-width: 43\.99rem\) \{ \.tour-page \.tour-phase-flag \{ display: none; \} \}/);
  // the phone still is offset by half the taller band (stage.js insets the frame by the band's height)
  assert.match(css, /@media \(max-width: 699px\) \{ \.tour-page \{[^}]*--tf-b: 52\.5px; --tf-k: 6\.0069cqh; \} \}/);
  assert.ok(Math.abs(52.5 / 874 * 100 - 6.0069) < 1e-4);
});

test('K11: phones get every control in two rows: icon-only Reset and Pause, "Play all" with its full name kept', () => {
  assert.equal(moreLabel('Play all phases'), 'Play all<span class="tour-more"> phases</span>');
  assert.equal(moreLabel('Stop'), 'Stop');
  assert.ok(playHTML(data.ui, false).includes('<span class="tour-more"> phases</span>'));
  const phone = /\/\* r7 K11, phones:[\s\S]*?@media \(max-width: 639px\) \{([\s\S]*?)\n\}/.exec(css)?.[1];
  assert.ok(phone, 'phone control block not found');
  assert.match(phone, /\.tour-page \.tour-tools > \.tour-btn > span, \.tour-page \.tour-more \{\s*position: absolute; width: 1px; height: 1px;/);
  assert.match(phone, /\.tour-page \.tour-tools > \.tour-btn \{ flex: none; position: relative; width: 48px;/);
  assert.match(phone, /\.tour-page \.tour-under \{ order: 1; \}/);
  // the static row matches the live one: Rotate is in it (and hidden where nothing rotates)
  const row = staticTourUI(data, 'row');
  assert.match(row, /class="tour-btn tour-pause"/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{ \.tour-pre \.tour-pause \{ display: none; \} \}/);
});

// K11's Seven phases pill row is gone: r8 G13 made it 7 ruled rows (tests/r9-c3.test.mjs)

// ---------- K12 ----------
const photos = JSON.parse(read('public/data/photos.json'));
const jobs = JSON.parse(read('public/data/jobs.json'));
const real = scopeIndex(makeIndex(photos, jobs), data.phases);

test('K12: site work and structure take construction photos only; with none the panel falls back to the phase photos', () => {
  const ps = [
    { slug: 'a1', phase: 1, cat: 'construction', job: 'j1', w: [480] },
    { slug: 'c1', phase: 1, cat: 'brand', job: 'j2', w: [480] },
    { slug: 'c4', phase: 4, cat: 'brand', job: 'j2', w: [480] },
  ];
  const js = [{ id: 'j1', building: 'A', photos: [{ slug: 'a1' }] }, { id: 'j2', building: 'C', photos: [{ slug: 'c1' }, { slug: 'c4' }] }];
  const ix = scopeIndex(makeIndex(ps, js), data.phases);
  assert.deepEqual(tourPhotos(ix, 'A', 1).map((p) => p.slug), ['a1']);
  assert.deepEqual(tourPhotos(ix, 'C', 1), []);
  assert.deepEqual(tourPhotos(ix, 'C', 4).map((p) => p.slug), ['c4']);
  assert.equal(panelPhotoHTML(ix, 'C', 1), null);
  assert.equal(photoKey(false, 'C', 1), 'phase-1');
  assert.deepEqual(data.phases.filter((p) => p.photoCats).map((p) => p.n), [1, 2]);
  // the real data: Pad phase 1 shows the phase photos (no gutted bank interior); the Anchor keeps its site photos
  assert.deepEqual(tourPhotos(real, 'C', 1), []);
  assert.ok(tourPhotos(real, 'A', 1).length >= 5);
});

test('K12: the server panel photo is the markup js/job-slides.js builds', () => {
  const r = panelPhotoHTML(real, 'A', 6);
  assert.equal(r.key, 'job-A6');
  assert.equal(r.count, tourPhotos(real, 'A', 6).length);
  for (const bit of ['class="slides slides--loop slides-bare" data-slides data-play="loop"', 'aria-label="Photos from jobs like this one"', 'aria-description="Press Enter to open the photo viewer."',
    'class="slide is-on"', 'aria-hidden="true" inert><template>', '<figcaption data-slides-cap>']) assert.ok(r.html.includes(bit), bit);
  const js = read('public/js/job-slides.js');
  assert.ok(js.includes(`'${PHOTO_HINT}'`), 'the hint text is the one job-slides.js writes');
  for (const bit of ["'Photos from jobs like this one'", "'slides slides--loop slides-bare'", "'Press Enter to open the photo viewer.'"]) assert.ok(js.includes(bit), `job-slides.js changed: ${bit}`);
  const one = panelPhotoHTML(scopeIndex(makeIndex([{ slug: 'x', phase: 6, cat: 'completed', job: 'j', alt: 'A "store"', w: [480, 960] }], [{ id: 'j', building: 'B', town: 'Town, NJ', client: 'Brand', photos: [{ slug: 'x' }] }]), []), 'B', 6);
  assert.match(one.html, /^<div class="frame" style="--ratio:4\/3"><button class="photo-open" type="button" data-slug="x" aria-label="Open the photo viewer: Brand, Town NJ"/);
  assert.ok(one.html.includes('alt="A &quot;store&quot;"') && one.html.includes('<figcaption>Brand, Town NJ</figcaption>'));
});

test('K12: built tour.html has the default photo under the phase title, and the script keeps it', () => {
  const html = read('public/tour.html');
  const fig = /<figure class="fig" data-tp-photo data-ready data-key="job-A6">([\s\S]*?)<\/figure>/.exec(html);
  assert.ok(fig, 'no server panel photo: node tools/build.mjs');
  const slugs = [...fig[1].matchAll(/<li class="slide[^"]*"[^>]*data-slug="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(slugs, tourPhotos(real, 'A', 6).map((p) => p.slug));
  const panel = html.slice(html.indexOf('<aside class="tour-panel"'), html.indexOf('</aside>'));
  assert.ok(panel.indexOf('data-tp-title') < panel.indexOf('data-tp-photo') && panel.indexOf('data-tp-photo') < panel.indexOf('data-tp-text'), 'photo right under the title');
  assert.ok(html.indexOf('class="tour tour-pre"') < html.lastIndexOf('/js/tour/first.js'), 'first.js runs again after the static control row');
  const page = read('public/js/tour-page.js');
  assert.match(page, /let photoKey = els\.photo\.dataset\.key \|\| '';/);
  assert.match(page, /const key = keyOf\(!!jp, building, phase\);/);
  assert.match(css, /:root\[data-tour-panel="off"\] \.tour-panel:has\(\[data-tp-photo\]:not\(\[data-live\]\)\) > :is\(p, h2, figure\) \{ visibility: hidden; \}/);
});

// first.js in a small fake page: what a link sets before the module loads
function runFirst(url) {
  const [path, hash = ''] = url.split('#');
  const search = path.includes('?') ? path.slice(path.indexOf('?')) : '';
  const meta = JSON.parse(staticTourUI(data, 'meta').match(/content="([^"]*)"/)[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
  const node = (o = {}) => ({ textContent: '', hidden: false, attrs: {}, setAttribute(k, v) { this.attrs[k] = v; }, toggleAttribute(k, on) { this.attrs[k] = on; }, ...o });
  const radio = (value, checked = false) => ({ value, checked });
  const views = [radio('orbit', true), radio('walk')];
  const hint = node({ textContent: data.ui.hintOrbit });
  const prev = node(), next = node();
  const pre = { querySelectorAll: (s) => (s === '.tour-views input' ? views : []), querySelector: (s) => ({ '.tour-hint': hint, '[data-act="prev"]': prev, '[data-act="next"]': next }[s]) };
  const picker = { querySelectorAll: () => ['D', 'A', 'B', 'C'].map((v) => radio(v, v === 'A')), querySelector: () => node({ hidden: true }) };
  const steps = [1, 2, 3, 4, 5, 6, 7].map((n) => { const input = radio(String(n), n === 6); return node({ querySelector: () => input, input }); });
  const capN = node({ textContent: '06' }), capT = node({ textContent: 'Opening day' });
  const dataset = {};
  const document = {
    documentElement: { dataset },
    querySelector: (s) => ({ 'meta[name="tour-buildings"]': { content: JSON.stringify(meta) }, '.tour-buildings[inert]': picker, '.tour-pre': pre, '.tour-loading .tour-band-cap-n': capN, '.tour-loading .tour-band-cap-t': capT }[s] ?? null),
    querySelectorAll: (s) => (s === '.tour-loading .tour-step' ? steps : []),
  };
  vm.runInNewContext(read('public/js/tour/first.js'), { document, location: { search, hash: hash ? `#${hash}` : '' }, URLSearchParams });
  return { dataset, cap: `${capN.textContent} ${capT.textContent}`.trim(), hint: hint.textContent, view: views.find((r) => r.checked).value, prev: prev.attrs['aria-disabled'], next: next.attrs['aria-disabled'], step: steps.find((s) => s.input.checked)?.input.value };
}

test('K11/K12: first.js sets the static caption, view, hint and Previous/Next from the link', () => {
  const def = runFirst('/tour.html');
  assert.deepEqual([def.dataset.tourStill, def.dataset.tourPanel, def.cap, def.view], [undefined, undefined, '06 Opening day', 'orbit']);
  const walk = runFirst('/tour.html?phase=3#v=walk');
  assert.equal(walk.cap, '03 MEP rough-in');
  assert.equal(walk.step, '3');
  assert.equal(walk.view, 'walk');
  assert.equal(walk.hint, data.ui.hintWalk);
  assert.deepEqual([walk.dataset.tourStill, walk.dataset.tourPanel], ['off', 'off']);
  const walk6 = runFirst('/tour.html#v=walk');
  assert.deepEqual([walk6.dataset.tourStill, walk6.dataset.tourPanel, walk6.hint], ['off', undefined, data.ui.hintWalk], 'the default store and phase keep their panel');
  const first = runFirst('/tour.html?phase=1');
  assert.deepEqual([first.prev, first.next, first.hint], ['true', 'false', data.ui.hintOrbit]);
  const hq = runFirst('/tour.html?building=D');
  assert.equal(hq.cap, 'Ivyland HQ');
  assert.equal(hq.step, undefined);
});

// ---------- r9 M3 (r7 item 3, r8 G2): each phased building frames every phase itself ----------
test('M3: tour.json carries a camera for phases 1 to 7 of A, B and C, with a phone framing, inside the orbit limits', async () => {
  const stage = read('public/js/tour/stage.js');
  assert.match(stage, /glideToPose\(instant\) \{\s*if \(instant \|\| this\.reduced\) \{ this\.resetView\(true\); return; \}/, 'reduced motion: the framing changes in one cut');
  for (const [id, file] of [['A', 'anchor'], ['B', 'inline'], ['C', 'pad']]) {
    const { config } = await import(`../public/js/tour/buildings/${file}.js`);
    const cams = data.buildings.find((b) => b.id === id).cams;
    assert.deepEqual(Object.keys(cams), ['1', '2', '3', '4', '5', '6', '7'], `${id}: one camera per phase`);
    const seen = new Set();
    for (const [n, c] of Object.entries(cams)) {
      const at = `${id}${n}`, num = (v) => typeof v === 'number' && Number.isFinite(v);
      for (const v of [c, c.phone]) {
        assert.ok(Array.isArray(v.tgt) && v.tgt.length === 3 && v.tgt.every(num), `${at}: target`);
        assert.ok(num(v.az) && Math.abs(v.az) <= 60, `${at}: seen from the storefront side`);
        assert.ok(num(v.el) && v.el >= 8 && v.el <= 62, `${at}: above the ground, below the pole`);
        const [x0, x1, z0, z1] = config.bounds;
        assert.ok(v.tgt[0] >= x0 && v.tgt[0] <= x1 && v.tgt[2] >= z0 && v.tgt[2] <= z1, `${at}: aimed inside the site`);
      }
      assert.ok(num(c.dist) && c.dist >= config.minD && c.dist * 1.4 <= config.maxD, `${at}: distance inside the orbit limits, backed off for a squarer stage too`);
      assert.ok(num(c.phone.fitW) && c.phone.fitW > 5, `${at}: the phone fits by width`);
      seen.add([c.tgt, c.dist, c.az, c.el].join());
    }
    assert.equal(seen.size, 7, `${id}: no two phases share a framing`);
    assert.ok(cams['6'].el <= 14 && cams['6'].tgt[2] >= -2, `${id}: opening day lands on the storefront`);
    assert.ok(cams['4'].el >= 38, `${id}: close-in looks down through the ghosted deck`);
  }
});

// ---------- O19 ----------
test('O19: the wide loading still waits for its preload only while first.js flags it (opt-out: no JS paints it)', () => {
  assert.match(css, /:root\[data-tour-still-wait\] \.tour-page \.tour-loading::before \{ background: none; \}/);
  const first = read('public/js/tour/first.js');
  assert.match(first, /root\.tourStillWait = ''/);
  assert.match(first, /delete root\.tourStillWait/);
  const page = read('src/pages/tour.html');
  for (const t of ['light', 'dark']) assert.match(page, new RegExp(`<link rel="preload" as="image" href="/media/tour-first-${t}-wide\\.webp" media="\\(min-width: 700px\\) and \\(prefers-color-scheme: ${t}\\)" fetchpriority="high">`));
});
