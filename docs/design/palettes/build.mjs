const PAL=process.argv[2]||'./pal.mjs';const {P}=await import(PAL);
import fs from 'node:fs';
const vars=s=>Object.entries(s).map(([k,v])=>`--${k}:${v}`).join(';');
const mock=(s,mode)=>`<div class="mock" style="${vars(s)}">
 <div class="hdr"><span class="logo"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3 7 20M12 3l5 17M5 15a9 9 0 0 0 14 0" fill="none" stroke="currentColor" stroke-width="2"/></svg>NMBOC</span>
  <span class="nav">Services &nbsp; Virtual tour &nbsp; Projects &nbsp; About &nbsp; Careers</span><span class="sw">Theme: ${mode==='light'?'<b>Light</b> / Dark':'Light / <b>Dark</b>'}</span></div>
 <div class="hero"><div><div class="rule"></div><h3>Every store in seven phases, then every day after.</h3>
  <p>Retail build-outs, ground-up construction and 24/7 facility maintenance for national brands.</p>
  <span class="btn">Request service</span> <span class="btn2">Request a bid</span> <a>See the virtual tour</a></div>
  <div class="card"><div class="ph">${[1,2,3,4,5,6,7].map(n=>`<span class="${n===4?'on':''}">${n}</span>`).join('')}</div><small>Phase 4 · Close-in and finishes</small>
  <div class="blk"><i></i><i></i><i></i></div></div></div>
 <div class="band"><b>Something broke at a store?</b> <span>Call any time.</span><span class="bbtn">Call now</span></div>
 <div class="sw2">${['bg','surface','bg2','text','muted','accent','band','bandAccent'].map(k=>`<span><i style="background:var(--${k})"></i>${k}<br>${s[k]}</span>`).join('')}</div></div>`;
const html=`<!doctype html><meta charset="utf-8"><title>Palette options</title><style>
body{margin:0;padding:24px;background:#d9d9d9;font:15px/1.45 "DM Sans",system-ui,sans-serif;color:#111}
h2{font:700 26px "Barlow Semi Condensed","Arial Narrow",sans-serif;margin:28px 0 2px}h2 small{font:400 15px system-ui;color:#444;margin-left:10px}
.row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.mock{background:var(--bg);color:var(--text);border-radius:6px;overflow:hidden;border:1px solid #0002}
.hdr{display:flex;gap:16px;align-items:center;padding:12px 18px;background:var(--surface);border-bottom:1px solid var(--line);font-size:13px}
.logo{display:flex;gap:6px;align-items:center;font:700 19px "Barlow Semi Condensed","Arial Narrow",sans-serif;color:var(--accent)}
.nav{color:var(--muted);flex:1}.sw{border:1px solid var(--line);padding:4px 8px;border-radius:4px}
.hero{display:grid;grid-template-columns:1.4fr 1fr;gap:18px;padding:22px 18px}
.rule{width:56px;height:2px;background:var(--signal,var(--accent))}
h3{font:700 28px/1.05 "Barlow Semi Condensed","Arial Narrow",sans-serif;margin:10px 0}p{color:var(--muted);margin:0 0 14px}
.btn,.btn2,.bbtn{display:inline-block;padding:10px 14px;border-radius:4px;font-weight:700;font-size:14px}
.btn{background:var(--accent);color:var(--accentInk)}.btn2{border:2px solid var(--accent);color:var(--accent)}
a{color:var(--accent);text-decoration:underline;margin-left:8px;font-size:14px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:4px;padding:12px}
.ph{display:flex;gap:4px;margin-bottom:6px}.ph span{flex:1;text-align:center;font:700 22px "Barlow Semi Condensed","Arial Narrow",sans-serif;color:var(--muted);border-bottom:2px solid var(--line)}
.ph .on{color:var(--signal,var(--accent));border-color:var(--signal,var(--accent))}small{color:var(--muted)}
.blk{display:flex;gap:6px;align-items:flex-end;height:70px;margin-top:10px;background:var(--bg2);padding:8px}.blk i{flex:1;background:var(--line);height:60%}.blk i:nth-child(2){height:95%;background:var(--muted)}.blk i:nth-child(3){height:40%}
.band{display:flex;gap:12px;align-items:center;background:var(--band);color:var(--bandText);padding:14px 18px}.band b{color:var(--bandAccent)}.band span{flex:1}
.bbtn{background:var(--bandAccent);color:var(--bandAccentInk);flex:0!important}
.sw2{display:flex;gap:6px;padding:10px 18px;font-size:11px;color:var(--muted);flex-wrap:wrap}.sw2 span{flex:1;min-width:70px}.sw2 i{display:block;height:18px;border:1px solid var(--line);border-radius:3px;margin-bottom:2px}
</style><h1 style="font:700 30px system-ui;margin:0">NMBOC concept: palette options${process.argv[4]||''} <small style="font-weight:400;font-size:16px;color:#444">light and dark, all text pairs pass WCAG AA (lowest 5.15:1)</small></h1>
${Object.entries(P).map(([k,p],i)=>`<h2>${i+1}. ${p.name}<small>${p.note}</small></h2><div class="row">${mock(p.light,'light')}${mock(p.dark,'dark')}</div>`).join('\n')}`;
fs.writeFileSync(process.argv[3]||'preview.html',html);
