# W3 review 2: image system, fix 1 re-check

**Verdict: PASS**

| # | Item | Result |
|---|------|--------|
| 1 | Projects caption "Phase N · name" (no "of 7"), tests updated | Done. Viewer caption reads "Phase 6 · Opening day"; `node --test` 124 pass, 0 fail. |
| 2 | Viewer "n of N" not visible | Done. Span is `.vh` (1x1 px, clipped), text "2 of 6" still in the `aria-live="polite"` caption. Shots viewer-1280/390 show no count. |
| 3 | Canvas fade-in | Done. r2w3 all passed; mid-fade frames 71 (1280), 61 (390); 0 on /tour.html (out of scope). Reduced motion: r2w3 reduced-motion block passes, no running animations. |
| 4 | Projects "Showing 16 of 135 photos" visually hidden | Done. `p.count.vh[data-count][role=status]`, 1x1 px, text kept for screen readers. |

## Checks
- `node demo/tools/qa/r2w3.mjs`: all passed. `cd demo && node --test`: 124/124.
- Grep of built `demo/public/**/*.html` and `js`: the only "n of N" strings are `aria-label="1 of 6"` on slides (not visible) and vendor shader math. No visible counters outside `.vh`.
- Shots (scaled JPEG): `.work/shots/rvw3r2/projects-{1280,390}.jpg`, `viewer-{1280,390}.jpg`.

## New fixes
None.
