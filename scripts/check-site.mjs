import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..'); const dist=path.join(root,'dist');
const files=[]; async function walk(d){for(const e of await fs.readdir(d,{withFileTypes:true})){const p=path.join(d,e.name);e.isDirectory()?await walk(p):files.push(p)}} await walk(dist);
const html=files.filter(f=>f.endsWith('.html')); const expected=222;
if(html.length!==expected) throw new Error(`Expected ${expected} HTML files, found ${html.length}`);
const forbidden=['😀','🎰','🚀','независимый гид','обзорный портал'];
for(const file of html){const text=await fs.readFile(file,'utf8');for(const word of forbidden)if(text.includes(word))throw new Error(`${word} in ${file}`);for(const required of ['rel="canonical"','hreflang="x-default"','application/ld+json','og:image'])if(!text.includes(required)&&!file.endsWith('/dist/index.html'))throw new Error(`${required} missing in ${file}`)}
const banners=files.filter(f=>/assets\/banners\/.+-(hero|mobile|og)\.webp$/.test(f)); if(banners.length!==51)throw new Error(`Expected 51 banners, found ${banners.length}`);
const locales=['ru','pl','en','pt','uk','hi','uz','kk','tg','de','it','es','tr','az','hy','ro-md','fr'];
const tokenSet=text=>new Set((text.match(/<main>[\s\S]*?<\/main>/)?.[0]||'').replace(/<[^>]+>/g,' ').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]);
const jaccard=(a,b)=>{let overlap=0;for(const token of a)if(b.has(token))overlap++;return overlap/(a.size+b.size-overlap)};
for(const locale of locales){
  const pages=html.filter(file=>file.includes(`/dist/${locale}/`));
  const titles=new Set(),descriptions=new Set(),headings=new Set(),sets=[];
  for(const file of pages){const source=await fs.readFile(file,'utf8');titles.add(source.match(/<title>(.*?)<\/title>/s)?.[1]);descriptions.add(source.match(/<meta name="description" content="(.*?)">/s)?.[1]);headings.add(source.match(/<h1>(.*?)<\/h1>/s)?.[1]);sets.push(tokenSet(source))}
  if(titles.size!==13||descriptions.size!==13||headings.size!==13)throw new Error(`${locale}: titles, descriptions and H1 must be unique on all 13 intent pages`);
  const similarities=[];for(let i=0;i<sets.length;i++)for(let j=i+1;j<sets.length;j++)similarities.push(jaccard(sets[i],sets[j]));
  const average=similarities.reduce((sum,value)=>sum+value,0)/similarities.length;
  if(average>.83||Math.max(...similarities)>.93)throw new Error(`${locale}: intent-page similarity too high (avg ${average.toFixed(3)}, max ${Math.max(...similarities).toFixed(3)})`);
}
console.log(`Validated ${html.length} HTML pages and ${banners.length} localized banners`);
