import type { Metadata } from 'next'
import HeroSection from '@/components/sections/home/HeroSection'
import TickerSection from '@/components/sections/home/TickerSection'
import ManifestoSection from '@/components/sections/home/ManifestoSection'
import ServicesSection from '@/components/sections/home/ServicesSection'
import WhyUsSection from '@/components/sections/home/WhyUsSection'
import CommercialReelsTeaser from '@/components/sections/home/CommercialReelsTeaser'
import TestimonialsSection from '@/components/sections/home/TestimonialsSection'
import FinalCTASection from '@/components/sections/home/FinalCTASection'
import { BRAND_CONFIG } from '@/constants/siteContent'

const HOME_TITLE = 'Parchar India — Branding & AI Growth Studio in Bhagalpur'
const HOME_DESCRIPTION =
  'Story-first branding, commercial reels, web design & AI marketing systems from Bhagalpur, Bihar. Turn your business story into real customer growth.'

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: BRAND_CONFIG.website },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BRAND_CONFIG.name,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: BRAND_CONFIG.website,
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
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ['/og-image.png'],
  },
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
      <TestimonialsSection />
      <FinalCTASection />
    </>
  )
}
