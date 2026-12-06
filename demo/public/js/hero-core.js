// Pure helpers for the Home hero (tests/hero.test.mjs). No DOM.

/** Camera distance scale for the hero: one value for every layout, so the SVG drawing and the canvas share a projection. */
export const HERO_K = 1.12;

/**
 * Phase position from the scroll position (hero-r3 section 4). marks[k] = scrollY at which card k's centre meets the
 * reading line (k = 1..7); marks[0] = scrollY at which the section's top meets the header. Linear between marks, 0..7.
 */
export function phiFromScroll(y, marks) {
  if (!marks || marks.length < 2 || !(y > marks[0])) return 0;
  for (let k = 0; k < marks.length - 1; k++) {
    const a = marks[k], b = marks[k + 1];
    if (y < b) return b > a ? k + (y - a) / (b - a) : k + 1;
  }
  return marks.length - 1;
}

/**
 * Phones (scroll mode): the phase text is a pinned caption, so the marks come from the scroll run, not from card positions.
 * Phase 1 lands at scrollY `pin` (the caption pins), phases 2..7 follow every run/6.5 px, phase 7 holds the last half step.
 */
export const captionMarks = (start, pin, run) => [start, ...Array.from({ length: 7 }, (_, k) => pin + (k * run) / 6.5)];

/**
 * Which hero mode applies: 'scroll' (motion allowed, at least 560 px tall) or 'tap'. Phones (under 1100 px) also need room for
 * the pinned caption under the model: the tallest phase text measured 305 px under 360 px wide, 266 px under 375, 218 px
 * from 375 (caption = height - 407 px while the stage is at its 220 px floor). hero-mode.js repeats this before first paint.
 */
export const phoneMinHeight = (width) => (width < 360 ? 720 : width < 375 ? 680 : 620);
export const heroMode = ({ reduced, height, width = 1280 }) =>
  (!reduced && height >= 560 && (width >= 1100 || height >= phoneMinHeight(width)) ? 'scroll' : 'tap');
