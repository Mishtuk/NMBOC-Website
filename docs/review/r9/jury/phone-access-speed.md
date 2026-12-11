# Juror: phone, access and speed (round 9)

Lens: a technician on a phone at 390 px, plus keyboard, screen reader, reduced motion, load time and frame time.
G = build, IF = build only if the condition holds, B = drop.

## Votes

| ID | Vote | Condition or reason |
|---|---|---|
| P-home-1 | IF | No new wrap or layout shift at 1100 to 1280; below 1100 untouched |
| P-home-2 | IF | Hint hidden without moving the box (no CLS); stays in DOM for SR |
| P-home-3 | G | Less dead scroll on every width |
| P-home-4 | IF | Cover has width/height, lazy unless in first screen; one card fewer is a gain |
| P-home-6 | G | Solid or none; no extra draw calls |
| P-tour-3 | G | 1,000 px of big photos cut to a row; big image weight saved |
| P-tour-4 | G | Layout only |
| P-rbo-2 | G | Fewer links to tab through, 60 px shorter |
| P-rbo-3 | IF | Writer confirms the audit sentence; rows keep real headings |
| P-rbo-4 | G | Same fix as X4 |
| P-gu-1 | G | Phase name as the link is a bigger target; SR no longer hears "See it in 3D" x7 |
| P-gu-3 | IF | Closer gets a real heading (X2) |
| P-gu-4 | G | Layout only |
| P-fm-1 | IF | The moved still keeps width/height; it is the LCP candidate, so no lazy |
| P-fm-2 | G | Title as link, 48 px row, shorter at 390 |
| P-fm-3 | G | Swap tile; no weight |
| P-fm-4 | G | Quieter in dark; keep the number readable (contrast script) |
| P-na-2 | G | Shorter list, less repeat to read |
| P-na-3 | G | Row of 48 px links |
| P-na-4 | G | See X8 |
| P-na-5 | G | Rule must be a CSS pseudo-element, not read aloud |
| P-proj-2 | IF | First screen images sized; rest lazy; page not heavier than today |
| P-proj-3 | G | Closer with a heading |
| P-proj-4 | G | Strip order only |
| P-job-2 | IF | Alpha WebP not bigger than the current still; alt text kept; contrast against `--bg2` checked |
| P-job-3 | G | Text only |
| P-brand-1 | G | Main action first; external link last |
| P-brand-2 | G | Counts keep text, not just numerals |
| P-brand-3 | IF | Real `<table>` with `th scope`; stacks at 390 without sideways scroll |
| P-brand-4 | G | Removes an empty section and an h2 |
| P-where-1 | G | Fixes a real 390 break |
| P-where-2 | G | Same as P-brand-3 |
| P-where-3 | G | Via X4 |
| P-news-1 | G | Removes wrong pictures and a play glyph that plays nothing; fewer images |
| P-news-2 | IF | "Show more" is a real 48 px button, count announced, focus stays; under 4,500 px |
| P-news-3 | G | Text on a photo is a contrast risk; caption under it is safer |
| P-news-4 | G | Chips cut off at 390 is a real defect |
| P-newsitem-1 | G | Wrong heading is a plain error |
| P-newsitem-2 | G | Whole graphic, no crop |
| P-newsitem-3 | IF | Only real posts and jobs; no invented posts; facts row can go |
| P-newsitem-4 | G | Current crumb hidden is fine; the h1 names the page |
| P-about-2 | G | Icon cards are noise for SR and phone |
| P-about-3 | G | Only third-party frame, empty in every shot, slow; keep address and 48 px Maps link (owner asked for the map, this is the strong reason) |
| P-about-4 | G | Via X2 |
| P-about-6 | G | Real 390 break |
| P-careers-3 | G | Duplicate steps cut |
| P-careers-4 | IF | The in-page link to the form stays reachable |
| P-rs-2 | G | CSS only |
| P-rab-1 | IF | Step progress and "Step 1 of 4" stay announced; the strip goes |
| P-rab-2 | G | Shorter aside on phone |
| P-rab-3 | IF | See Z3 |
| P-priv-1 | G | Links in text, 48 px |
| P-priv-2 | IF | Reading order stays; optional, do last |
| P-feat-1 | G | Pitch first, palette last |
| P-feat-2 | IF | Four real headings, one link each, link text names the page |
| P-404-1 | G | Three 48 px actions incl. the phone; lost visitor on a phone needs this |
| P-404-2 | G | CSS only |
| X1 | IF | Build-time check only; any swapped photo is right-sized and no heavier |
| X2 | G | Every closer has a heading and one clear action |
| X3 | G | Pseudo-element rule, never in the a11y tree |
| X4 | G | 48 px targets with gap; reads as a list of links |
| X5 | G | Unique link names help SR; the best accessibility item |
| X6 | IF | Nothing real is lost, only repeats of the lede |
| X7 | G | 1,794 px footer on every page at 390 is the biggest phone fault |
| X8 | IF | Logos on the off-white tile still pass contrast in dark; logos unaltered |
| X9 | IF | Facts stay once where a buyer expects them |
| X10 | G | Padding moved into the footer; the bar must not cover the last line |
| Z1 | IF | Needs a cap lift. Inline SVG 4 KB or less each, `aria-hidden`, still, desktop only, photo only at 390 |
| Z2 | IF | Cards lazy below the first row, width/height set, `content-visibility`; page no heavier at 390 |
| Z3 | IF | Inline partial only, `aria-hidden`, no new request on the bid form page |
| Z4 | IF | Same ring on keyboard focus; hover and focus only toggle a class; no work during scroll; not on touch |
| Z5 | B | One more control on the busiest page; Fullscreen API is missing on iPhone; focus and Esc handling cost; Tour TBT is already 1 s |
| M1 | IF | Colour is a token and an owner option; no extra texture or draw calls |
| M16 | G | Blank band; fewer meshes |
| M17 | G | Blank everywhere |
| M23 | IF | Instanced or merged; triangles and draw calls at or below the baseline |
| M25 | IF | Emissive faces only, no lights, no bloom, no new pass; r8 no-glow respected |
| M31 | IF | Texture swap, not larger texture memory |
| M34 | B | More HQ geometry, which is already the heaviest (200.9k triangles, 97 calls); low buyer value |
| M35 | G | Camera data only |
| S2 | G | Facts must agree |
| S3 | G | Hide placeholder pills; also noise for SR |
| S4 | IF | Slides start paused or manual with arrows; or play only with a visible Pause; never autoplay under reduced motion. Judge must rule vs earlier owner asks |
| S7 | G | WCAG 2.2.2; rotation off on load, button to start |
| S10 | IF | Split long tasks and defer, never change paint order; measure before and after |
| S11 | G | Font preload; cheap CLS win |
| S12 | G | Tour LCP 3.45 s on 4G is over the line; fix the still |
| S13 | IF | Only strip comments in the build this round; no hand prune of "round" blocks |
| S14 | G | Dead font file gone |
| S15 | G | Measure the LCP image, then mark only that one |
| S16 | G | 48 KB of unused CSS on 3 pages |
| S17 | G | Floating button still covers content at 820 to 1099 |
| S18 | G | Concept bar to one line saves 17 px on every phone page |
| S19 | G | 48 px rule is a hard rule |
| S20 | G | 14 px floor |
| S22 | G | Repeats and unconfirmed labels |
| S23 | G | `aria-live` count and real selects |
| S24 | G | Drop 300 default inline styles; smaller HTML |
| S25 | G | Last stepper label cut at 200% text |
| S26 | G | Keep out of any protected bundle |
| S27 | G | Regenerate, never edit the hash |

Counts: see the final reply.

## Five most important

1. X7 phone footer (1,794 px to about 1,100 px on every page).
2. P-news-2 with P-news-1 (12,000 px page, wrong pictures, many images).
3. S4 and S7 (autoplay and auto-rotation: WCAG 2.2.2 and frame time; S7 is a plain G).
4. S10 with S12 (Home TBT 590 ms, Tour 1,007 ms and LCP 3.45 s).
5. X5 (same link name repeated 55 times for a screen reader).

## Three worst ideas

1. Z5 full-screen tour button: another control on the busiest page, no iPhone support, and the tour main thread is already heavy.
2. M34 HQ surroundings: more geometry on the heaviest model for little buyer gain.
3. Z4 chips pointing at the model (kept as IF, but the weakest of the IFs): hover logic next to a scroll-driven canvas is the easiest way to regress frame time, and touch users get nothing.

## Conflicts for the mediator

- P-about-3 removes the Google Maps box the owner asked for (TODO item 10). My reason: it renders as an empty grey box in every shot, is the only third-party request, and the same map already sits above. Keep the address and an "Open in Google Maps" link.
- S4 (autoplay) against earlier owner rulings that asked for slideshows and against r8 "no auto-advancing". Pause control is the minimum.
- Z1 and Z3 need the r8 "drawing only in the footer" cap lifted. Gain is small for a phone user; I only allow it as static `aria-hidden` SVG.
- P-proj-2 and Z2 both reorder Projects around jobs and overlap; build one of them.
- P-fm-1 and P-fm-3 both touch the Facility maintenance head photo; the head still must stay the one non-lazy LCP image.
- M25 (night look) against r8 "nothing glows"; only unlit emissive faces, no real lights.
- M1 and r8 C24 are the same owner option; do not build both.
