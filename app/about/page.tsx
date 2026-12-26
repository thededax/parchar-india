import type { Metadata } from 'next'
import AboutPageClient from './AboutPageClient'
import { BRAND_CONFIG } from '@/constants/siteContent'

const ABOUT_TITLE = 'About Parchar India | Our Story & Roots in Bhagalpur'
const ABOUT_DESCRIPTION =
  'Meet Parchar India — founded in 2024 in Bhagalpur, Bihar. Our story-first philosophy blends heritage storytelling with practical AI growth systems.'
const ABOUT_URL = `${BRAND_CONFIG.website}/about`

export const metadata: Metadata = {
  title: { absolute: ABOUT_TITLE },
  description: ABOUT_DESCRIPTION,
  alternates: { canonical: ABOUT_URL },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BRAND_CONFIG.name,
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    url: ABOUT_URL,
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
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    images: ['/og-image.png'],
  },
}

export default function AboutPage() {
  return <AboutPageClient />
}
