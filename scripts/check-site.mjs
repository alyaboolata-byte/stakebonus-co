import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..'); const dist=path.join(root,'dist');
const files=[]; async function walk(d){for(const e of await fs.readdir(d,{withFileTypes:true})){const p=path.join(d,e.name);e.isDirectory()?await walk(p):files.push(p)}} await walk(dist);
const html=files.filter(f=>f.endsWith('.html')); const expected=222;
if(html.length!==expected) throw new Error(`Expected ${expected} HTML files, found ${html.length}`);
const forbidden=['😀','🎰','🚀','независимый гид','обзорный портал'];
for(const file of html){const text=await fs.readFile(file,'utf8');for(const word of forbidden)if(text.includes(word))throw new Error(`${word} in ${file}`);for(const required of ['rel="canonical"','hreflang="x-default"','application/ld+json','og:image'])if(!text.includes(required)&&!file.endsWith('/dist/index.html'))throw new Error(`${required} missing in ${file}`)}
const banners=files.filter(f=>/assets\/banners\/.+-(hero|mobile|og)\.webp$/.test(f)); if(banners.length!==51)throw new Error(`Expected 51 banners, found ${banners.length}`);
console.log(`Validated ${html.length} HTML pages and ${banners.length} localized banners`);
