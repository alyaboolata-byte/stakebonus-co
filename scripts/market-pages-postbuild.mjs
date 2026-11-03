import fs from 'node:fs/promises';
import path from 'node:path';
import {italianMoneyPages} from '../src/market-pages.mjs';

const root=path.resolve(import.meta.dirname,'..');
const dist=path.join(root,'dist');
const origin='https://stakebonus.co';
const oldLinks=['https://go.apswatchbracelet.com/stakebonus-co','https://get-fastpromo.com/l/6ae0de7bddd4c69b1605a582?sub_id={sub_id_1}&click_id={click_id}','https://get-fastpromo.com/l/6ae0bbe14e6eb0f42f0e9792?sub_id={sub_id_1}&click_id={click_id}'];
const europe='https://get-fastpromo.com/l/6ae0de7bddd4c69b1605a582?sub_id={sub_id_1}&click_id={click_id}';
const crossbrand='https://get-fastpromo.com/l/6ae0bbe14e6eb0f42f0e9792?sub_id={sub_id_1}&click_id={click_id}';
const esc=(value='')=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const cta=(label='Registrati',className='button primary')=>`<a class="${className}" href="${crossbrand}" rel="sponsored nofollow noopener" data-partner>${esc(label)}</a>`;

function render(page){
  const canonical=`${origin}/it/${page.slug}/`;
  const related=italianMoneyPages.filter(item=>item.key!==page.key).map(item=>`<a href="/it/${item.slug}/">${esc(item.title)}</a>`).join('');
  const graph=JSON.stringify({'@context':'https://schema.org','@graph':[
    {'@type':'WebPage',url:canonical,name:page.title,description:page.description,inLanguage:'it-IT'},
    {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Stake Bonus',item:`${origin}/it/`},{'@type':'ListItem',position:2,name:page.title,item:canonical}]},
    {'@type':'FAQPage',mainEntity:page.faq.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))}
  ]});
  const rows=page.terms.map((term,index)=>`<tr><td>${esc(term)}</td><td>${esc(page.sections[index%page.sections.length][0])}</td><td>${esc(index%2?'Verifica nel conto':'Controlla prima del deposito')}</td></tr>`).join('');
  const sections=page.sections.map(([heading,copy],index)=>`<section class="section content-section"><div class="section-head"><p class="eyebrow">${esc(page.terms[index%page.terms.length])}</p><h2>${esc(heading)}</h2><p>${esc(copy)}</p></div><div class="feature-grid">${page.terms.slice(index%3,index%3+2).map((term,card)=>`<article class="feature-card"><h3>${esc(term)}: verifica ${index+card+1}</h3><p>${esc(copy)} Controlla anche ${esc(page.terms[(index+card+3)%page.terms.length])} direttamente nel conto prima di confermare.</p><ul><li>Dati del conto coerenti</li><li>Metodo disponibile in entrata e uscita</li><li>Stato della transazione tracciabile</li></ul></article>`).join('')}</div>${cta('Apri l’offerta','button secondary')}</section>`).join('');
  return `<!doctype html><html lang="it-IT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${esc(page.title)} | stakebonus.co</title><meta name="description" content="${esc(page.description)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${canonical}"><link rel="alternate" hreflang="it-IT" href="${canonical}"><meta property="og:type" content="article"><meta property="og:locale" content="it_IT"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${origin}/assets/banners/it-og.webp"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/assets/stake-logo.png"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/intent.css"><link rel="stylesheet" href="/content.css"><link rel="stylesheet" href="/language.css"><script type="application/ld+json">${graph}</script></head><body>
  <header class="site-header"><a class="brand" href="/it/"><img src="/assets/stake-wordmark.png" width="122" height="48" alt="Stake"></a><button class="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav"><a href="/it/casino/">Casinò</a><a href="/it/bonus/">Bonus</a><a href="/it/crypto/">Cripto</a><a href="/it/payments/">Pagamenti</a></nav>${cta()}</header><main>
  <section class="hero cluster-hero"><div class="hero-copy"><p class="eyebrow">Italia · ${esc(page.terms[0])}</p><h1>${esc(page.title)}</h1><p>${esc(page.lead)}</p><div class="hero-actions">${cta()}<a class="button secondary" href="/it/payments/">Depositi e prelievi</a></div></div><a class="hero-banner" href="${crossbrand}" rel="sponsored nofollow noopener" data-partner><img src="/assets/banners/it-mobile.webp" width="1080" height="1350" alt="${esc(page.title)}"></a></section>
  ${sections}
  <section class="section"><div class="section-head"><p class="eyebrow">Controllo rapido</p><h2>Parametri da verificare</h2><p>Questa tabella collega la ricerca al controllo pratico prima di registrazione, deposito o richiesta di prelievo.</p></div><div class="table-wrap"><table><thead><tr><th>Parametro</th><th>Dove incide</th><th>Azione</th></tr></thead><tbody>${rows}</tbody></table></div><ul><li>Conferma il paese supportato.</li><li>Controlla il titolare del pagamento.</li><li>Leggi le condizioni attive.</li><li>Salva l’identificativo della transazione.</li></ul></section>
  <section class="section"><div class="section-head"><p class="eyebrow">Interfaccia Stake</p><h2>Cassa e conto mobile</h2></div><div class="product-gallery"><a href="${crossbrand}" rel="sponsored nofollow noopener" data-partner><img src="/assets/product/casino-lobby.webp" width="760" height="470" alt="Lobby Stake"></a><a href="${crossbrand}" rel="sponsored nofollow noopener" data-partner><img src="/assets/product/vip-rewards.png" width="760" height="470" alt="Offerta Stake"></a></div></section>
  <section class="section"><div class="section-head"><p class="eyebrow">FAQ</p><h2>Domande su ${esc(page.title)}</h2></div>${page.faq.map(([q,a],index)=>`<details ${index===0?'open':''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}<div class="related-links">${related}</div></section>
  <section class="final-cta"><h2>Bonus del 500% sul primo deposito crypto</h2>${cta()}</section></main><footer><div class="footer-brand"><a href="${crossbrand}" rel="sponsored nofollow noopener" data-partner><img src="/assets/stake-wordmark.png" alt="Stake" width="140"></a><p>stakebonus.co</p></div><div class="footer-langs"><a href="/it/">Italiano</a>${related}</div><p class="copyright">© 2026 stakebonus.co</p></footer><nav class="mobile-cta"><a href="/it/login/">Stake Login</a>${cta()}</nav><script src="/app.js" defer></script></body></html>`;
}

for(const page of italianMoneyPages){
  const folder=path.join(dist,'it',page.slug);
  await fs.mkdir(folder,{recursive:true});
  await fs.writeFile(path.join(folder,'index.html'),render(page));
}

const italianHubs=[
  ['it/index.html','Panoramica Italia','Ricerche commerciali per casino, pagamenti e prelievi','Parti dall’intento preciso: licenza non AAMS o senza ADM, metodo di cassa, velocità del prelievo, documenti, bonus gratuito oppure uso delle criptovalute.'],
  ['it/casino/index.html','Scelta del casino','Confronti per casino non AAMS e senza ADM','Le pagine dedicate separano operatore, licenza, registrazione e verifica. In questo modo il confronto non si ferma al catalogo dei giochi o a una percentuale promozionale.'],
  ['it/payments/index.html','Cassa italiana','Postepay, PayPal e tempi di prelievo','Controlla disponibilità in entrata e in uscita, titolare, limiti, commissioni e stato della transazione prima di scegliere un metodo di pagamento.'],
  ['it/bonus/index.html','Promozioni','Bonus senza deposito e saldo prelevabile','Attivazione, rollover, giochi validi, puntata massima, scadenza, limite di vincita e verifica determinano il valore reale di una promozione.'],
  ['it/crypto/index.html','Pagamenti digitali','Crypto casino: wallet, rete e conferme','Coin, rete, indirizzo, hash, fee e approvazione interna devono coincidere. La pagina crypto distingue il trasferimento blockchain dal credito nel conto.']
];
for(const [relative,kicker,heading,copy] of italianHubs){
  const file=path.join(dist,relative);
  try{
    let html=await fs.readFile(file,'utf8');
    if(!html.includes('data-money-cluster="it"')){
      const discovery=`<section class="section" data-money-cluster="it"><div class="section-head"><p class="eyebrow">${esc(kicker)}</p><h2>${esc(heading)}</h2><p>${esc(copy)}</p></div><div class="related-links">${italianMoneyPages.map(page=>`<a href="/it/${page.slug}/">${esc(page.title)}</a>`).join('')}</div></section>`;
      html=html.replace('</main>',`${discovery}</main>`);
      await fs.writeFile(file,html);
    }
  }catch{}
}

for(const locale of ['ru','pl','en','pt','uk','hi','uz','kk','tg','de','it','es','tr','az','hy','ro-md','fr']){
  const localeRoot=path.join(dist,locale);
  async function walk(dir){
    for(const entry of await fs.readdir(dir,{withFileTypes:true})){
      const target=path.join(dir,entry.name);
      if(entry.isDirectory()) await walk(target);
      else if(entry.name.endsWith('.html')){
        let html=await fs.readFile(target,'utf8');
        const destination=['de','pl','it'].includes(locale)?crossbrand:europe;
        for(const oldLink of oldLinks) html=html.split(oldLink).join(destination);
        await fs.writeFile(target,html);
      }
    }
  }
  await walk(localeRoot);
}

console.log(`Added ${italianMoneyPages.length} Italian money pages and routed every locale to its approved offer`);
