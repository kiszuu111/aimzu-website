import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

/**
 * Public URL of the deployed site (canonical links, Open Graph images, sitemap) and the path the site lives under.
 *  • GitHub Pages (current):  SITE_URL=https://kiszuu111.github.io/aimzu-website  BASE_PATH=/aimzu-website/  (set in .github/workflows/deploy.yml)
 *  • Own domain / Cloudflare Pages: SITE_URL=https://<project>.pages.dev, BASE_PATH unset (= "/")
 */
const SITE_URL = (process.env.SITE_URL || 'https://kiszuu111.github.io/aimzu-website').replace(/\/+$/, '');
const BASE_PATH = process.env.BASE_PATH || '/';

const PAGES = ['/', '/privacy'];

// Static hosts like GitHub Pages cannot send custom headers (public/_headers only works on Cloudflare),
// so the same Content-Security-Policy is also delivered as a meta tag.
const CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.github.com https://gabdyufrzxmvttwkcpyq.supabase.co; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests";

function sitePlugin(): Plugin {
  return {
    name: 'aimzu-site',
    transformIndexHtml: {
      order: 'pre',
      handler: (html, ctx) => {
        let out = html.replaceAll('%SITE_URL%', SITE_URL);
        if (!ctx.server) out = out.replace('<head>', `<head>\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />\n    <meta name="referrer" content="strict-origin-when-cross-origin" />`);
        return out;
      }
    },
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
  base: BASE_PATH,
  plugins: [react(), tailwindcss(), sitePlugin()],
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
