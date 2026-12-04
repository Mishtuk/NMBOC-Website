// Pure helpers for the Home phase panel and the Virtual tour panel (tested in tests/home-core.test.mjs, tests/tour-hq.test.mjs).

/** "Covered by" links for a phase: 1-2 Retail construction, 3-6 Retail build-outs and Retail construction, 7 Facility maintenance. */
export function coveredBy(n) {
  const retail = { href: '/retail-build-outs.html', text: 'Retail build-outs' };
  const construction = { href: '/commercial-construction.html', text: 'Retail construction' };
  const maintenance = { href: '/facility-maintenance.html', text: 'Facility maintenance' };
  if (n === 7) return [maintenance];
  return n <= 2 ? [construction] : [retail, construction];
}

/** Request service link for a phase-7 hotspot; the form re-checks the id against its own fixed list. */
export function hotspotHref(id) {
  return /^[a-c]-[a-z0-9]+$/.test(String(id)) ? `/request-service.html?issue=${encodeURIComponent(id)}` : null;
}

/** The chosen building's phase-7 hotspots (label + link), in tour.json order. */
export function careHotspots(building) {
  return (building?.hotspots || []).filter((h) => h.phases?.includes(7) && hotspotHref(h.id)).map((h) => ({ label: h.label, href: hotspotHref(h.id) }));
}

/** ?phase=N from a query string: 1-7 or undefined. */
export function phaseFromQuery(search) {
  const n = Number(new URLSearchParams(search).get('phase'));
  return Number.isInteger(n) && n >= 1 && n <= 7 ? n : undefined;
}

/** Phase from a tour hash (#b=A&p=3): an integer 1 to 7, anything else is ignored (same rule as ?phase=). */
export function phaseFromHash(hash) {
  const n = Number(new URLSearchParams(String(hash).replace(/^#/, '')).get('p'));
  return Number.isInteger(n) && n >= 1 && n <= 7 ? n : undefined;
}

export const phaseCaption = (n, short) => `Phase ${n} · ${short}`;

/** First sentence of a phase text (the one-line version for the phase index). */
export const firstSentence = (text) => (/^.*?[.!?](?=\s|$)/.exec(String(text).trim()) || [String(text).trim()])[0];

/** A building shown "as built" only (the Ivyland HQ): it has no phase texts, so the stepper does not apply to it. */
export const asBuilt = (b) => !b || !b.phases || Object.keys(b.phases).length === 0;

/** ?building=D from a query string: one of `ids` (case-insensitive), else undefined. */
export function buildingFromQuery(search, ids) {
  const v = String(new URLSearchParams(search).get('building') || '').toUpperCase();
  return ids.includes(v) ? v : undefined;
}

/** First building in picker order that has phases: a phase press on an as-built model switches to it (refine-2 call 4). */
export const phasedBuilding = (buildings) => buildings.find((b) => !asBuilt(b));

/** Project-model card words: h3 = the job's name (else its store type in its town), meta = "store type · town". */
export function modelCardText(job) {
  const type = String(job.storeType || '').trim();
  const town = String(job.town || '').trim();
  return { title: String(job.name || '').trim() || [type, town].filter(Boolean).join(', '), meta: [type, town].filter(Boolean).join(' · ') };
}
