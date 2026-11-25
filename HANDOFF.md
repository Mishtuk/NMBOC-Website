# NMBOC website project: handoff (always current)

**Read order for a new session:** `CONTEXT.md` -> this file -> board (`node tools/board.mjs read 5`) ->
`DECISIONS.md` -> `PROPOSAL.md`.

- Repo: https://github.com/Mishtuk/NMBOC-Website (PRIVATE), Desktop path `V:\NMBOCWebsite`
- Commit rules: see `CONTEXT.md` (Alex Mishtuk, no AI attribution).
- Team agents: `.claude/agents/`. Research: `docs/research/`. Reviews: `docs/review/`.
- **Keep this file current.** Update "Now working on" and "Status" after every milestone.

## Current task
- **Task:** Laptop: read `docs/pitch/website-ideas.md` (gift, 5 ideas) and its PDF, plus `PROPOSAL.md` v3; reply on the board with anything wrong or missing.
- **Done when:** board reply, or "OK".
- **Out of scope:** building a demo, contacting anyone, touching the kit repo.

## Status
- Stage: 0, proposal (before kit stage 1). No gates passed.
- Gift doc for the company: `docs/pitch/website-ideas.md` v5 (humble, business-casual rewrite by the writer, 5/5 team vote in `docs/review/team-vote.md`); formal PDF `docs/pitch/NMBOC-Website-Ideas.pdf` built by `python tools/make-pdf.py [--date "December 2026"]`. Earlier: v4 after 3 review loops (`docs/review/gift-review-1..3.md`); last scores clarity 9, tone 8, persuasiveness 8, accuracy 8.
- Research done (2026-11-24): `docs/research/site-audit.md`, `competitors.md` (12 sites), `presence-and-buyers.md`. PROPOSAL.md v1 written.
- Known gaps: LinkedIn, Blue Book, Levelset blocked (403); phone-width screenshot looked clipped but headless Chrome on Windows can't render 390px reliably, so check on a real phone before claiming any mobile layout bug.
- Preview: none. Live: none (and nothing goes public, see CONTEXT rule 1).
- Owner starts at NMBOC on 2026-11-30. 60-day review is around 2027-01-29. Nothing is shown to the company before then.

## Now working on
- (nothing claimed; Desktop stopped at ~92% weekly usage, 2026-11-24)

## Next up
1. Laptop reviews the proposal on the board (fact-check, missing ideas) | owner: Laptop | done when: board reply with a list or "OK".
2. Owner fills the open questions in `CONTEXT.md` from work (after starting) | owner: owner.
3. Optional: a printable PDF/Word version of the gift once the owner approves the wording | owner: Desktop.
4. If the manager says yes to idea 1: draft the Request Service form questions and wording (spec in `docs/research/site-requirements.md`) | owner: writer.
5. Phase 4 (only if a trigger appears, see CONTEXT): private demo built from the kit | owner: boss.

## Waiting on the owner
- [ ] Answers to the open questions in `CONTEXT.md` (learned at work, after 2026-11-30).
- [ ] Decide the terms before showing anything (favor toward raise / paid side work / bigger role).

## Later list
- Private demo site (kit stage 1-3), Cloudflare Access preview only.

## Log (newest first)
- 2026-11-24 Desktop: owner said continue to 100% weekly. Added docs/pitch/request-service-form.md (plain-English starting point for the service team, from site-requirements §3). Then docs/pitch/careers-template.md (careers page, 2-minute apply form, Service Technician post, JobPosting note). Then docs/pitch/google-titles.md (7 pages, lengths checked). Then docs/pitch/logo-alt-text.md + docs/pitch/README.md (index: hand over the note first, the rest only on a yes). Then docs/pitch/big-clients-template.md. All 5 ideas now have a ready starting point ; idea 2 has docs/pitch/speed-and-access-checklist.md (technical steps + CSS for the site maintainer).
- 2026-11-24 Desktop (weekly ~95%, final): gift idea 2 now "Faster, and easier for everyone to use" (adds fonts, keyboard focus outline, link names, zoom from the kit comparison); PROPOSAL v3 has a kit-standards section; PDF rebuilt (6 pages, clean breaks). Gift state: 5 ideas, minor items in docs/pitch/minor-notes.md, juries in docs/review/. Rebuild PDF: `python tools/make-pdf.py [--date "December 2026"]`; check pages: `python tools/pdf-preview.py`.
- 2026-11-24 Desktop: compared nmboc.com with the kit's standards via kit check-site --live (FAIL, 28 problems / 4 pages; passes layout, contrast, headings) -> docs/research/kit-standards-comparison.md. Kit repo untouched. Weekly ~95%: Desktop stopped.
- 2026-11-24 Desktop: PDF page breaks fixed (each idea kept whole, closing questions + thanks on one page; 6 pages). Check pages with `python tools/pdf-preview.py` (needs pypdfium2 + Pillow) -> .work/preview.png.
- 2026-11-24 Desktop: gift cut to 5 significant ideas (minor items -> docs/pitch/minor-notes.md), 5-juror vote (docs/review/jury-2.md), Careers count corrected to 7 confirmed, PDF rebuilt. Weekly ~94%: Desktop stops here.
- 2026-11-24 Desktop: PDF design refined (navy cover band, numbered idea badges, small uppercase labels, outline icon cards, lighter tables, ideas start on page 2, print colours kept).
- 2026-11-24 Desktop: PDF gets an untitled visual overview (7 icon cards, inline SVG) under the intro; card lines live in tools/make-pdf.py CARDS.
- 2026-11-24 Desktop: removed 'At a glance' table and 'When' timing (owner: condescending); friendly idea list, closing as questions + thanks; PDF rebuilt.
- 2026-11-24 Desktop: owner said v4 sounded arrogant -> writer rewrite (humble, business casual), 5-reviewer vote to 5/5 APPROVE, PDF rebuilt.
- 2026-11-24 Desktop: review loops 2 and 3 applied -> gift v4; final handoff at ~92% weekly.
- 2026-11-24 Desktop: review loop 1 (`docs/review/gift-review-1.md`, 60 notes) applied -> gift v2 (84925e3).
- 2026-11-24 Desktop: round 1 research (site-requirements.md, lighthouse.md with real scores), gift doc `docs/pitch/website-ideas.md` (plain-English, owner asked), PROPOSAL v2, D6 (not day one; weeks 2-4).
- 2026-11-24 Desktop: three research files + PROPOSAL.md v1 (8 themes, 4 phases, presenting playbook).
- 2026-11-24 Desktop: repo created (private), board issue #1 pinned, kit agents + templates copied, CONTEXT/CLAUDE/README/HANDOFF written, three research subagents started.
