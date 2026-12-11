# r9 kill test: ghost storefront in the Home hero's first frame (r8 G10)

Designer review, read-only, from existing frames (no Chrome run). Test per G10: on first frames at 1280 and 390, light and
dark, (1) the structure lines read first, (2) the shape reads as a storefront.

## Verdict

| Width | Light | Dark |
|---|---|---|
| 1280 | PASS | PASS |
| 390 | OMIT BELOW 640 | OMIT BELOW 640 |

C9 stays at 640 px and wider. Below 640 the first frame drops it. Phases 1 to 4 keep the lines at every width (see change).

## Evidence

- **1280 light** (`.work/shots/r9-c5/after-1280-light-first.png` and `-000.png`; zoom `.work/shots/r9-c2/final-zoom-front.jpg`):
  girders and columns are the darkest marks and are seen first; the joists and shell sit behind them. Under the entry portal
  there is a faint band of upright mullions with a transom line, about 130 by 40 px. With the portal above it, it reads as a
  glazed shop front, not a blank wall. Against `r9-c2/before-home-1280-light-first.png` the frame is not busier: the grid and
  neighbours went down more than the storefront added. Pass, by a modest margin: it is a hint, as C2 said. The spec's parapet
  line and blank sign band are not drawn (only glazing, mullions, transom, entrance); the portal does that job at this angle.
- **1280 dark** (`after-1280-dark-first.png`, `-000.png`): same reading. The mullions are a little clearer than in light. The
  white portal is the brightest spot of the drawing, but it is structure, so test 1 holds.
- **SVG to WebGL swap at 1280** (`r9-b3/b3-pairs2.jpg`, `first` against `000`): small weight change, no shape change. Fine.
- **390 light and dark** (`after-390-light-first.png`, `after-390-dark-first.png`; `-000` is pixel-identical): the storefront is
  about 55 by 18 CSS px. The 13 segments close up into a grey hatch behind the portal's heavy lines. No mullion, transom or
  door can be told apart. Test 1 holds (structure still first), test 2 fails: it reads as a smudge at the front corner, not a
  store. It adds nothing but ink, so by the ruling it goes below 640.
- 1707 (`r9-c2/c2-home-1707-*`) was not opened; it is larger than 1280, where the mark already reads.

## Change to make (390 only)

1. `demo/public/css/hero.css`, after line 43: `@media (max-width: 639.98px) { .bp-s { display: none; } }`.
   This alone fixes the first frame at 390, since the strip shows the SVG at scroll 0. The `.34` rule and its tests stay.
2. `demo/public/js/tour/stage.js` line 767, so the WebGL drawing matches below 640: keep the pinned
   `const o = DRAW_LINE.s * (1 - groupT(FRONT_UNTIL, phi));` (test `r9-c5` matches it) and scale what is assigned by
   `(innerWidth < 640 ? 1 - draw : 1)`, with `draw` the same value lines 759 and 776 use (check it is in scope there). The
   lines are then absent in the drawing and come in with daylight.
3. Do **not** delete `storefront()` from `anchor.js`: phases 1 to 4 need it at 390 too (below).
4. One test line: `hero.css` has the 640 rule. No reshoot of other widths needed.

## H16: do phases 1 and 2 read as a store being built?

- **Phase 1: yes** (`after-1280-light-p1.png`, `after-390-dark-p1.png`, both sheets). A cleared brown lot between two
  neighbours, footings, soil heaps, excavator, trailer; the "see-through blue box" of `before-*-p1` is gone.
  The storefront outline at the kerb is what says "store" here, and at 390 in daylight it is clearly legible, so it must stay.
- **Phase 2: yes** (`after-1280-dark-p2.png`, sheets). Walls up, steel and joists, deck at the rear, crane boom, tall entry
  portal. It reads as a store shell at both widths and in both themes.

## Picky eye

1. Phase 1: the store outline box plus the left neighbour's shaded grey-green party wall still reads a little like a glass
   case at the left edge (light, both widths). C5 flagged it; a lighter party wall tone would end it (modeler).
2. Phase 2: the mullion grid in the opening sits on a dark interior and looks like glazing already fitted, three phases
   before "Fixtures and storefront". Lower the front lines to about .2 from phi 2 to 5, or accept it.
3. First frame 1280: the portal's front-left post is a knot of stacked full-weight lines (black in light, white in dark),
   the heaviest spot in the drawing. Older than G10, but it hides the ghost's left jamb.
4. First frame 1280: the drawing's front-right corner runs to y 630 and the stepper panel starts at 633. A near-touch;
   give it 16 px of air or let it clearly pass under.
5. `after-390-dark-p1.png`: about 400 px of empty dark page between the phase text and the bottom bar.
6. Light theme, phases 1 to 3: the lime ground behind the lot is the most saturated colour on the page, louder than the
   build. Dark: the pad is the one warm patch (C5 noted). The site fence is two flat blue-grey bars.
