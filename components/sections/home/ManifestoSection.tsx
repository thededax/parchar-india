'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { gsap } from '@/lib/gsap'
import { safeRevealElements } from '@/lib/safeReveal'
import { BRAND, BRAND_PILLARS } from '@/constants/content'
import SectionLabel from '@/components/ui/SectionLabel'
import OrnamentalDivider from '@/components/ui/OrnamentalDivider'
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
      className="relative py-16 md:py-28 px-5 md:px-8 bg-cream-grid border-b-8 border-vintage-maroon overflow-hidden"
      aria-label="The Parcharak Manifesto"
    >
      <div className="max-w-6xl mx-auto">
        <SectionLabel className="mb-8">The Parcharak Manifesto</SectionLabel>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14 md:mb-16">
          {/* Left: Woodcut Mascot Illustration with ScrollTrigger parallax */}
          <div ref={mascotRef} className="lg:col-span-5">
            <div className="brutalist-border bg-vintage-cream-l p-4 sm:p-6 brutalist-shadow relative">
              <div className="relative aspect-square w-full overflow-hidden border-2 border-vintage-maroon/30 bg-[#FBF6EC]">
                <Image
                  src="/mascot.png"
                  alt="Woodcut illustration of an Indian Parcharak town crier carrying a megaphone through a heritage street"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-contain p-2 ink-bleed"
                />
              </div>
              <div className="mt-4 pt-3 border-t-2 border-vintage-maroon/20 flex items-center justify-between gap-3">
                <span className="font-cinzel font-black text-xs uppercase tracking-widest text-vintage-maroon">
                  The Modern Parcharak
                </span>
                <span lang="hi" className="font-devanagari text-sm font-bold text-vintage-forest">
                  {BRAND.taglineHindi}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Heritage -> Modern AI-Powered Story Systems */}
          <div className="lg:col-span-7">
            <span className="inline-block bg-vintage-maroon text-vintage-amber font-lato font-black text-[10px] uppercase tracking-[0.28em] px-3 py-1 mb-5">
              Origin · Bhagalpur, Bihar
            </span>

            <h2
              className="font-cinzel font-black text-vintage-maroon uppercase leading-[1.06] mb-5"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3.35rem)' }}
            >
              From the Town Square<br />
              <span className="text-vintage-amber-d">To Growth Systems</span>
            </h2>

            <blockquote className="border-l-4 border-vintage-amber pl-5 py-1 mb-6">
              <p className="font-cormorant italic text-vintage-charcoal text-2xl md:text-3xl leading-snug">
                &ldquo;{BRAND.brandThought}&rdquo;
              </p>
            </blockquote>

            <div className="space-y-4 font-lato text-vintage-charcoal/85 text-base md:text-lg leading-relaxed mb-8">
              <p>
                In Indian towns, the <strong>Parcharak</strong> was never just noise — he was the trusted voice of the chowk, carrying announcements people remembered and acted on.
              </p>
              <p>
                Today, Parchar India brings that same rooted credibility to digital platforms. We are not another generic marketing vendor pushing empty templates. We unite <strong>story-first branding, digital campaigns, and practical AI-powered growth systems</strong> so local and regional businesses build real authority.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/about"
                className="bg-vintage-maroon text-vintage-cream font-lato font-black text-xs uppercase tracking-widest px-6 py-3.5 min-h-[44px] brutalist-border-thin brutalist-shadow-sm active-press hover:bg-vintage-amber hover:text-vintage-maroon transition-colors inline-flex items-center gap-2"
              >
                Read Our Story <ArrowRight size={14} />
              </Link>
              <Link
                href="/contact?service=marketing-strategy"
                className="border-2 border-vintage-maroon text-vintage-maroon font-lato font-black text-xs uppercase tracking-widest px-6 py-3.5 min-h-[44px] hover:bg-vintage-maroon hover:text-vintage-cream transition-colors inline-flex items-center"
              >
                Book a Free 30-Min Call
              </Link>
            </div>
          </div>
        </div>

        <OrnamentalDivider className="mb-12" />

        {/* Brand DNA 5 Messaging Pillars */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h3 className="font-cinzel font-black text-xl md:text-2xl text-vintage-maroon uppercase">
              The Five Pillars of Parchar India
            </h3>
            <span className="font-lato text-xs uppercase tracking-widest text-vintage-charcoal/70">
              Story · Identity · Growth · AI Systems · Trust
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BRAND_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="manifesto-pillar brutalist-border-thin bg-vintage-cream-l p-5 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-cinzel font-black text-vintage-amber-d text-lg">
                      {pillar.number}
                    </span>
                    <span className="font-lato font-black text-[10px] uppercase tracking-[0.22em] text-vintage-maroon bg-vintage-cream-d px-2 py-0.5">
                      {pillar.title}
                    </span>
                  </div>
                  <p className="font-cinzel font-bold text-vintage-maroon text-sm leading-snug mb-2">
                    {pillar.statement}
                  </p>
                  <p className="font-lato text-vintage-charcoal/80 text-xs leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
