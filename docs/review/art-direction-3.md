# Art direction 3: re-score after the AD2 fix round

Shots: `.work/shots/final/` (14 pages at 1280 light; index, tour, request-service, careers and projects at 1280 dark;
index, tour, request-service, careers and projects at 390, plus the other pages at 390) and
`.work/shots/final2/index-*-nowebgl*.png`. Checked against `art-direction-2.md`. CSS was checked where a still shot cannot
show the result (sticky, building id).

## Score: 4.3 / 5 (AD2 was 4.0)

All three blockers are fixed and nothing looks broken any more. The site now reads as one system at every width. It still
falls short of 4.5 because of layout slack on four pages (Retail head, Request service form, About "Where we work", Careers
FAQ) and some small finishing issues at 390.

| Page | AD2 | AD3 | One line |
|---|---|---|---|
| Home | 4.4 | 4.6 | The hero panel follows its content, the 390 stepper is clean, and the closer and footer are now split by a rule. Dark mode holds up. |
| Virtual tour | 4.2 | 4.4 | The phase-1 camera now fills the canvas and the 390 stepper fits. Phase index 4 and 6 are still one-liners. The 390 buttons sit 2 + 1. |
| Retail build-outs | 3.4 | 3.9 | It now has full-width ruled rows with a label column and numeral phases. The head has about 200px of dead space under the button, the jump list is still a horizontal row, and there is about 150px of air before the closer. |
| Commercial construction | 4.2 | 4.3 | It mounts building C (`data-building="C"`), so it shows one building. There is about 100px of slack between the head panel and the lead. |
| Facility maintenance | 4.1 | 4.2 | Unchanged apart from the closer/footer rule. |
| National accounts | 4.1 | 4.2 | Unchanged apart from the closer/footer rule. |
| Projects | 4.0 | 4.4 | It shows 16 of 56 with "Show all", the log follows the first 8 at both widths, and the wider gap clears the crop marks. At 390 the filter row is clipped ("Mai"). Captions break "ROUGH-/IN". |
| Request service | 3.9 | 4.3 | The phase-7 photo fills the head band in both themes. The form is a narrow centred column (x≈250-750 of 1000) that lines up with nothing above it. |
| Request a bid | 4.0 | 4.2 | Review is now an unnumbered check, which is consistent. The "Step 1 of 4: Project" legend rule runs into the word "Project". |
| About | 3.6 | 4.2 | It has the HQ photo, the mark as `.sig`, and aligned "Where to meet us" columns. In "Where we work" a small map box floats top right with about 200px empty under it. |
| Careers | 3.7 | 4.2 | It uses a new crew photo, which is sticky (site.css:732), and the ledger is strong. The FAQ uses 3/4 of the width and leaves the right quarter bare. |
| About this concept | 3.3 | 4.1 | The collision is gone. It is a long, calm page. The "Facts to confirm" list sits in a half-width column under a full-width rule. |
| Privacy note | 3.6 | 4.1 | The "Where to next?" closer has a heading now. The 62ch column is fine. |
| 404 | 3.0 | 4.2 | The mark is sized only in main, and the header logo is normal. |

## AD2 items: status

| AD2 | Status |
|---|---|
| 1. 404 mark selector | **Fixed.** The header and footer marks are normal size. |
| 2. About this concept body class | **Fixed.** There is no stray rule or gap above the header. |
| 3. Home + Tour 390 stepper | **Fixed.** Seven cells fit with no clipping, the end ticks are gone and the button labels stay on one line. (Tour buttons wrap 2 + 1, see R6.) |
| 4. Band closer / footer merge | **Fixed.** The footer has a top rule and the closer padding is shorter on all band pages, in both themes. |
| 5. Retail composition | **Partly fixed.** It has full-width ruled rows, a label column and numeral phases. There is still no sticky left jump list, and the head still has dead space under the CTA (R1). |
| 6. Request service head photo | **Fixed.** The phase-7 photo has accent crop marks and a caption, in light and dark. At 390 it is hidden and the call button is above the fold. |
| 7. Careers photo / sticky / FAQ | **Mostly fixed.** It has a new photo, which is sticky. The FAQ is in a label + 3/4 column, so the right quarter is still bare (R4). |
| 8. About photo, sig, meet-us grid | **Fixed.** The "Where we work" composition is new slack (R3). |
| 9. Projects wall, gap, 390 log | **Fixed.** 16 photos, a "Show all 56" button and a wider gap. The log comes after 8 at both widths. |
| 10. 390 utility row | **Fixed.** Call and the theme switch fit on one row. |
| 11. Privacy closer | **Fixed** ("Where to next?" h2). |
| 12. Tour camera + phase copy | **Half.** The camera is fixed. Phase 4 and 6 copy is still one short line (R5). |
| 13. Bid step count | **Fixed** (Review is a check mark, not a number). |
| 14. Home hero panel slack | **Fixed.** |
| 15. Construction building C | **Fixed** (`data-building="C"`, restaurant pad note). |
| AD1-9. No-WebGL poster | **Fixed.** At 1280 the strip-center photo sits beside the panel. At 390 the photo crop keeps the storefronts. |

## What still stands between this and 4.5+ (ranked)

1. **Retail build-outs head and nav (1280).** **Fix:** use the existing `.menu-2` + `.sticky-nav` pattern (site.css:360). Put the
   jump links in a `nav.sticky-nav` as the left 14rem column and every section in the right column. Put the head photo
   and "Turn on 3D view" in the head's right column with `align-items:end`, so the left column's CTA sits on the photo's baseline.
   Cut the space before the closer to `--s-6`.
2. **Request service form placement (1280).** **Fix:** wrap the form and "Have this ready" in the `.bid-grid` pattern (3fr 2fr,
   site.css:667). The form goes left at full 3fr width, starting at the page gutter. "Have this ready" becomes the sticky right aside
   (move it out of the emergency row, and let "In an emergency" span full width with steps in 2 columns).
3. **About "Where we work" (1280).** **Fix:** use a 2-column row with `align-items:stretch`. Put the text and the map in the left column
   (the map at full column width under the text) and the HQ photo in the right column at the same height (`object-fit:cover`).
   The caption stays under the photo.
4. **Careers FAQ (1280).** **Fix:** make the FAQ grid `14rem minmax(0,1fr)` with the list spanning to the right gutter
   (remove its max-width), like "Why work here".
5. **Tour phase index copy.** **Fix:** the writer evens phases 4 and 6 to 2-3 lines in COPY. For example, phase 4: walls are boarded,
   the ceiling grid goes in, and finishes start. Phase 6: punch list, final inspections, the lot is striped and the doors open.
6. **Tour controls (390).** **Fix:** at <640 make the control row `grid-template-columns:1fr 1fr`, with Previous and Next on row 1
   and "Play all phases" spanning both columns on row 2.
7. **Projects at 390 and captions.** **Fix:** at <640 give the filter group `flex-wrap:wrap` (no clipped "Mai…"). In the phase
   names in media.json/COPY, replace "Rough-in" and "Close-in" hyphens with U+2011 (non-breaking hyphen) so captions never
   break as "ROUGH-/IN".
8. **Bid legend rule.** **Fix:** give the legend's rule pseudo-element `margin-inline-start:var(--s-3)` (or a `gap:var(--s-3)` on
   the flex legend) so the line no longer touches "Project".

Items 1-4 should take the site to about 4.5. Items 5-8 are finish. After the round, re-shoot retail, request-service, about and careers
at 1280, and tour and projects at 390.
