// Generates all website images (run with `npm run images`, results are committed to public/):
//  • public/screens/*.webp      – optimized app screenshots (from assets-src/screens-raw/*.png, 2880×1800)
//  • public/favicon.svg / *.png  – favicon + app icons from the real AIMZU monogram geometry
//  • public/og-image.png         – 1200×630 social preview (Discord, X, LinkedIn …)
//
// The raw screenshots are taken from the real desktop app with SAMPLE data (dev test data + synthetic
// KovaaK's runs), never with personal data.

import sharp from 'sharp';
import { mkdirSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { LOGO_HEIGHT, LOGO_POLYGONS, LOGO_WIDTH, polygonToPath } from '../src/lib/logo.ts';

const ROOT = join(import.meta.dirname, '..');
const RAW = join(ROOT, 'assets-src', 'screens-raw');
const PUB = join(ROOT, 'public');
const SCREENS = join(PUB, 'screens');
mkdirSync(SCREENS, { recursive: true });

const BLUE = '#397BFF';
const CYAN = '#55C8FF';
const BG = '#07090D';

// ───────────── Logo as SVG ─────────────
const logoPaths = LOGO_POLYGONS.map(polygonToPath).join(' ');
/** Monogram path group, scaled to `h` px height, positioned at x/y. */
function logoGroup(x, y, h, fill) {
  const s = h / LOGO_HEIGHT;
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="${logoPaths}" fill="${fill}"/></g>`;
}
const gradient = (id) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0.35"><stop offset="0" stop-color="${BLUE}"/><stop offset="1" stop-color="${CYAN}"/></linearGradient>`;

function iconSvg(size, { padding = 0.2, rounded = true } = {}) {
  const inner = size * (1 - padding * 2);
  const h = Math.min(inner / (LOGO_WIDTH / LOGO_HEIGHT), inner);
  const w = h * (LOGO_WIDTH / LOGO_HEIGHT);
  const x = (size - w) / 2;
  const y = (size - h) / 2;
  const r = rounded ? size * 0.22 : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>${gradient('g')}<radialGradient id="glow" cx="0.5" cy="0.35" r="0.75"><stop offset="0" stop-color="#16233a"/><stop offset="1" stop-color="#0a0e15"/></radialGradient></defs>
  <rect width="${size}" height="${size}" rx="${r}" fill="url(#glow)"/>
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="${r}" fill="none" stroke="rgba(85,200,255,0.18)"/>
  ${logoGroup(x, y, h, 'url(#g)')}
</svg>`;
}

// favicon.svg: transparent background works on light and dark browser tabs thanks to the gradient fill
const favSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 ${(LOGO_WIDTH + 12).toFixed(2)} ${LOGO_HEIGHT + 12}"><defs>${gradient('g')}</defs><path d="${logoPaths}" fill="url(#g)"/></svg>\n`;
writeFileSync(join(PUB, 'favicon.svg'), favSvg);
writeFileSync(join(PUB, 'logo.svg'), favSvg);

for (const [file, size, opts] of [
  ['favicon-32.png', 32, { padding: 0.08 }],
  ['apple-touch-icon.png', 180, { padding: 0.2, rounded: false }],
  ['icon-192.png', 192, { padding: 0.2 }],
  ['icon-512.png', 512, { padding: 0.2 }]
]) {
  await sharp(Buffer.from(iconSvg(size, opts))).png().toFile(join(PUB, file));
}
console.log('icons ✓');

// ───────────── Screenshots → WebP ─────────────
// Ein Unterordner je Website-Sprache (en/de/fr) – die App wird in derselben Sprache gezeigt wie die Seite.
let shots = 0;
for (const lng of existsSync(RAW) ? readdirSync(RAW).filter((d) => /^[a-z]{2}$/.test(d)) : []) {
  const out = join(SCREENS, lng);
  mkdirSync(out, { recursive: true });
  for (const f of readdirSync(join(RAW, lng)).filter((x) => x.endsWith('.png'))) {
    const name = basename(f, '.png');
    for (const w of [1600, 960]) {
      await sharp(join(RAW, lng, f)).resize({ width: w }).webp({ quality: 84, effort: 6, smartSubsample: true }).toFile(join(out, `${name}-${w}.webp`));
    }
    shots++;
  }
}
console.log(`screens ✓ (${shots})`);

// ───────────── Open Graph image 1200×630 ─────────────
const W = 1200;
const H = 630;
const shotW = 700;
const shotH = Math.round(shotW * (1800 / 2880));
const shot = existsSync(join(RAW, 'en', 'home.png'))
  ? await sharp(join(RAW, 'en', 'home.png'))
      .resize({ width: shotW })
      .composite([{ input: Buffer.from(`<svg width="${shotW}" height="${shotH}"><rect width="${shotW}" height="${shotH}" rx="14" fill="#fff"/></svg>`), blend: 'dest-in' }])
      .png()
      .toBuffer()
  : null;

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    ${gradient('g')}
    <radialGradient id="a" cx="0.78" cy="0.15" r="0.65"><stop offset="0" stop-color="${BLUE}" stop-opacity="0.38"/><stop offset="1" stop-color="${BLUE}" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="0.1" cy="1" r="0.6"><stop offset="0" stop-color="${CYAN}" stop-opacity="0.14"/><stop offset="1" stop-color="${CYAN}" stop-opacity="0"/></radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0.38" stop-color="${BG}" stop-opacity="1"/><stop offset="0.62" stop-color="${BG}" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect width="${W}" height="${H}" fill="url(#a)"/>
  <rect width="${W}" height="${H}" fill="url(#b)"/>
</svg>`;
const ogText = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${gradient('g')}<linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0.36" stop-color="${BG}" stop-opacity="1"/><stop offset="0.6" stop-color="${BG}" stop-opacity="0"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#fade)"/>
  ${logoGroup(72, 78, 62, 'url(#g)')}
  <text x="${72 + (62 / LOGO_HEIGHT) * LOGO_WIDTH + 20}" y="128" font-family="Bahnschrift, 'Segoe UI', Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="8" fill="#F5F7FA">AIMZU</text>
  <text x="72" y="300" font-family="Bahnschrift, 'Segoe UI', Arial, sans-serif" font-size="66" font-weight="700" fill="#F5F7FA">TRAIN SMARTER.</text>
  <text x="72" y="374" font-family="Bahnschrift, 'Segoe UI', Arial, sans-serif" font-size="66" font-weight="700" fill="url(#g)">PLAY BETTER.</text>
  <text x="72" y="436" font-family="'Segoe UI', Arial, sans-serif" font-size="26" fill="#929BAA">Your competitive performance, all in one place.</text>
  <text x="72" y="548" font-family="'Segoe UI', Arial, sans-serif" font-size="20" fill="#929BAA">Valorant stats · RR tracking · KovaaK's analytics · Warm-ups</text>
  <text x="72" y="578" font-family="'Segoe UI', Arial, sans-serif" font-size="18" fill="#5d6675">Windows desktop app</text>
</svg>`;

const layers = [];
if (shot) layers.push({ input: shot, left: W - shotW + 120, top: 150 });
layers.push({ input: Buffer.from(ogText), left: 0, top: 0 });
await sharp(Buffer.from(ogSvg)).composite(layers).png({ compressionLevel: 9 }).toFile(join(PUB, 'og-image.png'));
console.log('og-image ✓');
