import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/seo/site'

export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.NODE_ENV === 'production'
  const baseUrl = SITE?.url?.replace(/\/$/, '') || 'http://localhost:3000'

  return {
    rules: [
      {
        userAgent: '*',
        allow: isProd ? '/' : '/',
        disallow: [],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
