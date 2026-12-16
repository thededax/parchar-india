'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { gsap } from '@/lib/gsap'
import { PORTFOLIO_ITEMS } from '@/constants/content'
import {
  normalizeBrandParam,
  normalizeCategoryParam,
  normalizeFormatParam,
} from '@/constants/videoPortfolio'
import CommercialReelsShowcase from '@/components/portfolio/CommercialReelsShowcase'
import OrnamentalDivider from '@/components/ui/OrnamentalDivider'
import SectionLabel from '@/components/ui/SectionLabel'
import { ArrowRight } from 'lucide-react'

export default function PortfolioPageClient() {
  const heroRef = useRef<HTMLHeadingElement>(null)
  const searchParams = useSearchParams()

  const initialCategory = normalizeCategoryParam(searchParams.get('category'))
  const initialBrand = normalizeBrandParam(searchParams.get('brand'))
  const initialFormat = normalizeFormatParam(searchParams.get('format'))

  useEffect(() => {
    if (!heroRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.from(heroRef.current!, {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* Hero */}
      <section
        className="relative bg-cream-grid pt-28 pb-12 sm:pt-32 sm:pb-16 px-5 md:px-8 overflow-hidden border-b-4 border-vintage-maroon"
        aria-label="Portfolio hero"
      >
        {/* Symmetrically centered ornamental frame */}
        <div
          className="hidden sm:block absolute inset-x-6 md:inset-x-12 top-24 bottom-6 border border-vintage-amber/75 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <SectionLabel className="mb-6">
            Portfolio Archive
          </SectionLabel>
          <h1
            ref={heroRef}
            className="font-cinzel font-black text-vintage-maroon uppercase leading-none mb-5"
            style={{ fontSize: 'clamp(2.35rem, 7vw, 5.25rem)' }}
          >
            Stories We&apos;ve<br />
            <span className="text-vintage-amber-d">Crafted</span>
          </h1>
          <p className="font-cormorant italic text-vintage-charcoal/85 text-xl md:text-2xl max-w-3xl mx-auto">
            Explore 22 commercial reels produced for national retail &amp; jewellery brands alongside five 5-act Brand Story Blueprints built for Bihar&apos;s growth sectors.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-7">
            <a
              href="#commercial-reels"
              className="font-lato font-black text-[11px] uppercase tracking-widest px-5 py-3 min-h-[42px] bg-vintage-maroon text-vintage-cream brutalist-border-thin hover:bg-vintage-charcoal transition-colors"
            >
              Commercial Reels (22)
            </a>
            <a
              href="#blueprints"
              className="font-lato font-black text-[11px] uppercase tracking-widest px-5 py-3 min-h-[42px] bg-vintage-cream-l text-vintage-maroon brutalist-border-thin hover:bg-vintage-amber hover:text-vintage-charcoal transition-colors"
            >
              Brand Story Blueprints (5)
            </a>
          </div>
        </div>
      </section>

      {/* Primary Section: 22 Commercial Reels */}
      <section
        id="commercial-reels"
        className="bg-vintage-cream py-14 sm:py-16 px-4 sm:px-5 md:px-8 scroll-mt-24"
        aria-label="Commercial films and reels"
      >
        <div className="max-w-7xl mx-auto mb-10 text-center">
          <SectionLabel className="mb-4 max-w-md mx-auto">
            Commercial Films &amp; Reels
          </SectionLabel>
          <h2
            className="font-cinzel font-black text-vintage-maroon uppercase leading-tight mb-3"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
          >
            Campaigns In Motion
          </h2>
          <p className="font-cormorant italic text-vintage-charcoal/85 text-lg md:text-xl max-w-2xl mx-auto">
            Vertical 9:16 brand commercials, unboxing reels, presenter walkthroughs, and showroom campaigns — tap any reel to play or pause.
          </p>
        </div>

        <CommercialReelsShowcase
          initialCategory={initialCategory}
          initialBrand={initialBrand}
          initialFormat={initialFormat}
        />
      </section>

      {/* Clean Visual Separation */}
      <div className="bg-vintage-cream-d py-8 px-5 md:px-8 border-y-2 border-vintage-maroon/20">
        <div className="max-w-6xl mx-auto">
          <OrnamentalDivider />
        </div>
      </div>

      {/* Separated Section: Brand Story Blueprints (5 Bihar Concept Studies) */}
      <section
        id="blueprints"
        className="bg-vintage-cream-l py-14 sm:py-16 px-5 md:px-8 border-b-4 border-vintage-maroon scroll-mt-24"
        aria-label="Brand story blueprints header"
      >
        <div className="max-w-4xl mx-auto text-center">
          <SectionLabel className="mb-4 max-w-md mx-auto">
            Concept Studies · 5-Act Framework
          </SectionLabel>
          <h2
            className="font-cinzel font-black text-vintage-maroon uppercase leading-tight mb-3"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
          >
            Brand Story Blueprints
          </h2>
          <p className="font-cormorant italic text-vintage-charcoal/85 text-lg md:text-xl max-w-2xl mx-auto">
            Distinct from our live commercial reels above, these five Bihar Concept Studies illustrate our 5-act story arc — Problem, Story, Strategy, Execution, and Result.
          </p>
        </div>
      </section>

      <section className="bg-vintage-cream" aria-label="Brand story blueprints showcase">
        {PORTFOLIO_ITEMS.map((item, i) => (
          <Link
            key={item.id}
            href={`/portfolio/${item.slug}`}
            className={`portfolio-project relative min-h-[380px] sm:min-h-[460px] md:min-h-[540px] flex items-center border-b-8 border-vintage-amber/30 overflow-hidden group block ${item.themeClass}`}
          >
            {/* Heritage Texture Overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(24,18,16,0.22) 0%, rgba(24,18,16,0.72) 100%)',
              }}
            />

            <div className="relative z-10 w-full max-w-6xl mx-auto px-5 md:px-10 py-14 md:py-20 flex flex-col md:flex-row gap-10 items-start md:items-end justify-between">
              {/* Left: Number, Badges, Title, Summary */}
              <div className="md:w-3/5">
                <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-6">
                  <span
                    className="font-cinzel font-black text-vintage-cream/25 select-none leading-none"
                    style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-lato font-black text-[10px] md:text-xs uppercase tracking-[0.26em] bg-vintage-amber text-vintage-charcoal px-3 py-1">
                    {item.category}
                  </span>
                  {item.isConceptStudy && (
                    <span className="font-lato font-black text-[10px] md:text-xs uppercase tracking-[0.22em] border-2 border-vintage-cream/60 text-vintage-cream bg-vintage-charcoal/60 px-3 py-1">
                      Brand Story Blueprint
                    </span>
                  )}
                </div>

                <h3
                  className="font-cinzel font-black text-vintage-cream uppercase leading-none mb-4 group-hover:text-vintage-amber-l transition-colors"
                  style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
                >
                  {item.title}
                </h3>

                <p className="font-lato text-vintage-cream/85 text-base md:text-lg leading-relaxed max-w-xl">
                  {item.summary}
                </p>
              </div>

              {/* Right: Focus Outcome, Tags & CTA */}
              <div className="md:w-2/5 flex flex-col md:items-end md:text-right gap-6">
                <div>
                  <span className="font-lato font-black text-[10px] uppercase tracking-[0.28em] text-vintage-amber-l block mb-1.5">
                    5-Act Story Focus
                  </span>
                  <span className="font-cinzel font-black text-vintage-cream text-2xl md:text-3xl leading-tight block">
                    {item.focusOutcome}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 md:justify-end">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-lato font-bold text-[10px] uppercase tracking-widest text-vintage-cream/85 border border-vintage-cream/30 bg-vintage-charcoal/40 px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-2.5 bg-vintage-amber text-vintage-charcoal font-lato font-black text-xs uppercase tracking-widest px-6 py-3.5 brutalist-border-thin group-hover:bg-vintage-cream transition-colors">
                  Read 5-Act Blueprint
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* CTA */}
      <section className="py-20 px-5 md:px-8 bg-vintage-amber text-center" aria-label="Portfolio CTA">
        <h2 className="font-cinzel font-black text-vintage-maroon text-h2 uppercase mb-4">
          Your Business Story.<br />Next Chapter.
        </h2>
        <p className="font-lato text-vintage-maroon/85 text-lg mb-8 max-w-xl mx-auto">
          Want to see how our 5-act story framework and AI-powered growth systems apply to your brand?
        </p>
        <Link
          href="/contact"
          className="inline-block bg-vintage-maroon text-vintage-cream font-lato font-black uppercase tracking-widest px-10 py-4 brutalist-border active-press hover:bg-vintage-charcoal transition-colors"
        >
          Start Your Story
        </Link>
      </section>
    </>
  )
}
