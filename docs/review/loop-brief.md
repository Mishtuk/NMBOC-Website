# Loop agent brief (refine round 1)

Desktop machine: repo is `V:/NMBOCWebsite`, kit is `V:/BaseWebsiteTemplate` (KIT=V:/BaseWebsiteTemplate; check-site at
`V:/BaseWebsiteTemplate/tools/check-site.mjs`). Read the paths below with that swap.
You run ONE loop of `docs/review/loop-plan-r1.md`. Your loop number and focus are in your prompt.

1. Read `CLAUDE.md`, `CONTEXT.md` hard rules + owner notes (retail only; private; no criticism), `DECISIONS.md` D16/D19,
   the last ~40 lines of `docs/review/loop-log-r1.md` (what earlier loops found and left open), and only the
   files your focus needs. Kit reference when judging quality: `../Base-Website-Design-Template/standards/` and
   `process/strict-review.md`.
2. Repo `C:\Users\alexm\projects\NMBOC-Website`, site in `demo/` (pages `demo/src/pages`, partials `demo/src/partials`,
   built into `demo/public`). Never hand-edit built pages in `demo/public/*.html`; edit src and rebuild:
   `cd demo && KIT=../../Base-Website-Design-Template node tools/build.mjs`.
3. Local server http://127.0.0.1:4321 (if down: `cd demo && node tools/serve.mjs 4321` in the background).
   Screenshots: headless Chrome via PowerShell:
   `& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --hide-scrollbars --user-data-dir="$env:TEMP\loopshot" --virtual-time-budget=6000 --use-angle=swiftshader --enable-unsafe-swiftshader "--screenshot=<png>" --window-size=1280,2400 <url>`
   NOTE: headless --window-size=390 lays out at ~500 wide; for true 390 shots use `node demo/tools/qa/shots.mjs` (header explains args; output .work/shots/qa/).
   Save under `.work/shots/loopN/`. Look only at what your focus needs.
   Kit check-site (from repo root): `MSYS_NO_PATHCONV=1 node ../Base-Website-Design-Template/tools/check-site.mjs http://127.0.0.1:4321 / /about.html ...`
   (all 14: / about careers commercial-construction facility-maintenance features national-accounts privacy projects
   request-a-bid request-service retail-build-outs tour 404.html; batches of ~4 if slow).
4. CHECK your focus strictly, FIX what you find in that focus (small, safe changes; no redesign; keep DESIGN.md /
   refine-1 intent), RE-VERIFY. Out-of-focus problems: don't fix, list them for the next loops.
   Review-only loops (art director): write the review file, fix nothing.
5. Before finishing: `cd demo && node --test` must be green; if you changed markup or CSS, check-site exit 0 on the
   pages you touched.
6. Append to `docs/review/loop-log-r1.md`:
   `## Loop N: <focus>` then 3-6 lines: found (count), fixed (what), left open (for which loop), test/check results.
7. Do NOT commit (the lead commits after each loop). Report back in at most 5 lines.
8. Save tokens: grep and targeted reads, no full-file dumps, few screenshots (scale down when possible), don't
   re-verify what a test already proves.
