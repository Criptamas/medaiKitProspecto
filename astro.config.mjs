// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/data/site';

// Media kit @elprospectove — landing estática, cero JS de cliente.
export default defineConfig({
  site: site.domain,
  output: 'static',
  trailingSlash: 'never',
  compressHTML: true,
  vite: {
    // Cast: Astro empaqueta su propia copia de Vite; los tipos Plugin de ambas
    // copias chocan aunque en runtime el plugin funciona sin problema.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
