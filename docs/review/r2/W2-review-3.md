# W2 review 3: header, dropdown, request buttons, Colors, Menu dialog, theme button (art director)

Reviewer: art director, 2026-12-04. Build: `fc70e5a` (review-2 Nice) on top of `f934898`. Spec: `refine-2.md` 2-3.
Evidence: `.work/shots/adw2r3/` (CDP device metrics; 390 true width, 768, 1024, 1280, 1600; light + dark; all 10 palettes
light + dark at 1280 `pal-*.png`; dropdown open + hover; Colors open; sticky after scroll; Menu at 390 and 768; `m.json`
holds the measurements). No console errors.

**Verdict: FIX** (0 Blocker, 4 Should, 4 Nice). Nothing is broken and the header already sits with DPR/Turner-class peers;
these are the last refinements that separate "clean" from "considered". Each is a few CSS lines; nothing else changes.

## Review-2 fix
| # | Item | Ruling | Evidence |
|---|---|---|---|
| 1 | Nice: strip/footer Colors dots read as a toggle | **Done** | `site.css` 159: `.strip .cur-sw i, .foot-colors .cur-sw i` ring is `--band-text` 60%. The third (band-coloured) dot now shows its ring, so three circles read at 1280 light/dark and in every palette (`detail-1280-right.png`, `pal-*.png`). |

## What holds (measured)
- Optical centres line up: strip 0-48 (text centre 23.5), row 48-120 (centre 84): nav text 74-93, button labels 74-93,
  logo 54-114, all centre 83.5-84. Strip left text x 33.6 = logo x 34; strip right edge = Request service right edge 1246.
  Same at 1600 (192 / 1408).
- Nav 15px 600 +.005em; buttons 48px, 15px 600; one solid primary, one outline secondary: the hierarchy is right.
- Sticky: head top -48, so only the 72px row stays (`sticky-1280-*.png`). Dark parity holds; all 10 palettes keep one
  accent in the row and a legible strip.
- Theme button: 48px circle, 20px moon, `--field` ring (`fab-l.png`). Fine.

## Fixes

1. **Should. Dropdown floats loose and its text sits off the trigger.** The panel top is y 112 while the header's bottom
   border is y 120, so it cuts across the header line 8px up; its item titles start at x 206 while "Services" starts at
   x 195; with no shadow it blends into a white section below (`dd-1280-l-hover.png`, `dd-1280-d.png`). Seat it on the
   header edge like a Vercel panel and line the text up. In `site.css` line 212 `.svc-panel`, change
   `top: calc(100% + 4px)` to `top: calc(100% + 12px)` (trigger 48px in a 72px row: its top border then sits exactly on
   the header's 1px `--line`), `left: 0` to `left: -11px` (titles then start at x 195, under "S"), `border-radius: 6px`
   to `border-radius: 0 0 6px 6px`, and add `box-shadow: 0 18px 36px -18px rgb(0 0 0 / .28);`.

2. **Should. Three label sizes in one control cluster below 1100.** At 1024 and 390 the row reads Request service 15px,
   Colors 14px, Menu 17px (`head-1024-l.png`, `m390-d-top.png`): Menu looks heavier than the primary. Add after line 166:
   `.main-row .colors-btn, .menu-btn { font-size: .9375rem; }` (the header button size from 2.3).

3. **Should. Colors panel leaves one orphan card.** 10 palettes in 3 columns end with "Charcoal & Hi-Vis" alone
   (`colors-1280-l.png`), the exact thing r1-1 #18 removed from the big list. Add after line 203:
   `@media (min-width: 340px) { .colors-panel .colors-list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }`
   (5 even rows; at 1280/900 the panel is about 470px tall, inside its max-height; the 339px single column still wins
   below 340).

4. **Should. Menu dialog at 768: top row and list don't share an edge.** `.menu-top` spans `--max` (logo at x 23, Close
   at the far right) while the list is a centred 36rem column (`m768-l-menu.png`), so the logo and Close float outside
   the column they head. Line 230 `.menu-top`: change `max-width: var(--max)` to `max-width: 36rem`. No change at 390.

5. **Nice. Dropdown appears with no motion while its chevron animates 150ms.** After line 212 add
   `.svc-panel:not([hidden]) { animation: dd-in 140ms ease-out; } @keyframes dd-in { from { opacity: 0; transform: translateY(-4px); } }`
   then, after that line (it must come later to win), `@media (prefers-reduced-motion: reduce) { .svc-panel:not([hidden]) { animation: none; } }`.

6. **Nice. Sticky row has only a hairline once content runs under it** (dark especially: `#181c23` row on a near-same
   page, `sticky-1280-d.png`). Add after line 108:
   `@supports (animation-timeline: scroll()) { .site-head { animation: head-lift linear both; animation-timeline: scroll(); animation-range: 0 160px; } @keyframes head-lift { to { box-shadow: 0 10px 24px -16px rgb(0 0 0 / .35); } } }`
   (scroll-linked, not autonomous motion; browsers without support keep the line as now).

7. **Nice. Widows in the dropdown lines.** "...in open / stores." and "...and 24/7 / emergency response." Line 216
   `.svc-panel a > span`: add `text-wrap: balance;`.

8. **Nice. Colors "Close" is the only 2px outline in the header family** (`.btn-2`, Colors trigger, Menu are 1px).
   Line 179 `.colors-close`: `border: 2px solid var(--field)` to `border: 1px solid var(--field)`.

Re-check after the build: 1280 + 1024 dropdown and Colors open (light/dark), 768 Menu, check-site exit 0 on `/`,
`/about.html`, `/request-service.html`, `node --test` green.

## Not W2 (for the lead)
- Logo small name line still illegible at 52-60px (asset decision, carried from review 2).
