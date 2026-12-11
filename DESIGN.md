# Design spec: NMBOC concept site (D15, Flagship)

Contract for the coder. Words live in `COPY.md` (paste verbatim). Sources: `.work/html/*.html` (current site),
`docs/research/`, `DECISIONS.md` D15 + D16 (jury, binding), `docs/review/jury-d16.md`, `CONTEXT.md` hard rules. Local only (hard rule 1).
**Status:** as built, 2026-12-03 (3D-first per D16; synced to the concept site in `demo/`).

## 1. Idea
**The model is the site.** NMBOC builds the store and then keeps it running, so the site is one storefront's life told
by one 3D model: site work to opening day (build-outs and construction), then phase 7, ongoing care 24/7 (maintenance).
Home opens on the live 3D stage; every service page opens on its own moment of the same model; the seven phases are the
site's table of contents. Everything else repeats it with the drafting language of a construction set (the compass from
NMBOC's own logo, dimension strings, crop marks, a title block).
1. **Model as hero.** Home's first screen is the full-width 3D stage (class `idea`) with the h1 in a solid panel; the
   Tour page is the full stage; service pages hold a still of their phases with "Turn on 3D view".
2. **Stepper drives the page.** A 7-step phase stepper under the stage changes the phase panel below it. No scroll-driven changes.
3. **Phase numerals.** Phases 1-7 are big accent numerals (Barlow) on Home, Tour, Construction and the Projects log.
4. **Dimension rule.** Every h2 sits under a short accent dimension line with end ticks (replaces civic-modern's red rule).
5. **Three doors, always open.** Request service (911 first, then call), Request a bid, Apply: in the header and a phone action bar.
6. **Model to action.** Every phase-7 hotspot ends in "Request service for this", which opens the form with the problem chosen.

Floor: civic-modern structure (facts band, inverted CTA band, pinned action, rule-headed h2s). The trades row default
warm-craft is a cosy local look; a national B2B contractor needs civic-modern's plain authority. Required motifs used:
rule h2s (as dimension rules), big accent numerals, facts band, inverted CTA band, pinned primary action.
Voice: plain, specific, calm. Not salesy, no "world-class". Reader: a facility manager on a phone at a store, a
construction manager or procurement at a desk, a technician on a phone. Grade 8.

## 2. Fonts (self-hosted woff2, OFL, `font-display: swap`, latin subset)
- Display: **Barlow Semi Condensed 700** (Google Fonts "Barlow Semi Condensed"; Fontsource
  `barlow-semi-condensed/latin-700-normal.woff2`). Signage feel, fits construction drawings. Preload it only.
- Text: **DM Sans 400 and 700** (Google Fonts "DM Sans", the current site's body font, keeps it recognisable;
  Fontsource `dm-sans/latin-400-normal.woff2`, `latin-700-normal.woff2`).
- Download to `downloads/fonts/`, copy the 3 used files to `demo/public/fonts/`. No other weights, no italics.

## 3. Tokens
**Harbor Navy is the site palette** (D16): the `:root` light and dark blocks, on every page. Deep navy accent on cool greys,
closest to the navy in NMBOC's logo (source `docs/design/palettes/pal.mjs`, `navy`). One accent, neutral surfaces, no purple.
The palette chooser exists **only on `features.html`** (About this concept) and previews two alternatives on that page
only: `data-scheme="b"` = **Slate & Steel** (blue-grey steel on concrete greys), `data-scheme="c"` = **Spruce** (plan-room green
on warm greys), the next two in the palette set. Nothing stores the scheme; every other page is always Harbor Navy, so
`b`/`c` need no `--tour-*` tokens (no canvas on `features.html`). Theme: OS default until the visitor picks;
`data-theme="light|dark"` on `<html>`. Write the blocks in exactly this order (specificity relies on it).
```css
:root { color-scheme: light;
  --bg:#F4F5F7; --surface:#FFFFFF; --bg2:#E6EAF0; --text:#141821; --muted:#4F5866; --line:#D2D8E0; --field:#6F7A8A;
  --accent:#1E3A64; --accent-ink:#FFFFFF; --focus:#1E3A64; --error:#B42318;
  --band:#16243A; --band-text:#EEF2F7; --band-accent:#A9C2E4; --band-accent-ink:#0B1626;
  --band-line:color-mix(in srgb, var(--band-text) 18%, var(--band));
  --tour-sky:#E6ECF2; --tour-ground:#B7C0CB; --tour-wall:#F7F8FA; --tour-steel:#556072; --tour-accent:#2F5A94; --tour-glass:#7D97B5; --tour-line:#1E2633; }
:root[data-scheme="b"] { --bg:#F3F4F4; --surface:#FFFFFF; --bg2:#E5E8E9; --text:#181B1D; --muted:#51585D; --line:#D3D8DA; --field:#727A80;
  --accent:#35586E; --accent-ink:#FFFFFF; --focus:#35586E; --band:#1E2428; --band-text:#EEF1F2; --band-accent:#A9C3D1; --band-accent-ink:#0F1A20; }
:root[data-scheme="c"] { --bg:#F4F5F3; --surface:#FFFFFF; --bg2:#E4E9E5; --text:#161A18; --muted:#4E5751; --line:#D1D8D3; --field:#6E7872;
  --accent:#2B5A4A; --accent-ink:#FFFFFF; --focus:#2B5A4A; --band:#18231F; --band-text:#EEF2EF; --band-accent:#9CCBB7; --band-accent-ink:#0C1A14; }
/* DARK: put each block below under BOTH selectors: inside @media (prefers-color-scheme: dark) as
   :root:not([data-theme="light"])[+scheme attr], and outside as :root[data-theme="dark"][+scheme attr]. All set color-scheme: dark. */
/* A dark */ --bg:#0F1217; --surface:#181C23; --bg2:#161B23; --text:#E9EDF2; --muted:#A6AFBC; --line:#2E3542; --field:#7A8496;
  --accent:#A9C2E4; --accent-ink:#0B1626; --focus:#C6D6EC; --error:#FF9B8F; --band:#22304A; --band-text:#E9EDF2; --band-accent:#A9C2E4; --band-accent-ink:#0B1626;
  --tour-sky:#0C0F14; --tour-ground:#232B37; --tour-wall:#8391A6; --tour-steel:#97A4B7; --tour-accent:#A9C2E4; --tour-glass:#27384D; --tour-line:#DCE3EC;
/* B dark */ --bg:#101314; --surface:#191D1F; --bg2:#1E2427; --text:#E8ECEE; --muted:#A5AFB4; --line:#2F373B; --field:#7A858B;
  --accent:#A9C3D1; --accent-ink:#0F1A20; --focus:#C3D5DF; --error:#FF9B8F; --band:#1F272B; --band-text:#E8ECEE; --band-accent:#A9C3D1; --band-accent-ink:#0F1A20;
/* C dark */ --bg:#101312; --surface:#181D1B; --bg2:#1C2421; --text:#E8EDEA; --muted:#A4AFA9; --line:#2D3632; --field:#77837D;
  --accent:#9CCBB7; --accent-ink:#0C1A14; --focus:#BADCCD; --error:#FF9B8F; --band:#1C2622; --band-text:#E8EDEA; --band-accent:#9CCBB7; --band-accent-ink:#0C1A14;
:root { --font-display:"Barlow Semi Condensed", "Arial Narrow", sans-serif; --font-body:"DM Sans", system-ui, sans-serif;
  --display:clamp(2.5rem, 1.6rem + 4vw, 4.75rem); --step-3:clamp(2.1rem, 1.5rem + 2.6vw, 3.5rem); --step-2:clamp(1.6rem, 1.3rem + 1.3vw, 2.25rem);
  --step-1:clamp(1.2rem, 1.1rem + .5vw, 1.4rem); --step-0:clamp(1rem, .97rem + .15vw, 1.0625rem); --step--1:.875rem; --numeral:clamp(3rem, 2rem + 4vw, 5.5rem);
  --s-1:.5rem; --s-2:.75rem; --s-3:1rem; --s-4:1.5rem; --s-5:2.25rem; --section:clamp(2.75rem, 1.5rem + 5vw, 6rem); --head-top:var(--s-5);
  --gutter:clamp(16px, 8px + 2vw, 40px); --max:76rem; --measure:62ch; --radius:4px; --tap:48px; --bar:64px; }
```
Contrast (WCAG ratios, computed by script; every pair passes: text 4.5, focus/field borders 3):

| Pair | A light | A dark | B light | B dark | C light | C dark |
|---|---|---|---|---|---|---|
| text / bg, surface, bg2 | 16.3 / 17.8 / 14.7 | 16.0 / 14.5 / 13.4 | 15.7 / 17.3 / 14.1 | 15.7 / 14.3 / 13.2 | 16.1 / 17.6 / 14.3 | 15.8 / 14.4 / 13.4 |
| muted / bg, surface, bg2 | 6.6 / 7.2 / 6.0 | 8.5 / 7.7 / 7.1 | 6.6 / 7.2 / 5.9 | 8.4 / 7.6 / 7.0 | 6.8 / 7.5 / 6.1 | 8.3 / 7.5 / 7.0 |
| accent (links) / bg, surface, bg2 | 10.4 / 11.4 / 9.4 | 10.3 / 9.4 / 8.7 | 6.9 / 7.6 / 6.2 | 10.1 / 9.2 / 8.5 | 7.2 / 7.9 / 6.4 | 10.4 / 9.5 / 8.8 |
| accent-ink / accent (buttons) | 11.4 | 10.0 | 7.6 | 9.6 | 7.9 | 9.9 |
| focus / bg, surface | 10.4 / 11.4 | 12.7 / 11.6 | 6.9 / 7.6 | 12.4 / 11.2 | 7.2 / 7.9 | 12.6 / 11.6 |
| field border / surface, bg | 4.4 / 4.0 | 4.5 / 5.0 | 4.4 / 4.0 | 4.5 / 4.9 | 4.6 / 4.2 | 4.3 / 4.7 |
| band-text / band; band-accent / band | 13.9; 8.6 | 13.3; 8.6 | 13.8; 8.5 | 12.8; 8.3 | 14.3; 9.0 | 13.1; 8.6 |
| band-accent-ink / band-accent | 10.0 | 10.0 | 9.6 | 9.6 | 9.9 | 9.9 |
| error / surface, bg | 6.6 / 6.0 | 8.4 / 9.2 | 6.6 / 6.0 | 8.4 / 9.2 | 6.6 / 6.0 | 8.4 / 9.2 |
(A = Harbor Navy, B = Slate & Steel, C = Spruce; checked 2026-12-02, 0 fails.) `--line` is decorative only (dividers), never
a control's only border; inputs use `--field`. **Coder:** `demo/tools/contrast.mjs` still holds the old Blueprint/Brass/Brick
values; replace its `S` object with the values above, then re-run `node demo/tools/contrast.mjs` (must print no FAIL).
`--tour-*` are 3D materials, not text; text never sits on the canvas (section 8).

## 4. Type and layout
| Role | Font | Size | Weight / line height |
|---|---|---|---|
| Home h1 | Barlow SC | `--display` | 700 / 1.02, letter-spacing -.01em |
| Page h1 | Barlow SC | `--step-3` | 700 / 1.05 |
| h2 | Barlow SC | `--step-2` | 700 / 1.1, under a `.dim` rule |
| h3 | DM Sans | `--step-1` | 700 / 1.25 |
| Body | DM Sans | `--step-0` | 400 / 1.6, max `--measure` |
| Label (eyebrow, captions, phase tags, buttons) | DM Sans | `--step--1` (buttons `--step-0`) | 700 / 1.3, uppercase +.08em for labels only |
| Numerals (phases, facts) | Barlow SC | `--numeral` | 700 / 1, `--accent`, tabular-nums |
Sentence case. `text-wrap: balance` on headings, `pretty` on p. Width `min(100% - 2*var(--gutter), var(--max))`.
Breakpoints: 640, 820 (grids start), 1100 (header shows full nav). Checked at 390 and 1280. Body never under 16px.

## 5. Motif, mark and frames (all inline SVG, `currentColor`, `aria-hidden="true" focusable="false"`)
**Mark: drafting compass drawing an arc** (from the compass in NMBOC's logo; rendered and checked). Header and footer
beside the text wordmark "NMBOC" (Barlow 700) + small "National Maintenance & Build Out Company" (label style, hidden <640).
Header 2.25rem, footer 3rem. Favicon: same paths, white on `#1E3A64` square. Draw-on once on Home only (section 7).
```html
<svg class="mark draw" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
  <path pathLength="1" d="M100 12 V28"/><circle pathLength="1" cx="100" cy="42" r="13"/>
  <path pathLength="1" d="M93 54 L62 164 L58 182"/><path pathLength="1" d="M107 54 L134 150"/>
  <path pathLength="1" d="M128 148 L142 144 L150 170 L146 180 L138 172 Z"/><path pathLength="1" d="M18 172 Q 82 198 146 184"/></svg>
```
**Dimension rule** (`.dim`, before every h2; CSS only): `display:block; width:4.5rem; height:12px; margin-bottom:var(--s-2);
border-inline:2px solid var(--accent); background:linear-gradient(var(--accent),var(--accent)) center/100% 2px no-repeat;`
On `--band` use `--band-accent`. **Phase stepper** reuses it: a long dimension string with a tick per phase.
**Scene: drawing sheet** (Request a bid head only; framed storefront elevation, dimension string, north arrow, title block;
brand-neutral, no numbers). `.asset sig`, stroke `--accent`, width 100% of its 2fr column, max 28rem; 12rem at 390.
```html
<svg class="asset" viewBox="0 0 320 240" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true" focusable="false">
  <rect x="6" y="6" width="308" height="228"/><rect x="14" y="14" width="292" height="212" stroke-width="1"/>
  <path d="M50 60 H210 V150 H50 Z" stroke-width="3"/><path d="M50 100 H130 V150 M130 100 H210 M170 100 V150" stroke-width="1.5"/>
  <path d="M92 150 V140 Q92 128 104 128" stroke-width="1"/><path d="M50 44 H210 M50 38 V50 M210 38 V50" stroke-width="1"/><path d="M228 60 V150 M222 60 H234 M222 150 H234" stroke-width="1"/>
  <circle cx="260" cy="88" r="18" stroke-width="1.5"/><path d="M260 66 V110 M238 88 H282" stroke-width="1"/>
  <path d="M14 176 H306 M200 176 V226 M200 200 H306" stroke-width="1"/>
  <path d="M30 192 H120 M30 206 H90 M214 188 H260 M214 214 H290" stroke-width="3"/>
  </svg>
```
**Frame language: crop marks**, one style everywhere (photos, tour canvas, map-free fact panels). `.frame` wraps the
media; four 14px L-shaped corner ticks in `--accent`, 2px, 6px outside the edge (inside at <640, no overflow).
Caption under it: label style, `--muted`, e.g. "Phase 4 · Close-in and finishes". Photos: no radius, no shadow.
**Photo slot nmboc.com can't fill** (D16): a 3D model still (WebP from `tour-dev.html`, same `srcset` sizes) with the caption
"3D model"; alt says what the model shows, e.g. "3D model of a store at phase 4, close-in and finishes".
**Empty frame** (still not made yet either): `--bg2` fill, the mark tiled at 15% opacity of `--accent` (CSS `mask` or inline
pattern), caption "Photo to come" (label style, `--muted`). Never leads a page.
**Photos:** `<picture>`/`srcset` from media.json (`-480/-960/-1600.webp`), `object-position` from its focal point,
width/height set, `loading="lazy"` below the fold, first-screen photo `fetchpriority="high"`. Alt from media.json.

## 6. Components (states: default, hover, focus-visible, pressed, disabled; all targets ≥48px tall)
- **Focus:** `outline:3px solid var(--focus); outline-offset:3px` everywhere; on `--band` and the canvas toolbar use `--band-accent`.
- **Buttons:** `.btn` accent fill/accent-ink; `.btn-2` surface fill, 2px `--text` border, text colour; `.btn-call` = `.btn`
  with a phone glyph and the number as text. Hover: background mixes 12% toward `--text` (`color-mix`), 120ms.
  Pressed: translateY(1px). Disabled: 45% opacity, `cursor:not-allowed`. Links: accent, underline offset .2em.
- **Header** (sticky, `--surface`, 1px `--line` bottom). Row 1 utility (`--bg2`, 48px): left `tel:` link "Call 24/7: 888-340-6900"
  + "24/7 emergency response" text (hidden <640); right "Apply for a job" link (≥640) and the **theme switch**: a
  visible label "Theme" (label and Apply link hidden <640 so the row stays one 48px line) + two-button segmented group "Light" / "Dark" (`role="radiogroup"`, `aria-checked`), selected
  = accent fill. Stores `nmboc-theme` in localStorage (try/catch). Row 2 (64px): mark + wordmark (home link) | nav:
  "Services" disclosure (button, `aria-expanded`, panel of 4 links with one line each: the 3 services + National accounts), Virtual tour, Projects, About,
  Careers | `.btn-2` Request a bid, `.btn` Request service. <1100: nav and both buttons move into a "Menu" button
  (text label) opening a full-height panel (focus trapped, Esc closes, returns focus). Current page: `aria-current`, 3px accent underline.
- **Phone action bar** (<820, fixed bottom, `--surface`, top 1px `--line`, 4 equal cells 56px): short visible labels "Call" (`tel:`,
  `.btn`), "Service", "Bid", "Apply", each with a full `aria-label` ("Call 24/7", "Request service", "Request a bid", "Apply for a job"); safe-area inset padding; body gets bottom padding 72px. The bar
  is the same on every page; the current page's cell gets `aria-current`. At 200% zoom it never covers an action: the
  page's last action keeps 72px clear below it.
- **Footer** (`--band`, `--band-text`, `border-top:1px solid var(--band-line)` so it parts from a band closer; band closers end with `padding-bottom:var(--s-5)`): 4 columns at 1280, stacked at 390: (1) mark + wordmark, address, phone,
  sales@, service@, employment@ as links; (2) Pages: the 11 main pages; (3) More: Privacy note, About this concept; (4) Follow us: LinkedIn, Facebook, Instagram, TikTok and job links (text links). Bottom line: copyright.
- **Palette chooser** (`features.html` only): `fieldset` legend "Palette", 3 radio cards (≥48px): swatch strip (bg, surface,
  accent, band, 4 chips 20px) + name + one line. Sets `data-scheme` (none/b/c) on that page only; not stored. A tiny inline
  script in `<head>` applies the stored theme before paint (no flash).
- **3D stage** (`.stage`, one per page, one WebGL context): crop-mark frame; poster = real phase photo, or a 3D model
  still captioned "3D model" when no photo exists; the poster is the LCP image and the no-WebGL/no-JS fallback.
  three.js loads after first paint and mounts when the stage is within 200px of the viewport. Pixel ratio
  `min(devicePixelRatio, 1.5)` under 820px, `min(devicePixelRatio, 2)` above. Canvas `touch-action: pan-y`. Controls never
  sit on the canvas at 390 (toolbar below it); at 1280 the toolbar is a `--surface` 92% strip, top-left, 1px `--line`.
- **Still + "Turn on 3D view"** (service pages): framed still (poster rules above) with a `.btn-2` "Turn on 3D view" under it
  (never on the image). Pressing it mounts the stage in the same frame, locked to that page's phases, moves focus to the
  canvas and the button becomes "Turn off 3D view" (unmounts, poster back). Starts off on every visit; nothing stored.
- **Phase stepper** (`.stepper`): `ol` of 7 buttons (≥48px, numeral + short name; names hidden <640; at <640 the `ol` is a 7-column grid, 4px gap, the dimension line inset half a cell with no end ticks, control buttons `white-space:nowrap`) on a dimension string,
  `aria-pressed` on the current one, plus "Previous phase" / "Next phase" buttons. Arrow keys move between steps. Below 640 the buttons sit in a 2-column grid: "Play all phases" spans its own row (DOM order kept), Previous and Next side by side under it.
- **Phase panel** (`.phase-panel`, `aria-live="polite"` on its heading only): 2 columns at ≥820 (text 3fr | framed photo 2fr,
  4:3), stacked at 390. Holds: label "Phase {n} of 7", numeral, h3 phase title, phase text (2 lines), "Covered by" + service
  links, and for phase 7 a ruled hotspot list (label + "Request service for this" link each).
- **Step form** (bid form): progress `ol` of step names above the form (`aria-current="step"` on the current; completed steps
  are buttons that go back to them); one fieldset visible at a time; each step shows the "nothing is sent" line as the
  first thing under its legend (`--bg2` strip, 2px `--accent` left border); Back (`.btn-2`) / Next (`.btn`); Next validates
  only that step (same error rules as Forms); focus goes to the new step's legend. Answers live in page memory only.
  Progress list: Review shows a check mark in place of a number (steps 1-4 are numbered); legend reads "Step n of 4".
  Review step: a `dl` of every answer, each with "Change" (button back to its step), then the send button -> not-sent panel.
  No JS: all fieldsets show as one long form with the line once at the top.
- **Emergency steps** (`.steps-911`): an `ol` with big accent numerals (2.5rem), 4 items, first item in `--error`-bordered box
  (2px left border) so 911 reads first. No icons needed; "911" is plain text, never a link.
- **FAQ** (`.faq`): `<details>` rows, summary 48px min, ruled 1px `--line`, chevron glyph `aria-hidden`; 3-5 per page.
- **Role filter** (Careers): same component as the Projects filter bar (segmented radios "All roles", "Field", "Office" +
  count line); state in URL `?team=field|office`. Each role row: title h3, type label, pay line in `--muted`, "Apply" button.
- **Log rows** (Projects "Recent work"): ruled rows, grid `8rem minmax(0,1fr) auto` at ≥820, stacked at 390: month label |
  h3 (project type + state) + one line | phase tag link (numeral + "Phase N" -> `tour.html?phase=N`) and "See the post" link.
- **Ledger rows** (Home services): grid `fit-content(40%) minmax(0,1fr) auto`: framed photo 4:3 (12rem) | h3 + one line | arrow link. Ruled 1px `--line`, 2px `--text` top and bottom.
- **Facts band** (`.facts`): `dl` in `repeat(auto-fit, minmax(min(12rem,100%),1fr))`; dd = numeral/word in `--numeral`, dt = label under. Only true facts.
- **News card** (`.ncards` > `li.ncard`, r9 H1; News page and Home news row): picture 4:3 (a square graphic `.ncard--sq` whole in 1:1, `contain` on `--bg2`), then date · type 14px `--muted`, then the title 17px 600 as the link over the whole card; nothing on the photo, no description; 1 / 2 from 640 / 3 from 1100.
- **Forms:** labels above fields, required marked "(required)" in text, hints under labels in `--muted`. Inputs `--surface`,
  2px `--field` border, 48px tall, radius 4px; focus = focus ring; invalid (after submit or blur): 2px `--error` border, message
  under the field in `--error` with "Error:" prefix, `aria-describedby`, `aria-invalid`. On submit with errors: summary box at top
  (`role="alert"`; its title is `p.err-title`, which takes focus; links to fields). Radios/checkboxes are 48px rows with the whole row clickable. Honeypot `.hp`.
  Validation: `novalidate` + JS; no data lost. No JS: a `<noscript>` line "This concept form needs JavaScript; call 888-340-6900." (forms use `method="dialog"`). **"Number of sites"** (bid) takes digits only; error "Enter the number of sites as digits, like 12." **Success state ("not sent")**: the form is replaced by a panel (`--bg2`,
  2px `--accent` left border, focus moved to its h2) showing the COPY "not sent" text, a summary of what was entered
  (escaped with `textContent`), and "Edit the form" button that restores it. Nothing leaves the browser.
- **Filter bar** (Projects): segmented radio buttons in one row; below 900 the buttons wrap onto more rows as separate bordered pills
  (no clipping, no scroll, no page scroll). Shows count "Showing 16 of 56 photos" ("Showing n photos" when all are shown). Only the first 16 photos of the
  current group show, then a `.btn-2` "Show all N photos" button (no auto-load; the count updates). Filter state in URL `?type=`.
- **Lightbox:** native `<dialog>`, `--band` backdrop 92%, image max 90svh, caption + "3 of 24", buttons Previous / Next / Close (text + icon),
  arrow keys, Esc, swipe; focus returns to the thumbnail. Loading: muted "Loading photo". Error: alt text shown in the frame.
- **Empty states:** roles list (fewer than 1 real role) and a filter with 0 photos use `.pg-empty` (bg2, 2px line border, h3, one line, one action).

## 7. Motion (prefers stillness; hard rules for the coder)
- **Signature:** on Home only, the header mark draws on once on load, 0.9s ease-out (`stroke-dasharray:1` recipe, `pathLength="1"`
  on every path), under `prefers-reduced-motion: no-preference` only; visible without JS. Other pages: static mark.
- Cross-document view transition: root crossfade 180ms, no-preference only.
- **Auto-rotate** (Home stage, Tour; never on service-page stages): only under `no-preference`, one turn ≥ 40s, a visible
  "Pause rotation" button that toggles to "Resume rotation" (WCAG 2.2.2) on every stage; it stops when the stage is off screen
  (IntersectionObserver) or the tab is hidden, and stays paused once the visitor drags or pauses. Service-page stages never auto-rotate, so they show no Pause button
  (nothing moves on its own there).
- **Phase changes:** pieces grow in ≤600ms; under reduce they appear at once and the camera jumps (no fly-to).
- **"Play all phases"** (Tour only): starts only when pressed; the button becomes "Stop"; steps no faster than one phase every
  4s and stops after phase 7; any stepper, picker or drag input stops it. Under reduce the button is replaced by "Next phase".
- **Input:** plain wheel and one-finger swipe scroll the page, never the model; Ctrl/Cmd + wheel or pinch zooms (already in
  `index.js`); canvas `touch-action: pan-y`.
- **Loading:** one WebGL context per page; three.js after first paint; poster is the LCP image; the 2px loading bar is
  determinate and never loops.
- UI: button hover 120ms colour; menu panel and dialog fade 150ms; Services panel, step form and phase panel change with no animation.
- **Never:** flashing (none at all), scroll-triggered fades or scroll-driven model changes, parallax, autoplay carousels or
  video, shake, glow, pulse, sound. Under reduce: `getAnimations()` is empty on load; nothing moves on its own.

## 8. Pages (each `<html lang="en" data-tier="flagship">`; signature class in first screen at 1280)
Nav order: Home, Services (Retail build-outs, Commercial construction, Facility maintenance, National accounts), Virtual tour,
Projects, About, Careers; actions Request service, Request a bid. Footer only: Privacy note, About this concept. Heads and
compositions differ per page (kit inner-heads / page-compositions; custom ones marked *). Surface roles: light = `--bg`,
tint = `--bg2`, dark = `--band`. Closers never repeat between nav neighbours. 3D stage rules: section 6 "3D stage".

### Home `index.html`: head *3D-first stage** · composition *stage drives panel**
```
>=1100: [STAGE .idea, full width of --max, height clamp(30rem, 78svh, 48rem), crop-mark frame]          light
          solid --surface panel on the stage's left, content from the top, height follows its content (max 30rem,
          padding --s-4, 1px --line; keeps check-site's h1 position); camera framed to the visible area
          beside it (view offset): eyebrow, h1, lede, 3 actions, then the emergency line at the panel foot (DOM order = visual order)
        [toolbar under stage, one row (`.bar-row`): building picker (3 segmented, drag hint under it) | Pause rotation (outlined button, not on the canvas) | "Open the full tour" link]
        [Phases: h2 + line, stepper 1-7, "See phase 7, ongoing care" button, PHASE PANEL]               tint
        [What we do: 3 ledger rows w/ photos]                                                            light
        [Facts band: 25 · 24/7 · 13-month · Nationwide]                                                  dark band
        [Who we work for: brand names grid, 4 col / 2 col]                                               light
        [Careers teaser: team photo 2fr | text + Apply 3fr]                                              tint
        [Closer: CTA band, 3 actions + phone]                                                            dark band
<1100 (and 390): eyebrow, h1, lede, 3 actions, emergency line (911 first, then 888-340-6900), then the stage (4:5 at 390,
        16:10 from 640), toolbar, then the Phases section. Eyebrow to actions fit above the fold at 390x844 with the 56px phone action bar present.
```
Panel and stage share one grid area (`grid-template-areas:"s"`; panel `align-self:start; justify-self:start; margin:var(--s-4)`), so
a tall panel grows the area instead of clipping; the layout switch is by viewport width, so at 200% zoom (640 CSS px) the
panel stacks above the stage and never overlaps it. Never text on the canvas itself. Stage: `mountTour(el,{compact:true})`,
Anchor store, phase 6 first; poster = phase-6 photo. Stepper drives the phase panel and the model together (no scroll-driven
changes). "See phase 7, ongoing care" jumps stepper, model and panel to phase 7 (hidden while phase 7 is shown).
Phase panel content per section 6; "Covered by": phases 1-2 Commercial construction; 3-6 Retail build-outs and Commercial
construction; 7 Facility maintenance. Phase-7 hotspot list = the chosen building's phase-7 hotspots, each "Request service for
this" -> `request-service.html?issue=<hotspot id>`. Panel photo: media.json photo for that phase, else the 3D still ("3D model").
Photos: ledger = buildout (phase 4-5), construction (phase 2), maintenance (phase 7); careers = team.

### Retail build-outs `retail-build-outs.html`: head *split with object* (still) · composition *label-column rows*
Head: h1 + lede + `.btn` Request a bid left 3fr; framed still right 2fr (`.sig`), "Turn on 3D view" under it; stage locked to
Strip-center store (tour.json `B`), phases 1, 3, 4, 5, 6, starts at 4. 390: still under the head text. At >=820 the Request a bid button sits directly under the lede (`--s-3`), not pushed to the still's baseline. At >=900 the body is `.menu-2`: a `14rem` left column holding a sticky jump list (`nav.sticky-nav`, 48px rows: What we do, What to expect, Open stores, Phases, Photos) inside a full-height `.side` cell, and every section in the right column; below 900 the same links show as an inline row under the head. Body: ruled `.rs` rows, each the h2 above its content: What we do, What to expect (5 ruled rows), Building inside an open store,
Phases in a build-out (bare accent numerals + name linking to the tour, no boxes), Build-out photos (3). Closer: next-step pair (Request a bid / See build-out photos).

### Commercial construction `commercial-construction.html`: head *photo band** · composition *About 2 timeline spine*
Head: full-bleed still (construction photo, phase 2), 21:9 at 1280, 4:3 at 390; h1 + lede + "Turn on 3D view" in a
`--surface` panel overlapping the bottom-left edge by `--s-5` (on 390 and at <1100 the panel sits below the still); `.sig` on the
frame. 3D view: **retail pad building (building C)**, phases 1-6, starts at 2, replaces the still in the same frame; note "Showing
phases 1 to 6 on a retail pad building." The spine uses building C's texts, so the page shows one building. Body: intro, then the 7-phase
**timeline spine** (numeral column | name + 2 lines + "See it in 3D" link), then "What you can expect" ruled list. Closer: pull quote.

### Facility maintenance `facility-maintenance.html`: head *index* · composition *Menu 3 two-page spread*
Head: h1, lede, the call line ("Call 888-340-6900", `.btn-call`, `.sig` on the head's call block), jump list (6 sections).
First body section "What we look after": still (Anchor store, phase 7) 3fr | hotspot list 2fr (ruled: label + one line + "Request
service for this"); "Turn on 3D view" mounts phase 7 only with hotspots, Anchor store, building picker shown. The list works
without 3D. Then spread: left page "When something breaks" (24/7 emergency response, how to report, what to have ready), right
page "Before it breaks" (preventive maintenance planning, reporting, quality control); then Work orders line, Photos
(maintenance, 3), What to expect from us. Closer: phone line (call + service@).

### National accounts `national-accounts.html` (F1, under Services): head *statement + facts** · composition *ruled sections*
Head: h1 + lede left 3fr; right 2fr a facts `dl` (Nationwide · 24/7 · 25 years · 13-month), `.sig` = the
facts block with crop marks. Body (ruled `.rs` rows: label column left (h2, 16rem) + 62ch content at ≥820): Built for multi-site programs (ruled list),
Rollouts across many stores (2 lines + link to the tour), Every location, 24/7 (call block, `.btn-call`), Reporting and quality
(ruled list), Who leads it (2 roster rows from About). No stage (keeps the one-canvas budget for pages that need it).
Closer: *sales line* (h2, one line, `.btn` Request a bid, sales@ and phone as links), unique to this page.

### Virtual tour `tour.html`: head *stage** · composition *stage with side panel**
```
1280: h1 "Virtual tour" + 1 line | building picker (3 segmented, right)
      [CANVAS frame 3fr, height clamp(26rem, 100svh - 16rem, 46rem)] [PANEL 1fr: numeral, phase name, text, phase photo, hotspot card]
      [on-canvas toolbar: Orbit|Walk, zoom, Reset view, Pause rotation]  (AD1 ruling 2)
      [stepper: 7 ticks on a dimension string, numbers + names] [Prev] [Next] [Play all phases]
      ["Seven phases" band on --bg2: h2 + 7-row phase index, each row numeral, short name and the first sentence of the chosen building's phase text from tour.json; a click jumps the stage]
390:  h1, line, picker (3 stacked 48px rows -> segmented 3 cells), canvas 4:5, stepper (7 x 48px numerals + Prev/Next),
      toolbar row (wraps to 2 rows), panel below
```
Toolbar sits over the canvas top-left at 1280 (`--surface` 92%, 1px line), below it at 390. Hint line bottom of canvas
(muted): COPY. "Play all phases" per section 7, with a visually hidden `aria-live="polite"` status "Playing phase {n} of 7".
Hotspots (phase 7): numbered accent dots; activating one fills the panel's hotspot card (h3, text, "Request service for this"
link -> `request-service.html?issue=<hotspot id>`). Loading: frame `--bg2` + mark tiled + "Loading the 3D model" + a 2px
determinate bar. Error/no WebGL: canvas hidden, message + `[data-tour-fallback]` shown: a grid of 7 `<figure data-phase="N">`
(framed photo, numeral, name, text). The fallback is also in the page for no-JS. `.idea` on the canvas frame. `?phase=N` opens
that phase. Closer: next-step pair (Request a bid / See real projects).

### Projects `projects.html`: head *filter** · composition *gallery grid**
Head: h1, one line, filter bar (All, Build-outs, Construction, Maintenance, Completed). `.sig` = the first row of the grid is in
the first screen with its crop-mark frames. "Recent work" log (F6): up to 6 log rows (section 6), brand-neutral, from COPY only,
newest first, sits after the gallery's 8th photo at every width (a full-width ruled band on `--bg2`).
If fewer than 4 entries survive fact-check, the whole section is removed (D16). Grid 2 / 3 / 4 columns, gap `--s-4`, square thumbs (focal
point), caption under each (category · phase). First 16 photos, then "Show all N photos". Lightbox on click. Count line "Showing 16 of 56 photos". Closer: pull quote (the slogan), different from Construction's line.

### Request service `request-service.html`: head *alert* · composition *Order 2 steps as a ruled list*
Head: `--band` band; h1, the 911 line (bold, `--band-text`), one line, `.btn-call` (accent on band = `--band-accent` fill,
`--band-accent-ink` text), largest control on the page; service@ link under it. `.sig` = the call block. Head is `3fr 2fr` at >=820; on the right a framed
phase-7 maintenance photo (crop marks in `--band-accent`, caption "Phase 7 · Ongoing care 24/7"), hidden <820. At 390 the h1, 911 line
and call button are above the fold (390x844, phone action bar present). Then "In an emergency" (F2, `.steps-911`), full width with the 4 steps in 2 columns at >=820; then `.bid-grid` (3fr 2fr): the form on the left at the page gutter, 4 ruled fieldsets (Where, What, Who, Work order), and "Have this ready" (5 short ruled items) as the right column (`.svc-aside`, full height, its content sticky at top 8rem). Urgency "Emergency" reveals an inline call
box (`aria-live="polite"`). **Prefill (F3):** `?issue=<id>` is looked up in the COPY hotspot map (exact match on a fixed list;
anything else is ignored, never echoed); a hit preselects Type of problem and shows a note above the form with the hotspot label
(set with `textContent`) and a "Clear" button. Then FAQ (F8) as a label column (16rem) plus the list to the right gutter at >=820, as on Careers. Closer: phone line (no CTA band).

### Request a bid `request-a-bid.html`: head *object* (drawing-sheet scene) · composition *Order 1 form beside summary*
Head: h1 + lede 3fr, scene 2fr (`.asset`). Body: step form (F4, section 6: 4 steps + review; Review shows a check mark in the progress list) 3fr | sticky aside 2fr (unboxed,
ruled): "What helps us quote" list, "Prefer to talk?" sales@ + phone, "What happens next". At 390 the aside follows the form.
Then FAQ (F8). Closer: CTA band variant (the one other page allowed): call sales.

### About `about.html`: head *band* · composition *About 3 statement and facts*
Head: `--band` full bleed (accent would be loud; band keeps calm), h1 left 2fr, one line right 1fr, the NMBOC mark at 8rem in `--band-accent` as `.sig`
(the 25th-anniversary logo was not supplied). Body: statement sentence (`--step-2`), facts `dl` (3 columns),
leadership roster (2 columns, name h3 + title label + line; no photos), Who we work for (brand names grid), Industries (ruled list),
Where we work (two equal columns at >=820, `align-items:stretch`: left the nationwide line, then one US silhouette in a crop-mark frame at full column width; right the headquarters photo `facility-nmboc-building`, caption "Headquarters · Ivyland, PA", cropped (`object-fit:cover`) to the left column's height. The silhouette: a single-tint outline of the country, no per-state shading or counts, one HQ pin at Ivyland PA; public-domain outline SVG, inline, self-hosted), Where to meet us (ruled dated rows on one grid `11rem 7rem minmax(0,1fr)`: date | Next or Recently tag | event). No HQ strip. Closer: visit line (address, phone, directions link).

### Careers `careers.html`: head *ledger* · composition *Visit 3 ledger and note*
Head: h1 + ledger (Apply in, Resume, Based in, Questions). Body: Open roles (F9: role filter All roles / Field / Office + count,
then ruled rows from `data/roles.json` with fields `title`, `team` ("field"|"office"); every row shows the pay line from COPY;
2 columns at 1280; empty = `.pg-empty`, also for a filter with 0 roles), Why work here (ruled list), then form card 2fr | sticky
team photo 3fr (a maintenance crew photo, not Home's). Apply form is 11 fields, including one optional free-text pay/benefits question. "Apply" on a row preselects the role
and moves focus to the form. Closer: FAQ (3 Q/A, `<details>`; label column `16rem` + list to the right gutter).

### About this concept `features.html` (footer only): head *plain type-led*
h1, lede, palette chooser (the only one on the site) + theme switch (big), then h2 "What is in the concept" with a numbered list of features
(h3, "What it does", "Why it helps"), each linking to where it lives, then "Facts to confirm with NMBOC" (ruled list, every gap from COPY).
Body class `page-features` (`.features` means only the numbered list). No action bar change. Closer: next-step pair (Home / Virtual tour), no heading.

### Privacy note `privacy.html` (F11, footer only): head *plain type-led*
h1, lede, then one ruled section per form (h2 form name, "What it asks", "Why"), then "On this concept site" (nothing sent, no
cookies, no analytics, what the browser stores). One 62ch column. Closer: next-step pair (Home / Request service) under the h2 "Where to next?".

### 404 `404.html`
h1 + one line + 3 actions (Request service, Go to Home, Call). Mark at 6rem beside the h1 (`.error-page main .mark`, so the header and footer marks keep their size).

**Head tags:** per page title/description from COPY; canonical `https://example.com/<page>`; `<meta name="robots" content="noindex">`
on every page (local concept); `theme-color` = `--bg`; JSON-LD `GeneralContractor` on Home with only footer facts and `sameAs` (the 4 social URLs); `foundingDate` "2001", no rating.

## 9. Never do
Any founding year other than 2001 (owner confirmed); star ratings or review counts; pay figures; headcount or revenue.
Stock or AI people; a 3D building with a brand name, logo or brand colour scheme; client names or street addresses in the
recent-work log; a second WebGL canvas on a page; text on the canvas; invented numbers, states, response times, pay or roles; repair
coaching in the emergency steps; a `tel:` link on 911; criticism
of the current site or agency in visible copy; headings that start with "The" + a word; icon-only controls (theme, menu,
lightbox all have text); colour literals outside the token blocks; a second accent; gradients, shadows, glass blur, rounded pills;
fades on scroll; anything flashing; a `tel:` link to any number but 888-340-6900; forms that send anything; third-party
requests (fonts, maps, analytics, CDNs); text over a photo without a solid panel; horizontal page scroll from 320 to 1600;
an action hidden or covered at 200% zoom; a concept form step without the "nothing is sent" line; the palette chooser
anywhere but `features.html`.

## 10. Refine 1 (owner, 2026-12-03)
[`docs/design/refine-1.md`](docs/design/refine-1.md) is the spec for this round, and it wins over sections 4, 7 and 9 where they
differ. It covers:
- a **Colors** button in the header on every page that opens a panel of 10 palettes. Harbor Navy stays the default. Tokens are
  in `demo/public/css/palettes.css`, built and AA-checked by `docs/design/palettes/site-palettes.mjs`.
- 20 ranked text and format fixes. The identity does not change.
- swipeable photo slideshows (5 or more photos per slot, Pause/Play, arrow buttons, no auto-advance under reduced motion).
- header and action bar held still during the page crossfade.

This replaces three earlier rules: the palette chooser no longer lives only on `features.html`, slideshows replace the
"no autoplay carousels" ban, and the slideshow arrows are the one icon-only control (they have an `aria-label`).
