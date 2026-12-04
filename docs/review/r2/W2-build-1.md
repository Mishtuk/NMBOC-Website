# W2 build 1: header, dropdowns, request buttons, theme button (owner items 6, 7)

Builder: Sonnet, 2026-12-03. Spec: `docs/design/refine-2.md` sections 2 and 3; jury calls 7 (one merged strip) and 8 (Colors in the header) ruled A;
W1 review item 11 (header label voice) taken. W6 tour stage and W7 head fields untouched.

## Built
| Spec | What |
|---|---|
| 2.1 Layout | `.strip` (class `dark`, band colours) holds concept notice + emergency + apply + Colors. >=1100: concept left, three items right with 16px separators; 820-1099: concept bar then strip (Emergency left, Apply right); <820: concept bar only. `.concept-bar` is hidden at >=1100. Sticky offset is `--strip-h` (site.js ResizeObserver; replaces `--util-h`; CSS fallback 48px at >=820 so no-JS still scrolls the strip away). Heights measured: 1280 = 48 + 72 (+1 border), 1024 = 48 + 64, 390 = 64. |
| 2.2 Nav + dropdown | Links 15px/600, 48px, current page = 2px accent bar 10px above the row edge. Services chevron is an inline svg (rotates 180deg in 150ms, 0 under reduce). Panel: 2x2 grid, 1px line, radius 6, no accent top, hover/focus `--bg2` + accent title, current page = 6px dot. Behaviour unchanged (Esc, focusout, one popover). |
| 2.3 Request buttons | Site-wide `.btn`: border 0, accent fill, radius 4; `.btn-2`: transparent, 1px `--field`, hover = `--text` border + 7% text tint. Header sizes 15px / 1rem side padding. |
| 2.4/2.5 Strip + Colors | Strip links 48px hit, 13px type. Colors = three 10px dots (overlap 3px) + word; text button on the strip at >=1100, boxed 48px control in the main row below. Label is sentence case (W1 item 11 done: no uppercase sans). Panel: 1px line, radius 6. |
| 2.6 Menu dialog | Top row: logo (non-link, so the stamp keeps `aria-current` on Home) + "Close" with x mask. 56px rows, mono "Services" label, Request service / Request a bid / text link "Apply for a job". Fade 150ms, none under reduce. |
| 2.7 Removed | `theme-switch` partial deleted (features.html keeps its own big switch, its `.theme-lbl` rule is now scoped to `.theme-switch`), `.util-*` rules, uppercase `.colors-btn`. |
| 2.8 Routing | Strip: `Emergency? Call 888-340-6900` (the header's only tel link). Action bar Call cell reads "Emergency" with `aria-label="Emergency line, call 888-340-6900, answered 24/7"`. New partials `form-call.html` (service, red left rule; also ends the `.svc-aside` at >=820) and `form-call-bid.html` (accent rule). Careers: none. |
| 3 Theme button | `partials/theme-fab.html` last in `footer.html`: 48px round, fixed bottom-right (16px >=820, 12px above the action bar below), moon when light / sun when dark, `aria-label` flips "Switch to dark/light theme", no `aria-pressed`, hidden without JS and in print, `.foot-legal` padding-right 72px >=820, Colors panel max-height leaves room under it. Click: `nextTheme()` (prefs.js, tested) + `startViewTransition` only when motion is allowed; `theme-color` metas now follow the theme on every change (and on load when a theme is saved). |

## Deviations from the spec (all small, for the reviewer to judge)
1. **Logo sized by height** (3.5rem at >=640, 4rem at >=1100) instead of width 9 / 10.5rem. The logo file is 640x351, so 10.5rem wide is 92px tall and cannot sit in the specified 72px row; the specified totals (120 / 72) win.
2. **Strip notice is one link** ("Concept site, not the official NMBOC website. About this concept", the last three words underlined) instead of text + link. Same words, same target; needed because the kit's check-site takes the header's first link as the content edge and the old order failed "content outside the page gutter" on every page.
3. **Header em breakpoints**: header, action bar and theme button switch at 51.25em / 68.75em (820 / 1100px at the default size) so 200% text gets the compact header + action bar instead of a wrapped 278px desktop row (measured with a font-size 200% simulation before the change).
4. **Panel width 38rem** (spec 34rem): at 34rem the service lines ran to 3 lines each. Copy for the four lines is the writer's; at 34rem they would need to be under about 62 characters to hold the 2-line cap.
5. `.btn-2:hover` background is `color-mix(--text 7%, transparent)` instead of `--bg2` (`--bg2` is not remapped on `.dark` bands, so it would have shown a pale box under pale text).
6. `.btn` keeps `.5rem` vertical padding (spec `0`): phones let long labels wrap, so it needs the room.
7. Action bar: 15px type and a wider first cell so "Emergency" fits on one line at 390 (it broke mid-word at 17px).
8. `scroll-padding-top` 9rem -> 6rem (the sticky head is 72px now).
9. Colors control is in the header only (call 8 A as written in refine-2); the jury reason also says "and footer", not built. At >=1100 the Colors button scrolls away with the strip; the footer entry would fix that, raise it if wanted.

## For the writer (copy that is not mine to approve)
Strip "Emergency? Call"; action bar "Emergency"; service form-call "Emergency? Don't use this form. Call 888-340-6900, answered 24/7."; bid form-call "Prefer to talk? Call 888-340-6900."; menu "Apply for a job"; service dropdown lines (see 4).

## Checks
- `node --test`: green (new `tests/header.test.mjs`, 6 tests; `tests/prefs.test.mjs` +1).
- check-site: see the result lines at the bottom of this file.
- Shots (true 390, 1280, plus 1024), light and dark: `.work/shots/r2w2/home-<w>-<theme>-{closed,services,colors,menu,scrolled}.png`; script `demo/tools/qa/w2-shots.mjs`.
- Not verified here: real browser text-size 200% (simulated with `html{font-size:200%}`, em media queries do not respond to that simulation), screen reader pass.

## Results
- `node --test`: 122 pass, 0 fail.
- check-site (kit): PASS on all 14 pages (`/ about careers commercial-construction facility-maintenance features national-accounts privacy projects request-a-bid request-service retail-build-outs tour 404`) plus `news.html`, `projects/burlington-columbia-md.html` (one job) and `where-we-build/maryland.html` (one state page). One real catch on the way: a heading scrolling under the solid-accent "Call" cell of the action bar failed ground contrast, so the emergency cell is now a tint (12% accent on surface), accent text, red top rule.
- Shots: `.work/shots/r2w2/` (home, request-service, tour at 1280, 1024, true 390, light and dark; closed, Services open, Colors open, Menu dialog, scrolled).

## Known / left for the reviewer
- The theme button sits over the tour canvas and a tour button at some scroll positions at 390 (content scrolls under it by design, per spec 3).
- Concept bar wraps to two lines at 390 (the sentence is about 430px at 14px); spec totals assumed one line. Not changed.
- Real browser 200% text not run (only the font-size simulation); at the default size em breakpoints equal the px ones.
- Colors is not in the footer (see deviation 9).
- The old `.theme-switch`/`.seg` rules stay for the big switch on features.html.
- `demo/tools/qa/w2-shots.mjs` is new (header QA shots); on Git Bash run it with `MSYS_NO_PATHCONV=1` when passing a path.

## fix 1 (review `W2-review-1.md`, all 11 items)
| # | Item | What changed |
|---|---|---|
| 1 | Blocker: theme button covered tour controls at 390 | Below 51.25em the button is docked in a reserved 56px column of the action bar (`.actionbar { padding-right: calc(56px + safe-area) }`, button `right/bottom: 4px`), so it sits over nothing and over no content. Same 48px circle. Probed on `/tour.html` at 390 across four scroll positions: it overlaps only the bar itself. At >=51.25em unchanged (floating 16px). |
| 2 | Blocker: 200% text at 390, Close off screen, 193px head | Logo heights are px (52 / 56 / 60 at <640 / >=640 / >=68.75em, 44 under 360), so they no longer scale with text. Menu dialog top row: `nowrap`, `gap .5rem`, logo `flex 0 1 auto; min-width 0`, Close `flex none`. The Colors word hides below 22.5em (dots and accessible name stay; the old rule hid the dots, now it does not). Measured with `Page.setFontSizes` 32px: head 73px (one row), Close fully inside 390, no horizontal overflow. |
| 3 | Should: current page in Menu read as a sub-item | Text keeps its indent; the marker is a 3px bar in the gutter (`left:-16px`); service sub-links keep their own indent. |
| 4 | Should: stray space before the comma | `.fc-num` is inline, the number link is `inline-block` with 13px block padding (48px hit). |
| 5 | Should: Colors in the footer | New `.foot-colors` trigger in the footer legal row (dots + "Colors", 48px) on every page. It opens the same single panel as a fixed popover above the theme button (`.is-foot`); focus returns to whichever trigger opened it (`lastTrigger`). Checked at 1280 and 390: panel clears the theme button and the action bar. |
| 6 | Should: large text eats the phone | `@media (max-height: 34em) { .site-head { position: static } }`; the 16em wrapped bar is now 96px (cells 48px, 14px type). Measured at 200%: bar 97px, head static. |
| 7 | Should: three tiers at 1024 | Merged strip layout moved to 60em: concept link left, Emergency + Apply right; Colors stays in the main row until 68.75em. 1024 head is now 48 + 64. 820-959 keeps the concept bar + strip. |
| 8 | Should: no current-page sign on header buttons | `.hbtns .btn[aria-current]` gets a 2px underline 8px from the bottom (ink on the solid button, accent on the outline one). |
| 9 | Nice: form-call layout differed by place | Two lines everywhere (first span `flex-basis:100%`). |
| 10 | Nice: dropdown orphan | "Ground-up stores and pad buildings in shopping centers." (the review's approved copy). |
| 11 | Nice: logo crowds the 72px row | 60px at >=68.75em. |

Results: `node --test` 123 pass, 0 fail; check-site result lines in `.work/w2/final.log` (all 14 pages + news, one job, one state page, see below). Shots: `.work/shots/r2w2fix/`. The 200% hero phase-strip overlap the reviewer listed under "Not W2" is untouched.

## fix 3
All edits in `demo/public/css/site.css` (no markup change, no rebuild). Verified with `.work/shots/r2w2f3/` (390 true, 768, 1024, 1280, light + dark; Services dropdown, Colors panel, Menu dialog open).

| # | Item | Change (site.css line) | Verified |
|---|---|---|---|
| 1 | Should: dropdown seat | `.svc-panel` (217): `left:-11px`, `top:calc(100% + 12px)`, `border-radius:0 0 6px 6px`, `box-shadow:0 18px 36px -18px rgb(0 0 0/.28)` | 1280 light/dark: panel sits on the header line, titles line up under "Services" |
| 2 | Should: control label sizes | after the 22.5em rule (167): `.main-row .colors-btn, .menu-btn { font-size:.9375rem }` | 1024/768/390: Request service, Colors, Menu all 15px |
| 3 | Should: orphan palette card | (206) `@media (min-width:340px) { .colors-panel .colors-list { grid-template-columns: repeat(2,...) } }` | 1280 dark: 5 even rows; 339px single column rule kept |
| 4 | Should: Menu top row width | `.menu-top` (237): `max-width:36rem` | 768: logo and Close share the nav column edges; 390 unchanged |
| 5 | Nice: dropdown motion | (218-220) `dd-in` 140ms, off under `prefers-reduced-motion` | CSS read; reduced-motion block after the rule |
| 6 | Nice: sticky-row shadow | (109-110) `@supports (animation-timeline: scroll())` `head-lift` shadow over 0-160px; plus `animation:none` under reduced motion | scrolled shots 1280/1024 light/dark |
| 7 | Nice: widows | `.svc-panel a > span` (223): `text-wrap: balance` | 1280 dropdown: no one-word last lines |
| 8 | Nice: Colors Close border | `.colors-close` (~189): `1px solid var(--field)` | Colors panel shots |

Results: `node --test` green; check-site exit 0 on all 14 pages (logs `.work/r2w2f3-*.log`).
