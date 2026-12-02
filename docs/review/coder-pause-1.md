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
