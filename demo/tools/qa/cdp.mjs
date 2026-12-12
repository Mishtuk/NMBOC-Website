// Tiny headless Chrome driver (raw DevTools protocol over WebSocket, Node 22+, no packages). Same launch recipe as the kit's check-site.
//   const b = await launch(); await b.goto(url, { width: 390, height: 844 }); await b.ev('document.title'); await b.shot(clip); await b.close();
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const EXES = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];

// GL=soft: WebGL on SwiftShader (software GPU, stand-in for a weak iGPU); any GPU flags a caller passed are dropped. Default unchanged.
const GPU_ARG = /^--(use-angle=|enable-gpu$|ignore-gpu-blocklist$)/;
export async function launch({ args = [] } = {}) {
  if (process.env.GL === 'soft') args = [...args.filter((a) => !GPU_ARG.test(a)), '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
  const exe = [process.env.CHROME, ...EXES].find((p) => p && existsSync(p));
  if (!exe) throw new Error('no Chrome or Edge found: set CHROME');
  const profile = mkdtempSync(join(tmpdir(), 'cdp-'));
  const proc = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', ...args, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const wsUrl = await new Promise((res, rej) => {
    let log = '';
    proc.stderr.on('data', (d) => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) res(m[0]); });
    setTimeout(() => rej(new Error('no DevTools URL')), 15000);
  });
  const ws = new WebSocket(wsUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = () => j(new Error('cannot reach DevTools')); });
  let id = 0;
  const pend = new Map();
  const handlers = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pend.has(m.id)) { const { res, rej } = pend.get(m.id); pend.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); }
    else if (m.method) handlers.forEach((h) => h(m));
  };
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => { const i = ++id; pend.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const cdp = (m, p) => send(m, p, sessionId);
  for (const d of ['Page', 'Runtime', 'Log']) await cdp(`${d}.enable`);
  const logs = [];
  handlers.push((m) => {
    if (m.sessionId !== sessionId) return;
    if (m.method === 'Runtime.exceptionThrown') logs.push('script error: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).split('\n')[0]);
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') logs.push(m.params.entry.text);
  });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  return {
    cdp, logs, sleep, handlers, sessionId,
    async ev(expression) {
      const r = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    },
    async goto(url, { width = 1280, height = 800, dpr = 1, reduce = false, dark = false } = {}) {
      await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile: width < 700 });
      await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }, { name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }] });
      const loaded = new Promise((r) => handlers.push((m) => m.sessionId === sessionId && m.method === 'Page.loadEventFired' && r()));
      await cdp('Page.navigate', { url });
      await loaded;
    },
    async shot(clip) {
      const r = await cdp('Page.captureScreenshot', { format: 'png', ...(clip ? { clip: { ...clip, scale: 1 } } : {}) });
      return Buffer.from(r.data, 'base64');
    },
    async close() {
      try { await send('Target.closeTarget', { targetId }); } catch { /* already gone */ }
      ws.close();
      proc.kill();
      try { rmSync(profile, { recursive: true, force: true }); } catch { /* temp dir, best effort */ }
    },
  };
}
