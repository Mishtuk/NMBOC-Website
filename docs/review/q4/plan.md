# Q4 plan: one fixed-set photo viewer (boss planner, base c22f8f5)

Owner brief: "when you click on previews for the images. I would like it to have a consistent preview, so it's just
highlighted picture and it clicks through, but it doesn't switch anything or change. It's just a set amount."
Evidence: `docs/review/q4/survey.md`, `.work/q4/inventory.md`, baseline probe L2 to L9 (0 of 26 multi-photo runs pass).

## Viewer spec
One viewer, `dialog.lb.pv` from `viewer.js`, for every photo preview on the site. Nothing else opens a photo.

**What shows, top to bottom (three rows only)**
1. Top row: heading (fixed for the whole opening) and Close. A job photo: "{Brand}, {Town ST}" (`jobLine`). A photo
   with no job: the fixed heading from Q6. The `.pv-sub` line goes (Q4).
2. Stage: the photo, large, `object-fit: contain`. Prev and next arrows sit on the stage edges (hidden when N = 1).
3. Caption row, one line: the photo's caption on the left ("Phase 2 · Structure and framing", or the category for a
   photo with no phase; ellipsis if too long), and the visible counter "3 of 7" on the right (`.pv-count`, tabular
   figures). The row stays `aria-live="polite"`.

**Removed**: "More from this job" and "Related work" strips (markup, `paintStrip`, `paintMore`, `paintRelated`, the
`.pv-rel-list` arrow-key exception), `relatedWork`, `moreFrom`, `MAX_RELATED`, `viewModel().related`, `jobCount` and
`.pv-sub` (Q4), their tests (`viewer-core.test.mjs`: the relatedWork, MAX_RELATED and R20 tests) and their CSS
(`.pv-rel*`, `.pv-thumb*`, the 1100px two-column grid). `spread` stays (`tourPhotos` uses it). This supersedes r9 H12 /
R20 ("More from this job") and loop-plan-r1's Related work row: record it as **D28** in DECISIONS.md at the gate.

**Set rule** (new pure function in `viewer-core.js`, tested):
`photoSet(index, slug, group = [])` returns `{ job, items, at }` or null for an unknown slug.
- A photo that belongs to a job: that job's photos in phase order (`index.byJob`), whatever group it was clicked in.
- A photo with no job: the photos of `group` that also have no job and are in the index, in group order, no repeats;
  `at` = its place. If it is not in that list, or there is no group: the photo alone.
- `model-*` stills and unknown slugs never join a set (not in the index).
`viewModel(index, slug, phases, group)` builds on it; the set, N and heading are fixed for the opening.

**Group the click came from** (read in `viewer.js` `targetOf`, passed to `openViewer(slug, from, group)`):
slideshow slide or Enter on `.slides-vp`: that viewport's `.slide[data-slug]` slugs in order; `button.photo-open`: the
`button.photo-open[data-slug]` slugs in the same `section` (else the button alone); Projects tile: the gallery's
`li[data-slug]:not([hidden])` slugs; brand dialog "View photo(s)": that card's `j.slugs`.

**Which photo opens**: the one on screen at the click. Slideshows already use `.slide.is-on`; a Projects tile in its
hover cycle opens the layer on screen (`li.dataset.shown`, set by `projects.js`, else `li.dataset.slug`).

**Stepping**: prev/next buttons, ArrowLeft/Right, Home/End, swipe/drag: unchanged code. Ends: wrap (Q1). Per step only
the img attributes, the loading message, the caption text and the counter text change. No other DOM mutation.

**Fixed box**: the stage is the `minmax(0, 1fr)` row of a full-viewport dialog with `auto 1fr auto` rows, and the
caption row is one line, so the stage never changes size while stepping. The img fills the stage box
(`width: 100%; height: 100%; object-fit: contain`), so the img box never changes either (today up to 333 px).

**Lone photo** (N = 1): photo, heading, caption; no arrows, no counter, no drag (Q5).

**Triggers and what they open**
| Trigger | Opens |
|---|---|
| Slideshow slide click, Enter on `.slides-vp` (36 pages, incl. tour panel) | viewer on the shown slide; set by the rule |
| `button.photo-open` (job pages, brand pages, tour one-photo panel) | viewer on that photo |
| Projects "All photos" tile `a.thumb` | viewer on the photo on screen (own or hover layer); plain .webp link if data fails |
| Brand dialog `button.bv-view` | viewer on the card's first photo, set = job or card group, over the brand dialog (Q3) |
| `pb-card` slideshow (retail-build-outs, national-accounts) | stays a page link: mouse goes to the job page; Enter no longer opens the viewer and the "Press Enter to open the photo viewer." description is not set (Q7) |
| Projects job cards, related job cards, logo tiles | unchanged (links / brand dialog), not previews |
| `model-*` stills, news photos, other pages | nothing, unchanged |

**Kept**: native `<dialog>` with showModal (Esc closes, page inert, focus trapped, Tab wrap), focus to Close on open and
back to the opener on close, textContent only, only the photo on screen loads (no new preload), reduced motion (no
fade), alt on the img and alt text as the error message, arrows 48 px, 3D stills do not open.

**Size**: `viewer.js` + `viewer-core.js` today 11 781 + 7 903 = 19 684 bytes: must come out smaller. `site.css` smaller.
No new file, no new library, no new import on any page.

## Open design calls (for the jury of 5; lean in bold)
| Q | Question | Options | Lean |
|---|---|---|---|
| Q1 | Ends of the set | A wrap (last -> first, as today and as the slideshows); B stop, arrow disabled at the ends | **A**: zero code, nothing toggles while stepping, matches the site's slideshows; the visible "7 of 7" -> "1 of 7" shows the set is finite |
| Q2 | Counter wording and place | A "3 of 7" right end of the caption row; B "3 / 7" in the top row by Close; C overlay on the photo | **A**: COPY.md already says "{i} of {n}"; next to the caption it reads as "this photo's place"; no overlay on the photo |
| Q3 | Brand dialog under the viewer | A keep stacked: viewer over the brand dialog, Close returns to "View photos"; B close the brand dialog first | **A**: today's behaviour, focus return already passes, no code |
| Q4 | Sub line "14 photos from this job" | A drop it (the visible counter says it); B keep | **A**: deletion, and it repeats the counter |
| Q5 | Lone photo | A photo, heading, caption only (no arrows, no counter); B also show "1 of 1" | **A**: today's behaviour; "1 of 1" adds nothing |
| Q6 | Heading for a photo with no job (a set can mix categories, and the heading must not change) | A fixed "Photos from NMBOC job sites", the category goes in each caption; B the clicked photo's category (wrong for the other photos of a mixed set) | **A** (COPY.md viewer line to update) |
| Q7 | pb-card slideshows (click = job page, Enter = viewer today) | A stays a link: drop the Enter opening there; B photo opens the viewer, only the "Real NMBOC job" line links | **A**: brief says a card that navigates stays a link; B widens scope |
| Q8 | Set for a job photo clicked in a mixed group (tour panel, Home shows, a 5-slide job show that opens 14) | A its whole job (desktop's reading); B only the clicked group | **A**: a group that mixes jobs would force the heading to change while stepping; one rule everywhere |

## Build items
**V1 the viewer itself** (`viewer.js`, `viewer-core.js`, `.pv*` CSS in `site.css`, `tests/viewer-core.test.mjs`,
the COPY.md viewer line). Delete the strips and their code/tests/CSS; add `photoSet` + tests (job photo ignores the
group; loose photo with a group of job, loose, unknown and repeated slugs -> loose ones in group order with the right
`at`; loose photo not in its group -> alone; no group -> alone; unknown -> null); `openViewer(slug, from, group)`;
`targetOf` returns the group and reads a tile's `dataset.shown || dataset.slug`; counter visible as `.pv-count`; one-line caption row; img fills the stage; pb-card Enter
and aria-description skipped; headings per Q4/Q6. Model: opus.
Accept (probe, after the probe's counter selector reads `.pv-cap .pv-count`, strip reads are null-safe, img box delta
is recorded, and pbcard-enter expects "nothing opens"): every one of the 26 multi-photo runs passes all 9 checks with
otherMutations 0, counterVisible true, stage and img box delta <= 1 px; home-slideshow-loose N = that show's loose
photo count; job-slideshow N = 14; pbcard-enter and pbcard-click open no viewer; `node --test` green; `grep -E
"pv-rel|pv-thumb|pv-more|relatedWork|moreFrom|MAX_RELATED"` in demo/public and demo/tests finds nothing;
viewer.js + viewer-core.js < 19 684 bytes; site.css smaller than at c22f8f5.

**V2 the triggers outside viewer.js** (`projects.js`, `brand-viewer.js`). Projects: keep each hover layer's slug, set
`li.dataset.shown` when a layer shows, delete it when the cycle returns to or settles on the own photo
(V1's viewer already reads it). Brand dialog: `openViewer(j.slugs[0], view, j.slugs)`. Model: sonnet.
Accept: projects-tile-after-hover opened == shown at 1280 (390 has no hover: opens the tile's own photo); the two
brand-dialog runs pass all checks; a brand dialog card whose photos have no job opens with N = that card's photo
count; `node --test` green; projects.js and brand-viewer.js grow by at most 200 bytes together.

No V3: the survey found no other kind of preview (news photos, logo tiles and job cards are not previews).

## Not done (out of scope or dropped)
- Home slideshows are `display:none` at 390: a page photo slot question, not the viewer (Q3b scope; flag to the owner).
- No preloading of the next photo (allowed, not asked for).
- Brand dialog card mini-slideshow stays non-clickable; "View photos" opens the first photo.
- Touch hover and per-filter Projects clicks: same code path, covered by the tile runs.
