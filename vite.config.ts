import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * The site's public address, e.g. https://bhoomika.vercel.app (no trailing slash).
 * Set VITE_SITE_URL to use your own domain. On Vercel it falls back to the project's
 * production domain, which Vercel provides to every build. Empty when unknown.
 */
function siteUrl(env: Record<string, string>): string {
  const explicit = env.VITE_SITE_URL ?? '';
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL ?? '';
  const url = explicit || (vercel ? `https://${vercel}` : '');
  return url.replace(/\/+$/, '');
}

/**
 * Search and link-preview extras that need the full address:
 * absolute Open Graph/Twitter image and page URLs, a canonical link, robots.txt and sitemap.xml.
 * Without an address the build still works: previews use relative URLs and robots.txt has no sitemap line.
 */
function seo(url: string): Plugin {
  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      const abs = (path: string) => (url ? `${url}${path}` : path);
      let out = html.replaceAll('%OG_IMAGE%', abs('/og-image.jpg')).replaceAll('%SITE_URL%', abs('/'));
      if (!url) {
        // No known address yet: drop the tags that must be absolute.
        out = out.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta property="og:url"[^>]*>/, '');
        out = out.replace(/\s*"url": "[^"]*",/, '').replace(/\s*"image": "[^"]*",/, '');
      }
      return out;
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(url ? [`Sitemap: ${url}/sitemap.xml`] : []), ''].join('\n');
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      if (url) {
        const today = new Date().toISOString().slice(0, 10);
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}/</loc><lastmod>${today}</lastmod></url>
</urlset>
`;
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  // Load every variable (not only VITE_ ones) so Vercel's system variables are visible here too.
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env } as Record<string, string>;
  return {
    plugins: [react(), seo(siteUrl(env))],
    build: {
      target: 'es2022',
      // Keep the warning meaningful: the Professional route should stay far below this.
      chunkSizeWarningLimit: 400,
    },
  };
});
