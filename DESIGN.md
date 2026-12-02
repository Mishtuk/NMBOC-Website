# Design spec: NMBOC concept site (D15, Flagship)

Contract for the coder. Words live in `COPY.md` (paste verbatim). Sources: `.work/html/*.html` (current site),
`docs/research/`, `DECISIONS.md` D15, `CONTEXT.md` hard rules. Local only (hard rule 1).
**Status:** 2026-12-02, designer pass 1. Waits on: media.json (photo-editor), tour.json (tour-builder), owner answers (end).

## 1. Idea
**Every store in seven phases, then every day after.** NMBOC builds the store and then keeps it running, so the
site is organised around one storefront's life: site work to opening day (build-outs and construction), then phase 7,
ongoing care 24/7 (maintenance). The 3D tour shows it; everything else repeats it with the drafting language of a
construction set (the compass from NMBOC's own logo, dimension strings, crop marks, a title block).
1. **Tour as hero.** Home's first screen holds the live 3D teaser (class `idea`) beside the h1; the Tour page is a stage.
2. **Phase numerals.** Phases 1-7 are big accent numerals (Barlow) on Home, Tour, Construction and Projects captions.
3. **Dimension rule.** Every h2 sits under a short accent dimension line with end ticks (replaces civic-modern's red rule).
4. **Three doors, always open.** Request service (call first), Request a bid, Apply: in the header and a phone action bar.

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
Three palettes (`data-scheme` on `<html>`: none = **Blueprint, default**; `b` = Brass; `c` = Brick), each light and dark.
Blueprint keeps NMBOC's menu blue (#0072CE, darkened to pass text contrast); Brass comes from the 25th-anniversary ribbon;
Brick from the orange labels in the current footer. One accent per palette, neutral surfaces. Theme: OS default until
the visitor picks; `data-theme="light|dark"` on `<html>`. Write the blocks in exactly this order (specificity relies on it).
```css
:root { color-scheme: light;
  --bg:#F5F6F7; --surface:#FFFFFF; --bg2:#E8EDF2; --text:#16191D; --muted:#4E5761; --line:#D3D9DF; --field:#737D88;
  --accent:#0063B4; --accent-ink:#FFFFFF; --focus:#0063B4; --error:#B42318;
  --band:#1A1F25; --band-text:#F1F3F5; --band-accent:#6CB4EC; --band-accent-ink:#0A1620;
  --tour-sky:#E9EDF1; --tour-ground:#D5DADF; --tour-wall:#F7F8F9; --tour-steel:#5A6673; --tour-accent:#0072CE; --tour-glass:#9DB9CF; --tour-line:#23292F; }
:root[data-scheme="b"] { --bg:#F6F5F1; --surface:#FFFFFF; --bg2:#ECE8DE; --text:#1A1916; --muted:#55524A; --line:#DAD5C9; --field:#7E786B;
  --accent:#7A5B12; --accent-ink:#FFFFFF; --focus:#7A5B12; --band:#1F1D19; --band-text:#F3F1EC; --band-accent:#D9B45E; --band-accent-ink:#1A1405;
  --tour-sky:#EEEBE4; --tour-ground:#DAD5CA; --tour-wall:#F8F7F3; --tour-steel:#67625A; --tour-accent:#B08A2E; --tour-glass:#A9B7BD; --tour-line:#2A2722; }
:root[data-scheme="c"] { --bg:#F5F4F2; --surface:#FFFFFF; --bg2:#ECE7E3; --text:#1B1918; --muted:#57514D; --line:#DBD4CE; --field:#80776F;
  --accent:#A3421D; --accent-ink:#FFFFFF; --focus:#A3421D; --error:#A3121F; --band:#211D1B; --band-text:#F4F1EE; --band-accent:#EE9A74; --band-accent-ink:#1E0C04;
  --tour-sky:#EEEAE6; --tour-ground:#DCD4CD; --tour-wall:#F8F6F4; --tour-steel:#6A615B; --tour-accent:#B9552E; --tour-glass:#A7B8C0; --tour-line:#2B2522; }
/* DARK: put each block below under BOTH selectors: inside @media (prefers-color-scheme: dark) as
   :root:not([data-theme="light"])[+scheme attr], and outside as :root[data-theme="dark"][+scheme attr]. All set color-scheme: dark. */
/* A dark */ --bg:#111315; --surface:#1A1D20; --bg2:#1D2329; --text:#ECEEF0; --muted:#A8B0B9; --line:#30363D; --field:#7D8792;
  --accent:#6CB4EC; --accent-ink:#0A1620; --focus:#8CC6F2; --error:#FF9B8F; --band:#22282E; --band-text:#ECEEF0; --band-accent:#6CB4EC; --band-accent-ink:#0A1620;
  --tour-sky:#14171A; --tour-ground:#23282D; --tour-wall:#3B424A; --tour-steel:#8996A4; --tour-accent:#6CB4EC; --tour-glass:#47657C; --tour-line:#C6CED6;
/* B dark */ --bg:#121211; --surface:#1B1A18; --bg2:#22201C; --text:#EEECE7; --muted:#B0AA9E; --line:#36332D; --field:#857F72;
  --accent:#D9B45E; --accent-ink:#1A1405; --focus:#E6C77F; --error:#FF9B8F; --band:#26241F; --band-text:#EEECE7; --band-accent:#D9B45E; --band-accent-ink:#1A1405;
  --tour-sky:#151413; --tour-ground:#262420; --tour-wall:#403C36; --tour-steel:#9A9284; --tour-accent:#D9B45E; --tour-glass:#4E5E64; --tour-line:#D1CBC0;
/* C dark */ --bg:#121110; --surface:#1C1A19; --bg2:#25201D; --text:#EFEBE8; --muted:#B3AAA3; --line:#3A3430; --field:#887E77;
  --accent:#EE9A74; --accent-ink:#1E0C04; --focus:#F2B193; --error:#FF9B8F; --band:#28231F; --band-text:#EFEBE8; --band-accent:#EE9A74; --band-accent-ink:#1E0C04;
  --tour-sky:#161413; --tour-ground:#282320; --tour-wall:#423B37; --tour-steel:#9D928B; --tour-accent:#EE9A74; --tour-glass:#4D5F66; --tour-line:#D3CAC4;
:root { --font-display:"Barlow Semi Condensed", "Arial Narrow", sans-serif; --font-body:"DM Sans", system-ui, sans-serif;
  --display:clamp(2.5rem, 1.6rem + 4vw, 4.75rem); --step-3:clamp(2.1rem, 1.5rem + 2.6vw, 3.5rem); --step-2:clamp(1.6rem, 1.3rem + 1.3vw, 2.25rem);
  --step-1:clamp(1.2rem, 1.1rem + .5vw, 1.4rem); --step-0:clamp(1rem, .97rem + .15vw, 1.0625rem); --step--1:.875rem; --numeral:clamp(3rem, 2rem + 4vw, 5.5rem);
  --s-1:.5rem; --s-2:.75rem; --s-3:1rem; --s-4:1.5rem; --s-5:2.25rem; --section:clamp(2.75rem, 1.5rem + 5vw, 6rem); --head-top:var(--s-5);
  --gutter:clamp(16px, 8px + 2vw, 40px); --max:76rem; --measure:62ch; --radius:4px; --tap:48px; --bar:64px; }
```
Contrast (WCAG ratios, computed by script; every pair passes: text 4.5, focus/field borders 3):

| Pair | A light | A dark | B light | B dark | C light | C dark |
|---|---|---|---|---|---|---|
| text / bg, surface, bg2 | 16.3 / 17.6 / 15.0 | 16.0 / 14.6 / 13.6 | 16.1 / 17.6 / 14.4 | 15.9 / 14.7 / 13.8 | 15.9 / 17.5 / 14.3 | 15.9 / 14.6 / 13.6 |
| muted / bg, surface, bg2 | 6.8 / 7.3 / 6.2 | 8.5 / 7.7 / 7.2 | 7.2 / 7.8 / 6.4 | 8.1 / 7.5 / 7.0 | 7.1 / 7.8 / 6.4 | 8.3 / 7.6 / 7.1 |
| accent (links) / bg, surface, bg2 | 5.6 / 6.1 / 5.2 | 8.3 / 7.6 / 7.1 | 5.8 / 6.3 / 5.2 | 9.5 / 8.8 / 8.2 | 5.7 / 6.3 / 5.1 | 8.5 / 7.9 / 7.3 |
| accent-ink / accent (buttons) | 6.1 | 8.2 | 6.3 | 9.3 | 6.3 | 8.6 |
| focus / bg, surface | 5.6 / 6.1 | 10.2 / 9.3 | 5.8 / 6.3 | 11.5 / 10.6 | 5.7 / 6.3 | 10.3 / 9.5 |
| field border / surface, bg | 4.2 / 3.9 | 4.6 / 5.1 | 4.4 / 4.0 | 4.4 / 4.7 | 4.4 / 4.0 | 4.4 / 4.8 |
| band-text / band; band-accent / band | 14.9; 7.4 | 12.8; 6.7 | 14.9; 8.5 | 13.1; 7.9 | 14.9; 7.6 | 13.1; 7.0 |
| band-accent-ink / band-accent | 8.2 | 8.2 | 9.3 | 9.3 | 8.6 | 8.6 |
| error / surface, bg | 6.6 / 6.1 | 8.3 / 9.2 | 6.6 / 6.0 | 8.6 / 9.2 | 7.9 / 7.2 | 8.5 / 9.3 |
`--line` is decorative only (dividers), never a control's only border; inputs use `--field`. Re-run the script
(`node demo/tools/contrast.mjs`) if any value changes.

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
Header 2.25rem, footer 3rem. Favicon: same paths, white on `#0063B4` square. Draw-on once on Home only (section 7).
```html
<svg class="mark draw" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
  <path pathLength="1" d="M100 12 V28"/><circle pathLength="1" cx="100" cy="42" r="13"/>
  <path pathLength="1" d="M93 54 L62 164 L58 182"/><path pathLength="1" d="M107 54 L134 150"/>
  <path pathLength="1" d="M128 148 L142 144 L150 170 L146 180 L138 172 Z"/><path pathLength="1" d="M18 172 Q 82 198 146 184"/></svg>
```
**Dimension rule** (`.dim`, before every h2; CSS only): `display:block; width:4.5rem; height:12px; margin-bottom:var(--s-2);
border-inline:2px solid var(--accent); background:linear-gradient(var(--accent),var(--accent)) center/100% 2px no-repeat;`
On `--band` use `--band-accent`. **Phase stepper** reuses it: a long dimension string with a tick per phase.
**Scene: drawing sheet** (Request a bid head only; storefront elevation, dimension string, north arrow, title block;
brand-neutral, no numbers). `.asset`, stroke `--accent`, width 100% of its 2fr column, max 28rem; 12rem at 390.
```html
<svg class="asset" viewBox="0 0 320 220" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
  <path d="M8 8 H312 V212 H8 Z" stroke-width="2"/><path d="M20 160 H228"/><path d="M32 160 V48 H216 V160 M32 60 H216"/>
  <path d="M76 72 H172 V90 H76 Z"/><path d="M32 102 H216"/><path d="M48 102 V160 M78 102 V160 M108 102 V160 M140 102 V160 M170 102 V160 M200 102 V160"/>
  <path d="M108 160 V114 H140 V160 M124 114 V160"/><path d="M32 182 H216 M32 174 V190 M216 174 V190 M108 178 V186 M140 178 V186"/>
  <path d="M240 150 H312 M240 150 V212 M240 168 H312 M240 186 H312 M276 186 V212" stroke-width="2"/>
  <path d="M262 24 V60 M244 42 H280" stroke-width="2"/><path d="M262 18 L268 30 H256 Z" stroke-width="2"/></svg>
```
**Frame language: crop marks**, one style everywhere (photos, tour canvas, map-free fact panels). `.frame` wraps the
media; four 14px L-shaped corner ticks in `--accent`, 2px, 6px outside the edge (inside at <640, no overflow).
Caption under it: label style, `--muted`, e.g. "Phase 4 · Close-in and finishes". Photos: no radius, no shadow.
**Empty frame** (photo missing): `--bg2` fill, the mark tiled at 15% opacity of `--accent` (CSS `mask` or inline
pattern), caption "Photo to come" in a `.todo`. Never leads a page.
**Photos:** `<picture>`/`srcset` from media.json (`-480/-960/-1600.webp`), `object-position` from its focal point,
width/height set, `loading="lazy"` below the fold, first-screen photo `fetchpriority="high"`. Alt from media.json.

## 6. Components (states: default, hover, focus-visible, pressed, disabled; all targets ≥48px tall)
- **Focus:** `outline:3px solid var(--focus); outline-offset:3px` everywhere; on `--band` and the canvas toolbar use `--band-accent`.
- **Buttons:** `.btn` accent fill/accent-ink; `.btn-2` surface fill, 2px `--text` border, text colour; `.btn-call` = `.btn`
  with a phone glyph and the number as text. Hover: background mixes 12% toward `--text` (`color-mix`), 120ms.
  Pressed: translateY(1px). Disabled: 45% opacity, `cursor:not-allowed`. Links: accent, underline offset .2em.
- **Header** (sticky, `--surface`, 1px `--line` bottom). Row 1 utility (`--bg2`, 48px): left `tel:` link "Call 888-340-6900"
  + "24/7 emergency response" text (hidden <640); right "Apply for a job" link (≥640) and the **theme switch**: a
  visible label "Theme" + two-button segmented group "Light" / "Dark" (`role="radiogroup"`, `aria-checked`), selected
  = accent fill. Stores `nmboc-theme` in localStorage (try/catch). Row 2 (64px): mark + wordmark (home link) | nav:
  "Services" disclosure (button, `aria-expanded`, panel of 3 links with one line each), Virtual tour, Projects, About,
  Careers | `.btn-2` Request a bid, `.btn` Request service. <1100: nav and both buttons move into a "Menu" button
  (text label) opening a full-height panel (focus trapped, Esc closes, returns focus). Current page: `aria-current`, 3px accent underline.
- **Phone action bar** (<820, fixed bottom, `--surface`, top 1px `--line`, 3 equal cells 56px): "Request service"
  (`.btn`), "Request a bid", "Apply"; safe-area inset padding; body gets bottom padding 72px. On every
  page: the bar stays the same on every page; the current page's cell gets `aria-current`.
- **Footer** (`--band`, `--band-text`): 4 columns at 1280, stacked at 390: (1) mark + wordmark, address, phone,
  sales@, service@, employment@ as links; (2) Pages: all 10 pages; (3) **Palette** chooser (same component as
  features page) + theme note; (4) Follow us: LinkedIn, Facebook, Instagram, TikTok and job links (text links). Bottom line: copyright, "About this concept".
- **Palette chooser:** `fieldset` legend "Palette", 3 radio cards (≥48px): swatch strip (bg, surface, accent, band, 4 chips
  20px) + name + one line. Sets `data-scheme` (none/b/c), stores `nmboc-scheme`. A tiny inline script in `<head>` applies
  stored theme and scheme before paint (no flash).
- **Ledger rows** (Home services): grid `fit-content(40%) minmax(0,1fr) auto`: framed photo 4:3 (12rem) | h3 + one line | arrow link. Ruled 1px `--line`, 2px `--text` top and bottom.
- **Facts band** (`.facts`): `dl` in `repeat(auto-fit, minmax(min(12rem,100%),1fr))`; dd = numeral/word in `--numeral`, dt = label under. Only true facts.
- **Phase strip** (Home): 7 links in a row at 1280 (`repeat(7,minmax(0,1fr))`), 2 columns at 390 (phase 7 spans 2): framed photo 1:1,
  numeral 2.5rem, name. Each links to `tour.html?phase=N`. Missing photo: empty frame.
- **Forms:** labels above fields, required marked "(required)" in text, hints under labels in `--muted`. Inputs `--surface`,
  2px `--field` border, 48px tall, radius 4px; focus = focus ring; invalid (after submit or blur): 2px `--error` border, message
  under the field in `--error` with "Error:" prefix, `aria-describedby`, `aria-invalid`. On submit with errors: summary box at top
  (`role="alert"`, focus moved, links to fields). Radios/checkboxes are 48px rows with the whole row clickable. Honeypot `.hp`.
  Validation: `novalidate` + JS; no data lost. **Success state ("not sent")**: the form is replaced by a panel (`--bg2`,
  2px `--accent` left border, focus moved to its h2) showing the COPY "not sent" text, a summary of what was entered
  (escaped with `textContent`), and "Edit the form" button that restores it. Nothing leaves the browser.
- **Filter bar** (Projects): segmented radio buttons in one row; at 390 a horizontal scroll container with edge fade
  (no wrap, no page scroll). Shows count "Showing 24 photos". Filter state in URL `?type=`.
- **Lightbox:** native `<dialog>`, `--band` backdrop 92%, image max 90svh, caption + "3 of 24", buttons Previous / Next / Close (text + icon),
  arrow keys, Esc, swipe; focus returns to the thumbnail. Loading: muted "Loading photo". Error: alt text shown in the frame.
- **Empty states:** roles list (fewer than 1 real role) and a filter with 0 photos use `.pg-empty` (bg2, 2px line border, h3, one line, one action).
- **`.todo`**: inline, `--bg2` background, 1px solid `--field` bottom border, text `--muted`, padding 0 .25em. Never in an h1 or a button.

## 7. Motion (prefers stillness)
- **Signature:** on Home only, the header mark draws on once on load, 0.9s ease-out (`stroke-dasharray:1` recipe, `pathLength="1"`
  on every path), under `prefers-reduced-motion: no-preference` only; visible without JS. Other pages: static mark.
- Cross-document view transition: root crossfade 180ms, no-preference only.
- Tour: compact teaser auto-rotates slowly (one turn ≥ 40s) only under no-preference, with a visible "Pause rotation" button
  (WCAG 2.2.2) that toggles to "Resume rotation"; it also stops when off screen (IntersectionObserver) or the tab is hidden. Phase
  changes: pieces grow in ≤600ms; under reduce they appear at once and the camera jumps.
- UI: button hover 120ms colour; menu panel and dialog fade 150ms; Services panel no animation.
- **Never:** flashing (none at all), scroll-triggered fades, parallax, autoplay carousels or video, shake, glow, pulse, sound.
  Under reduce: `getAnimations()` is empty on load; nothing moves on its own.

## 8. Pages (each `<html lang="en" data-tier="flagship">`; signature class in first screen at 1280)
Nav order: Home, Services (Retail build-outs, Commercial construction, Facility maintenance), Virtual tour, Projects,
About, Careers; actions Request service, Request a bid. Heads and compositions differ per page (kit inner-heads / page-compositions;
custom ones marked *). Surface roles: light = `--bg`, tint = `--bg2`, dark = `--band`. Closers never repeat between nav neighbours.

### Home `index.html`: Home 2, split hero, ledger below
```
1280: [h1 + lede + 3 actions | 3fr]  [TOUR TEASER .idea, frame, 2fr]     390: h1, lede, actions, teaser (4:5)
      [What we do: 3 ledger rows w/ photos]                    light
      [Facts band: 25 · 24/7 · 13-month · Nationwide]                tint
      [Seven phases: 7 framed photos + numerals -> tour]       dark band
      [Who we work for: brand names grid, 4 col / 2 col]       light
      [Careers teaser: team photo 2fr | text + Apply 3fr]      tint
      [Closer: CTA band, 3 actions + phone]                    dark band
```
Teaser: `mountTour(el,{compact:true})`; above it the building picker (3 small segmented buttons), below it the numerals 1-7
stepper and "Pause rotation" + "Open the full tour" link. Canvas `touch-action: pan-y` (never traps page scroll). Before WebGL
loads: the frame shows the phase-6 photo (opening day) as poster; no WebGL: stays a photo with the link.
Photos: ledger = buildout (phase 4-5), construction (phase 2), maintenance (phase 7); careers = team.

### Retail build-outs `retail-build-outs.html`: head *split with object* (photo) · composition *Menu 2 specimen sheet*
Head: h1 + lede + `.btn` Request a bid left 3fr; framed buildout photo right 2fr (`.sig`). Body: sticky left column of
section names (plain text jump list, 48px rows) | right rows: What we do, What you can expect (5 ruled rows), Working in an open
store, Phases we handle (numerals 3-6 linking to the tour), Photos (3 buildout photos). Closer: next-step pair (Request a bid / See projects).

### Commercial construction `commercial-construction.html`: head *photo band** · composition *About 2 timeline spine*
Head: full-bleed construction photo (phase 1-2), 21:9 at 1280, 4:3 at 390; h1 + lede in a `--surface` panel overlapping the
bottom-left edge by `--s-5` (on 390 the panel sits below the photo); `.sig` on the photo frame. Body: intro, then the 7-phase
**timeline spine** (numeral column | name + 2 lines + "See it in 3D" link), then "What you can expect" ruled list. Closer: pull quote.

### Facility maintenance `facility-maintenance.html`: head *index* · composition *Menu 3 two-page spread*
Head: h1, lede, the call line ("Call 888-340-6900", `.btn-call`, `.sig` on the head's call block), jump list (5 sections). Spread:
left page "When something breaks" (24/7 emergency response, how to report, what to have ready), right page "Before it breaks"
(preventive maintenance planning, reporting, quality control); then Platforms line, Photos (maintenance, 3), What you can expect.
Closer: phone line (call + service@).

### Virtual tour `tour.html`: head *stage** · composition *stage with side panel**
```
1280: h1 "Virtual tour" + 1 line | building picker (3 segmented, right)
      [CANVAS frame 3fr, height clamp(26rem, 100svh - 16rem, 46rem)] [PANEL 1fr: numeral, phase name, text, phase photo, hotspot card]
      [stepper: 7 ticks on a dimension string, numbers + names]  [Orbit|Walk] [Reset view] [Pause]
390:  h1, line, picker (3 stacked 48px rows -> segmented 3 cells), canvas 4:5, stepper (7 x 48px numerals + Prev/Next),
      toolbar row, panel below
```
Toolbar sits over the canvas top-left at 1280 (`--surface` 92%, 1px line), below it at 390. Hint line bottom of canvas
(muted): COPY. Hotspots (phase 7): numbered accent dots; activating one fills the panel's hotspot card (h3, text, "Request service"
link). Loading: frame `--bg2` + mark tiled + "Loading the 3D model" + a 2px determinate bar. Error/no WebGL: canvas hidden, message
+ `[data-tour-fallback]` shown: a grid of 7 `<figure data-phase="N">` (framed photo, numeral, name, text). The fallback is also
in the page for no-JS. `.idea` on the canvas frame. Closer: next-step pair (Request a bid / See real projects).

### Projects `projects.html`: head *filter** · composition *gallery grid**
Head: h1, one line, filter bar (All, Build-outs, Construction, Maintenance, Completed). `.sig` = the first row of the grid is in
the first screen with its crop-mark frames. "Recent work" (5 text rows from NMBOC's LinkedIn posts, brand + place h3, one line)
sits after the gallery's first 8 photos at 1280 (a full-width ruled band on `--bg2`), and after the grid at 390. Grid 2 / 3 / 4 columns, square thumbs (focal point), caption under each (category ·
phase). Lightbox on click. Count line. Closer: pull quote (the slogan), different from Construction's line.

### Request service `request-service.html`: head *alert* · composition *Order 2 steps as a ruled list*
Head: `--band` band; h1, one line, `.btn-call` (accent on band = `--band-accent` fill, `--band-accent-ink` text), largest control
on the page; service@ link under it. `.sig` = the call block. Then "Before you call" (5 short ruled items), then the form in one
centred 40rem column of 4 ruled fieldsets: Where, What, Who, Work order. Urgency "Emergency" reveals an inline call box
(`aria-live="polite"`). Closer: phone line (no CTA band).

### Request a bid `request-a-bid.html`: head *object* (drawing-sheet scene) · composition *Order 1 form beside summary*
Head: h1 + lede 3fr, scene 2fr (`.asset`). Body: form 3fr | sticky aside 2fr (unboxed, ruled): "What helps us quote" list, "Prefer
to talk?" sales@ + phone, "What happens next" (`.todo`). Closer: CTA band variant (the one other page allowed): call sales.

### About `about.html`: head *band* · composition *About 3 statement and facts*
Head: `--band` full bleed (accent would be loud; band keeps calm), h1 left 2fr, one line right 1fr, 25th-anniversary logo
(real file, `media.json` slug if provided, 8rem) as `.sig`. Body: statement sentence (`--step-2`), facts `dl` (3 columns),
leadership roster (2 columns, name h3 + title label + line; no photos), Who we work for (brand names grid), Industries (ruled list),
Where we work (nationwide line + one US silhouette in a crop-mark frame: a single-tint outline of the country, no per-state shading or counts, one HQ pin at Ivyland PA; public-domain outline SVG, inline, self-hosted), Where to meet us (ruled dated rows), HQ strip photo
(LinkedIn cover, 1128x191, shown full width at max 76rem, never upscaled past 1128px). Closer: visit line (address, phone, directions link).

### Careers `careers.html`: head *ledger* · composition *Visit 3 ledger and note*
Head: h1 + ledger (Apply in, Resume, Based in, Questions). Body: Open roles (ruled rows from `data/roles.json`, 2 columns at 1280;
empty = `.pg-empty`), Why work here (ruled list), then form card 2fr | team photo 3fr (`.sig` = ledger). Apply form ≤10 fields.
Closer: FAQ teaser (3 Q/A, `<details>`).

### About this concept `features.html` (footer only): head *plain type-led*
h1, lede, palette chooser + theme switch (big), then a numbered list of features (h3, "What it does", "Why it helps"), each linking
to where it lives. No action bar change. Closer: next-step pair (Home / Virtual tour).

### 404 `404.html`
h1 + one line + 3 actions (Request service, Home, Call). Mark at 6rem beside the h1.

**Head tags:** per page title/description from COPY; canonical `https://example.com/<page>`; `<meta name="robots" content="noindex">`
on every page (local concept); `theme-color` = `--bg`; JSON-LD `GeneralContractor` on Home with only footer facts and `sameAs` (the 4 social URLs); `foundingDate` "2001", no rating.

## 9. Never do
Any founding year other than 2001 (owner confirmed); star ratings or review counts; pay figures; headcount or revenue.
Stock or AI people; client logos or names on the 3D buildings; invented numbers, states, response times, pay or roles; criticism
of the current site or agency in visible copy; headings that start with "The" + a word; icon-only controls (theme, menu,
lightbox all have text); colour literals outside the token blocks; a second accent; gradients, shadows, glass blur, rounded pills;
fades on scroll; anything flashing; a `tel:` link to any number but 888-340-6900; forms that send anything; third-party
requests (fonts, maps, analytics, CDNs); text over a photo without a solid panel; horizontal page scroll from 320 to 1600.

## 10. Owner questions (do not block the build)
1. Is 888-340-6900 answered 24/7, or is there a separate emergency line? (Copy says "Call", not "24/7 line".)
2. (Answered 2026-12-02: nationwide across the United States.)
3. Which Linktree roles are still open, with pay ranges and current benefits? (Founding year answered: 2001.)
4. Palette pick: Blueprint (default), Brass or Brick.
