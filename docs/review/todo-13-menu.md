# To-do 13: Services menu

Reasoning (best practice for B2B facility-maintenance and construction sites):
- Four services is the sweet spot for a small mega menu: all choices visible at once, no hunting through nested lists.
- A photo per service helps a buyer recognise the work in a second, and these are real jobs, which builds trust better than icons or stock art.
- A one-line description under each title answers "is this the one I need?" before the click, so fewer wrong-page visits.
- Grouping (Build / Maintain and manage) and a "View all services" link plus "Request a bid" give a clear next step without clutter.
- Phones get a plain accordion without images: photos there cost data and push links off screen. Hover and click both open the panel; the button has aria-expanded, Esc closes it and returns focus.

Note: a small thumbnail dropdown already existed; this makes it a proper mega menu (larger 3:2 photos, groups, footer links) and adds the mobile accordion.

## Files
- demo/src/partials/header.html (desktop panel, mobile accordion; public pages rebuilt with `node tools/build.mjs`)
- demo/public/css/site.css (.svc-cols, .svc-h, .svc-foot, larger .svc-panel, .menu-sub-btn; old .menu-group span rules removed)
- demo/public/js/site.js (mouse hover open with short close delay, mobile accordion toggle)
- Photos: existing 480px webp from demo/public/media, 480x320 attributes, lazy, average-colour placeholder.

## Checks
- `node --test` in demo: 189/189 pass.
- check-site: .work/check-13.txt (/, /about.html, /facility-maintenance.html, /request-a-bid.html).
- Shots: .work/shots/todo/menu-1280-open.png, .work/shots/todo/menu-390-open.png
- Gotcha: in Git Bash run check-site with MSYS_NO_PATHCONV=1 or "/" becomes a file path.
