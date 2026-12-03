# Art direction 4: re-score after fix round 3

Shots in `.work/shots/final/` were re-shot at 1280 light for retail-build-outs, request-service, about and careers, and at 390
for tour and projects. I also looked at index-1280-light and index-390-light. Each item is checked against the R1-R8 list in
`art-direction-3.md`. Where a still shot cannot show the result, I checked the markup or CSS instead.

## Score: 4.5 / 5 (AD3 was 4.3)

All four layout-slack items are fixed, and so are all four finish items. Every page now follows one grid system. The remaining
issues are small. None is a blocker.

## AD3 items: status

| AD3 | Status |
|---|---|
| R1. Retail head + nav | **Mostly fixed.** It now uses the `.menu-2` grid with a sticky left jump list (retail-build-outs.html:77-78). The head CTA sits on the photo's baseline next to "Turn on 3D view". About 200px of empty space is still left between the lede and the CTA in the left column (see 1 below). The 1280 shot covers only the first screen, so I could not check the space before the closer. |
| R2. Request service form | **Fixed.** The form is the left 3fr column from the gutter, "Have this ready" is the right aside, and "In an emergency" spans the full width in 2 columns. |
| R3. About "Where we work" | **Fixed.** The text and map are on the left and the HQ photo is on the right at matching height, with its caption below. No dead space. |
| R4. Careers FAQ | **Fixed.** It uses a label column plus a list that runs to the right gutter, matching "Why work here". |
| R5. Tour phase copy | **Fixed.** At 390, phases 4 and 6 now run 3 lines, the same as the others. |
| R6. Tour controls 390 | **Fixed.** "Play all phases" spans row 1, with Previous and Next on row 2. This is the reverse of the suggested order, but it is clean. |
| R7. Projects 390 + captions | **Fixed.** The filters wrap onto 2 rows with nothing clipped. "Close‑in" and "Rough‑in" use U+2011 in projects.html. |
| R8. Bid legend rule | **Fixed** (site.css:678, `.step legend` padding-right `--s-3`). |

## Per page

| Page | AD3 | AD4 | One line |
|---|---|---|---|
| Home | 4.6 | 4.6 | Unchanged and still strong at both widths. |
| Virtual tour | 4.4 | 4.6 | The phase copy is even and the 390 controls are tidy. |
| Retail build-outs | 3.9 | 4.4 | The sticky jump list and ruled rows work. The head's left column still has a gap. |
| Commercial construction | 4.3 | 4.3 | Not re-shot. |
| Facility maintenance | 4.2 | 4.2 | Not re-shot. |
| National accounts | 4.2 | 4.2 | Not re-shot. |
| Projects | 4.4 | 4.6 | The 390 filters wrap and the captions no longer break. |
| Request service | 4.3 | 4.6 | The form and aside composition is now right. The FAQ is the one column left that does not align. |
| Request a bid | 4.2 | 4.4 | The legend rule is clear of the heading. |
| About | 4.2 | 4.6 | "Where we work" is now a strong pair. |
| Careers | 4.2 | 4.5 | The FAQ grid is fixed. The form column is long beside a short photo. |
| About this concept | 4.1 | 4.1 | Not re-shot. |
| Privacy note | 4.1 | 4.1 | Not re-shot. |
| 404 | 4.2 | 4.2 | Not re-shot. |

## Remaining (ranked)

1. **Retail head left-column gap (1280). Should.** The lede ends around y≈250 and the CTA sits at y≈470. **Fix:** move
   "Request a bid" up under the lede (remove the left column's `align-self:end`/`margin-top:auto`) and keep "Turn on 3D view"
   under the photo, or add the head's short facts row (the same pattern as the careers meta row) between the lede and the CTA
   to fill the space.
2. **Request service FAQ (1280). Should.** "Questions about service" is a centred 40rem column (x≈250-750) under a form that is
   left-aligned at the gutter. **Fix:** use the careers FAQ pattern (a `14rem minmax(0,1fr)` grid, with the list running to the
   right gutter), or at least `margin-inline:0` so it starts at the gutter like the form.
3. **Careers photo vs form length (1280). Nice.** The photo is sticky, so it looks fine while scrolling. Static captures still
   show about 900px of empty right column. **Fix:** none needed for live use. If it bothers you in screenshots, move "Why work
   here" bullets into that right column under the photo.
4. **Retail closer spacing. Nice. Not verified.** The 1280 retail shot covers only the first screen. **Fix:** re-shoot it full-page
   to confirm the space before the closer is `--s-6`.
5. **Pages not re-shot (construction, maintenance, national, features, privacy, 404). Nice.** **Fix:** re-shoot them
   full-page at 1280 and 390 in a final pass, to confirm the shared CSS changes (legend, FAQ grid) did not shift them.
