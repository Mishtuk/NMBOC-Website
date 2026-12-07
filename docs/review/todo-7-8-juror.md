# Juror review: to-do 7-8 (virtual tour stepper, recent projects)

Verdict: PASS WITH FIXES

| Where | Issue | Level | Exact fix |
|---|---|---|---|
| demo/public/js/tour-page.js renderIndex, last `scrollIntoView` line | Scrolls the page whenever the stage changes phase, even when the stepper is already in view | SHOULD | Only scroll the stepper when it is off-screen, or drop the call and rely on the native overflow scroll |
| demo/public/css/tour.css `.pi-steps` | No explicit reduced-motion guard for the `scrollIntoView` and scroll-snap behaviour | SHOULD | Add `@media (prefers-reduced-motion: reduce) { .phase-index .pi-steps { scroll-snap-type: none; } }` and pass `behavior: 'auto'` to `scrollIntoView` |
| demo/public/tour.html, lines after `<body class="tour-page">` | Three stray blank lines added before the skip link | NIT | Delete the blank lines |
| demo/public/js/tour-page.js `goPhase` | Previous/Next do nothing while the HQ model (phase 0) is shown; the panel shows phase 1 but Next goes to 2 | NIT | Document it, or disable Previous and Next when `current === 0` |
| demo/public/tour.html `.recent-projects` | Card `img` alt text is long and repeats the title | NIT | Shorten each alt to the visual detail only |

Checked and passing: 1280 and 390 screenshots show the stepper with no page overflow, current step filled, aria-current="step", labels present, Previous/Next wired. Recent projects: 4 photos load and all 4 `/projects/*.html` targets exist. No em dashes or "The ..." headings in added lines. 3D scene files (buildings, kit.js, real.js, stage.js) have no git changes.
