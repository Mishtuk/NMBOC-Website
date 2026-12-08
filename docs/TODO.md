# Website To-do (owner list)

**What this page is:** the owner's to-do list for the D15 concept site in `demo/`. Work it top to bottom. Each item is done when the owner has seen it and said yes. Added 2026-12-06 (Desktop).

## 3D models (realism first)
1. [ ] (built 2026-12-07, art director 8.0/10 after 6 rounds; owner to review) **Headquarters model: realistic.** Rebuild the HQ 3D model so it looks like the real building (realism over style). Use Google Maps / Earth (street view, aerial) as reference for shape, proportions, materials and textures. Loop checks on realism until the art director passes it.
2. [ ] (built 2026-12-07, A/B/C all 8.1 after 5 rounds; optional polish: A side-view car, excavator slab, soil streaks; owner to review) **Other 3D models:** use the finished HQ as the reference standard for realism (materials, lighting, scale, detail) and bring the other buildings up to it, with the same realism loop checks.

## Home page
3. [x] **"3 ways we work with you":** should not move down with the screen. It stays in place while scrolling.
4. [x] **"Our latest jobs":** bigger image tabs, or a reformat so the images can be bigger. It looks plain now: pull photos from the latest jobs so every card has an image.
5. [ ] **"Trusted by leading brands":** keep adding images. Every brand logo, when clicked, opens images for that brand. Goal: images for every single brand. (built 2026-12-07: brands with job photos open a gallery; the 12 without photos are plain logos until real photos exist; owner to review)
6. [ ] (built 2026-12-07: poster-first hero, lazy 3D; desktop FCP 400->348 ms, scroll-ready 576->30 ms, slow-4G FCP 1348->860 ms; 4G phone slightly slower (FCP 500->564, scroll 706->723); see docs/review/todo-6-speed.md; owner to review) **First load speed:** the home page is slow the first time. Content should be there as soon as the page loads, so scrolling down shows it right away. Cut the load time.

## Virtual tour
7. [ ] (built 2026-12-07, owner to review) **"7 phases" tab:** reformat it. The layout is awkward and hard to look at.
8. [ ] (built 2026-12-07, owner to review) **Projects under the tour:** below "What you see in the virtual tour", show projects, like the most recent projects.

## About
9. [x] **"What you can count on":** looks bare (only "Safety"). Give it a real layout, with placeholder templates so the owner can see what the finished section will look like.
10. [x] **"Where to meet us":** next to the address, add a small Google Maps section showing the location.

## Careers
11. [x] **Open roles:** the roles list must not scroll with the screen. It stands still; only the image moves as you scroll.
12. [x] **Clickable images:** clicking a role's image opens it, the same as clicking the "link" text.

## Menu
13. [ ] **Services drop-down:** make it cleaner, not just text. Images may be the answer. Pick what works best for a business-casual company site (best practice, not personal taste) and show the owner. (built 2026-12-06, owner to review)

## How to work this list
- Subagents with the right model and effort for each job (strongest model for the 3D realism direction and art review, cheaper models for mechanical work), always watching token use.
- Realism loop for every 3D model: build, render shots, art-director review against the Google Maps / Earth reference, fix, repeat until it passes.
- After each item: check-site exits 0, shots at 390 and 1280 px, HANDOFF updated, tick the box here.

## Round 6 (owner feedback 2026-12-07; details docs/review/r6/brief.md, log.md, ad-1.md, ad-2.md)
14. [ ] (built, owner to review) **Tour layout:** full-width stage, docked panel + picker, 588 px stepper, one control row, cleaner buttons; walk hint = arrow keys or WASD only.
15. [ ] (built, owner to review) **Buildings more vibrant:** clear-day sky, warm sun, green lawns, sky glass; HQ too; brighter dusk in dark mode.
16. [ ] (built, owner to review) **No swap on load:** Home hero = skeleton line drawing from the current model (owner's choice), first paint equals the live 3D; tour first load shows a full-stage still of its own first frame. Home loads no hero image now.
17. [ ] (built, owner to review) **Latest jobs:** aligned cards, each with a crisp photo and a one-line real-data description (3 on phones).
18. [ ] (built, owner to review) **Build a career with us** sizing + **Careers** depth (kinds of work, a day in the field, how hiring works; Owner-to-fill placeholders).
19. [ ] (built, owner to review) **Buttons site-wide:** one 48 px system, no lone wrapped buttons on phones.
20. [ ] (built, owner to review) **Real-store models:** Ross Sunnyside NY (E, 8/10), Landmark Cafe Ocean City NJ (F, 7.5, facade inferred from interior photos), Five Below Staten Island NY (G, 7.5-8); open from their Project models cards on the tour. Next stores: pick from data/jobs.json, refs via docs/research/store-refs/ method.
