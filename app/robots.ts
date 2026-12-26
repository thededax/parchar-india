import { MetadataRoute } from 'next'
import { BRAND_CONFIG } from '@/constants/siteContent'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${BRAND_CONFIG.website}/sitemap.xml`,
  }
}
