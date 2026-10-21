import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const assets = path.join(root, 'public', 'assets');
const gameDir = path.join(assets, 'games');
const providerDir = path.join(assets, 'providers');
const cryptoDir = path.join(assets, 'crypto');
await Promise.all([gameDir, providerDir, cryptoDir].map(dir => fs.mkdir(dir, { recursive: true })));

const slugify = value => String(value).normalize('NFKD').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase();
const headers = { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/140 Safari/537.36' };
async function get(url) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return Buffer.from(await response.arrayBuffer());
}

const games = {
  'Sweet Bonanza':'pragmatic-play-sweet-bonanza', 'Gates of Olympus':'pragmatic-play-gates-of-olympus',
  'The Dog House':'pragmatic-play-the-dog-house', 'Big Bass Bonanza':'pragmatic-play-big-bass-bonanza',
  'Wanted Dead or a Wild':'hacksaw-wanted-dead-or-a-wild', 'Le Bandit':'hacksaw-le-bandit',
  'Book of Dead':'playngo-book-of-dead', 'Reactoonz':'playngo-reactoonz', 'Starburst':'netent-starburst',
  'Gonzo’s Quest':'netent-gonzos-quest', 'Money Train':'relax-money-train', 'Mental':'nolimit-mental',
  'Crazy Time':'evolution-crazy-time', 'Lightning Roulette':'evolution-lightning-roulette',
  'Infinite Blackjack':'evolution-blackjack-lobby', 'Live Baccarat':'evolution-baccarat-lobby',
  'Monopoly Live':'evolution-monopoly-live', 'Mega Wheel':'pragmatic-play-live-mega-wheel',
  'Speed Roulette':'pragmatic-play-live-lobby-roulette', 'Blackjack Azure':'pragmatic-play-live-lobby-blackjack',
  'Crash':'crash', 'Mines':'mines', 'Plinko':'plinko', 'Dice':'dice', 'Limbo':'limbo', 'Keno':'keno',
  'Dragon Tower':'dragon-tower', 'Hilo':'hilo', 'Wheel':'wheel', 'Blackjack':'blackjack',
  'Roulette':'roulette', 'Baccarat':'baccarat'
};

async function mapLimit(entries, limit, worker) {
  for (let index = 0; index < entries.length; index += limit) await Promise.all(entries.slice(index, index + limit).map(worker));
}

await mapLimit(Object.entries(games), 6, async ([name, slug]) => {
  const output = path.join(gameDir, `${slugify(name)}.webp`);
  try { await fs.access(output); return; } catch {}
  const page = (await get(`https://stake.com/casino/games/${slug}`)).toString('utf8');
  const match = page.match(/<meta property="og:image" content="([^"]+)"/) || page.match(/"primaryImageOfPage"[\s\S]{0,1200}?"url":"(https:\/\/mediumrare\.imgix\.net\/[^"]+)"/);
  if (!match) throw new Error(`No official image found for ${name}`);
  const imageUrl = match[1].replaceAll('&amp;', '&');
  const input = await get(`${imageUrl}${imageUrl.includes('?') ? '&' : '?'}auto=format&q=88&w=720&h=960&fit=crop`);
  await sharp(input).resize(480, 640, { fit:'cover', position:'centre' }).webp({ quality:86, effort:5 }).toFile(output);
  console.log(`game ${name}`);
});

const providers = {
  'Pragmatic Play':'pragmaticplay.com', Evolution:'evolution.com', 'Hacksaw Gaming':'hacksawgaming.com',
  'Nolimit City':'nolimitcity.com', 'Play’n GO':'playngo.com', NetEnt:'netent.com', 'Relax Gaming':'relax-gaming.com',
  'Push Gaming':'pushgaming.com', 'Red Tiger':'redtiger.com', 'Big Time Gaming':'bigtimegaming.com',
  Yggdrasil:'yggdrasilgaming.com', 'Blueprint Gaming':'blueprintgaming.com', Amatic:'amatic.at', Ezugi:'ezugi.com',
  Playtech:'playtech.com', BGaming:'bgaming.com', Spribe:'spribe.co', SmartSoft:'smartsoftgaming.com',
  Thunderkick:'thunderkick.com', Quickspin:'quickspin.com', 'ELK Studios':'elk-studios.com', Wazdan:'wazdan.com',
  Spinomenal:'spinomenal.com', Endorphina:'endorphina.com'
};
const providerLogoUrls = {
  Amatic:'https://www.diamondtechgaming.com/images/brands/amatic.jpg',
  'Big Time Gaming':'https://www.primeapi.com/cmscdn/cdn/cms/GZ/Best_Big_Time_Gaming_Casino_Sites_0c962e2ad9.webp',
  Quickspin:'https://www.betconstruct.com/fs/userFiles-v2/bcv2/images/26930-quickspin.webp?v=1648630785'
};
await mapLimit(Object.entries(providers), 8, async ([name, domain]) => {
  const output = path.join(providerDir, `${slugify(name)}.webp`);
  if (!providerLogoUrls[name]) { try { await fs.access(output); return; } catch {} }
  let input;
  try { input = await get(providerLogoUrls[name] || `https://www.google.com/s2/favicons?domain_url=https://${domain}&sz=256`); }
  catch { input = await get(`https://icon.horse/icon/${domain}`); }
  await sharp(input).resize(240, 120, { fit:'contain', background:{ r:255, g:255, b:255, alpha:1 } }).webp({ quality:92 }).toFile(output);
  console.log(`provider ${name}`);
});

const coins = ['btc','eth','usdt','usdc','sol','doge','ltc','bch','xrp','trx','bnb','matic','link','shib','dai','uni'];
const simpleCoin = { xrp:'xrp', trx:'tron', bnb:'bnbchain', matic:'polygon', link:'chainlink', shib:'shibainu', dai:'dai', uni:'uniswap' };
await mapLimit(coins, 8, async ticker => {
  const output = path.join(cryptoDir, `${ticker}.webp`);
  try { await fs.access(output); return; } catch {}
  let input;
  try { input = await get(`https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/color/${ticker}.svg`); }
  catch { input = await get(ticker==='shib' ? 'https://assets.coincap.io/assets/icons/shib@2x.png' : `https://cdn.simpleicons.org/${simpleCoin[ticker] || ticker}`); }
  await sharp(input).resize(128,128,{ fit:'contain' }).webp({ quality:94 }).toFile(output);
  console.log(`crypto ${ticker}`);
});

console.log(`Saved ${Object.keys(games).length} official game covers, ${Object.keys(providers).length} provider marks and ${coins.length} crypto icons`);
