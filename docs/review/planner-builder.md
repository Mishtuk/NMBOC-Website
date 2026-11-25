# Planner review: the builder's lens

2026-11-25. Lens: a careful WordPress developer with a WP Engine staging site (Divi 4.27.9, Ninja Forms, Yoast).
Read: CONTEXT, PROPOSAL v5, GAMEPLAN, website-ideas v7, speed-and-access checklist, proposal-items, wordpress-howto,
site-crawl, kit-standards-comparison, security, lighthouse. No request was sent to nmboc.com (rule 9a). Web research
only for WP Engine specifics: https://wpengine.com/support/web-rules-engine/ (HSTS and headers are rules on the Web
Rules page, "Header rules" tab; check no domain-level redirect is set in the portal) and
https://wpengine.com/support/copy-site/ (staging to live can copy chosen database tables only; a full database
push overwrites production).

Scale: Value 1-5 = value per hour of build. Effort S (under 1 h), M (1 to 4 h), L (days or needs other people).
Risk = risk to the owner's standing. Evidence = how well the repo's research backs it.

## What the builder sees that the proposal does not

1. **The site probably already has an image tool.** `security.md` finding 11 lists Smush in the public REST index.
   F2 says "install EWWW or ShortPixel". Two optimizers fight each other. First look at Smush (version, plan, its
   resize and lazy-load settings), and only then decide whether anything is needed. Unverified: Smush's version and settings.
2. **Form email may not arrive.** DMARC is `p=reject` with strict alignment, SendGrid is in SPF, and `security.md`
   found no DKIM for SendGrid or SMTP2GO. WP Mail SMTP is installed, so form notices and the auto-reply may be sent
   through one of those. If the From address does not align, an "Emergency" request could be rejected without anyone
   noticing. This must be tested end to end before S4 or H2 go live (N2).
3. **Staging push can wipe live data.** Ninja Forms keeps submissions as posts (from memory: post type `nf_sub`;
   verify). Theme Builder templates are posts too. A whole-database push from staging overwrites both. Rehearse on
   staging, then bring Theme Builder changes over with Divi's Theme Builder export and import, or redo them by hand.
4. **Snippets belong in a snippets plugin, not a child theme.** Unknown whether a child theme exists. Adding one adds a
   regression step. A "Code Snippets" style plugin or the zoom plugin survives a Divi 5 move; PHP that unhooks a Divi 4
   function does not.
5. **Reduced-motion CSS can hide content.** Divi 4 entrance animations start at opacity 0. A rule that only sets
   `animation: none` leaves them invisible. It must also set `opacity: 1; transform: none`.
6. **Menu width.** 7 links plus Careers, a phone link and a Request Service button will not fit at 981 to 1280 px.
   Plan a thin top utility row (phone and button) in the Theme Builder header, with its own phone-width treatment,
   rather than more menu items.
7. **WP Job Manager is too heavy for 2 to 5 roles.** It adds its own post type and pages that Divi will not style,
   and no salary field. One `JobPosting` JSON-LD block per role in a Divi Code module, with `validThrough`, is a
   smaller job (the checklist already allows it). Move to the plugin only past about 5 roles.
8. **Careers resume upload needs the same paid add-on as S5.** Ninja Forms File Uploads is in Plus. Free careers
   form: name, phone, trade, city, best time to call, no resume. If both the photo and the resume matter, buy Plus once.
9. **Pinch-zoom plugin may not clear Lighthouse.** It adds a second viewport tag; Divi's first tag stays. Re-run
   Lighthouse. If `meta-viewport` still fails, remove `et_add_viewport_meta` in a snippet.

## Scores for every ID

| ID | Verdict | Val | Eff | Risk | Evid | Why |
|---|---|---|---|---|---|---|
| S1 | Raise | 5 | M | 2 | 5 | Theme Builder header row + footer band is 2 to 4 h with phone-width tests; needs the S4 page to exist and the number labelled |
| S2 | Merge with S1 | 3 | S | 1 | 4 | Same session; 404 is a separate Theme Builder template assigned to "404 Page" |
| S3 | Keep | 4 | S | 4 | 3 | One line of text, but a wrong platform is a false claim to procurement; wait for the owner to confirm |
| S4 | Keep | 5 | M | 3 | 4 | Two free forms, Turnstile, auto-reply, thank-you page: 2 to 3 h plus the mail test (N2) |
| S5 | Lower | 2 | S | 2 | 3 | Fast to build once paid for; defer until careers also wants uploads, then buy Plus once |
| P1 | Keep | 4 | S | 3 | 2 | Text block in the footer band; the state list has no source in the repo, so it needs NMBOC |
| P2 | Lower | 3 | S | 4 | 3 | Minutes to build, but a public promise; only after NMBOC decides what it can always keep |
| P3 | Keep | 4 | L | 3 | 4 | Page and request form are 2 h; the documents take days. Never host the COI or W-9 openly |
| P4 | Keep | 4 | L | 3 | 4 | Build one Divi layout in the Library and clone it; content and permission are the wait |
| P5 | Lower | 3 | S | 4 | 2 | Static text, not an animated counter (motion); blocked on real numbers |
| P6 | Keep | 3 | M | 2 | 5 | Fixing the Ground-Up layout slip is minutes; eight paragraphs need writing and approval |
| P7 | Lower | 3 | S | 4 | 5 | Editing is minutes, but it rewrites the company's own claims; in person, one at a time |
| P8 | Lower | 2 | L | 3 | 3 | Needs people and consent; no build dependency |
| H1 | Keep | 5 | S | 1 | 5 | A page and one menu item; works even with no listed roles ("join our team", phone, email) |
| H2 | Keep | 4 | M | 4 | 4 | Page template and free short form are 3 h; pay range, benefits and the law check belong to HR |
| H3 | Lower | 3 | M | 2 | 3 | Hand-written JSON-LD per role for a few roles; skip WP Job Manager until there are many; only with real openings |
| G1 | Raise | 5 | S | 1 | 5 | Seven pages, about 40 minutes with wording approved; the best value per hour in the list |
| G2 | Merge with G1 | 3 | S | 1 | 5 | Trash the page in the same Yoast sitting; sitemap then lists 7 URLs |
| G3 | Cut | 2 | M | 2 | 3 | Needs a code filter on Yoast or Premium; real gain unproven; revisit after a Divi 5 decision |
| G4 | Merge with G1 | 2 | S | 1 | 4 | Yoast default share image; favicon via Customizer Site Icon (needs a square logo file) |
| G5 | Lower | 3 | S | 3 | 3 | Footer links merge into S1; claiming the Google profile is a company login and verification step, not ours |
| G6 | Lower | 3 | L | 4 | 3 | Many outside logins owned by NMBOC; no WordPress work; start with the fact sheet only |
| G7 | Merge with S1 | 3 | S | 1 | 4 | One phone format and the label go in the footer and Contact in the same sitting |
| G8 | Keep (split) | 3 | M | 1 | 5 | Logos and home photos: 30 to 45 min. Gallery of 93 needs brand and place, so use short honest captions later |
| F1 | Raise | 5 | S | 1 | 5 | Replace both logos and the 3.19 MB PNG; swap in the two Divi modules and the Yoast logo field; purge caches; 30 min |
| F2 | Keep (reword) | 4 | M | 2 | 3 | Start with the Smush that appears installed; one optimizer only; back up first; run bulk off-hours |
| F3 | Lower | 3 | L | 2 | 2 | Cause of 184 tags unknown; look at the module HTML in the builder; fallback is Divi's own Gallery module with pagination, which loses the filter |
| F4 | Lower | 2 | M | 2 | 3 | Cutting 18 styles to 2 or 3 is the real win (S); self-hosting needs an untested plugin on 4.27.9 |
| F5 | Lower | 2 | M | 1 | 3 | The shift is the hero row; cause unknown; may disappear with the font cut and the animation fix. Check, do not promise |
| A1 | Keep | 3 | S | 1 | 5 | Plugin, 10 min; re-run Lighthouse to confirm (point 9); iOS ignores the block anyway |
| A2 | Raise | 5 | S | 1 | 5 | One CSS rule in the Divi Custom CSS box; test the menu over the dark hero, since Divi may set `outline: none` |
| A3 | Merge with G8 | 4 | S | 1 | 5 | Logo alt in the Theme Builder menu/logo module and the two home cards; same sitting as alt text |
| A4 | Lower | 2 | M | 1 | 4 | Heading levels are set per module; the paragraph-in-H2 fix is minutes, the skip link is a Code module |
| A5 | Keep (in CSS block) | 2 | S | 2 | 4 | Include `opacity: 1; transform: none` or content stays hidden (point 5) |
| A6 | Merge with A2 | 2 | M | 1 | 4 | Padding on card links and footer emails; needs DevTools to find each class; same CSS block |
| X1 | Keep | 4 | S | 4 | 5 | Find where the rule lives first (WP Engine portal redirect, the Redirection plugin, or the site URL), since a wrong edit can loop the whole site; HSTS short max-age, no preload |
| X2 | Keep | 4 | M | 3 | 3 | Not WordPress: registrar and Microsoft 365 admin, IT's call |
| X3 | Raise | 4 | S | 2 | 5 | Do first, on staging: update Yoast to 28.9, Ninja Forms to 3.16.2, retest the contact form; needs WP admin |
| X4 | Keep | 3 | S | 3 | 4 | Same WP Engine Web Rules session as X1; nosniff, Referrer-Policy, frame protection; no CSP |
| X5 | Raise | 4 | M | 3 | 4 | Dependency of every form: the privacy page and form notice must exist before collecting resumes; text must be real, not a template that says false things |
| X6 | Lower | 3 | S | 4 | 4 | A wrong DS record at the registrar can take the domain and email offline; owner must not touch it; for whoever holds the registrar |
| X7 | Keep | 2 | S | 2 | 3 | A question, no build |
| X8 | Merge with X3 | 2 | S | 1 | 3 | Check Wordfence 2FA while in the admin for X3 |
| C1 | Keep | 2 | S | 1 | 5 | Typo and repetition in the same text pass |
| C2 | Merge with G1 | 3 | S | 1 | 5 | Yoast taxonomy noindex; if the taxonomy is not listed, use the exclude-taxonomy filter in the snippets plugin |
| C3 | Keep | 3 | S | 1 | 4 | Hours and a map link in a Contact edit; `noscript` phone line in a Code module |
| C4 | Lower | 1 | S | 3 | 4 | No build work; in person only |
| D1 | Keep (parked) | 2 | L | 4 | 3 | Trigger-only |
| D2 | Keep | 3 | S | 3 | 4 | Not a build item; add the order of work below so the "first idea" has a real plan behind it |

New items

| ID | Verdict | Val | Eff | Risk | Evid | Why |
|---|---|---|---|---|---|---|
| N1 | Add | 5 | S | 1 | 4 | Preparation: confirm WP Engine staging, take a manual backup, list plugin versions, note who has WP admin, GA and Search Console access |
| N2 | Add | 5 | S | 4 | 3 | Mail path check: how WP Mail SMTP sends, whether the From address aligns with strict DMARC, a test to an outside mailbox for notice and auto-reply |
| N3 | Add | 4 | S | 1 | 3 | A thank-you page per form and a GA4 key event on it; gives the owner the numbers for the 60-day review without any code |
| N4 | Add | 3 | S | 2 | 3 | A snippets plugin as the one home for small PHP (zoom fallback, taxonomy exclude, schema), instead of a child theme |

## Top 5 for the gift note

1. S1 (with S4 behind it)
2. H1 (and H2 once HR gives the numbers)
3. G1 (with G2, C2)
4. F1 (with F2)
5. A2 (with A1, A3)

## Cut list

- G3: schema code or $118.80 for an unproven gain.
- S5 now: wait until careers uploads and photos justify one Plus purchase.
- F4 self-hosting: cut the 18 styles to 2 or 3, drop the font plugin until it is tested on 4.27.9.
- A4 skip link: low value for the effort; keep only the paragraph-in-H2 fix.
- C4 and P8: not build work; leave to in-person talks.
- X6 as a "to do": record it for whoever holds the registrar, never do it as the owner.

## Order of work

Each package is one sitting on staging, then live. Test listed under it.

| # | Package | IDs | Needs first | Test |
|---|---|---|---|---|
| 0 | Prepare | N1, X3 (updates on staging), X8 | WP admin access, a backup | Staging loads, Theme Builder opens, contact form still sends |
| 1 | One CSS box and one plugin | A2, A5, A6, A1, N4 | 0 | Tab through every page; emulate reduced motion and confirm nothing is blank; Lighthouse `meta-viewport` passes |
| 2 | Yoast sitting | G1, G2, G4, C2, C1 | 0, wording approved | View source for descriptions; sitemap lists 7 URLs; one Rich Results Test |
| 3 | Images and alt text | F1, F2 (Smush first), G8 (logos and home), A3 | 0, backup, no second optimizer | About page about 0.03 MB; Lighthouse home mobile up; spot-check photos by eye; alt count rises from 11 |
| 4 | Privacy and mail | X5 (page and form notice), N2 | 0 | A test notice and auto-reply arrive in an outside mailbox, not spam |
| 5 | Forms | S4, S3 line, N3 | 4, owner confirms platforms | Both forms deliver, Turnstile works, a bad input is rejected, thank-you page loads |
| 6 | Theme Builder | S1, S2, G5 links, G7, C3, H1 menu link | 5 (so the button has a page) | Header and footer on all 12 URLs at 320, 390, 768, 1024, 1280 px; 404 returns 404; keyboard and tap size |
| 7 | Careers | H1 page, H2, H3 | 4, HR numbers, real roles | Apply form delivers; JSON-LD valid; role removed or `validThrough` set when filled |
| 8 | Host session (separate person) | X1, X4, X2, X6, X7 | WP Engine, Cloudflare and registrar access | `https://nmboc.com` goes straight to https www; headers present; HSTS short max-age first |
| 9 | Proof content | P1 to P8, G6, F3, A4 | NMBOC facts and permissions | Page-by-page with the owner's manager |

Packages 1 to 3 are the true "few hours" and carry little risk. Package 6 is the first one that visitors will notice.

## What I would change in the gift wording

- Idea 1: "a couple of hours to build" holds for the form; add "plus a test that the email reaches us". Say the button
  needs its page first. "One change should put them on every page" is fine; add that a short check on phones comes with it.
- Idea 2: "ten minutes" for the logo is about 30 with the swaps. Replace "add an image-shrinking add-on" with "check what the site already uses before adding anything". Move fonts down: "cut the number of font styles" is the sure part; self-hosting is optional.
- Idea 2: the gallery needs a look before any promise. Keep "look into".
- Idea 3: "a few hours in all" is the page and one role; the pay range and law check wait on HR. Name the free short form and say a resume upload costs the same add-on as idea 1's photo.
- Idea 4: "a few minutes per page" is right for titles. Say the gallery captions need project names from us.
- Idea 5: leave as is. It is the right "larger, needs input" label.

## Disagreements with PROPOSAL and GAMEPLAN

1. **Most important: S4 as "hours" and "free" ignores mail delivery.** Strict DMARC plus unsigned bulk senders can drop the
   notices. Add N2 before any Request Service launch; otherwise an emergency request can vanish.
2. F2 tells us to install an optimizer; the site appears to have one. Check Smush first.
3. "Try each on a staging copy" has no way back to live. Use Theme Builder export and import; never push posts.
4. Child theme snippet for zoom: use the plugin or a snippets plugin (Divi 5 and cache friendly).
5. WP Job Manager for H3 is more than 2 to 5 roles need.
6. Phase 1 "a few hours total" covers Careers in the menu, which really needs the menu-width fix and the page; call
   Phase 1 about a day and a half including tests.
7. GAMEPLAN's "lazy-load" and "Page Speed Boost" ideas can wait; neither is tested on Divi 4.27.9 and WP Engine's add-on conflicts with image plugins.
8. X1 and X6 are rated "minutes" in PROPOSAL. The edit is minutes; finding where the redirect lives, and the damage a
   wrong DNSSEC or HSTS step can do, are not. Keep them away from the owner.
9. Divi 5: Theme Builder templates, CSS, alt text, Yoast, forms and JSON-LD all survive. Only PHP that unhooks Divi 4 functions and the untested font plugin are at risk, which is another reason for points 4 and F4.
