# W2 review 1: header, dropdown, request buttons, Menu dialog, theme button (art director)

Reviewer: art director, 2026-12-04. Build: `W2-build-1.md`. Spec: `refine-2.md` 2-3; jury calls 7-8; owner items 6-7.
Evidence: builder shots `.work/shots/r2w2/`, my own `.work/shots/adw2r1/` (true 390 via CDP, 1280, 1024, light + dark,
keyboard walk, 200% text via `Page.setFontSizes` 32px, which **does** move the em breakpoints, unlike the builder's
`html{font-size:200%}` simulation; probe output in `probe.txt` / `probe2.txt` there).

**Verdict: FIX** (2 Blocker, 6 Should, 3 Nice). The direction is right and much calmer than r1: one navy strip at 1280,
a quiet 72px row, one solid primary, a clean 2x2 panel with no accent bar, a proper round theme button. Keyboard is
sound: tab order strip -> logo -> nav -> bid -> service, Services opens on Enter and Tab lands in the panel, Esc closes
and returns focus, Colors opens on the current palette and Esc returns to the trigger, Menu dialog starts on Close and
Esc returns to Menu, the theme button is last. Focus rings show on the band (pale) and on the surface (navy).

## Deviations
| # | Ruling |
|---|---|
| 1 Logo by height | Accept the reasoning (640x351 file). But it is set in rem, so it doubles at 200% text and causes Blocker 2. See fix 2. |
| 2 Notice as one link | Accept. Same words, same target, fixes a real check-site failure. |
| 3 em breakpoints | Accept, and confirmed: at 200% text 1280 gets the compact header and Menu (head 113px, no scroll). Good call. |
| 4 Panel 38rem | Accept. One orphan remains (fix 10). |
| 5 `.btn-2` hover tint | Accept (correct on `.dark` bands). |
| 6 `.btn` .5rem padding | Accept. |
| 7 Action bar 15px | Accept at the default size; at 200% the bar wraps to 2x2 (112px), see fix 6. |
| 8 scroll-padding 6rem | Accept. |
| 9 Colors not in footer | Not accepted: jury call 8 says header **and** footer, and at >=1100 Colors is unreachable after the strip scrolls away (probe: no visible Colors trigger at scrollY 1500). Fix 5. |

## Fixes

1. **Blocker. Theme button covers tour controls at 390 (owner item 6: "must not cover the phone action bar or content").**
   On `/tour.html` at true 390 the button sits on Pause rotation, Play all phases, **Next phase** (shot `tour390-v380.png`:
   it covers Next's arrow and right third), the slides Next arrow, all seven phase buttons and every model card as they
   scroll past. On the 3D centrepiece that is a mis-tap trap. "Content scrolls under it by design" (spec 3) contradicts the
   owner's words; the owner wins. Exact fix, <51.25em only: dock the button into the action bar instead of floating
   above it. `.actionbar` gets a reserved last column: `grid-template-columns: minmax(5.75rem,1.2fr) 1fr 1fr 1fr 3.5rem`
   (empty 56px cell, `aria-hidden`); `.theme-fab` there: `right: calc(4px + env(safe-area-inset-right,0px)); bottom:
   calc(4px + env(safe-area-inset-bottom,0px)); z-index` above the bar, same 48px circle, `--surface` bg, `--field` ring.
   Still round, still bottom-right, now over nothing. Check "Emergency" stays one line at 15px (cell ~92px, word ~80px).
   When the bar wraps at large text (fix 6) the reserved column spans both rows (`grid-row: 1 / -1`). >=51.25em unchanged.

2. **Blocker. 200% text at 390: Menu dialog's Close button runs off screen, and the header wraps to 193px.**
   (`z200-390-menu.png`: "Close" is cut at the right edge; `z200-390-light.png`: logo alone on row 1, Colors + Menu on
   row 2, sticky head 193px of 844.) Cause: logo height in rem (3.25-4rem) grows with text. Fix: size the logo in px
   (`height: 52px` <640, `56px` 640-1099, `64px` >=1100; the image is not text and need not scale), in both
   `.site-head` and `.menu-dialog` top rows; give the dialog top row `flex-wrap: nowrap; gap: .5rem` and the logo
   `flex: 0 1 auto; min-width: 0`. Then hide the Colors word below **22.5em** (spec says <360px; in em it also fires at
   200% on phones, dots stay, `aria-label` holds). Re-shoot 390 at 200%: one header row, Close fully visible.

3. **Should. Menu dialog current page reads as a sub-item** (`v-about390-menu.png`, `home-390-dark-menu.png`).
   `.menu-dialog a[aria-current] { padding-left: var(--s-3) }` pushes "About"/"Home" to 32px, exactly the indent of the
   four service links, so the current page looks like it belongs to Services. Fix: keep the text at 16px and draw the
   marker in the gutter: `.menu-dialog a[aria-current] { padding-left: 0; box-shadow: none; position: relative; }`
   `::before { content:""; position:absolute; left:-16px; top:12px; bottom:12px; width:3px; background:var(--accent); }`
   (or the panel's 6px dot before the label, which would match the desktop dropdown; either, not both).

4. **Should. Stray space before the comma in the form call line** (`v-rs-390-light.png`, `v-rs-1280-dark.png`:
   "Call 888-340-6900 , answered 24/7."). `.form-call .fc-num` is `inline-flex` with `column-gap: .3em`, so the text
   node ", answered 24/7." becomes a flex item with a gap. Fix: `.form-call .fc-num { display: inline; }` and
   `.form-call a { display: inline-block; padding-block: .8125rem; }` (keeps the 48px hit without flex). Same on the bid
   line ("888-340-6900 ." if it shows there; it uses the same rule).

5. **Should. Colors in the footer (deviation 9, jury call 8).** Add a Colors trigger to the footer legal row on every
   page: `<button type="button" class="foot-colors" data-colors-open aria-expanded="false" aria-controls="colors-panel">`
   with the same `.cur-sw` dots + "Colors", 48px min-height, text-button style as the strip; it opens the same panel
   (anchored to the viewport bottom-right above the theme button, or as a centred popover; one panel instance).
   At >=1100 this is the only way to Colors after the strip scrolls away.

6. **Should. Large text eats the phone screen: 193px sticky head + 112px action bar = 36% of 844 at 200%.**
   After fix 2 the head is ~one row, but also add `@media (max-height: 34em) { .site-head { position: static; } }`
   (34em = 544px at default, so normal phones are untouched; 200% text and landscape phones get a non-sticky head).
   For the bar at 200%: keep 2x2 but drop its cell min-height to 48px and type to `0.875rem` inside
   `@media (max-width: 30em)` so it is 96px, not 112px.

7. **Should. 1024 still stacks three tiers (37 + 48 + 64 = 149px) with a near-empty navy strip** (`rs1024-dark-top.png`:
   "Emergency? Call" far left, "Apply for a job" far right, 700px of nothing between). Jury call 7 asked for one merged
   bar. Fix: move the >=1100 strip layout down to **60em** (960px): concept link left, Emergency | Apply right, Colors stays
   in the main row below 1100; hide `.concept-bar` from 60em. Measured budget at 1024: concept 394 + emergency 211 +
   apply 103 + separators 32 = 740px in a 960px content box. 820-959 keeps the current two bars.

8. **Should. Header "Request service" gives no sign you are on that page** (`/request-service.html`, all widths; nav links
   get the 2px bar, the buttons get nothing). Fix: when `aria-current="page"` is on `.site-head .btn` / `.btn-2`, add an
   inset 2px underline in `--accent-ink` (on `.btn`) / `--accent` (on `.btn-2`) 8px from the bottom, same geometry as the
   nav bar. No colour change to the fill.

9. **Nice. Form call layout differs by place**: one line inside the form at 1280, two lines in the aside and at 390.
   Pick one: two lines everywhere (`.form-call > span:first-child { flex-basis: 100%; }`), which also reads calmer next
   to the one-line "Nothing is sent" box directly under it.

10. **Nice. Dropdown orphan.** "Retail construction" line ends on a lone "up." at 38rem. Writer: trim to fit two full
    lines, e.g. "New stores and pad buildings in shopping centers, from the ground up." -> "Ground-up stores and pad
    buildings in shopping centers." (writer approves).

11. **Nice. Logo crowds the top edge of the 72px row at >=1100** (`v-rs-1280-dark.png`: the compass tip and the small
    "National Maintenance" line sit ~4px from the top). With fix 2's px heights use 60px at >=1100 (6px clear above and
    below) rather than 64px.

## Not W2 (for the lead)
- 200% text at 1280: the hero phase strip overlaps itself ("Structure / MEP / Close-" labels collide, `z200-1280-light.png`). W6/W1 territory.
