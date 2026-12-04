# W4 review 2 (art director): brands, refine-2 fix 1

Commit cb0dd50. I re-ran `node demo/tools/qa/r2w4.mjs` here and every check passed, including the new `.bv-page` display:none assertion.
My own shots are true 390 via CDP device metrics, scaled down, in `.work/shots/adw4r2/`:
- wall at 1280 and 390, light and dark
- viewer for Sierra (390 dark) and Burlington (390 dark, 1280 light)
- Sierra brand page at 390 dark
- `try-2col-390-light` (did not apply: `.logos` is flex, see ruling a)

## Verdict: PASS

| # | Item | Result |
|---|------|--------|
| 1 | Blocker: stray "→" in the viewer | Done. `site.css:1074` `.bv [hidden]` is in place, and the qa asserts it at 1280 and 390. Neither the CAVA nor the Sierra viewer shows a stray arrow. |
| 2 | Should: optical logo sizing | Done. At 1280 the wall now has even weight: CAVA, ROSS and petco no longer dominate, and the smallest mark is Five Below at 18.9 px. At 390 Five Below is capped by the tile width (see ruling a). No mark overflows its tile, and the name-label tiles are unchanged. |
| 3 | Should: lowercase quote fragment | Done. Burlington reads “…is officially complete and ready for its grand opening tomorrow!” and the data is unchanged. |
| 4 | Should: town commas | Done. "2 jobs in Columbia, MD and Montgomery Village, MD." and "1 job in Bridgeville, PA." |
| 5 | Should: possessive copy | Done. The label reads "Visit the Marshalls website" (and the same for every brand). No "'s site" is left in `brand-viewer.js` or the brand pages, and the "(opens in a new tab)" note is kept. |
| 6 | Nice: one-job viewer | Done, and shot-checked at 390. See ruling b. |

Regressions: none found. At 390 there is no horizontal scroll and the wall stays 3 per row. Burlington's 2-card viewer at 390 is unchanged and fits within 90dvh.
Focus, Esc, backdrop click and scroll lock all pass. Tiles are white in both themes, and About still has the same 27-tile wall.

## Rulings

**(a) Five Below is 11 px tall at true 390: accepted, no change.**
- Measured at 390 with a 111 px tile and 16 px side padding: Five Below is 77×11, Sierra 77×14.1 and Harbor Freight 77×14.4.
- Under the 18 px eye-check line, the shot decides. The 390 shot shows "five BELOW" as a bold, high-contrast wordmark that is clearly legible, and in weight it sits level with dd's and Federal. The 18 px figure was a guide for the 1280 sizing, not a hard floor.
- Options I tried or rejected:
  - Trimming the side padding to .5 rem below 400 px only reaches 13.3 px (measured), so it does not clear 18 px and costs breathing room on all 27 tiles.
  - Two tiles per row below 400 px would give about 20 px. But it turns a 9-row wall into 14 rows, roughly 600 px more scroll on the phone home, all to rescue one mark that is already legible.
  - A per-logo exception breaks the one-rule sizing that fix 2 just established.
- Revisit only if the owner says Five Below looks small on their phone. The least-cost lever then is `@media (max-width: 399.98px) { .logos .logo-btn { padding-inline: .5rem; } }`.

**(b) Sierra one-job viewer at 390: passes.**
- The single card spans the full grid (324 of 326 px; the 24 rem cap does not bind at 390). The photo is full width, and the title "Sierra, Bridgeville, PA" sits on one line with "October 2026 · 6 photos" under it.
- The card is followed by View photos and then "Visit the Sierra website". It no longer looks lopsided.
- The Sierra brand page at 390 has no overflow, and its lede reads "1 job in Bridgeville, PA."

## New fixes

None.
