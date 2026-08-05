import type { Metadata } from 'next'
import './globals.css'
import { Cinzel, Lato, Cormorant_Garamond, Libre_Baskerville } from 'next/font/google'
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/layout/PageTransition'
import CustomCursor from '@/components/ui/CustomCursor'
import ScrollProgress from '@/components/ui/ScrollProgress'
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp'

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  display: 'swap',
  variable: '--font-cinzel',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-lato',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
})

const baskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-baskerville',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://parchar-india.netlify.app'),
  title: 'Parchar India — Timeless Messages. Lasting Impact.',
  description:
    'Parchar India is a full-service marketing and social media agency in Bhagalpur, Bihar. We help Indian businesses communicate powerfully, build iconic brands, and grow faster.',
  keywords: [
    'marketing agency Bhagalpur',
    'social media agency Bihar',
    'digital marketing India',
    'Parchar India',
    'branding agency Bihar',
    'content creation Bhagalpur',
    'advertising agency Bihar',
  ],
  authors: [{ name: 'Parchar India' }],
  openGraph: {
    title: 'Parchar India — Timeless Messages. Lasting Impact.',
    description: 'Full-service marketing & social media agency for Indian businesses.',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Parchar India — Timeless Messages. Lasting Impact.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Parchar India — Timeless Messages. Lasting Impact.',
    description: 'Full-service marketing & social media agency for Indian businesses.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${cinzel.variable} ${lato.variable} ${cormorant.variable} ${baskerville.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:bg-vintage-amber focus:text-vintage-charcoal focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to main content
        </a>

        <SmoothScrollProvider>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />

          <PageTransition>
            <main id="main-content">{children}</main>
          </PageTransition>

          <Footer />
          <FloatingWhatsApp />
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
