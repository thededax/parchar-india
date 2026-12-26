import type { Metadata } from 'next'
import ServicesPageClient from './ServicesPageClient'
import { BRAND_CONFIG } from '@/constants/siteContent'
import { SERVICES_FAQ_DATA } from '@/constants/content'

const SERVICES_TITLE = 'Branding, Reels, Web & AI Growth Services | Parchar India'
const SERVICES_DESCRIPTION =
  'Six craft disciplines: Social Media, Commercial Reels, Brand Identity, Meta & Google Ads, Web Design, and AI Growth Systems for Indian businesses.'
const SERVICES_URL = `${BRAND_CONFIG.website}/services`

export const metadata: Metadata = {
  title: { absolute: SERVICES_TITLE },
  description: SERVICES_DESCRIPTION,
  alternates: { canonical: SERVICES_URL },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BRAND_CONFIG.name,
    title: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
    url: SERVICES_URL,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Parchar India — We Craft Stories',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
    images: ['/og-image.png'],
  },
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
