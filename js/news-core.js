// News page filter rules with no DOM, so tests can run them. One filter: the post type (news.json "type"). URL: #type=project
export const TYPES = Object.freeze(['project', 'event', 'team', 'hiring', 'holiday']);
/** Location hash -> a known type, else "" (anything else is dropped, never echoed). */
export const parseHash = (hash) => { const v = new URLSearchParams(String(hash || '').replace(/^#/, '')).get('type'); return TYPES.includes(v) ? v : ''; };
export const serialiseHash = (type) => (TYPES.includes(type) ? `#type=${type}` : '');
export const matches = (postType, type) => !type || postType === type;
export const countLine = (n, total) => (n === total ? `Showing ${n} ${n === 1 ? 'post' : 'posts'}` : `Showing ${n} of ${total} posts`);
/** Home news row (r8 G9): which arrow buttons have somewhere to go. 1 px slack for fractional scroll positions. */
export const rowEnds = (left, view, full) => ({ prev: left > 1, next: left + view < full - 1 });
