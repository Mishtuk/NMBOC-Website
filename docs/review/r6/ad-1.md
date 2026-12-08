# R6 art direction 1 (art director, 2026-12-07)

Shots: `.work/shots/r6/ad/` (headless swiftshader, 1440x900 and 390x844, light and dark; `*-t0` = first paint,
`*-t06` = 0.6 s, `*-settled` = about 5 s; numbered = full page after a lazy-load scroll). Judged against brief T1-T7.

## Home: 3 / 5
"Latest jobs" answers T5 well: small cards, staggered, left-weighted, calm 104 px rows at 390. "Build a career with us"
is now right-sized at both widths (T6). The hero still does exactly what the owner named in T3. In `build-scroll` mode
(the desktop default, and 390 with motion), the first paint is a blueprint drawing at a closer camera than the model
(`home-1440-light-t0`). At 0.6 s it is a steel "exoskeleton" (`-t06`), and about 4 s later it becomes the finished store
(`-settled`). Light and dark, 1440 and 390 all do it. The 0.54% MAD in the log can't have been measured on this path.
1. **Blocker**: hero first paint ≠ settled. In `public/css/hero.css:158-159`, `html.build-scroll` hides `.build__still`
   and shows `.build__paper` (the blueprint plus the `bp-draw` animation at lines 249-253). Fix: at scroll 0, show the
   `model-a-6` still in `build-scroll` too (delete line 159's `display:none` and drop `.build__paper` and its intro
   animation from first paint). Start the GL canvas at phase 6 with the still's camera, and fade it in over the still
   once the frames match. The build should play only when the user scrolls (or presses Play), never on load. Then
   re-measure `-t0` against `-settled` on this path.
2. **Should**: Home career `.actions` puts the secondary "See careers" before the primary "Apply now". Put the
   primary first, as O5 did on features and privacy.
3. **Nice**: `#job-log` card 3 (Sierra) and card 6 come out shorter than their neighbours, so row 2 looks a little
   ragged at 1440. That is acceptable as "scattered". Leave it unless the owner asks.

## /tour.html: 4 / 5
T1 is answered: two columns that fill the page, a compact 588 px stepper top-left on the stage, one clean control row
(hint | Play | Previous/Next), and the building picker docked on the panel. T2: the clear day and green ground read as
alive, not gloomy, in light mode. T3: at 1440, `t0` and `t06` are the same frame (`tour-1440-light-t0` and `-t06`).
3. **Blocker**: 390 first-load jump. The stepper band appears after JS (`.tour-band[hidden]`, `tour.css:250`) and pushes
   the stage down about 50 px (`tour-390-light-t0` vs `-settled`). That is a pop the owner will see on a phone. Fix:
   at <640, reserve the band's height before JS runs (e.g. `.tour-page .tour-band-slot{min-height:<band px>}`, or
   render the band without `hidden` in `tour.html` and let JS fill it).
4. **Should**: at 1440, the panel is empty for the first ~0.6 s, under the picker and with no building selected
   (`-t0`), and then the text, photo, tools and control row all pop in at once. Server-render the phase 6 Anchor panel
   (kicker, numeral, h2, text, "Covered by") in `tour.html` and mark Anchor `aria-pressed` in the markup.
5. **Should**: between 0.6 s and ~5 s the camera dollies in noticeably (the building grows about 15%) on top of the
   rotation. Start the orbit at the settled distance, so only the slow rotation moves.
6. **Should**: in Seven phases (`.phase-chips` row under "Seven phases"), chip 7 is cut off at the right edge at 1440,
   even though there is room for all seven. Wrap it, or size the chips so all 7 fit at ≥1100. The detail card leaves
   the right half empty: span it to 8 columns, or put the phase photo beside it.
7. **Should**: the Project models thumbnails are broken, dashed wireframes on grey, next to a "MODEL TO COME" tag. They
   read as unfinished and gloomy, against T2. Use the vibrant `model-a/b/c` stills (the type model) until the per-store
   models land (T4).
8. **Nice**: dark mode is a blue-hour dusk, and the ground and walls go dull grey-green. Lift the dusk exposure and
   ground saturation one step so dark mode is not "gloomy" either.
9. **Nice**: the floating theme toggle (bottom-right) overlaps the panel photo at 1440. Offset it on `.tour-page`, or
   hide it while the panel's bottom edge is in view.

## /careers.html: 3 / 5
The depth asked for in T6 is there: Kinds of work, A day in the field, How hiring works, and 3 clearly marked
`[Owner: …]` placeholders. No invented facts seen. Two layout bugs let it down.
10. **Blocker**: in A day in the field, photo 5 sits on top of photo 1 at ≥1100 (fs5 x215 y3223 over fs1 x112 y3223;
    both are `grid-row:1`). Cause: `site.css:1267` `.fs-row > li:nth-child(n){margin-top:0;grid-row:1}` has specificity
    0,2,1, which beats `.fs-row > .fs2`-`.fs5` (0,2,0). So fs5's `grid-row:2` and every stagger `margin-top`
    (64/16/96) are dropped: photos 2-4 share one top edge, and the quote floats alone in row 2. Fix: keep only the
    margin reset on line 1267, move `grid-row:1` onto fs1-fs4, and write the five rules as `.fs-row > li.fsN`
    (0,3,1).
11. **Blocker**: at 390, the "Email employment@nmboc.com" `.btn` in the How hiring works `.actions` wraps onto 3 lines
    and breaks the address mid-word ("employment@nmb / oc.com"). The button is about 80 px tall, which fails the T7
    48 px check. Fix: label it "Email us" (keep the mailto, plus `aria-label="Email employment@nmboc.com"`). Or, at
    <640, let that row go one column so the button spans the full width.
12. **Should**: the `[Owner: …]` boxes are dashed monospace (`.owner-ph`), which reads like a dev note on a polished
    page. Keep them clearly marked, but use the site's label style (`--muted`, the body font, a 1px `--line` rule and a
    small "Owner to fill" kicker), so the page still looks finished in a demo.
13. **Nice**: the hero crop at 1440 shows mostly a cabinet and the back of a head. Move `object-position` toward the
    NMBOC shirt logo and the hands at work.

## Buttons on other pages (retail-build-outs, request-a-bid, facility-maintenance, request-service): 4.5 / 5
At both widths and in both themes the buttons are clean: 48 px, one border system, primary first, and no lone
wrapped button. Dark primary (pale blue on navy) reads well.
14. **Nice**: the retail-build-outs hero "Turn on 3D view" secondary sits under the photo caption, away from the CTA
    row. Align its left edge with the photo and keep a 12 px gap from the caption, so it doesn't look orphaned.

Blockers: 4 (1 home hero swap, 3 tour 390 jump, 10 careers photo overlap, 11 careers email button).
