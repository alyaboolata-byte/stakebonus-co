import sharp from '/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp/dist/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const root = path.resolve(import.meta.dirname, '..');
const assets = path.join(root, 'public/assets');
const outDir = path.join(assets, 'banners');
await fs.mkdir(outDir, { recursive: true });
const run = promisify(execFile);
const fontPath = '/opt/codex/runtimes/codex-primary-runtime/dependencies/native/libreoffice-headless/libreoffice/share/fonts/truetype/NotoSans-Bold.ttf';
const tmpDir = path.join(root, '.banner-tmp');
await fs.rm(tmpDir, { recursive: true, force: true });
await fs.mkdir(tmpDir, { recursive: true });

const copy = {
  ru: ['БОНУС 500%', 'ПО ПЕРВОМУ КРИПТОДЕПОЗИТУ'],
  pl: ['BONUS 500%', 'ZA PIERWSZY DEPOZYT W KRYPTOWALUCIE'],
  en: ['500% BONUS', 'ON YOUR FIRST CRYPTO DEPOSIT'],
  pt: ['BÔNUS DE 500%', 'NO PRIMEIRO DEPÓSITO EM CRIPTOMOEDA'],
  uk: ['БОНУС 500%', 'ЗА ПЕРШИЙ КРИПТОДЕПОЗИТ'],
  hi: ['500% बोनस', 'पहली क्रिप्टो जमा पर'],
  uz: ['500% BONUS', 'BIRINCHI KRIPTO DEPOZIT UCHUN'],
  kk: ['500% БОНУС', 'АЛҒАШҚЫ КРИПТОДЕПОЗИТ ҮШІН'],
  tg: ['БОНУСИ 500%', 'БАРОИ АВВАЛИН КРИПТОДЕПОЗИТ'],
  de: ['500 % BONUS', 'AUF DIE ERSTE KRYPTO-EINZAHLUNG'],
  it: ['BONUS DEL 500%', 'SUL PRIMO DEPOSITO IN CRIPTOVALUTA'],
  es: ['BONO DEL 500%', 'EN EL PRIMER DEPÓSITO CON CRIPTOMONEDAS'],
  tr: ['%500 BONUS', 'İLK KRİPTO PARA YATIRIMINDA'],
  az: ['500% BONUS', 'İLK KRİPTO DEPOZİTƏ'],
  hy: ['500% ԲՈՆՈՒՍ', 'ԱՌԱՋԻՆ ԿՐԻՊՏՈԱՎԱՆԴԻ ՀԱՄԱՐ'],
  'ro-md': ['BONUS DE 500%', 'LA PRIMA DEPUNERE ÎN CRIPTOMONEDĂ'],
  fr: ['BONUS DE 500 %', 'SUR LE PREMIER DÉPÔT EN CRYPTOMONNAIE']
};

const esc = (value) => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]);
const fontFor = (text, base, min) => Math.max(min, Math.round(base - Math.max(0, text.length - 15) * 2.3));
async function renderLabel(text, size, color, maxWidth, id) {
  const file = path.join(tmpDir, `${id}.png`);
  await run('convert', ['-background','none','-fill',color,'-font',fontPath,'-pointsize',String(size),`label:${text}`,file]);
  const input = sharp(file);
  const meta = await input.metadata();
  return input.resize({ width: Math.min(meta.width, maxWidth), withoutEnlargement: true }).png().toBuffer();
}

async function makeBanner(locale, lines, width, height, mode) {
  const isMobile = mode === 'mobile';
  const logoWidth = isMobile ? 430 : 330;
  const logo = await sharp(path.join(assets, 'stake-wordmark.png')).resize({ width: logoWidth }).png().toBuffer();
  const mainSize = fontFor(lines[0], isMobile ? 108 : 104, isMobile ? 74 : 76);
  const subSize = fontFor(lines[1], isMobile ? 47 : 42, isMobile ? 31 : 30);
  const x = isMobile ? 76 : 92;
  const mainTop = isMobile ? 770 : 360;
  const subTop = isMobile ? 950 : 520;
  const logoTop = isMobile ? 90 : 76;
  const mainText = await renderLabel(lines[0], mainSize, '#b9fff1', isMobile ? 900 : 760, `${locale}-${mode}-main`);
  const subText = await renderLabel(lines[1], subSize, '#ffffff', isMobile ? 900 : 760, `${locale}-${mode}-sub`);
  const subMeta = await sharp(subText).metadata();
  const overlay = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#081f28" stop-opacity="0.98"/>
          <stop offset="0.43" stop-color="#081f28" stop-opacity="0.90"/>
          <stop offset="0.72" stop-color="#081f28" stop-opacity="0.12"/>
          <stop offset="1" stop-color="#081f28" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="mint" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#ffffff"/>
          <stop offset="0.7" stop-color="#8fffea"/>
          <stop offset="1" stop-color="#54dff5"/>
        </linearGradient>
        <linearGradient id="mobileShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#081f28" stop-opacity="0.05"/>
          <stop offset="0.46" stop-color="#081f28" stop-opacity="0.22"/>
          <stop offset="0.64" stop-color="#081f28" stop-opacity="0.90"/>
          <stop offset="1" stop-color="#081f28" stop-opacity="0.99"/>
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="${width}" height="${height}" fill="${isMobile ? 'url(#mobileShade)' : 'url(#shade)'}"/>
      <rect x="${x}" y="${mainTop}" width="8" height="${subTop - mainTop + subMeta.height + 6}" rx="4" fill="#55f2df" filter="url(#glow)"/>
    </svg>`;

  const base = sharp(path.join(assets, 'banner-base.png')).resize(width, height, { fit: 'cover', position: isMobile ? 'east' : 'center' });
  const output = path.join(outDir, `${locale}-${mode}.webp`);
  await base.composite([
    { input: Buffer.from(overlay), top: 0, left: 0 },
    { input: logo, top: logoTop, left: isMobile ? Math.round((width - logoWidth) / 2) : x + 34 },
    { input: mainText, top: mainTop, left: x + 35 },
    { input: subText, top: subTop, left: x + 38 }
  ]).webp({ quality: 88, effort: 5 }).toFile(output);
}

for (const [locale, lines] of Object.entries(copy)) {
  await makeBanner(locale, lines, 1600, 900, 'hero');
  await makeBanner(locale, lines, 1080, 1350, 'mobile');
  await makeBanner(locale, lines, 1200, 630, 'og');
}
await fs.rm(tmpDir, { recursive: true, force: true });

console.log(`Created ${Object.keys(copy).length * 3} localized banner assets`);
