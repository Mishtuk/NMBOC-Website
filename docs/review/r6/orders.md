# Round 6 work orders (boss, 2026-12-07)

Task: ship owner requests T1-T7 from `brief.md` without breaking the realism, motion or privacy rules. Every agent also
follows `brief.md` "Rules (all agents)": tests, check-site, shots at 390 and 1440, a log line, no commit.
Partners: the **advisor** (Sonnet/high) does one short read-only pass on the plan before the build, about 10 lines back.
The **mediator** (Sonnet/medium) is called only if a build and the designer's spec disagree. Neither edits files.

## Run order
- **Wave 0:** the designer writes one spec covering T1, T5, T6 and T7 (`docs/review/r6/spec.md`). The advisor reads it
  together with this file (one pass) before Wave 1 starts.
- **Wave 1 (parallel, no shared files):** O1 (T1 tour layout), O2 (T2+T3 3D), O3 (T5 Home jobs).
- **Wave 2:** O4 (T6) starts after O3 lands, because both edit `index.html` and `site.css`.
- **Wave 3:** O5 (T7) runs last. It inherits `site.css` once O4 is done.
- **Wave 4:** O6 (T4 store models) starts after O2 lands (they share building files) and after the store-reference
  spec is in `docs/research/store-refs/`.

## O0 Design spec (Wave 0)
- Agent: designer, Opus/high. This is the detail-critical layout call; one pass covers all four specs.
- May write only: `docs/review/r6/spec.md`. Read-only for everything else.
- Done when: each of T1, T5, T6 and T7 has a short spec at 1440, 1100 and 390 giving sizes in px or rem, column use,
  the button set and order, and what it reuses from DESIGN.md. The T1 spec places the stepper, info panel, controls
  and building switcher with no empty column. The T7 spec lists the button variants (primary, secondary, icon) with
  height, padding and gap.
- Out of scope: code, 3D look (O2), new copy beyond the T1 hint line and the T6 placeholders.

## O1 T1 Tour layout (Wave 1)
- Agent: coder, Sonnet/high, building from spec.md T1. Advisor: yes (risk: no-JS fallback, compact service-page stage,
  focus order). Mediator: only if the spec cannot be built inside these files.
- Files: `demo/src/pages/tour.html`, `demo/public/css/tour.css`, `demo/public/js/tour/ui.js` (markup, grouping and
  classes only), `demo/public/js/tour-page.js` (placement only), and `demo/public/data/tour.json` (the `ui.hint*`
  strings only). `site.css` tour rules (lines 398-405, 565-591) are read-only: override them in `tour.css`, which
  loads after `site.css` on this page.
- Done when, at 1440x900:
  - The stepper (`.tour-band .tour-rule`) is at most 600 px wide (today about 870 px at 1538).
  - No empty page column: the stage plus the panel fill the content width. No gap wider than 48 px to the right of the
    panel. The panel has no blank block taller than 120 px.
  - Play all, Previous, Next and the drag hint sit in one row of at most 1 line under or over the stage (not an
    80 px stacked column). Every button is 44 px or taller and uses the spec's button style.
  - The building switcher is docked to an edge of the stage or panel and no longer floats mid-stage.
  - The walk hint names the on-screen buttons and mouse or touch, not only arrow keys or WASD.
  - At 390: no sideways overflow, and the tap order is unchanged.
  - Service pages that use the compact stage (`still.js`) look the same as before (shot of one service page).
  - `node --test` passes. check-site passes on `/tour.html` and one service page.
- Out of scope: `stage.js`, `theme.js`, building files and lighting (O2); Home; `site.css`; new features.

## O2 T2 + T3 Vibrant buildings and no first-load swap (one 3D owner, Wave 1)
- Agent: tour-builder, Opus/medium. Advisor: yes. One read-only pass on the lighting plan against the realism floor
  (HQ/A/B/C passed at 8.0-8.1) and on the T3 fix. No mediator (no designer hand-off).
- Files: `demo/public/js/tour/{stage,theme,real,kit,transition}.js`, `demo/public/js/tour/buildings/*`,
  `demo/public/js/hero.js`, `demo/public/js/hero-mode.js`, `demo/public/css/hero.css`, the `--tour-*` lines of
  `demo/public/css/palettes.css`, and `demo/src/partials/blueprint-a.html` (regenerated only). Also
  `demo/public/media/model-*` (regenerated), `demo/tools/{blueprint,shoot-models,shoot-stills}.mjs`, and one new
  test in `demo/tests/`.
  - Do NOT edit `index.html`: keep the still's file names. If a markup change is unavoidable, report the exact line;
    the boss schedules it after O4.
- **T3 root cause (Home hero).** The first paint is not drawn by the 3D model, and it no longer matches what the
  model draws next.
  - Scroll mode (desktop, motion on): the first paint is the SVG blueprint `src/partials/blueprint-a.html`, placed
    at `index.html:27` and shown by `hero.css:151`. The 3D canvas then crossfades over it in 0.6 s
    (`hero.css:250-251`, set at `hero.js:227` after `drawn`, `hero.js:329`). At phi 0 the canvas shows the live ghost
    edges and the grid (`stage.js:604-611`, `PROG_GHOST` at `stage.js:127`).
    - `tools/blueprint.mjs` built that SVG on 12-05. The Anchor store and kit changed on 12-07 (`anchor.js`, `kit.js`,
      `site.js`, `common.js`, `retail.js`), so the line drawing visibly changes into a different "exoskeleton".
  - Tap mode (reduced motion, short or phone screens): the first paint is `media/model-a-6` (`index.html:28`, hidden
    only in scroll mode at `hero.css:152`).
    - `shoot-models.mjs` shot that still through `tour-dev` `mountTour`, which uses the realistic look (`photo: true`,
      `index.js:98`), the tour camera and a 4:3 frame.
    - The hero `Stage` uses the drawn look (`photo: false`, `hero.js:206`) with `cameraAt(6)`, `HERO_K` and the
      `shift` offset, so the look, camera and lighting all swap.
    - In dark mode the still is also shown as an inverted negative (`hero.css:44-45`).
  - Tour page: the first canvas frame is posed in place, with no animation (`index.js:104-106`; `setBuilding` with no
    current building is instant at `stage.js:326`). Verify it; change it only if a measurement shows a swap.
- **Fix direction.**
  - Do T2 first. Then regenerate everything from the final model: `node tools/blueprint.mjs`, and a tap-mode still
    shot from the hero's own `Stage` (drawn look, `cameraAt(6)`, `HERO_K`, the hero aspect) instead of the tour mount.
  - Use a real dark still instead of the invert filter. Choose it before first paint, from `hero-mode.js` or CSS.
  - Add one test that fails when the blueprint or the hero stills are older than the model sources. For example,
    `blueprint.mjs` writes a hash of the source files into the partial and the test recomputes it.
- Done when:
  - **T2:** a clear-day blue sky, a warmer key light, greener grass and trees, storefront colour and glass that
    reflects the sky. This applies on `/tour.html` (realistic look) and on the Home hero (drawn look) in light and
    dark. A/B/C/HQ still read as real (one art-director-style self-check against the realism notes). No strobe; the
    reduced-motion behaviour is unchanged.
  - **T3:** the first painted frame equals the settled frame, measured.
    - Pages and states: Home at 1440x900 in scroll mode, Home at 390x844 in tap mode (reduced motion), and Home in dark
      mode. Also `/tour.html`, `/tour.html#b=B&p=2` and `/tour.html?phase=3` with reduced motion.
    - Measure: capture the stage at first paint and again after 3 s with no input, then compare pixel by pixel. The
      mean absolute difference must be 2% or less, and building, phase, camera and lighting must be the same.
  - The new test passes, `node --test` passes, and `tools/qa/flicker.mjs` shows no regression.
- Out of scope: tour layout and UI (O1), `index.html`, new buildings or store models (O6), new features.

## O3 T5 Home "Latest jobs" (Wave 1)
- Agent: coder, Sonnet/high, from spec.md T5. Advisor: no (small, contained). Mediator: if the stagger fights the spec.
- Files: `demo/src/pages/index.html` (the `#job-log` section only, lines 124-129), the `.jobcards` / `.jobcard` block
  of `demo/public/css/site.css` (about lines 1318-1330; scope new rules to `#job-log`), and `renderJobCards` in
  `demo/tools/fill-photos.mjs` if the markup must change.
  - `[[jobcards n=4]]` on `tour.html` must look the same (O1 owns that page, so do not edit it).
- Done when, at 1440:
  - Each card is at most 360 px wide, half the size of today's 2-up cards.
  - The cards are offset and staggered across the 12-column grid (vertical offsets and uneven columns, left-weighted,
    not centred). No two adjacent cards share a top edge.
  - At 390: a single clean column with no overflow.
  - The `/tour.html` Recent projects section is unchanged (before and after shot).
  - `node --test` (including `fill-photos.test.mjs`) passes, and check-site passes on `/`.
- Out of scope: the hero (O2), the career section (O4), copy, the job data.

## O4 T6 Home career sizing and Careers page depth (Wave 2, after O3)
- Agent: coder, Sonnet/high, from spec.md T6. Writer pairing is not needed: the placeholders are the designer's.
  Advisor: yes (risk: invented pay, benefits or roles). Mediator: if needed.
- Files: `demo/src/pages/index.html` (the career section only, lines 157-166), `demo/src/pages/careers.html`, the
  careers block of `demo/public/css/site.css` (about lines 856-925, plus new Home-career rules), and
  `demo/public/js/careers.js` only if a new block needs it.
- Done when:
  - The Home career photo is at most 40% of the content width at 1440 and no taller than its text column.
  - The Careers page gains at least 2 new blocks with more to look at (for example a day-in-the-field photo strip and
    a "how hiring works" steps block). Every fact comes from CONTEXT.md or the existing careers research. Anything the
    owner must supply is a visible `[Owner: ...]` placeholder.
  - No pay, benefits or roles that CONTEXT.md does not hold.
  - check-site passes on `/` and `/careers.html`, and `node --test` passes.
- Out of scope: the jobs section (O3), buttons site-wide (O5), the forms and apply logic.

## O5 T7 Rest of the site: buttons (Wave 3, last)
- Agent: coder, Sonnet/high, from spec.md T7. Advisor: no. Mediator: if needed.
- Files: the `.btn*` / `.actions` / `.hbtns` rules of `demo/public/css/site.css` (lines 90-99 and 218-222),
  `demo/src/partials/*`, and `demo/src/pages/*` except `tour.html`, `index.html` and `careers.html`.
  - Tour buttons (`.tour-btn`) belong to O1. Follow up there if they differ from the new style.
- Done when:
  - One button system at every width: the same height (44 px or more), padding and radius. A row of buttons never
    wraps one button alone at 390.
  - check-site passes on every page touched, and `node --test` passes.
- Out of scope: layout rewrites, new pages, copy changes.

## O6 T4 Per-store models: placeholder (Wave 4)
- Agent: tour-builder, Opus/medium. Advisor: yes (reference-only rule D24: Google imagery is never shipped).
- Starts only after the reference spec in `docs/research/store-refs/` is final and O2 has landed.
- Files: new or changed `demo/public/js/tour/buildings/*` for the specified stores, plus their wiring in `stage.js`
  and `tour.json`. The boss fills in the exact list from the spec.
- Done when: each model matches its spec's checklist (the method of `docs/research/hq-roof-spec.md`), first frame
  equals settled frame (the O2 test), and realism self-check is at least 8.0.
- Out of scope: the tour layout, other stores.
