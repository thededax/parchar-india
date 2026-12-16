import type { Metadata } from 'next'
import HeroSection from '@/components/sections/home/HeroSection'
import TickerSection from '@/components/sections/home/TickerSection'
import ManifestoSection from '@/components/sections/home/ManifestoSection'
import ServicesSection from '@/components/sections/home/ServicesSection'
import WhyUsSection from '@/components/sections/home/WhyUsSection'
import CommercialReelsTeaser from '@/components/sections/home/CommercialReelsTeaser'
import PortfolioTeaser from '@/components/sections/home/PortfolioTeaser'
import TestimonialsSection from '@/components/sections/home/TestimonialsSection'
import StatsSection from '@/components/sections/home/StatsSection'
import FinalCTASection from '@/components/sections/home/FinalCTASection'
import { BRAND_CONFIG } from '@/constants/siteContent'

export const metadata: Metadata = {
  title: 'Parchar India — We Craft Stories | Story-First Marketing & AI Growth',
  description:
    'Parchar India is a story-first branding, marketing, and AI-powered growth studio in Bhagalpur, Bihar. Every business has a story — we turn yours into growth.',
  alternates: { canonical: BRAND_CONFIG.website },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TickerSection />
      <ManifestoSection />
      <ServicesSection />
      <WhyUsSection />
      <CommercialReelsTeaser />
      <PortfolioTeaser />
      <TestimonialsSection />
      <StatsSection />
      <FinalCTASection />
    </>
  )
}
