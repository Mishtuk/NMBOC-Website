# QA 5: functional sweep of the NMBOC D15 concept site

Date 2026-12-03. Headless Chrome (CDP helper, SwiftShader WebGL) against http://127.0.0.1:4321. No site files edited, nothing sent externally.
Scripts: C:\Users\alexm\AppData\Local\Temp\claude\844cfb3cd1992006\27df7f3c-7f53-4d6d-b5d7-dfa97d8642b2\scratchpad\qa\*.mjs

`cd V:\NMBOCWebsite\demo && node --test`: 58 tests, 58 pass, 0 fail.

## Bugs (ranked)

None reproduced. Zero confirmed bugs.

## Notes (not bugs, for the owner's judgement)

- N1 Palette chooser (features.html, "About this concept") applies instantly (data-scheme b/c) but does NOT persist across pages. This is by design (public/js/site.js:33 comment "nothing is stored"; prefs.js says the palette is never stored). Only the theme (light/dark) persists. If "persists" was expected, it is a spec question, not a defect.
- N2 tour.html#b=Z&p=99 (out-of-range hash) clamps to phase 7 on building A instead of being ignored (public/js/tour/index.js:17-22 parseHash, no range check; setPhase clamps). Harmless, hash-only, never rendered as text. ?phase=9 / ?phase=abc / ?phase=<b> are ignored correctly (phase 1).
- N3 public/tour-dev.html and js/tour-dev.js ship in the served folder; they are not linked from any of the 14 pages. Check they are excluded from any real deploy.
- N4 Console shows two "Failed to load resource 404" lines only on the deliberate 404 URLs I requested (nonexistent-page.html, a/b/c.html). All 14 real pages: zero console errors, zero script errors.
- N5 Link checker flagged tour.html?phase=N#b=B&p=N as "missing anchor": false positive, those hashes are tour state, not element ids, and they resolve correctly (building and phase selected).

## What passed

Static, all 14 pages
- Every internal link returns 200; every in-page anchor id exists; no duplicate ids; one h1 each; no horizontal overflow at 1280 or 390.
- Images: every visible image loads (naturalWidth>0). The only "unloaded" images are lazy ones inside hidden panels, filtered-out gallery items and the empty lightbox img; every referenced /media file exists on disk.
- Only external links are the social/maps/Instagram links in footer and Recent work (by design); none contacted.

Header, menu, theme
- Mobile menu at 390: opens as modal dialog, focus lands on Close, Escape and Close button both close it, focus returns to Menu button; closes when viewport grows to desktop; tab stays inside the dialog.
- Skip link: first Tab stop, visible at top-left, jumps to #main. Services disclosure opens, Escape closes and returns focus to its button.
- Theme toggle: dark/light persists across index, tour, projects, request-a-bid, 404, about (localStorage, applied before paint).

Home
- Stepper 1-7 updates kicker, number, title, text, "Covered by" links and the photo (one [data-pf] visible, image loads) every time; ArrowRight and Next button (keyboard) work; "Jump to phase 7" works, shows 5 hotspot links and hides itself; reduced motion: nothing moves, no pause button; one canvas.

Tour
- Play all phases runs (1 to 5 observed over 21 s at 4.5 s steps), label flips to Stop, Stop holds the phase for 8 s, Next/Previous work, hash and ?phase= deep links select building and phase; reduced motion hides Play and nothing autoplays; one canvas.
- Phase 7 hotspots per building link to /request-service.html?issue=<id> (a-*, b-*, c-*); hotspot card opens with the same link, Escape closes and returns focus to the hotspot; clicking the panel link lands on request-service with the problem type preselected and a note; Clear resets select, hides note, cleans URL, focuses the select.
- request-service ?issue=: a-hvac, b-front, c-kitchen preselect; zzz, A-HVAC (case), and an HTML payload are ignored and never shown; duplicate issue param uses the first.

Service pages
- retail-build-outs, commercial-construction, facility-maintenance: "Turn on 3D view" loads 3D, exactly 1 canvas, focus moves to the canvas, note text shown, stepper limited to the page's phases (others disabled), Turn off removes the canvas (0) and restores the still, re-enable gives 1 canvas again (no leaked WebGL contexts). national-accounts has no 3D toggle (no still), as designed.

Projects
- Filters (all, buildout, construction, maintenance, completed) update count, URL (?type=), "Show all" reveals the rest and focuses the first new photo; ?type=bogus and ?type=<b> fall back to All and nothing from the URL is rendered.
- Lightbox: opens from keyboard Enter on a thumb, focus on Previous, ArrowRight/Left move and wrap (56 of 56 to 1 of 56), loads 960/1600 images, caption and counter update, Tab and Shift+Tab stay in the dialog, Escape, Close button and backdrop click close, focus returns to the originating thumb.

Forms
- request-service: empty submit gives 12 inline errors plus summary, focus on summary title, summary link focuses its field; partial fill shows only the remaining errors; emergency notice appears for urgency=emergency; valid submit shows "Not sent: this is a concept site" panel with entered values, heading focused, form hidden; Edit the form restores values and focus; leaving and Back keeps typed data; Back after a sent state keeps the sent panel.
- request-a-bid: step 1 blocks without project type (summary, focus), steps 2 to 4 advance with focus on each step heading, step numbers/progress buttons correct, future steps cannot be jumped to, Back works, review step lists every answer ("Not given" for blanks), Change returns to the step and Next goes straight back to review, sites rule rejects "abc" and "1,000", Send shows the not-sent panel; Back/forward keeps step and values.
- No injection: <img onerror>, <script>, <b> and quote payloads in brand, street, what, location, about, company, name show as literal text in summaries/review/sent panel; no window flags set, no img/script/b nodes created.
- Careers: roles from roles.json (10), Field (5) / Office (5) / All filters and ?team= (unknown value falls back to All), Apply preselects the role and focuses the Apply heading, form shows 7 required-field errors with summary focus; HTML in name stays text.

About / 404 / keyboard
- features palette chooser: options A/B/C change data-scheme live, radios stay in sync (not persisted, see N1).
- 404: renders fully styled at any depth (/nonexistent-page.html, /a/b/c.html), links to home, request service and phone.
- Keyboard: tabbed through every focusable element on all 14 pages at 1280: no zero-size or hidden focus stops, every stop shows an outline or shadow (stepper radios via their label), no positive tabindex, no trap (the "stuck" hits in my script were different links sharing identical text).
