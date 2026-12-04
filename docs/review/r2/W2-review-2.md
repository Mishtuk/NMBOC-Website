# W2 review 2: header, dropdown, request buttons, Colors, Menu dialog, theme button (art director)

Reviewer: art director, 2026-12-04. Build: `W2-build-1.md` "fix 1" (commit `f934898`). Spec: `refine-2.md` 2-3; owner items 6-7.
Evidence: `.work/shots/adw2r2/` (true 390 via CDP device metrics, 1024, 1280, 1600, light + dark, 200% text via
`Page.setFontSizes` 32px, keyboard walk via `Input.dispatchKeyEvent`). `demo/public` was rebuilt first (partials newer
than the build; output differed only by blank lines).

**Verdict: PASS** (0 Blocker, 0 Should, 1 Nice). All 11 review-1 fixes are in and hold under measurement. The header now
reads as one calm system: a 48px navy strip carrying concept, emergency line, jobs and Colors; one white 72px row with logo,
five nav items, an outline bid button and the single solid primary; a clean 2x2 dropdown with two full lines per item.
At 1024 it is two tiers (48 + 64), at 390 one 64px row with Colors + Menu. It sits comfortably alongside the national
competitors' headers; nothing shouts, nothing is crowded. The one Nice below is polish, not a gate.

## Review-1 fixes
| # | Item | Ruling | Evidence |
|---|---|---|---|
| 1 | Blocker: theme button over tour controls at 390 | **Done** | True 390 `/tour.html`, probed every 200px of scroll: the button rect sits at 338,792 inside the action bar (787-844), which reserves its own 56px column; the four cells end at x 333. It covers nothing the bar does not already cover. At 200% text the 2x2 bar (97px) keeps the column clear (cells end at x 334). `tour390-bar*.jpg`, `z200-tour390-bar.jpg`. "Emergency" stays one line. |
| 2 | Blocker: 200% text at 390, Close off screen, 193px head | **Done** | At 32px root: head 73px, one row (logo, Colors dots, Menu); Close at x 166-374 inside 390; dialog scrollWidth = clientWidth = 390; page scrollWidth 390. `z200-390-top.jpg`, `z200-390-menu.jpg`. 1280 at 200% also one row (74px), no overflow. |
| 3 | Should: Menu current page read as sub-item | **Done** | "About"/"Home" keep the 16px text inset; 3px accent bar in the gutter; service links keep their own indent. `about390-dark-menu.jpg`, `z200-390-menu.jpg`. |
| 4 | Should: stray space before the comma | **Done** | "Call 888-340-6900, answered 24/7." no gap; number is a 48px `tel:` hit. `rs1280-formcall.jpg`. |
| 5 | Should: Colors in the footer | **Done** | `.foot-colors` in the legal row; opens the one panel as `colors-panel is-foot` at 702,333 544x486, clear of the theme button (1216,836). Enter focuses the current palette radio; Esc returns focus to `.foot-colors` (the strip trigger likewise returns to itself). `foot1280-colors.jpg`. |
| 6 | Should: large text eats the phone | **Done** | 200% at 390: head `position: static`, bar 97px. Landscape 844x390: head static too. 844px-tall phones at default size keep the sticky head. |
| 7 | Should: three tiers at 1024 | **Done** | 1024: concept bar hidden, strip 48 (concept link left, Emergency + Apply right), row 64; total 113, was 149. `rs1024-light-top.jpg`. |
| 8 | Should: no current-page sign on header buttons | **Done** | `/request-service.html`: 2px underline under "Request service" in light (ink on navy) and dark (navy on pale blue), same weight as the nav bar. `rs1280-light-R.jpg`, `rs1280-dark-R.jpg`. |
| 9 | Nice: form-call layout differed by place | **Done** | Two lines in the form and in the aside at every width. |
| 10 | Nice: dropdown orphan | **Done** | "Ground-up stores and pad buildings in shopping centers." sets in two full lines; all four items are two lines. `home1280-services.jpg`. |
| 11 | Nice: logo crowds the 72px row | **Done** | Logo 60px at 1280/1600 (y 54-114 in a 121px head: 6px clear in the 72px row). 56px at 1024, 52px at 390. |

Keyboard walk at 1280 (light): skip link -> concept link -> 888-340-6900 -> Apply -> Colors -> logo -> Services -> Virtual
tour -> Projects -> About -> Careers -> Request a bid -> Request service. Rings visible on the band (pale) and on the surface
(navy). Services: Enter opens, Tab enters the panel, Esc closes and returns to the trigger. No console errors.
360 and 320: one 65px row, Colors shows dots only (46px wide), no horizontal scroll.

## New fixes

1. **Nice. Strip and footer Colors dots read as a toggle switch.** On the band the third dot is `var(--band)`, the
   same colour as the strip behind it, and its `--band-line` ring is too faint, so the trigger shows two overlapping dots
   (light + navy) that look like an on/off switch (`rs1280-light-R.jpg`, `rs1280-dark-R.jpg`, footer row in
   `foot1280-colors.jpg`), next to a theme button that really is a light/dark toggle. Fix in `site.css`, replacing lines
   159 and 300 (`.strip .cur-sw i` / `.foot-colors .cur-sw i { border-color: var(--band-line); }`) with:
   `.strip .cur-sw i, .foot-colors .cur-sw i { border-color: color-mix(in srgb, var(--band-text) 60%, transparent); }`
   so all three swatches show as separate circles. Main-row triggers (rings `--field` on `--surface`) are fine as they are.

## Not W2 (for the lead)
- The logo's small "National Maintenance and Build Out Company" line is not legible at 52-60px tall (it is part of the
  640x351 artwork). A wordmark-only variant for the header would fix it; that is an asset decision, not a header CSS fix.
- 200% text hero phase-strip overlap at 1280 (review 1) is still open, as the builder noted. W6/W1.
