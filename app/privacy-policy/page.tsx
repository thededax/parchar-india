import type { Metadata } from 'next'
import Link from 'next/link'
import { BRAND_CONFIG, LEGAL_CONFIG } from '@/constants/siteContent'
import OrnamentalDivider from '@/components/ui/OrnamentalDivider'

const PRIVACY_TITLE = 'Privacy Policy (IT Act & DPDP Compliant)'
const PRIVACY_FULL_TITLE = `${PRIVACY_TITLE} | ${BRAND_CONFIG.name}`
const PRIVACY_DESCRIPTION =
  'Privacy Policy for Parchar India detailing personal data collection, purpose limitation, consent, Grievance Officer contact, and rights under India IT Act 2000 & DPDP Act 2023.'
const PRIVACY_URL = `${BRAND_CONFIG.website}/privacy-policy`

export const metadata: Metadata = {
  title: PRIVACY_TITLE,
  description: PRIVACY_DESCRIPTION,
  alternates: { canonical: PRIVACY_URL },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BRAND_CONFIG.name,
    title: PRIVACY_FULL_TITLE,
    description: PRIVACY_DESCRIPTION,
    url: PRIVACY_URL,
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
    title: PRIVACY_FULL_TITLE,
    description: PRIVACY_DESCRIPTION,
    images: ['/og-image.png'],
  },
}

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-vintage-cream pt-32 pb-24 px-5 md:px-8" aria-label="Privacy Policy">
      <div className="max-w-3xl mx-auto">
        <span className="inline-block bg-vintage-maroon text-vintage-amber font-lato font-black text-[10px] uppercase tracking-[0.28em] px-3 py-1 mb-5">
          Legal · India DPDP & IT Act
        </span>

        <h1
          className="font-cinzel font-black text-vintage-maroon uppercase leading-none mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Privacy Policy
        </h1>
        <p className="font-lato text-sm text-vintage-charcoal/70 mb-8">
          Last updated: {LEGAL_CONFIG.policyLastUpdated} · Applicable across India
        </p>

        <OrnamentalDivider className="mb-10" />

        <div className="space-y-8 font-lato text-vintage-charcoal/85 text-base leading-relaxed">
          <section>
            <h2 className="font-cinzel font-black text-vintage-maroon text-xl uppercase mb-2">
              1. Data Fiduciary Details
            </h2>
            <p>
              This website (<strong>{BRAND_CONFIG.website}</strong>) is operated by{' '}
              <strong>{LEGAL_CONFIG.legalEntityName}</strong> ({LEGAL_CONFIG.registrationStatus}), located at{' '}
              {LEGAL_CONFIG.registeredAddress}. We handle personal data in accordance with the{' '}
              <strong>Information Technology Act, 2000</strong>, the IT (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the{' '}
              <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>.
            </p>
          </section>

          <section>
            <h2 className="font-cinzel font-black text-vintage-maroon text-xl uppercase mb-2">
              2. Personal Data We Collect
            </h2>
            <p className="mb-2">
              We practice strict data minimization. When you submit an inquiry on our{' '}
              <Link href="/contact" className="text-vintage-maroon font-bold underline">
                Contact page
              </Link>
              , we collect only the details you voluntarily provide:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Your name</li>
              <li>Phone / WhatsApp number or email address</li>
              <li>Business / brand name (optional)</li>
              <li>Selected service or plan and your project message</li>
              <li>Your explicit, affirmative consent timestamp</li>
            </ul>
            <p className="mt-2">
              We do not use invasive third-party advertising trackers, behavioral profiling pixels, or sell/rent your personal data to brokers.
            </p>
          </section>

          <section>
            <h2 className="font-cinzel font-black text-vintage-maroon text-xl uppercase mb-2">
              3. Purpose & Consent
            </h2>
            <p>
              Your details are processed strictly for responding to your business inquiry, scheduling a discovery call, or preparing a customized service proposal. Inquiry forms require an unchecked, affirmative opt-in consent box prior to submission.
            </p>
          </section>

          <section>
            <h2 className="font-cinzel font-black text-vintage-maroon text-xl uppercase mb-2">
              4. Data Retention & Security
            </h2>
            <p>
              Inquiry records are retained only as long as necessary to evaluate or fulfill a requested service, or as required under Indian accounting and tax law. Form submissions are transmitted over HTTPS and protected with access controls.
            </p>
          </section>

          <section>
            <h2 className="font-cinzel font-black text-vintage-maroon text-xl uppercase mb-2">
              5. Your Rights Under the DPDP Act
            </h2>
            <p className="mb-2">As a Data Principal in India, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Request a summary of personal data held by us and how it is processed.</li>
              <li>Request correction, completion, or updating of inaccurate personal data.</li>
              <li>Withdraw consent and request erasure of your inquiry data at any time.</li>
              <li>Seek grievance redressal through our designated Grievance Officer below.</li>
            </ul>
          </section>

          <section className="brutalist-border p-6 bg-vintage-cream-l">
            <h2 className="font-cinzel font-black text-vintage-maroon text-lg uppercase mb-2">
              6. Grievance Officer & Contact
            </h2>
            <p className="text-sm">
              For any privacy questions, consent withdrawal, or data erasure requests, please contact:
            </p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <strong>Grievance Officer:</strong> {LEGAL_CONFIG.grievanceOfficerName}
              </li>
              <li>
                <strong>Entity:</strong> {LEGAL_CONFIG.legalEntityName}
              </li>
              <li>
                <strong>Address:</strong> {LEGAL_CONFIG.registeredAddress}
              </li>
              <li>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${LEGAL_CONFIG.grievanceOfficerEmail}`} className="text-vintage-maroon font-bold underline">
                  {LEGAL_CONFIG.grievanceOfficerEmail}
                </a>
              </li>
              <li>
                <strong>Phone:</strong> {LEGAL_CONFIG.grievanceOfficerPhone}
              </li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  )
}
