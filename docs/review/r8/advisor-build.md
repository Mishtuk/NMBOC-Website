# Round 8 advisor: build cost, speed, access, code layout

Sonnet advisor, 2026-12-10. Read-only. I read the code and ran only a hash check (no server, no browser, no test suite). Support notes come from the modern-web-guidance search (it covers these features) plus what the code already uses. Where I did not confirm a detail, I say so.

## 1. Code map for planning

**Pages are built, not hand-edited.** `demo/public/*.html` is output. Edit `demo/src/pages/*.html` (14 pages) and `demo/src/partials/*.html`, then run `node tools/build.mjs` from `demo/`. The kit's `stamp.mjs` fills `<!-- header -->`, `<!-- footer -->` and `{{> head}}`. After that `placeholders`, `photo-index`, `fill-photos`, `seo-pages`, `nobr`, `og-images` and `seo` run in order.

**Generated pages (about 85 files), one tool:** `tools/seo-pages.mjs`. Its template strings are `head()`, `splitHead()`, `renderJobPage`, `renderStatePage`, `renderBrandPage`, `renderNewsPage`, `renderNewsItemPage`. They write `public/projects/*`, `where-we-build/*`, `brands/*`, `news/*` and `news.html`. Only `css/seo-pages.css` (8.7 KB) is loaded on top of the shared sheets. Data comes from `public/data/*.json`, `demo/data/media.json`. Never touch those output files by hand: a build overwrites them.

**Shared by everything (one coder at a time):**
- `src/partials/head.html` (loads site.css, layout.css, palettes.css, theme-init.js, site.js on every page, generated ones too)
- `src/partials/header.html`, `footer.html`, `theme-fab.html`, `colors*.html`
- `css/site.css` (141 KB, 1487 lines, base + header + footer + buttons + forms + most pages), `css/layout.css` (12-column grid, rails, reveal), `css/palettes.css` (palettes, a test reads it)
- `js/site.js` (imports `viewer.js`, `ba.js`, `reveal.js`, `prefs.js`), `theme-init.js`
- `tools/seo-pages.mjs` (every job, state, brand and news page)

**By area (safe to split):**
- Home: `src/pages/index.html`, `css/hero.css` (index only), `js/hero.js`, `hero-mode.js`, `hero-core.js`, `hero-care.js`, `reels.js`, `home*.js`, `src/partials/blueprint-a.html` (generated), `js/tour/{stage,kit,transition}.js` and `buildings/{anchor,common,site,retail}.js` feed the hero model.
- Tour: `src/pages/tour.html`, `css/tour.css` (45 KB, also loaded by the three service pages and tour-dev), `js/tour-page.js`, `js/tour/*`, `buildings/*` (hq 70 KB, anchor 40 KB), `real.js`, `stage.js` (67 KB).
- Service pages (3): `retail-build-outs`, `commercial-construction`, `facility-maintenance`, with `service.js` and tour.css. They are shared with the tour track through tour.css.
- Projects: `projects.html`, `projects*.js`. Careers and forms: `careers*.js`, `forms*.js`. Brand viewer, photo viewer, slides: `brand-viewer*.js`, `viewer*.js`, `slides*.js`. News: `news*.js`.
- site.css section markers give the areas (lines: header 122, home stage 402, service 489, tour page 577, projects 640, slides 675, forms 706, round patches 880 to 1487). Only the CSS file is the collision risk, not the topics.

**Tests that read CSS or source text (a CSS refactor can break them):** `a11y-c4`, `chrome-r7`, `header`, `hero` (reads hero.css and site.css), `prefs` (palettes.css), `tour-phone`, `tour-r7` (tour.css and site.css), `nobr`. Tests match exact rule text such as `.nobr { white-space: nowrap; }`. Coders must run the test suite after any CSS move.

## 2. Motion and interaction that exist

- **Scroll-linked hero (Home):** `hero.js` builds the 3D store as you scroll (`html.build-scroll`); `hero-mode.js` picks the mode before paint. `build-tap` is the reduced-motion and short-screen mode (tap through phases). The caption timeline uses CSS `animation-timeline: scroll(root)` (hero.css 238, inside `@supports`).
- **Reveals:** `reveal.js` (IntersectionObserver, only below the fold: rule draw-on, photo clip-in). `role-drift` photo parallax with `animation-timeline: view()` (site.css 1464, `@supports` plus no-preference).
- **View transitions:** already on. Cross-document `@view-transition { navigation: auto }` (site.css 66), header and action bar pinned with their own names, job card photo morphs into the job page photo (`p-<slug>`). Theme switch and one more call use `document.startViewTransition` (site.js 43, 55), skipped under reduced motion.
- **`@starting-style`:** one use (canvas fade-in, site.css 424). `@container`: 10 uses (site.css, tour.css, hero.css). `:has()`: 29. `text-wrap`: 10.
- **Slideshows:** `slides.js` (hover cycle, auto-advance rules in `slides-core.js`), `reels.js`, `job-slides.js`, before/after `ba.js`.
- **Reduced motion:** handled in three places. (1) CSS: about 25 `prefers-reduced-motion` blocks, plus a global kill switch at site.css 801 (`transition/animation: none !important`). (2) JS: every script above checks the media query; hero and slides also listen for changes. (3) A `data-motion="off"` override read by hero. Good. One gap to check: `html.build-scroll` caption `translate` transitions are inside no-preference, fine; nothing found that ignores the setting.
- **Not present:** `content-visibility`, `@property`, `@layer`, `backdrop-filter`, `@scope`, anchor positioning, `fetchpriority` on the Home hero.

## 3. Cheap ways to add richness

| Idea | Feature and support | Fallback | Cost |
|---|---|---|---|
| Section reveals and number or rule draw-on tied to scroll position, not JS | Scroll-driven animations (`animation-timeline: view()`). Chromium 115+, Safari 26+. Firefox behind a flag (check). The site already uses it | `@supports` guard; content stays visible and still | Near zero. Runs on the compositor if only opacity or transform move. Replaces reveal.js work |
| Layered depth: hairline grid, tinted bands, soft shadow steps on cards | Plain CSS with existing tokens, `color-mix` (already used 24 times) | None needed | Zero JS. Keep shadows small (paint cost) |
| Smoother page changes | Cross-document view transitions already on. Add named groups for page title or hero photo. Chromium 126+, Safari 18.2+. Firefox none | Plain navigation | Low. Keep durations at 200 to 300 ms. Needs critical CSS loaded first (guide: `consistent-cross-document-transitions`) |
| Cards and panels that adapt to their own width | Container queries (Baseline). Already in use | Single column | Low. Prefer these over new media-query piles |
| Menus, dialogs, lightbox that ease in and out | `@starting-style` plus `transition-behavior: allow-discrete`. Baseline 2024 | Instant open | Low, a few lines per dialog |
| Faster long pages (Projects, News, Careers, Home below the fold) | `content-visibility: auto` with `contain-intrinsic-size`. Chromium 85+, Safari 18+, Firefox 125+ | Ignored, page just renders fully | Cuts first render cost. Give each block a stable size or the scroll bar jumps. Do not put it on anything with an anchor target or sticky rail head |
| Balanced headings | `text-wrap: balance` and `pretty`. Already used | Normal wrapping | Zero |
| Accordion height animation (FAQ) | `interpolate-size: allow-keywords` or `::details-content` transition. Chromium only | Instant | Low. Optional |
| Tiny interaction polish: focus ring, button press, link underline draw | CSS transitions on `transform`, `opacity`, `background-size` | Reduced-motion block | Zero |
| Typographic richness with no new file | Variable Instrument Sans axes (weight, width 75 to 100%) are already shipped | Static weights | Zero extra bytes: use the `wdth` axis for display headings |
| Font fix (see 4) | `<link rel="preload" as="font">` | Late swap | One line |

**Avoid here, and why:**
- **Anything on the main thread while the hero 3D plays.** The laptop iGPU already needs a pixel budget and a watchdog (HANDOFF 2026-12-08). No JS scroll handlers, no second canvas, no `backdrop-filter` or big blurred or `mix-blend-mode` layers over the canvas (forces re-composite each frame), no `filter` on the canvas, no animating `box-shadow`, `width`, `top`.
- **Large libraries** (GSAP, Lenis, Framer, Lottie, a CSS framework). three.js is already 692 KB. Smooth-scroll libraries also fight the native scroll-linked build and break reduced motion.
- **New web fonts.** A third family or italics adds a late swap. Use what is shipped.
- **Video backgrounds, autoplay loops.** Heavy, and they compete with the 3D for the GPU.
- **Parallax by JS, cursor-follow spotlights, tilt cards.** Main thread cost, and touch has no cursor.
- **Big new rules in site.css while it is one file.** See track split.
- **Loud motion.** Hard rule 5 (epilepsy-safe): nothing flashing, no large fast moves. Keep reveals to opacity and 8 px translate.

## 4. Known debts to clear while in the files

1. **Late font, desktop CLS 0.02 to 0.07.** `head.html` has no preload. Fonts are `font-display: swap` with metric-matched fallbacks (site.css 5, 6), so the shift is small but measurable. Fix: add to `src/partials/head.html`, before the stylesheets: `<link rel="preload" href="/fonts/instrument-sans-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>`. The `crossorigin` is required even for same-origin fonts. The CSP already has `font-src 'self'`. Plex Mono (15 KB) is used only for small labels: do not preload it. Re-measure the fallback metrics too (size-adjust 101.3% was measured against Arial; on Windows that is the fallback, but Mac and Android fall back differently). Check `tests/headers.test.mjs` and the seo tests after, since head.html is shared and all 85 generated pages change. Because it touches every page it must be done by the one shared-files coder.
2. **Two failing staleness tests (I checked the hashes, did not run the suite).**
   - `tests/hero-model.test.mjs`: `src/partials/blueprint-a.html` says `data-model="618fc04903d1"`, the current sources hash to `e86044fca941`.
   - `tests/tour-still.test.mjs`: `tools/tour-stills.json` says `75b062481358`, current is `85808ebe372b`.
   - Both come from the 3D edits since 2026-12-08 (HANDOFF: hashes were "updated by hand"). Hand-updating hides a real drift: the pictures are older than the model. Regenerate for real, from `demo/`, with the dev server running (`npm run serve`, port 4321):
     - `node tools/blueprint.mjs` rewrites `src/partials/blueprint-a.html`; then `node tools/build.mjs` to stamp it into `public/index.html`.
     - `node tools/shoot-models.mjs http://127.0.0.1:4321 tour` rewrites the `tour-first-*` WebP stills and `tools/tour-stills.json`.
   - Can the laptop run them? Probably yes, which HANDOFF said was not done before ("rebuild on Desktop"). `node_modules` with `sharp` is installed, Chrome is on the laptop (`tools/qa/cdp.mjs` finds it, `CHROME` env overrides), and both tools use software rendering (swiftshader) so the GPU does not matter. The earlier reason was the kit CRLF problem, now fixed. I did not run them. Risk: the hash code strips `\r`, so CRLF is safe for the hash; the drawing itself should match. Do them last, after all 3D, tour.css and hero source changes of the round are final, or they go stale again. Any change to `tour.css`, `site.css` or `palettes.css` `--tour-*` colours also changes the tour hash. That means tour.css edits in this round force a reshoot.
3. **Kit CRLF.** Kit commit 4381b9b ("stamp: strip page field lines on CRLF checkouts") is in the laptop kit copy at `C:\Users\alexm\projects\Base-Website-Design-Template`. Build with `KIT=C:/Users/alexm/projects/Base-Website-Design-Template node tools/build.mjs`. This laptop has `core.autocrlf=true` and no `.gitattributes`, so every working file (src and public) is CRLF; git normalizes on commit. Debt: add a `.gitattributes` (`* text=auto eol=lf`) so both machines agree, and check `git diff --stat` before committing a build (a one-line change must not show 100 files).
4. **site.css is 141 KB, one render-blocking file on every page**, including pages that need none of Home, tour or projects rules. 23 selector lines are over 300 characters. Duplicate rule starts exist (e.g. `.facts > div`, `.need-card`, `.gallery`, `.foot`, `.hv-hint`, `.faq-sec`). Later "round" patches (lines 880 to 1487) override earlier rules, so there is dead CSS. Not safe to prune by eye: use Chrome's coverage tool on 3 pages, or a PurgeCSS-style dry run, and have tests pass after. A realistic win is a split by area (below), not deleting.
5. **Home page is 99 KB of HTML with 59 images, 83 `loading="lazy"` hits, no preload and no `fetchpriority`.** Check which image is LCP and mark only that one `fetchpriority="high"` and eager. (I did not measure LCP.) `hero.css` loads render-blocking only on Home, fine.
6. **Importmap + 692 KB three.js on Home and Tour** is the main weight. It loads after first paint (hero drawing first), which is correct. Keep it that way; do not add anything that moves it earlier.
7. `tour.css` (45 KB) loads on the three service pages for a small part. Split the shared pieces if the service pages need work.

## 5. Proposed tracks (files never overlap)

Rule: only Track A touches the shared files. Others add their rules to their own new file, which A links from `head.html` or from the page `<link>`.

- **Track A, Shared chrome (Opus high):** `src/partials/{head,header,footer,theme-fab,colors*}.html`, `css/site.css`, `css/layout.css`, `css/palettes.css`, `js/site.js`, `prefs.js`, `theme-init.js`, `reveal.js`, `ba.js`, `viewer*.js`, `.gitattributes`. Does: font preload, global polish (depth, type, focus, reveal tuning, scroll-driven reveals), view-transition names, `@starting-style` for dialogs, `content-visibility` on long lists, CSS dead-rule cleanup. Runs first and sets any new tokens. Moves the "round patches" of site.css into per-area files only if it also adds the `<link>` tags.
- **Track B, Home hero and 3D (Opus high):** `src/pages/index.html`, `css/hero.css`, `js/hero*.js`, `reels.js`, `home*.js`, and the hero-model sources are read only for B (they belong to C, below). Owns the blueprint rebuild (`blueprint.mjs`).
- **Track C, Tour page and shared 3D engine (Opus high):** `src/pages/tour.html`, `css/tour.css`, `js/tour-page.js`, all of `js/tour/*` including `stage.js`, `kit.js`, `transition.js`, and all `buildings/*`, `real.js`. Owns the tour still reshoot. If tour.css must change for the three service pages, C makes those edits.
- **Track D, Service, About, Careers, Forms, Features, National accounts (Sonnet high):** `src/pages/{retail-build-outs,commercial-construction,facility-maintenance,about,careers,request-*,features,national-accounts,privacy,404}.html`, `service.js`, `about.js`, `careers*.js`, `forms*.js`, `job-*.js`. New CSS goes in a new `css/pages.css`, linked from each of those page files (A does not edit those files). Does not touch tour.css (a service page uses it, but C owns it).
- **Track E, Generated pages (Sonnet high):** `tools/seo-pages.mjs`, `css/seo-pages.css`, `src/pages/projects.html`, `projects*.js`, `news*.js`, `brand-viewer*.js`, `slides*.js`, `tools/nobr.mjs`. Job, state, brand and news pages get the richer look from here. Rebuild after.
- **Last step, after A to E merge (one person, Sonnet):** full `node tools/build.mjs`, `blueprint.mjs`, `shoot-models.mjs ... tour`, the test suite, check-site. This avoids stale hashes and avoids two coders running builds that write the same 85 output files at once.

Collision notes: builds write `public/` for all tracks, so coders must not commit `public/` outputs from a partial build; let the last step commit them (or each coder commits only its `src`, `css`, `js` paths, per the round 7 habit). Hero and tour share `stage.js` and `kit.js`: B may not edit those, only C may; B asks C for changes. That keeps one writer per file but means hero geometry changes route through C. If the designer's direction does not touch the 3D models, no one touches them and no reshoot is needed except to clear the two stale hashes.
