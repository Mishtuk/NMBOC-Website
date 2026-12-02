const PAL=process.argv[2]||'./pal.mjs';const {P}=await import(PAL);
const L=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const cr=(a,b)=>{const x=L(a),y=L(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const pairs=[['text','bg'],['text','bg2'],['muted','bg'],['muted','bg2'],['accent','bg'],['accent','bg2'],['accent','surface'],['accentInk','accent'],['bandText','band'],['bandAccent','band'],['bandAccentInk','bandAccent'],['signal','bg'],['signal','surface']];
let bad=0;
for(const [k,p] of Object.entries(P)) for(const m of ['light','dark']){const s=p[m];const r=pairs.filter(([a])=>s[a]).map(([a,b])=>{const v=cr(s[a],s[b]);if(v<4.5)bad++;return `${a}/${b} ${v.toFixed(1)}${v<4.5?' FAIL':''}`});console.log(k,m,'min',Math.min(...pairs.filter(([a])=>s[a]).map(([a,b])=>cr(s[a],s[b]))).toFixed(2), r.filter(x=>x.includes('FAIL')).join(' '))}
console.log('fails',bad);
