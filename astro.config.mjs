// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://superarrmar.com',
  integrations: [sitemap()],
  // CSS dentro del HTML: una petición bloqueante menos antes del primer pintado (Astro añade su hash a la CSP)
  build: { inlineStylesheets: 'always' },
  // Sin bloques de código en el contenido; Shiki mete estilos inline que chocan con la CSP
  markdown: { syntaxHighlight: false },
  // CSP con hashes: Astro calcula el hash de cada <script>/<style> inline y lo pone en un <meta>,
  // así no hace falta 'unsafe-inline'. frame-ancestors no funciona en <meta>; va en netlify.toml.
  security: {
    csp: {
      algorithm: 'SHA-384',
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https:",
        "font-src 'self' data:",
        "connect-src 'self'",
        'frame-src https://maps.google.com https://www.google.com',
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: { resources: ["'self'"] },
      styleDirective: { resources: ["'self'"] },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
