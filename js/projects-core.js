// Projects page rules with no DOM, so tests can run them.
// Four filters by the kind of work (photo category); "Completed" is not a filter (refine-2 call 1, owner item 22).
export const TYPES = Object.freeze(['all', 'buildout', 'groundup', 'maintenance']);
const OLD = Object.freeze({ construction: 'groundup', completed: 'all' });   // old links keep working
const CAT = Object.freeze({ groundup: 'construction' });   // a filter value -> the photo category it shows

/** "?type=groundup" (or an old "construction" / "completed") -> a known type, else "all" (anything else is ignored, never echoed). */
export const typeFromQuery = (search) => {
  const t = new URLSearchParams(search).get('type');
  return TYPES.includes(t) ? t : Object.hasOwn(OLD, t) ? OLD[t] : 'all';
};

/** The URL query for a type: "" for all. */
export const queryForType = (t) => (t === 'all' || !TYPES.includes(t) ? '' : `?type=${t}`);

export const matchesType = (type, cat) => type === 'all' || (CAT[type] || type) === cat;

export const INITIAL = 8;   // photos shown before "Show all" (r9 H12: the job wall comes first, the grid opens on two rows of four)
/** Four-up grids with no short last row on brand pages (round 3 N-R2, B-R2): n % 4 == 1 gives the first card 2x2, 2 gives cards 1 and 4 two columns, 3 gives card 1 two columns. */
export const gridLead = (i, n) => { if (n < 5) return ''; const r = n % 4; return r === 1 && i === 0 ? 'g-2x2' : (r === 2 && (i === 0 || i === 3)) || (r === 3 && i === 0) ? 'g-w2' : ''; };
const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
/** The announced result of the filters: "Showing 17 jobs and 148 photos"; with no job in the result, "Showing 3 photos". */
export const countLine = (jobs, photos) => `Showing ${jobs ? `${many(jobs, 'job')} and ` : ''}${many(photos, 'photo')}`;
export const moreLabel = (total) => `Show all ${total} photos`;

/** "i of n" for the lightbox (i is 0-based). */
export const position = (i, n) => `${i + 1} of ${n}`;

/** Previous / next index in a ring of n. */
export const step = (i, n, d) => (i + d + n) % n;

// ---- hover: a card zooms out and cycles (its job's own photos, or the build phases for a loose photo) ----
export const PHASE_STEPS = Object.freeze([1, 2, 3, 4, 5]);
export { HOVER_START_MS, HOVER_FIRST_MS, HOVER_STEP_MS, HOVER_FADE_MS, HOVER_OUT_MS, ZOOM_REST, ZOOM_MS } from './slides-core.js';   // one set of timings: 250 ms guard, first change 1.2 s, then 2.5 s, 900 ms fade (refine-2 4.1)

/**
 * One photo per phase 1 to 5 from the bank ([{ slug, phase }]), never the card's own photo. The pick shifts with the card's
 * position in the grid, so neighbouring cards show different photos. A phase with no photo is left out.
 */
export function phaseSequence(index, bank, ownSlug) {
  const out = [];
  for (const p of PHASE_STEPS) {
    const pool = bank.filter((b) => b.phase === p && b.slug !== ownSlug);
    if (pool.length) out.push(pool[(index + p * 2) % pool.length]);
  }
  return out;
}

/** "Phase 2 · Structure and framing" (the name is optional). */
export const phaseLine = (n, total, name) => `Phase ${n}${name ? ` · ${name}` : ''}`;

// ---- brand and state filters (N9): ?type= stays in the query; #brand=ross-dress-for-less&state=nj is the shareable hash ----
const clean = (s) => String(s ?? '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** A brand name ("Ross", "dd's DISCOUNTS") -> its brands.json slug ("ross-dress-for-less"), or "" when it is not a listed brand. */
export const brandKey = (name, slugs) => { const s = clean(name); return !s ? '' : slugs.find((x) => x === s) || slugs.find((x) => x.startsWith(`${s}-`)) || ''; };
/** "Howell, NJ" -> "nj"; a town with no state -> "". */
export const stateKey = (town) => /,\s*([A-Za-z]{2})$/.exec(String(town ?? ''))?.[1].toLowerCase() || '';
/** Location hash -> { brand, state }. A value that is not in `known` ({ brands: [...], states: [...] }) is dropped, never echoed. */
export function parseHash(hash, known) {
  const p = new URLSearchParams(String(hash || '').replace(/^#/, ''));
  const pick = (k, list) => { const v = p.get(k); return v && list.includes(v) ? v : ''; };
  return { brand: pick('brand', known.brands), state: pick('state', known.states) };
}
/** { brand, state } -> "#brand=x&state=y", or "" when neither is set. */
export const serialiseHash = ({ brand, state }) => { const p = new URLSearchParams(); if (brand) p.set('brand', brand); if (state) p.set('state', state); const s = p.toString(); return s ? `#${s}` : ''; };
/** card { cat, brand, state } against filters { type, brand, state }; an empty brand or state matches everything. */
export const matchesFilters = (card, f) => matchesType(f.type, card.cat) && (!f.brand || card.brand === f.brand) && (!f.state || card.state === f.state);
/** A job wall card { cats: [photo categories], brand, state }: it stays when the brand and state match and one of its photos is of the chosen kind. */
export const matchesJob = (job, f) => (!f.brand || job.brand === f.brand) && (!f.state || job.state === f.state) && job.cats.some((c) => matchesType(f.type, c));
