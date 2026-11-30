// Usage: put original photos in media-originals/photos/ (never committed), then run: npm run media:images
import sharp from 'sharp'; import {readdirSync,mkdirSync,existsSync,readFileSync,writeFileSync,rmSync} from 'node:fs'; import {join,parse} from 'node:path';
const IN='media-originals/photos',OUT='public/media/gallery',JSONF='lib/gallery.json',W=1400,Q=74;
if(!existsSync(IN)){console.error(`Create ${IN}/ and put your original photos in it first.`);process.exit(1);}
sharp.cache(false); sharp.concurrency(2);
const alts=Object.fromEntries((existsSync(JSONF)?JSON.parse(readFileSync(JSONF,'utf8')):[]).map(o=>[o.orig,o.alt]));
const all=readdirSync(IN).sort(); const files=all.filter(f=>/\.(jpe?g|png|webp|tiff?)$/i.test(f));
for(const f of all.filter(f=>!files.includes(f)))console.log(`SKIPPED ${f} (unsupported type; export HEIC photos as JPEG first)`);
rmSync(OUT,{recursive:true,force:true}); mkdirSync(OUT,{recursive:true});
const out=[]; let i=0;
for(const f of files){i++;
  const slug=parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'photo';
  const name=`${String(i).padStart(2,'0')}-${slug}.webp`;
  // rotate() applies the camera's orientation; metadata (including GPS location) is dropped by default.
  const info=await sharp(join(IN,f),{sequentialRead:true}).rotate().resize({width:W,withoutEnlargement:true}).webp({quality:Q}).toFile(join(OUT,name));
  out.push({src:`/media/gallery/${name}`,w:info.width,h:info.height,alt:alts[f]||'',orig:f});
  console.log(`${f} -> ${name}  ${(info.size/1024).toFixed(0)} KB`);
}
writeFileSync(JSONF,JSON.stringify(out,null,2)+'\n');
const n=out.filter(o=>!o.alt).length;
console.log(`\n${out.length} photo(s) written.`+(n?` Now add alt text for ${n} photo(s) in ${JSONF}; the launch check fails until each has one.`:''));
