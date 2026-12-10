# R8 ruling (judge, 2026-12-10)

Owner's goal for the round: "eye catching but not over bearing and simple yet complex."

Inputs: `CONTEXT.md`, `DECISIONS.md` (D15 to D27), `docs/review/r8/{brief,candidates,direction,advisor-look,advisor-build}.md`,
the 7 jury files in `docs/review/r8/jury/`, `docs/research/r8-evidence.md` (E), `docs/research/r8-restrained-design.md` (R),
`docs/review/r7/ruling.md`, `docs/TODO.md` item 7, and the code where a ruling needed a fact (`home-core.js` `coveredBy()`,
`hero-mode.js`, `retail-build-outs.html`, `index.html` phase cards).

Shots I opened myself: proto `p-home-1280l-hero`, `p-home-1280d-hero`, `p-home-1280l-ways`, `p-home-390l-ways`,
`p-home-1280l-jobs`, `p-home-1280l-foot`, `p-home-1280d-foot`, `p-job-1280l-photos`; before `v-home-1280l`, `v-home-390l`,
`v-tour-1280l`. What I saw that shaped the ruling:
- Proto hero against before hero at 1280: the panel is shorter and calmer, but the WebGL first frame looks the same in both. The line
  strengths (C3) are not really shown yet, so C3 is checked on the built hero frames, not on the prototype.
- The first hero frame is a steel box with joists on a CAD grid. Nothing in it says "store". The advisor's "general construction"
  risk is real.
- The chart (`p-home-1280l-ways`) reads at once. The full-height column guides add a fence of grey lines that the numbered header
  already does the job of.
- Job cards (`p-home-1280l-jobs`): the dots are quiet and read as a bar first. The words "Anchor store" beside them are our own label.
- Footer drawing (`p-home-1280l-foot`): calm, retail-shaped, sits where nothing else lives.
- Phone (`p-home-390l-ways`, `v-home-390l`): the round theme button overlaps the bottom bar's Apply cell. The concept bar takes two lines.
- Tour (`v-tour-1280l`): the lime ground and the boxed control row are the loudest things on the site.

Votes: G = good, IF = good if (conditions), B = bad. Count = good votes (G plus IF) against bad.

## 1. Tally

| # | Candidate (short) | Buyer | Owner | Restraint | Craft | Phone | Access | Trust | Count | Ruling |
|---|---|---|---|---|---|---|---|---|---|---|
| C1 | Phase line on job cards and job log | G | IF | IF | G | G | IF | IF | 7-0 | BUILD WITH CONDITIONS |
| C2 | "Three ways" becomes one chart | IF | IF | IF | IF | IF | IF | IF | 7-0 | BUILD WITH CONDITIONS |
| C3 | Hero: three line strengths | G | G | G | IF | G | IF | G | 7-0 | BUILD WITH CONDITIONS |
| C4 | Store drawing across the top of the footer | IF | G | IF | G | IF | IF | IF | 7-0 | BUILD WITH CONDITIONS (static, no wipe) |
| C5 | Job page phase index beside the photos | G | IF | IF | G | G | IF | IF | 7-0 | BUILD WITH CONDITIONS |
| C6 | Tour "Seven phases" band as a 7-row index | G | G | G | IF | G | G | G | 7-0 | BUILD (one order with C18) |
| C7 | Marks move, nothing else does | G | G | IF | G | G | IF | G | 7-0 | BUILD WITH CONDITIONS |
| C8 | Service pages: head dots, photo band up | G | IF | IF | IF | IF | IF | IF | 7-0 | BUILD WITH CONDITIONS (photo band only; head dots dropped) |
| C9 | Faint finished storefront in the first hero frame | G | G | B | IF | IF | IF | G | 6-1 | BUILD WITH CONDITIONS (kill test) |
| C10 | Label and value row per phase | IF | IF | B | G | B | IF | B | 4-3 | DROP |
| C11 | "As of" date on counts | G | IF | IF | G | G | G | G | 7-0 | BUILD WITH CONDITIONS |
| C12 | One fixed motion set | G | G | G | G | G | G | G | 7-0 | BUILD |
| C13 | Play-once reveals, content-visibility, dialog transitions | IF | G | IF | IF | IF | IF | G | 7-0 | BUILD WITH CONDITIONS (no new reveals) |
| C14 | Dark-mode glow at phase 6 and up | B | IF | B | G | IF | IF | IF | 5-2 | DEFER |
| C15 | Hero panel cut to five things | IF | IF | G | IF | IF | IF | IF | 7-0 | BUILD WITH CONDITIONS (designer version) |
| C16 | Home from 7 sections to 5 | G | IF | G | IF | G | G | IF | 7-0 | BUILD WITH CONDITIONS |
| C17 | Home phase cards trimmed | G | G | G | G | G | G | IF | 7-0 | BUILD WITH CONDITIONS |
| C18 | Tour controls in 3 quiet groups, no auto-rotation | IF | G | G | G | IF | IF | G | 7-0 | BUILD WITH CONDITIONS |
| C19 | Brand wall: chains first, plain heading | G | IF | G | G | G | G | IF | 7-0 | BUILD WITH CONDITIONS |
| C20 | About: one statement, no initials tiles | IF | G | G | IF | G | IF | G | 7-0 | BUILD (one order with C28) |
| C21 | Drop the FM jump-link row | B | G | G | G | G | G | G | 6-1 | BUILD |
| C22 | Cut repeated phone and "Request service" | IF | G | G | IF | IF | G | IF | 7-0 | BUILD WITH CONDITIONS |
| C23 | Dark paper closer to navy | G | G | G | IF | G | IF | G | 7-0 | OWNER OPTION |
| C24 | Light theme 3D ground (lime) | IF | IF | IF | IF | IF | IF | G | 7-0 | OWNER OPTION |
| C25 | Phones: step control or strip instead of scroll build | IF | G | IF | IF | B | IF | IF | 6-1 | DEFER (real-phone test) |
| C26 | r7 item 3: per-phase cameras, phase 4 roof | G | G | IF | G | IF | IF | IF | 7-0 | BUILD WITH CONDITIONS (finish first) |
| C27 | r7 item 4: header theme button, form, 14 px | G | G | G | G | IF | G | G | 7-0 | BUILD WITH CONDITIONS (finish first) |
| C28 | r7 item 5: About and Careers finished | G | G | G | G | G | IF | G | 7-0 | BUILD |
| C29 | r7 item 7: fogged ground, soft trees, sharper hero | IF | IF | G | IF | B | IF | IF | 6-1 | BUILD WITH CONDITIONS (no phone ratio rise) |
| C30 | r7 item 8: Projects filters, log, captions | G | G | G | G | IF | IF | IF | 7-0 | BUILD WITH CONDITIONS |
| C31 | r7 item 9: Ross cover, news row, logo balance | G | G | G | G | G | IF | G | 7-0 | BUILD WITH CONDITIONS |
| C32 | r7 item 10: model realism, then 21 stills | B | IF | IF | IF | B | B | IF | 4-3 | DEFER (realism); stills re-shoot stays in the final step |

Where I ruled against a majority or a BAD vote:
- **C10, DROP (4-3 for).** Three of the four good votes require the durations to go, and without them nothing new is left: "what happens" is already the card sentence (E 2.3, E 4.3 on unsourced numbers; owner removed small labels in round 3).
- **C14, DEFER (5-2 for).** This round's own design rule is "nothing glows" (direction section 5), and the dark hero is already the best screen, so the one candidate that only adds brightness to it waits until the owner has picked the dark paper (C23).
- **C23, OWNER OPTION (7-0 for).** The dark paper is a palette token, and the brief's fixed limit says a palette change is shown to the owner as options first, never rolled out.
- **C25, DEFER (6-1 for).** D20 is an owner ruling that the Home hero builds as you scroll, the 390 first screen passes (designer and phone juror), and R item 10 itself says "test on a real phone before it ships".
- **C32, DEFER (4-3 for).** The brief says performance must not get worse, E 3.6 finds no evidence that 3D realism helps a buyer, and the three "good if" votes all push it to last; the stills re-shoot it carried is still done, because the stale hashes need it.
- **C8 head dots, DROP (inside a 7-0 GOOD IF).** A fourth home for the same mark turns it into wallpaper (restraint cap, craft's own warning), and the head dots would also repeat a coverage claim NMBOC never published.
- **C9, BUILD over the restraint BAD.** CONTEXT (owner, 2026-12-03) says the site must never read as general construction, and the first glance is judged before any scroll (E 1.1, E 1.2 on prototypicality); C3 pays for it by quieting three other layers, and a kill test (section 2) removes it if the frame gets busier.
- **C21, BUILD over the buyer BAD.** Direction section 5 says remove a control before adding one, the page is navigable by its headings (access juror), and C8 moves proof higher, so six wrapped chips beside a call panel is a third way to move down one short page.
- **C29, BUILD over the phone BAD.** I take the phone juror's own condition: fog and soft trees are cheaper, and the pixel-ratio rise is limited to the desktop path, so phones pay nothing.
- **C4 wipe animation dropped (craft and designer wanted it).** E 3.3 says motion with no job hurts, and this round adds no new moving thing; a still drawing also makes reduced motion a no-op.

## 2. What is good for the site (build)

Twenty build items, merged where candidates overlap. Each has its accepted conditions as checks. The shared checks in
direction section 8 apply to every item (tests pass, check-site passes, CLS about 0, no sideways scroll 320 to 1600, 48 px
targets, contrast script prints no FAIL in light and dark, 14 px floor, nothing new moves under reduced motion, shots at 1280
and true 390 in light and dark).

### Cap: how many new marks the site takes
- **Four visible additions this round, no more:** the phase line on jobs (C1), the services chart (C2), the job page phase index
  (C5), and the footer drawing (C4). C9 is allowed only as a change inside the hero drawing that already exists, and only if
  it passes its kill test.
- **The phase dots live in exactly four places:** job cards (wherever the card component renders: Home and Tour), the
  Projects job log, the Home services chart, and the job page rail. Not in service page heads, not on About, not in the header.
- **No new moving things.** The only new motion is the 180 ms corner marks on hover or focus of cards that open something (C7).
  The footer drawing is still. No new scroll reveals.
- **Out by the cap:** C8 head dots, C9 beyond the storefront face, C10, C14, the footer wipe, a second footer drawing (`elev-d`
  HQ), the chart's column guides, the job rail's hover ring and `scroll-target-group`.
- Everything in the "remove or quiet" list is free under the cap: it is what pays for the four additions.

### Phase dot rules (shared by C1, C2, C5)
One component, built once in shared CSS by Track A, used by the others. A coder can check each line:
- One wrapper per row with `role="img"` and an `aria-label` that says the same as the visible words. Never seven announced elements.
- Visible words beside the dots everywhere except the Projects job log. In the log the cell carries visually hidden text equal to
  the label, under a `<th>` "Phases".
- Filled and empty dots differ by shape (solid against ring), not by tone alone. The empty ring reaches 3:1 against its section
  background in both themes (contrast script).
- On jobs the dots mean **photos from that phase**, never "progress" or "what we did". Only the Home chart uses dots for coverage.
- Dots never move and never fill on their own. Only `.plx` rows on job pages are links.

### Build list

| # | Item (candidates) | Accepted conditions (checks) |
|---|---|---|
| G1 | **Finish r7 item 4** (C27): header theme button, dark menu edge, request-service form fixes, 14 px floor | r7 item 4 done-when, plus: the floating theme button is gone at every width; on phones the theme control is a real fifth cell of the bottom bar, same height, with an accessible name, overlapping nothing (today it covers the Apply cell); the header is not taller than today; error submit puts focus on the summary |
| G2 | **Finish r7 item 3** (C26): per-phase tour cameras, anchor phase 4 roof closed | r7 item 3 done-when, plus: the cut-away is a camera or a ghosted deck edge, never a label or callout; at 390 portrait both anchor wings are in frame and no building edge is cropped; reduced motion still cuts; frame time no worse |
| G3 | **Motion set and shared tokens** (C12) | Tokens in `:root`: `--ease-pen: cubic-bezier(.2,.7,.2,1)`, `--t-fast: 120ms` (colour), `--t-mark: 180ms` (a mark moving), `--t-reveal: 450ms` (existing reveals). The 3D phase tween keeps its current flash-safe timing. All inside `prefers-reduced-motion: no-preference`; the global kill switch still covers them; no new duration literal outside the tokens |
| G4 | **Marks move, nothing else does** (C7) | Crop marks off at rest except `.sig .frame`; they appear on hover and `:focus-visible` only on cards that open something; the focus ring is separate and always shown; no `scale(` on any hover image rule and no hover `box-shadow` (grep); under 640 the marks sit inside the photo and show on focus only; no sideways scroll at 320 from `overflow: visible`; reduced motion shows the end state with no transition |
| G5 | **Phase line on every job** (C1, with C17's card trim on the job cards) | Replaces the grey `jobcard-d` sentence (net zero), so card height at 1280 is not taller than today. Wording: "7 photos from phases 1 to 3", "1 photo from phase 5", "6 photos from phases 1 to 3 and 5". No store type word ("Anchor store" is our label, confirmed for 0 of 13 jobs). Filled dots match `jobs.json` (test: Columbia, MD is 1, 2, 3; Sunnyside, NY is 1, 2, 3, 5). Fix the Lake Grove and Brick phase tags that contradict their captions before the dots ship. Projects job log gets a Phases column (see G15) |
| G6 | **Services chart** (C2) | Only after the fact ruling in section 5 is in `coveredBy()`. Rows: Retail build-outs 1 and 3 to 6 (phase 2 hollow), Ground-up retail 1 to 6, Facility maintenance 7. No full-height column guides; the numbered header row (`aria-hidden`) stays at 1100 and up. Each track `role="img"`, label such as "Retail build-outs: phases 1 and 3 to 6 of 7", and the same words visible beside or under the dots, muted text at 4.5:1. At 390 the rows stay stacked with dots of 10 px or more. Lede: "A store's life in seven phases, and which of our services takes each one." Rewrite the ground-up line that reads "schedule accountability, quality execution and operational readiness" into plain words. No motion, no hover. Built in the same order as G8 so Home does not get longer |
| G7 | **Quieter hero panel and three line strengths** (C15 designer version, C3) | At 1100 and up the boxed panel stays and holds: eyebrow and rule, h1, lede, the two buttons with the Apply link, one emergency line. Lede shortened to two lines at 1280 that still name retail, national brands and the three services (writer confirms; e.g. "Retail build-outs, ground-up stores and 24/7 maintenance for national brands and landlords."). Emergency line: no fill, 2 px `--error` left rule, same words, at every width. "Open the full tour" and "Skip the build" move into the stepper box at 1100 and up; each link exists once in the DOM (`display: none` on the other copy); tab order buttons, Apply, emergency phone, tour, skip, dots. Panel ends at least 60 px higher at 1280 by 800. Line strengths per direction section 4.3 table, the same values in the SVG first paint and the WebGL ghost lines, no visible change between frames `first` and `000`; drop the 1.35 px SVG width if it jumps; at 390 the structure lines are still clearly the strongest. After the panel shrinks, re-check the hero framing so less of the store hides behind the panel. `flicker.mjs` and frame time no worse |
| G8 | **Home: fewer sections, fewer repeats, plainer cards** (C16, C17, C22, C11) | After the hero, five sections in this order: services chart, Latest jobs, brand wall with one facts line under it, news row, closer. The career row folds into the closer's Apply card. The facts line keeps the 13-month warranty, 24/7 response, "Nationwide" (plain, replacing "Nationwide project capabilities", linked to the existing `where-we-build` pages) and the years since 2001, with an "as of" year filled at build time (C11: `<time datetime>`, no badge, never typed by hand). No photo appears twice on Home (test: unique photo slugs in built `index.html`). Phase cards: numeral, title, one sentence, job caption; "Phase N of 7" and "Covered by" removed; the h2's accessible name still says the phase number (drop `aria-hidden` on the numeral or add hidden text). Phase 1 sentence covers both remodel and new pad (section 5). Captions add brand and town only where NMBOC's own post names them (D18). Repeats on built Home at 1280: the phone number shows at most 3 times (header, hero emergency line, footer); "Request service" uses exactly those words and shows at most 4 times (header, hero, closer, footer page list); the two links under the closer go. The header and the phone bottom bar are not touched. Page shorter than today at 1280 and 390 |
| G9 | **Brand wall and Home finish** (C19, C31) | Row one: the national retail chains from the CONTEXT client list that already have logos in `brands.json`, in alphabetical order (no ranking claim). Landlords and others on a quieter second line (smaller scale, logos unaltered). Heading with no unsourced claim, no "leading" or "trusted" (writer picks, e.g. "Some of the brands we work for"). Every logo keeps its alt text. Then r7 item 9 done-when: Ross cover is `job-anchor-sunnyside-ny-p5-3`, no Guitar Center sign on a Ross card, logos balanced by eye, 4 columns at 390, news row shows whole cards with arrow buttons and traps no focus. Local preview only (D27) |
| G10 | **Ghost storefront in the first hero frame** (C9) | Only the finished anchor's front face: parapet line, a blank sign band rectangle, glazing and entry outlines. Drawn at the context weight (opacity .34 or lower). No text, logo or lettering in the sign band. Lives in the existing first-paint SVG (adds 2 KB or less) and the WebGL ghost lines match it. **Kill test**, judged by the designer's review on first frames at 1280 and 390, light and dark, after G7 and G16: the structure lines must still read first and the shape must read as a storefront. If the 390 strip turns to noise, omit it below 640. If 1280 fails, remove C9 entirely and keep C3 |
| G11 | **Footer store drawing** (C4) | Generated by a tool from the live model (`elevation.mjs`, from the prototype), after G2 changes the anchor. One drawing (`elev-a`) on every page, at the top of the footer, never behind text, `aria-hidden`. **Static: no wipe, no animation**. No sign lettering or brand marks. Fixed-height box (CLS 0), at most 136 px tall at 1280 and 80 px at 390. HTML grows 5 KB or less per page, no new request. `data-model` staleness test like the hero drawing |
| G12 | **Job page phase index** (C5, replaces r7 item 6) | Rail is a `<nav aria-label="Photos by build phase">` with an `<ol>`, before the grid in the DOM. Sticky only at 1100 px and wider; below that it is a row of seven dots with numbers above the grid. Rows with photos are links, 48 px tall; rows without photos are plain text reading "no photos posted" (not "none yet": a finished job has no phase 6 photos and is not unfinished). One line under the list: "Sorted by build phase, as read from each photo." Standard focus ring; no extra hover ring on the dot; `:target` outline on arrival kept; `scroll-margin-top: 7rem`; no `scroll-target-group`. Captions: first photo of a phase "05 Fixtures and storefront", the rest "Phase 5". Counts add up to the photo total; each link lands on a photo whose caption names that phase. Head facts: Store, Town, and Stage only where the post caption states it. r7 item 6 points kept: no empty band above the breadcrumb, "Columbia, MD" with the comma, headings "Photos", "In 3D", "Related work", first photo inside the first screen at 390. "In 3D" gets the caption "A typical retail store in 3D, not this building." No `content-visibility` on this page |
| G13 | **Tour: one control language, no auto-rotation** (C18, C6) | Designer spec in direction section 4.6. Picker, tool bar and Play/Previous/Next become three groups, each `role="group"` with a label, outer 1 px border at 3:1, selected state shown by fill and `aria-pressed`, every target 48 px, focus ring visible, Play stays visible. The "Seven phases" band becomes 7 ruled rows, one button each, DOM order equals visual order, current row `aria-current="step"`, no second panel. (Owner's TODO item 7 asked for this band to be reformatted; no record shows the pills were his words.) Auto-rotation is off on load on Tour (`tour-page.js` 215) and Home (`home.js` 87); the existing pause control becomes a labelled start and stop. At 1280 by 800 the first screen shows at most 5 bordered boxes. At 390 the model starts higher than today's y of about 530, target 430 or less; `tour-phone` passes. The phase changes from three places only: stepper, Previous and Next, index rows |
| G14 | **3D look: fog, soft trees, sharper desktop hero** (C29) | r7 item 7 done-when, plus: the pixel-ratio rise applies to the 1100 px and wider path only; phones keep today's ratio; the ground colour is read from the existing palette token so C24 can later swap it with no code change; light probe only if 2x crops look the same. Frame time measured once, before and after, together with the stage changes of G7 and G10, logged in `docs/review/r8/log.md`; stop at the highest ratio that holds the old frame time |
| G15 | **Projects page** (C30, with C1's column and C13) | r7 item 8 done-when, changed as follows: filters are native Brand and State `<select>`s, 48 px, in one row; the result count is announced (`aria-live="polite"`). Job log is a real `<table>`: Date, Client, Town, Phases, Status, Job. The store type column is dropped (confirmed for 0 of 13 jobs). Status is plain 14 px text in `--text`, not chips (overrules r7 item 8: dots and chips in every row is too busy). Below 820 rows stack, dots on their own line. Feature tile is a sharp whole-storefront crop. One caption pattern shared with job pages. `content-visibility: auto` with `contain-intrinsic-size` on the log and the News list only, never on anything with an anchor target; Ctrl+F and jump links tested |
| G16 | **Service pages: proof sooner** (C8 photo band only, C21) | On Retail build-outs, Ground-up retail, Facility maintenance and National accounts: the real photo band moves to right after "What's included" (or its match). 3 photos at 3:2 at 820 and up, one column at 390, width and height set, `loading="lazy"`, no crop marks. Captions give brand and town only where the post names them, and each photo links to its job page. The "Examples" links stay as they are. No phase dots in page heads. The build-outs `.phase-links` row stays as it is (it already says 1, 3, 4, 5, 6). At 1280 a photo band shows within the first 1,600 px; no page gets more than 200 px longer. The Facility maintenance jump-link row is removed |
| G17 | **About and Careers finished** (C28, C20) | r7 item 5 done-when, plus: About head is one statement, keeping NMBOC's own sentence and cutting "We do not just build structures"; leadership shows names and titles as text, no initials tiles; the notes switch is a real button, off by default, and hidden notes use `hidden` or `display: none`. `features.html` ("About this concept") gets the one phase sentence from section 5 |
| G18 | **Dialog and menu entry transitions** (C13, shared part) | `@starting-style` plus `transition-behavior: allow-discrete` on the menu, photo viewer and lightbox, using `--t-reveal` or shorter, skipped under reduced motion. No new scroll reveals. Existing `reveal.js` reveals stay play-once and are not converted to `view()` timelines (those replay on scroll up) |
| G19 | **Phone chrome fixes** (phone and restraint "bad today") | The concept bar fits one line at 390: keep D17's exact sentence and, below 640, make the sentence itself the link to `features.html` (drop the separate "About this concept" link there). Bottom bar fix is in G1 |
| G20 | **Housekeeping** (no objections) | Font preload in `head.html` for `instrument-sans-latin-wdth-normal.woff2` only, with `crossorigin`; Plex Mono not preloaded, and its two `@font-face` blocks removed if a grep finds no use. `.gitattributes` with `* text=auto eol=lf`, then `git diff --stat` shows no mass line-ending change. Measure the Home LCP element at 1280 and 390 first, then mark only that one image `fetchpriority="high"` and eager. `tour.css` no longer loads on service pages: the still-band rules they need move to a new `css/still.css`. Stills and drawings rebuilt last (section 7) |

## 3. What is bad for the site

### Fix this round
Each one is covered by a build item above.

| What is bad today | Fixed by |
|---|---|
| Hero panel stacks 9 to 10 things and hides 40% of the drawing | G7 |
| Light hero lines all one weight, so the drawing looks muddy | G7 |
| First hero frame reads as any building, not a store | G10 (with kill test) |
| Phone number 7 times and "Request service" 12 times on Home; two extra links under the closer | G8 |
| Home is 7 template sections after the hero; two photos used twice | G8 |
| "03" and "Phase 3 of 7" say one thing twice; "Covered by" on every card | G8 |
| Home cards and the build-outs page disagree on which phases a build-out covers | Section 5, G6, G8 |
| "Nationwide project capabilities" is filler; facts carry no date | G8 |
| Ground-up jargon line in "Three ways" | G6 |
| Brand wall: 27 equal tiles, "Trusted by leading brands" | G9 |
| News row cut mid-card, logos unbalanced, Ross card shows another chain's sign | G9 |
| Tour: 13 bordered buttons, a pill row plus a repeat panel plus 3 more buttons | G13 |
| Auto-rotation starts on load on Tour and Home (E 3.4, WCAG 2.2.2) | G13 |
| Tour model starts at y of about 530 on a phone | G13 |
| "Anchor store" and "Store project" labels that nobody confirmed | G5, G15 |
| Lake Grove and Brick phase tags contradict their captions | G5 |
| Job page "In 3D" stand-in reads as that very store | G12 |
| Job page is a pile of 14 photos | G12 |
| Service pages: 1,500 px of ruled text before a real photo; FM jump-link row | G16 |
| About: three statements, a cliché, initials tiles; owner notes and placeholders showing | G17 |
| Crop marks on some photos and not others, with no visible reason | G4 |
| Round theme button covers the phone bar's Apply cell; concept bar takes two lines at 390 | G1, G19 |
| Desktop layout shift from the late font; `tour.css` on service pages; no `fetchpriority` | G20 |
| Two stale model hashes (pictures older than the model) | Final step, section 7 |

### Note for later (not this round)
- Header and hero both show "Request a bid" and "Request service" in the first screen at 1280 (restraint, buyer). Both jurors keep
  the header pair and no evidence says the repeat costs anything (E 4.2 is a gap). Revisit with a test, not a guess.
- Advisor's box-free hero (C15 second half): only after G7 and G10, and only with a contrast check over every phase frame in both themes.
- Footer page list is long (12 links in four columns). Trim when the footer is next touched.
- Hero stepper labels wrap at 1280 ("Site and / demolition"). The seven names are shared by the tour, cards and job pages, so they stay.
- `site.css` is 141 KB and render-blocking with dead "round patch" rules. Prune with a coverage tool in a later round. This round it
  grows only by the shared component rules of G3, G4, G5; every other track writes to its own file.
- A proof pack (licences, insurance, safety record) and one true size or schedule fact per job page: only facts NMBOC has published.
- A plan for how non-developers would edit text; type scale with one lead voice per screen; care for 404 and thank-you pages.
- C14 glow, C32 model realism, r7 K7 Burlington model: next round, after the owner has picked C23 and C24.
- C25 phone hero: after the owner's real-phone test (section 6).

### Never do (from the research and the direction's "do not do")
- No new font, mono or uppercase labels, squeezed headings, gradient, glow, glass blur, second accent colour.
- No photo zoom, card lift, tilt, JS parallax, cursor effect, number count-up, hover shadow.
- No auto-advancing slides, autoplay video, idle or looping motion with no meaning, motion on a timer without Pause (E 3.3, 3.4, 3.5).
- No scroll hijack, smooth-scroll library, or text that waits for an effect (E 3.1, 3.2).
- No `backdrop-filter`, blend layers or filters over the canvas; nothing on the main thread while the hero plays; nothing that loads three.js earlier.
- No dots that fill on their own; no labels or callouts on the 3D canvas; no client names or logos on 3D buildings (D15).
- No unsourced durations, counts or claims; never quote 3D conversion or retail speed percentages (E 2.3, 3.6, 4.3, 5.2).
- No pop-ups or loud banners (E 1.4). No more than two levels of hidden content (E 4.1).
- Nothing decorative on Request service. No third way to do a thing that already has two.

## 4. Conflicts settled

| Conflict | Ruling | Why |
|---|---|---|
| **C15: designer panel against no panel** | Designer version at 1100 and up: keep the box, five things. No-panel is not built this round | Five of seven jurors chose it; text over a moving canvas has no measured contrast (access juror) and E 1.2 favours a familiar frame around the unusual part |
| **C15: the phone case** | Below 1100 the hero layout is unchanged (there is no box at 390 today). Only the emergency line changes: no grey fill, 2 px red rule, same words. The phone bar's Emergency button stays the 48 px way to call | The 390 first screen passes (designer, phone juror); the phone juror's wish for no box is already true at 390 |
| **C9 against C3** | Both, in this order: C3 first, C9 drawn at the context weight, then the kill test in G10 | C3 lowers grid, neighbours and systems; that frees room for one faint storefront. If the frame gets busier, C9 goes and C3 stays |
| **C14 against "nothing glows" and C23** | C14 deferred. C23 goes to the owner as an option | The designer's own rule, the advisor's sci-fi risk, and glow on near-black is the sci-fi screen (trust juror). Decide the paper first |
| **C25 against the current phone hero** | Current phone hero stays (D20). No step control, no strip this round. The SVG drawing already paints first, so phones with slow or no 3D already get a still | D20 is an owner ruling; the phone juror and designer pass the 390 screen; R item 10 asks for a real-phone test first. If the owner's test shows disorientation, switch phones to the existing `build-tap` mode (one rule in `hero-mode.js` and `hero-core.js`), which adds no new control |
| **C10** | Dropped entirely, including "what happens" alone | "What happens" is already the card sentence; durations are unsourced; more small type fails at 390 |
| **C21** | Row dropped, not cut to three links | See section 1 |
| **C32 scope** | Car, excavator, soil, HQ trees, Sunnyside lots and the sign tray are deferred. Kept from r7 item 10: the 21-still re-shoot (final step) and the tour model-row fixes (row wraps, no card cut through its badge, jobs with their own model first) | Stale hashes must be cleared anyway; the realism costs frame time and has no buyer evidence |
| **C29 scope** | Fog ground and soft trees: yes. Light probe: only if crops match. Sharper hero: desktop path only | Phone juror; brief says performance does not get worse |
| **C24 against C29** | C29 reads the ground colour from its palette token, so the owner's later pick is a token change and nothing is fogged twice | Owner juror's order concern |
| **C1, C2, C5, C8 dot spread** | One component, four homes (section 2 cap). No head dots on service pages | Restraint cap; craft's wallpaper warning |
| **C2 visible words against "drop the captions"** | Keep the visible words, drop the column guides | Access needs meaning in text; the guides are the clutter |
| **C5 extra behaviours** | Keep rail, phase order, captions, focus ring and `:target` outline. Drop the dot hover ring and `scroll-target-group` | `:target` tells a keyboard user where they landed; the others are decoration |
| **C6 against C18** | One order, one coder, after G2 | Same files; avoids two control languages on one page |
| **C16 against C2 and C1** | The chart and Latest jobs are two of the five sections; the cuts land in the same order as the chart | Craft and owner jurors |
| **C17 against C1** | Built in one pass on the job card | The card must never be empty or doubled |
| **C22 against the bottom bar and header** | Header and phone bar untouched; only body repeats are cut | Buyer, phone, access, trust jurors; E 2.2 |
| **C19 order of chains** | Alphabetical | Keeps the order from reading as a ranking and needs no company call |
| **C30 status chips (r7) against plain text** | Plain text | Designer and restraint: dots and chips in every row is too busy |
| **C30 store type (r7 item 8) against trust juror** | Column dropped | Job type confirmed for 0 of 13 jobs |
| **C13 "scroll-driven reveals"** | No new reveals; existing ones stay play-once | A `view()` timeline replays on scroll up, which is not "play once" (E 3.2) |
| **C5 "none yet" wording** | "no photos posted" | A finished job is not "not yet" at phase 6 (trust juror) |
| **C4 HQ drawing on About and Careers** | Not this round | One drawing, and the HQ version needs the real HQ spec |

## 5. Open fact question: which phases a build-out covers

**Ruling: a retail build-out covers phases 1, 3, 4, 5 and 6. Phase 2 (structure and framing) is the one it skips.
Ground-up retail covers 1 to 6. Facility maintenance covers 7.**

Why:
- `retail-build-outs.html` already says "Build-outs skip phase 2: the structure is already there", and links phases 1, 3, 4, 5, 6.
- A remodel starts with interior demolition, which is phase 1 "Site and demolition".
- `jobs.json` has a job with photos tagged 1, 3 and 4 and none for 2 (HomeGoods Bridgeville). This supports the rule but does not prove it, since no job's type is confirmed.
- The outlier is the Home phase 1 card, whose sentence ("clear the old pad ... set new footings") is ground-up wording only.

What the site shows, so all places agree:
- **One source of truth:** `coveredBy()` in `demo/public/js/home-core.js`. Change it so phase 1 returns Retail build-outs and
  Ground-up retail, phase 2 returns Ground-up retail only, 3 to 6 both, 7 Facility maintenance. The tour panel's "Covered by"
  already reads this function, so it follows.
- **Home chart (G6):** built from the same rule. A test checks that the chart's labels, `coveredBy()` and the build-outs page's
  `.phase-links` all say 1, 3, 4, 5, 6.
- **Home phase cards (G8):** "Covered by" is removed there, so they no longer state coverage. The phase 1 sentence covers both
  kinds of job, for example: "On a remodel we strip out the old interior; on a new pad we clear the site and set footings."
  Writer confirms.
- **Build-outs page:** no change.

Wording that keeps it honest:
- NMBOC publishes no seven-phase model. The phases are this concept's illustration. So the chart lede describes a store's life,
  not an NMBOC process: "A store's life in seven phases, and which of our services takes each one."
- `features.html` (About this concept) gets one sentence: "The seven phases are this concept's way to show how a store is built
  and cared for. They are not a published NMBOC process."
- On job cards and job pages the dots mean "photos from" a phase, never coverage or progress (G5, G12).

## 6. Questions only the owner can answer

These do not block the build.

1. **Day look of the 3D and the dark paper (C24, C23).** Pick from side-by-side options: today's lime ground against two calmer
   grounds, and today's dark paper against one closer to the navy band. Meanwhile: nothing changes; G14 reads the ground from its
   token so any pick is a one-line swap. C14 (glow) waits for the dark-paper pick.
2. **Scroll build on your own phone (C25).** Scroll the Home hero on your phone once. Does it feel natural or does it fight you?
   Meanwhile: D20 stands, phones keep the scroll build.
3. **Real company facts.** Answer only from what NMBOC has published or what you would say in public (hard rule 3): does a
   build-out there start with interior demolition (section 5)? Does NMBOC publish licences, insurance or a safety record a buyer
   could see? Meanwhile: the phases carry the illustration note, and no proof pack is added.
4. **Client names and logos** on job cards, if the site is ever shown at work. Meanwhile: D18, D20 and D27 stand: brand names
   and logos stay, in the local preview only.

## 7. Build order

Five tracks whose files never overlap, then one final step. Coders commit only their own `src`, `css`, `js` and tool paths, never
partial `public/` output. Tests and check-site pass after each order, except the two staleness tests (`hero-model`,
`tour-still`), which stay red until the final step. **Never update a hash by hand.**

### File ownership this round

| Track | Owns (only this track edits these) |
|---|---|
| A, shared chrome | `src/partials/{head,header,footer,theme-fab,colors*}.html`, `css/{site,layout,palettes}.css`, `js/{site,prefs,theme-init,reveal,ba,viewer*,forms}.js`, `src/pages/request-service.html`, `.gitattributes` |
| B, Home | `src/pages/index.html`, `css/hero.css` (all Home-only rules, including the chart), `js/{hero,hero-core,hero-mode,hero-care,reels,home,home-core,news-core}.js`, `public/data/brands.json` |
| C, tour and 3D | `src/pages/tour.html`, `css/tour.css`, new `css/still.css`, `js/tour-page.js`, `js/tour/*` (incl. `stage.js`, `kit.js`, `transition.js`, `theme.js`), `buildings/*`, `real.js`, `public/data/tour.json`, `tools/blueprint.mjs`, new `tools/elevation.mjs`, `src/partials/{blueprint-a,elev-a}.html` |
| D, other pages | `src/pages/{retail-build-outs,commercial-construction,facility-maintenance,national-accounts,about,careers,features,privacy,404,request-a-bid}.html`, `js/{service,about,careers*}.js`, new `css/pages.css` |
| E, generated pages and build tools | `tools/{seo-pages,fill-photos,jobs-build,nobr}.mjs` and the placeholders step, `css/seo-pages.css`, `src/pages/projects.html`, `js/{projects*,brand-viewer*,slides*,job-*}.js`, `public/data/jobs.json` |

Notes: `blueprint.mjs` moves from B to C this round because C9 and C3 change what it draws from the model. `news-core.js` stays
with B because G9 changes the Home news row. New CSS from B, D and E never goes into `site.css`.

### Orders

| Order | Track | Items | Starts after | Model and effort |
|---|---|---|---|---|
| A1 | A | **G1: finish r7 item 4** from checkpoint abafdd8 (header theme button, dark menu edge, form fixes, 14 px floor, phone bar theme cell) | Now | Opus high (header) |
| C1 | C | **G2: finish r7 item 3** from checkpoint abafdd8 (per-phase cameras, anchor phase 4 roof and cut-away) | Now | Opus high (3D) |
| E1 | E | `jobs.json` fixes: Lake Grove and Brick tags, Ross cover field (for G9); `[[years]]` and `[[asof]]` placeholders (for G8) | Now | Sonnet high |
| A2 | A | G3 tokens, G4 marks, phase dot component CSS (`.pl`, `.plx`), G18 dialog transitions, G19 concept bar, G20 font preload, `.gitattributes`, Plex Mono cleanup, remove old `.ph-tag` rules | A1 | Opus high (shared chrome) |
| C2 | C | G7 stage part (ghost line factors), G10 (storefront ghost in `stage.js` and `blueprint.mjs`), G14 (fog, trees, desktop ratio); one frame-time measure for all three; then `elevation.mjs` and `elev-a.html` for G11 | C1 | Opus high (3D) |
| B1 | B | G7 hero (panel, `.bp-*` values, `.bp-s` storefront class at context weight), framing re-check, `home.js` auto-rotation off | A1 (header height affects the hero) | Opus high (hero) |
| E2 | E | G5 job cards and job log Phases column (`fill-photos.mjs`), then G12 job page, then G15 Projects | A2, E1 | Sonnet high |
| D1 | D | G17 About, Careers, `features.html` phase sentence | A2 | Sonnet high |
| C3 | C | G13 tour controls, index, auto-rotation off, phone model height; r7 K6 model-row fixes | C2 | Opus high (3D page) |
| B2 | B | `coveredBy()` fact change and its test, G6 chart, G8 Home cuts and cards, G9 brand wall and Home finish, Home LCP measure and `fetchpriority` | A2, B1, E1 | Opus high (logo balance by eye, Home) |
| C4 | C | Move the still-band rules service pages need from `tour.css` into `still.css` | C3 | Sonnet high |
| A3 | A | G11 footer wiring (`{{> elev-a}}` partial and its CSS, static) | A2, C2 | Sonnet high |
| D2 | D | G16 service pages (photo band, FM row out), and link `still.css` instead of `tour.css` | A2, C4 | Sonnet high |
| G10 test | designer review | Kill test for the ghost storefront on built first frames | B1, C2 | Designer (Fable high) as in the brief |
| Final | one coder | Full `node tools/build.mjs` (laptop: `KIT=...` per HANDOFF), `blueprint.mjs`, `elevation.mjs`, `shoot-models.mjs ... tour` (21 stills, each job's "In 3D" shows its own latest still), whole test suite green including both staleness tests, check-site, contrast script, shots 1280 and 390 light and dark, `git diff --stat` sanity check | All orders above | Sonnet high |

At most one coder per track at a time; up to five tracks can run together. Then, per the brief: designer review on fresh shots,
one fix pass, commit, HANDOFF and board.

## 8. Do not touch

What the jurors agree is already good. No order may change these, beyond the exact fixes named above.

1. The Home hero concept: the store drawing that builds as you scroll, with a real photo per phase (D20). Its headline "We build
   your stores. Then we keep them open." and the eyebrow "Retail contractor for national brands".
2. The dark Home hero. No glow, no paper change without the owner.
3. The Request service page. Only G1's form fixes; nothing decorative.
4. The labelled light/dark switch, light by default, following the system setting (E 6.1).
5. The header phone number, "Request a bid" and "Request service" on every page, and the phone bottom bar (Emergency, Service,
   Bid, Apply). G1 only fixes the theme control's place in the bar.
6. The 911-first emergency line, word for word.
7. Real NMBOC job photos with "Real NMBOC job · brand, town" captions, and "Dated from our own project posts, newest first."
8. The reduced-motion system: global kill switch, JS checks, `data-motion="off"`, `build-tap`.
9. Paint order: headline and SVG drawing first, three.js after first paint.
10. The 48 px target rule, the `:focus-visible` rules, `font-display: swap` with metric-matched fallbacks.
11. The concept bar's D17 sentence (G19 only changes where the link sits on phones).
12. The 390 Home first screen: headline, two buttons, drawing strip.
13. The tour's two-row stepper and caption at 390 (r7 item 1), and the 2-column job photo grid at 390.
14. The seven phase names, everywhere.
