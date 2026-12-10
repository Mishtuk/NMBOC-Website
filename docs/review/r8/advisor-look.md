# R8 advisor: first look, buyer's eye (Laptop, 2026-12-10)

Read-only. Sources: `demo/src/pages/index.html`, `demo/public/css/*`, shots in `.work/shots/r7/` and `.work/shots/qa/`.
The shots predate r7 items 1, 2 and 4 (tour state, hero first paint, header theme button), so those defects are not counted.

**Verdict:** go with changes. The site is solid and honest. Its problem is not missing flair. It says everything
twice and labels everything, so the one good idea (a store being built) has to compete for attention.

## Where it is overbearing or busy
- **Home hero card** (`index.html` lines 14-22, `r7/home-1280l-hero.png`). One boxed panel holds an eyebrow, a dimension
  rule, the h1, a 4-line lede, 2 buttons, an Apply link, a boxed emergency note and 2 more links ("Open the full tour",
  "Skip the build"). That is 10 things before the drawing. The box also covers 40% of the drawing.
- **Phone number and "Request service" repeat.** The built Home has the number 7 times and "Request service" 12 times.
  The closer ("What do you need today?") repeats the header, the hero and the action bar.
- **Home phase cards** (`qa/home-1280-light-1.jpg`). Each card has 6 labels: "Real NMBOC job · brand, town",
  "Phase N of 7", the big numeral, the title, the text, then "Covered by" plus links. "Phase 3 of 7" and "03" say the same thing.
- **Tour stage** (`r7/tour-1280l-top.png`, `qa/tour-390-light-0.jpg`). Four control groups sit on or around the model:
  the stepper overlay, Orbit/Walk + zoom + Reset + Pause, the hint line, and Play/Previous/Next. The model also auto-rotates.
  On a phone the controls take more height than the model.
- **Facility maintenance head** (`r7/fm-1280l-top.png`). Six jump links wrap onto two lines under the lede, next to a boxed call panel.
- **Projects filters** (`r7/proj-1280l-top.png`): 3 rows of chips. Already judged (r7 item 8); build it.
- **Brand wall** (`r7/home-1280l-brands.png`): 27 tiles in a 9 by 3 grid. Nothing leads, so nothing is read.

## Where it is flat, generic or forgettable
- **Home below the fold is a template sequence:** service list, job cards, stat band, logo wall, news row, career row,
  three-card closer. Each is fine alone; together they look like any agency site.
- **"NMBOC in four facts"** (`qa/home-1280-light-3.jpg`): "Nationwide project capabilities" is filler. "13-month warranty"
  is the only fact a buyer would remember.
- **Repeated photos on Home:** the yellow-vest slatwall photo is in Services and in the career row; the scaffold photo is in
  Services and in the closer (`r7/home-1280l-services.png`, `r7/home-1280l-closer.png`).
- **"Three ways we work with you"**: half the width is an empty left column, and the ground-up copy is jargon
  ("schedule accountability, quality execution and operational readiness").
- **About head** (`r7/about-1280l-top.png`): three statements stacked, one a cliché ("We do not just build structures").
  Leadership cards use initials tiles ("JF", "SF") that look like placeholders to the owner reading his own page.
- **Inside page heads** (FM, Projects, Request service) are plain H1 plus lede. Nothing ties them to the 3D store, so the
  signature lives on two pages only.

## The changes I would make first (ranked)
1. **Thin the Home hero to five things: eyebrow, h1, a one-line lede, the two buttons, one plain emergency line, and drop the boxed panel.**
   A facility manager reads one message and one action in two seconds, and the drawing gets the room to be the hook.
2. **Let the hero drawing say "store" on the first frame: ghost the finished storefront and sign band in faint lines behind the solid phase 1 lines.**
   The buyer sees a retail store at once, and the "what will it become" layer is the quiet depth the owner asked for.
3. **Cut Home from 7 sections after the hero to 5: fold the facts into one line under the brand wall, and fold "Build a career" into the closer's Apply card, with no photo used twice.**
   A shorter page with no repeats reads as confident, and the owner's managers reach the work faster.
4. **Strip the phase cards to numeral, title, one sentence and the job caption; drop "Phase N of 7" and move "Covered by" to the tour panel only.**
   It is the longest scroll on the site, and fewer labels let the real job photos carry it.
5. **Quiet the tour stage: stepper and Play on the model, Orbit/Walk, zoom and Reset in one small corner group, no auto-rotation until the visitor asks.**
   The model is the show; a construction manager is not a gamer and should not meet a control panel first.
6. **Lead the brand wall with one row of the national chains the buyer knows, landlords as a quieter second line, and a plainer heading than "Trusted by leading brands".**
   Peers' names they recognise do the selling; 27 equal tiles read as a sponsor wall.
7. **Carry one small mark from the 3D into every inside page head: the dimension rule with the phase numbers that page covers (FM "07", Retail build-outs "03-05"), and drop the FM jump-link row.**
   Every page then belongs to the same store story, at almost no cost and with less clutter, not more.
8. **About: one statement, not three, and leadership as names and titles without the initials tiles until real photos exist (rule 7).**
   The owner and his managers will read this page in person; it must look finished and plain-spoken.

## Risks
- **Tech demo.** A wireframe on an endless CAD grid, plus orbit, walk and zoom, reads as software. In dark mode the white
  lines on near-black (`r7/home-1280d-hero.png`) look like a sci-fi screen. Keep the dark paper close to the navy band,
  not black, and keep the controls hidden until used (change 5).
- **Toy, not job site.** The tour's top third is flat green grass with sprite trees and small cars (`r7/tour-1280l-top.png`).
  R7 items 3, 7 and 10 fix this; do them before adding anything new to the 3D.
- **General construction.** The hero opens on a steel skeleton, the ground-up photo is scaffold and fencing, and About says
  "build structures". Retail only shows at phases 5-6. Change 2 and the storefront-first camera at phase 6 (r7 item 3)
  answer this; also prefer storefront and sales-floor photos over raw framing on first screens.
- **Template.** Logo wall, stat band, news carousel and three-card closer are the common agency set. Changes 3 and 6
  remove most of the resemblance without new parts.
- **Adding to fix "eye-catching".** The danger this round is new motion, gradients or effects. Every change above
  removes or quiets something except change 2, and that one is drawn in the existing lines, not animated.
