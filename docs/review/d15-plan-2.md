# D15 plan 2: the website is the 3D model (boss, 2026-12-02 night)

Owner (asleep, no questions): "I want the website to be the 3D model, go over everything in the current NMBOC website and
make everything better, flesh it out, make it look more complete, add more features; $5,000 project; watch token usage;
a 20-subagent vote decides in my place." Owner calls go to `ballot-1.md` (20 Haiku jurors, majority wins, a tie takes the
boss's pick); results are logged as D16, D18, ... in DECISIONS.md before any build slice starts.

**Task:** finish the D15 concept site in `demo/` with the 3D model as the spine of every page, plus the added features below.
**Done when:** every page in section 3 built from an updated DESIGN.md + COPY.md; ballot results logged; `node --test` green;
kit `node V:\BaseWebsiteTemplate\tools\check-site.mjs http://127.0.0.1:4321/ <every page> --shots .work/shots/final` exits 0;
art-director review 2 lists no blockers; security review has no open fail; shots at 390 and 1280, light and dark, reduced
motion on and off; HANDOFF + board updated.
**Out of scope:** any public URL or deploy (hard rule 1), contacting anyone, client names or logos on the 3D buildings,
copy that criticises the current site or agency, invented facts (numbers, pay, response times, milestones, states).

## 1. What "the website is the 3D model" changes in DESIGN.md
Designer rewrites these sections in place (Flagship rule: no "v2 changes" layer).
- **Section 1 Idea:** "Tour as hero" becomes "The model is the site": Home opens on the live 3D stage; every service page
  opens on its own moment of the same model; the 7 phases are the site's table of contents.
- **Home (section 8), 3D-first hero (ballot Q3):** full-width stage (`.idea`, crop-mark frame) at 1280, height
  `clamp(30rem, 78svh, 48rem)`; h1 + lede + 3 actions in a **solid** `--surface` panel overlapping the stage's bottom-left
  (never text on the canvas itself). Under the stage: building picker + 7-step phase stepper + Pause + "Open the full tour".
  The stepper **drives the page** (ballot Q4): the section below the stage shows the chosen phase (numeral, name, 2 lines,
  real photo, the service that covers it, a hotspot list for phase 7). No scroll-driven changes. At 390: h1, lede, actions
  first, then the stage at 4:5, then the phase panel (actions stay above the fold).
- **Service pages:** head keeps its composition but holds a compact stage locked to its phases (ballot Q5): build-outs =
  Inline store, phases 3-6; construction = Anchor store, phases 1-6; maintenance = phase 7 with hotspots. Lazy mount when
  near the viewport; the phase photo is the poster and the no-WebGL fallback.
- **Tour page:** unchanged layout, plus "Play all phases" (feature F10) and a "Request service for this" link on each
  phase-7 hotspot card that opens `request-service.html?issue=<id>` with the What field preselected (F3).
- **Section 7 Motion, hard rules restated once for the coder:** auto-rotate only under `no-preference`, one turn >= 40 s,
  visible Pause/Resume, stops off screen and on hidden tab; "Play all phases" is user-started, has Stop, steps no faster than
  every 4 s, and is replaced by Next under reduce; reduce = nothing moves on its own, camera jumps; no flashing anywhere;
  plain wheel and one-finger swipe scroll the page (already in `index.js`: Ctrl/Cmd+wheel or pinch zooms,
  `touch-action: pan-y`); one WebGL context per page; three.js loads after first paint, the poster is the LCP image.
- **Unchanged:** fonts, frame language, dimension rule, mark, forms, WCAG 2.2 AA table (re-run `demo/tools/contrast.mjs`
  for the winning palette, Q1), never-do list (add: "a 3D building with a brand name, logo or brand colour scheme").
- **Owner questions (section 10):** answered by the ballot (Q1, Q10, Q11); the section is then deleted.

## 2. Features to add (ballot Q6 decides; boss picks shown)
In: F1 National accounts page (multi-site programs: one contact, nationwide coverage, rollouts across many stores,
reporting, 24/7 line; public facts only) · F2 Emergency "what to do now" steps on Request service (911 first for fire, gas
smell, injury or flooding near power; make the area safe; call 888-340-6900; have store number and work order ready; no
repair coaching) · F3 tour hotspot to prefilled Request service · F4 multi-step bid form (4 steps + review, local only,
"not sent" panel) · F6 dated project log from public posts (brand, city, phase reached, date; phase tag links to the tour)
· F8 short FAQs on Request service and Request a bid (3-5 each, public facts) · F9 careers role filter (Field / Office)
with role details · F10 "Play all phases" · F11 plain privacy note page (what each form asks and why; concept sends nothing).
Cut: F5 project-pin map (public posts are all Northeast, would undersell "nationwide"; About keeps the US outline + HQ pin) ·
F7 25-year timeline (no public milestones besides 2001 and 2026; would need invented ones) · client portal, live job
tracking, cost calculator, chat, blog, testimonials, video (speculative, fake, or no real content).

## 3. Build slices (one Sonnet/high coder run each; partner per boss.md pairing rule, Sonnet/medium, brief check at start
## and done check at end only, 20 lines max each)
| # | Agent / files | Done when | Partner |
|---|---|---|---|
| V | 20 jurors (Haiku/low) read `ballot-1.md` only; boss tallies -> DECISIONS D16+ | every Q has a result line | none |
| P | photo-editor (Sonnet/medium), after downloads finish: `demo/public/media/*.webp`, `data/media.json`, contact sheet | every used category has >= 3 photos or a logged gap; originals deleted per HANDOFF | none |
| 0 | designer (Opus/medium; system exists, amendment only): DESIGN.md sections 1, 3 (palette), 7, 8, 9, 10; COPY.md words for F1-F11, new Home phase panel, service-page stages | every new element has a wireframe line + every word in COPY; contrast script passes | advisor |
| 1 | coder: `_headers` CSP + `serve.mjs` sends it; `fill-photos.mjs`; `forms-core.js` + `forms.js` + `tests/forms.test.mjs`; tour glue (`phases` option, `?issue=` hotspot link, Play all phases, COPY tour.json edits); `404.html`, `privacy.html`; if Q12 = B, 3D stills for empty photo slots (headless shots of `tour-dev.html`, WebP, caption "3D model") | `node --test` green; check-site exits 0 on /404.html, /privacy.html, /tour-dev.html | advisor |
| 2 | coder: `index.html` (3D-first hero + phase panel + rest of Home), `tour.html` | check-site 0 on both; boss shots 390/1280, both motion states, WebGL-off shot | mediator |
| AD1 | art-director (Opus/medium) on slice 2 shots -> `docs/review/art-direction-1.md` | one ranked revision list | none |
| 3 | coder: AD1 fixes on Home/Tour first, then 3 service pages with locked stages + `national-accounts.html` | check-site 0 on all 6; AD1 items ticked | mediator |
| 4 | coder: `request-service.html` (F2, F3 prefill, F8), `request-a-bid.html` (F4 multi-step, F8) | form tests cover every field + escaping; check-site 0 | advisor |
| 5 | coder: `projects.html` (gallery, lightbox, F6 log), `about.html`, `careers.html` (F9), `features.html` | check-site 0 on all pages; nav one click to every page | advisor |
| AD2 | art-director (Opus/medium) on all shots -> `art-direction-2.md`; coder applies one revision round | no blockers left | mediator (with coder) |
| SR | security-reviewer (Sonnet/high) -> `docs/review/security-concept.md`; coder fixes fails | no open fail (CSP, escaping, no third-party requests, no `tel:` but 888-340-6900, noindex) | none |
| E | boss: final shots 390/1280 light/dark/reduce, HANDOFF, board line (fetcher Haiku writes the lines) | done-when above all ticked with evidence | none |

Order rules: V before 0; P runs beside 0 (different files); 0 before 1; no two agents on the same files. A slice that
misses its done-when gets one re-brief, cut smaller, then the boss decides.

## 4. Review loop
- Boss checks each slice against its brief before the next starts (finding table: source, evidence, confidence, decision).
- Art director twice (after slice 2, at the end), read-only, one revision list each. Security reviewer once at the end.
- Gate on every slice: kit check-site exits 0 on that slice's pages; `node --test` green from slice 1 on.

## 5. Token budget
- Cheapest model per role: jurors Haiku/low (one file, one answer block each); fetcher Haiku for HANDOFF/board lines;
  partners Sonnet/medium, two short turns; photo-editor Sonnet/medium; coder Sonnet/high; designer and art director
  Opus/medium; security Sonnet/high. Boss writes no code and no copy.
- Briefs name exact DESIGN.md / COPY.md sections to read; nobody re-reads `docs/research/` (facts are already in COPY).
- Coder reuses the kit `stamp.mjs`, existing partials, `site.css` and `mountTour`; no new dependencies.
- At 85% usage: finish the running slice, update HANDOFF, start nothing big. Stop at 95% after a full HANDOFF.
