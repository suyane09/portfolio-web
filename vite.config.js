import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { segments, segmentPath } from './src/data/segments.js'
import { resolve } from 'node:path'

/**
 * Descobre a URL pública do site (usada em canonical, Open Graph, sitemap e robots).
 * Ordem: VITE_SITE_URL -> URL de produção da Vercel -> valor provisório.
 */
function resolveSiteUrl(env) {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const url =
    env.VITE_SITE_URL || (vercel ? `https://${vercel}` : 'https://orbitweboficial.vercel.app')
  return url.replace(/\/+$/, '')
}

function seoFiles(siteUrl, verificationToken) {
  return {
    name: 'seo-files',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => {
        const page = html.replaceAll('__SITE_URL__', siteUrl)
        // Search Console verification requires the account-specific public token.
        const verified = /^[A-Za-z0-9_-]+$/.test(verificationToken || '')
        return verified ? page.replace('</head>', '<meta name="google-site-verification" content="'+verificationToken+'">\n</head>') : page
      },
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc></url>\n  ${segments.map(segment => `<url><loc>${siteUrl}${segmentPath(segment.slug)}</loc></url>`).join('\n  ')}\n  <url><loc>${siteUrl}/politica-de-privacidade/</loc></url>\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), seoFiles(resolveSiteUrl(env), env.VITE_GOOGLE_SITE_VERIFICATION)],
    build: {
      rolldownOptions: {
        input: Object.fromEntries([['main', resolve('index.html')], ...segments.map(s => [s.slug, resolve(s.slug, 'index.html')]), ['privacidade', resolve('politica-de-privacidade', 'index.html')], ['404', resolve('404.html')]]),
      },
    },
  }
})

