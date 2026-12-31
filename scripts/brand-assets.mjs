// Optional offline export. The application and CI only use the committed files.
import { createRequire } from 'node:module';
import { Buffer } from 'node:buffer';
import fs from 'node:fs';
const sharp = createRequire(import.meta.url)('sharp');
const icon = fs.readFileSync('public/favicon.svg');
for (const [size, file] of [
  [96, 'favicon'],
  [180, 'apple-touch-icon'],
]) {
  await sharp(icon, { density: 288 })
    .resize(size, size)
    .flatten({ background: '#0b0e14' })
    .png()
    .toFile('public/' + file + '.png');
}

fs.mkdirSync('public/social', { recursive: true });
const portrait = await sharp(
  'public/assets/media/profile/cleriston-pereira.webp',
)
  .resize(392, 490)
  .png()
  .toBuffer();
const mark = await sharp(icon, { density: 144 }).resize(68).png().toBuffer();
for (const [language, role] of Object.entries({
  pt: 'Desenvolvedor Full Stack &amp; Mobile',
  en: 'Full Stack &amp; Mobile Developer',
})) {
  const art = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<defs>
<radialGradient id="light" cx="77%" cy="45%" r="65%"><stop stop-color="#123e50"/><stop offset="1" stop-color="#0b0e14"/></radialGradient>
<linearGradient id="ink"><stop stop-color="#69daff"/><stop offset="1" stop-color="#ac89ff"/></linearGradient>
</defs>
<rect width="1200" height="630" fill="url(#light)"/>
<path d="M170 101H676L742 35H1200M0 574H610L688 496V228L720 196" fill="none" stroke="#69daff" opacity=".26" stroke-width="2"/>
<path d="M748 141V53H836M1042 577H1130V489" stroke="#69daff" stroke-width="3" fill="none"/>
<g font-family="Segoe UI, sans-serif">
<g font-size="100" font-weight="bold" letter-spacing="-4">
<text x="82" y="244" fill="#ecedf6">Cleriston</text>
<text x="82" y="350" fill="url(#ink)">Pereira.</text>
</g>
<text x="86" y="425" font-size="32" fill="#ecedf6">${role}</text>
<text x="87" y="490" font-size="25" fill="#69daff" letter-spacing="1">Java · Spring Boot · React · Kotlin</text>
</g></svg>`;
  await sharp(Buffer.from(art))
    .composite([
      { input: mark, left: 80, top: 66 },
      { input: portrait, left: 748, top: 70 },
    ])
    .jpeg({ quality: 91, chromaSubsampling: '4:4:4', mozjpeg: true })
    .toFile('public/social/' + language + '.jpg');
}
