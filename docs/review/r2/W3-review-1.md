# W3 review 1: image system (refine-2 section 4, owner items 1-5), commit 38bdabf

**Verdict: FIX** (no blockers; two Should items stop it meeting the owner's "get rid of the numbers in general").

## Verified myself
- `node demo/tools/qa/r2w3.mjs .work/shots/rvw3r1`: all passed. Loop 6.15 s then 6.50 s, keeps playing under the pointer; hover slot rests at 1.06, never moves alone, first change 1.47 s then 2.5 s, 0.9 s fade, back to image 1 on leave; Projects card 2.51 s steps, 0.9 s fade; reduced motion: no advance, no zoom, Pause hidden, no running animations; touch: cluster always shown; first load `/` 1280 + 390 and `/tour.html`: poster never paints, panel shows only the job photo.
- Own CDP pass, 15 pages x 1280/390: **0 console errors**; no infinite CSS animations; no "n / N" text in any page body at rest; every visible loop slot has a 3-button cluster at **right 16 / bottom 16, 144 px wide** (Home panel + career teaser, Retail, Maintenance, Request service, Careers apply, Tour panel). Same position everywhere: owner's "jumbled in different positions" is fixed.
- Keyboard (Retail head): Tab order vp > Previous > Pause > Next; each is `:focus-visible` with a 3 px white outline inside the cell, cluster `clip-path: inset(0)` while focused. Names "Previous photo" / "Pause slideshow" / "Next photo"; Enter toggles to "Play slideshow" and the loop stays still after blur (8 s, no change).
- First frames (rAF, cache off) on `/careers.html`, `/retail-build-outs.html`, `/facility-maintenance.html`, `/request-service.html` at 1280 + 390: each image appears once and never swaps or disappears. No flash.
- Grep built pages + JS: no `.slides-count`, `countText` or bar markup (the `slides-bar` hits in tour.html are the `slides-bare` class).
- Art-director glance (`.work/shots/rvw3r1/*-hover.jpg`, `*-touch.jpg`, light + dark, 1280 + 390): the cluster is one quiet navy block with even 1 px separators, same corner on every page, reads well in both themes. Hover zoom-out is subtle and clipped by the frame. Coherent.

## Deviation rulings
1. **clip-path instead of opacity: accepted.** Buttons stay in the tab order and accessibility tree, `:focus-within` unclips (verified above), clipped buttons cannot be clicked blind. Keep.
2. **Construction rows of 3 as hover: accepted** (same pattern as Retail / Maintenance; 4.2 omitted them).
3. **Hover slots keep arrow keys, no drag: accepted.**
4. **Projects cycle repeats while hovered: accepted. Caption "Phase N of 7 · name": rejected**, see fix 1. To the owner it is another "number out of number".
5. **Home poster = `model-hq` still: accepted** (it is hidden with JS anyway; matches owner item 15).

Manual (350 ms) and leave (400 ms) fades are under 600 ms by spec 4.1 (visitor-triggered, not crossfades between auto images). Accepted.

## Fixes
1. **Should: drop "of 7" from Projects captions.** `demo/public/js/projects-core.js:46` and `demo/public/js/viewer-core.js:18`: `phaseLine = (n, total, name) => \`Phase ${n}${name ? \` · ${name}\` : ''}\`` (keep the signature). Update the expectations in `demo/tests/projects-hover.test.mjs` and `demo/tests/viewer-core.test.mjs` ("Phase 2 · Structure and framing"). Seen on a hovered card in `.work/shots/rvw3r1/projects-hover.png`: "Phase 6 of 7 · Opening day".
2. **Should: no visible "n of N" in the photo viewer.** `demo/public/js/viewer.js:122` writes `"3 of 12"` into the caption. Make that span `visually-hidden` (the site's existing sr-only class) so screen readers keep the position, or delete the line if the prev/next buttons already say it. Nothing visible may read "number of number" (spec 4.1 "removed everywhere").
3. **Nice: the canvas fade-in never runs.** `stage-boot.js:31` sets `data-state="3d"` in the same task the canvas is inserted, so the canvas starts at opacity 1 (r2w3 logs "mid-fade frames: 0"): a hard cut from sky to model, not a fade. In `site.css` after line 420 add `@media (prefers-reduced-motion: no-preference) { @starting-style { [data-state="3d"] .stage-root canvas { opacity: 0; } } }`. Re-run r2w3 and expect mid-fade frames > 0.
4. **Nice (lead to decide, outside W3 slots): "Showing 16 of 135 photos" on Projects** (`projects-core.js:16`) is also "number of number". Suggest "16 photos" (or "135 photos" when unfiltered).

Not checked: W5 slots (news cards, "What do you need today?", brand viewer, job related cards), still pending per the build report.

## Lead ruling (Desktop)
- "Showing 16 of 135 photos" on Projects: owner said "get rid of the numbers in general". Make it visually hidden
  (keep it as the polite live status for screen readers); the "Show more" button stays as the visible control.
