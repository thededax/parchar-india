import type { Metadata } from 'next'
import ServicesPageClient from './ServicesPageClient'
import { BRAND_CONFIG } from '@/constants/siteContent'
import { SERVICES_FAQ_DATA } from '@/constants/content'

export const metadata: Metadata = {
  title: 'Services & Pricing — Story-First Marketing & AI Systems',
  description:
    'Explore Parchar India services: Social Media Management, Content Creation, Brand Identity, Digital Advertising, Website Design, and AI-Powered Growth Systems.',
  alternates: { canonical: `${BRAND_CONFIG.website}/services` },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: SERVICES_FAQ_DATA.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
}

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ServicesPageClient />
    </>
  )
}
