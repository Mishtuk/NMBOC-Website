# W2 review 4: header fix-3 check (art director)

Reviewer: art director, 2026-12-04. Build: `c747163` (W2 fix 3, `site.css` only). Checks `W2-review-3.md` items 1-8.
Evidence: `.work/shots/adw2r4/` (CDP device metrics: 1280 light/dark dropdown, Colors, sticky; Menu at 1024, 768, 390;
390 at 200% text via `Page.setFontSizes` 32px; `m.json` holds every measurement) plus `node demo/tools/qa/shots.mjs "" home
390-light,390-dark` (scrollW 390, no small targets, no errors). `node --test` 123/123 green. No console errors.

**Verdict: PASS** (0 Blocker, 0 Should, 0 Nice). All 8 done as specified; no regressions found.

## Review-3 items
| # | Item | Ruling | Evidence |
|---|---|---|---|
| 1 | Should: dropdown seat, align, radius, shadow | **Done** | Panel top 120 (on the header's 1px line, 120-121), left 172; first title x 195.0 = "Services" text x 195.0; radius `0 0 6px 6px`; shadow present (`dd-1280-l/d.jpg`). |
| 2 | Should: one label size below 1100 | **Done** | 1024: Request service / Colors / Menu all 15px, 48px tall; 768 and 390: Colors / Menu 15px. |
| 3 | Should: Colors orphan card | **Done** | Panel list `repeat(2, ...)`, 5 even rows, panel 512px tall under its 691px max, no inner scroll (`colors-1280-l/d.jpg`). |
| 4 | Should: Menu top row width at 768 | **Done** | 768: top row 96-672 = list 96-672 (logo left 96, Close right 672); 1024 same at 224-800; 390 unchanged 16-374 (`menu-768.jpg`, `menu-390.jpg`). |
| 5 | Nice: dropdown fade | **Done** | `dd-in` runs on open; `none` under reduced motion. |
| 6 | Nice: sticky shadow on scroll | **Done** | Top of page: no shadow; scrolled 800: `0 10px 24px -16px rgb(0 0 0/.35)`; head top -48 (row stays). Under reduced motion `animation: none`, so shadow `none` and no transition (`sticky-1280-l/d.jpg`). |
| 7 | Nice: dropdown widows | **Done** | `text-wrap: balance`; lines read "Remodels and interior / build-outs in open stores." etc., no single-word last lines. |
| 8 | Nice: Colors Close 1px | **Done** | `border-top-width: 1px`. |

## Regression sweep
- Dropdown keyboard: Enter on Services opens (`aria-expanded=true`), Tab lands inside the panel, Esc closes and returns focus to Services. Light and dark.
- Colors: opens with focus on the checked radio; Esc closes and returns focus to the Colors trigger.
- Menu dialog at 1024/768/390: opens with focus on Close, Esc closes, focus back on Menu; no horizontal overflow (dialog scrollWidth = clientWidth).
- Reduced motion: dropdown animation `none`, header animation `none`, header shadow `none`, transition 0s.
- Dark mode: dropdown border reads, shadow is quiet on the dark page as expected, Colors and Menu parity hold.
- 200% text at 390: no page overflow (scrollW 390); Colors word hides (dots only, 48px tall), Menu 30px label, 70px tall, ends at x 374 inside the gutter; Menu dialog fits (Close right edge 374, no overflow) (`big-390-top.jpg`, `big-390-menu.jpg`).

## New fixes
None.

## Not W2 (for the lead)
- Logo small name line still illegible at 52-60px (asset decision, carried from reviews 2-3).
