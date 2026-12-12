# Juror a11y-safety ballot (no code read; votes from the stated change and files)
| id | verdict | score | reason / condition |
|---|---|---|---|
| C1 | good | 4 | Shorter main-thread block helps keyboard/AT responsiveness; no a11y surface touched |
| C2 | good | 4 | Canvas is opacity 0 during warm-up, so no flash; keep reduced-motion path |
| C3 | conditional | 3 | Only if stills stay visible until 3D is live and failure falls back to stills |
| C4 | conditional | 3 | Same: data-tour-mode must still reach 3d or fallback, never stay empty |
| C5 | conditional | 3 | Visible look change; only on slow tier, fast GPUs unchanged |
| C6 | good | 4 | Pixel-identical, pure CPU saving |
| C7 | conditional | 3 | Main-thread fallback must work and CSP stays script-src 'self' (worker-src falls back) |
| C8 | good | 3 | Fixed order kept; pixel-diff gate |
| C9 | conditional | 3 | Still and content must show without JS; reduced motion and Save-Data gates kept |
| C10 | conditional | 3 | Low-priority photos must keep alt text and never leave empty boxes |
| C11 | good | 4 | Removes >50 ms tasks that block input and focus |
| C12 | good | 3 | Pixel gate light/dark |
| C13 | good | 3 | Seam check |
| C14 | conditional | 3 | Only if screenshots match |
| C15 | good | 4 | Shorter tasks |
| C16 | conditional | 3 | Keep a real LCP element with alt/text; no CLS |
| C17 | conditional | 2 | Slight look change; slow tier only |
| C18 | good | 4 | Stills are an accessible fallback |
| C19 | conditional | 3 | Good for Save-Data users; stills must carry same content and alt text |
| C20 | conditional | 2 | Stale cache must not trap a user in low quality; expiry required |
| C21 | conditional | 2 | Slight look change; slow only |
| C22 | good | 3 | No inline script, CSP safe |
| C23 | good | 3 | Deterministic |
| C24 | good | 2 | Look same |
| C25 | good | 2 | Look same |
| C26 | conditional | 3 | Shadow screenshots identical |
| C27 | good | 2 | Pixel diff |
| C28 | bad | 1 | Coplanar ties risk shimmer/flicker |
| C29 | good | 2 | Bit-identical |
| C30 | conditional | 2 | Only if no grazing shimmer (motion safety) |
| C31 | good | 3 | Smaller first-frame task |
| C32 | good | 2 | Safe |
| C33 | good | 2 | Idle only |
| C34 | conditional | 3 | WebGL failure must still reach stills; keep saveData and reduced-motion gates |
| C35 | conditional | 2 | Building switch by keyboard must not hang or lose focus on first switch |
| C36 | good | 3 | Keep alt, no look change |
| C37 | good | 2 | Same look gate |
| C38 | good | 3 | Fewer requests |
| C39 | conditional | 2 | Owner OK; keep CSP and security headers |
| C40 | conditional | 2 | Must not serve stale HTML; fail-safe if SW fails; no CSP change |
| C41 | good | 2 | Safe |
| C42 | good | 2 | Safe |
| C43 | good | 2 | Pixel hash |
| C44 | conditional | 2 | Progress element semantics and flicker.mjs must keep passing |
| C45 | good | 3 | Wake re-renders on re-entry |
| C46 | conditional | 1 | Look change by power state is unpredictable; low value |
| C47 | good | 3 | Stills for software GL is the accessible fallback |
| C48 | conditional | 2 | Only if motion speed unchanged and no judder |
| C49 | bad | 1 | High flicker risk on return |
| C50 | conditional | 2 | WCAG text rendering identical; numerals look same |
| C51 | conditional | 3 | Links must work without JS and by keyboard (focusin trigger); dialogs keep focus trap |
| C52 | conditional | 1 | Only if every building and walk mode verified |
| C53 | conditional | 1 | Owner OK needed; no a11y effect |
| C54 | conditional | 1 | Owner OK needed |
| C55 | good | 1 | Neutral |
| C56 | good | 2 | Neutral |
| C57 | good | 2 | Neutral |
| C58 | good | 2 | Smoother crossfade, no motion change |
| C59 | good | 2 | Safe |
| C60 | conditional | 1 | Cache version must invalidate |
| C61 | good | 1 | Neutral |
| C62 | conditional | 2 | No flash of wrong theme (FOUC) and prefers-color-scheme kept |
| C63 | conditional | 2 | Wordmark keeps alt text and no blank frame on switch |
| C64 | good | 1 | Neutral |
| C65 | good | 1 | Neutral |
| C66 | good | 3 | Restores 3D after driver reset; stills meanwhile |
| C67 | good | 3 | Read-only measurement |
| C68 | conditional | 1 | Find-in-page, anchors, AT reading order and CLS intact |
| C69 | conditional | 1 | Only rules proven unused in all generated pages and dialogs |
| C70 | good | 1 | Hygiene |
| C71 | conditional | 1 | Flicker risk; revert on any flag |
| C72 | bad | 1 | Reintroduces long tasks |
| C73 | good | 1 | No change, agree |
| C74 | good | 1 | No change, agree |
| C75 | bad | 1 | Agree not to do |
| C76 | good | 1 | Agree not to do these (plainer look, edge crawl) |
