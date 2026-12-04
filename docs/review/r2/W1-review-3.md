# W1 review 3 (final): type, compact spacing, no-break (art director)

Verdict: **PASS for W1.** All three review-2 items are fixed, and W6's merge did not regress W1's type, spacing or
no-break work on Home or `tour.html`. One W6 layout problem turned up during this check. It is outside W1's scope, so it
does not hold W1, but it needs fixing before round 2 closes (handover A below).

Checked: overflow, table-scroll and phrase-split probe at 320/390/1280 on all 14 pages, `news.html`, 4 job pages and 4
state pages; true-390 and 1280 shots, light and dark, of Home, `tour.html`, `/where-we-build/new-york.html` and
request-service.

## Review 2 items
| # | Status | Seen |
|---|---|---|
| 1 State table clipped | Fixed | Town column hidden under 640. No `.sp-table-wrap` scrolls at 320/390 on any of the four state pages. |
| 2 Phone number split in call button | Fixed | request-service at 320: the button wraps after "Call 24/7:" and the number stays on one line. |
| 3 "2025 to 2026" fact | Fixed | Shows `2025–26` on one line; three facts across at 390. |

## W6 merge, W1 regression check
- Type: the Home h1 (82%) and the Tour h1, h3s, mono labels ("ANCHOR STORE · PHASE 6 OF 7", "BUILDING", captions) and
  numerals all keep the W1 roles in both themes. No 700 weights came back.
- Compact: Home is 109 px shorter at 1280 than in review 1 (5076 px) and has no new empty bands. The Tour page "Seven
  phases" grid is tight and even.
- No-break: no phrase from the 5.3 list splits on any page at 320/390/1280. The building control is now a 2x2 grid under
  640 and every label ("Ivyland HQ", "Anchor", "Strip center", "Pad") sits on one line, so review-1 item 10 is closed.
- No page scrolls sideways at any width.

## Handover (not W1; for the lead)
A. **W6, should be fixed before round 2 closes: the phase band clips phase 07 on narrow phones.** On Home and Tour,
   `.tour-band` holds seven 48 px steps (336 px) inside a `.tour-stage` with `overflow: hidden`. At 360 px wide (a common
   Android width) the stage is 328 px, so "07" is cut by about 8 px. At 320 it is hidden completely, so a tap cannot reach
   it (the keyboard still can). Fix in `tour.css`: `@media (max-width: 379px) { .tour-band .tour-rule, fieldset.tour-steps
   { flex-wrap: wrap; justify-content: center; row-gap: 4px; } }` (steps keep 48 px, so the band becomes 4 + 3 on two
   rows). Or let the band span the stage's full width with `overflow-x: auto; scroll-snap-type: x mandatory`. Re-check at
   320 and 360.

## Leftover Nice items (close-out list)
1. Review-1 item 11 (W2): `.colors-btn`, `.menu-group > span` and `.theme-lbl` still use the old uppercase-sans label
   voice. W2 should use the mono label role, or remove them along with the theme switch.
2. Crumb "Home" link on job and state pages is 33 x 48 px (48 tall, narrow). It meets the minimum, but padding-inline
   `.5rem` on `.crumbs a` would make it an easier tap (W7).
3. In the Tour phase band at 1280, step names wrap to two lines ("Site and / demolition"). This is acceptable at that
   size; consider `--label` mono at 12 px or one-word names if W6 changes the band again.
