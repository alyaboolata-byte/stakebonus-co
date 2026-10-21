import fs from 'node:fs/promises';
import path from 'node:path';
import { site, languages, localizedFacts } from '../src/site-data.mjs';
import { casinoGames, originals, providers, cryptoAssets, sports, betTypes, vipLevels, pageBlueprints, deepUi } from '../src/content-model.mjs';
import { termsFor, sectionHeadingsFor, compactTableHeadings, faqQuestion, sectionCopy } from '../src/localized-depth.mjs';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const publicDir = path.join(root, 'public');
const esc = (v='') => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pageMap = Object.fromEntries(site.pages.map((p,i)=>[p[0],{slug:p[1],index:i}]));

const intentTerms = {
  home:['Stake Casino','crypto casino','casino bonus','Stake Originals','live casino','sportsbook','VIP Club','Bitcoin','mobile access'],
  bonus:['welcome offer','first crypto deposit','wagering requirement','eligible games','maximum conversion','bonus balance','expiry','terms'],
  crypto:['Bitcoin','Ethereum','USDT','Solana','Dogecoin','deposit network','wallet address','blockchain confirmations','withdrawal fee'],
  casino:['casino lobby','slots','table games','game providers','RTP','volatility','bet limits','demo mode','responsible play'],
  originals:['Crash','Mines','Dice','Limbo','Plinko','Keno','provably fair','client seed','server seed'],
  live:['live roulette','live blackjack','baccarat','game shows','real dealers','table limits','stream quality','side bets','live promotions'],
  registration:['create account','email verification','date of birth','country availability','password','two-factor authentication','KYC','responsible gaming'],
  login:['secure login','two-factor code','password reset','session security','phishing protection','account recovery','official address','support'],
  app:['mobile website','Android','iOS','home-screen shortcut','notifications','biometric protection','mobile cashier','connection security'],
  vip:['VIP Club','bronze','silver','gold','platinum','rakeback','weekly bonus','monthly bonus','host'],
  sports:['sportsbook','live betting','football','basketball','tennis','esports','odds','bet slip','settlement rules'],
  payments:['crypto deposit','withdrawal','minimum amount','network fee','wallet address','confirmation time','transaction ID','security review','limits'],
  faq:['bonus terms','account access','supported crypto','game fairness','withdrawals','verification','mobile access','VIP rewards','support']
};

const localizedFrames = {
  ru:['Что важно знать о','Страница отвечает на отдельный поисковый запрос и раскрывает','Перед использованием проверьте','Ключевые параметры','Практическая проверка','Связанные разделы'],
  pl:['Co warto wiedzieć o','Ta strona odpowiada na osobną intencję wyszukiwania i wyjaśnia','Przed użyciem sprawdź','Kluczowe parametry','Kontrola praktyczna','Powiązane sekcje'],
  en:['What to know about','This page answers a distinct search intent and explains','Check before using','Key parameters','Practical check','Related sections'],
  pt:['O que saber sobre','Esta página responde a uma intenção de pesquisa específica e explica','Verifique antes de usar','Parâmetros principais','Verificação prática','Secções relacionadas'],
  uk:['Що варто знати про','Сторінка відповідає на окремий пошуковий намір і пояснює','Перед використанням перевірте','Ключові параметри','Практична перевірка','Пов’язані розділи'],
  hi:['इसके बारे में क्या जानें','यह पेज अलग खोज उद्देश्य का उत्तर देता है और समझाता है','उपयोग से पहले जाँचें','मुख्य मानदंड','व्यावहारिक जाँच','संबंधित अनुभाग'],
  uz:['Nimani bilish kerak','Bu sahifa alohida qidiruv maqsadiga javob beradi va tushuntiradi','Foydalanishdan oldin tekshiring','Asosiy parametrlar','Amaliy tekshiruv','Bog‘liq bo‘limlar'],
  kk:['Нені білу керек','Бұл бет жеке іздеу мақсатына жауап береді және түсіндіреді','Пайдаланар алдында тексеріңіз','Негізгі параметрлер','Практикалық тексеру','Байланысты бөлімдер'],
  tg:['Чиро бояд донист','Ин саҳифа ба нияти алоҳидаи ҷустуҷӯ ҷавоб медиҳад ва шарҳ медиҳад','Пеш аз истифода санҷед','Параметрҳои асосӣ','Санҷиши амалӣ','Бахшҳои вобаста'],
  de:['Wissenswertes zu','Diese Seite beantwortet eine eigene Suchintention und erklärt','Vor der Nutzung prüfen','Wichtige Parameter','Praktische Prüfung','Verwandte Bereiche'],
  it:['Cosa sapere su','Questa pagina risponde a un intento di ricerca specifico e spiega','Controlla prima dell’uso','Parametri principali','Verifica pratica','Sezioni correlate'],
  es:['Qué saber sobre','Esta página responde a una intención de búsqueda concreta y explica','Comprueba antes de usar','Parámetros clave','Comprobación práctica','Secciones relacionadas'],
  tr:['Hakkında bilinmesi gerekenler','Bu sayfa ayrı bir arama amacını yanıtlar ve açıklar','Kullanmadan önce kontrol edin','Temel parametreler','Pratik kontrol','İlgili bölümler'],
  az:['Haqqında bilinməli olanlar','Bu səhifə ayrıca axtarış niyyətinə cavab verir və izah edir','İstifadədən əvvəl yoxlayın','Əsas parametrlər','Praktik yoxlama','Əlaqəli bölmələr'],
  hy:['Ինչ իմանալ','Այս էջը պատասխանում է առանձին որոնման նպատակին և բացատրում է','Օգտագործելուց առաջ ստուգեք','Հիմնական պարամետրեր','Գործնական ստուգում','Կապակցված բաժիններ'],
  'ro-md':['Ce trebuie să știi despre','Această pagină răspunde unei intenții de căutare distincte și explică','Verifică înainte de utilizare','Parametri principali','Verificare practică','Secțiuni asociate'],
  fr:['À savoir sur','Cette page répond à une intention de recherche distincte et explique','À vérifier avant utilisation','Paramètres clés','Vérification pratique','Rubriques associées']
};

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

const item = (value) => `<li>${esc(value)}</li>`;
const rows = (data) => data.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('');
const table = (heads,data,klass='data-table') => `<div class="table-wrap"><table class="${klass}"><thead><tr>${heads.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows(data)}</tbody></table></div>`;
const sectionKeyByIndex = ['home','casino','originals','live','casino','bonus','crypto','registration','sports','vip','app','login','faq','faq'];
const contentFacts = code => { const f=localizedFacts(code); return [f[0],f[2],f[3],f[4]]; };
const assetSlug = label => String(label).normalize('NFKD').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'').toLowerCase()||'stake';
const allGames = [...casinoGames, ...originals.map(([name,mechanic,control])=>[name,'Stake Originals',mechanic,control])]
  .filter((row,index,list)=>list.findIndex(candidate=>candidate[0]===row[0])===index);
const detailHref = (code,type,label) => `/${code}/${type}/${assetSlug(label)}/`;
const detailLangLinks = (type,label) => Object.values(languages).map(l => `<link rel="alternate" hreflang="${esc(l.code === 'ro-md' ? 'ro-MD' : l.code)}" href="${site.domain}${detailHref(l.code,type,label)}">`).join('\n');
const detailLocaleLinks = (code,type,label) => Object.values(languages).map(l => `<a href="${detailHref(l.code,type,label)}" lang="${l.lang}" hreflang="${l.code}">${esc(l.name)}</a>`).join('');
const partnerAttrs = 'data-partner rel="sponsored nofollow noopener"';
const registerLink = (code,klass='button primary') => `<a class="${klass}" href="${partnerHref(code)}" ${partnerAttrs}>${esc(languages[code].cta)}</a>`;
const decisionCta = (code, eyebrow='Stake') => `<aside class="decision-cta"><div><p class="eyebrow">${esc(eyebrow)}</p><strong>${esc(languages[code].banner)}</strong></div>${registerLink(code,'button primary')}</aside>`;

function richParagraph(code, key, section, term, offset=0){
  const terms=termsFor(code,key,languages[code],deepUi[code]);
  const ordered=[term,...terms.filter(value=>value!==term)];
  return sectionCopy(code,section,ordered,offset);
}

function gameCards(items, code, key){
  const ui=deepUi[code];
  return `<div class="catalog-grid game-catalog">${items.map((row)=>{const a=Array.isArray(row)?row:[row,'Stake',''];const label=String(a[0]);const detail=detailHref(code,'games',label);const category=code==='en'?a[2]:a[1]==='Stake Originals'?termsFor(code,'originals',languages[code],ui)[0]:termsFor(code,a[2]?.startsWith('Live')||a[2]==='Game show'?'live':'casino',languages[code],ui)[1];return `<article class="catalog-card game-card"><a class="catalog-media" href="${detail}"><img src="/assets/games/${assetSlug(label)}.webp" width="480" height="640" loading="lazy" alt="${esc(label)} — ${esc(a[1]||'Stake')}"></a><div class="catalog-body"><h3><a href="${detail}">${esc(label)}</a></h3><p><b>${esc(a[1]||'Stake')}</b>${category?` · ${esc(category)}`:''}</p><div class="card-actions"><a href="${detail}">${esc(ui[17])}</a>${registerLink(code,'mini-register')}</div></div></article>`}).join('')}</div>`;
}

function providerCards(items, code){
  const ui=deepUi[code];
  return `<div class="logo-grid">${items.map(row=>{const label=String(Array.isArray(row)?row[0]:row);return `<article class="logo-card"><div class="logo-stage"><img src="/assets/providers/${assetSlug(label)}.webp" width="160" height="160" loading="lazy" alt="${esc(label)} logo"></div><h3>${esc(label)}</h3><a href="${hrefFor(code,'casino')}">${esc(ui[17])}</a></article>`}).join('')}</div>`;
}

const cryptoIcon = ticker => ticker==='POL'?'matic':ticker.toLowerCase();
function cryptoCards(items, code){
  const ui=deepUi[code];
  return `<div class="coin-catalog">${items.map(([name,ticker,network])=>`<article class="coin-card"><img src="/assets/crypto/${cryptoIcon(ticker)}.webp" width="128" height="128" loading="lazy" alt="${esc(name)} ${esc(ticker)} logo"><div><h3>${esc(name)}</h3><p><b>${esc(ticker)}</b> · ${esc(network)}</p><a href="${hrefFor(code,'crypto')}">${esc(ui[17])}</a></div></article>`).join('')}</div>`;
}

function vipCards(items, code){
  const ui=deepUi[code];
  const terms=termsFor(code,'vip',languages[code],ui);
  return `<div class="vip-grid">${items.map(([level,position,benefit],i)=>{const detail=detailHref(code,'vip',level);const displayPosition=code==='en'?position:terms[(i+1)%terms.length];const displayBenefit=code==='en'?benefit:terms[(i+4)%terms.length];return `<article class="vip-card vip-${assetSlug(level).replace(/-.*/, '')}"><div class="vip-medallion" aria-hidden="true"><span></span></div><h3><a href="${detail}">${esc(level)}</a></h3><p><b>${esc(displayPosition)}</b></p><p>${esc(displayBenefit)}</p><div class="card-actions"><a href="${detail}">${esc(ui[17])}</a>${registerLink(code,'mini-register')}</div></article>`}).join('')}</div>`;
}

function sportCards(items, code){
  const ui=deepUi[code];
  return `<div class="sports-catalog">${items.map(label=>{const detail=detailHref(code,'sports',label);return `<article class="sport-card"><span class="sport-mark" aria-hidden="true"></span><h3><a href="${detail}">${esc(label)}</a></h3><div class="card-actions"><a href="${detail}">${esc(ui[17])}</a>${registerLink(code,'mini-register')}</div></article>`}).join('')}</div>`;
}

function topicSection(code, key, heading, index){
  const ui=deepUi[code], terms=termsFor(code,key,languages[code],ui);
  return `<section class="section content-section" id="topic-${index}"><div class="section-head"><p class="eyebrow">Stake Casino</p><h2>${esc(heading)}</h2><p>${esc(richParagraph(code,key,heading,terms[0],index))}</p></div><div class="feature-grid">${terms.slice(0,3).map((term,j)=>`<article class="feature-card"><h3>${esc(term)}</h3><p>${esc(richParagraph(code,key,heading,term,index+j+1))}</p><ul>${terms.slice(j+2,j+5).map(item).join('')}</ul></article>`).join('')}</div><a class="text-link" href="${hrefFor(code,key)}">${esc(ui[17])}: ${esc(heading)}</a>${index%2===1?decisionCta(code,heading):''}</section>`;
}

function homeContent(code){
  const ui=deepUi[code];
  const topics=ui.slice(2,16).map((heading,i)=>[sectionKeyByIndex[i],heading]);
  const facts=contentFacts(code);
  const quickRows=[
    [ui[20],'Stake'],[ui[21],'stakebonus.co'],[ui[7],languages[code].banner],[ui[3],`${ui[4]}, ${ui[5]}, ${ui[10]}`],[ui[8],'BTC, ETH, USDT, SOL, DOGE'],[ui[12],languages[code].titles[8]]
  ];
  const homeTerms=termsFor(code,'home',languages[code],ui);
  const faq=Array.from({length:12},(_,i)=>({q:faqQuestion(code,homeTerms[i%homeTerms.length],i),a:richParagraph(code,sectionKeyByIndex[i%sectionKeyByIndex.length],ui[(i%14)+2],homeTerms[i%homeTerms.length],i)}));
  return `<nav class="toc" aria-label="Contents"><strong>${esc(ui[2])}</strong><ul>${topics.map(([k,h],i)=>`<li><a href="#topic-${i}">${esc(h)}</a></li>`).join('')}</ul></nav>
  <section class="section compact"><div class="section-head"><p class="eyebrow">Stake</p><h2>${esc(ui[2])}</h2><p>${esc(facts[0])} ${esc(languages[code].banner)}.</p></div>${table([ui[20],ui[21]],quickRows)}${decisionCta(code)}</section>
  ${topics.map(([k,h],i)=>topicSection(code,k,h,i)).join('')}
  <section class="section"><div class="section-head"><p class="eyebrow">Stake Casino</p><h2>${esc(ui[3])}</h2><p>${esc(richParagraph(code,'casino',ui[3],'Stake Casino',2))}</p></div>${gameCards(casinoGames,code,'casino')}${decisionCta(code,ui[3])}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">Stake Originals</p><h2>${esc(ui[4])}</h2><p>${esc(richParagraph(code,'originals',ui[4],homeTerms[3],3))}</p></div>${gameCards(originals,code,'originals')}${table(compactTableHeadings(ui,3),originals.map(([name],i)=>[name,termsFor(code,'originals',languages[code],ui)[(i+1)%9],ui[22]]))}${decisionCta(code,ui[4])}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">Stake</p><h2>${esc(ui[6])}</h2><p>${esc(richParagraph(code,'casino',ui[6],homeTerms[4],4))}</p></div>${providerCards(providers,code)}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">Crypto</p><h2>${esc(ui[8])}</h2><p>${esc(richParagraph(code,'crypto',ui[8],homeTerms[5],5))}</p></div>${cryptoCards(cryptoAssets,code)}${table(compactTableHeadings(ui,3),cryptoAssets.map(([name,ticker,network])=>[name,ticker,network]))}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">Stake VIP</p><h2>${esc(ui[11])}</h2><p>${esc(richParagraph(code,'vip',ui[11],homeTerms[7],7))}</p></div>${vipCards(vipLevels,code)}${table(compactTableHeadings(ui,3),vipLevels.map(([level],i)=>[level,termsFor(code,'vip',languages[code],ui)[(i+1)%9],ui[22]]))}${decisionCta(code,ui[11])}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">Stake</p><h2>${esc(ui[10])}</h2><p>${esc(richParagraph(code,'sports',ui[10],homeTerms[6],6))}</p></div>${sportCards(sports,code)}${table(compactTableHeadings(ui,3),termsFor(code,'sports',languages[code],ui).slice(1).map((term,i)=>[term,homeTerms[(i+2)%homeTerms.length],ui[22]]))}${decisionCta(code,ui[10])}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">FAQ</p><h2>${esc(ui[15])}</h2></div>${faq.map((f,i)=>`<details ${i===0?'open':''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</section>`;
}

function intentContent(code,key,title){
  const ui=deepUi[code], bp=pageBlueprints[key], terms=termsFor(code,key,languages[code],ui);
  const sectionHeadings = sectionHeadingsFor(code,key,title,languages[code],ui);
  const data = key==='casino'||key==='live'?casinoGames.map(([name,provider])=>[name,provider]):key==='originals'?originals.map(([name],i)=>[name,terms[(i+1)%terms.length]]):key==='crypto'||key==='payments'?cryptoAssets.map(([name,ticker,network])=>[name,ticker,network]):key==='vip'?vipLevels.map(([level],i)=>[level,terms[(i+1)%terms.length]]):key==='sports'?terms.slice(1).map((term,i)=>[term,terms[(i+3)%terms.length]]):terms.slice(0,8).map((term,i)=>[term,terms[(i+2)%terms.length],ui[22]]);
  const faqs=Array.from({length:12},(_,i)=>({q:faqQuestion(code,terms[i%terms.length],i),a:richParagraph(code,key,sectionHeadings[i%sectionHeadings.length],terms[i%terms.length],i)}));
  const liveGames=casinoGames.filter(([, , category])=>category.startsWith('Live')||category==='Game show');
  const related = key==='live' ? gameCards(liveGames,code,'live') : key==='casino'||key==='bonus' ? gameCards(casinoGames.slice(0,12),code,'casino') : key==='originals' ? gameCards(originals.slice(0,12),code,'originals') : key==='crypto'||key==='payments' ? cryptoCards(cryptoAssets.slice(0,12),code) : key==='sports' ? sportCards(sports.slice(0,12),code) : key==='vip' ? vipCards(vipLevels,code) : providerCards(providers.slice(0,12),code);
  return `<nav class="toc" aria-label="Contents"><strong>${esc(title)}</strong><ul>${sectionHeadings.map((s,i)=>`<li><a href="#section-${i}">${esc(s)}</a></li>`).join('')}</ul></nav>
  <section class="section intro-section"><div class="section-head"><p class="eyebrow">Stake · ${esc(terms[0])}</p><h2>${esc(title)}</h2><p>${esc(richParagraph(code,key,sectionHeadings[0],terms[0],0))}</p></div>${decisionCta(code,title)}</section>
  ${sectionHeadings.map((heading,i)=>`<section class="section content-section" id="section-${i}"><div class="section-head"><p class="eyebrow">${esc(terms[i%terms.length])}</p><h2>${esc(heading)}</h2><p>${esc(richParagraph(code,key,heading,terms[i%terms.length],i))}</p></div><div class="feature-grid">${terms.slice(0,3).map((term,j)=>`<article class="feature-card"><h3>${esc(term)} — ${esc(heading)}</h3><p>${esc(richParagraph(code,key,heading,term,i+j+1))}</p><ul>${terms.slice(j+2,j+5).map(item).join('')}</ul></article>`).join('')}</div>${i%2===1?decisionCta(code,heading):''}</section>`).join('')}
  <section class="section"><div class="section-head"><p class="eyebrow">${esc(ui[19])}</p><h2>${esc(ui[18])}: ${esc(title)}</h2></div>${table(compactTableHeadings(ui,data[0]?.length||3),data)}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">Stake</p><h2>${esc(ui[17])}</h2></div>${related}${decisionCta(code,title)}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">FAQ</p><h2>${esc(ui[15])}</h2></div>${faqs.map((f,i)=>`<details ${i===0?'open':''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</section>`;
}

function schema(code,key,title,desc,faqs){
  const url = `${site.domain}${hrefFor(code,key)}`;
  return JSON.stringify({ '@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':`${site.domain}/#publisher`,name:'stakebonus.co',url:site.domain,logo:{'@type':'ImageObject',url:`${site.domain}/assets/stake-logo.png`}},
    {'@type':'WebSite','@id':`${site.domain}/#website`,url:site.domain,name:'Stake Bonus',publisher:{'@id':`${site.domain}/#publisher`},inLanguage:Object.values(languages).map(l=>l.lang)},
    {'@type':'WebPage','@id':`${url}#webpage`,url,name:title,description:desc,inLanguage:languages[code].lang,isPartOf:{'@id':`${site.domain}/#website`}},
    {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Stake Bonus',item:`${site.domain}/${code}/`},{'@type':'ListItem',position:2,name:title,item:url}]},
    {'@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))}
  ]});
}

function detailSchema(code,type,label,title,desc,faqs){
  const url=`${site.domain}${detailHref(code,type,label)}`;
  const sectionKey=type==='games'?'casino':type;
  return JSON.stringify({'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':`${site.domain}/#publisher`,name:'stakebonus.co',url:site.domain,logo:{'@type':'ImageObject',url:`${site.domain}/assets/stake-logo.png`}},
    {'@type':'WebSite','@id':`${site.domain}/#website`,url:site.domain,name:'Stake Bonus',publisher:{'@id':`${site.domain}/#publisher`}},
    {'@type':'Article','@id':`${url}#article`,headline:title,description:desc,inLanguage:languages[code].lang,mainEntityOfPage:url,publisher:{'@id':`${site.domain}/#publisher`}},
    {'@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:'Stake Bonus',item:`${site.domain}/${code}/`},
      {'@type':'ListItem',position:2,name:languages[code].titles[pageMap[sectionKey].index],item:`${site.domain}${hrefFor(code,sectionKey)}`},
      {'@type':'ListItem',position:3,name:label,item:url}
    ]},
    {'@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))}
  ]});
}

function renderDetailPage(code,type,entity){
  const l=languages[code],ui=deepUi[code],frame=localizedFrames[code];
  const isGame=type==='games';
  const label=isGame?entity[0]:type==='vip'?entity[0]:entity;
  const key=isGame?(entity[1]==='Stake Originals'?'originals':'casino'):type;
  const categoryTitle=isGame?l.nav.games:type==='vip'?l.nav.vip:l.nav.sports;
  const title=`${label} — Stake ${categoryTitle}`;
  const baseTerms=termsFor(code,key,l,ui);
  const entityTerms=isGame?[label,entity[1],...baseTerms]:type==='vip'?[label,...baseTerms]:[label,...baseTerms];
  const terms=[...new Set(entityTerms.filter(Boolean))];
  const sectionHeadings=[
    `${frame[0]} ${label}`,
    `${ui[18]}: ${terms[1]}`,
    `${ui[19]}: ${terms[2]}`,
    `${ui[20]}: ${terms[3]}`,
    `${ui[21]}: ${terms[4]}`,
    `${ui[23]}: ${terms[5]}`
  ];
  const faqs=Array.from({length:8},(_,i)=>({q:faqQuestion(code,terms[i%terms.length],i),a:sectionCopy(code,label,[terms[i%terms.length],...terms],i)}));
  const description=`${title}: ${terms.slice(1,6).join(', ')}. ${sectionCopy(code,label,terms,2)}`.slice(0,190);
  const canonical=`${site.domain}${detailHref(code,type,label)}`;
  const parentKey=isGame?'casino':type;
  const nav=[['casino',l.nav.casino],['bonus',l.nav.bonus],['crypto',l.nav.crypto],['originals',l.nav.games],['vip',l.nav.vip],['sports',l.nav.sports]];
  const banner=`/assets/banners/${code}-hero.webp`,mobile=`/assets/banners/${code}-mobile.webp`,og=`${site.domain}/assets/banners/${code}-og.webp`;
  const facts=isGame?[
    [ui[20],label],[ui[6],entity[1]],[ui[21],terms[2]],[ui[22],terms[3]]
  ]:type==='vip'?[
    [ui[20],label],[ui[21],terms[1]],[ui[22],terms[2]],[ui[23],terms[4]]
  ]:[
    [ui[20],label],[ui[21],terms[1]],[ui[22],terms[2]],[ui[23],terms[3]]
  ];
  const visual=isGame?`<figure class="detail-cover"><img src="/assets/games/${assetSlug(label)}.webp" width="480" height="640" alt="${esc(label)} — ${esc(entity[1])}"></figure>`:'';
  const related=isGame?gameCards(allGames.filter(row=>row[0]!==label).slice(0,6),code,key):type==='vip'?vipCards(vipLevels.filter(row=>row[0]!==label).slice(0,4),code):sportCards(sports.filter(item=>item!==label).slice(0,6),code);
  return `<!doctype html>
<html lang="${l.lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)} | stakebonus.co</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${site.domain}${detailHref('en',type,label)}">
${detailLangLinks(type,label)}
<meta property="og:type" content="article"><meta property="og:site_name" content="Stake Bonus"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${og}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${og}">
<link rel="icon" type="image/png" href="/assets/stake-logo.png"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/intent.css"><link rel="stylesheet" href="/content.css"><link rel="stylesheet" href="/language.css">
<script type="application/ld+json">${detailSchema(code,type,label,title,description,faqs)}</script>
</head><body>
<header class="site-header"><a class="brand" href="/${code}/" aria-label="Stake Bonus"><img src="/assets/stake-wordmark.png" width="122" height="48" alt="Stake"></a><button class="menu" aria-expanded="false" aria-controls="nav">${esc(uiText[code].menu)}</button><nav id="nav">${nav.map(([k,t])=>`<a href="${hrefFor(code,k)}">${esc(t)}</a>`).join('')}</nav><a class="header-cta" href="${partnerHref(code)}" ${partnerAttrs}>${esc(l.cta)}</a><details class="language"><summary>${esc(l.name)}</summary><div>${detailLocaleLinks(code,type,label)}</div></details></header>
<main>
<section class="detail-hero"><div><p class="eyebrow">Stake ${esc(categoryTitle)}</p><h1>${esc(title)}</h1><p>${esc(sectionCopy(code,label,terms,0))}</p><div class="hero-actions">${registerLink(code)}<a class="button secondary" href="${hrefFor(code,parentKey)}">${esc(categoryTitle)}</a></div></div>${visual}</section>
${decisionCta(code,label)}
<section class="section compact"><div class="section-head"><p class="eyebrow">Stake</p><h2>${esc(frame[0])} ${esc(label)}</h2><p>${esc(sectionCopy(code,label,terms,1))}</p></div>${table([ui[20],ui[21]],facts)}</section>
${sectionHeadings.map((heading,i)=>`<section class="section content-section" id="detail-${i}"><div class="section-head"><p class="eyebrow">${esc(terms[i%terms.length])}</p><h2>${esc(heading)}</h2><p>${esc(sectionCopy(code,heading,terms,i+2))}</p></div><div class="feature-grid">${terms.slice(1,4).map((term,j)=>`<article class="feature-card"><h3>${esc(term)}</h3><p>${esc(sectionCopy(code,term,[term,...terms],i+j+3))}</p><ul>${terms.slice(j+3,j+6).map(item).join('')}</ul></article>`).join('')}</div>${i%2===1?decisionCta(code,label):''}</section>`).join('')}
<section class="section"><div class="section-head"><p class="eyebrow">Stake</p><h2>${esc(ui[17])}: ${esc(categoryTitle)}</h2></div>${related}${decisionCta(code,label)}</section>
<section class="section"><div class="section-head"><p class="eyebrow">FAQ</p><h2>${esc(ui[15])}: ${esc(label)}</h2></div>${faqs.map((f,i)=>`<details ${i===0?'open':''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</section>
<section class="final-cta"><img src="/assets/stake-wordmark.png" alt="Stake" width="240"><h2>${esc(l.banner)}</h2>${registerLink(code,'button light')}</section>
</main><div class="mobile-register">${registerLink(code,'button primary')}</div>
<footer><div class="footer-brand"><img src="/assets/stake-wordmark.png" alt="Stake" width="140"><p>stakebonus.co</p></div><div class="footer-nav">${site.pages.slice(1).map(([k])=>`<a href="${hrefFor(code,k)}">${esc(l.titles[pageMap[k].index])}</a>`).join('')}</div><div class="footer-langs">${detailLocaleLinks(code,type,label)}</div><p class="copyright">© 2026 stakebonus.co</p></footer><script src="/app.js" defer></script>
</body></html>`;
}

function renderPage(code,key){
  const l = languages[code];
  const ui = uiText[code];
  const p = pageMap[key];
  const title = l.titles[p.index];
  const terms=termsFor(code,key,l,deepUi[code]);
  const description = `${title}: ${terms.slice(0,5).join(', ')}. ${l.lead}`.slice(0,190);
  const faqs = Array.from({length:12},(_,i)=>({q:faqQuestion(code,terms[i%terms.length],i),a:richParagraph(code,key,title,terms[i%terms.length],i)}));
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
<link rel="icon" type="image/png" href="/assets/stake-logo.png"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/intent.css"><link rel="stylesheet" href="/content.css"><link rel="stylesheet" href="/language.css">
<script type="application/ld+json">${schema(code,key,title,description,faqs)}</script>
</head><body>
<header class="site-header"><a class="brand" href="/${code}/" aria-label="Stake Bonus"><img src="/assets/stake-wordmark.png" width="122" height="48" alt="Stake"></a><button class="menu" aria-expanded="false" aria-controls="nav">${esc(ui.menu)}</button><nav id="nav">${nav.map(([k,t])=>`<a href="${hrefFor(code,k)}">${esc(t)}</a>`).join('')}</nav><a class="header-cta" href="${partnerHref(code)}" ${partnerAttrs}>${esc(l.cta)}</a><details class="language"><summary>${esc(l.name)}</summary><div>${localeLinks(key)}</div></details></header>
<main>
<section class="hero"><div class="hero-copy"><p class="eyebrow">Stake Casino</p><h1>${esc(title)}</h1><p>${esc(home ? l.lead : sectionCopy(code,title,terms,1))}</p><div class="hero-actions">${registerLink(code)}<a class="button secondary" href="${hrefFor(code,'crypto')}">${esc(l.nav.crypto)}</a></div><div class="trust-row"><span>BTC</span><span>ETH</span><span>USDT</span><span>SOL</span><span>DOGE</span></div></div><a class="hero-banner" href="${partnerHref(code)}" ${partnerAttrs} aria-label="${esc(l.banner)}"><picture><source media="(max-width:700px)" srcset="${mobile}"><img src="${banner}" width="1600" height="900" alt="${esc(l.banner)}" fetchpriority="high"></picture></a></section>
<section class="ticker" aria-label="Stake"><div>${ui.ticker.map(text=>`<span>${esc(text)}</span>`).join('')}</div></section>
${home ? homeContent(code) : intentContent(code,key,title)}
<section class="final-cta"><img src="/assets/stake-wordmark.png" alt="Stake" width="240"><h2>${esc(l.banner)}</h2>${registerLink(code,'button light')}</section>
</main>
<div class="mobile-register">${registerLink(code,'button primary')}</div>
<footer><div class="footer-brand"><img src="/assets/stake-wordmark.png" alt="Stake" width="140"><p>stakebonus.co</p></div><div class="footer-nav">${site.pages.slice(1).map(([k])=>`<a href="${hrefFor(code,k)}">${esc(l.titles[pageMap[k].index])}</a>`).join('')}</div><div class="footer-langs">${localeLinks(key)}</div><p class="copyright">© 2026 stakebonus.co</p></footer><script src="/app.js" defer></script>
</body></html>`;
}

async function write(rel, content){ const file=path.join(dist,rel); await fs.mkdir(path.dirname(file),{recursive:true}); await fs.writeFile(file,content); }
await fs.rm(dist,{recursive:true,force:true}); await fs.mkdir(dist,{recursive:true});
await fs.cp(publicDir,dist,{recursive:true});

for (const code of Object.keys(languages)) for (const [key,slug] of site.pages) await write(`${code}/${slug ? `${slug}/` : ''}index.html`,renderPage(code,key));
for (const code of Object.keys(languages)) {
  for (const game of allGames) await write(`${code}/games/${assetSlug(game[0])}/index.html`,renderDetailPage(code,'games',game));
  for (const level of vipLevels) await write(`${code}/vip/${assetSlug(level[0])}/index.html`,renderDetailPage(code,'vip',level));
  for (const sport of sports) await write(`${code}/sports/${assetSlug(sport)}/index.html`,renderDetailPage(code,'sports',sport));
}

const deviceLanguageRedirect = `(()=>{const supported=${JSON.stringify(Object.keys(languages))};const aliases={ro:'ro-md',mo:'ro-md'};const requested=navigator.languages?.length?navigator.languages:[navigator.language||'en'];let locale='en';for(const raw of requested){const code=String(raw).toLowerCase();const exact=supported.find(item=>code===item||code.startsWith(item+'-'));const base=code.split('-')[0];const match=exact||aliases[base]||supported.find(item=>item===base);if(match){locale=match;break}}location.replace('/'+locale+'/')})();`;
await write('index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Stake Casino Bonus | stakebonus.co</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="${site.domain}/en/"><link rel="alternate" hreflang="x-default" href="${site.domain}/en/">${langLinks('home')}<link rel="icon" href="/assets/stake-logo.png"><style>html,body{margin:0;min-height:100%;background:#061b23}body{display:grid;place-items:center}.redirect-logo{width:180px;height:auto;opacity:.9}</style><script>${deviceLanguageRedirect}</script><noscript><meta http-equiv="refresh" content="0;url=/en/"></noscript></head><body><img class="redirect-logo" src="/assets/stake-wordmark.png" width="180" height="69" alt="Stake"></body></html>`);

const urls = Object.keys(languages).flatMap(code=>[
  ...site.pages.map(([key])=>site.domain+hrefFor(code,key)),
  ...allGames.map(game=>site.domain+detailHref(code,'games',game[0])),
  ...vipLevels.map(level=>site.domain+detailHref(code,'vip',level[0])),
  ...sports.map(sport=>site.domain+detailHref(code,'sports',sport))
]);
await write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${u}</loc><lastmod>2026-10-21</lastmod></url>`).join('')}</urlset>`);
await write('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap.xml\n`);
console.log(`Built ${urls.length} indexable URLs across ${Object.keys(languages).length} locales`);
