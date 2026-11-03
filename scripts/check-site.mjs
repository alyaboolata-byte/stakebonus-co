import fs from 'node:fs/promises';
import path from 'node:path';

const root=path.resolve(import.meta.dirname,'..');
const dist=path.join(root,'dist');
const files=[];
async function walk(dir){for(const entry of await fs.readdir(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);entry.isDirectory()?await walk(p):files.push(p)}}
await walk(dist);

const html=files.filter(f=>f.endsWith('.html'));
if(html.length!==1232) throw new Error(`Expected 1232 HTML files (1230 indexable + 2 utility), found ${html.length}`);
const indexable=html.filter(file=>file.endsWith(`${path.sep}index.html`));
if(indexable.length!==1230) throw new Error(`Expected 1230 indexable HTML files, found ${indexable.length}`);
const publicPaths=new Set(files.map(file=>'/'+path.relative(dist,file).split(path.sep).join('/')));
const forbidden=['😀','🎰','🚀','независимый гид','обзорный портал','This page answers a distinct search intent','undefined'];
const englishLeak=/\b(?:casino lobby|welcome offer|first crypto deposit|wagering requirement|eligible games|bonus balance|wallet address|blockchain confirmations|withdrawal fee|table games|game providers|bet limits|demo mode|secure login|account access|supported crypto|password reset|session security|mobile website|weekly bonus|monthly bonus|settlement rules|network fee|sportsbook overview|prematch markets|online slots|offer overview|how to activate|deposit sequence|common mistakes)\b/i;
const locales=['ru','pl','en','pt','uk','hi','uz','kk','tg','de','it','es','tr','az','hy','ro-md','fr'];
const partnerUrl='https://get-fastpromo.com/l/6ae0de7bddd4c69b1605a582?sub_id={sub_id_1}&click_id={click_id}';
const crossbrandUrl='https://get-fastpromo.com/l/6ae0bbe14e6eb0f42f0e9792?sub_id={sub_id_1}&click_id={click_id}';
const metrics=source=>{
  const main=source.match(/<main>[\s\S]*?<\/main>/)?.[0]||'';
  const plain=main.replace(/<script[\s\S]*?<\/script>/g,' ').replace(/<[^>]+>/g,' ').replace(/&[^;]+;/g,' ');
  return {words:(plain.match(/[\p{L}\p{N}]+/gu)||[]).length,h2:(main.match(/<h2/g)||[]).length,h3:(main.match(/<h3/g)||[]).length,tables:(main.match(/<table/g)||[]).length,lists:(main.match(/<(?:ul|ol)[ >]/g)||[]).length,faq:(main.match(/<details/g)||[]).length,images:(main.match(/<img/g)||[]).length,links:(main.match(/<a\b/g)||[]).length};
};
const tokenSet=text=>new Set((text.match(/<main>[\s\S]*?<\/main>/)?.[0]||'').replace(/<[^>]+>/g,' ').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]);
const jaccard=(a,b)=>{let overlap=0;for(const token of a)if(b.has(token))overlap++;return overlap/(a.size+b.size-overlap)};

for(const file of indexable){
  const source=await fs.readFile(file,'utf8');
  for(const word of forbidden) if(source.includes(word)) throw new Error(`${word} in ${file}`);
  if(source.includes('/assets/editorial/')||source.includes('section-visual')) throw new Error(`Generic editorial artwork found in ${file}`);
  if(/class="(?:index|card-no)"/.test(source)) throw new Error(`Decorative numbering found in ${file}`);
  if(/<nav class="toc"[\s\S]*?<ol>/.test(source)) throw new Error(`Numbered contents navigation found in ${file}`);
  if(file!==path.join(dist,'index.html')) for(const required of ['rel="canonical"','hreflang="x-default"','application/ld+json','og:image','twitter:card']) if(!source.includes(required)) throw new Error(`${required} missing in ${file}`);
  if(file!==path.join(dist,'index.html')&&!/\/en-(?:us|ca|au)\/index\.html$/.test(file)){
    const locale=path.relative(dist,file).split(path.sep)[0];
    const expectedPartner=['de','pl','it'].includes(locale)?crossbrandUrl:partnerUrl;
    const partnerLinks=source.split(expectedPartner).length-1;
    if(partnerLinks<7) throw new Error(`${file}: expected at least 7 partner CTA links, found ${partnerLinks}`);
    if(['de','pl','it'].includes(locale)&&source.includes(partnerUrl)) throw new Error(`${file}: legacy partner CTA remains in target GEO`);
    if(!source.includes('rel="sponsored nofollow noopener"')) throw new Error(`${file}: affiliate disclosure rel is missing`);
    if(source.includes('data-pending="true"')) throw new Error(`${file}: partner CTA is still marked pending`);
  }
  for(const match of source.matchAll(/href="([^"]+)"/g)){
    const href=match[1];
    if(!href.startsWith('/')||href.startsWith('//')) continue;
    const clean=href.split(/[?#]/)[0];
    const target=clean.endsWith('/')?`${clean}index.html`:clean;
    if(!publicPaths.has(target)) throw new Error(`${file}: broken internal link ${href}`);
  }
}

const banners=files.filter(f=>/assets\/banners\/.+-(hero|mobile|og)\.webp$/.test(f));
if(banners.length!==51) throw new Error(`Expected 51 localized banners, found ${banners.length}`);
for(const locale of locales) for(const mode of ['hero','mobile','og']){
  const file=path.join(dist,'assets','banners',`${locale}-${mode}.webp`);
  const stat=await fs.stat(file);
  if(stat.size<25000) throw new Error(`Banner is unexpectedly small: ${file}`);
}
const bannerSource=await fs.readFile(path.join(root,'scripts/render-banners.mjs'),'utf8');
if(!bannerSource.includes('stake-wordmark.png')||!bannerSource.includes('input: logo')) throw new Error('Banner generator must embed the Stake wordmark in every raster output');
const gameAssets=files.filter(f=>/assets\/games\/.+\.webp$/.test(f));
const providerAssets=files.filter(f=>/assets\/providers\/.+\.webp$/.test(f));
const cryptoIcons=files.filter(f=>/assets\/crypto\/.+\.webp$/.test(f));
if(gameAssets.length!==32) throw new Error(`Expected 32 official game covers, found ${gameAssets.length}`);
if(providerAssets.length!==24) throw new Error(`Expected 24 provider marks, found ${providerAssets.length}`);
if(cryptoIcons.length!==16) throw new Error(`Expected 16 crypto icons, found ${cryptoIcons.length}`);
if(files.some(f=>f.includes(`${path.sep}assets${path.sep}catalog${path.sep}`))) throw new Error('Legacy generated catalog artwork must not be shipped');

for(const locale of locales){
  const pages=html.filter(file=>file.includes(`/dist/${locale}/`));
  const expectedPages=locale==='it'?79:locale==='de'?80:locale==='pl'?74:71;
  if(pages.length!==expectedPages) throw new Error(`${locale}: expected ${expectedPages} pages, found ${pages.length}`);
  const titles=new Set(),descriptions=new Set(),headings=new Set(),sets=[];
  for(const file of pages){
    const source=await fs.readFile(file,'utf8');
    const isDetail=/\/(?:games|vip|sports)\/[^/]+\/index\.html$/.test(file);
    const isMoney=/(?:\/it\/(?:casino-non-aams|casino-senza-adm|casino-con-postepay|casino-con-paypal|casino-prelievo-veloce|casino-senza-documenti|bonus-senza-deposito|crypto-casino)|\/de\/(?:casino-ohne-oasis|casino-ohne-lugas|casino-schnelle-auszahlung|casino-mit-paypal)|\/pl\/(?:kasyno-blik|kasyno-szybka-wyplata|kasyno-bez-weryfikacji))\/index\.html$/.test(file);
    const isStake=/\/de\/(?:stake-eu|stake-eu-login|stake-cash|stake-eu-erfahrungen|stake-eu-bonus)\/index\.html$/.test(file);
    if(locale!=='en'&&englishLeak.test(source)) throw new Error(`${file}: untranslated English content fragment`);
    titles.add(source.match(/<title>(.*?)<\/title>/s)?.[1]);
    descriptions.add(source.match(/<meta name="description" content="(.*?)">/s)?.[1]);
    headings.add(source.match(/<h1>(.*?)<\/h1>/s)?.[1]);
    if(!isDetail) sets.push(tokenSet(source));
    const m=metrics(source),isHome=file===path.join(dist,locale,'index.html');
    if(isHome){
      if(m.words<3000||m.h2<16||m.h3<30||m.tables<4||m.lists<9||m.faq<12||m.images<78||m.links<100) throw new Error(`${locale} home below editorial floor: ${JSON.stringify(m)}`);
    }else if(isMoney){
      if(m.words<280||m.h2<7||m.h3<8||m.tables<1||m.lists<5||m.faq<5||m.images<2||m.links<18) throw new Error(`${file} below locale money-page floor: ${JSON.stringify(m)}`);
    }else if(isStake){
      if(m.words<400||m.h2<8||m.faq<5||m.images<2||m.links<15) throw new Error(`${file} below German Stake page floor: ${JSON.stringify(m)}`);
    }else if(isDetail){
      if(m.words<1250||m.h2<10||m.h3<18||m.tables<1||m.lists<12||m.faq<8||m.images<1||m.links<18) throw new Error(`${file} below detail-page floor: ${JSON.stringify(m)}`);
    }else if(m.words<1200||m.h2<10||m.h3<24||m.tables<1||m.lists<8||m.faq<12||m.images<2) throw new Error(`${file} below intent-page floor: ${JSON.stringify(m)}`);
    if((source.match(/hreflang=/g)||[]).length<((isMoney||isStake)?2:18)) throw new Error(`${file}: incomplete hreflang matrix`);
  }
  if(titles.size!==expectedPages||descriptions.size!==expectedPages||headings.size!==expectedPages) throw new Error(`${locale}: titles, descriptions and H1 must be unique`);
  const similarities=[];for(let i=0;i<sets.length;i++)for(let j=i+1;j<sets.length;j++)similarities.push(jaccard(sets[i],sets[j]));
  const average=similarities.reduce((sum,value)=>sum+value,0)/similarities.length;
  if(average>.88||Math.max(...similarities)>.96) throw new Error(`${locale}: page similarity too high (avg ${average.toFixed(3)}, max ${Math.max(...similarities).toFixed(3)})`);
}

const sitemap=await fs.readFile(path.join(dist,'sitemap.xml'),'utf8');
if((sitemap.match(/<url>/g)||[]).length!==1230||!/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap)) throw new Error('Sitemap URL count or lastmod is incorrect');

// Cross-page indexability and metadata integrity checks.
const sitemapLocs=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
if(new Set(sitemapLocs).size!==sitemapLocs.length) throw new Error('Duplicate sitemap loc URLs');
const seenCanonicals=new Set();
for(const file of indexable){
  const source=await fs.readFile(file,'utf8');
  const relative=path.relative(dist,file).split(path.sep).join('/');
  if(relative==='index.html') continue;
  const expected='https://stakebonus.co/'+relative.replace(/index\.html$/,'');
  const canonical=source.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if(canonical!==expected) throw new Error(`Unexpected canonical in ${relative}: ${canonical} (expected ${expected})`);
  if(seenCanonicals.has(canonical)) throw new Error(`Duplicate canonical: ${canonical}`);
  seenCanonicals.add(canonical);
  if(!sitemapLocs.includes(expected)) throw new Error(`Canonical missing from sitemap: ${expected}`);
  const headings=[...source.matchAll(/<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/g)];
  if(headings.length!==1) throw new Error(`Expected one H1 in ${relative}, got ${headings.length}`);
  const robots=source.match(/<meta name="robots" content="([^"]+)"/)?.[1]||'';
  if(/noindex/i.test(robots)) throw new Error(`Sitemap URL unexpectedly noindex: ${relative}`);
}
for(const loc of sitemapLocs) if(!seenCanonicals.has(loc)) throw new Error(`Sitemap URL without canonical HTML: ${loc}`);
console.log(`Validated ${html.length} HTML pages, 1230 indexable URLs, ${banners.length} branded localized banners, authentic catalog assets and all editorial depth floors`);
