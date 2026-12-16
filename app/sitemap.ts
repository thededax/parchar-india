import { MetadataRoute } from 'next'
import { BRAND_CONFIG, PORTFOLIO_CASE_STUDIES } from '@/constants/siteContent'

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date().toISOString().split('T')[0]
  const staticRoutes = ['', '/about', '/services', '/portfolio', '/contact', '/privacy-policy', '/terms']

  const staticEntries = staticRoutes.map((route) => ({
    url: `${BRAND_CONFIG.website}${route}`,
    lastModified: today,
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : route === '/privacy-policy' || route === '/terms' ? 0.4 : 0.8,
  }))

  const portfolioEntries = PORTFOLIO_CASE_STUDIES.map((item) => ({
    url: `${BRAND_CONFIG.website}/portfolio/${item.slug}`,
    lastModified: today,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticEntries, ...portfolioEntries]
}
