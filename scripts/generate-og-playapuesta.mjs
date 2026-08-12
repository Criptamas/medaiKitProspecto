/**
 * Genera public/og-playapuesta.png (1200×630) — vista previa de WhatsApp
 * para la propuesta de /playapuesta. Mismo talón de ticket, todo en Space Mono.
 * Ejecutar:  npm run og:pp
 */
import { Resvg } from '@resvg/resvg-js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
// Resuelve las fuentes por el módulo (funciona aunque node_modules esté en el
// repo padre, p. ej. al ejecutar desde un git worktree).
const font = (pkgPath) => fs.readFileSync(require.resolve(pkgPath));

const fontBuffers = [
  font('@fontsource/space-mono/files/space-mono-latin-400-normal.woff2'),
  font('@fontsource/space-mono/files/space-mono-latin-700-normal.woff2'),
  font('@fontsource/space-mono/files/space-mono-latin-ext-400-normal.woff2'),
  font('@fontsource/space-mono/files/space-mono-latin-ext-700-normal.woff2'),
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
  <text x="96" y="126" font-family="Space Mono" font-weight="400" font-size="26"
        letter-spacing="3" fill="${C.blueInk}">PROPUESTA DE COLABORACIÓN</text>
  <text x="1104" y="126" text-anchor="end" font-family="Space Mono" font-weight="400"
        font-size="26" fill="${C.inkSoft}">SERIE TR · N.º 0250</text>

  <!-- Marca -->
  <text x="96" y="198" font-family="Space Mono" font-weight="700" font-size="46"
        fill="${C.ink}">Playapuesta × El Prospecto</text>

  <!-- Gancho -->
  <text x="96" y="254" font-family="Space Mono" font-weight="400" font-size="32"
        fill="${C.blueInk}">Deja de alquilar audiencias ajenas.</text>

  <!-- Línea de corte perforada + muescas troqueladas -->
  <line x1="48" y1="308" x2="1152" y2="308" stroke="${C.blue}" stroke-width="3" stroke-dasharray="9 8"/>
  <circle cx="48" cy="308" r="27" fill="${C.tint}"/>
  <circle cx="1152" cy="308" r="27" fill="${C.tint}"/>

  <!-- Cifra estrella: la tarifa -->
  <text x="92" y="454" font-family="Space Mono" font-weight="700" font-size="140"
        fill="${C.blueInk}">$250</text>
  <text x="452" y="454" font-family="Space Mono" font-weight="400" font-size="40"
        fill="${C.inkSoft}">/ mes</text>

  <!-- Sello naranja rotado -->
  <g transform="rotate(-6 775 406)">
    <rect x="650" y="380" width="250" height="52" rx="8" fill="${C.orangePale}" stroke="${C.orange}" stroke-width="3"/>
    <text x="775" y="414" text-anchor="middle" font-family="Space Mono" font-weight="700"
          font-size="26" letter-spacing="2" fill="${C.ink}">TODO INCLUIDO</text>
  </g>

  <!-- Qué incluye -->
  <text x="96" y="514" font-family="Space Mono" font-weight="400" font-size="26"
        fill="${C.inkSoft}">5 publicaciones diarias · historias a diario</text>
  <text x="96" y="552" font-family="Space Mono" font-weight="400" font-size="26"
        fill="${C.inkSoft}">1 anuncio en tu cuenta · colab. @elprospectove</text>
</svg>`;

const resvg = new Resvg(svg, {
  font: { loadSystemFonts: false, fontBuffers, defaultFontFamily: 'Space Mono' },
  fitTo: { mode: 'width', value: 1200 },
});
const png = resvg.render().asPng();

const out = path.join(root, 'public', 'og-playapuesta.png');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, png);
console.log(`✓ OG generada: public/og-playapuesta.png (${(png.length / 1024).toFixed(1)} KB)`);
