// Form rules with no DOM, so tests can run them. Nothing here sends anything (concept site).
// A field spec: { name, rule: 'text'|'email'|'phone'|'zip'|'choice'|'files', required, min, message }
// Values: a string, or for 'files' an array of { name, type, size }.

export const MAX_PHOTOS = 5;
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
const PHOTO_TYPES = /^image\/(jpeg|png|heic|heif|webp)$/i;
const PHOTO_EXT = /\.(jpe?g|png|heic|heif|webp)$/i;

export const isEmail = (v) => v.length <= 254 && /^[^\s@<>"',;:()[\]\\]+@[^\s@<>"',;:()[\]\\]+\.[^\s@<>"',;:()[\]\\]{2,}$/.test(v);
export const phoneDigits = (v) => v.replace(/\D/g, '').length;
export const isPhone = (v) => /^[\d\s+().x-]+$/i.test(v) && phoneDigits(v) >= 10 && phoneDigits(v) <= 15;
export const isZip = (v) => /^\d{5}(-\d{4})?$/.test(v);
export const photosOk = (files) =>
  files.length <= MAX_PHOTOS && files.every((f) => f.size <= MAX_PHOTO_BYTES && (PHOTO_TYPES.test(f.type) || (!f.type && PHOTO_EXT.test(f.name))));

/** One field -> error message, or '' when fine. Optional and empty is always fine. */
export function checkField(spec, value) {
  if (spec.rule === 'files') return photosOk(Array.isArray(value) ? value : []) ? '' : spec.message;
  const v = String(value ?? '').trim();
  if (!v) return spec.required ? spec.message : '';
  switch (spec.rule) {
    case 'email': return isEmail(v) ? '' : spec.message;
    case 'phone': return isPhone(v) ? '' : spec.message;
    case 'zip': return isZip(v) ? '' : spec.message;
    default: return v.length >= (spec.min || 1) ? '' : spec.message;   // text, choice
  }
}

/** specs + values -> { fieldName: message } for the fields that fail (empty object = valid). */
export function validate(specs, values) {
  const out = {};
  for (const s of specs) {
    const m = checkField(s, values[s.name]);
    if (m) out[s.name] = m;
  }
  return out;
}

// Tour hotspot id -> the "Type of problem" it selects on Request service (COPY.md Site-wide). Exact match only.
export const ISSUE_TYPES = Object.freeze({
  'a-hvac': 'Heating or cooling', 'b-hvac': 'Heating or cooling', 'c-hvac': 'Heating or cooling',
  'a-roof': 'Roof or leak', 'b-roof': 'Roof or leak', 'c-roof': 'Roof or leak',
  'a-light': 'Electrical or lighting', 'b-light': 'Electrical or lighting', 'c-light': 'Electrical or lighting',
  'a-doors': 'Doors, locks or storefront', 'b-front': 'Doors, locks or storefront', 'c-doors': 'Doors, locks or storefront',
  'a-plumb': 'Plumbing or water', 'b-plumb': 'Plumbing or water', 'c-plumb': 'Plumbing or water',
  'c-kitchen': 'Something else',
});

/** "?issue=a-hvac" -> { id, type } when the id is on the fixed list, else null. The raw value is never returned or shown. */
export function issueFromSearch(search) {
  const id = new URLSearchParams(search).get('issue');
  return id !== null && Object.prototype.hasOwnProperty.call(ISSUE_TYPES, id) ? { id, type: ISSUE_TYPES[id] } : null;
}
