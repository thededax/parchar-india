import type { Metadata } from 'next'
import AboutPageClient from './AboutPageClient'

export const metadata: Metadata = {
  title: 'About Parchar India — Our Story & Philosophy',
  description: 'Learn about Parchar India — Bhagalpur\'s premier marketing agency. Our story, philosophy, and the vision that drives us.',
  alternates: { canonical: 'https://parchar-india.netlify.app/about' },
}

export default function AboutPage() {
  return <AboutPageClient />
}
