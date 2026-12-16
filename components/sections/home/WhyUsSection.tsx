'use client'
import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { safeRevealElements } from '@/lib/safeReveal'
import { WHY_US, BRAND } from '@/constants/content'
import SectionLabel from '@/components/ui/SectionLabel'

export default function WhyUsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = Array.from(section.querySelectorAll<HTMLElement>('.why-card'))
    if (cards.length === 0) return

    let cleanupMobileReveal = () => {}
    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        const nextCard = cards[i + 1]
        gsap.to(card, {
          scale: 0.96,
          opacity: 0.92,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 80%',
            end: 'top 25%',
            scrub: true,
          },
        })
      })
    })

    mm.add('(max-width: 767px)', () => {
      cleanupMobileReveal = safeRevealElements(cards, { y: 24, duration: 0.55, stagger: 0.08 })
      return () => cleanupMobileReveal()
    })

    return () => {
      cleanupMobileReveal()
      mm.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-vintage-maroon py-16 md:py-32 px-5 md:px-8"
      id="why-us"
      aria-label="Why choose Parchar India"
    >
      {/* Background Texture */}
      <div className="absolute inset-0 bg-halftone-maroon opacity-25 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-24">
          <SectionLabel tone="light" className="mb-6">
            The Difference
          </SectionLabel>
          <h2
            className="font-cinzel font-black text-vintage-cream uppercase leading-none mb-6"
            style={{ fontSize: 'clamp(2rem, 6vw, 4.75rem)' }}
          >
            WHY <span className="text-vintage-amber">PARCHAR</span> INDIA?
          </h2>
          <p className="font-cormorant italic text-vintage-cream/90 text-xl md:text-2xl max-w-2xl mx-auto">
            &ldquo;{BRAND.brandThought}&rdquo;
          </p>
        </div>

        {/* Sticky Stacking Cards Container */}
        <div className="relative flex flex-col gap-5 md:gap-8 pb-6 md:pb-8">
          {WHY_US.map((item, i) => (
            <div
              key={item.title}
              className="why-card md:sticky brutalist-border bg-vintage-cream p-6 sm:p-8 md:p-14 shadow-[0_-8px_32px_rgba(0,0,0,0.28)] flex flex-col md:flex-row gap-4 md:gap-12 items-center md:items-start origin-top"
              style={{
                top: `calc(6.5rem + ${i * 1.4}rem)`,
                zIndex: i + 10,
              }}
            >
              {/* Number indicator */}
              <div className="md:w-1/4 flex-shrink-0 text-center md:text-left">
                <span
                  className="font-cinzel font-black text-vintage-amber-d leading-none select-none"
                  style={{ fontSize: 'clamp(3rem, 7vw, 6.25rem)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="hidden md:block w-12 h-1 bg-vintage-maroon mt-4" />
              </div>

              {/* Content */}
              <div className="md:w-3/4 text-center md:text-left">
                <h3 className="font-cinzel font-black text-vintage-maroon text-xl sm:text-2xl md:text-3xl uppercase mb-2.5 sm:mb-3">
                  {item.title}
                </h3>
                <p className="font-lato text-vintage-charcoal/85 text-sm sm:text-base md:text-lg leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
