'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { gsap } from '@/lib/gsap'
import { safeRevealElements } from '@/lib/safeReveal'
import { BRAND, BRAND_PILLARS } from '@/constants/content'
import SectionLabel from '@/components/ui/SectionLabel'
import { ArrowRight } from 'lucide-react'

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const mascotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const pillars = section.querySelectorAll('.manifesto-pillar')
    const cleanupReveal = safeRevealElements(pillars, { y: 28, duration: 0.55, stagger: 0.08 })

    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      if (!mascotRef.current) return
      gsap.fromTo(
        mascotRef.current,
        { y: 24 },
        {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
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

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="relative py-20 md:py-32 px-5 md:px-8 bg-cream-grid border-b-8 border-vintage-maroon overflow-hidden"
      aria-label="Parchar India Manifesto"
    >
      <div className="max-w-6xl mx-auto">
        <SectionLabel className="mb-10 md:mb-14">Parchar India Manifesto</SectionLabel>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-16 md:mb-20">
          {/* Left: Warm editorial still-life photograph matching the hero desk */}
          <div ref={mascotRef} className="lg:col-span-5">
            <figure className="m-0">
              <div className="relative aspect-[3/4] w-full overflow-hidden shadow-[0_24px_60px_-20px_rgba(40,22,12,0.28)]">
                <Image
                  src="/manifesto-craft.jpg"
                  alt="Warm wooden studio desk with carved Indian lotus and geometric printing blocks, brass fountain pen resting on deckled cream paper with architectural pavilion sketches, fabric swatches, and the corner of a matte charcoal storyboard tablet"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 font-cormorant italic text-sm text-vintage-charcoal/70">
                Fig. 01 — Hand-inked craft beside modern growth systems.
              </figcaption>
            </figure>
          </div>

          {/* Right: Clear, minimal editorial hierarchy */}
          <div className="lg:col-span-7">
            <h2
              className="font-cinzel font-black text-vintage-maroon uppercase leading-[1.06] mb-6"
              style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.5rem)' }}
            >
              From the Town Square<br />
              <span className="text-vintage-amber-d">To Growth Systems</span>
            </h2>

            <blockquote className="border-l-2 border-vintage-amber pl-5 py-1 mb-6">
              <p className="font-cormorant italic text-vintage-charcoal text-2xl md:text-3xl leading-snug">
                &ldquo;{BRAND.brandThought}&rdquo;
              </p>
            </blockquote>

            <p className="font-lato text-vintage-charcoal/80 text-base md:text-lg leading-relaxed max-w-xl mb-9">
              We unite story-first branding, digital campaigns, and practical AI growth systems so Indian businesses build lasting authority — not temporary noise.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="bg-vintage-maroon text-vintage-cream font-lato font-bold text-xs uppercase tracking-[0.2em] px-7 py-4 min-h-[44px] hover:bg-vintage-amber hover:text-vintage-maroon transition-colors inline-flex items-center gap-2.5"
              >
                Read Our Story <ArrowRight size={14} />
              </Link>
              <Link
                href="/contact?service=marketing-strategy"
                className="font-lato font-bold text-xs uppercase tracking-[0.2em] text-vintage-maroon hover:text-vintage-amber-d transition-colors underline underline-offset-8 decoration-vintage-maroon/30 hover:decoration-vintage-amber-d py-2"
              >
                Book a Free Call
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal typographic pillar strip — no boxes, no tags */}
        <div className="border-t border-vintage-maroon/15 pt-10 md:pt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {BRAND_PILLARS.map((pillar) => (
              <div key={pillar.number} className="manifesto-pillar space-y-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-cinzel font-bold text-xs text-vintage-amber-d">
                    {pillar.number}
                  </span>
                  <h3 className="font-cinzel font-black text-sm uppercase tracking-wider text-vintage-maroon">
                    {pillar.title}
                  </h3>
                </div>
                <p className="font-lato text-vintage-charcoal/75 text-sm leading-relaxed">
                  {pillar.statement}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
