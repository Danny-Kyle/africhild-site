// Run after `next build`: node scripts/check-launch.mjs. Exits 1 if the export is not launch-ready.
import {readdirSync,readFileSync,statSync,existsSync} from 'node:fs'; import {join,extname} from 'node:path';
const walk=(d,ext)=>readdirSync(d).flatMap(f=>{const p=join(d,f);return statSync(p).isDirectory()?walk(p,ext):(!ext||ext.includes(extname(p).toLowerCase()))?[p]:[]});
const files=walk('out',['.html']); const errs=[]; const warns=[];
const bad=[['DRAFT for approval','unapproved draft banner'],['[approved reporting contact]','safeguarding placeholder'],['[Add registration','organisation info placeholder'],['api.web3forms','third-party form'],['fonts.googleapis','third-party fonts']];
for(const f of files){const h=readFileSync(f,'utf8');
  for(const [k,m] of bad)if(h.includes(k))errs.push(`${f}: ${m}`);
  for(const m of new Set(h.match(/\/media\/[A-Za-z0-9._\/-]+\.(?:mp4|webm|webp|jpe?g|png|vtt)/g)||[]))if(!existsSync('out'+m))errs.push(`${f}: missing media file ${m}`);
  for(const t of h.match(/<video\b[^>]*>/g)||[])if(!t.includes('poster='))errs.push(`${f}: a video has no poster image`);}
const c=readFileSync('out/contact/index.html','utf8');
if(!/href="mailto:[^"?]+@[^"?]+/.test(c))errs.push('contact: no email address configured');
const w=c.match(/wa\.me\/(\d+)/); if(w&&!/^\d{10,15}$/.test(w[1]))errs.push('contact: WhatsApp number must be 10-15 digits, international format');
if(!w)warns.push('contact: no WhatsApp number (ignore if intentional)');
if(existsSync('public/media'))for(const p of walk('public/media')){const mb=statSync(p).size/1048576,e=extname(p).toLowerCase();
  if(mb>50)errs.push(`${p}: ${mb.toFixed(0)} MB is over 50 MB (GitHub warns at 50 MB and blocks at 100 MB). Compress it, see MEDIA.md`);
  else if(['.webp','.jpg','.jpeg','.png'].includes(e)&&mb>0.6)errs.push(`${p}: image is ${mb.toFixed(1)} MB. Run npm run media:images`);
  else if(/hero[^\/]*\.mp4$/.test(p)&&mb>8)warns.push(`${p}: ${mb.toFixed(1)} MB. Background videos should stay under about 5 MB`);}
try{for(const g of JSON.parse(readFileSync('lib/gallery.json','utf8')))if(!(g.alt||'').trim())errs.push(`gallery: missing alt text for ${g.src}`)}catch{}
for(const x of warns)console.log('WARN '+x);
console.log(errs.length?errs.map(e=>'FAIL '+e).join('\n'):'OK: launch checks passed');process.exit(errs.length?1:0);
