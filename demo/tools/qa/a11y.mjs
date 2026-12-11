// C4 keyboard + screen-reader audit helper. Needs Chrome and the server on 127.0.0.1:4321.   node demo/tools/qa/a11y.mjs [home|tour|faq|form|brand|season|all]
import { launch } from './cdp.mjs';
const U = 'http://127.0.0.1:4321';
const b = await launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const VK = { Enter: 13, Escape: 27, Tab: 9, ' ': 32, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Home: 36, End: 35 };
const key = async (k, mods = 0) => {
  const base = { key: k, code: k === ' ' ? 'Space' : k, windowsVirtualKeyCode: VK[k], modifiers: mods };
  await b.cdp('Input.dispatchKeyEvent', { type: 'keyDown', ...base, ...(k === 'Enter' ? { text: '\r' } : k === ' ' ? { text: ' ' } : {}) });
  await b.cdp('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
  await b.sleep(60);
};
const tab = (shift) => key('Tab', shift ? 8 : 0);
const active = () => b.ev(`(()=>{const e=document.activeElement;if(!e||e===document.body)return null;const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return {tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,40),name:(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,40),w:Math.round(r.width),h:Math.round(r.height),ol:cs.outlineStyle+' '+cs.outlineWidth,shadow:cs.boxShadow!=='none',vis:cs.visibility,inview:r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth}})()`);
const focusSel = (s) => b.ev(`document.querySelector(${JSON.stringify(s)}).focus();true`);
const ax = async (pick) => { const { nodes } = await b.cdp('Accessibility.getFullAXTree'); return nodes.filter((n) => !n.ignored).filter(pick).map((n) => ({ role: n.role?.value, name: n.name?.value, props: Object.fromEntries((n.properties || []).map((p) => [p.name, p.value?.value])) })); };
const arg = process.argv[2] || 'all';
const want = (n) => arg === 'all' || arg === n;
const sections = {};

sections.home = async () => {
  await b.goto(U + '/', { width: 1280, height: 900 });
  await b.sleep(2500);
  // reading-order Tab sweep of the whole page: list every stop that is too small, unfocusable-looking or without a ring
  const seen = []; let prev = '';
  for (let i = 0; i < 140; i++) {
    await tab();
    const a = await active(); if (!a) break;
    const id = JSON.stringify(a);
    seen.push(a);
    if (a.tag === 'body') break;
  }
  const small = seen.filter((a) => a.inview && (a.h < 24 || a.w < 24));
  console.log('tab stops', seen.length, 'small', small.map((a) => `${a.tag}.${a.cls} ${a.w}x${a.h} ${a.name}`));
  const noring = seen.filter((a) => a.ol.startsWith('none') && !a.shadow);
  console.log('no outline', noring.map((a) => `${a.tag}.${a.cls} ${a.name}`));
};

sections.reels = async () => {
  for (const reduce of [false, true]) {
    console.log('-- reduce', reduce);
    await b.goto(U + '/', { width: 1280, height: 900, reduce });
    await b.sleep(1500);
    await b.ev(`document.querySelector('[data-reels]').scrollIntoView({block:'center'});true`);
    await b.sleep(800);
    const st = () => b.ev(`(()=>{const v=document.querySelector('.reels-view'),t=v.querySelector('.reels-scroll');const sl=[...t.children];return {live:t.getAttribute('aria-live'),cur:[...document.querySelectorAll('.reels-dots button')].findIndex(d=>d.getAttribute('aria-current')==='true'),vis:sl.map(s=>s.style.visibility==='hidden'?0:1).join(''),dotsHidden:document.querySelector('.reels-dots').hidden,focus:document.activeElement.className||document.activeElement.tagName,sl:v.scrollLeft}})()`);
    console.log(JSON.stringify(await st()));
    // Tab onto region
    await focusSel('.reels-view'); await key('ArrowRight'); await b.sleep(900);
    let s = await st(); console.log('after ArrowRight', JSON.stringify(s));
    ok(s.cur === 1, 'ArrowRight moves to slide 2 (cur=' + s.cur + ')');
    await key('ArrowLeft'); await b.sleep(900); s = await st(); ok(s.cur === 0, 'ArrowLeft back to slide 1');
    await key('ArrowLeft'); await b.sleep(900); s = await st(); ok(s.cur === 7, 'ArrowLeft wraps to last (cur=' + s.cur + ')');
    // dots via keyboard
    await focusSel('.reels-dots button:nth-child(4)'); await key('Enter'); await b.sleep(1000); s = await st(); ok(s.cur === 3, 'Enter on dot 4 -> slide 4 (' + s.cur + ')');
    await key(' '); await b.sleep(300);
    const sz = await b.ev(`[...document.querySelectorAll('.reels-dots button')].map(b=>{const r=b.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)})`);
    console.log('dot sizes', sz.join(' '));
    // Tab sequence from region start: what stops?
    await focusSel('.reels-view'); const stops = [];
    for (let i = 0; i < 7; i++) { await tab(); const a = await active(); stops.push(a && (a.cls || a.tag) + '|' + a.name.slice(0, 22)); }
    console.log('tab from region', stops);
    // hidden slides must not be tabbable
    const hidTab = await b.ev(`[...document.querySelectorAll('.reel')].filter(r=>getComputedStyle(r).visibility==='hidden').filter(r=>r.querySelector('a')).length`);
    console.log('hidden slides with link', hidTab);
    // dot focus ring + contrast
    await focusSel('.reels-dots button:nth-child(2)');
    console.log('dot focus', JSON.stringify(await active()));
    const tree = await ax((n) => n.role?.value === 'region' && /news/i.test(n.name?.value || ''));
    console.log('region', JSON.stringify(tree));
  }
};

sections.hero = async () => {
  for (const [W, H, reduce] of [[1280, 800, false], [390, 844, false], [1280, 800, true]]) {
    console.log('-- hero', W, 'reduce', reduce);
    await b.goto(U + '/', { width: W, height: H, reduce });
    await b.sleep(3500);
    const dots = await b.ev(`[...document.querySelectorAll('.build__dot')].map(d=>{const r=d.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)})`);
    console.log('dot sizes', dots.join(' '));
    const pr = await b.ev(`[...document.querySelectorAll('.build__dot')].map(d=>{const p=getComputedStyle(d.querySelector('.build__pip'));return p.width})`); console.log('pip', pr[0]);
    // keyboard: focus dot 3, Enter
    await focusSel('.build__dot:nth-child(1)'); // li first-child a? use direct
    await b.ev(`document.querySelectorAll('.build__dot')[2].focus();true`);
    console.log('dot focus', JSON.stringify(await active()));
    await key('Enter'); await b.sleep(2500);
    let r = await b.ev(`({cur:[...document.querySelectorAll('.build__dot')].map(d=>d.getAttribute('aria-current')||'-').join(','),focus:document.activeElement.className,hash:location.hash,sy:scrollY,now:document.querySelector('.build__now').textContent})`);
    console.log('after Enter dot3', JSON.stringify(r));
    ok(r.cur.split(',')[2] === 'step', 'dot 3 aria-current=step after Enter');
    ok(r.focus.includes('build__dot'), 'focus stays on dot');
    // tab onward: where does Tab go from a dot (should not be trapped / skip hugely)
    const seq = [];
    for (let i = 0; i < 6; i++) { await tab(); const a = await active(); seq.push(a ? (a.cls || a.tag) + '|' + a.name.slice(0, 26) + (a.inview ? '' : ' (OFFSCREEN)') : 'null'); }
    console.log('tab after dot3', seq);
    // Previous/Next buttons (tap mode)
    const stepsVisible = await b.ev(`!document.querySelector('.build__steps').hidden`);
    console.log('steps buttons visible', stepsVisible);
  }
};

sections.care = async () => {
  for (const [W, H, reduce] of [[1280, 800, false], [390, 844, false]]) {
    console.log('-- care', W);
    await b.goto(U + '/', { width: W, height: H, reduce });
    await b.sleep(3000);
    await b.ev(`document.querySelectorAll('.build__dot')[6].focus();true`); await key('Enter'); await b.sleep(7000);
    const st = await b.ev(`({canvasHidden:document.querySelector('.build__canvas').hidden,hots:[...document.querySelectorAll('.build__hot')].map(h=>{const r=h.getBoundingClientRect();return {t:h.textContent.trim(),hid:h.hidden,w:Math.round(r.width),h:Math.round(r.height),exp:h.getAttribute('aria-expanded')}}),wrapHidden:document.querySelector('.build__hots').hidden,cur:document.querySelector('.build__now').textContent})`);
    console.log(JSON.stringify(st));
    const hot = await b.ev(`(()=>{const h=[...document.querySelectorAll('.build__hot')].find(x=>!x.hidden);if(!h)return -1;return [...document.querySelectorAll('.build__hot')].indexOf(h)})()`);
    if (hot < 0) { ok(false, 'no visible care circle at ' + W); continue; }
    await b.ev(`document.querySelectorAll('.build__hot')[${hot}].focus();true`);
    console.log('hot focus', JSON.stringify(await active()));
    await key('Enter'); await b.sleep(500);
    let s = await b.ev(`(()=>{const p=document.getElementById('build-pop');const h=document.querySelectorAll('.build__hot')[${hot}];return {hidden:p.hidden,exp:h.getAttribute('aria-expanded'),prevSib:p.previousElementSibling===h,focus:document.activeElement.className,role:p.getAttribute('role'),lab:p.getAttribute('aria-labelledby'),t:document.getElementById('build-pop-t').textContent}})()`);
    console.log('open', JSON.stringify(s));
    ok(!s.hidden && s.exp === 'true', 'Enter opens popover');
    await tab(); let a = await active(); console.log('tab 1 after open ->', a && (a.cls||a.tag) + '|' + a.name);
    ok(a && /btn/.test(a.cls), 'Tab goes into the popover link (next in order)');
    await tab(); a = await active(); console.log('tab 2 ->', a && (a.cls||a.tag) + '|' + a.name);
    await tab(); a = await active(); console.log('tab 3 ->', a && (a.cls||a.tag) + '|' + a.name);
    await key('Escape'); await b.sleep(300);
    s = await b.ev(`(()=>{const h=document.querySelectorAll('.build__hot')[${hot}];return {hidden:document.getElementById('build-pop').hidden,exp:h.getAttribute('aria-expanded'),focus:document.activeElement===h}})()`);
    console.log('after Esc', JSON.stringify(s));
    ok(s.hidden && s.focus, 'Esc closes and returns focus to the circle');
    // Space toggles
    await key(' '); await b.sleep(300);
    s = await b.ev(`document.getElementById('build-pop').hidden`); ok(!s, 'Space opens');
    await key(' '); await b.sleep(300);
    s = await b.ev(`document.getElementById('build-pop').hidden`); ok(s, 'Space again closes');
    // close button
    await key('Enter'); await b.sleep(300);
    await b.ev(`document.querySelector('.build__pop-x').focus();true`); await key('Enter'); await b.sleep(300);
    s = await b.ev(`({hidden:document.getElementById('build-pop').hidden,focus:document.activeElement.className})`);
    console.log('after close btn', JSON.stringify(s)); ok(s.hidden && /build__hot/.test(s.focus), 'close button returns focus to circle');
    const xs = await b.ev(`(()=>{document.querySelectorAll('.build__hot')[${hot}].click();const r=document.querySelector('.build__pop-x').getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)})()`);
    console.log('close btn size', xs);
    // Tab away from circle without closing: popover should not remain stranded
    await b.ev(`document.querySelectorAll('.build__hot')[${hot}].focus();true`);
    await tab(); await tab(); await tab(); await tab();
    console.log('after tabbing out, popover hidden?', await b.ev(`document.getElementById('build-pop').hidden`), JSON.stringify(await active()));
    const tree = await ax((n) => /Ongoing|care|Request service/i.test(n.name?.value || '') && ['button','dialog','link'].includes(n.role?.value));
    console.log(JSON.stringify(tree.slice(0, 8)));
  }
};

sections.brand = async () => {
  for (const [W, H] of [[1280, 800], [390, 844]]) {
    console.log('-- brand viewer', W);
    await b.goto(U + '/', { width: W, height: H });
    await b.sleep(1500);
    const sel = '.logo-btn[data-brand]';
    const info = await b.ev(`(()=>{const l=[...document.querySelectorAll('${sel}')];return {n:l.length,tags:[...new Set(l.map(x=>x.tagName))],first:l[0].outerHTML.slice(0,200),minH:Math.min(...l.map(x=>x.getBoundingClientRect().height)),minW:Math.min(...l.map(x=>x.getBoundingClientRect().width))}})()`);
    console.log(JSON.stringify(info));
    // a button-tile brand (no page) and a link-tile brand
    for (const kind of ['button', 'a']) {
      const slug = await b.ev(`(document.querySelector('${sel}'.replace('.logo-btn','${kind}.logo-btn'))||{dataset:{}}).dataset.brand||''`);
      if (!slug) { console.log('no', kind, 'tile'); continue; }
      await b.ev(`document.querySelector('[data-brand="${slug}"]').scrollIntoView({block:'center'});document.querySelector('[data-brand="${slug}"]').focus();true`);
      await key('Enter'); await b.sleep(1500);
      const s = await b.ev(`(()=>{const d=document.querySelector('dialog.bv');if(!d)return null;const t=document.getElementById('bv-title');const AX=d.querySelectorAll('a[href],button:not([disabled])');return {open:d.open,focus:document.activeElement.id||document.activeElement.className,title:t.textContent,lab:d.getAttribute('aria-labelledby'),n:AX.length,close:(()=>{const c=d.querySelector('.pv-close').getBoundingClientRect();return Math.round(c.width)+'x'+Math.round(c.height)})()}})()`);
      console.log(kind, slug, JSON.stringify(s));
      ok(s && s.open && s.focus === 'bv-title', kind + ' tile: dialog opens, focus on its title');
      // tab cycle
      const seq = [];
      for (let k = 0; k < 14; k++) { await tab(); const a = await active(); seq.push(a ? (a.cls || a.tag).slice(0, 18) + '|' + a.name.slice(0, 20) : 'null'); }
      console.log('cycle', seq.join(' > '));
      const outside = await b.ev(`!document.querySelector('dialog.bv').contains(document.activeElement)`);
      ok(!outside, kind + ': Tab stays inside dialog');
      await key('Escape'); await b.sleep(400);
      const back = await b.ev(`document.activeElement===document.querySelector('[data-brand="${slug}"]')`);
      ok(back, kind + ': Esc returns focus to the tile');
      // axtree
      if (kind === 'button') {
        await key('Enter'); await b.sleep(1200);
        const t = await ax((n) => ['dialog', 'heading', 'button'].includes(n.role?.value));
        console.log(JSON.stringify(t.slice(0, 8)));
        await b.ev(`document.querySelector('dialog.bv .pv-close').focus();true`); await key('Enter'); await b.sleep(300);
        ok(await b.ev(`document.activeElement===document.querySelector('[data-brand="${slug}"]')`), 'Close button returns focus to tile');
      }
    }
  }
};

sections.tour = async () => {
  for (const [W, H, reduce] of [[1280, 800, false], [390, 844, false], [1280, 800, true]]) {
    console.log('-- tour', W, 'reduce', reduce);
    await b.goto(U + '/tour.html', { width: W, height: H, reduce });
    await b.sleep(4500);
    const info = await b.ev(`(()=>{const q=s=>[...document.querySelectorAll(s)];const sz=e=>{const r=e.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)};return {mode:document.querySelector('[data-tour-mode]')?.dataset.tourMode,
      bld:q('.tour-seg input[name$="-b"]').map(i=>i.value+':'+sz(i.closest('label'))),phase:q('[data-tour-root] .tour-step').map(l=>sz(l)),views:q('[data-tour-root] .tour-views .tour-seg').map(sz),tools:q('[data-tour-root] .tour-tools button, [data-tour-root] .tour-pause').map(e=>(e.getAttribute('aria-label')||e.textContent.trim())+':'+sz(e)+(e.hidden?'(hidden)':'')),pn:q('[data-tour-root] .tour-prevnext button').map(e=>e.textContent.trim()+':'+sz(e)+':'+e.getAttribute('aria-disabled')),pressed:q('[aria-pressed]').map(e=>e.textContent.trim()+'='+e.getAttribute('aria-pressed'))}})()`);
    console.log(JSON.stringify(info, null, 0));
    // Tab sweep from top of page through the tour
    await b.ev(`document.querySelector('[data-tour-root]').scrollIntoView();true`);
    await b.ev(`document.activeElement.blur();document.querySelector('[data-tour-root]').previousElementSibling&&0;true`);
    await focusSel('.tour-buildings input:checked');
    const seq = [];
    for (let k = 0; k < 22; k++) { await tab(); const a = await active(); if (!a) break; seq.push((a.cls || a.tag).slice(0, 16) + '|' + a.name.slice(0, 22) + `|${a.w}x${a.h}` + (a.ol.startsWith('none') ? '|NOOUTLINE' : '')); }
    console.log('tab order after building radio:\n  ' + seq.join('\n  '));
    // radio arrows: building
    await focusSel('.tour-buildings input:checked'); const before = await b.ev(`document.querySelector('.tour-buildings input:checked').value`);
    await key('ArrowRight'); await b.sleep(1500);
    const afterB = await b.ev(`({v:document.querySelector('.tour-buildings input:checked').value,live:document.querySelector('.tour-live').textContent,focusedRadio:document.activeElement.type})`);
    console.log('building radio', before, '->', JSON.stringify(afterB));
    ok(afterB.v !== before, 'ArrowRight changes building');
    // phase radios
    await focusSel('[data-tour-root] .tour-step input:checked, [data-tour-root] .tour-step input'); 
    const p0 = await b.ev(`document.querySelector('[data-tour-root] .tour-step input:checked')?.value`);
    await key('ArrowRight'); await b.sleep(1200);
    const p1 = await b.ev(`({v:document.querySelector('[data-tour-root] .tour-step input:checked')?.value,live:document.querySelector('.tour-live').textContent,card:!document.querySelector('.tour-card').hidden})`);
    console.log('phase radio', p0, '->', JSON.stringify(p1));
    // orbit / walk
    const hasViews = await b.ev(`!!document.querySelector('[data-tour-root] .tour-views')`);
    if (hasViews) {
      await focusSel('[data-tour-root] .tour-views input:checked'); await key('ArrowRight'); await b.sleep(1200);
      const v = await b.ev(`({v:document.querySelector('[data-tour-root] .tour-views input:checked').value,padHidden:document.querySelector('.tour-pad').hidden,live:document.querySelector('.tour-live').textContent,hint:document.querySelector('.tour-hint').textContent})`);
      console.log('walk', JSON.stringify(v));
      ok(v.v === 'walk' && !v.padHidden, 'ArrowRight on view radios -> walk, pad shown');
      // pad button keyboard
      await focusSel('.tour-pad [data-move="f"]'); 
      const pos0 = await b.ev(`JSON.stringify(document.querySelector('[data-tour-root]').__tour._stage().camera.position)`);
      await key('Enter'); await key(' '); await b.sleep(500);
      const pos1 = await b.ev(`JSON.stringify(document.querySelector('[data-tour-root]').__tour._stage().camera.position)`);
      ok(pos0 !== pos1, 'pad Forward works with Enter/Space (camera moved)');
      // canvas keyboard
      await focusSel('.tour-canvas'); await key('ArrowUp'); await key('w'); await b.sleep(500);
      const pos2 = await b.ev(`JSON.stringify(document.querySelector('[data-tour-root]').__tour._stage().camera.position)`);
      ok(pos1 !== pos2, 'canvas arrow/W keys move camera in walk');
      await focusSel('[data-tour-root] .tour-views input[value=orbit]'); await b.ev(`document.querySelector('[data-tour-root] .tour-views input[value=orbit]').click();true`); await b.sleep(800);
      // orbit canvas keys
      await focusSel('.tour-canvas'); const o0 = await b.ev(`JSON.stringify(document.querySelector('[data-tour-root]').__tour._stage().camera.position)`);
      await key('ArrowLeft'); await b.sleep(800);
      const o1 = await b.ev(`JSON.stringify(document.querySelector('[data-tour-root]').__tour._stage().camera.position)`); ok(o0 !== o1, 'orbit: ArrowLeft turns model');
      // zoom + reset + pause
      for (const act of ['zoomin', 'zoomout', 'reset']) { await focusSel(`[data-tour-root] [data-act="${act}"]`); const z0 = await b.ev(`document.querySelector('[data-tour-root]').__tour._stage().camera.position.length()`); await key('Enter'); await b.sleep(900); const z1 = await b.ev(`document.querySelector('[data-tour-root]').__tour._stage().camera.position.length()`); console.log(act, z0, '->', z1); }
    }
    const pauseVis = await b.ev(`(()=>{const p=document.querySelector('[data-tour-root] .tour-pause');return p&&!p.hidden})()`);
    console.log('pause visible', pauseVis);
    if (pauseVis) {
      await focusSel('[data-tour-root] .tour-pause'); await key('Enter'); await b.sleep(300);
      console.log('pause after', await b.ev(`document.querySelector('[data-tour-root] .tour-pause').outerHTML.replace(/<svg.*?<[/]svg>/,'').slice(0,200)`), 'focus kept', await b.ev(`document.activeElement.classList.contains('tour-pause')`));
    }
    const tree = await ax((n) => ['radiogroup', 'group', 'button', 'radio', 'img'].includes(n.role?.value) && /tour|Phase|Building|View|Zoom|Pause|Resume|Reset|Orbit|Walk|3D model|Play|Previous|Next/i.test(n.name?.value || ''));
    console.log(tree.slice(0, 40).map((n) => `${n.role}:${n.name}${n.props.checked ? '[checked]' : ''}${n.props.pressed ? '[pressed=' + n.props.pressed + ']' : ''}${n.props.disabled ? '[disabled]' : ''}`).join('\n'));
    console.log('logs', b.logs.splice(0));
  }
};

sections.hot = async () => {
  await b.goto(U + '/tour.html', { width: 1280, height: 800 });
  await b.sleep(4500);
  const radios = await ax((n) => n.role?.value === 'radio');
  console.log(radios.map((r) => r.name).join(' | '));
  await b.ev(`document.querySelector('[data-tour-root]').scrollIntoView();document.querySelector('[data-tour-root] .tour-step input[value="7"]').click();true`); await b.sleep(16000);
  console.log(await b.ev(`JSON.stringify([document.querySelector('[data-tour-root]').__tour.getState(), document.querySelector('.tour-hotspots').children.length, document.querySelector('.tour-hotspots').outerHTML.slice(0,300)])`));
  const hs = await b.ev(`[...document.querySelectorAll('.tour-hotspots button')].map(h=>{const r=h.getBoundingClientRect();return {t:h.textContent.trim()||h.getAttribute('aria-label'),hid:h.hidden,sz:Math.round(r.width)+'x'+Math.round(r.height),exp:h.getAttribute('aria-expanded')}})`);
  console.log(JSON.stringify(hs));
  const idx = hs.findIndex((h) => !h.hid);
  if (idx < 0) return ok(false, 'no hotspot');
  await b.ev(`document.querySelectorAll('.tour-hotspots button')[${idx}].focus();true`);
  await key('Enter'); await b.sleep(500);
  console.log('card', await b.ev(`({hidden:document.querySelector('.tour-card').hidden,focus:document.activeElement.className,x:(()=>{const r=document.querySelector('.tour-card-x').getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)})()})`));
  await tab(); console.log('tab ->', JSON.stringify(await active()));
  await tab(); console.log('tab ->', JSON.stringify(await active()));
  await key('Escape'); await b.sleep(300);
  ok(await b.ev(`document.activeElement===document.querySelectorAll('.tour-hotspots button')[${idx}] && document.querySelector('.tour-card').hidden`), 'Esc closes card, focus back to hotspot');
};

sections.season = async () => {
  for (const W of [1280, 390]) {
    console.log('-- colours panel / season', W);
    await b.goto(U + '/', { width: W, height: 844 });
    await b.sleep(1500);
    const opener = W > 900 ? '.site-head [data-colors-open]' : '[data-colors-open]';
    const vis = await b.ev(`[...document.querySelectorAll('[data-colors-open]')].map(e=>({t:(e.getAttribute('aria-label')||e.textContent).trim().slice(0,30),v:!!e.offsetParent,r:Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)}))`);
    console.log(JSON.stringify(vis));
    await b.ev(`[...document.querySelectorAll('[data-colors-open]')].find(e=>e.offsetParent).focus();true`);
    await key('Enter'); await b.sleep(500);
    console.log('opened; focus', JSON.stringify(await active()), 'expanded', await b.ev(`document.querySelector('[data-colors-open]').getAttribute('aria-expanded')`));
    const seasonBtns = await b.ev(`[...document.querySelectorAll('[data-season-set]')].filter(b=>b.offsetParent).map(b=>{const r=b.getBoundingClientRect();return b.textContent+':'+Math.round(r.width)+'x'+Math.round(r.height)+':'+b.getAttribute('aria-checked')+':tab'+b.tabIndex})`);
    console.log(seasonBtns.join(' '));
    await b.ev(`[...document.querySelectorAll('[data-season-set]')].find(b=>b.offsetParent&&b.getAttribute('aria-checked')==='true').focus();true`);
    await key('ArrowRight'); await b.sleep(300);
    let s = await b.ev(`({season:document.documentElement.dataset.season,ck:[...document.querySelectorAll('[data-season-set]')].filter(b=>b.offsetParent).map(b=>b.getAttribute('aria-checked')).join(','),focus:document.activeElement.textContent,open:!document.getElementById('colors-panel').hidden})`);
    console.log('ArrowRight ->', JSON.stringify(s)); ok(s.season === 'snow' && s.open, 'ArrowRight picks Snow, panel stays open');
    await key(' '); await key('ArrowDown'); await b.sleep(300);
    s = await b.ev(`document.documentElement.dataset.season`); ok(s === 'christmas', 'ArrowDown -> christmas');
    await key('ArrowRight'); await b.sleep(300);
    s = await b.ev(`document.documentElement.dataset.season`); ok(s === 'normal', 'wraps to normal');
    // Tab stops through season group
    await tab(); const a1 = await active(); console.log('tab from season ->', a1 && (a1.cls || a1.tag) + '|' + a1.name);
    await b.ev(`document.querySelector('#colors-panel input')&&document.getElementById('colors-panel').hidden&&document.querySelector('[data-colors-open]').click();true`); await b.sleep(300);
    // Esc
    await b.ev(`document.querySelector('#colors-panel input').focus();true`); await key('Escape'); await b.sleep(300);
    console.log('after Esc: panel hidden', await b.ev(`document.getElementById('colors-panel').hidden`), 'focus', JSON.stringify(await active()));
    ok(await b.ev(`document.getElementById('colors-panel').hidden`), 'Esc closes panel');
    ok(await b.ev(`document.activeElement.hasAttribute('data-colors-open')`), 'focus returns to opener');
    const tree = await ax((n) => /season/i.test(n.name?.value || '') || ['radiogroup'].includes(n.role?.value));
    console.log(JSON.stringify(tree));
    await b.ev(`localStorage.clear();true`);
  }
};

sections.faq = async () => {
  for (const page of ['/facility-maintenance.html', '/commercial-construction.html']) {
    await b.goto(U + page, { width: 1280, height: 800 });
    await b.sleep(800);
    const n = await b.ev(`document.querySelectorAll('details.faq').length`);
    console.log(page, 'faqs', n);
    await b.ev(`document.querySelector('details.faq summary').scrollIntoView({block:'center'});document.querySelector('details.faq summary').focus();true`);
    console.log('summary', JSON.stringify(await active()));
    await key('Enter'); await b.sleep(200);
    ok(await b.ev(`document.querySelector('details.faq').open`), page + ' Enter opens');
    await key(' '); await b.sleep(200);
    ok(!(await b.ev(`document.querySelector('details.faq').open`)), page + ' Space closes');
    await key(' '); await tab(); const a = await active(); console.log('next stop', JSON.stringify(a && a.name));
    const t = await ax((n) => n.name?.value && /emergency/i.test(n.name.value) && n.role?.value === 'DisclosureTriangle');
    console.log(JSON.stringify(t.slice(0, 2)));
    const cs = await b.ev(`(()=>{const s=document.querySelector('details.faq summary');s.focus();const c=getComputedStyle(s);return c.outlineStyle+' '+c.outlineWidth+' '+c.outlineOffset})()`);
    console.log('summary outline', cs);
  }
};
sections.form = async () => {
  for (const [page, W] of [['/request-service.html', 1280], ['/request-service.html', 390], ['/request-a-bid.html', 1280], ['/careers.html', 1280]]) {
    console.log('-- ', page, W);
    await b.goto(U + page, { width: W, height: 844 });
    await b.sleep(800);
    const f = await b.ev(`(()=>{const f=document.querySelector('form[data-form]')||document.querySelector('form');return f?f.id+'|'+f.dataset.form:'none'})()`);
    console.log('form', f);
    await b.ev(`const f=document.querySelector('form[data-form]')||document.querySelector('form#form');f.scrollIntoView();true`);
    // submit via keyboard: focus a submit-ish button and press Enter
    const btn = await b.ev(`(()=>{const f=document.querySelector('form[data-form]');const bt=[...f.querySelectorAll('button')].find(x=>x.offsetParent&&(x.type==='submit'||/next|send|submit/i.test(x.textContent)));if(!bt)return null;bt.focus();return bt.textContent.trim()})()`);
    console.log('button', btn);
    await key('Enter'); await b.sleep(500);
    const s = await b.ev(`(()=>{const sm=document.querySelector('.err-summary');const links=[...sm.querySelectorAll('a')];return {hidden:sm.hidden,role:sm.getAttribute('role'),focus:document.activeElement.className,title:sm.querySelector('.err-title').textContent,n:links.length,first:links[0]&&links[0].textContent,sz:links[0]&&Math.round(links[0].getBoundingClientRect().height),invalid:document.querySelectorAll('[aria-invalid="true"]').length}})()`);
    console.log(JSON.stringify(s));
    ok(!s.hidden && s.n > 0, 'summary shown with links');
    ok(/err-title/.test(s.focus), 'focus moves to summary title');
    await tab(); const a = await active(); console.log('tab ->', a && a.name);
    await key('Enter'); await b.sleep(300);
    const fl = await b.ev(`({tag:document.activeElement.tagName,id:document.activeElement.id,desc:document.activeElement.getAttribute('aria-describedby'),invalid:document.activeElement.getAttribute('aria-invalid')})`);
    console.log('after link', JSON.stringify(fl));
    ok(fl.invalid === 'true' || fl.tag !== 'A', 'link moves focus to the invalid field');
    const tree = await ax((n) => n.properties?.some((p) => p.name === 'invalid' && p.value?.value === 'true'));
    console.log(JSON.stringify(tree.slice(0, 2)));
    const live = await ax((n) => n.properties?.some((p) => p.name === 'live'));
    console.log('live nodes', JSON.stringify(live.map((l) => [l.role, l.name, l.props.live]).slice(0, 8)));
  }
};
await (async () => { for (const n of Object.keys(sections)) if (want(n)) { console.log('\n== ' + n); try { await sections[n](); } catch (e) { ok(false, n + ' threw ' + e.message); } } })();
await b.close();
console.log(fails ? `\n${fails} FAIL` : '\nall ok'); process.exit(fails ? 1 : 0);
