# Coder pause report 1 (2026-12-02)

Foundation only; nothing half-written.

## Done
- Fonts: Barlow Semi Condensed 700, DM Sans 400/700 woff2 in `demo/public/fonts/` (Fontsource devDependencies).
- Partials `demo/src/partials/`: head, header (skip link, utility row, nav with Services disclosure, Menu `<dialog>`,
  aria-current via stamp), footer (4 columns, palette chooser, phone action bar), mark, theme-switch, chooser.
  Pages use `<head>{{> head}}</head>` + `<!--@ title: -->`, `<!--@ desc: -->`, `<!--@ path: -->`. Favicon `public/favicon.svg`.
- `demo/public/css/site.css`: whole design (tokens verbatim from DESIGN.md, page heads, forms, gallery, lightbox,
  `.frame`/`.is-empty`). Deviations: `.brand-sub` hidden 1100-1279px; footer "theme note" omitted (not in COPY).
- JS: `theme-init.js` (external, sync in head: CSP forbids inline), `prefs.js`, `site.js` (theme, chooser, menu,
  services panel, action bar).

## To do
- Pages (none started): Home, 3 service pages, tour, projects, request-service, request-a-bid, about, careers,
  features, 404 in `demo/src/pages/`.
- JS: `forms-core.js` (pure validators) + `forms.js` (textContent only, "not sent" panel); `projects.js` (filter,
  lightbox, `?type=`, Recent work band after item 8 at >=1100px); `careers.js` + `data/roles.json`; `about.js`
  (events Next/Recently by date); tour-page glue (`?phase=N` -> mountTour, side panel via `onChange`, `.tour-page`).
- Tests: `demo/tests/forms.test.mjs` + prefs/date test (`node --test`).
- CSP: `demo/public/_headers` (kit CSP + `'sha256-<importmap hash>'` in script-src, since the tour's inline
  importmap is otherwise blocked); `demo/tools/serve.mjs` must send the `_headers` `/*` block so check-site sees CSP.
- Photos: markers `[[photo cat=buildout n=1 ratio=4/3]]` filled by a new `demo/tools/fill-photos.mjs` after stamp
  (`<picture>` srcset, or `.is-empty` "Photo to come"); accept media.json as array or object.
- Tour: `renderUI` replaces root innerHTML except `[data-tour-fallback]`; pages include 7 `<figure data-phase>`
  fallbacks; Home teaser CSS shows phase-6 figure before mount. Hotspot card "Report a problem" link not wired.
- Lead: apply COPY.md's 6 tour.json word edits (A phase 6, C phase 6, a-site "neighboring", c-kitchen, c-hvac, b-fix).

## Lead rulings after slice 1 (2026-12-03, Desktop)
1. Privacy page h2s renamed in COPY to "Service request form" / "Bid request form" (no repeated h2s across pages).
2. 404 description = its first line (OK).
3. COPY wins on words: the Home stepper and tour.json short phase names follow COPY.md (update tour.json in slice 2).
4. Slice 2 adds the 2px determinate loading bar and restyles tour.css to DESIGN §9 (no blur, shadow, pills).
5. Until all pages exist, check-site runs with temporary stubs for unbuilt pages; stubs are never committed.

## Lead rulings after slice 3 (2026-12-03, Desktop)
Accepted as built (sync DESIGN/COPY at the end in one pass): Tour "Seven phases" h2 + index text from tour.json; short
action-bar labels (Call/Service/Bid/Apply) with full aria-labels; Maintenance h2 "What to expect from us"; Retail jump list
inline; National accounts label column left; Home panel max 30rem with the emergency line at the panel foot.
Open for AD2 fix round: Home panel visual order vs DOM order of the emergency line (WCAG 1.3.2 / 2.4.3): make them match.

## Lead rulings after slice 4 (2026-12-03, Desktop)
Accepted (sync into DESIGN/COPY in the end pass): "Number of sites" digits rule + error; error-summary title is `p.err-title`;
step legend wraps an h3; full-row radio targets. Open for AD2/security: dark-mode shots of both form pages; no-JS state of
the forms (`method="dialog"`): show a plain line "This concept form needs JavaScript; call 888-340-6900." in `<noscript>`.
