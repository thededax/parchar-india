import type { Metadata } from 'next'
import { Suspense } from 'react'
import ContactPageClient from './ContactPageClient'
import { BRAND_CONFIG } from '@/constants/siteContent'

const CONTACT_TITLE = 'Contact Parchar India | Book a Free 30-Min Strategy Call'
const CONTACT_DESCRIPTION =
  'Start your brand story or AI marketing campaign with Parchar India in Bhagalpur, Bihar. Reach us via WhatsApp, email, or our inquiry form.'
const CONTACT_URL = `${BRAND_CONFIG.website}/contact`

export const metadata: Metadata = {
  title: { absolute: CONTACT_TITLE },
  description: CONTACT_DESCRIPTION,
  alternates: { canonical: CONTACT_URL },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BRAND_CONFIG.name,
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    url: CONTACT_URL,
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
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    images: ['/og-image.png'],
  },
}

export default function ContactPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-vintage-cream">
        <div className="text-center">
          <div className="font-cinzel font-black text-vintage-maroon text-2xl uppercase mb-2">Loading...</div>
          <div className="w-12 h-[3px] bg-vintage-amber mx-auto" />
        </div>
      </div>
    }>
      <ContactPageClient />
    </Suspense>
  )
}
