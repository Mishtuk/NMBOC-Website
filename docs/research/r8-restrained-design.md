# Restrained, high-craft sites: what they do (round 8)

Seen 2026-12-10 (today). Public pages only. No forms, no contact, no project names in any search.
Builds on `design-inspiration-r2.md` (type, 3D viewers, search) and `competitors-r2.md` (ten contractor sites). None of those sites are repeated here, except Stripe and Vercel-style density as a counter-case.

## How to read this paper

- "Opened" means the page was fetched this session. The fetch returns text, not pictures. So colours, fonts and timings below come from three places only: the Awwwards page for the site (colour chips, tags, scores), the page source (CSS values read with curl), and the page text. Anything else is marked unverified.
- No site was opened on a phone. Phone density is unverified for every site. The only phone evidence is from NN/g (cited).
- Awwwards scores are jury scores out of 10. Site of the Day winners here sit between 7.2 and 7.7. That is the bar for "best current".
- Blocked or dead: Hadrian's Awwwards page (404). Live Longbow (only a staging link was listed, not opened). Floema and OH Architecture live pages not opened. Midlife Engineering is a sound toy, not an engineering firm, so it is not used.

## Sites worth citing

| # | Site (URL) | Award / date | One signature idea | How the rest stays quiet | Facts seen |
|---|---|---|---|---|---|
| 1 | Hut 8, https://www.hut8.com/ | Awwwards SOTD, 28 Oct 2025 (7.63) | Energy and data-centre firm; 3D/WebGL scenes on a dark page | Two colours (#181818, #BCBFB0). Short hero: "Where Power Unlocks Potential" plus one "Learn More" button. Dense numbers (MW, PH/s) sit only in one lower section, dated "As of May 6, 2026" | Source CSS: ITC Franklin Gothic; transitions .3s and .4s; one lime accent (#b3ff00) used once. Award tags: Clean, Minimal, Typography, 3D, WebGL. Accessibility sub-score 6.6 |
| 2 | Vast, https://vastspace.com | SOTD, 1 Apr 2026 (7.65, usability 7.61) | Space-station builder; Three.js/WebGL on Webflow | Two colours (#2A2C2F, #FF5623). Hero is a stacked headline over a real hardware photo. A row of uppercase label/value specs follows. Then plain cards | Source CSS: Owners Text plus Phonic mono. One easing curve cubic-bezier(.62,.05,.01,.99). Duration tokens 0.35s, 0.5s, 0.65s; one slow token 1.47s |
| 3 | USAvionix, https://usavionix.com | SOTD, 9 Sep 2026 (7.41) | Terminal-style boot lines, then 3D and a live data readout | Black and white only. Three mission cards of 1 to 2 sentences. Eleven anchor links in nav | Source: Lenis smooth scroll. Tags: 3D, WebGL, Next.js. Boot length unverified |
| 4 | Belgrade Arbor, https://belgradearbor.rs/en | SOTD, 17 Oct 2026 (7.22) | A building shown through an "Explore in 3d" button that opens its own `/en/3d` route | Home page is photos and 1 to 3 sentence blocks. Colours #F4F0DB and #2E3A26. Nine nav items plus one "Inquire" button | Source: 220ms hover transitions. Three.js and GSAP. Usability 6.84 (lowest of the set) |
| 5 | PDA Architecture, https://pda.archi/en | SOTD, 5 Dec 2026 (7.30; dev 7.79) | Renovation firm; large renderings, three one-line taglines | Colours #161616 and #ECEAE5. About 11 sections, all one heading plus cards. Counters 01 02 03 | Source CSS: SequelSans plus a mono. Duration tokens .15s, .35s, .45s, .7s. Lenis |
| 6 | Kononenko Architectural Bureau, https://kononenkogroup.com | SOTD, 23 Aug 2026 (7.27) | Bold black/white type with a serif and a sans | Two colours only (#fff, #000). Light text. A numbered 01 to 08 row used as a divider | Source CSS: one serif plus one sans. Same easing (.17,.84,.44,1) at .3s, .5s, .6s and 1.109s |
| 7 | Structure Consulting Engineers, https://structureengineering.com.au/ | Honorable Mention, 13 Oct 2026 | Photo grid of finished buildings; line-drawing break between sections | Headline "A different approach to traditional structural engineering". Three sector filters. Long index shows titles only; the story is on each project page | Colours #b9b36d and #000. Source: .4s hover; a 20s linear marquee. A plain engineer-led firm, closest in kind to a contractor |
| 8 | Arup, https://www.arup.com | Not an award listing | Engineering firm; photo cards and one question as hero | Hero is two lines and a question, no button. Every section is a heading plus one teaser sentence. Depth is one click away | Text only. No motion verified |
| 9 | Hadrian, https://www.hadrian.co | None found (Awwwards page 404) | Factory builder; one-line promise | One 4-sentence block is the densest text. Others are one sentence | Text only. Visuals unverified |
| 10 | Rogers-O'Brien, https://r-o.com | Awwwards listing only, no award label seen | Contractor with a mega menu and a four-figure stats band | Hero is one headline and two sentences. Sections of 1 to 3 sentences. Stats band: 850+, 74th, 5 offices, 57 years | Names a footer crane animation by file name only (unverified) |
| 11 | Floema, https://www.floema.com/en | SOTD, 13 May 2026 (7.65) | 3D product preview with scroll story | Two colours (#E9E778, #241F21) | Awwwards page only; live page not opened. Tags 3D, WebGL, GSAP |
| 12 | OH Architecture, https://www.oharchitecture.com.au/ | SOTD, 28 Apr 2025 (7.42) | Draggable gallery and horizontal works page | One colour chip (#FCFCFC). Tags: Minimal, Flat Design, Big Background Images | Awwwards page only; live page not opened |
| 13 | Linear, https://linear.app | Not an award listing | Product page that sells with plain words | About 20 words in the hero, then sections of 10 to 95 words. Seven sections in all | Source: 160ms transitions. Near-black #08090a appears 195 times; one yellow accent #e4f222 appears 3 times |
| 14 | Stripe, https://stripe.com | Counter-case (see below) | Wave graphic and a bento grid | Not quiet at the page level | Twelve sections, a logo strip, an "Item 1 of 8" news carousel |

Secondary source for some claims (not opened on the live sites): Junca Studio, https://juncastudio.com/news/the-12-best-deeptech-websites-in-2026 (about Vast, USAvionix, Hut 8). It says Vast uses a real photo of its module, and Hut 8 pairs a condensed headline with small print. Treat as the writer's view.

## Patterns (stated as rules)

1. **Two colours plus neutrals.** Set one dark or light field and one accent. Seen as exactly two listed colours on Hut 8, Vast, Kononenko, Floema, PDA, USAvionix and Belgrade Arbor (Awwwards chips, 2026).
2. **Use the accent rarely.** The accent marks one thing per screen. Linear: near-black appears 195 times, the yellow accent 3 times. Hut 8: its lime appears once in the CSS. Vast: orange on a grey field.
3. **Hero is one headline, one line, one button.** Hut 8 ("Where Power Unlocks Potential", one button). Linear (about 20 words). Arup (two lines and a question, no button). Hadrian (one promise, two links).
4. **One idea and under 100 words per section.** Linear sections run 10 to 95 words. Arup and Hadrian use a heading plus one teaser sentence. Rogers-O'Brien uses 1 to 3 sentences.
5. **Keep depth one click away, two levels at most.** Cards on the home page, story on the project page. Arup, Structure Consulting (titles only on the index), PDA and Kononenko cards all do this. NN/g says limit disclosure to two levels or users get lost (https://www.nngroup.com/articles/progressive-disclosure/).
6. **Put the complexity in small data text.** Label and value rows in small caps or mono sit under calm big type. Vast spec row, Hut 8 portfolio figures (MW, PH/s), USAvionix readout, Kononenko floor areas. Stamp the date on numbers (Hut 8: "As of May 6, 2026").
7. **Two type families, big contrast in scale.** Sans plus mono (PDA, Vast) or serif plus sans (Kononenko). Hut 8 is one grotesque with a large size gap between headline and small print.
8. **One easing curve and a short list of durations.** Vast: one curve, 0.35, 0.5, 0.65 s, with one slow 1.47 s for big moves. PDA: .15, .35, .45, .7 s. Kononenko: one curve at .3 to 1.109 s. Linear: 160 ms. NN/g says most animation should be 100 to 500 ms and the more often seen, the shorter (https://www.nngroup.com/articles/animation-duration/).
9. **Give the 3D piece one place, and make it a choice.** Belgrade Arbor sends visitors to a separate `/en/3d` route by a labelled button. Hut 8, Vast and USAvionix keep 3D to a few scenes between plain sections. Everything else is photos and text.
10. **Scroll reveals, it does not hold.** Smooth-scroll libraries that keep native scroll (Lenis on PDA and USAvionix) feel calm. NN/g found that changing scroll speed while users read was the worst case, and that scrolljacks were tolerated only when they revealed useful information. Keep text out of them, keep the nav visible, avoid them on phones (https://www.nngroup.com/articles/scrolljacking-101/).
11. **Use numbers as quiet structure.** 01 02 03 counters (PDA), a 01 to 08 divider row (Kononenko), 010203 markers (Belgrade Arbor). Cheap order, no extra words. Fits seven phases.
12. **Cards are one fixed shape.** Photo, name, one fact line, one link. PDA: name, city, type. Kononenko: name and floor area. Arup: type label and one-line headline. Same field order every time.
13. **Real photography carries the weight.** Structure Consulting opens on six photos of finished buildings. Vast shows real hardware. Kononenko hero is a full-width image. No stock art.
14. **Short, plain navigation.** Kononenko has four links. PDA seven plus a language switch. Rogers-O'Brien six, with a mega menu only for "Our Work". Keep the nav visible so people can escape any effect (NN/g, above).

One more finding. On Awwwards, the lowest sub-score for the motion-heavy winners is accessibility: Hut 8 6.6, Kononenko 6.6, Longbow 6.6, Belgrade Arbor 6.8, against 7.4 to 8.2 for animation. Craft sites reward motion first. A site that also passes accessibility is rarer and stands out.

## Counter-examples (things that feel overbearing or template-like)

| # | Thing | Example | Why it hurts |
|---|---|---|---|
| 1 | Auto-rotating banner | Siemens UK test, NN/g: a box rotating every 5 seconds hid a 100 pound offer for 80% of the time; users read it as an ad (https://www.nngroup.com/articles/auto-forwarding/) | Content moves on its own; readers miss it |
| 2 | Scrolljacking over reading text | NN/g scrolljacking tests: most users disoriented, some refreshed the page; BBC News was the tolerated case because it revealed useful information | Control lost, worst on phones |
| 3 | Stacked popups and modals | NN/g popups study: one user quit after several in a row; cookie modals get dismissed unread (https://www.nngroup.com/articles/popups/) | Interrupts before the user has engaged |
| 4 | Too many modules per page | Stripe home: 12 sections, logo strip, bento grid, "Item 1 of 8" carousel, stats, news, book promo. Fine for a platform; too much for a contractor | Everything shouts, nothing leads |
| 5 | Repeating the same block | Kononenko repeats the awards block and the services line; also lists 14 office addresses in a row | Adds length with no new idea |
| 6 | Long, flat lists with no filter or picture | A 40-title project index (Structure Consulting) works only because of three sector filters above it | Without filters, a list is a wall |
| 7 | Boot screens, percent loaders and gimmick intros | USAvionix terminal boot lines; Belgrade Arbor and Hut 8 both show a "0%" indicator in page text. Length unverified | NN/g: people spend about 80% of their time above the fold, so delay there costs most |

## What this means for a 3D-store contractor site

1. **Keep two colours plus neutrals, and spend the accent on one thing per screen.** For example, the phase currently building. (Patterns 1, 2.) The palette stays as is; this is about how often the accent shows.
2. **Make the 3D store the only big motion.** Everything else is a photo or text that fades in once. (Pattern 9.)
3. **Let the scroll drive the store but never hold the text.** Keep the 7 phases on native scroll, with nothing important in the animated part. Keep the nav visible. Offer a "skip the build" link. (Pattern 10.)
4. **Use phase numbers 01 to 07 as the quiet structure.** Add one label and value row per phase in small mono type: for example, what happens and how long. This is the "complex" layer. (Patterns 6, 11.)
5. **One headline, one line and one button above the fold.** No loader screen, no boot lines. (Pattern 3; counter 7.)
6. **Keep each section under about 100 words and send detail to a project page.** Two levels deep at most. (Patterns 4, 5.)
7. **Fix one motion set.** One easing curve; 150 to 200 ms for hovers; 350 to 650 ms for reveals; one slower value (about 1.2 s) only for phase changes. Reduced motion shows the finished store. (Pattern 8; NN/g.)
8. **One fixed project card.** Photo, store name or type, one fact (size or city), one link. Real photos only. (Patterns 12, 13.)
9. **Date every number.** "As of" on counts of stores or years. (Pattern 6.)
10. **On phones, replace scroll animation with a step control or a static strip of seven phases.** This is advice from NN/g, not something seen on these sites. Test on a real phone before it ships (unverified here).
