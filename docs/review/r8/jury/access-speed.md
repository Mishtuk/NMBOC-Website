# Jury vote: accessibility and speed (juror 6, Sonnet)

Lens: WCAG 2.2 AA, Core Web Vitals, hero frame time on integrated graphics. I read the papers, the code facts quoted in `advisor-build.md`, a grep of `demo/public/js` (tour auto-rotate has a pause control, `index.js` 345; `site.css` has 33 `:focus-visible` rules) and these shots: `p-home-1280l-jobs`, `p-home-1280l-foot`, `p-home-1280l-hero`, `p-home-1280l-ways`. I did not run anything.

Score = how much the candidate matters from my lens (5 = high stakes, good or bad).

## 1. Votes

| # | Vote | Score | Reason |
|---|---|---|---|
| C1 | GOOD IF | 4 | Dots are build-time HTML with no JS (direction.md change 1), but meaning must not rest on dots alone. The shot `p-home-1280l-jobs` shows the words "Phases 1 to 3" beside the dots, which is right. Condition: the words stay visible on cards; in the job log the `aria-label` is the only text, so add visually hidden text and use one `role="img"` per row, not 7 `<i>` announced. Off dots need 3:1 against the section background (WCAG 1.4.11). |
| C2 | GOOD IF | 4 | Same dots, but here "Phases 3 to 6" is 14 px muted grey under the dots and the 1 to 7 header is `aria-hidden`, so a screen reader gets only `aria-label`. Condition: the fact question is settled first (build-outs 3 to 6 versus 1,3,4,5,6) because a chart cannot show the gap in phase 2 honestly; the 1 px column guides must not be the only link between dot and number; muted text must pass 4.5:1. |
| C3 | GOOD IF | 4 | Opacity only, no draw calls (direction.md section 4.3), so frame time is neutral. Risk is contrast: context lines drop from .7 to .34 and grid to .09 on a light field. The drawing is decorative (no text in it), so 1.4.11 does not bind, but the structure lines at 1 must stay clearly visible. Condition: measure frame time and the first-paint swap; drop the 1.35 px SVG width if it jumps. |
| C4 | GOOD IF | 3 | About 4 KB inline per page, no request, `aria-hidden`, so it adds no reading noise (direction.md 4). Cost: roughly 85 generated pages each grow 4 KB of DOM, and the `view()` clip-path animation is compositor-friendly only if clip-path is not repainted per frame. Condition: `pen` stays under no-preference plus `@supports`, nothing runs under reduced motion, lines on navy pass 3:1 (decorative, so advisory), and no layout shift (fixed height box). I could not verify the clip-path cost; measure. |
| C5 | GOOD IF | 5 | Best content idea, and the most access risk. The sticky list is real navigation, so it needs: `<nav aria-label>`, links first in tab order only where it comes before the grid in the DOM, a visible focus ring (the hover ring spec must also apply to `:focus-visible`), `:target` outline for arrival, 24 px minimum target (spec says 48), no sticky rail at 200% zoom or narrow width where it would cover content (WCAG 1.4.10 reflow, 2.4.11 focus not obscured), and the empty phases announced as "none yet" in text, not by a hollow dot. `scroll-target-group` is Chrome-only, so it is progressive. |
| C6 | GOOD | 4 | Seven plain buttons with `aria-current="step"` is a clearer pattern than pills plus a repeated panel, and it removes a duplicate. Keep the 48 px targets. Condition for the judge: the order in the DOM must match the visual order. |
| C7 | GOOD IF | 3 | Marks that appear on hover are not available to touch or keyboard unless `:focus-visible` triggers them (direction.md says so). Condition: the focus ring itself is separate and always shown; crop marks are decoration, never the only focus indicator; no `overflow: visible` change that creates horizontal scroll at 320. Reduced motion: transitions off, end state shown. |
| C8 | GOOD IF | 3 | Reuses C1 and the `.plx` list, so it inherits their conditions. Moving photos up with `loading="lazy"` is fine if width and height are set (CLS). Condition: the "Phases 3 to 6" wording is text, and C2's fact ruling lands first. |
| C9 | GOOD IF | 4 | A faint storefront in the first paint adds SVG weight to the LCP area. Condition: it is in the inline SVG already used for the first paint, not a new asset, and it adds under about 2 KB; WebGL ghost lines must match (same rule as C3). Otherwise it risks the swap jump. No evidence on bytes yet, my judgment. |
| C10 | GOOD IF | 3 | Pure text, cheap, and it puts the meaning in words instead of drawing, which helps screen readers. Condition: 14 px minimum (r7 item 4 floor) and not mono; research evidence 4.1 caps disclosure at one level. |
| C11 | GOOD | 2 | One line of text. Aids credibility (Stanford, evidence 1.4). Use `<time datetime>`. No cost. |
| C12 | GOOD | 3 | One easing curve and short durations is cheap and predictable. Condition: it all sits inside the `prefers-reduced-motion` kill switch (site.css 801), and nothing over 5 s loops without a pause (WCAG 2.2.2). |
| C13 | GOOD IF | 4 | `content-visibility: auto` is a real speed win on Projects and News, but it breaks anchor targets, find-in-page and sticky heads if misused (advisor-build.md section 3). Condition: never on anything with an anchor target or the C5 rail; always with `contain-intrinsic-size`; test jump links and Ctrl+F. Reveals play once and are skipped under reduced motion. Dialog transitions are fine. |
| C14 | GOOD IF | 3 | Emissive materials add no lights (r7 ruling item 10), so frame time should hold. Condition: within 0.5 ms as that ruling says, and the glow must not be the only way to tell phase 6 from phase 5 (the caption carries it). Defer if frame time is not measured on the iGPU. |
| C15 | GOOD IF | 4 | Version A (designer: five things, links move into the stepper box) is fine; the shot `p-home-1280l-hero` shows the panel is still a boxed card. Version B (advisor: remove the panel) changes the text-over-canvas contrast: the h1 and lede would sit on the drawing, and I cannot verify 4.5:1 over grid lines and moving WebGL. Pick A. Condition: tour and skip links exist once in the DOM (`display: none` on the copy, as the spec says), the skip link stays reachable by keyboard in a sensible order, and the emergency line keeps real text, not colour alone (the red rule is decoration beside words). |
| C16 | GOOD | 3 | Fewer sections means less DOM, fewer images (Home is 59 images, 99 KB HTML, advisor-build.md 4.5) and fewer repeated links. Win for weight. Condition: do not drop the career link for keyboard users. |
| C17 | GOOD | 3 | Less text per card is easier to scan and smaller. No access cost if "Phase N of 7" is replaced by a visible number, not dropped from the accessible name. |
| C18 | GOOD IF | 5 | 13 buttons to 3 groups can help, but borderless buttons risk failing 1.4.11 (a control boundary needed to see it is a button). Condition: each group is `role="group"` with a label, the selected state is shown by fill and by `aria-pressed` (not colour alone), every target stays 48 px (the spec keeps it), and focus ring is visible. Stopping auto-rotation until asked is correct (WCAG 2.2.2; the current code has a pause control but it starts on, `tour-page.js` 215). This half is a clear GOOD. |
| C19 | GOOD | 2 | Fewer logos means fewer image requests. Condition: every logo has alt text, and wording like "Trusted by" stays plain. Minor for my lens. |
| C20 | GOOD IF | 2 | Names and titles as text is more accessible than initials tiles. Condition: no initials tile with `alt` reading "JD". Little cost either way. |
| C21 | GOOD | 2 | Removing a jump row removes one nav landmark that duplicates headings. Fine if headings remain properly structured; a long page is still navigable by heading. |
| C22 | GOOD | 3 | Fewer repeated links reduces tab stops and screen reader noise (12 "Request service" links on one page is a real keyboard cost). Condition: the header action stays on every page, and the phone link keeps a visible label (evidence 2.2). |
| C23 | GOOD IF | 3 | A lighter dark paper helps comfort, but contrast of text and lines must be rechecked with the contrast script. No performance effect. Condition: contrast script prints no FAIL in both themes, and the dark hero stays the "most striking screen" per the designer. |
| C24 | GOOD IF | 3 | The lime ground is loud, and saturated large colour fields are hard for some users. Showing options to the owner first is already the rule. Condition: it is an option, not a change, and the lines on top keep 3:1 against any new ground. No cost. |
| C25 | GOOD IF | 5 | The strongest speed and access candidate: no scroll-linked WebGL on phones removes main-thread work and scroll hijack risk (NN/g 3.1) and the scroll feel on touch. Condition: it must keep a real step control with 48 px targets and visible text for each phase, the static strip must not cost LCP, and `build-tap` already exists (advisor-build.md 2), so reuse it instead of a new path. Unverified on a real phone. |
| C26 | GOOD IF | 3 | Per-phase cameras are data, not new draw cost. Condition: frame time on the iGPU does not rise; the tween stays flash-safe and reduced motion cuts (r7 item 1). The cut-away must not add a second pass. |
| C27 | GOOD | 5 | Theme button with a label in the header, 14 px floor, error focus into the summary: these are plain WCAG wins (2.4.3, 3.3.1, 1.4.4). Do first. |
| C28 | GOOD IF | 2 | Hiding owner notes behind a switch is fine. Condition: the switch is a real button, keyboard reachable, off by default, and hidden text is `display: none` (not just offscreen) so screen readers do not read stand-in notes. |
| C29 | GOOD IF | 5 | The highest-risk one for frame time. A fogged ground is cheaper, but "then a sharper hero" raises pixel ratio from 1.07 to 1.25 to 1.3 on a 1.5x laptop (r7 ruling item 7), which can cost the iGPU. Condition: measure before and after and stop at the highest ratio that holds the old frame time (the ruling already says so); keep the slow-tier watchdog; do not trade away reduced-motion behaviour. |
| C30 | GOOD IF | 3 | One filter row is good. Condition: filters are native `<select>` or labelled controls, results announce count changes (`aria-live` polite), and the job log keeps a real `<table>` with headers (the C1 Phases column needs a `<th>`). |
| C31 | GOOD IF | 2 | A news row not cut mid-card is better for keyboard and reading. Condition: if it is a scrolling row, it needs arrows as buttons and must not trap focus; 4 columns on phones must keep logo alt text and 24 px targets. |
| C32 | BAD | 4 | More model detail (car, excavator, soil, trees) adds geometry and texture to a scene that already needs a pixel budget and a watchdog (advisor-build.md 3, HANDOFF). No evidence that realism helps a buyer; the research (evidence 3.6) says weak. Also it forces a re-shoot of 21 stills and changes the model hash. Defer behind frame time proof, or cut. |

## 2. Already good, do not touch

1. The reduced-motion system: a global kill switch (`site.css` 801), JS checks in every script, `data-motion="off"` override, and `build-tap` as the still-frame mode. This matches WCAG 2.3.3 and evidence 3.5.
2. Painting the headline and the SVG drawing first and loading three.js (692 KB) after first paint. This is what evidence 3.6 recommends for LCP.
3. The labelled light and dark switch, respecting the system setting (evidence 6.1).
4. Fonts with `font-display: swap` and metric-matched fallbacks, plus the Request service page, which is the calmest page and should stay plain.
5. The 48 px target rule and 33 `:focus-visible` rules in `site.css`. New work must follow them.

## 3. Bad on the site today that no candidate fixes

1. Tour auto-rotation starts on by default (`tour-page.js` 215, `home.js` 87 pass `autoRotate: true`). C18 only covers the tour controls. A pause control exists but motion starts without being asked (WCAG 2.2.2 sits on 5 s or more beside other content). Check both pages.
2. The 141 KB `site.css` is render-blocking on every page, with 23 selector lines over 300 characters and dead override rules (advisor-build.md 4.4). The candidates add more CSS to it. Nobody owns trimming it.
3. `tour.css` (45 KB) loads on three service pages that use little of it. Housekeeping mentions this; I want it in the order list, not just a note.
4. Home has 59 images and no `fetchpriority` on the likely LCP image (housekeeping covers fetchpriority, but nobody has measured which element is LCP).
5. The concept-site banner and the "Open the full tour" link texts are not checked for link purpose and order: I have no screen reader evidence, my judgment. The two stale model hashes mean the no-JS poster may not match the live model (advisor-build.md 4.2); that is a content accuracy problem for people who see the still.

## 4. Top 5 and bottom 3

Top 5 (most worth building from my lens):
1. C25 phones get a step control or static strip instead of scroll-driven 3D (needs the conditions above).
2. C27 header theme button, error focus, 14 px floor.
3. C18 tour controls in groups, auto-rotation off until asked.
4. C5 job page phase index (highest value, only with the conditions).
5. C22 cut repeated links and calls (fewer tab stops, fewer words).

Bottom 3:
1. C32 model realism (frame time cost, no evidence of buyer value).
2. C29 sharper hero (only with measured frame time; otherwise drop the sharper half).
3. C4 footer drawing (low value for people, 85 pages each get 4 KB; fine only if the animation costs nothing).

## 5. Objections, conflicts and conditions

**Housekeeping.** No objection to the five items. Font preload is a speed win: `crossorigin` is needed. Add one more line: measure which element is LCP before setting `fetchpriority="high"` so only one image gets it. Rebuild the stills last, as planned, because any `tour.css`, `site.css` or palette change forces a new hash.

**Conflicts between candidates.**
- C15 two versions: pick the designer's version A. Removing the panel (B) puts text over a moving canvas with no measured contrast. If the judge wants B, require a text backing or a contrast check at every phase frame.
- C1, C2, C8 and C5 share the dot component. Build it once, with one text-alternative rule, or they will drift apart.
- C2 and C8 need the phase-coverage fact (3 to 6 versus 1,3,4,5,6) answered first. A wrong chart is a Gartner-style inconsistency (evidence 2.3).
- C5 replaces r7 item 6, and C13 `content-visibility` must not be applied to the job page photo grid or the sticky rail.
- C7 (card marks on hover) and C6 (borderless tour buttons) pull in different directions on focus: both must keep a visible focus ring.
- C3 and C29 both edit `stage.js`; measure frame time once after both, not separately.
- C9 adds faint lines and C3 lowers others. Check combined first-frame contrast.
- C25 and C15: the phone hero must still carry the headline and the one action, and the step control must be keyboard reachable.

**Conditions any approved candidate must meet.**
1. Phase dots (C1, C2, C5, C8): meaning in text. Visible words beside the dots, or an `aria-label` on one `role="img"` wrapper per row. Never seven loose announced elements. Hollow versus filled must also differ by shape or text ("none yet"), not tone alone. Off dots must be 3:1 against the section background.
2. Sticky index (C5): it comes in DOM order before the photos it controls; visible focus ring; `:target` outline; not sticky below 1100 or at 200% zoom; never covers focused items (2.4.11); `scroll-margin-top` set so jumped targets are not hidden under the header.
3. Motion: everything inside `prefers-reduced-motion: no-preference`; `document.getAnimations()` empty under reduced motion; nothing loops over 5 s without a pause; reveals play once; only opacity and transform change.
4. Speed: no new request to another host, no new font, no JS library; CLS stays 0; hero frame time on the iGPU no worse, measured before and after; nothing added on the main thread while the hero plays; no `backdrop-filter` or blend layers over the canvas.
5. Targets and text: 48 px targets, 14 px type floor, contrast script prints no FAIL in light and dark, no horizontal scroll from 320 to 1600, content usable at 200 percent zoom.
6. Duplicates: any link that moves (C15) exists once in the DOM, with a sensible tab order.
7. Hidden text and notes (C28): `display: none` or `hidden`, not offscreen positioning.
