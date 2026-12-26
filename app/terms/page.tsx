import type { Metadata } from 'next'
import Link from 'next/link'
import { BRAND_CONFIG, LEGAL_CONFIG } from '@/constants/siteContent'
import OrnamentalDivider from '@/components/ui/OrnamentalDivider'

const TERMS_TITLE = 'Terms of Service'
const TERMS_FULL_TITLE = `${TERMS_TITLE} | ${BRAND_CONFIG.name}`
const TERMS_DESCRIPTION =
  'Terms of Service governing website use, portfolio work, marketing retainers, intellectual property, and jurisdiction for Parchar India.'
const TERMS_URL = `${BRAND_CONFIG.website}/terms`

export const metadata: Metadata = {
  title: TERMS_TITLE,
  description: TERMS_DESCRIPTION,
  alternates: { canonical: TERMS_URL },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BRAND_CONFIG.name,
    title: TERMS_FULL_TITLE,
    description: TERMS_DESCRIPTION,
    url: TERMS_URL,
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
    title: TERMS_FULL_TITLE,
    description: TERMS_DESCRIPTION,
    images: ['/og-image.png'],
  },
}

export default function TermsPage() {
  return (
    <section className="bg-vintage-cream pt-32 pb-24 px-5 md:px-8" aria-label="Terms of Service">
      <div className="max-w-3xl mx-auto">
        <span className="inline-block bg-vintage-maroon text-vintage-amber font-lato font-black text-[10px] uppercase tracking-[0.28em] px-3 py-1 mb-5">
          Legal · Service Terms
        </span>

        <h1
          className="font-cinzel font-black text-vintage-maroon uppercase leading-none mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Terms of Service
        </h1>
        <p className="font-lato text-sm text-vintage-charcoal/70 mb-8">
          Last updated: {LEGAL_CONFIG.policyLastUpdated} · {LEGAL_CONFIG.legalEntityName}
        </p>

        <OrnamentalDivider className="mb-10" />

        <div className="space-y-8 font-lato text-vintage-charcoal/85 text-base leading-relaxed">
          <section>
            <h2 className="font-cinzel font-black text-vintage-maroon text-xl uppercase mb-2">
              1. Scope of Website & Portfolio Stories
            </h2>
            <p>
              This website introduces the story-first branding, digital marketing, web design, and AI-powered growth system services offered by <strong>{LEGAL_CONFIG.legalEntityName}</strong>. Portfolio breakdowns describe our creative and filming approach for the featured commercial work and do not represent guaranteed financial outcomes.
            </p>
          </section>

          <section>
            <h2 className="font-cinzel font-black text-vintage-maroon text-xl uppercase mb-2">
              2. Engagements, Retainers & Payments
            </h2>
            <p>
              All client engagements are governed by a written proposal or Statement of Work. Unless stated otherwise in writing, monthly retainers carry a 3-month minimum term billed in advance, and one-time brand/web projects follow a 50% advance / 50% delivery milestone schedule. Third-party ad spend (Meta, Google, YouTube) is billed directly to the client&apos;s own ad account.
            </p>
          </section>

          <section>
            <h2 className="font-cinzel font-black text-vintage-maroon text-xl uppercase mb-2">
              3. Client Ownership & Intellectual Property
            </h2>
            <p>
              Upon full settlement of agreed invoices, clients retain ownership of their final approved brand deliverables, website assets, and ad account data. Pre-existing agency frameworks, templates, and AI workflow tooling remain the intellectual property of {LEGAL_CONFIG.legalEntityName}.
            </p>
          </section>

          <section>
            <h2 className="font-cinzel font-black text-vintage-maroon text-xl uppercase mb-2">
              4. Governing Law & Jurisdiction
            </h2>
            <p>
              These terms are governed by the laws of India, with exclusive jurisdiction in the courts of {LEGAL_CONFIG.jurisdiction}. For questions regarding these terms, write to{' '}
              <a href={`mailto:${BRAND_CONFIG.email}`} className="text-vintage-maroon font-bold underline">
                {BRAND_CONFIG.email}
              </a>{' '}
              or visit our{' '}
              <Link href="/privacy-policy" className="text-vintage-maroon font-bold underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  )
}
