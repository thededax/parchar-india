import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PORTFOLIO_ITEMS, BRAND } from '@/constants/content'
import OrnamentalDivider from '@/components/ui/OrnamentalDivider'
import { ArrowLeft, ArrowRight } from 'lucide-react'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return PORTFOLIO_ITEMS.map((item) => ({ slug: item.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const study = PORTFOLIO_ITEMS.find((p) => p.slug === params.slug)
  if (!study) {
    return { title: 'Case Study Not Found' }
  }
  const pageTitle = `${study.title} — Brand Story Blueprint`
  const fullTitle = `${pageTitle} | ${BRAND.name}`
  const pageUrl = `${BRAND.website}/portfolio/${study.slug}`
  return {
    title: pageTitle,
    description: study.summary,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: BRAND.name,
      title: fullTitle,
      description: study.summary,
      url: pageUrl,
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
      title: fullTitle,
      description: study.summary,
      images: ['/og-image.png'],
    },
  }
}

export default function PortfolioCaseStudyPage({ params }: Props) {
  const index = PORTFOLIO_ITEMS.findIndex((p) => p.slug === params.slug)
  if (index === -1) notFound()

  const study = PORTFOLIO_ITEMS[index]
  const nextStudy = PORTFOLIO_ITEMS[(index + 1) % PORTFOLIO_ITEMS.length]

  const acts = [
    { number: '01', label: 'The Problem', body: study.storyArc.problem },
    { number: '02', label: 'The Real Story', body: study.storyArc.story },
    { number: '03', label: 'The Strategy', body: study.storyArc.strategy },
    { number: '04', label: 'The Execution', body: study.storyArc.execution },
    { number: '05', label: 'The Result', body: study.storyArc.result },
  ]

  return (
    <>
      {/* Hero */}
      <section
        className="relative bg-cream-grid pt-28 pb-12 sm:pt-32 sm:pb-16 px-5 md:px-8 border-b-8 border-vintage-maroon overflow-hidden"
        aria-label={`${study.title} case study`}
      >
        {/* Symmetrically centered ornamental frame */}
        <div
          className="hidden sm:block absolute inset-x-6 md:inset-x-12 top-24 bottom-6 border border-vintage-amber/75 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-lato font-black text-xs uppercase tracking-widest text-vintage-maroon hover:text-vintage-amber-d mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to All Case Studies
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="bg-vintage-maroon text-vintage-cream font-lato font-black text-[10px] uppercase tracking-[0.25em] px-3 py-1">
              {study.category}
            </span>
            <span className="border-2 border-vintage-amber-d text-vintage-amber-d bg-vintage-cream-l font-lato font-black text-[10px] uppercase tracking-[0.22em] px-3 py-1">
              Brand Story Blueprint
            </span>
            <span className="font-lato font-bold text-[10px] uppercase tracking-[0.2em] text-vintage-forest">
              ◆ {study.focusOutcome}
            </span>
          </div>

          <h1
            className="font-cinzel font-black uppercase leading-none text-vintage-maroon mb-6"
            style={{ fontSize: 'clamp(2.25rem, 6vw, 4.5rem)' }}
          >
            {study.title}
          </h1>

          <p className="font-cormorant italic text-vintage-charcoal/85 text-xl md:text-2xl leading-relaxed mb-8">
            {study.summary}
          </p>

          <div className="flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="font-lato font-bold text-[10px] uppercase tracking-widest border-2 border-vintage-maroon/30 bg-vintage-cream-l text-vintage-maroon px-3 py-1.5"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Watch This Brand's Films Bar */}
      <section className="bg-vintage-cream-d border-b-4 border-vintage-maroon py-4 px-5 md:px-8">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-lato text-vintage-charcoal/85">
          <span>
            <strong className="uppercase tracking-wider text-vintage-maroon">From the Film Library:</strong>{' '}
            This breakdown is built from the real {study.title} vertical films featured in our portfolio.
          </span>
          <Link
            href={`/portfolio?brand=${study.slug}`}
            className="font-black uppercase tracking-wider text-vintage-maroon underline underline-offset-4 whitespace-nowrap"
          >
            Watch {study.title} Reels →
          </Link>
        </div>
      </section>

      {/* 5-Act Story Arc */}
      <section className="py-20 px-5 md:px-8 bg-vintage-cream" aria-label="Five-act story arc">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="font-lato font-black text-[11px] uppercase tracking-[0.3em] text-vintage-amber-d block mb-2">
              Brand DNA Architecture
            </span>
            <h2 className="font-cinzel font-black text-h2 text-vintage-maroon uppercase leading-none">
              The 5-Act Story Arc
            </h2>
          </div>

          <div className="space-y-6">
            {acts.map((act, idx) => (
              <article
                key={act.number}
                className={`brutalist-border p-6 sm:p-8 ${
                  idx === 4
                    ? 'bg-vintage-maroon text-vintage-cream brutalist-shadow'
                    : 'bg-vintage-cream-l text-vintage-charcoal'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5 mb-3">
                  <span
                    className={`font-cinzel font-black text-2xl ${
                      idx === 4 ? 'text-vintage-amber' : 'text-vintage-amber-d'
                    }`}
                  >
                    {act.number}
                  </span>
                  <h3
                    className={`font-cinzel font-black text-xl uppercase ${
                      idx === 4 ? 'text-vintage-cream' : 'text-vintage-maroon'
                    }`}
                  >
                    {act.label}
                  </h3>
                </div>
                <OrnamentalDivider className={`mb-4 ${idx === 4 ? 'opacity-30' : 'opacity-60'}`} />
                <p
                  className={`font-lato text-base md:text-lg leading-relaxed ${
                    idx === 4 ? 'text-vintage-cream/90' : 'text-vintage-charcoal/85'
                  }`}
                >
                  {act.body}
                </p>
              </article>
            ))}
          </div>

          {/* Action Footer */}
          <div className="mt-14 pt-10 border-t-4 border-vintage-maroon flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <Link
              href={`/contact?service=${study.serviceId}`}
              className="bg-vintage-maroon text-vintage-cream font-lato font-black text-xs uppercase tracking-widest px-8 py-4 brutalist-border brutalist-shadow-sm hover:bg-vintage-amber hover:text-vintage-maroon transition-colors inline-flex items-center justify-center gap-2"
            >
              Plan a Similar Story System
              <ArrowRight size={15} />
            </Link>

            <Link
              href={`/portfolio/${nextStudy.slug}`}
              className="border-2 border-vintage-maroon text-vintage-maroon font-lato font-black text-xs uppercase tracking-widest px-6 py-4 hover:bg-vintage-maroon hover:text-vintage-cream transition-colors inline-flex items-center justify-center gap-2"
            >
              Next: {nextStudy.title}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
