'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from '@/lib/gsap'
import { PORTFOLIO_ITEMS } from '@/constants/content'
import SectionLabel from '@/components/ui/SectionLabel'

const CARD_COLORS = ['#7A1E1E', '#D9942B', '#1F3D2E', '#282B2B', '#7A1E1E']

export default function PortfolioTeaser() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Vertical parallax effect on the second column for desktop
      gsap.to('.parallax-col-right', {
        y: 100,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // Stagger reveal the cards as they enter the viewport
      gsap.from('.portfolio-card', {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Split items for masonry layout
  const leftColItems = PORTFOLIO_ITEMS.filter((_, i) => i % 2 === 0).slice(0, 2)
  const rightColItems = PORTFOLIO_ITEMS.filter((_, i) => i % 2 !== 0).slice(0, 2)

  const renderCard = (item: typeof PORTFOLIO_ITEMS[0], i: number) => (
    <div
      key={item.id}
      className="portfolio-card relative brutalist-border group cursor-pointer overflow-hidden aspect-[4/5] md:aspect-square"
      data-cursor-portfolio
    >
      {/* Background */}
      <div
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundColor: CARD_COLORS[i % CARD_COLORS.length] }}
      >
        <div className="absolute inset-0 bg-halftone-maroon opacity-50 mix-blend-multiply" />
      </div>

      {/* Default State */}
      <div className="absolute inset-0 p-8 flex flex-col justify-between z-10 transition-opacity duration-500 group-hover:opacity-0">
        <div className="flex justify-between items-start">
          <span className="font-lato font-black text-xs uppercase tracking-widest text-vintage-amber bg-vintage-charcoal px-3 py-1">
            {item.category}
          </span>
          <span className="font-cinzel font-black text-5xl opacity-20 text-vintage-cream">
            {String(i + 1).padStart(2, '0')}
          </span>
        </div>
        <h3 className="font-cinzel font-black text-vintage-cream text-3xl uppercase leading-none">
          {item.title}
        </h3>
      </div>

      {/* Hover State Reveal */}
      <div className="absolute inset-0 bg-vintage-charcoal p-8 flex flex-col justify-between z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
        <div>
          <h3 className="font-cinzel font-black text-vintage-amber text-3xl uppercase leading-none mb-4">
            {item.title}
          </h3>
          <p className="font-lato text-vintage-cream/80 text-sm leading-relaxed mb-6">
            {item.description}
          </p>
        </div>
        <div>
          <span className="font-lato font-black text-[10px] uppercase tracking-[0.3em] text-vintage-cream/50 block mb-2">
            Key Result
          </span>
          <div className="font-cinzel font-black text-vintage-cream text-2xl mb-6">
            {item.result}
          </div>
          <div className="flex flex-wrap gap-2">
            {item.tags.map(tag => (
              <span key={tag} className="font-lato font-black text-[9px] uppercase tracking-widest border border-vintage-cream/20 text-vintage-cream/70 px-2 py-1">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <section
      ref={sectionRef}
      className="relative bg-vintage-cream py-24 md:py-32 overflow-hidden"
      id="portfolio"
      aria-label="Portfolio teaser"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div>
            <SectionLabel className="mb-6">Our Work</SectionLabel>
            <h2 className="font-cinzel font-black text-h2 text-vintage-maroon uppercase leading-none">
              Selected<br />
              <span className="text-vintage-amber">Portfolio</span>
            </h2>
          </div>
          <Link href="/portfolio" className="inline-block font-lato font-black text-sm uppercase tracking-widest text-vintage-maroon border-b-2 border-vintage-amber pb-1 hover:text-vintage-amber transition-colors">
            View All Work →
          </Link>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Left Column */}
          <div className="parallax-col-left flex flex-col gap-8 md:gap-12">
            {leftColItems.map((item, i) => renderCard(item, i * 2))}
          </div>
          {/* Right Column (Offset negatively on desktop for masonry look) */}
          <div className="parallax-col-right flex flex-col gap-8 md:gap-12 md:-mt-32">
            {rightColItems.map((item, i) => renderCard(item, i * 2 + 1))}
          </div>
        </div>
        
        <div className="mt-16 text-center md:hidden">
          <Link href="/portfolio" className="inline-block bg-vintage-maroon text-vintage-cream font-lato font-black text-xs uppercase tracking-widest px-8 py-4 brutalist-border">
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  )
}
