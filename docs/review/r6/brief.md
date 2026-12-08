# Round 6 brief (Desktop, 2026-12-07): shared instructions for every agent

Owner request (2026-12-07, verbatim points):
- T1 **Tour layout.** "The start of it looks really weird, and there's too much of a wide gap in the phase tab. It needs
  to be shrunk or reorganized, and so do the buttons." (also owner-requests-r5 #2, #3: phase panel too big, big empty
  area, tour should use the full page; buttons look jumbled; walk hint only says arrow keys or WASD.)
  Seen by the lead at 1538 px wide: stepper dots spread over ~870 px; info panel is a ~240 px column with ~400 px of
  empty page to its right; controls (Drag hint, Play all phases, Previous) stack in a ~80 px column under the stage;
  the building switcher floats mid-stage.
- T2 **Vibrant buildings.** "Make the buildings look a little bit more vibrant, not so gloomy." Today: overcast grey
  sky, flat grey walls, dull grass. Keep realism (HQ/A/B/C passed realism at 8.0-8.1), add life: clear-day sun, warmer
  key light, blue sky, richer grass/trees, storefront colour, glass that reflects sky. Same on Home hero model.
- T3 **First-load swap.** "When it loads in, it shows one look and then switches to another exoskeleton look at the
  start. Make it so that it doesn't do that... same image so it doesn't look choppy." The first frame (poster/still or
  first 3D frame) must equal the settled frame: same building, phase, camera, lighting. No swap, no pop.
- T4 **Project models.** Keep making per-store models from real references (owner-requests-r5 #4; method as the HQ:
  docs/research/hq-roof-spec.md, docs/research/hq-reference.md). D24: Google imagery is reference only, never shipped.
- T5 **Home "Our latest jobs".** "Shouldn't be that big and shouldn't be that blocky. A little bit scattered and not so
  centered." Smaller cards, an offset/staggered editorial arrangement (not a centred uniform grid). Business-casual.
- T6 **Home "Build a career with us"** sizing (r5 #6: images too big, looks odd; sizing only) and **Careers page**
  more depth and more to look at (r5 #7). No invented facts: no pay, benefits or roles that are not in CONTEXT.md;
  use placeholders the owner can fill, clearly marked.
- T7 Rest of the site: keep improving (buttons site-wide, r5 #3).

## Rules (all agents)
1. Read `CLAUDE.md` and `CONTEXT.md` hard rules + owner notes first (retail only, private, no criticism of NMBOC,
   never AI-generated or AI-extended images, motion rules: no strobe, reduced-motion honoured). Then only what your
   task needs: grep and targeted reads, no full-file dumps.
2. Site: edit `demo/src/pages/*` and `demo/src/partials/*` plus `demo/public/css|js/*`; never hand-edit built
   `demo/public/*.html`. Rebuild: `cd demo && node tools/build.mjs`. Server http://127.0.0.1:4321 (already running;
   if down `node tools/serve.mjs` in the background).
3. Shots: `node demo/tools/qa/shots.mjs` (true 390; header lists args) or headless Chrome
   `--use-angle=swiftshader --enable-unsafe-swiftshader --window-size=1440,2400`. Save under `.work/shots/r6/<task>/`.
   Do NOT use the Claude-in-Chrome browser (the lead and the reference researcher use it). Few shots, scale down.
4. Stay inside your files (listed in your prompt). Another agent owns the rest. Out-of-scope problems: list them, don't fix.
5. Done = `cd demo && node --test` green, kit check-site exit 0 on the pages you touched
   (`node V:/BaseWebsiteTemplate/tools/check-site.mjs http://127.0.0.1:4321 /tour.html ...`), shots at 390 and 1440.
6. Append 3-6 lines to `docs/review/r6/log.md`: task, what changed, open items, test/check results.
7. Do NOT commit. Report back in at most 6 lines.

## Owner correction on T5 (2026-12-07, after seeing the stagger)
"That's not what I meant by don't make them all centered. I meant give a little description in each with the pictures.
And pictures a nice size so it doesn't look pixelated."
-> Latest jobs = tidy aligned cards (no scatter), each with a picture at a good size AND a short description
(1-2 lines, built only from real job data: store type, town, work/phases shown, status, date; no invented facts).
Images must be crisp: the served file must be >= displayed width x 2 (DPR 2); if a source is too small, AI-upscale the
real photo (Real-ESRGAN in downloads/tools/realesrgan/, enhancement only, never AI extension/generation).

## Owner change on the Home hero (2026-12-07, overrides T3's finished-look direction)
"I like the skeleton look of the original page and not the finished look that it has now. Right back to that, just have
it to the updated model so it doesn't look weird. Also work on load times."
-> Home hero keeps the skeleton / blueprint line-art look, regenerated from the current model; first paint == live 3D
first frame, no swap; measure and cut Home load time.
