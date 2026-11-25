# Design spec

Written by the designer for the coder. Specific enough to build without guessing. Where this file and a
prototype disagree, tell the designer. Sources: `docs/research/`, `DECISIONS.md`.

**Status:** [date, what is designed, what waits on the client]

## 1. The idea
[One paragraph: the single idea that makes this site this client's and not a template. Then 2-4 numbered moves that carry it.]

## Voice and copy
Kept by the writer, 3 lines:
- Voice: [3 plain adjectives, and what it is not]
- Reader: [who, reading level, what they want first]
- Personality line per page: [where it goes; everything else plain]

## 2. Tokens
Using a preset? Paste its `:root` block and write "preset: <name>"; skip the tables.
### Color
| Token | Value | Pairs with | Contrast | Use |
|---|---|---|---|---|
| `--bg` | [ ] | `--text` | [ratio] | page background |
| `--text` | [ ] | `--bg` | [ratio] | body text (4.5:1 minimum) |
| `--accent` | [ ] | [ ] | [ratio] | links, buttons |
| `--link` | [ ] | `--bg` | [ratio] | text links and focus ring, always visible |

Schemes offered: base (built), B, C (preview: `data-scheme` on `<html>`; ship one); client's pick: [ ]

### Type
| Role | Font | Size (phone / desktop) | Weight | Line height |
|---|---|---|---|---|
| Display | [ ] | [ ] | [ ] | [ ] |
| Heading | [ ] | [ ] | [ ] | [ ] |
| Body | [ ] | [ ] | [ ] | [ ] |
| Label | [ ] | [ ] | [ ] | [ ] |
Fonts are self-hosted or from an allowed source in the CSP. Headings never start with "The" + a word.

### Spacing and layout
[Scale, max content width, breakpoints (390 and 1280 are checked every round), grid.]

## 3. Motion
- What moves: [ ]
- Durations and easing: [ ]
- Nothing flashes more than 3 times a second (WCAG 2.3.1). No strobe, no full-screen flicker.
- Everything stops under `prefers-reduced-motion: reduce`.
- Motion switch (only if the brief asks): [where it lives, default state, how the choice is remembered]
- Effects reject list: [shadows, glow, pulse, sparkle, sound: say which are banned]

## 4. Components
For each: purpose, markup notes, states (default, hover, focus, pressed, disabled, empty, loading, error), phone behaviour.
- Header and nav (every page one click away; main actions always reachable)
- Footer
- Buttons and links
- Forms (labels, errors, success, spam protection)
- Cards or rows
- Media (photo size variants, video and music embeds with lazy load)
- [ ]

## 5. Pages
One section per page.
### [Page name]
- Purpose and main action:
- Top to bottom (phone first):
- Motifs shown (at least 3 of the preset's Required motifs):
- Trade element or visual per section below the hero (Home):
- Content source (data file, database, client edit screen):
- Empty state:
- SEO title and description:
- Done when:

## 6. Client edit area (if any)
[What the client edits, screens, sign-in, uploads, backup and restore. Keep it simple.]

## 7. Photos and media
Real photos only. List needed photos, size variants, credits, and placeholders until they arrive.

## 8. References used
| Reference | What we took | What we did not take |
|---|---|---|
| [site or template] | [pattern] | [branding, copy] |

## 9. Checks the build must pass
- Screenshots at 390x844 and 1280x800, motion on and reduced, no horizontal scroll.
- 200% text zoom without clipping.
- Contrast pairs above verified by a test.
- [ ]
