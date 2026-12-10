# Jury vote: the phone user (lens: 390 px, one thumb, mobile data, 3D slow or off)

Evidence used: `r8-evidence.md` (E) and `r8-restrained-design.md` (R), plus the 390 shots in `.work/shots/r8/before/` (hero frames, `v-home-390l`, `v-tour-390l`) and `.work/shots/r8/proto/p-*390*`. I did not open a browser. "No evidence, my judgment" is stated where that is the case.

What the 390 shots show today: the first screen holds the concept banner (2 lines), logo and Menu, a 3-line h1, two buttons, "Apply for a job" link, then the wireframe, then the lede and emergency line cut by the fold. A fixed bottom bar (Emergency, Service, Bid, Apply, plus a round theme button) is always on. The first real photo is well below the fold. The Tour at 390 spends about 530 px of 844 on title, 4 building buttons, stepper and caption before the model starts.

## 1. Votes

| # | Vote | Score | Reason |
|---|---|---|---|
| C1 | GOOD | 3 | `p-home-390l-jobs.png`: the dots and "Phases 1 to 3" fit on one extra line under the caption, no new scroll block; it gives the "look closer" layer (R pattern 6) at near-zero cost. |
| C2 | GOOD IF | 4 | `p-home-390l-ways.png` already works as three stacked rows with dots; GOOD only if at 390 it stays stacked rows and does not become a 7-column table that needs a sideways scroll or 10 px numerals. |
| C3 | GOOD | 2 | Line strengths cost nothing in layout (direction.md: "390 no change"); at 390 the drawing is about 200 px wide, so thin lines may vanish, so the thick line must hold on a small screen. No evidence, my judgment. |
| C4 | GOOD IF | 2 | `p-home-390l-foot.png` shows it reads well and is small; GOOD if it is under about 80 px tall, is a static drawing under reduced motion, and never sits between the phone number and the footer address. Adds scroll length, so keep it short. |
| C5 | GOOD | 4 | `p-job-390l-photos.png`: dots row above a 2-column grid with the phase number in each caption works with one thumb; direction.md puts the photo in the first screen at 390, which today it often is not. |
| C6 | GOOD | 4 | Direction.md: 7 ruled rows at 48 px replace pills plus a repeat panel plus 3 buttons; on the Tour shot the controls already exceed the model height, so fewer, larger rows help (E 4.1). |
| C7 | GOOD | 2 | Hover rules do nothing on a phone, and "photos and cards never move" removes accidental sticky-hover jumps on tap; harmless and free. No evidence, my judgment. |
| C8 | GOOD IF | 3 | Moving the real photo band up helps the phone (the service page photos are 4 small thumbs at the very bottom, direction.md); GOOD if the dots in the head add one line only and the heading, button and photo stay in the first screen. |
| C9 | GOOD IF | 3 | A store that reads as retail at once helps the 390 first frame (`390-light-first.png` is a grey grid with an unclear shape); GOOD if it is the same draw cost and does not add faint lines that turn to noise at 200 px wide. |
| C10 | BAD | 2 | A label and value row per phase is more small type on a 390 screen; the Tour caption (`390-light-045.png`) is already one title, one sentence, one link row. Add it only on the 1280 view, and not at 390 where small type fails the 14 px floor. |
| C11 | GOOD | 1 | A date suffix on counts costs a few characters and builds trust (E 1.4, Hut 8 in R). Keep it short ("as of 2026") so it does not wrap. |
| C12 | GOOD | 2 | One curve and short durations means less running animation on weak phones and a calmer feel (R pattern 8, NN/g duration). Not visible in a still, so low weight. |
| C13 | GOOD IF | 4 | `content-visibility` on long lists helps phone speed on data (E 5.1, B3); GOOD if scroll reveals play once, never hide text or photos until they fire, and show everything when JS or the effect fails (E 3.2). |
| C14 | GOOD IF | 1 | Dark mode glow is only for those who chose dark; GOOD if it is not extra GPU work on phones (round 7 K9). No evidence, my judgment. |
| C15 | GOOD IF | 5 | The shot shows the phone hero is already near the right shape; the cut is good (fewer things above the fold, E 1.2, 1.3), but the version with a boxed panel removed is better for a phone: GOOD IF the emergency number stays a tappable 48 px line in the first two screens and the Apply link keeps 48 px height. See section 5. |
| C16 | GOOD | 4 | Fewer sections means a shorter phone page and less data to load; no photo shown twice saves bytes (E 4.2 gap, R counter 4 and 5). |
| C17 | GOOD | 3 | The phase cards are tall at 390; dropping "Phase N of 7" and "Covered by" shortens the page (R pattern 4, under 100 words per section). |
| C18 | GOOD IF | 5 | `v-tour-390l.png`: 4 building buttons plus stepper take about 380 px before the model; 3 quiet groups help only if each target stays 48 px high and the model gets more of the screen. Stopping auto-rotation is right (E 3.4, WCAG 2.2.2). The 390 shot at `tour-phone` must show the model start higher up than y=530 or this has failed. |
| C19 | GOOD | 2 | One row of chains means less scroll and fewer logos to download; plainer heading is fine (E 4.3). |
| C20 | GOOD | 2 | A statement instead of three, and names without initials tiles, shortens the About page at 390; no evidence, my judgment. |
| C21 | GOOD | 3 | The jump-link row is a wrapped chip block at 390 that pushes the first photo down; drop it (E 3.1 principle: do not add steps to reach content). |
| C22 | GOOD IF | 5 | 7 phone numbers and 12 "Request service" on Home is too many on a long phone page, but the phone user needs the number in reach; GOOD if the sticky bottom bar and one hero number stay, as the bar already gives one-thumb access (E 2.2: 64% want contact info). Cut the in-page repeats, not the bar. |
| C23 | GOOD | 2 | Navy-near paper in dark mode is easier to read outdoors on a phone than near-black (E 6.1 says light is better for most; dark is a choice). No evidence beyond that, my judgment. |
| C24 | GOOD IF | 1 | Lime ground is loud in the Tour shot (`v-tour-390l.png`, `390-light-045.png`); an option shown to the owner is fine. It is a colour change only, no layout cost. |
| C25 | BAD | 5 | The 390 hero passes today (direction.md "Leave it"; shot `390-light-first.png`): headline, two buttons, drawing in the first screen. Replacing it with a step control or static strip adds controls and a new thing to tap. NN/g says provide a simpler version on mobile (E 3.1), and the site already does that. Keep the current one; add only a static poster when 3D is slow or off. |
| C26 | GOOD IF | 3 | A cut-away roof at phase 4 helps a small model read; GOOD if the camera shots are wider on portrait so the building is not cropped (the 390 Tour shot at phase 6 already crops the building edges). |
| C27 | GOOD IF | 4 | Theme button in the header and the 14 px floor both help phone; GOOD if the header theme button does not make the header taller and the bottom-bar round theme button is removed so the two do not both show (it overlaps the right edge of the bar's Apply cell in every shot). |
| C28 | GOOD | 1 | Finished-looking About and Careers matter, but not more on a phone than anywhere else; no evidence, my judgment. |
| C29 | BAD | 3 | A sharper hero "within the same frame time" is measured on a laptop iGPU; no phone number was given, and a phone is weaker. Soft trees and a fogged ground cost fragment work. Do fog and soft trees if they are cheaper; hold "sharper hero" until phone frame time is shown. (E 3.6: heavy canvas hurts LCP; the owner's own tests count.) |
| C30 | GOOD IF | 3 | One row of filters at 390 must scroll sideways or wrap; GOOD only if it is a horizontal chip row with 48 px chips, or a select, not a clipped row. Job log columns at 390 need a stacked layout. |
| C31 | GOOD | 3 | 4 columns of logos on phones is the right call at 390 if each tile stays readable, and a news row not cut mid-card removes a scroll trap; check logo size at 390. |
| C32 | BAD | 3 | New model detail (car, excavator, soil, trees) and 21 re-shot stills add triangles and image bytes for the same 390 px screen; the extra realism is not visible at that width. Do the stills re-shoot only if the new stills are smaller files (E 5.2: speed is trust). |

## 2. Already good, do not touch

1. The fixed bottom bar (Emergency, Service, Bid, Apply): one-thumb reach to the phone and the bid form on every page (E 2.2). Only fix the theme circle overlapping it.
2. The 390 home first screen: headline, two 48 px buttons and the drawing before the fold (direction.md "Passes", `390-light-first.png`).
3. The Tour two-row stepper at 390 with the big phase number, title, one sentence and links under the model (`390-light-045.png`).
4. The 2-column photo grid on the job page and the real photos with short captions (`p-job-390l-photos.png`).
5. Plain-text lede and emergency line (911 first, then 888 number) so key facts are not only inside the animation (E 3.2).

## 3. Bad on the site today that no candidate fixes

1. The concept banner takes 2 lines (about 45 px) above the logo on every page, so the h1 and buttons start lower than needed. Make it one line or collapse it after first view.
2. The round theme button floats over the bottom bar's right edge and crowds "Apply" (every 390 shot). The bar plus button also covers about 56 px of content at the bottom, including the emergency line on the first screen.
3. The emergency line with the 888 number is cut by the fold in the first screen, and the number is a small underlined inline link, not a 48 px target. Make it a full-width tap row.
4. The Tour page puts building choice (4 buttons in 2 rows), stepper and caption above the model; the model starts at about y=530 of 844 (`v-tour-390l.png`). C18 helps but does not move the model up enough by itself.
5. No stated phone fallback when the 3D is slow or off: the hero image is a drawing that draws in, with no poster photo of a finished NMBOC store. No candidate sets a static poster as the first paint (E 3.6 advice).

## 4. Top 5 and bottom 3

Top 5: C15 (with the cleaner version), C22 (cut repeats, keep the bar), C18 (Tour controls), C5 (job page index and photo first), C6 (Tour phase index).

Bottom 3: C25 (replace the phone hero), C10 (more small type per phase), C29 (sharper hero before phone cost is known). C32 is next worst.

## 5. Housekeeping and conflicts

Housekeeping: no objection. Font preload and `fetchpriority` on the Home main image help mobile LCP directly (E 5.1). Add one item: preload only the one font weight in the first screen, not all weights, because data is limited on a phone. The `tour.css` change for service pages helps phone bytes too. Rebuild the stills last, fine.

Conflicts:
- C15, two versions: choose the advisor's version (remove the boxed panel) for phones, but keep the designer's "five things only" at the top. At 390 the panel is a box that adds padding and borders. Without it, the h1, two buttons and drawing can all sit in the first screen with room for one emergency line. Keep the emergency line as plain text with a 48 px tap target.
- C25 against the current phone hero: the current hero wins. Do not replace it. The phone hero is already a calm, stacked layout that passes. Only add a static poster for the slow or off case and keep reduced motion showing the seven stills.
- C18 against C6: both cut Tour controls; do them as one change so the Tour phone layout is edited once, and the 390 shot must show the model starting higher.
- C22 against the bottom bar: C22 cuts repeats of "Request service" and the phone number in the page body; it must not touch the bottom bar. If a juror wants the bar gone for "less clutter", I vote against that.
- C16 against C8: both move photos around. Shorter Home page is good, but the service pages need their photo band moved up first. Both are fine at 390 if no photo repeats.
