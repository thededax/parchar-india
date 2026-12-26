import type { Metadata } from 'next'
import { Suspense } from 'react'
import PortfolioPageClient from './PortfolioPageClient'
import { BRAND_CONFIG } from '@/constants/siteContent'

const PORTFOLIO_TITLE = 'Portfolio — 22 Reels & Case Studies | Parchar India'
const PORTFOLIO_DESCRIPTION =
  'Explore 22 commercial reels for Tanishq, Helios, Taneira, Mia by Tanishq & Titan Eye+, plus five 5-act Brand Story Blueprints.'
const PORTFOLIO_URL = `${BRAND_CONFIG.website}/portfolio`

export const metadata: Metadata = {
  title: { absolute: PORTFOLIO_TITLE },
  description: PORTFOLIO_DESCRIPTION,
  alternates: { canonical: PORTFOLIO_URL },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BRAND_CONFIG.name,
    title: PORTFOLIO_TITLE,
    description: PORTFOLIO_DESCRIPTION,
    url: PORTFOLIO_URL,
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
    title: PORTFOLIO_TITLE,
    description: PORTFOLIO_DESCRIPTION,
    images: ['/og-image.png'],
  },
}

export default function PortfolioPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-vintage-cream">
          <div className="text-center">
            <div className="font-cinzel font-black text-vintage-maroon text-2xl uppercase mb-2">
              Loading Portfolio...
            </div>
            <div className="w-12 h-[3px] bg-vintage-amber mx-auto" />
          </div>
        </div>
      }
    >
      <PortfolioPageClient />
    </Suspense>
  )
}
