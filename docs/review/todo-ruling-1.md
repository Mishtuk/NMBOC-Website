# To-do ruling 1 (items 3, 4, 5, 9, 10, 11, 12)

Inputs: todo-juror-1.md, todo-juror-2.md, todo-pass-1.md, docs/TODO.md, `git diff` (demo/public/js/tour/ excluded).

**Verdict: GO to commit after the MUST fixes (1-3).** Item 5 stays unticked in TODO.md: 12 of 13 brands have no photo the repo can honestly tie to them.

## MUST

1. **About "Where to meet us" jobs column wraps letter by letter at 390** (juror 1, item 10). Change the "Jobs on this site" header in `demo/src/pages/about.html` to "Jobs" and let the column take `min-width: 6rem` in `demo/public/css/site.css` (the rule for that table or list). Rebuild with `node tools/build.mjs`.
2. **Club Champion photo (item 5, 1 of 13).** The repo already has a photo tied to this brand by its caption: `demo/data/media.json` slug `news-dvgetb4jsmz` (alt "Collage of Club Champion golf fitting studio interiors ... Springhouse PA"; social-posts.md row "Mar 5 | DVgeTb4jsMz | Club Champion, Springhouse PA, wrapped up"). The webp files are already in `demo/public/media/`.
   - `demo/data/media.json`: add `"brand": "club-champion", "finish": "finished"` to that entry.
   - `demo/tools/photo-index.mjs` line 11: news photos are dropped by `loadMedia`, so change the default to `media = loadMedia(root, true).filter((e) => e.category !== 'news' || e.brand)`. That keeps every other news cover out.
   - Optional: add a `store-names.json` caption "Club Champion, Springhouse PA" so the card has a title. Without it the card says "Club Champion store".
   - Rebuild, then confirm `public/data/brand-work.json` has `"club-champion": { "page": null, "jobs": [], "extras": ["news-dvgetb4jsmz"] }`.
3. **Leave the other 12 on "Photos coming".** Advance Auto Parts, Allied, Chipotle, Federal Realty, Hallmark, Harbor Freight, Kimco Realty, Metro Commercial, Paramount Realty, Pretium, Verizon and Wilder have nothing in media.json, the media file names or social-posts.md that ties a photo to them. Their only files are logos in `media/brands-color/`. Federal Realty appears only as a partner event ("Take Your Kid to Work Day", Apr 24) and has no photo entry, so it keeps the placeholder too. In HANDOFF, write that item 5 is "1 of 13 added; 12 need owner photos".

## SHOULD

4. `demo/src/pages/about.html`: remove `tabindex="-1"` from the map iframe (juror 2), then fix the focus ring that check-site flagged with `iframe:focus-visible { outline: 2px solid var(--focus) }` (or whatever the site's focus token is) in site.css.
5. Ways we work (item 3): remove the roughly 300px gap under the list at 1280 (drop the leftover min-height or stretch from the old sticky layout in `.ways`, site.css), and stop the descriptions being cut at 390 (remove the line-clamp or ellipsis).
6. 390 footer: give `footer` a `padding-bottom` equal to the fixed action bar's height so the bar does not cover the footer.
7. About "What you can count on": put the Safety block inside or directly under `.count-grid`, at the same width.
8. About "Where to meet us": the address appears 3 times. Drop it from the big band.
9. Careers role photos (`demo/public/js/careers.js` photo map): photos are picked by keyword. Either swap any that clearly do not match (the Lead Commercial Electrician card shows a metal building), or add a small "Placeholder photo" tag.

## NIT (optional)

10. Delete the 3 blank lines added after `<body>` in `demo/public/careers.html` and `demo/public/index.html` (they come from the source pages, so remove them there).
11. Put the "Dated from our own..." note under the Latest jobs heading. Make role thumbnails at least 96px at 390.

## Live browser check (after the rebuild, served locally)

- **Home, Brands:** click the Club Champion logo. Expect the dialog to show one card with the collage photo. Click "View photo" to open the photo viewer, then press Esc: focus should return to the logo. Click Chipotle. Expect the "Photos coming" card and no broken image. Tab through the dialog: focus should loop, and Esc should close it.
- **Home, Ways we work (1280):** scroll through the section. The heading should scroll away with the page and not stick.
- **Home, Latest jobs:** click a card's photo. It should open that job page. Each card should be one tab stop.
- **Careers (1280 and 390):** scroll. The roles list should move normally while the photo inside each card drifts. With reduced motion turned on in the OS, there should be no drift. Click a role's image. It should scroll to the form with that role already selected.
- **About:** the map should load. "Open in Google Maps" should open a new tab. The console should show no CSP errors for the frame.
- **390 everywhere:** the bottom bar should not cover the footer links.
