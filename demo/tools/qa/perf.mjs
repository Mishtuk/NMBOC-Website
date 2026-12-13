// Mobile (or desktop) Core Web Vitals in headless Chrome: LCP element, CLS (with the shifting nodes), long tasks / TBT, bytes. Server running.
//   node demo/tools/qa/perf.mjs [base=http://127.0.0.1:4321] [390x844] [cpu slowdown=4] [net: 4g|none] [wait ms after load=12000] path...
import { launch } from './cdp.mjs';

const [base = 'http://127.0.0.1:4321', size = '390x844', cpu = '4', net = '4g', wait = '12000', ...paths] = process.argv.slice(2);
const [w, h] = size.split('x').map(Number);
const probe = `(() => { const P = window.__p = { lcp: 0, lcpEl: '', cls: 0, shifts: [], lt: [], fcp: 0 };
  new PerformanceObserver((l) => { for (const e of l.getEntries()) { P.lcp = e.startTime; P.lcpEl = (e.element?.tagName || '') + (e.element?.className ? '.' + String(e.element.className).split(' ')[0] : '') + ' ' + (e.url || '').split('/').pop(); } }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) { P.cls += e.value; P.shifts.push({ t: Math.round(e.startTime), v: +e.value.toFixed(3), n: (e.sources || []).map((s) => (s.node?.tagName || '?') + '.' + String(s.node?.className || '').split(' ')[0] + ' ' + [s.previousRect, s.currentRect].map((r) => [r.x, r.y, r.width, r.height].map(Math.round).join('/')).join('>')).slice(0, 3).join(' | ') }); } }).observe({ type: 'layout-shift', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) P.lt.push([Math.round(e.startTime), Math.round(e.duration)]); }).observe({ type: 'longtask', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') P.fcp = e.startTime; }).observe({ type: 'paint', buffered: true });
})()`;
for (const path of paths.length ? paths : ['/']) {
  const b = await launch();
  await b.cdp('Network.enable');
  await b.cdp('Network.setCacheDisabled', { cacheDisabled: true });
  await b.cdp('Page.addScriptToEvaluateOnNewDocument', { source: probe });
  if (Number(cpu) > 1) await b.cdp('Emulation.setCPUThrottlingRate', { rate: Number(cpu) });
  if (net === '4g') await b.cdp('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
  let fav = new Set(), favErr = 0;
  b.handlers.push((m) => { if (m.method === 'Network.requestWillBeSent' && m.params.request.url.endsWith('/favicon.ico')) fav.add(m.params.requestId); if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && (m.params.entry.url || '').endsWith('/favicon.ico')) favErr++; });
  await b.goto(base + '/robots.txt', { width: w, height: h, dpr: 2 }).catch(() => {});   // warm the cold profile before the timed load
  let bytes = 0, reqs = 0;
  b.handlers.push((m) => { if (m.method === 'Network.loadingFinished' && !fav.has(m.params.requestId)) { bytes += m.params.encodedDataLength; reqs++; } });
  await b.goto(base + path, { width: w, height: h, dpr: 2 });
  const loadAt = await b.ev('Math.round(performance.now())');
  await b.sleep(Number(wait));
  const p = await b.ev('window.__p');
  const nav = await b.ev(`performance.getEntriesByType('navigation')[0].toJSON()`), rs = nav.responseStart, dns = Math.round(nav.domainLookupStart - nav.fetchStart);
  const tbt = p.lt.reduce((a, [, d]) => a + Math.max(0, d - 50), 0);
  console.log(JSON.stringify({ path, size, cpu: Number(cpu), net, load: loadAt, fcp: Math.round(p.fcp), lcp: Math.round(p.lcp), dns, fcpRs: Math.round(p.fcp - rs), lcpRs: Math.round(p.lcp - rs), lcpEl: p.lcpEl, cls: +p.cls.toFixed(3), shifts: p.shifts, longTasks: p.lt.length, lt: JSON.stringify(p.lt), tbt, KB: Math.round(bytes / 1024), reqs, errors: b.logs.length - favErr }));
  await b.close();
}
