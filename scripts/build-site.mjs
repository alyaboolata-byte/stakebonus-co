import fs from 'node:fs/promises';
import path from 'node:path';
import { site, languages, localizedFacts } from '../src/site-data.mjs';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const publicDir = path.join(root, 'public');
const esc = (v='') => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pageMap = Object.fromEntries(site.pages.map((p,i)=>[p[0],{slug:p[1],index:i}]));

const faqText = {
  ru:['Как работает бонус 500%?','Какие криптовалюты можно использовать?','Где проверить условия и лимиты?'], pl:['Jak działa bonus 500%?','Których kryptowalut można użyć?','Gdzie sprawdzić warunki i limity?'], en:['How does the 500% bonus work?','Which cryptocurrencies can be used?','Where can I check terms and limits?'], pt:['Como funciona o bônus de 500%?','Quais criptomoedas podem ser usadas?','Onde verificar condições e limites?'], uk:['Як працює бонус 500%?','Які криптовалюти можна використовувати?','Де перевірити умови та ліміти?'], hi:['500% बोनस कैसे काम करता है?','कौन-सी क्रिप्टोकरेंसी इस्तेमाल की जा सकती हैं?','नियम और सीमाएं कहां देखें?'], uz:['500% bonus qanday ishlaydi?','Qaysi kriptovalyutalardan foydalanish mumkin?','Shartlar va limitlar qayerda tekshiriladi?'], kk:['500% бонус қалай жұмыс істейді?','Қандай криптовалюталарды қолдануға болады?','Шарттар мен лимиттерді қайдан көруге болады?'], tg:['Бонуси 500% чӣ гуна кор мекунад?','Кадом криптовалютаро истифода бурдан мумкин аст?','Шартҳо ва маҳдудиятҳоро дар куҷо дидан мумкин?'], de:['Wie funktioniert der 500-%-Bonus?','Welche Kryptowährungen können genutzt werden?','Wo stehen Bedingungen und Limits?'], it:['Come funziona il bonus del 500%?','Quali criptovalute si possono usare?','Dove si verificano condizioni e limiti?'], es:['¿Cómo funciona el bono del 500%?','¿Qué criptomonedas se pueden usar?','¿Dónde se consultan condiciones y límites?'], tr:['%500 bonus nasıl çalışır?','Hangi kripto paralar kullanılabilir?','Koşullar ve limitler nerede kontrol edilir?'], az:['500% bonus necə işləyir?','Hansı kriptovalyutalardan istifadə etmək olar?','Şərtlər və limitlər harada yoxlanılır?'], hy:['Ինչպե՞ս է գործում 500% բոնուսը։','Ո՞ր կրիպտոարժույթները կարելի է օգտագործել։','Որտե՞ղ ստուգել պայմաններն ու սահմանաչափերը։'], 'ro-md':['Cum funcționează bonusul de 500%?','Ce criptomonede pot fi folosite?','Unde se verifică termenii și limitele?'], fr:['Comment fonctionne le bonus de 500 % ?','Quelles cryptomonnaies peuvent être utilisées ?','Où vérifier les conditions et les limites ?']
};

const stepText = {
  ru:['Создать аккаунт','Выбрать криптовалюту','Сделать первый депозит'], pl:['Utwórz konto','Wybierz kryptowalutę','Wykonaj pierwszy depozyt'], en:['Create an account','Choose cryptocurrency','Make the first deposit'], pt:['Criar uma conta','Escolher a criptomoeda','Fazer o primeiro depósito'], uk:['Створити акаунт','Вибрати криптовалюту','Зробити перший депозит'], hi:['खाता बनाएं','क्रिप्टोकरेंसी चुनें','पहली जमा करें'], uz:['Akkaunt yarating','Kriptovalyutani tanlang','Birinchi depozitni qiling'], kk:['Аккаунт ашыңыз','Криптовалютаны таңдаңыз','Алғашқы депозитті жасаңыз'], tg:['Ҳисоб созед','Криптовалютаро интихоб кунед','Аввалин депозитро гузоред'], de:['Konto erstellen','Kryptowährung wählen','Erste Einzahlung durchführen'], it:['Crea un conto','Scegli la criptovaluta','Effettua il primo deposito'], es:['Crear una cuenta','Elegir criptomoneda','Hacer el primer depósito'], tr:['Hesap oluştur','Kripto parayı seç','İlk yatırımı yap'], az:['Hesab yarat','Kriptovalyutanı seç','İlk depoziti et'], hy:['Ստեղծել հաշիվ','Ընտրել կրիպտոարժույթը','Կատարել առաջին ավանդը'], 'ro-md':['Creează contul','Alege criptomoneda','Fă prima depunere'], fr:['Créer un compte','Choisir la cryptomonnaie','Effectuer le premier dépôt']
};

const uiText = {
  ru: {menu:'Меню', games:'Stake Originals, слоты и live casino', ticker:['STAKE CASINO','500%','КРИПТО','STAKE ORIGINALS','LIVE CASINO','VIP']},
  pl: {menu:'Menu', games:'Stake Originals, automaty i kasyno na żywo', ticker:['STAKE CASINO','500%','KRYPTO','STAKE ORIGINALS','KASYNO NA ŻYWO','VIP']},
  en: {menu:'Menu', games:'Stake Originals, Slots & Live Casino', ticker:['STAKE CASINO','500%','CRYPTO','STAKE ORIGINALS','LIVE CASINO','VIP']},
  pt: {menu:'Menu', games:'Stake Originals, slots e cassino ao vivo', ticker:['STAKE CASINO','500%','CRIPTO','STAKE ORIGINALS','CASSINO AO VIVO','VIP']},
  uk: {menu:'Меню', games:'Stake Originals, слоти та live casino', ticker:['STAKE CASINO','500%','КРИПТО','STAKE ORIGINALS','LIVE CASINO','VIP']},
  hi: {menu:'मेनू', games:'Stake Originals, स्लॉट्स और लाइव कैसीनो', ticker:['STAKE CASINO','500%','क्रिप्टो','STAKE ORIGINALS','लाइव कैसीनो','VIP']},
  uz: {menu:'Menyu', games:'Stake Originals, slotlar va jonli kazino', ticker:['STAKE CASINO','500%','KRIPTO','STAKE ORIGINALS','JONLI KAZINO','VIP']},
  kk: {menu:'Мәзір', games:'Stake Originals, слоттар және тірі казино', ticker:['STAKE CASINO','500%','КРИПТО','STAKE ORIGINALS','ТІРІ КАЗИНО','VIP']},
  tg: {menu:'Меню', games:'Stake Originals, слотҳо ва казинои зинда', ticker:['STAKE CASINO','500%','КРИПТО','STAKE ORIGINALS','КАЗИНОИ ЗИНДА','VIP']},
  de: {menu:'Menü', games:'Stake Originals, Slots und Live Casino', ticker:['STAKE CASINO','500%','KRYPTO','STAKE ORIGINALS','LIVE CASINO','VIP']},
  it: {menu:'Menu', games:'Stake Originals, slot e casinò live', ticker:['STAKE CASINO','500%','CRYPTO','STAKE ORIGINALS','CASINÒ LIVE','VIP']},
  es: {menu:'Menú', games:'Stake Originals, tragamonedas y casino en vivo', ticker:['STAKE CASINO','500%','CRIPTO','STAKE ORIGINALS','CASINO EN VIVO','VIP']},
  tr: {menu:'Menü', games:'Stake Originals, slotlar ve canlı casino', ticker:['STAKE CASINO','%500','KRİPTO','STAKE ORIGINALS','CANLI CASINO','VIP']},
  az: {menu:'Menyu', games:'Stake Originals, slotlar və canlı kazino', ticker:['STAKE CASINO','500%','KRİPTO','STAKE ORIGINALS','CANLI KAZİNO','VIP']},
  hy: {menu:'Ընտրացանկ', games:'Stake Originals, սլոթեր և կենդանի կազինո', ticker:['STAKE CASINO','500%','ԿՐԻՊՏՈ','STAKE ORIGINALS','ԿԵՆԴԱՆԻ ԿԱԶԻՆՈ','VIP']},
  'ro-md': {menu:'Meniu', games:'Stake Originals, sloturi și cazino live', ticker:['STAKE CASINO','500%','CRIPTO','STAKE ORIGINALS','CAZINO LIVE','VIP']},
  fr: {menu:'Menu', games:'Stake Originals, machines à sous et casino en direct', ticker:['STAKE CASINO','500 %','CRYPTO','STAKE ORIGINALS','CASINO EN DIRECT','VIP']}
};

const hrefFor = (code, key) => `/${code}/${pageMap[key].slug ? `${pageMap[key].slug}/` : ''}`;
const partnerHref = (code) => site.partnerUrl || hrefFor(code, 'bonus');
const langLinks = (key) => Object.values(languages).map(l => `<link rel="alternate" hreflang="${esc(l.code === 'ro-md' ? 'ro-MD' : l.code)}" href="${site.domain}${hrefFor(l.code,key)}">`).join('\n');
const localeLinks = (key) => Object.values(languages).map(l => `<a href="${hrefFor(l.code,key)}" lang="${l.lang}" hreflang="${l.code}">${esc(l.name)}</a>`).join('');

function schema(code,key,title,desc,faqs){
  const url = `${site.domain}${hrefFor(code,key)}`;
  return JSON.stringify({ '@context':'https://schema.org','@graph':[
    {'@type':'WebSite','@id':`${site.domain}/#website`,url:site.domain,name:'Stake Bonus',inLanguage:Object.values(languages).map(l=>l.lang)},
    {'@type':'WebPage','@id':`${url}#webpage`,url,name:title,description:desc,inLanguage:languages[code].lang,isPartOf:{'@id':`${site.domain}/#website`}},
    {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Stake Bonus',item:`${site.domain}/${code}/`},{'@type':'ListItem',position:2,name:title,item:url}]},
    {'@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))}
  ]});
}

function renderPage(code,key){
  const l = languages[code];
  const ui = uiText[code];
  const p = pageMap[key];
  const title = l.titles[p.index];
  const description = `${title}. ${l.lead}`.slice(0,190);
  const facts = localizedFacts(code);
  const qs = faqText[code];
  const faqs = qs.map((q,i)=>({q,a:facts[(i+1)%facts.length]}));
  const canonical = `${site.domain}${hrefFor(code,key)}`;
  const home = key === 'home';
  const nav = [['casino',l.nav.casino],['bonus',l.nav.bonus],['crypto',l.nav.crypto],['originals',l.nav.games],['vip',l.nav.vip],['sports',l.nav.sports]];
  const banner = `/assets/banners/${code}-hero.webp`;
  const mobile = `/assets/banners/${code}-mobile.webp`;
  const og = `${site.domain}/assets/banners/${code}-og.webp`;
  return `<!doctype html>
<html lang="${l.lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)} | stakebonus.co</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${site.domain}/en/">
${langLinks(key)}
<meta property="og:type" content="website"><meta property="og:site_name" content="Stake Bonus"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${og}"><meta property="og:image:type" content="image/webp"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(l.banner)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${og}"><meta name="twitter:image:alt" content="${esc(l.banner)}">
<link rel="icon" type="image/png" href="/assets/stake-logo.png"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/language.css">
<script type="application/ld+json">${schema(code,key,title,description,faqs)}</script>
</head><body>
<header class="site-header"><a class="brand" href="/${code}/" aria-label="Stake Bonus"><img src="/assets/stake-wordmark.png" width="122" height="48" alt="Stake"></a><button class="menu" aria-expanded="false" aria-controls="nav">${esc(ui.menu)}</button><nav id="nav">${nav.map(([k,t])=>`<a href="${hrefFor(code,k)}">${esc(t)}</a>`).join('')}</nav><a class="header-cta" href="${partnerHref(code)}" data-partner>${esc(l.cta)}</a><details class="language"><summary>${esc(l.name)}</summary><div>${localeLinks(key)}</div></details></header>
<main>
<section class="hero"><div class="hero-copy"><p class="eyebrow">Stake Casino</p><h1>${esc(title)}</h1><p>${esc(home ? l.lead : facts[p.index % facts.length])}</p><div class="hero-actions"><a class="button primary" href="${partnerHref(code)}" data-partner>${esc(l.offer)}</a><a class="button secondary" href="${hrefFor(code,'crypto')}">${esc(l.nav.crypto)}</a></div><div class="trust-row"><span>BTC</span><span>ETH</span><span>USDT</span><span>SOL</span><span>DOGE</span></div></div><a class="hero-banner" href="${partnerHref(code)}" data-partner aria-label="${esc(l.banner)}"><picture><source media="(max-width:700px)" srcset="${mobile}"><img src="${banner}" width="1600" height="900" alt="${esc(l.banner)}" fetchpriority="high"></picture></a></section>
<section class="ticker" aria-label="Stake"><div>${ui.ticker.map(text=>`<span>${esc(text)}</span>`).join('')}</div></section>
<section class="section"><div class="section-head"><p class="eyebrow">${esc(l.sections[0])}</p><h2>${esc(title)}</h2><p>${esc(facts[0])}</p></div><div class="feature-grid">${facts.slice(1,4).map((text,i)=>`<article class="feature-card"><span class="index">0${i+1}</span><h3>${esc(l.sections[i+1])}</h3><p>${esc(text)}</p><a href="${[hrefFor(code,'bonus'),hrefFor(code,'crypto'),hrefFor(code,'casino')][i]}">${esc(l.offer)}</a></article>`).join('')}</div></section>
<section class="section process"><div class="section-head"><p class="eyebrow">${esc(l.sections[1])}</p><h2>${esc(l.banner)}</h2></div><ol>${stepText[code].map((s,i)=>`<li><span>${i+1}</span><h3>${esc(s)}</h3><p>${esc(facts[(i+2)%facts.length])}</p></li>`).join('')}</ol><a class="button primary" href="${partnerHref(code)}" data-partner>${esc(l.cta)}</a></section>
<section class="section split"><div><p class="eyebrow">${esc(l.sections[2])}</p><h2>BTC, ETH, USDT, SOL, DOGE</h2><p>${esc(facts[2])}</p><p>${esc(facts[4])}</p><a class="text-link" href="${hrefFor(code,'payments')}">${esc(l.sections[2])}</a></div><div class="coin-grid"><span>₿<small>Bitcoin</small></span><span>Ξ<small>Ethereum</small></span><span>₮<small>Tether</small></span><span>S<small>Solana</small></span><span>Ð<small>Dogecoin</small></span><span>+</span></div></section>
<section class="section"><div class="section-head"><p class="eyebrow">${esc(l.sections[3])}</p><h2>${esc(ui.games)}</h2><p>${esc(facts[3])}</p></div><div class="game-grid"><a href="${hrefFor(code,'originals')}"><b>Crash</b><span>Stake Originals</span></a><a href="${hrefFor(code,'originals')}"><b>Mines</b><span>Stake Originals</span></a><a href="${hrefFor(code,'live')}"><b>Roulette</b><span>${esc(l.titles[5])}</span></a><a href="${hrefFor(code,'live')}"><b>Blackjack</b><span>${esc(l.titles[5])}</span></a></div></section>
<section class="section faq"><div class="section-head"><p class="eyebrow">FAQ</p><h2>${esc(l.sections[4])}</h2></div>${faqs.map((f,i)=>`<details ${i===0?'open':''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</section>
<section class="final-cta"><img src="/assets/stake-wordmark.png" alt="Stake" width="240"><h2>${esc(l.banner)}</h2><a class="button light" href="${partnerHref(code)}" data-partner>${esc(l.cta)}</a></section>
</main>
<footer><div class="footer-brand"><img src="/assets/stake-wordmark.png" alt="Stake" width="140"><p>stakebonus.co</p></div><div class="footer-nav">${site.pages.slice(1).map(([k])=>`<a href="${hrefFor(code,k)}">${esc(l.titles[pageMap[k].index])}</a>`).join('')}</div><div class="footer-langs">${localeLinks(key)}</div><p class="copyright">© 2026 stakebonus.co</p></footer><script src="/app.js" defer></script>
</body></html>`;
}

async function write(rel, content){ const file=path.join(dist,rel); await fs.mkdir(path.dirname(file),{recursive:true}); await fs.writeFile(file,content); }
await fs.rm(dist,{recursive:true,force:true}); await fs.mkdir(dist,{recursive:true});
await fs.cp(publicDir,dist,{recursive:true});

for (const code of Object.keys(languages)) for (const [key,slug] of site.pages) await write(`${code}/${slug ? `${slug}/` : ''}index.html`,renderPage(code,key));

const deviceLanguageRedirect = `(()=>{const supported=${JSON.stringify(Object.keys(languages))};const aliases={ro:'ro-md',mo:'ro-md'};const requested=navigator.languages?.length?navigator.languages:[navigator.language||'en'];let locale='en';for(const raw of requested){const code=String(raw).toLowerCase();const exact=supported.find(item=>code===item||code.startsWith(item+'-'));const base=code.split('-')[0];const match=exact||aliases[base]||supported.find(item=>item===base);if(match){locale=match;break}}location.replace('/'+locale+'/')})();`;
await write('index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Stake Casino Bonus | stakebonus.co</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="${site.domain}/en/"><link rel="alternate" hreflang="x-default" href="${site.domain}/en/">${langLinks('home')}<link rel="icon" href="/assets/stake-logo.png"><style>html,body{margin:0;min-height:100%;background:#061b23}body{display:grid;place-items:center}.redirect-logo{width:180px;height:auto;opacity:.9}</style><script>${deviceLanguageRedirect}</script><noscript><meta http-equiv="refresh" content="0;url=/en/"></noscript></head><body><img class="redirect-logo" src="/assets/stake-wordmark.png" width="180" height="69" alt="Stake"></body></html>`);

const urls = Object.keys(languages).flatMap(code=>site.pages.map(([key])=>site.domain+hrefFor(code,key)));
await write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${u}</loc><lastmod>2026-10-20</lastmod></url>`).join('')}</urlset>`);
await write('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap.xml\n`);
console.log(`Built ${urls.length} indexable URLs across ${Object.keys(languages).length} locales`);
