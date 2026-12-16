'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from '@/lib/gsap'
import { safeRevealElements } from '@/lib/safeReveal'
import { PORTFOLIO_ITEMS } from '@/constants/content'
import SectionLabel from '@/components/ui/SectionLabel'
import { ArrowRight } from 'lucide-react'

export default function PortfolioTeaser() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll('.portfolio-card')
    const cleanupReveal = safeRevealElements(cards, { y: 32, duration: 0.65, stagger: 0.1 })

    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const oddCards = section.querySelectorAll('.portfolio-card-even')
      if (oddCards.length === 0) return
      gsap.fromTo(
        oddCards,
        { y: 28 },
        {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'bottom 25%',
            scrub: 0.6,
          },
        }
      )
    })

    return () => {
      cleanupReveal()
      mm.revert()
    }
  }, [])

  // Keep true 01 -> 02 -> 03 -> 04 order across mobile & desktop
  const featuredItems = PORTFOLIO_ITEMS.slice(0, 4)

  return (
    <section
      ref={sectionRef}
      className="relative bg-vintage-cream py-16 md:py-32 overflow-hidden"
      id="portfolio"
      aria-label="Brand Story Blueprints — Selected Concept Studies"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12 md:mb-20">
          <div>
            <SectionLabel className="mb-6">Brand Story Blueprints</SectionLabel>
            <h2 className="font-cinzel font-black text-h2 text-vintage-maroon uppercase leading-none">
              Selected<br />
              <span className="text-vintage-amber-d">Concept Studies</span>
            </h2>
            <p className="font-lato text-vintage-charcoal/75 text-sm md:text-base max-w-xl mt-4">
              Distinct from our client commercial reels above, these representative 5-act brand story blueprints show how we turn local business truth into clear positioning and growth systems.
            </p>
          </div>
          <Link
            href="/portfolio#blueprints"
            className="inline-block font-lato font-black text-sm uppercase tracking-widest text-vintage-maroon border-b-2 border-vintage-amber pb-1 hover:text-vintage-amber-d transition-colors self-start md:self-auto"
          >
            View All 5 Blueprints →
          </Link>
        </div>

        {/* True Sequential Grid (01 -> 02 -> 03 -> 04 on mobile, staggered ScrollTrigger parallax on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 md:pb-8">
          {featuredItems.map((item, i) => (
            <Link
              key={item.id}
              href={`/portfolio/${item.slug}`}
              className={`portfolio-card relative brutalist-border group overflow-hidden flex flex-col justify-between p-6 sm:p-8 min-h-[320px] sm:min-h-[400px] ${item.themeClass} text-vintage-cream transition-shadow duration-300 hover:shadow-brutalist ${
                i % 2 === 1 ? 'portfolio-card-even' : ''
              }`}
            >
              {/* Top Bar: Category, Concept Study Pill, Number */}
              <div className="relative z-10 flex flex-wrap items-start justify-between gap-3 mb-6 sm:mb-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-lato font-black text-[10px] uppercase tracking-widest text-vintage-charcoal bg-vintage-amber px-2.5 py-1">
                    {item.category}
                  </span>
                  {item.isConceptStudy && (
                    <span className="font-lato font-black text-[10px] uppercase tracking-widest text-vintage-cream border border-vintage-cream/40 bg-vintage-charcoal/50 px-2.5 py-1">
                      Concept Study
                    </span>
                  )}
                </div>
                <span className="font-cinzel font-black text-4xl sm:text-5xl text-vintage-cream/25 leading-none select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Middle: Always-visible Title & Story Summary (touch-friendly, never hover-hidden) */}
              <div className="relative z-10 mb-6 sm:mb-8">
                <h3 className="font-cinzel font-black text-vintage-cream text-xl sm:text-3xl uppercase leading-tight mb-2.5 sm:mb-3 group-hover:text-vintage-amber-l transition-colors">
                  {item.title}
                </h3>
                <p className="font-lato text-vintage-cream/85 text-sm sm:text-base leading-relaxed">
                  {item.summary}
                </p>
              </div>

              {/* Bottom: Focus Outcome + Tags + Read Link */}
              <div className="relative z-10 pt-4 sm:pt-5 border-t border-vintage-cream/20">
                <span className="font-lato font-black text-[10px] uppercase tracking-[0.28em] text-vintage-amber-l block mb-1">
                  Strategic Focus
                </span>
                <div className="font-cinzel font-bold text-vintage-cream text-base sm:text-xl mb-3 sm:mb-4">
                  {item.focusOutcome}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map(tag => (
                      <span
                        key={tag}
                        className="font-lato font-bold text-[9px] uppercase tracking-widest border border-vintage-cream/25 text-vintage-cream/85 px-2 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-lato font-black text-xs uppercase tracking-widest text-vintage-amber-l group-hover:translate-x-1 transition-transform">
                    5-Act Story <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Link
            href="/portfolio#blueprints"
            className="inline-flex items-center justify-center min-h-[44px] bg-vintage-maroon text-vintage-cream font-lato font-black text-xs uppercase tracking-widest px-8 py-4 brutalist-border"
          >
            View All 5 Blueprints
          </Link>
        </div>
      </div>
    </section>
  )
}
