# W6 review 2: 3D, after fix 1 (`495efe0`)

Art director, branch `w6-3d-build-1`, server on port 4331. Shots in headless Chrome (swiftshader) through
`demo/tools/qa/cdp.mjs`. Pages: Home and `tour.html` at 1280 x 800 and true 390 x 844, light and dark. Also checked:
reduced motion, a keyboard pass on the band, `--disable-webgl` runs, Retail build-outs and the Project models section.
A glow probe put the newly added phase-3 pieces at their highest glow and compared that frame with a frame where the glow
is off. Results: `node --test` 95 pass, 0 console errors, no horizontal scroll at any width.

**Verdict: NOT PASS. 2 Blockers, 1 Should, 4 Nice.** Both Blockers are small and local; everything else from review 1 is fixed.

## Review 1 items
| # | Status | Evidence |
|---|---|---|
| 1 OWNER, staged build | **Partly done**: timing, stagger, label and reduced motion all work. The glow reads in dark theme but **not in light theme** (fix 1 below). | The label "Phase 3 · MEP rough-in" shows under the band during the change and is gone by 12 s. Under reduced motion it shows at once with no fade and is hidden again by 4.6 s. Dark theme, highest glow: the ducts and rooftop units turn clearly pale blue. Light theme: the frame at highest glow and the frame with no glow look almost the same. |
| 2 OWNER, stepper on the model | **Done**, apart from the focus ring (fix 2 below). The 90% solid surface reads well over the model in both themes, so it is accepted instead of blur (DESIGN 9). | The band sits inside the stage on Home and Tour at 1280 and at 390. Cells are 95-118 x 56 at 1280 and 51 x 48 at 390. On Home it starts to the right of the headline panel. With HQ shown, no step is selected, the caption shows, and pressing 04 loads Anchor at phase 4. Arrow keys move between phases (06 -> 07). The Tour tools now sit bottom-left. |
| 3 HQ framing at 390 | Done | The whole hall and lot are inside the frame on Home and Tour, roughly centred under the band. |
| 4 Empty HQ panel on Tour | Done | The panel shows the note, "See a store built" and three full-width buttons. |
| 5 Project-model cards | Done | Each store is framed whole and cards cycle through 4 views. Under 640 the cards are horizontal. Two leftovers are listed as Nice 5 and 6. |
| 6 Stills script | Done | `demo/tools/shoot-stills.mjs` is committed with a usage line. |
| 7 No-WebGL hint | Done | The hint is hidden. The band moves under the page content as a plain row of 7 cells, 48 px tall, and still switches the phase photos. |
| 8-12 | Done | The hall has concrete walls, the trees are a foliage tone, the plinth is 120 x 96, and the panel text uses `text-wrap: pretty`. Item 11: after waiting 12 s, Anchor on Home is framed as the builder said. |

Checked again with no change: the HQ still shows massing only (no doors, signs or text, and it is yawed). Reduced motion:
no auto-rotate and no glow. Scroll-zoom works (distance 138 -> 108). Choosing Pad from Project models scrolls to the stage.

## Fixes

### 1. Blocker (OWNER 1): the new-piece highlight does not show in light theme
In light theme the accent is a dark navy (`#2f5a94`). Adding it as emissive light to white walls makes no visible change,
because the walls are already at full brightness. Adding it to navy steel and ducts barely changes them either. The light
theme is the default theme, so most visitors never see what is new in a phase. Fix in `stage.js` `applyGroup` / `applyEmissive`:
- **Light theme**: tint the colour itself instead of adding light. While `gk > 0`, set
  `m.color = base.clone().lerp(GLOW_LIGHT, 0.6 * gk)`. `GLOW_LIGHT` is a new palette colour `--tour-glow`: in light theme,
  `color-mix(in srgb, var(--tour-accent) 55%, #6fa8ff)` (about `#4a7fc9`). This turns white pieces mid-blue and lifts navy
  pieces to mid-blue, so both read. Keep the base colour on the group (`g.baseColor`) and restore it when `gk` reaches 0.
- **Dark theme**: no change. The additive emissive already reads.
- Edges in both themes: the accent at .8, as now.
- **Acceptance**: in a light-theme frame at highest glow (the same probe: phase-3 groups with `glowS = GLOW_RISE`), the
  new pieces differ clearly from the frame with no glow (ΔE76 of at least 15 averaged over the pixels of those pieces). There
  is still one rise and one fall per piece, and nothing under reduced motion.

### 2. Blocker: the focused band cell has no visible focus ring
`.tour-band .tour-step:has(input:focus-visible) { outline: 3px solid var(--focus); outline-offset: -3px }` draws the
ring inside the cell. In light theme `--focus` is the same colour as `--accent`, and the selected cell is filled with
`--accent`. With radios, focus usually sits on the selected cell, so the ring disappears (`kbd-focus`: cell 07 focused,
no ring). This fails WCAG 2.4.7, which hard rule 6 requires. Fix in `tour.css`: put a two-colour inner ring on the
focused cell:
`.tour-band .tour-step:has(input:focus-visible) { outline: 0; box-shadow: inset 0 0 0 2px var(--surface), inset 0 0 0 5px var(--focus); }`
plus `.tour-band .tour-step:has(input:checked:focus-visible) { box-shadow: inset 0 0 0 3px var(--accent-ink), inset 0 0 0 5px var(--accent); }`.
Check by tabbing to the selected cell in both themes and on all 10 palettes (`nmboc-scheme`).

### 3. Should: the no-WebGL view still tells people to use the model
When WebGL is off the band moves under the page content, but the Home lede still says "Pick a phase on the model above
and read about it here." and the HQ caption still says "Pick a phase to see a store built." The lede is wrong when there is
no model. In `home.js`, when the fallback is shown, set the lede to "Pick a phase and read about it here." and hide
`.tour-band-hq` when it is flat. Do the same in `tour-page.js` for the caption.

### 4. Nice: Home band sits 12 px above the headline panel
At 1100 px and wider, the band's top is `12px` but the panel's top is `var(--s-4)`, so the two top edges do not line up
(`home-1280-light`). On Home only: `.stage-root .tour-band { top: var(--s-4); }`.

### 5. Nice: the cards' 4 views repeat down each column
At 4 columns, card `i` uses view `i % 4`, so every column shows the same view all the way down. Use
`(i + Math.floor(i / 4)) % 4` so the views step diagonally.

### 6. Nice: the Pad line still is clipped
`model-line-c-*`: a neighbouring box and the curb lines run off the top-left edge, and the pad building is small in the
frame. Frame it to the pad's own pieces (building, drive-through lane and the lot in front of it), as was done for Anchor,
then re-shoot with `shoot-stills.mjs lines`.

### 7. Nice: wide gap in the label
"Phase&nbsp;&nbsp;3" looks like it has a double space because a mono word sits next to body text. Put only the number in the
mono span (`Phase <span class="tour-phase-flag-n">3</span> · MEP rough-in`), or drop the mono font from the label.

## Not verified here
- How the 3D view on the service pages (opt-in, "Turn on 3D view") looks with the band.
- The staged timing on a real GPU. Swiftshader runs at about 5 fps with `dt` capped, so every timing above is stretched.
  One real-GPU recording of a 2 -> 3 change would still settle it.
