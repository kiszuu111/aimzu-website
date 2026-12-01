import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

/**
 * Public URL of the deployed site (used for canonical links, Open Graph images and the sitemap).
 * Set SITE_URL in Cloudflare Pages → Settings → Environment variables once you know your *.pages.dev address.
 */
const SITE_URL = (process.env.SITE_URL || 'https://aimzu.pages.dev').replace(/\/+$/, '');

const PAGES = ['/', '/privacy'];

function siteUrlPlugin(): Plugin {
  return {
    name: 'aimzu-site-url',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE_URL),
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          PAGES.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n') +
          `\n</urlset>\n`
      });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n` });
    }
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrlPlugin()],
  build: {
    target: 'es2022',
    // Three.js (hero animation) is a separate, lazily loaded ~540 kB chunk – expected
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html')
      }
    }
  }
});
