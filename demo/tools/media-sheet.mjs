import sharp from '../node_modules/sharp/lib/index.js';
import fs from 'fs'; import crypto from 'crypto';
const D='downloads/media/nmboc/', idx=JSON.parse(fs.readFileSync(D+'index.json'));
fs.mkdirSync('.work',{recursive:true});
const seen=new Map(), rows=[];
for(const e of idx){ if(!fs.existsSync(D+e.file)) continue;
 const h=crypto.createHash('md5').update(fs.readFileSync(D+e.file)).digest('hex');
 if(seen.has(h)){continue} seen.set(h,e.file);
 const m=await sharp(D+e.file).metadata(); rows.push({...e,w:m.width,h:m.height});}
fs.writeFileSync('.work/media-list.json',JSON.stringify(rows,null,1));
const T=240,C=6,R=4,N=C*R;
for(let s=0;s*N<rows.length;s++){
 const part=rows.slice(s*N,(s+1)*N), comps=[];
 for(let i=0;i<part.length;i++){
  const b=await sharp(D+part[i].file).resize(T,T,{fit:'contain',background:'#222'}).toBuffer();
  const lab=Buffer.from(`<svg width="60" height="26"><rect width="60" height="26" fill="#000"/><text x="4" y="19" font-size="18" fill="#ff0" font-family="Arial">${s*N+i}</text></svg>`);
  comps.push({input:await sharp(b).composite([{input:lab,top:0,left:0}]).toBuffer(),left:(i%C)*T,top:Math.floor(i/C)*T});}
 await sharp({create:{width:T*C,height:T*R,channels:3,background:'#000'}}).composite(comps).jpeg({quality:70}).toFile(`.work/sheet-${s}.jpg`);
}
console.log(rows.length);
rows.forEach((r,i)=>console.log(i,r.file.slice(0,28),r.w+'x'+r.h,r.pages.join(','),(r.alt[0]||'').slice(0,40)));
