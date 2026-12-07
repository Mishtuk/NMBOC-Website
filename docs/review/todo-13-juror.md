# To-do 13 juror review: Services menu

Verdict: PASS WITH FIXES

| Where | Issue | Level | Exact fix |
|---|---|---|---|
| demo/public/js/site.js (hover block, pointerenter) | Hover opens the panel, then a click on Services toggles it closed. Hover plus click does not work together. | MUST | Add `let h;` near `t`; in pointerenter set `h = true` after `set(true)`; in pointerleave set `h = false`; change click to `sub.addEventListener('click', () => { set(h \|\| panel.hidden); h = false; });` |
| demo/public/css/site.css `.svc-panel` width 40rem | Not checked below 1024px. Panel is positioned from Services, so it may clip on the right at narrow desktop widths. | SHOULD | Screenshot 768 and 1024 wide; if clipped, add `max-width: calc(100vw - 2 * var(--gutter))` (already present) plus `right: auto` or shift `left` for those widths. |
| demo/public/css/site.css `.menu-group ul a` | `font-weight: 600` is declared twice. | NIT | Delete the first `font-weight: 600;` in that rule. |
| demo/src/partials/header.html `.svc-h` | Group labels are `<p>`, so screen readers get no group structure. | SHOULD | Keep the visual style; wrap each group in `role="group" aria-labelledby` with an id on the label. |
| demo/public/css/site.css `.menu-sub-btn` | No explicit focus-visible style on the mobile accordion button. | SHOULD | Add `.menu-sub-btn:focus-visible { outline: 3px solid var(--focus); outline-offset: -3px; }`. |
| demo/src/partials/header.html images | 480x320 attributes plus `aspect-ratio: 3/2` give no layout shift. Lazy loading set. | PASS | none |
| Mobile accordion, Esc, focus return, aria-expanded, reduced motion, em dashes | Checked in diff and screenshots. Chevron rotates, Esc returns focus, dd-in animation and chev transition are disabled under reduced motion, no em dashes found. | PASS | none |

Visual: 1280 screenshot is clean, real photos, readable 600 labels, not template-looking. 390 accordion is usable with 56px rows.
