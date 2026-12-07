# To-do 13 ruling: Services menu

Verdict: GO for commit after fixes 1 to 3 pass.

## Fix list

1. MUST, confirmed. `demo/public/js/site.js` lines 141-144: a mouse hover opens the panel, then the click on Services flips it shut. Exact change:
   - line 142: `const li = panel.closest('.has-sub'); let t, h;`
   - line 141: `sub.addEventListener('click', () => { set(h || panel.hidden); h = false; });` (a click while hover-opened keeps it open, and a second click closes it)
   - pointerenter: `{ clearTimeout(t); set(true); h = true; }`
   - pointerleave: `{ h = false; t = setTimeout(() => set(false), 200); }`
   Test: hover, click, panel stays open. Click again, it closes. Keyboard Enter and touch still toggle.
2. SHOULD, do it. Take screenshots at 768 and 1024 wide with the panel open. If it clips on the right, add `@media (max-width: 1100px) { .svc-panel { left: auto; right: 0; } }`. If it does not clip, there is nothing to change.
3. NIT, do it. In `.menu-group ul a`, delete the duplicate `font-weight: 600;`.
4. SHOULD, do it (cheap). In `header.html`, give each `.svc-h` an id and add `role="group" aria-labelledby="<id>"` to its group wrapper. The look stays the same.

## SKIP

- `.menu-sub-btn` focus style: the global `:focus-visible` (site.css:53) already covers it. Change it only if the 3px offset clips in the screenshot.
- PASS items (images and CLS, Esc, aria-expanded, reduced motion, em dashes): accepted as they are.
