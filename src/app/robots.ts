import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// robots.txt: libera o site para o Google e informa onde está o sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
