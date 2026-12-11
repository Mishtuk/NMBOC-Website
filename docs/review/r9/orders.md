# R9 orders (boss, 2026-12-11 ~07:00)

Task for the rest of the night: build every unbuilt r8 order and every r9 P1 item (plus the P2 items that live in the same
files), then the Final order, a designer review and one fix pass. Done when: every order below is ticked in `r9/log.md` with
evidence, the Final order is green (both staleness tests included), and the fix pass is in.

Sources: `docs/review/r8/ruling.md` (G items, sections 3, 5, 7, 8), `docs/review/r9/ruling.md` (H items, section 4 changes),
`r9/scan.md`, `r9/log.md`. Where this file and a ruling differ on *what* to build, the ruling wins; tell the lead.

## Rules for every order (part of every brief below)
- **One coder per track at a time. Tracks never share files.** Touch only the files your order lists. Need another file? Stop
  and tell the lead; do not edit it. Never run git (the lead commits per order). Never update a staleness hash by hand.
- **Partner:** every coder works with an advisor (Sonnet high). If a coder and the designer disagree, the mediator (Sonnet medium).
- **Shared checks (r8 section 2 + r9 section 3):** `node --test` from `demo/` passes (only `hero-model` and `tour-still` may be
  red until Final); kit `check-site.mjs` passes on every page you touched; CLS about 0; no sideways scroll from 320 to 1600;
  48 px targets; `node tools/contrast.mjs` prints no FAIL in light and dark; 14 px floor; nothing new moves under reduced
  motion; shots at 1280 and true 390 in light and dark (`.work/shots/r9-<order>/`).
- **Sourced words.** Every kept or new sentence comes from nmboc.com copy or `docs/research/`; note its source in `r9/log.md`.
  A line with no source is cut, not rewritten. No new claim, count, duration or percentage.
- **Real photos only.** Re-picks come from the existing NMBOC set, keep a caption true to the photo's own job, use existing
  size variants (no heavier). Photo budget (H9): a photo slug leads at most one page head and appears on at most 3 of the 15
  top-level pages (slideshows, the Projects grid and the Services menu not counted). Follow it whenever you pick a photo.
- **Never do (r8 section 3, as amended by r9 section 4):** no new font, mono or uppercase labels, gradient, glow, glass blur,
  second accent; no photo zoom, card lift, tilt, parallax, count-up, hover shadow; no auto-advancing slides without a visible
  Pause control, and none on Request service; no scroll hijack; no `backdrop-filter`; no dots that fill on their own; no labels
  on the 3D canvas; no client names or logos on 3D buildings; no unsourced numbers; no pop-ups. B, D and E never add to `site.css`.
- **Do not touch (r8 section 8):** hero concept, headline "We build your stores. Then we keep them open." and eyebrow; dark
  hero; Request service page (only r8 G1, r9 H22 still and H17 FAQ width); light/dark switch; header phone, "Request a bid",
  "Request service", phone bottom bar; 911-first line word for word; real-photo captions "Real NMBOC job · brand, town" and
  "Dated from our own project posts, newest first."; reduced-motion system; paint order (headline and SVG first, three.js
  after first paint); 48 px and `:focus-visible` rules, `font-display: swap`; D17 concept sentence; 390 Home first screen;
  tour two-row stepper and caption at 390, 2-column job photo grid at 390; the seven phase names.
- **Log:** append a section `## <order>` to `docs/review/r9/log.md`: each done-when ticked with its evidence (numbers, test
  names, shot paths), files touched, sources of words, anything "for track X".

## File ownership (r8 section 7 + r9 section 4; new files placed here)
| Track | Owns |
|---|---|
| A, shared chrome | `src/partials/{head,header,footer,theme-fab,colors*}.html`, `css/{site,layout,palettes}.css`, `js/{site,prefs,theme-init,reveal,ba,viewer*,forms}.js`, `src/pages/request-service.html`, `.gitattributes`, `DESIGN.md` (H1 card line only) |
| B, Home | `src/pages/index.html`, `css/hero.css`, `js/{hero,hero-core,hero-mode,hero-care,reels,home,home-core,news-core}.js`, `public/data/brands.json` |
| C, tour and 3D | `src/pages/tour.html`, `css/tour.css`, new `css/still.css`, `js/tour-page.js`, `js/tour/*`, `buildings/*`, `real.js`, `public/data/tour.json`, `tools/blueprint.mjs`, new `tools/elevation.mjs`, `src/partials/{blueprint-a,elev-a}.html` |
| D, other pages | `src/pages/{retail-build-outs,commercial-construction,facility-maintenance,national-accounts,about,careers,features,privacy,404,request-a-bid}.html`, `js/{service,about,careers*}.js`, `css/pages.css`, `public/_headers` (H10 line only) |
| E, generated pages, build tools | `tools/{seo-pages,seo-lib,fill-photos,jobs-build,nobr,placeholders,news-images,news-fetch}.mjs`, `css/seo-pages.css`, `src/pages/projects.html`, `js/{projects*,brand-viewer*,slides*,job-*,news}.js`, `public/data/{jobs,joblog}.json`, `data/news.json`, `tools/qa/*` |
| Lead / Final only | `tools/{build,build-pages,shoot-*}.mjs`, stills, hashes, `HANDOFF.md`, git |

Tests: each order adds new tests in `tests/r9-<order>.test.mjs` and edits an existing test file only when it tests that
track's own files (e.g. `headers.test.mjs` for D3's `_headers` line).

## Already done or running (not re-briefed)
- Done: Q1 (S8, S9), A1 (r8 G1, S1, S17, S19 form part), A2 (G3, G4, G18, G19, G20 part, S5, S6, S11, S14, phase dot CSS),
  M-A and M-B (models). **r8 C1 is closed** by M-A (M3 cameras, M4 ghost deck) and A1. `home.js` auto-rotation is already off.
- **Running on r8 briefs (since about 06:50):** B1 (G7 hero panel), C2 (G7 stage, G10 ghost, G14, `elevation.mjs` and
  `elev-a.html`; soft trees and the ground token are already done by M-A, skip them), D1 (G17 About, Careers, features
  sentence), E2 (G5 job cards, G12 job page, G15 Projects).
- **Lead, send E2 now:** "Stop after G12. Do not build the G15 job log table: r9 replaces it with the job wall (H12), which
  is order E4. If Projects is already half done, leave it and say what is in place."

## Wave table
| Wave | Starts when | Orders (one per track) |
|---|---|---|
| 0 | running | B1, C2, D1, E2 (r8 briefs) |
| 1 | now | A3 |
| 2 | each as its track frees | B2 (after B1) · C4 (after C2) · D3 (after D1, A3) · E3 (after E2, A3) · A4 (after A3, C2) |
| 3 | | B3 (after B2, A3) · C5 (after C4) · D2 (after D3, C4) · E4 (after E3) |
| 4 | | B4 (after B3, E3) · C3 (after C5) · D4 (after D2) · E5 (after E4) · G10 kill test, designer (after B1, C2, C5) |
| 5 | | K (only if the kill test fails; track C) · D5 (after D4) · OPT sheet (no track; after B2, C5) |
| 6 | | E6 cross-page tests (after B3, C3, D2 to D5, E5) |
| 7 | all above | Final |
| 8 | after Final | Designer review (Fable high) on fresh shots, then one fix pass (one order per track with findings), then Final checks again |

---

## A3 · Track A · Opus high (shared chrome) · partner: advisor
Files: `css/site.css`, `css/palettes.css`, `src/pages/request-service.html`, `DESIGN.md` (one line), `tests/r9-a3.test.mjs`.
Builds the shared parts other tracks wait for. Markup contracts are fixed here; write them into `r9/log.md` "A3" exactly.
1. **H6 closers.** Two closers only. (A) Action band on `.sec.dark`: an h2 (plain statement or question, one line at 1280),
   one `.btn`, one text link. Markup: `<section class="sec dark closer" aria-labelledby="X"><div class="wrap closer-in"><h2 id="X">…</h2><p class="closer-act"><a class="btn" href="…">…</a> <a class="arrow-link" href="…">…</a></p></div></section>`.
   (B) "Where to next?" pair: `<nav class="next2" aria-labelledby="Y"><div class="wrap"><h2 id="Y">Where to next?</h2><ul class="link-row"><li><a class="arrow-link" href="…">…</a></li><li>…</li></ul></div></nav>`.
   No closer without a heading; no self-quote or "NMBOC" cite (`<cite>` and `blockquote` in closers: 0). Keep Home's existing
   `.need-cards` closer rules working (Home keeps r8 G8's three-card closer; see B3).
2. **H6 X3 h2 rule.** One `site.css` rule puts the dimension rule on every section-level h2 in `main` as a pseudo-element (never
   in the accessibility tree), never on an h2 inside a card, panel, form, closer or month label; test on the 15 top-level pages.
3. **H6 X4 `.link-row`:** `display: flex; flex-wrap: wrap; gap: var(--s-2) var(--s-4)`, each link a 48 px target with its own
   arrow; inside an `.rs` row it sits in the right column; at least `var(--section)` space before the next band (no touching).
4. **H8 dark glare.** Token `--logo-tile` in every palette block: light = today's white; dark = `color-mix(in srgb, #fff 88%,
   var(--bg))`, no tile border in dark. Logos unaltered (no `filter`, no invert; grep). Apply it to every logo-tile rule in
   `site.css` (`.logos`, `.bv-logo`, brand-page logo). A component tone from existing colours, not a palette or paper change.
5. **H1 news card CSS** (one component, used by the News page and the Home news row). Markup: `<ul class="ncards"><li class="ncard"><div class="ncard-img"><img … width height loading="lazy"></div><p class="ncard-meta"><time datetime="…">…</time> · Project update</p><h3 class="ncard-t"><a href="…">Title</a></h3></li></ul>`; square graphic: `li.ncard.ncard--sq`.
   Picture 4:3, caption under it: date and type 14 px `--muted`, title 17 px weight 600; title link covers the card; no text on
   a photo, no gradient (grep 0 in the card rules); no description line; `.ncard--sq` shows the graphic whole in a 1:1 frame,
   `object-fit: contain` on `--bg2`. `.ncards`: 3 across at 1100 and up, 2 from 640, 1 below. Type chips (`.chips`) wrap at
   390, none cut. `DESIGN.md` names the card once (one line).
6. **H22 Request service still + Pause visible.** Every loop with `data-play="loop"` shows its Pause/Play button (48 px, name
   "Pause slideshow"/"Play slideshow", `slides.js` already switches it) from its first frame: `.slides-ctl` visible at rest for
   loops, not only on hover or focus. Request service has no loop: its slot shows the first photo, still, with no controls.
7. **H17 FAQ width** (P2, same file): shared FAQ label column 16rem at 1100 and up, on every page including Request service.
Out: any page markup outside `request-service.html`; Home, tour, page-local CSS; footer (A4); new motion.
Waits: nothing. Lead verifies: tests; grep `filter|invert` near logo rules = 0, `<cite>|blockquote` in `.closer` = 0;
dark shots of Home wall, National accounts, one brand page; 390 shot of a loop showing Pause at rest; Request service has no
`data-play="loop"`; contracts present in `r9/log.md`.

## A4 · Track A · Opus medium · partner: advisor
Files: `src/partials/footer.html`, `css/site.css`, `tests/r9-a4.test.mjs`.
1. **r8 G11 footer drawing (wiring).** `{{> elev-a}}` (made by C2's `elevation.mjs` from the live model) at the top of the
   footer on every page, never behind text, `aria-hidden`. **Static: no wipe, no animation.** No sign lettering or brand marks.
   Fixed-height box (CLS 0), at most 136 px tall at 1280 and 80 px at 390. HTML grows 5 KB or less per page, no new request.
   (Its `data-model` staleness test is track C's; if C2 did not ship it, tell the lead: it goes to C4.)
2. **H7 phone footer.** Below 640: logo max-width 9rem, "Pages" in two columns, "More" and "Follow us" side by side. Footer
   at 390 is 1,100 px or less including the drawing (80 px), measured on Home and one service page (today 1,794). The footer
   carries `padding-bottom: calc(var(--bar) + env(safe-area-inset-bottom))` and the body does not: no light strip under the
   footer at 390, and the bar covers no footer text.
Out: footer link list contents (no trim of pages beyond the layout), the drawing itself, any page.
Waits: A3, C2 (`elev-a.html` exists). Lead verifies: footer height at 390 on Home and Retail build-outs (number in log);
built page size delta per page <= 5 KB; CLS 0 at 1280 and 390; 390 dark shot of the footer bottom (no strip); grep: no
`animation`/`transition` on the drawing.

## B2 · Track B · Opus high (hero) · partner: advisor
Files: `css/hero.css`, `src/pages/index.html` (hero block only), `js/{hero,hero-core,hero-mode}.js`, `tests/r9-b2.test.mjs`.
**H15 hero part** (with r8 B1, which must be landed):
- At 1100 and up the Home h1 is `clamp(3.25rem, 2.2rem + 1.9vw, 4rem)`, line-height 1.0, exactly 3 lines at 1100, 1280, 1440
  and 1600 (test); panel text column up to 30rem; words unchanged; the r8 G7 check (panel ends at least 60 px higher at 1280
  by 800 than before B1) still passes; CLS 0 at 1280; below 1100 computed size unchanged.
- "Scroll to watch it go up" shows only while progress is 0, then `hidden`; the stepper dots do not move on screen (y equal
  within 1 px before and after).
- `.build__tail` 14svh at 1100 and up; the first section after the hero `padding-top: var(--s-5)`.
- `hero.css:88` hotspot hover ring uses outline or border, not `box-shadow` (r8 G4 grep: no hover `box-shadow`).
Out: lede and headline words, the SVG drawing and `.bp-*` weights (B1/C2), sections below the hero (B3), three.js loading
order, `flicker.mjs` regressions. Waits: B1.
Lead verifies: test for 3 lines at the four widths; computed h1 size at 1000 equals before; y of the dots before/after the
hint hides (log); `grep box-shadow hero.css` shows no hover rule; `node tools/qa/flicker.mjs` no worse than M-A's numbers
(1440 light 2004.5, 1440 dark 1603.7, 390 light 2833.6 mean); shots 1280/390 light/dark, reduced motion on and off.

## B3 · Track B · Opus high (Home) · partner: advisor
Files: `src/pages/index.html` (below the hero), `css/hero.css`, `js/home-core.js`, `tests/home-core.test.mjs`, `tests/r9-b3.test.mjs`.
1. **Fact (r8 section 5).** `coveredBy()` in `home-core.js`: phase 1 returns Retail build-outs and Ground-up retail, phase 2
   Ground-up only, 3 to 6 both, 7 Facility maintenance. Test: the chart's labels, `coveredBy()` and the build-outs page's
   `.phase-links` all say 1, 3, 4, 5, 6.
2. **r8 G6 services chart** (replaces "Three ways"). Rows: Retail build-outs 1 and 3 to 6 (phase 2 hollow), Ground-up retail 1
   to 6, Facility maintenance 7. No full-height column guides; the numbered header row (`aria-hidden`) stays at 1100 and up.
   Each track `role="img"`, label such as "Retail build-outs: phases 1 and 3 to 6 of 7", and the same words visible beside or
   under the dots, muted text at 4.5:1. At 390 rows stay stacked with dots of 10 px or more. Lede: "A store's life in seven
   phases, and which of our services takes each one." Rewrite the ground-up line "schedule accountability, quality execution
   and operational readiness" into plain words. No motion, no hover. Use the A2 dot markup (`.pl-row`/`.pl`, size via `--d`/`--gap` in hero.css).
3. **r8 G8.** After the hero, five sections in this order: services chart, Latest jobs, brand wall with one facts line under
   it, news row, closer. The career row folds into the closer's Apply card. Facts line: 13-month warranty, 24/7 response,
   "Nationwide" (plain, linked to the existing `where-we-build` pages) and the years since 2001 via `[[years]]`, with `[[asof]]`
   (`<time datetime>`, no badge, never typed by hand). No photo twice on Home (test: unique photo slugs in built `index.html`).
   Phase cards: numeral, title, one sentence, job caption; "Phase N of 7" and "Covered by" removed; the h2's accessible name
   still says the phase number. Phase 1 sentence covers remodel and new pad (e.g. "On a remodel we strip out the old interior;
   on a new pad we clear the site and set footings."). Captions add brand and town only where NMBOC's own post names them.
   At 1280: phone at most 3 times (header, hero emergency line, footer); "Request service" exactly those words, at most 4 times
   (header, hero, closer, footer page list); the two links under the closer go. Header and phone bar untouched. Page shorter
   than today at 1280 and 390.
4. **H15 Latest jobs:** `[[jobcards n=5 desc]]`; the newest spans two columns (16:9 cover, title `--step-1`), four normal
   cards; one column at 390 with the first card 16:10; same card, no extra mark; inside G8's "Home shorter" check.
5. **Closer (boss call, logged):** Home keeps G8's three-card closer ("What do you need today?") as its action band, since
   r9 section 4 does not amend G8; from H6 it takes: heading kept, no cite, links under it gone.
Out: hero (B2), brand wall and news row (B4), `fill-photos.mjs` (E), `site.css`. Waits: B2, A3.
Lead verifies: tests; built-HTML counts (phone, "Request service", photo slugs) in log; page height before/after at 1280
and 390; shots of chart at 1280 and 390 light/dark; tour panel "Covered by" for phase 1 shows both services.

## B4 · Track B · Opus high (Home, logo balance by eye) · partner: advisor
Files: `src/pages/index.html` (brand wall, news row, LCP hint), `css/hero.css`, `js/news-core.js`, `public/data/brands.json`, `tests/r9-b4.test.mjs`.
1. **r8 G9 brand wall.** Row one: the national retail chains from the CONTEXT client list that have logos in `brands.json`,
   alphabetical (no ranking claim); landlords and others on a quieter second line (smaller scale, logos unaltered); use
   `[[brands slugs="…"]]` twice. Heading with no unsourced claim, no "leading" or "trusted" (e.g. "Some of the brands we work
   for"). Every logo keeps its alt text. Logos balanced by eye, 4 columns at 390. Tile colour comes from A3's `--logo-tile`.
2. **r8 G9 news row.** Uses E3's `.ncard` markup; shows whole cards with arrow buttons and traps no focus. Ross cover is
   `job-anchor-sunnyside-ny-p5-3`, no Guitar Center sign on a Ross card. Local preview only (D27).
3. **r8 G20 LCP.** Measure the Home LCP element at 1280 and 390 first (`perf.mjs`, 3 runs); only if it is an image, mark that
   one image `fetchpriority="high"` and eager. If the h1 is the LCP (A2 found it at 390), add nothing and log the numbers.
4. If C's kill-test fix (K) removed the ghost storefront, delete the dead `.bp-s` rule in `hero.css`.
Out: `fill-photos.mjs` brand/news markup (E), `site.css`, hero. Waits: B3, E3.
Lead verifies: grep heading for "leading|trusted" = 0; 390 shot of the wall (4 columns); keyboard Tab through the news row
(focus leaves it); LCP numbers in log; dark shot of the wall.

## C4 · Track C · Opus medium (tools/CSS) · partner: advisor
Files: `css/tour.css`, new `css/still.css`, `src/partials/elev-a.html` (only if a test is missing), `tests/r9-c4.test.mjs`.
- Move the still-band rules the service pages need from `tour.css` into `css/still.css` (r8 C4, scan S16). `tour.css` keeps
  working on `tour.html` (it may `@import` nothing; the tour page links both files if it needs both).
- Test: every still-band selector used on `retail-build-outs`, `commercial-construction`, `facility-maintenance` exists in
  `still.css`; `still.css` is small (log its size).
- If C2 shipped no `data-model` staleness test for `elev-a`, add one like the hero drawing's (never write a hash by hand:
  the test compares against what `elevation.mjs` would produce).
Out: linking `still.css` from service pages (D2), any tour layout change (C3). Waits: C2.
Lead verifies: tour page at 1280/390 looks unchanged (shots vs before); tests.

## C5 · Track C · Fable high (3D geometry) · partner: advisor (mediator if the designer disagrees)
Files: `js/tour/stage.js`, `js/tour/{kit,theme,transition}.js`, `js/tour/buildings/{common,site,anchor}.js`, `tools/blueprint.mjs`, `src/partials/blueprint-a.html`, `tests/r9-c5.test.mjs`.
**H16 Home hero phases 1 and 2 read as a site, not a fault.**
- No translucent filled volume at hero phases 1 and 2: the future building shows only as edge lines at the context weight
  (the same lines as r8 G10's ghost), or not at all.
- Soil piles and site props are solid mid-tones in the hero look, not white blobs.
- Designer checks hero frames for phases 1 to 3 at 1280 and 390, light and dark.
- Draw calls and triangles no higher than the Q1 `hero-perf` numbers (1280: phi3 51 calls 19,878 tris, phi6 74 / 48,826,
  phi7 95 / 49,962; 390: phi3 50 / 4,962, phi6 73 / 28,510, phi7 94 / 29,646), and phases 1 and 2 no higher than measured at
  the start of this order. `flicker.mjs` no worse.
- Tour look unchanged (the hero look only), unless the same fault shows on the tour.
Out: tour page UI (C3), new geometry beyond solid props, cars/plaster (H20, second loop), stills (Final). Waits: C4.
Lead verifies: `hero-perf.mjs` before/after table in log; designer's yes on the 12 frames
(`.work/shots/r9-c5/`); first-paint SVG and WebGL ghost lines still match at frames `first` and `000`.

## C3 · Track C · Opus high (tour page) · partner: advisor
Files: `src/pages/tour.html`, `css/tour.css`, `js/tour-page.js`, `js/tour/{ui,index,hotspots}.js`, `public/data/tour.json`, `tests/r9-c3.test.mjs`, `tests/tour-*.test.mjs`.
1. **r8 G13.** Designer spec in `docs/review/r8/direction.md` 4.6. Picker, tool bar and Play/Previous/Next become three groups,
   each `role="group"` with a label, outer 1 px border at 3:1, selected state by fill and `aria-pressed`, every target 48 px,
   focus ring visible, Play stays visible. "Seven phases" band becomes 7 ruled rows, one button each, DOM order equals visual
   order, current row `aria-current="step"`, no second panel. Auto-rotation off on load (`tour-page.js:215`); the pause control
   becomes a labelled start and stop. At 1280 by 800 the first screen shows at most 5 bordered boxes. At 390 the model starts
   at y 430 or less; `tour-phone` passes. The phase changes from three places only: stepper, Previous and Next, index rows.
2. **H14.** "Recent projects": one row of 4 shared job cards at 1100 and up, 2 by 2 below; section at most 400 px tall at 1280.
   "Project models": per model one still (12rem wide) and its links in two columns (48 px rows, link name "brand, town"). Jobs
   without their own model listed once, under "Other jobs, shown on a typical store"; no job under the strip or pad model. Jobs
   with their own model (E, F, G) keep a thumbnail card, listed first. One "Open the … model" button per group. Section at 390
   at most 600 px (today about 1,100). Head: h1 and intro on one grid row, `align-items: last baseline`, intro right-aligned,
   max 40ch. "Covered by" links 48 px (`tour.css:436`), hotspot numeral 0.875rem (`tour.css:88`), `span.model-tag` 14 px or
   more, the 7th stepper label wraps at 390 with 200% text instead of clipping.
3. **H14 S12 (P2, same files).** The 390 first still gets a right-sized `srcset` variant of the same picture and
   `fetchpriority="high"`; tour LCP at 390, 4G, CPU 4x is 2.5 s or less over 3 runs (if the variant needs a new still file,
   leave a note for Final; do not shoot).
4. **H6 Tour closer:** action band (A3 markup), h2 one line, one `.btn`, one text link.
Out: models and stage look (C5, H20), stills, the two-row stepper and caption at 390. Waits: C5, A3.
Lead verifies: `tools/qa/tour-phone.mjs` and `a11y.mjs tour` and `a11y.mjs hot` pass (hot failed in Q1 while JS was mid-edit);
boxes counted at 1280; section heights in log; `perf.mjs` tour 390 x3; shots.

## K · Track C · Fable high · only if the G10 kill test fails
Files: `js/tour/stage.js`, `tools/blueprint.mjs`, `src/partials/blueprint-a.html`. Per r8 G10: if the 390 strip turns to
noise, omit the storefront below 640; if 1280 fails, remove C9 entirely and keep C3's line strengths. SVG first paint and
WebGL ghost lines still match. Tell B4 (or the fix pass) to drop the dead `.bp-s` rule. Lead verifies: designer re-looks at
the same frames.

## G10 kill test · Designer · Fable high (read-only) · partner: none (writes one file)
Judge r8 G10 on built first frames at 1280 and 390, light and dark (after B1, C2, C5): the structure lines must still read
first and the shape must read as a storefront (parapet line, blank sign band, glazing and entry outlines, context weight,
opacity .34 or lower, no text or logo, SVG adds 2 KB or less). Verdict per width: keep, omit below 640, or remove. Writes
`docs/review/r9/g10-kill.md` with the frames used. Lead: pass -> nothing; fail -> order K.

## D3 · Track D · Opus medium · partner: advisor
Files: `src/pages/{about,careers}.html`, `js/{about,careers*}.js`, `css/pages.css`, `public/_headers` (one line), `tests/headers.test.mjs`, `tests/r9-d3.test.mjs`.
1. **H10 About.** "What you can count on" section deleted. Head facts: 25 years · 13-month warranty · 24/7 response ·
   Nationwide, each on NMBOC's own pages, years from `[[years]]`. Map: open About in headed Chrome at 1280 and 390, scroll the
   map into view, wait 5 s, light and dark. If it renders, it stays as it is. If empty: remove the iframe and its sub-block, put
   the address and "Open in Google Maps" (new tab, said in hidden text) under the HQ photo caption in "Where we work", drop
   `frame-src https://www.google.com` from `_headers`, and log it as owner option O3. Below 820 the head photo is
   `aspect-ratio: 16 / 10`. Table `th { white-space: nowrap }`, "Jobs" column at least 3.5rem, no sideways scroll at 390.
   Placeholder pills gone.
2. **H11 Careers.** No role thumbnails. At 1100 and up two columns, "Field" and "Office", using each role's existing label (no
   new category; if any role has no existing label, keep one column at every width). Column heading replaces the per-row
   label; each row is title plus Apply (48 px). One column below 1100, Apply on the title's line when it fits. List at most
   450 px tall at 1280 and 900 px at 390. "What happens next" box deleted; "2 minutes" appears twice on the page (head ledger,
   form heading). "Apply now / Email us" pair above the form removed; "Prefer email?" line stays; the head's Apply link still
   lands on the form. Placeholder boxes gone.
3. **H6 closers** on About and Careers: action band (A3 markup), no closer without a heading, no cite.
Out: Careers form logic and fields, Request service, `site.css`, other pages. Waits: D1, A3.
Lead verifies: map result with shots in log; list heights; grep "2 minutes" = 2 on careers; `headers.test.mjs` passes.

## D2 · Track D · Opus medium · partner: advisor
Files: `src/pages/{retail-build-outs,commercial-construction,facility-maintenance,national-accounts}.html`, `js/service.js`, `css/pages.css`, `tests/r9-d2.test.mjs`.
1. **r8 G16.** On the four pages the real photo band moves to right after "What's included" (or its match). 3 photos at 3:2 at
   820 and up, one column at 390, width and height set, `loading="lazy"`, no crop marks. Captions brand and town only where
   the post names them; each photo links to its job page. No phase dots in page heads. Build-outs `.phase-links` row stays. At
   1280 a photo band shows within the first 1,600 px; no page more than 200 px longer. FM jump-link row removed. Link
   `css/still.css` instead of `css/tour.css`.
2. **H3 Facility maintenance.** Head row unchanged. Under it, gap `--s-5`: the still left, "What we look after" list right, its
   h2 at the top of the list column, its two grey lines become the still's caption. At 1280 by 800 the still's top is above
   y 450 (today 570). Still keeps width and height, not lazy, `fetchpriority="high"` only if a measure shows it is the LCP.
   Each list title is the link (arrow, 48 px row) to the service form with the problem chosen (existing URLs); the five
   "Request service for this" lines go; one closing line: "Each one opens the service form with the problem chosen." At 390
   the page is at least 120 px shorter. The lift photo leaves the "Maintenance photos" band (another real maintenance photo).
   Call block on service pages only (in `pages.css`): 1 px `--line` border and a 3 px `--accent` top rule, both themes.
3. **H4 National accounts.** Head right column: one framed photo, 4:3, `.sig` marks, of a finished national-brand storefront
   from NMBOC's own posts, not used in any other page head. Caption "Real NMBOC job · brand, town" only as the post names
   them; no wording that implies the brand endorses NMBOC. Facts become one sentence under the logo strip. At 390 order: h1,
   lede, button, photo, logos, facts sentence. "What's included" keeps only five multi-site lines (one team for many stores,
   brand standards held across locations, reporting you can share, one number for service, national trade network), each
   sourced, then one sentence naming the three services with links. "Brands we build for" becomes an `.rs` row "Examples".
   Photo eager only if it is the LCP. Four facts appear as one sentence or nothing (H9); 24/7 and the 13-month warranty stay
   as words near the service actions.
4. **H6** on the four pages: action band closer (A3 markup; replaces Ground-up's self-quote and FM's slogan strip); "Examples"
   as an `.rs` row with `.link-row`; no link text more than twice in a list.
Out: Build-outs/Ground-up row merges and spine (D4), Request service, `site.css`. Waits: D3, A3, C4.
Lead verifies: band y-position at 1280 and page heights before/after (log); FM still top y; grep `tour.css` on the four
pages = 0; grep "Request service for this" = 0; shots of all four at 1280/390 light/dark (NA in dark for logo tiles).

## D4 · Track D · Opus medium · partner: advisor
Files: `src/pages/{retail-build-outs,commercial-construction}.html`, `css/pages.css`, `tests/r9-d4.test.mjs`.
**H5 (P2, same files as D2).** Build-outs: `.jump` row removed. "What we do" row deleted; "Building inside an open store"
merged into "How a build-out works" (the audit is its step 2); one statement between rows at `--step-2`, full wrap width,
`--text`, a sentence about the In-Store Productivity Audit taken word for word from NMBOC copy (no source, no statement).
Every service page has at most four `.rs` rows and at most one `--step-2` statement (test counts them, all four pages).
Ground-up spine: numerals `--step-2`, weight 600, `--accent`, `tabular-nums`, 3.5rem column; phase name at `--step-1` is the
link to `tour.html?phase=N` (48 px); the seven "See it in 3D" links go; one arrow link under the intro, "See these phases in
3D". Seven phase names unchanged. At 1100 and up the finished-store photo spans grid columns 1 to 7 (left bleed kept) and the
list 9 to 12.
Out: FM and NA (done in D2), photo band position. Waits: D2.
Lead verifies: row-count test; grep "See it in 3D" on ground-up = 0; 1280/390 shots light/dark.

## D5 · Track D · Opus medium · partner: advisor
Files: `src/pages/{features,privacy,404}.html`, `css/pages.css`, `tests/r9-d5.test.mjs`.
**H18 (P2, same files as the H6 closers).** Concept page order: lede, "What is in the concept", "Facts to confirm with NMBOC",
"Try the color sets" last. Features in four headed groups: "For a store that needs service", "For a buyer planning work",
"For a job seeker", "Under the hood"; number at `--step-1` in `--accent`; two plain sentences each, no labels, no result
claims or percentages; one link per group whose text names the page. The r8 phase sentence stays. Privacy: each form name
links to its form. 404: `.btn` Request service, `.btn-2` Go to Home, `.btn-2` Call 888-340-6900 (`tel:`, phone glyph), then
one line of four links: Projects, Virtual tour, Services, Careers; `main { min-height: 60svh }`, block centred; no drawing.
**H6:** "Where to next?" pair (A3 markup) on features and privacy. On 404 the four-link line is its pair, under the h2
"Where to next?" (one block, not two; boss call).
Out: D17 concept sentence in the header, colour sets' behaviour. Waits: D4, A3.
Lead verifies: 404 at 1280/390 (block centred, 3 buttons); features headings; shots.

## E3 · Track E · Opus medium · partner: advisor
Files: `tools/{seo-pages,seo-lib,fill-photos,news-images,news-fetch}.mjs` (news output and `[[news … row]]` only), `css/seo-pages.css`, `js/{news,slides,slides-core}.js`, `data/news.json` (image ties only), `tests/{news-pages,news-filter,slides-core}.test.mjs`, `tests/r9-e3.test.mjs`.
1. **H1 News page.** Opens on "Project updates": Project-type posts as photo cards (A3 `.ncard` markup), 4:3, 3 across at
   1100 and up, 2 from 640, 1 below. First 12 shown; the rest in the DOM with `hidden="until-found"` and a real `<button>`
   "Show all N project updates", 48 px, which removes `hidden`, moves focus to the first new card and updates an
   `aria-live="polite"` count. Then "Company news": Team, Holiday, Event and Hiring posts as a ruled text list grouped by month
   (date, type, title as the link, no image, no "View post"). A Project card shows only its own post's image; if it cannot be
   tied to that post, the post becomes a text row. A square graphic is never cropped (`.ncard--sq`) or has no image. No play
   glyph (grep 0). No text on a photo, no gradient, no description line. Type chips wrap at 390. Page at most 4,500 px tall at
   1280 and 6,300 px at 390 (today 11,800 and 12,592). No post added or removed (test: count equals the news data).
2. **Home news row markup:** `[[news n=8 row]]` emits the same `.ncard` markup (B4 does the row's layout and buttons).
3. **H2 News item pages.** h2 "More news", links "Newer" and "Older" plus the post title (test: no "Before and after" h2 on
   any news item page). Graphics whole in a square frame inside the grid (no bleed, `contain`); only photos bleed. Facts row
   removed. When the post names a job in `jobs.json`, that job's card (r8 G5 card) under "See this job". Up to 3 links to other
   existing posts of the same type, newest first. No post written; every URL kept. Below 640 the current-page crumb and its
   separator are hidden (no lone "›") on news item, job, brand and state pages. H6: "Where to next?" pair (A3 markup).
4. **H22 slides (E part).** Under reduced motion no loop advances (test); a loop runs only while it is on screen (test);
   interval stays 6.5 s, crossfade unchanged; none in the Home hero.
Out: Projects (E4), brand/state/job closers (E5), `site.css`, any new post. Waits: E2, A3.
Lead verifies: page heights at 1280/390; grep "View post" = 0 on news.html; Ctrl+F finds a hidden card; button focus moves;
shots 1280/390 light/dark of news and one item page.

## E4 · Track E · Opus medium · partner: advisor
Files: `src/pages/projects.html`, `tools/{fill-photos,jobs-build}.mjs` (Projects output), `css/seo-pages.css`, `js/{projects*,job-*}.js`, `tests/projects-*.test.mjs`, `tests/r9-e4.test.mjs`.
**H12 Projects opens as a job wall** (replaces r8 G15's job log; G15's selects, count, captions and `content-visibility` stay).
- First section: every job in `jobs.json` as the shared job card (cover, brand and town, date, r8 G5 phase line, status only
  where the post states it), newest first; card title is the link. 3 columns at 1100 and up, 2 from 640; below 640 compact
  rows (96 px square cover left, text right, row is one 48 px+ link). The job log table goes. No "Store project" or store type
  anywhere (grep 0).
- Filters: native Brand and State `<select>`s, 48 px, one row; the result count announced (`aria-live="polite"`); they filter
  the wall and the grid together.
- Second section, photo grid: first 8 photos, newest job first, no wall cover repeated in those 8; the rest
  `hidden="until-found"` behind a "Show all N photos" button (focus to the first new photo). Images below the first row lazy,
  width and height set; `content-visibility: auto` with `contain-intrinsic-size` on the grid and the wall below its first row,
  never on an anchor target. Feature tile is a sharp whole-storefront crop. One caption pattern shared with job pages.
- Page at 1280 no taller than today; bytes at load at 390 no more than today. Viewer strip: "More from this job" first, then
  "Related work". Built HTML drops default inline `--fx:50.0%;--fy:50.0%` (test: none left; scan S24).
- H6: Projects closer is an action band (A3 markup; the self-quote goes). Ctrl+F and jump links tested.
Out: job pages (E5), news (E3), `site.css`. Waits: E3.
Lead verifies: before/after height and bytes (log); grep "Store project" = 0; select filters by keyboard; shots.

## E5 · Track E · Opus medium · partner: advisor
Files: `tools/{seo-pages,seo-lib,fill-photos}.mjs` (brand, state, job output), `css/seo-pages.css`, `js/{job-*,brand-viewer*}.js`, `tests/r9-e5.test.mjs`.
1. **H13 Brand, state and related cards (P2, same files).** Brand head actions: `.btn` "Request a bid" and arrow link "All
   projects"; the brand's own site moves to a plain text link at the end of the page (new tab, said). Head numerals only for
   counts ("2 jobs", "13 photos"); third cell at word size, "Latest post November 2026" from the data. State pages: "Since
   2023" (no "2023-26"), numerals `nowrap`. Jobs table: Town (the link), Status, Posted, Photos; `th scope`; max-width 52rem;
   stacks below 640 with no sideways scroll. Fewer than 3 loose photos join the last gallery group; no section for them.
   Related cards' second line: "October 2026 · In construction", status only where the post says it, else the date alone.
2. **H19 job page "In 3D" layout (P2).** No bleed: the still sits in the grid at max 30rem with a 1 px `--line` border and the
   r8 G12 caption ("A typical retail store in 3D, not this building.").
3. **H6** "Where to next?" pair (A3 markup) on brand, state and job pages; X5: no "Photos" repeated link text (title is the link).
Out: news (E3), Projects (E4), stills (Final). Waits: E4.
Lead verifies: one brand, one state, one job page at 1280/390 light/dark; grep "2023-26" = 0.

## E6 · Track E · Opus medium · partner: advisor
Files: `tests/r9-e6.test.mjs`, `tools/qa/*` (only if a check needs a helper).
Cross-page tests over the 15 top-level pages, after every markup order has landed:
- H9: a photo slug leads at most one page head and appears on at most 3 pages (slideshows, Projects grid, Services menu not
  counted); the four facts as a set appear as a block only on Home and the About head.
- H6/X5: in any list no link text repeats more than twice on a page ("See it in 3D", "Request service for this", "Photos",
  "View post"); every closer has an h2; `<cite>` and `blockquote` in closers: 0.
If a test fails, do not fix pages: list offenders by track in `r9/log.md`; the lead sends each to its track before Final.
Waits: B3, C3, D2, D3, D4, D5, E5. Lead verifies: the test fails on a planted bad copy (then removed) and passes on the tree.

## OPT · No track (writes only docs) · Opus medium · partner: designer (checks the stills)
Files: `docs/review/r9/owner-options.md`, `docs/review/r9/options/*`, scratch scripts in `.work/r9/opt/`. No `demo/` edits
(token overrides injected at shoot time). Sheet per r9 section 5: O1 3D ground (light: anchor phase 6 and Home hero phase 4
at 1280 in today's lime, (a) muted olive-khaki, (b) pale neutral with grass only on planting; dark: today's green against a
ground near `--bg2`; (c) "more paved context" described only); O2 dark paper (today against one closer to the navy band, Home
hero and one inner page); O3 only if D3 logged it; O4 loops with Pause against still photos with arrows; O5 not built (F11).
Each with the default meanwhile. Waits: B2, C5 (D3 for O3). Lead verifies: stills open, defaults stated, nothing rolled out.

## Final · one coder · Opus medium · partner: advisor
Files: `public/` output, stills, hashes via tools only. Waits: every order above (K only if run; E6 offenders fixed).
- Full `node tools/build.mjs` from `demo/`, `tools/blueprint.mjs`, `tools/elevation.mjs`, `tools/shoot-models.mjs … tour`
  (21 stills; each job's "In 3D" shows its own latest still).
- H19 alpha (P2, same re-shoot): stills are alpha WebP only if each file is no bigger than today's; the alpha still shows no sky
  or lawn and sits on `--bg2`. No second re-shoot.
- Whole test suite green **including `hero-model` and `tour-still`** (and the `elev-a` staleness test). Never a hash by hand.
- Kit `check-site.mjs` on all 19 scan pages; `node tools/contrast.mjs` no FAIL; `perf.mjs` Home and Tour at 390, 4G, CPU 4x,
  3 runs (Home LCP was 2.46-2.49 s; tour target 2.5 s or less); shots of every page at 1280 and 390, light and dark, to
  `.work/shots/r9-final/`.
- Lead runs `git diff --stat` for a sanity check (no mass line-ending change), commits, pushes the private repo, updates HANDOFF.
Lead verifies: test output, check-site output and perf numbers pasted in log.

## After Final
1. **Designer review** (Fable high, read-only): every page from `.work/shots/r9-final/` against the two rulings and `DESIGN.md`,
   writes `docs/review/r9/review-1.md`: one list, each item with page, evidence shot, track, and size.
2. **One fix pass:** the boss turns the list into one order per track (same rules, same models as above), run in parallel by
   track; then Final's checks again (stills only if a 3D file changed). Commit, HANDOFF, board.

## Second loop (P2 left, in order; P3 after)
1. **H17 bid page** (D, Opus medium): "Prefer to talk? Call" strip removed; the legend keeps its words and loses the trailing
   rule; progress row and "Step 1 of 4" stay announced. Aside: "What helps us quote", "After you send it", "Prefer to talk?"
   (phone, then the store-emergency sentence last); "Good to know" goes. Inside `main` the phone at most twice.
2. **H21 S10 speed** (B Home, Opus high, and C Tour, Opus high, in parallel): split tasks over 50 ms (yield between setup
   steps, idle for non-first-frame work), paint order unchanged, no visible change; `perf.mjs` 3 runs before and after;
   gate no worse; target Home TBT at 1280 under 300 ms and no Tour task over 400 ms.
3. **H20 3D** (C, Fable high, after the Tour speed order): M23 crossover and hatch cars (mixed plain colours, no two neighbours
   the same, no badges, instanced or merged, draw calls and triangles per model no higher than M-A's "after" table, flicker no
   worse); M35 Staten Island: person in the drive aisle goes, elevation up to 6 degrees only with the designer's yes; M2: SUV
   nose-in inside one stall, logo on the front doors only.
4. **H21 S13** (lead, build tool): the build strips comments from shipped CSS only.
5. P3: **H24** (B) phase 7 chips light the matching hotspot ring (hover with fine pointer or `:focus-visible`, class toggle,
   no canvas call, nothing on touch, `hero-perf` unchanged); **H20 M31** (C) lower the wall mottle contrast in the existing
   texture; **H23** (lead) delete `public/fonts/ibm-plex-mono-latin-500-normal.woff2`, keep `tour-dev.*` out of any public copy.
Then Final again (stills if 3D changed), designer look, and a new round only while it still pays.
