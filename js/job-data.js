// Loads the job photo data once (photos.json, jobs.json, tour.json) and shares it: the viewer, Projects hover and the tour panels all read it.
import { makeIndex } from './viewer-core.js';

let pending = null;
const cache = new Map();

/** One fetch per json url, shared by every caller; a rejected fetch is not kept, so the next call retries. */
export function getJson(u) {
  if (!cache.has(u)) cache.set(u, fetch(u).then((r) => { if (!r.ok) throw new Error(u); return r.json(); }).catch((err) => { cache.delete(u); throw err; }));
  return cache.get(u);
}

/** { index, phases } or a rejected promise (callers fall back to their plain behaviour). Fetched on first use, then cached. */
export function loadJobData() {
  pending ||= Promise.all(['/NMBOC-Website/data/photos.json', '/NMBOC-Website/data/jobs.json', '/NMBOC-Website/data/tour.json'].map(getJson))
    .then(([photos, jobs, tour]) => ({ index: makeIndex(photos, jobs), phases: Array.isArray(tour?.phases) ? tour.phases : [] }))
    .catch((err) => { pending = null; throw err; });
  return pending;
}
