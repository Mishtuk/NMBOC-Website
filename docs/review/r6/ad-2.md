# R6 art direction 2 (art director, 2026-12-07)

Shots: `.work/shots/r6/ad2/` (headless swiftshader, 1440x900 and 390x844, light and dark; `*-tN` = N ms after
navigation, numbered = full page; `tour-*-bE/bF` = `#b=E/#b=F` at 6 s; `tour-1440-light-models` = Project models in
view). MAD = mean abs pixel difference against the last timed frame (`log.txt`). The in-progress G model was ignored.

## Home: 4 / 5
The hero is back to the skeleton line drawing, and first paint equals settled: 1440 light t600-t8000 0.00%, 390
0.34% then 0.00%, dark about 1.2% (line weight only, not visible). Latest jobs are now tidy aligned cards, each with a
real-data line ("Anchor store. 7 photos, phases 1 to 3 ..."). They are crisp: srcset reaches 960/1600w and
`sizes` is 380px, so DPR 2 gets 960. The career block is right-sized.

## /tour.html: 4 / 5
At 1440 the layout, stepper and control row are clean. Dark mode is now a green ground (not gloomy). The camera no
longer dollies. Project models now show the sunny type stills. `#b=E` (Sunnyside) and `#b=F` (Ocean City) read as
real streets and fill the stage.

## /careers.html: 4.5 / 5
The photo overlap, the 390 email button, the owner-placeholder style and the hero crop are all fixed. The page now
reads as finished.

## Buttons (retail-build-outs, request-a-bid, facility-maintenance): 4.5 / 5
48 px, primary first, no wrapped labels in light or dark. "Turn on 3D view" now sits under the caption.

## ad-1 items
Fixed: 1, 3, 4 (panel text is server-rendered), 5, 7, 8, 10, 11, 12, 13, 14. Partly fixed: 6 (chips wrap, but
chip 7 is alone on row 2) and 9 (the toggle still clips the panel photo edge). Not fixed: 2.

## Remaining (no Blockers)
1. **Should**: Home career `.actions` (`src/pages/index.html:162`) still puts "See careers" (`btn-2`) before
   "Apply now". Swap them so `.btn` comes first, as on every other page.
2. **Should**: in the job-model views (`#b=E`, `#b=F`, 1440 and 390), no stepper dot is active and no picker button
   is pressed. "Previous/Next" also stay visible, so the user can't tell where they are. In
   `public/js/tour-page.js` / stage state, when a job model is open, hide `.tour-band` and the Previous/Next pair
   (or mark phase 6 active and disable stepping). Add a "Real job" pressed chip in the picker so the panel has a
   selected state.
3. **Should**: the E/F scenes sit on a flat grey slab that runs to a grey horizon (Ocean City also has a grey
   overcast sky). This is the gloom T2 asked to remove. Use the same clear-day sky and the warmer ground tint as
   A/B/C beyond the block (`public/js/tour/buildings/sunnyside.js`, `oceancity.js` ground/sky colours).
4. **Should**: on Project models, the Sunnyside (E) and Ocean City (F) cards still show the generic anchor/pad still,
   and the section still says "3D models of our real jobs are coming" with a "Model to come" chip. In
   `tour-page.js:49-51`, when `job.model` is set, use that model's still (`/media/model-e-6-*.webp`, etc.) and add a
   small "3D model" tag. In `src/pages/tour.html:66-67`, change the lede to "Some real jobs have their own 3D
   model; the rest open the model of their store type", and drop the chip.
5. **Should**: at 1440, the tour's first paint differs from settled (MAD 8.3% from t150 to t6000). The picker area is
   blank white, and the stepper, control row, Play/Prev/Next and panel photo all pop in after JS. Server-render the
   picker (Anchor `aria-pressed="true"`) and the stepper band in `tour.html`, and reserve the control row's height
   (`.tour-controls{min-height:48px}`).
6. **Should**: Home 390 latest jobs stack as 6 full-width cards, about 2,000 px of page. At <640, make
   `#job-log` compact rows (a 112 px thumbnail left, text right), or show 3 and let "See every job" carry the rest.
7. **Should**: on the Home hero at 1440 light, the phase-stepper card under the model sits about 30 px lower at
   first paint, then moves up (t150 vs t600). Give `.build__track`/stepper its final position in CSS before JS
   (`public/css/hero.css`, `html.build-scroll .build__track`).
8. **Nice**: the Seven phases `.phase-chips` wrap with chip 7 alone at 1440. Tighten the chip padding/gap so all 7
   fit on one row at ≥1200.
9. **Nice**: the anchor row of Project models scrolls sideways with a card cut at the right edge and no cue. Wrap it
   to 2 rows, or add a fade and an arrow.
