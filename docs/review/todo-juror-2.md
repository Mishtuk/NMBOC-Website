# Juror 2 review (uncommitted changes, excl. demo/public/js/tour/)

Verdict: PASS WITH FIXES

| file:line | issue | MUST/SHOULD/NIT | exact fix |
|---|---|---|---|
| demo/public/about.html (meet-frame iframe) | `tabindex="-1"` removes the map from keyboard order; the "Open in Google Maps" link still works, but the embed is not reachable by keyboard. | SHOULD | Delete `tabindex="-1"` from the iframe tag. |
| demo/public/careers.html:54-56, demo/public/index.html:142-144 | Three stray blank lines added after `<body>`. | NIT | Delete the blank lines. |
| demo/public/about.html:~31-33 | Three blank lines removed after `<body>` (unrelated churn). | NIT | Keep or drop; no functional effect. |
| demo/public/js/careers.js:~244-250 | Role card is one anchor (one tab stop, focus-visible on `.role-card`); click preselects role and moves focus. Pass. | - | None. |
| demo/public/index.html:175-180 (jobcards) | One tab stop per card via stretched `h3 a::after`; `.jobcard` is position:relative. Pass. | - | None. |
| demo/public/css/site.css:~115-124 | Photo drift is inside `@supports` + `prefers-reduced-motion: no-preference`. Pass. | - | None. |
| demo/public/_headers:3 | CSP only changes `frame-src 'none'` to `frame-src https://www.google.com`. Pass; headers test updated to match. | - | None. |
| demo/public/js/brand-viewer.js:103-107 | Placeholder uses `el()` with textContent (no innerHTML). Pass. | - | None. |
| demo/public/js/brand-viewer.js:118-146 | Esc is native dialog close; Tab wrap present; focus returns to opener in onClose. Pass. | - | None. |
| demo/public/js/careers.js, brand-viewer.js | No innerHTML/insertAdjacentHTML added. Pass. | - | None. |
| demo/public/*.html, demo/src/pages/*.html | No new external script tags; no em dashes or "The ..." headings in new copy. Pass. | - | None. |
| demo/public/js/tour/buildings/hq.js | Excluded from scope; added lines seen (first ~40) contain no client names. Full file not checked. | NIT | Juror 1 or a follow-up should grep hq.js for client names. |

Not checked: full hq.js diff (excluded by instruction).
