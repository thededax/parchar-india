import type { Metadata } from 'next'
import { Suspense } from 'react'
import PortfolioPageClient from './PortfolioPageClient'

export const metadata: Metadata = {
  title: 'Portfolio — Parchar India | Commercial Reels & Brand Story Blueprints',
  description:
    'Explore Parchar India\'s portfolio of 22 commercial reels for Tanishq, Helios, Taneira, Mia by Tanishq, and Titan Eye+, plus our 5-act Brand Story Blueprints.',
  alternates: { canonical: 'https://parchar-india.netlify.app/portfolio' },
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
