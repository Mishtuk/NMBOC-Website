# Jury R2, more refinement loops? (2026-12-04)

Question: More refinement loops now? A) Yes, N more loops (max 5, only areas a reviewer could still improve without owner content). B) One verify loop (art director re-check of the L20 fix), then stop until owner content arrives. C) Stop now.

Inputs read: `docs/review/art-direction-r2-final.md` (4.8, closing paragraph), `docs/review/loop-log-r1.md` (last 80 lines, L20 fix results), `docs/review/r2/close-out.md`, `docs/design/owner-requests-r2.md` (24 items), owner's standing instruction ("as many loop checks as you can ... not overdoing it").

Lenses: O = owner's intent, V = visible quality gain per token, R = risk of churn/regression, A = accessibility/standards, P = business value for the pitch.

| # | O | V | R | A | P | Ruling | Reason (one line) |
|---|---|---|---|---|---|---|---|
| 1 | B | B | B | B | B | **B** | Owner wants it refined but not overdone; the art director already says only the L20 fix is unverified and the rest is content. |

## Vote reasons, per lens
- O (owner's intent): B. The standing instruction asks for loops without overdoing it; one verify of the fix meets that.
- V (visible gain per token): B. The art director's closing paragraph says loops on hand-built pages would be churn; the remaining visible gains need content, not review loops.
- R (churn and regression risk): B. L20 changed the footer grid, Home news grid, job-page phase grid and About crops in one pass; a re-check is the cheapest way to catch a regression from those edits. A says N more edits, each one a new regression risk.
- A (accessibility and standards): B. The verify must confirm 200% text on the job phase strip and Home phase strip (open in close-out), no horizontal scroll, and check-site on all pages.
- P (business value for the pitch): B. The site is at 4.8 with no Blockers; a verified build is what the pitch needs. Further loops add nothing the pitch can show without NMBOC content.

## Result: B

## Loop list (option B, one loop)

**Verify loop V1: art director re-check of the L20 fix (2026-12-04).** Shoot with `.work/shots/adfinalr2/` settings in the five modes (1280 and 390 light/dark, 1600 light). Focus, one check each:
1. F1 footer: Pages links on one line at 1100, 1280, 1600; "More" and "Follow us" columns fit.
2. F2 job captions: brand plus town on Home phase panel, Tour models grid (13 labels), Projects cards.
3. F3 About hero crops at 1280: "Burlington" and "TRADER JOE'S" whole (crop sheet `crops-about-1280`).
4. F4 Home news row at 1280: text posts left, photo post right; no blank band under it.
5. F5 job pages at 1280 and 390: phases 2 and 3 side by side; no overflow at 768.
6. Nice N1 to N4: Careers 390 hard hat in frame; alt text wording; Sierra "S" whole on Projects card 1; About leadership tile 1:1.
7. Open items that a re-check can see: 200% text on a job page and the Home phase strip (no overlap, labels wrap).
Gate: `node --test` green (138), check-site EXIT=0 on the 15 main pages and the 22 generated pages. Any regression goes back to one fix, then stop.

Not in this loop (content, owner or NMBOC only): real leadership photos, larger originals for cons-demo-wall and team-field-measure, wordmark header asset, real 3D models per project, more job photos for thin job and brand pages.
