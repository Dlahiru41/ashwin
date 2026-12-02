import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Public site URL, used for absolute social-preview links (og:image, og:url, canonical).
 * Priority: SITE_URL env var (set this once you have a custom domain)
 *         → Vercel's production domain (provided automatically on Vercel builds)
 *         → empty (local dev; relative links are fine there).
 */
const siteUrl = (
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/$/, '')

function seoUrls(): Plugin {
  return {
    name: 'seo-urls',
    transformIndexHtml(html) {
      const out = html.replaceAll('__SITE_URL__', siteUrl)
      if (!siteUrl) return out
      return out.replace(
        '<!-- seo:url -->',
        `<link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />`,
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoUrls()],
})
