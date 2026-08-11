/**
 * Genera public/og.png (1200×630) — la vista previa de WhatsApp.
 * Se dibuja como el propio talón de ticket: todo en Space Mono, autoalojado.
 * Ejecutar:  npm run og
 */
import { Resvg } from '@resvg/resvg-js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const font = (p) => fs.readFileSync(path.join(root, p));

const fontBuffers = [
  font('node_modules/@fontsource/space-mono/files/space-mono-latin-400-normal.woff2'),
  font('node_modules/@fontsource/space-mono/files/space-mono-latin-700-normal.woff2'),
];

const C = {
  paper: '#F6F7F9',
  card: '#FFFFFF',
  tint: '#E9EFF6',
  blue: '#8FB3D9',
  blueInk: '#2A5680',
  ink: '#1F2329',
  inkSoft: '#656C76',
  orange: '#ED7B3F',
  orangePale: '#FCE5D6',
};

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.tint}"/>

  <!-- Talón -->
  <rect x="48" y="48" width="1104" height="534" rx="30" fill="${C.card}"
        stroke="${C.blue}" stroke-width="3" stroke-dasharray="10 8"/>

  <!-- Cabecera -->
  <text x="96" y="132" font-family="Space Mono" font-weight="400" font-size="26"
        letter-spacing="3" fill="${C.blueInk}">MEDIA KIT · PROPUESTA DE COLABORACIÓN</text>
  <text x="1104" y="132" text-anchor="end" font-family="Space Mono" font-weight="400"
        font-size="26" fill="${C.inkSoft}">SERIE TR · N.º 0420</text>

  <text x="96" y="196" font-family="Space Mono" font-weight="700" font-size="44"
        fill="${C.ink}">@elprospectove</text>

  <!-- Cifra estrella -->
  <text x="94" y="336" font-family="Space Mono" font-weight="700" font-size="132"
        fill="${C.blueInk}">41.800</text>
  <text x="600" y="336" font-family="Space Mono" font-weight="400" font-size="40"
        fill="${C.inkSoft}">seguidores</text>
  <text x="96" y="398" font-family="Space Mono" font-weight="400" font-size="30"
        fill="${C.inkSoft}">5 canales · ~15.000 impresiones por pieza</text>

  <!-- Línea de corte perforada + muescas troqueladas -->
  <line x1="48" y1="440" x2="1152" y2="440" stroke="${C.blue}" stroke-width="3" stroke-dasharray="9 8"/>
  <circle cx="48" cy="440" r="27" fill="${C.tint}"/>
  <circle cx="1152" cy="440" r="27" fill="${C.tint}"/>

  <!-- Precios como montos de ticket -->
  <text x="110" y="512" font-family="Space Mono" font-weight="400" font-size="26" fill="${C.inkSoft}">TICKET</text>
  <text x="110" y="568" font-family="Space Mono" font-weight="700" font-size="60" fill="${C.ink}">$200</text>

  <text x="470" y="512" font-family="Space Mono" font-weight="400" font-size="26" fill="${C.inkSoft}">TRIPLETA</text>
  <text x="470" y="568" font-family="Space Mono" font-weight="700" font-size="60" fill="${C.ink}">$420</text>

  <text x="850" y="512" font-family="Space Mono" font-weight="400" font-size="26" fill="${C.inkSoft}">POZO</text>
  <text x="850" y="568" font-family="Space Mono" font-weight="700" font-size="60" fill="${C.ink}">$800</text>

  <!-- Sello naranja rotado, estampado a mano -->
  <g transform="rotate(-6 730 540)">
    <rect x="632" y="520" width="200" height="40" rx="6" fill="${C.orangePale}" stroke="${C.orange}" stroke-width="3"/>
    <text x="732" y="547" text-anchor="middle" font-family="Space Mono" font-weight="700"
          font-size="22" letter-spacing="2" fill="${C.ink}">RECOMENDADO</text>
  </g>
</svg>`;

const resvg = new Resvg(svg, {
  font: { loadSystemFonts: false, fontBuffers, defaultFontFamily: 'Space Mono' },
  fitTo: { mode: 'width', value: 1200 },
});
const png = resvg.render().asPng();

const out = path.join(root, 'public', 'og.png');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, png);
console.log(`✓ OG generada: public/og.png (${(png.length / 1024).toFixed(1)} KB)`);
