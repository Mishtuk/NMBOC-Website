# To-do items 7 and 8 (virtual tour)

Checks: kit check-site PASS on /tour.html (`.work/check-todo78.txt`); `node --test` 189/189. Shots: `.work/shots/todo/tour-1280.png`, `tour-390.png` (full page), `tour-before-1280.png`. 3D scene code not touched.

7. "Seven phases" band reformatted (`demo/src/pages/tour.html`, `demo/public/js/tour-page.js` renderIndex, end of `demo/public/css/tour.css`): a row of numbered step buttons 1-7 (current one filled, `aria-current="step"`, each has an `aria-label` like "Phase 3: MEP rough-in"), then one tidy panel with the chosen phase's name and text and Previous / Next / "Show on the model" buttons. Steps drive the stage through the existing `tour.setPhase` and follow the stage's phase. At 390 px the stepper scrolls sideways, shows numbers only, and the current step shows its label. No new motion.
8. New "Recent projects" section right under it: `[[jobcards n=4]]`, the same newest-first photo cards as Home "Latest jobs", each one link to the job page, plus "See every project".

Unsure: I could not find a heading "What you see in the virtual tour" in the repo, so I read it as the phase section on the tour page. The step panel shows the first phase when the HQ model is selected.
