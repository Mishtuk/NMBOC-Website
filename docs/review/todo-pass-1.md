# To-do pass 1 (items 3, 4, 5, 9, 10, 11, 12)

Checks: kit check-site PASS on /, /about.html, /careers.html (`.work/check.txt`); `node --test` 189/189. Shots: `.work/shots/todo/` (home-1280/390 full page is mostly the pinned 3D hero, so home sections are in home-ways / home-jobs / home-brands at 1280 and 390; about-* and careers-* at 390 and 1280). The tour folder was not touched.

3. Ways we work: removed `sticky` from the heading in `demo/src/pages/index.html`; the section now scrolls normally.
4. Latest jobs: new `[[jobcards n=6]]` marker (`demo/tools/fill-photos.mjs`, renderJobCards); Home uses it as a 2-up grid of large 4/3 photos, each card one link to the job page. Cover photo = the job's latest-phase photo (same rule as the gallery); all 6 have one. CSS `.jobcards` in `demo/public/css/site.css`.
5. Brands: the existing brand viewer (dialog, Esc, focus return) already opened photos per brand. Added a "Photos coming" placeholder card for brands with none (`demo/public/js/brand-viewer.js`, `.bv-soon`). No new photos were added: 13 brands still have none (see HANDOFF).
9. About "What you can count on": 6 cards with icons (3 real facts, 3 dashed placeholders tagged "Placeholder: ... wording pending") in `demo/src/pages/about.html`, `.count-grid`.
10. About "Where to meet us": address plus lazy Google Maps iframe and "Open in Google Maps" link. CSP `frame-src https://www.google.com` in `demo/public/_headers` (site-wide, not per page); `demo/tests/headers.test.mjs` now allows that one origin. Iframe has tabindex -1 (check-site flagged a missing focus ring; the link is the keyboard route).
11. Careers: roles heading and filter no longer sticky; list in normal flow. Each role has a photo that drifts with a CSS scroll-driven animation (off for reduced motion, and in browsers without support).
12. Careers: each role is one link card (`a.role-card`, one tab stop) wrapping image, title and an Apply label; click preselects the role and goes to the form (`demo/public/js/careers.js`, photo-per-role map there).

Unsure: role photos are stand-ins picked by keyword; CSP is site-wide; home page was rebuilt with `node tools/build.mjs` so public/ HTML changed.
