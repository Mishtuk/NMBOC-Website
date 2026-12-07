# Ruling: to-do 7-8 juror review

1. **scrollIntoView in renderIndex: MUST.** `tour-page.js:187` uses `block: 'nearest'`. That scrolls the whole page whenever the 3D stage changes phase and the stepper is off-screen, so the page jumps while someone is using the model. Scroll only the step row, sideways, with no animation:
   ```js
   const cur = piList.querySelector('[aria-current]');
   if (cur) { const r = cur.getBoundingClientRect(), l = piList.getBoundingClientRect(); piList.scrollLeft += r.left - l.left - (l.width - r.width) / 2; }
   ```
2. **Reduced-motion guard: SKIP.** The fix in item 1 is instant and never smooth. Scroll-snap is not motion, so no CSS is needed.
3. **Stray blank lines in tour.html: SHOULD.** Delete the 3 blank lines after `<body class="tour-page">` in `demo/src/pages/tour.html`, then rebuild `demo/public/tour.html`.
4. **Prev/Next while the HQ model (phase 0) is shown: SKIP.** It is documented in todo-7-8.md. It is harmless because the panel shows phase 1 and Next moves on from there.
5. **Long alt text on the cards: SKIP.** The cards come from the shared `[[jobcards]]` partial, which Home uses too. Fix it there if it is ever needed, not in this change.

**After fixes:** GO once item 1 (and item 3) are done and `node --test` and check-site pass again. Until then: NO-GO.
