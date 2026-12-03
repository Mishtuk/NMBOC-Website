# W6 review 1: 3D (refine-2 section 8, owner items 14-17)

Art director, branch `w6-3d-build-1` @ `6e15f2c`, server port 4331. Read: W6-build-1, refine-2 8.1-8.6, owner-requests-r2
14-17, jury-r2 calls 4 and 12, CONTEXT hard rules. Shots: headless Chrome (swiftshader) through `demo/tools/qa/cdp.mjs`, Home
and `tour.html` at 1280 x 800 and true 390 x 844 (CDP device metrics), light and dark, plus Tour at 900, reduced motion, and
a `--disable-webgl` run. Zero console errors in every run.

**Verdict: NOT PASS. 3 Blockers (2 from the owner), 5 Should, 4 Nice.**

## What holds (checked, no fix needed)
- HQ is massing only: hall, parapet, wing, one glass band, 3 roof boxes, lot, stripes, trees. No doors, docks, signs, text,
  roads, neighbours, real orientation (yawed 20 deg). Nothing discernible. Hard rule holds. Dark "dusk" reads well.
- Home opens on HQ in both themes at 1280; poster stills match the model (no photo before the model). 20 draw calls.
- Picker: 4 cells, glyphs, 48 px tall, 2 x 2 at 390 (177 x 48 each), one row at 1280; full accessible names.
- Call 4: from HQ on Home, `setPhase(3)` loads Anchor at phase 3. Call 12: HQ has no phases.
- Reduced motion (1280 and 390): `autoRotate` false, Pause hidden. Nothing moves on its own.
- Scroll-zoom works (distance 142 -> 121 after 5 wheel-ups over the canvas). Drag then release starts the glide back
  (`ret` set). Glide still running 8.7 s after release under swiftshader, because `dt` is capped at 0.05 s and swiftshader
  frames are slow; expected 3 s + 2 s on a real GPU. Check it once on a real GPU, no code change asked.
- Tour full width: head one row (h1 + lede left, picker right), canvas plus sticky panel at 1280, 16:10 at 900, no
  horizontal scroll at any width.
- Project-model buttons: "Open the pad building model" sets the picker to Pad, scrolls to the stage, focus moves to the panel title.
- No-WebGL: Home shows the HQ poster, Tour shows the phase photos with the WebGL line. The tour API now exists (bug fixed).

## Fixes

### 1. OWNER, Blocker: make phase changes easy to see ("easier to see the phases between each")
Today a phase change takes about 0.75 s in total (`ENTER .45`, `LEAVE .3`, `STEP .05` in `js/tour/transition.js`), so on
real hardware the pieces pop in and out too fast to follow. Change it to a slower, staged build with a highlight on what is new:
- **Timing** (`transition.js`): `LEAVE = 0.5`, `ENTER = 0.55`, `LEAD = 0.3`, `STEP = 0.14`. Stagger by the **ranks that
  actually change** in this diff, not by the absolute rank: `enterDelay = LEAD + indexAmongChangingRanks * STEP`. This needs
  a new helper `stagger(diff)` that returns the sorted unique ranks of `diff.enter`. Result: 1.1 s with 3 changing groups,
  never more than 1.6 s (cap the delay at `1.6 - ENTER`). Leavers start at once. The building swap (`SWAP_*`) does not change.
- **Leaving pieces**: keep `pose()` ('drop' sinks 1.2 m, 'grow' shrinks, all fade), now over the 0.5 s `LEAVE`.
- **New-piece highlight**: when an entering group's `t` reaches 1, tint it with `--tour-accent` as emissive. Start at
  `emissiveIntensity` .55 in light and .7 in dark, then ease out to 0 over 1.2 s (`easeOut`). One rise and one fall per piece:
  at most 1 change per second, no flashing, so it is well inside the 3 changes per second limit. Reuse the existing `g.hl` /
  `hlTarget` channel in `stage.js` `stepAnim` with its own 1.2 s duration, not `ENTER`. Use one cloned material per
  changing group (not per mesh) and give the shared material back when it reaches 0, so draw calls stay the same at rest.
  The edges of the highlighted group take `--tour-accent` at .8 for the same 1.2 s.
- **On-model label**: inside `.tour-stage` add `<p class="tour-phase-flag" aria-hidden="true"><span class="tour-phase-flag-n">Phase 3</span> · MEP rough-in</p>`
  (the screen-reader text already goes through `.tour-live`). Position: absolute, centred horizontally over the model area
  (on Home at 1100 and up, centred in the part right of the headline panel: `left: calc(var(--stage-shift-px, 0px) + 50%)`,
  with `--stage-shift-px` set from the existing `stageShift()` in `home.js`), `top` = band height + 12 px (it sits just under
  the stepper band from fix 2). Style: `--surface` at 90% with a 1px `--line` border, `.875rem` 600, mono "Phase N", padding
  6px 12px, `max-width: calc(100% - 24px)`, no wrap, ellipsis. It shows when the change starts (opacity 0 to 1 over 200 ms),
  holds until 1.5 s after the last group lands, then fades out over 400 ms. Each new phase press restarts it.
- **Reduced motion**: instant swap (as now), **no highlight** and no edge tint. The label still shows: opacity set to 1 at
  once, hidden again after 4 s or at the next change, with no fade.
- **Tests**: add `node --test` cases for `stagger()` (the delays use the order of the changing ranks, and the total is never
  more than 1.6 s) and for the highlight curve (one peak, never above .7).

### 2. OWNER, Blocker: put the stepper on the model ("higher up on the screen, more on the model")
Today the stepper is under the canvas on Tour (below the fold at 1280 x 800) and in the Seven-phases section on Home (a
whole section below the hero), so the viewer cannot watch the model while changing phases. Move the **one** stepper
(`fieldset.tour-steps`, do not copy it: the radios and the keyboard stay as they are) into a band **on the stage, along its
top edge**. The top edge is chosen because the hotspot card (`.tour-card`) and the walk pad use the bottom edge, and on Home at
1280 the frame's bottom is below the fold.
- **Markup** (`js/tour/ui.js`): inside `.tour-stage`, straight after the canvas:
  ```html
  <div class="tour-band" data-band>
    <fieldset class="tour-steps"><legend class="tour-vh">Phase</legend><div class="tour-rule">…same 7 .tour-step labels…</div></fieldset>
    <p class="tour-band-hq" hidden>Ivyland HQ · as built. Pick a phase to see a store built.</p>
  </div>
  ```
  `.tour-phasebar` keeps only `.tour-prevnext` (Play all phases, Previous, Next, See phase 7) under the stage, and the
  `phasebar` slot on Home then holds only that row. The legend becomes visually hidden, so the band carries no "PHASE" label.
- **CSS** (`tour.css`): `.tour-band { position: absolute; z-index: 5; top: 12px; left: 12px; right: 12px; padding: 4px;
  background: color-mix(in srgb, var(--surface) 88%, transparent); border: 1px solid var(--line); }`, with
  `@supports (backdrop-filter: blur(6px))` adding a 6px blur. Steps: `display: grid; grid-template-columns: repeat(7, minmax(48px, 1fr))`,
  each cell at least 48 x 48. Under 700: `top: 0; left: 0; right: 0`, no side border, padding 2px (7 x 48 = 336 px fits the
  358 px frame at 390), numbers only (`.tour-step-t` hidden, as now under 640). From 700: number plus short name (2 lines at
  most, `.8125rem`), cell height 56. The checked cell keeps the accent fill. `:focus-visible` is the same 3px `--focus` ring
  with `outline-offset: -3px` so the band does not clip it.
- **Tour at 1100 and up**: the band's `left` moves past the tools. Move `.tour-tools` from top-left to **bottom-left** inside
  the stage (`bottom: 12px; left: 12px`). The hotspot card then sits at `bottom: 84px` (above the tools). The walk pad stays
  bottom-right.
- **Home at 1100 and up**: the band starts right of the headline panel: `left: calc(var(--stage-shift-px) + 12px)`
  (set from `stageShift()`, the same variable as fix 1). On Home at 390 and 700-1099 the band spans the frame as above. The
  Seven-phases section keeps its heading, lede and phase panel. Its lede becomes "Pick a phase on the model above and read
  about it here." (writer confirms). Previous/Next and "See phase 7" stay in the section.
- **HQ (both pages)**: the band stays visible (`asBuiltStepper: 'switch'` on Tour too). No step is checked, `.tour-band-hq`
  shows as a one-line caption **below** the steps inside the band, and a press loads Anchor at that phase (call 4,
  now on both pages). On Tour the separate `.tour-asbuilt` note under the stage goes; its text moves to the panel (fix 4).
- **The model makes room**: the band covers about 56 px (phone) or 72 px (desktop) at the top. Add that height in px to the
  framing as a top inset: `stage.setInsets({ top })`, read from `band.offsetHeight` through a ResizeObserver, which shifts
  `orbitPose()` down by half the inset, the same way `stageShift` shifts it sideways.
- **Check**: at 1280 and 390, light and dark, all 7 cells are fully inside the frame, at least 48 x 48, reachable with Tab
  and the arrow keys, there is no horizontal scroll, and the label from fix 1 does not overlap the band.

### 3. Blocker: HQ is cropped and sits low at 390 (Home and Tour)
At 390 the hall's left end is cut off by the frame and the top ~35% of the 4:5 frame is empty sky (shots `p2-home-390-stage`,
`p2-tour-hq-390`). The owner's first view must show the whole model on a phone. In `buildings/hq.js` replace `fitW: 38` with
a fit that covers the hall, wing and lot at every rotation angle: `fitW: 82` (hall diagonal ~75 m plus margin), and give
compact frames a target lifted toward the hall: `targetCompact: rot([0, 3, 10])`. Use it in `stage.js` `orbitPose()` when
the frame aspect is below 1. Accept: at 390 the whole hall stays inside the frame for a full turn, and the model's visual
centre sits between 50% and 58% of the frame height (after fix 2's top inset).

### 4. Should: empty panel on Tour with HQ (1100 and up)
With HQ selected the right column shows only "Ivyland HQ" above ~560 px of nothing (`p2-tour-hq-1280`). Fill it: the title
stays; body (`.tour-desc`) = the HQ note ("Our headquarters in Ivyland, PA. A stylized model, not a plan of the building.",
writer confirms); then a mono label "See a store built" and three `.btn-2` buttons stacked full width: "Anchor store",
"Strip center store", "Pad building". Each sets the picker (same handler as the project-model buttons). Below 1100 the
same block sits in the panel's text column.

### 5. Should: Project-model cards are one drawing repeated 12 times
The anchor group is 12 copies of the same line still. At 390 that is about 1,300 px of identical images. The still is also
cropped: the store's side wings run off both edges, so it reads as loose lines rather than a building. Fix:
- Re-shoot the line stills framed to the building's bounds with an 8% margin (whole store and lot inside the 4:3 frame).
- Shoot each type at 4 azimuths (35, 125, 215, 305 deg): `media/model-line-{a,b,c}-{1..4}-{480,960}.webp`. Cards cycle
  through them in job order, so cards next to each other never repeat.
- Under 640 the card goes horizontal: drawing at 40% width (4:3) on the left, town on the right, card min-height 96 px.
  That roughly halves the scroll. Keep one card per job (owner item 17).

### 6. Should: commit the image-making script
The HQ posters (`model-hq{,-dark}-{480,960,1600}.webp`) and the line stills (`model-line-*`) were made with a script that is
only in the builder's scratch folder. Commit it as `demo/tools/shoot-stills.mjs`: `tour-dev.html` at 960 x 720 through
`tools/qa/cdp.mjs`, posters in light and dark at the Home framing, line stills through `tour.lineArt('#fff')` with sharp
alpha, writing all 3 sizes. Put a one-line usage comment at the top (`node demo/tools/shoot-stills.mjs [posters|lines]`,
server on 4321) and run it to produce fix 5's stills, so anyone can make them again after a model change.

### 7. Should: no-WebGL view still gives drag instructions
With WebGL off, Tour (1280 and 390) still shows "Drag to turn the model. Scroll or pinch to zoom. With the model focused,
arrow keys turn it." above the photo fallback (`nogl-tour-390`). In `index.js`, when the fallback shows, set
`ui.hint.hidden = true`. The picker stays and changes the fallback photos, or it hides if it does nothing without WebGL.

### 8. Should: light-theme HQ looks bleached
In light theme the white hall, white roof and pale sky are nearly the same tone. The massing only reads from its edges
(`home-1280-light`). Give the hall walls the `concrete` material (mid grey) and keep the roof and parapet on `roof`, so wall
and roof separate by tone. Keep the blue wing. Dark theme needs no change.

### 9. Nice: trees read as crystals
White faceted icosahedra read as gems more than trees at 1280. Tint the `tree` material in HQ to a muted green-grey (mix
`--tour-ground` 70% with `#6f8a72` 30%), still flat and faceted, so the "architect's model" look stays.

### 10. Nice: plinth edges cut across the frame
On Tour at 1280 the 140 x 110 plinth's drawn edges cross the canvas as long diagonals (`p2-tour-hq-1280-below`). Shrink it
to 120 x 96 (it still holds the trees), or drop its `--tour-line` edge to .25 opacity.

### 11. Nice: Anchor framing after a phase press on Home is tight
After a press from HQ at 1280, the Anchor store's side wings run off the right edge and the lot fills the bottom
(`p2-home-anchor3`). Check that the Anchor `orbitPose()` on Home uses `stageShift` and its own distance, not one carried
over from HQ. If it was already like this in round 1, leave it.

### 12. Nice: ragged panel line
"…the doors open. We / hand over…" breaks early in the Tour panel at 1280. Add `text-wrap: pretty` to `.tour-desc` and to
the Home `[data-pp-text]`.

## Order for build 2
1, 2 together (they share the band, the label and the stage-shift variable), then 3, 4, 5 + 6 (re-shoot with the committed
script), 7, 8; 9-12 if time allows. Re-shoot Home and Tour at 1280 and true 390, light and dark, with motion on and with
reduce, plus one recording of a 2 -> 3 phase change on a real GPU, to show the staged build.
