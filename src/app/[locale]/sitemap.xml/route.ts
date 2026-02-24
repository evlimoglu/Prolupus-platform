import { SITE } from '@/lib/seo/site'
import { isLocale } from '@/lib/i18n/locales'
import { computeSiteLastmod } from '@/lib/seo/lastmod'

export const runtime = 'nodejs'
export const dynamic = 'force-static'

export async function GET(
  _req: Request,
  ctx: { params: { locale?: string } }
) {
  const localeParam = ctx?.params?.locale
  const locale =
    typeof localeParam === 'string' && isLocale(localeParam)
      ? localeParam
      : SITE.defaultLocale

  const base = SITE.url.replace(/\/$/, '')
  const lastmodRaw = computeSiteLastmod()
  const lastmod = new Date(lastmodRaw).toISOString().split('T')[0]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${base}/${locale}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  })
}
