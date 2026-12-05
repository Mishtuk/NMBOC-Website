# R4 N10: tour page on phones (touch emulation)

Method: `node demo/tools/qa/tour-phone.mjs [outdir] [p390|p360|t768]` (headless Chrome, `Emulation.setTouchEmulationEnabled`,
`Input.dispatchTouchEvent`, 2x DPR, server on 127.0.0.1:4321). Viewports 390x844, 360x780, 768x1024. Screenshots:
`docs/review/r4/tour-phone/{p390,p360,t768}-{0-load,1-orbit,2-phase7,3-hotspot-card,4-walk,5-season-snow,5-season-christmas}.png`.
Design intent kept (DESIGN.md "Input"): one-finger vertical swipe scrolls the page, a sideways drag orbits, two fingers pinch.

## Result per control (all three sizes)

| Control | Result |
|---|---|
| Vertical swipe over the model | **Failed, fixed.** `touch-action` on the canvas was `none` (OrbitControls sets it inline, overriding the CSS `pan-y`), so one finger on the 488 px canvas could never scroll the page. Now `pan-y`: swipe scrolls the page (scrollY 256 -> 401), model does not turn. |
| Sideways drag, diagonal drag | Orbits (azimuth -0.09 -> -1.36 rad), page stays put. Polar tilt by a vertical drag is gone on touch by design (pan-y); the + / - / Reset buttons and the phase band cover it. |
| Pinch | Two fingers apart: distance 138 -> 38 (zoom in); together: back. Page does not zoom (visual viewport scale 1). |
| + / - / Reset | 48x48, 48x48, 48 high; zoom steps and Reset returns to the framing (distance 138.02, az 0.284). On a phone the row wraps to two lines under the canvas; Reset and Pause sit just above the bottom action bar when the canvas is fully in view, never under it or the theme button once scrolled. |
| Phase band (tap each of 7) | All seven select (55x64 at 390, 51x64 at 360, 104x92 at 768). No overlap with the model beyond the intended band. |
| Building picker | 2x2 cells 177x48 (162x48 at 360); all four switch. |
| Previous / Next / Play all phases | 48 high, full width pairs; Next disabled at phase 7 as designed. |
| Hotspots (phase 7) | Five numbered dots, 48x48 targets (appear about 12 s after load in headless). Tap opens the card in the docked panel under the model (text never sits on the canvas), card takes focus and scrolls into view; Close is 48x48 and not covered. The dot labels need hover only for the optional label; tap sets `aria-expanded`, which shows it. |
| Walk mode | Look drag works (sideways), page still scrolls on a vertical swipe. **Pad failed, fixed (below).** Pad buttons are 48x48, hold-to-move works by touch (forward z 24 -> 22, back 21.9 -> 23.8; turn buttons rotate). |
| Season switch (Colors button in the footer) | Panel opens by tap; Normal / Snow / Christmas buttons 76x48 / 65x48 / 96x48, `data-season` follows, model repaints (snow ground/roof tint; the Christmas decorations belong to the Ivyland HQ model only, so none show on Anchor, by design). |
| Overflow and 44 px targets | No horizontal overflow at 360/390/768; no visible control under 44 px (script lists any). Kit check on /tour.html passes. |

## Fixed

1. **Canvas trapped page scrolling on touch** (`demo/public/js/tour/index.js`): after the Stage is created, `canvas.style.touchAction = 'pan-y'`. Also applies to the Home teaser stage (same code path), which DESIGN already specifies as `pan-y`.
2. **Walk pad unreachable with the view** (`demo/public/css/tour.css`): under 1100 px the pad sat below the toolbar, 600+ px from the model; canvas, toolbar and pad together are 718 px, more than a 360x780 or 390x844 window leaves after the header and action bar. Now the pad sits bottom-right on the stage (same grid cell, 12 px in), as it already does from 1100 px. View and pad are on screen together (p390-4-walk.png, p360-4-walk.png, t768-4-walk.png).

Guards: `demo/tests/tour-phone.test.mjs`.

## Left as is

- Headless Chrome cannot run a native touch-scroll gesture, so the page-scroll result comes from the dispatched touch swipe after the fix (it scrolls; before it did not) and the computed `touch-action`.
- In Walk view at phase 7 hotspot dots 1 and 4 can land almost on top of each other (the roof dot projects onto the facade). Both stay 48 px targets; the care list in the panel offers the same items.
- Pause rotation stays visible in Walk mode (it does nothing there). Cosmetic.
- Tapping a hotspot moves the card into the panel below, so the model scrolls out of view; focus placement is intentional (screen-reader order) and the owner chose the docked card.
