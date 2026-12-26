import type { Metadata } from 'next'
import './globals.css'
import {
  Cinzel,
  Lato,
  Cormorant_Garamond,
  Libre_Baskerville,
} from 'next/font/google'
import localFont from 'next/font/local'
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollProgress from '@/components/ui/ScrollProgress'
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp'
import { BRAND_CONFIG } from '@/constants/siteContent'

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

const devanagari = localFont({
  src: [
    { path: './fonts/noto-devanagari-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/noto-devanagari-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/noto-devanagari-700.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-devanagari',
})

export const metadata: Metadata = {
  metadataBase: new URL(BRAND_CONFIG.website),
  title: {
    default: 'Parchar India — Branding & AI Growth Studio in Bhagalpur',
    template: '%s | Parchar India',
  },
  description:
    'Story-first branding, commercial reels, web design & AI marketing systems from Bhagalpur, Bihar. Turn your business story into real customer growth.',
  authors: [{ name: BRAND_CONFIG.name }],
  icons: {
    icon: [
      { url: '/brand-mark.svg?v=3', type: 'image/svg+xml' },
      { url: '/brand-mark.png?v=3', type: 'image/png', sizes: '512x512' },
      { url: '/favicon.ico?v=3', type: 'image/x-icon' },
    ],
    shortcut: '/favicon.ico?v=3',
    apple: '/brand-mark.png?v=3',
  },
  openGraph: {
    title: 'Parchar India — Branding & AI Growth Studio in Bhagalpur',
    description:
      'Story-first branding, commercial reels, web design & AI marketing systems from Bhagalpur, Bihar. Turn your business story into real customer growth.',
    type: 'website',
    locale: 'en_IN',
    url: BRAND_CONFIG.website,
    siteName: BRAND_CONFIG.name,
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
    title: 'Parchar India — Branding & AI Growth Studio in Bhagalpur',
    description:
      'Story-first branding, commercial reels, web design & AI marketing systems from Bhagalpur, Bihar. Turn your business story into real customer growth.',
    images: ['/og-image.png'],
  },
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${BRAND_CONFIG.website}/#organization`,
      name: BRAND_CONFIG.name,
      alternateName: `${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`,
      url: BRAND_CONFIG.website,
      logo: {
        '@type': 'ImageObject',
        url: `${BRAND_CONFIG.website}/brand-mark.png`,
        width: 512,
        height: 512,
      },
      slogan: BRAND_CONFIG.tagline,
      foundingDate: BRAND_CONFIG.established,
      email: BRAND_CONFIG.email,
      telephone: BRAND_CONFIG.phone,
      sameAs: [
        BRAND_CONFIG.socials.instagram,
        BRAND_CONFIG.socials.facebook,
        BRAND_CONFIG.socials.linkedin,
      ],
      areaServed: [
        { '@type': 'City', name: 'Bhagalpur' },
        { '@type': 'State', name: 'Bihar' },
        { '@type': 'Country', name: 'India' },
      ],
    },
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': `${BRAND_CONFIG.website}/#localbusiness`,
      name: BRAND_CONFIG.name,
      parentOrganization: { '@id': `${BRAND_CONFIG.website}/#organization` },
      description:
        'Story-first branding, digital marketing, commercial reels, and AI-powered growth studio based in Bhagalpur, Bihar, India.',
      image: `${BRAND_CONFIG.website}/og-image.png`,
      url: BRAND_CONFIG.website,
      telephone: BRAND_CONFIG.phone,
      email: BRAND_CONFIG.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bhagalpur',
        addressRegion: 'Bihar',
        postalCode: BRAND_CONFIG.postalCode,
        addressCountry: 'IN',
      },
      areaServed: ['Bhagalpur', 'Bihar', 'India'],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '19:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Saturday'],
          opens: '10:00',
          closes: '16:00',
        },
      ],
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${cinzel.variable} ${lato.variable} ${cormorant.variable} ${baskerville.variable} ${devanagari.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:bg-vintage-amber focus:text-vintage-charcoal focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to main content
        </a>

        <SmoothScrollProvider>
          <ScrollProgress />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
