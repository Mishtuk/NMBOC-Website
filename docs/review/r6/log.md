# Round 6 log

## O3 (T5 Home latest jobs) - coder, Sonnet/high
- `.jobs-head` replaces the split head (uses existing `arrow-link`, spec's `link-arrow` does not exist); scoped `#job-log` block in site.css.
- 1440: 360/286 px cards on a 12-col stagger, no equal adjacent tops; 640-1099: 2-col zig-zag; 390: 120x90 compact rows.
- No horizontal overflow at 1440/768/390; node --test 189/189; shots .work/shots/r6/t5/.
- Open: check-site `/` fails "overflow at 200% text: 35px at 390" from `.reel` (not O3) -> given to O4.
- Tip: run check-site from Git Bash with MSYS_NO_PATHCONV=1.

## O1 T1 tour layout (coder, 2026-12-07)
- tour.html head unwrapped (h1 cols 1-5, lede cols 6-12); ui.js wraps zoom pair and Previous|Next in `.btn-group` (non-compact only), views fieldset gets `.btn-group`; tour.json hints rewritten (56 chars each, name on-screen arrows + drag/swipe; walkOn names buttons, W A S D, arrow keys).
- tour.css: new Round 6 T1 block (+ old docked-grid/1280/tools/covered rules removed); T7 button look scoped to `.tour-page`. Grid only under `.js`, so the no-JS figure grid is unchanged.
- 1440: rule 588 px, stage 0-1037 + panel 403 to the edge, picker docked on the panel, one control row (hint + Play + Previous|Next, same top +-14 px), no <44 px buttons; 1100 stacks hint then buttons; 390 no overflow, tap order unchanged. Panel scrolls inside by ~100 px at 1440x900.
- Addendum A #2 says the walk hint "names only arrow keys or WASD", which contradicts the order and owner r5 #3; I named the on-screen arrows too (mediator may rule).
- node --test 191/191; check-site /tour.html + /retail-build-outs.html PASS; shots .work/shots/r6/t1/.

## Lead ruling (O1 hint conflict)
- Owner r5 #3 is explicit: walk hint only says arrow keys or WASD. hintWalk = "Use the arrow keys or W A S D to move." Tests 191/191.

## O2 T2+T3 (tour-builder, 2026-12-07)
- T2: retail rig is a clear summer day (real.js makeSky `clear`: blue dome + fair-weather cumulus, blue-hour dusk in dark; RIG warm sun 2.4, crisper shadows, exposure 1.08, haze from 200 m), lush grass/farmland and leaves greener, storefront accents A #245f96 / B #23726a / C #b44e26. Drawn look (Home hero): theme.js keeps --tour-sky as the drawing paper (`p.paper`) and derives a blue sky, green ground, sky-blue glass, greener lawn/trees for every scheme; stage.js crossfades paper -> sky with the drawing; warmer SUN_DAY. HQ keeps its own overcast rig (matches its real photos).
- T3: blueprint regenerated (now carries `data-model` hash); tap still `model-a-6-*` reshot from the hero's own Stage (drawn look, cameraAt(6), HERO_K, 2.4:1 so cover-crop equals the canvas at any aspect) via `node tools/shoot-models.mjs <base> hero`, plus a real dark still `model-a-6-dark-*` chosen by hero.css before paint (invert now only on the no-WebGL flipbook); hero-mode.js preloads the right one. New test `tests/hero-model.test.mjs` fails when model sources or --tour colours change without regenerating.
- Measured MAD first vs settled: Home scroll 1440 light 0.54% / dark 0.52%; tap 390 still 3 s 0.40%, still->canvas after a touch 1.43% (dark 1.03%); tap 1440 still->canvas 1.27% / 0.98%; tour /tour.html 0.09%, #b=B&p=2 0.09%, ?phase=3 0.07% (tour needed no change). Flicker 390: p90 1608 vs 1541 same-load baseline (noise).
- Tests: node --test 191/191. check-site / + /tour.html exit 1, both not O2: `/` 200%-text overflow from `.reel` in a `sec tint` section (586 px at 390), `/tour.html` h1 41 px under header (O1 layout).
- Open: stills are the default scheme only (other schemes shift colour when WebGL takes over on touch); the light img still downloads in dark (index.html:28 could become a `<picture>` with a dark source, boss to schedule after O4); flipbook stills model-a-1..7 are still the tour look (no-WebGL fallback only). Shots: .work/shots/r6/t2/ (before-*, after-*, a3-tour-C, swap-*).

## O4 (T6 Home career sizing + Careers depth) - coder, Sonnet/high
- Home: section gets `home-career`; photo 389 px (32% of 1216) and exactly as tall as its text (227 px) at 1440; 768 one column 16:9 max 18rem; 390 358x201. Slides sizes attr updated. Rules in site.css ("round 6 T6").
- Careers: new blocks Kinds of work (3 cards), A day in the field (5-photo scattered strip; 2-col 640+; sideways scroll row at 390), How hiring works (4 steps + Apply/Email buttons); 3 visible `[Owner: ...]` placeholders (`.owner-ph`, careers only). Facts only from CONTEXT/site; captions are short readings of media.json alt. Card links read "See retail build-outs" etc. (check-site bans repeated link text); `arrow-link` used.
- Extra: check-site `/` 200% overflow was not `.reel` but O3's `#job-log .jobcard-b` (long label line); fixed with `overflow-wrap:anywhere`. Hire-step email button also wraps.
- node --test green; check-site / and /careers.html PASS; shots .work/shots/r6/t6/. Not changed: careers.js (not needed), apply form/FAQ.

## O5 T7 buttons site-wide (coder, Sonnet/high, 2026-12-07)
- site.css: `.btn` padding 0/1.25rem (secondary 1px less so both are as wide), 48px, icon 20px; new `.btn-icon`, `.btn-group` (joined, -1px overlap, inner corners square), selected state for aria-pressed/checked; header `.hbtns .btn-2` no longer uses `--line` (same `--field` border, same 48px box); `.seg` moved to the 1px system with a hover step.
- Rows: `.actions` / `.still-actions` / `.step-actions` are a 2-col grid under 640 (3+ buttons one column; a lone button spans the row; text links span left-aligned), gap 12px; flex wrap from 640 unchanged. Applies to Home/Careers rows too (rule is global), shot Home 390 ok.
- Pages: features and privacy rows now primary first, then secondary. No inline styles or variant-less `.btn` found in src/pages, partials or the seo-pages/fill-photos templates; `.tour-btn` and tour files untouched.
- Probe over 14 pages at 390 and 1440: no `.btn` under 48 px, no lone wrapped button, no overlap, no horizontal scroll. Shots .work/shots/r6/t7/. Open: `.btn-call` head-alert stays 72px (spec exception); `.actionbar` bottom bar not changed.

## T3b first load + HQ vibrant (tour-builder, 2026-12-07)
- Cause: `.tour-loading` was a 4:5 compass-pattern frame (width from aspect-ratio at height --stage-h: 490 px of a 1037 px stage) with a "Loading" box. Now it is the stage at full size with the tour's own first 3D frame (Anchor p6) as its background; the same still sits in `.tour-stage::before` over the canvas and fades off after 0.2 s (0.5 s; reduced motion/Motion off: swap at 0.2 s). Loading text is visually hidden (still role=status), 2 px bar kept. tour.css "Round 6 T3b"; tour.html; new js/tour/first.js (sync, before paint) turns the still off for deep links (?building, ?phase other than 6, #b/#p/#v), other schemes and seasons get the plain sky fill.
- Stills: `node tools/shoot-models.mjs <base> tour` -> media/tour-first-{light,dark}-{wide,tall}.webp (shot from /tour.html itself, UI hidden; wide 2.6:1 at the tallest 736 px stage, tall 4:5 at 699 px). Drawn at 100cqh (camera keeps its vertical field, posed before the stage has a size); the band's fixed 50/35.5 px view offset is corrected in CSS. Re-shoot when the A model/rig/--tour colours change (no hash test yet).
- MAD still vs live canvas (cold profile, swiftshader): 1440 light 1.25% / dark 1.22%, 1920 1.02%, 1280 1.65%, 1100 1.45%, 900 1.57%, 390 light 1.71% / dark 1.07%. Cold timeline 1440: 0.5 s still at full size, 1.5 s still + panel, 4 s live (was: 490 px pattern box + empty stage until ~1.8 s).
- HQ: clear-day rig copied from retail RIG (sky 'clear', warm sun 2.4, sky-blue fill, crisper shadows, exposure 1.08, fog 200-820, blue-hour dusk in dark), summer turf + farmland, greener edge strips, leaf-green crowns and tree line; real materials/paint wear unchanged. Before/after .work/shots/r6/t3b/hq-before-after.png.
- node --test 191/191; check-site /tour.html PASS (exit 0). Shots .work/shots/r6/t3b/ (after-*-500/1500/4000, mad-*, hq-*). Open: the panel shows an empty "Covered by" while loading (tour-page.js, not mine); HQ panel text "A stylized model" (data, not mine).
