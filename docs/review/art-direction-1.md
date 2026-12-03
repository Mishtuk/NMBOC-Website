# Art direction 1: slice 2 (Home, Tour)

Shots: `.work/shots/s2/` home-1280-light/dark, home-390-light, tour-1280-light, tour-390-light, home-1280-reduce,
home-1280-nowebgl. Judged against DESIGN.md sections 1, 3, 5-9 and DECISIONS.md D16.

## Score: 3.5 / 5

| Item | Score | Note |
|---|---|---|
| $5k national-contractor look, not template | 3.5 | Palette, type, crop marks and dimension rules are right and calm. The 3D model is the weak link: pale, cropped, small. |
| Main action one tap away | 4.5 | Three doors in header, hero, closer and phone bar; 911 line first. |
| 3D tour as centrepiece, works at 390 | 3 | Tour works and controls are clear, but it reads as a viewer, not the site's main event; thin below the canvas. |
| Kit floor | 4 | No horizontal scroll seen, targets look 48px, no "The" headings. Footer gap and phone-bar label wrap need fixing. |

## Top strengths
1. Harbor Navy is restrained and reads as a national B2B contractor; no purple, one accent, dark mode is black-navy, not violet.
2. The drafting language (crop marks, dimension-rule h2s, phase numerals, tick stepper) holds across sections and in both themes.
3. Stepper to phase panel (numeral, name, real phase photo, "Covered by") is the D16 idea working; reduce and no-WebGL states keep the full layout.

## Revision list (ranked)

1. **Home, 1280, blocker.** Model is the hero but the store is pushed right, cut off at the top-right and pale. Over half the
   stage is behind the panel. **Fix:** offset the camera target so the anchor store's front sits centred in the visible area
   right of the panel (shift target left by about half the panel width in world space, or set `camera.setViewOffset` by the
   panel width), and dolly in about 20% so the store's full roofline and storefront fill about 60% of that area, with the lot as foreground.
2. **Home + Tour, all, blocker.** Model reads as flat white clay on a grey ground; in dark the building is navy on navy and
   nearly disappears. "The website is the 3D model" fails at a glance. **Fix:** raise value contrast between `--tour-wall`,
   `--tour-ground` and `--tour-sky` (light: ground about 15% darker than now; dark: wall at least `#4A5466`); draw building
   edges in `--tour-line` (edges geometry, 1px); put `--tour-accent` on the storefront band and canopy so one accent marks the
   store; add a soft baked contact shadow under the building and cars (3D material, not UI shadow; allowed).
3. **Tour, 1280 and 390, blocker.** A numbered hotspot dot shows at phase 1. DESIGN §8: hotspots are phase 7 only.
   **Fix:** render hotspots only when phase === 7; check the same rule on Home.
4. **Tour, 1280, blocker.** Below the canvas the page goes empty: right column ends after the photo (about 200px blank beside the
   stepper), no hotspot card, then a lone "Like what you see?" closer. Not "complete-looking" for the centrepiece page.
   **Fix:** give the side panel the full phase content from DESIGN §6 (Covered by links, "What happens in this phase" list
   from COPY) and, at phase 7, the hotspot list + card; below the stepper add a 7-column phase index (numeral, name, one
   line each, clicking jumps the stepper) on `--bg2` before the closer. Words from COPY only; if COPY lacks them, writer adds them first.
5. **Home + Tour, 1280, should.** Empty light strip under the footer (about 100px at the page end) and no copyright line,
   while 390 shows "© 2026 National Maintenance & Build Out Company, LLC". **Fix:** show the copyright row at all widths
   inside the footer band; remove whatever bottom padding (likely the phone-bar spacer) applies above 1100.
6. **Home, 1280, should.** Hero panel (see ruling 1) has about 130px of dead space under the actions. **Fix:** keep the
   full-height panel but cap its width at 30rem and set `justify-content:space-between`, moving the emergency line to the
   panel's foot, so the panel is full, not padded.
7. **All pages, 390, should.** Phone action bar labels wrap ("Request / service", "Request a / bid"). **Fix:** shorten the
   bar labels to "Service" / "Bid" with full `aria-label`s, or drop to `--step--1` and 4px side padding so each fits one line.
8. **Home, 390, should.** Stage shows a small store floating in a lot with a large empty sky. **Fix:** compact camera at
   <640 frames the store front-on and about 70% of width (closer dolly, lower elevation).
9. **Home, 1280, nowebgl, should.** Poster crops a half store sign ("ton WOW!"), which reads as a mistake. **Fix:** set the
   poster's `object-position` so the sign is whole or fully out of frame, or use the phase-6 photo that shows the full front.
10. **Tour, 1280, should.** "Pause rotation" sits in the stepper row, away from the moving thing. **Fix:** see ruling 2: move
    Pause rotation into the on-canvas toolbar after Reset view.
11. **Home, 1280, nice.** Brands grid is 4 columns of plain text with a half row; long, flat section. **Fix:** 5 columns at
    >=1100 (27 names fills better: 6 rows with 3 empty cells), or label-style caps for names to match the drafting type.
12. **Home, 1280, nice.** Every section from Phases to Careers starts with the same left-aligned dim rule + h2 + muted lede;
    rhythm is even. **Fix:** let the Facts band h2 sit centred above the four numerals with the numerals at `--numeral`
    size, so one section breaks the pattern.

## Rulings on coder conflicts

**(1) Home headline panel spans the stage height on the left. Keep.** It still meets D16 (solid panel, no text on canvas,
never overlaps at 200% since the stack switch is by width) and it passes the kit h1 check. Conditions: items 1 and 6 above
(camera framed to the visible area right of the panel; no dead space in the panel). DESIGN §8 should be updated to say
"panel on the left, full stage height" so the spec matches the build.

**(2) Tour toolbar order differs from DESIGN §8. Keep, with one change.** View controls (Orbit/Walk, zoom, Reset view) on
the canvas and phase controls (Play all, Prev/Next) under the stepper groups them by what they control, which is clearer
than the spec's single row. Change: Pause rotation is a view control and the WCAG 2.2.2 control for the moving canvas, so
it moves onto the on-canvas toolbar (item 10). Update DESIGN §8 to the new order.
