'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { safeRevealElements } from '@/lib/safeReveal'
import { BRAND } from '@/constants/content'
import { useMagneticHover } from '@/hooks/useMagneticHover'
import { Phone, MessageCircle } from 'lucide-react'

export default function FinalCTASection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const ctaRef = useMagneticHover(0.3) as React.RefObject<HTMLAnchorElement>

  useEffect(() => {
    const nodes = contentRef.current?.querySelectorAll('[data-reveal]')
    if (!nodes) return
    return safeRevealElements(nodes, { y: 22, duration: 0.6, stagger: 0.08 })
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-28 md:py-32 px-5 md:px-8 bg-vintage-cream overflow-hidden final-cta-section"
      id="contact-cta"
      aria-label="Contact call to action"
    >
      <div className="absolute inset-0 bg-halftone opacity-40 pointer-events-none" />

      {/* Ornamental Frame */}
      <div
        className="hidden sm:block absolute inset-6 md:inset-10 border border-vintage-amber/75 pointer-events-none"
        aria-hidden="true"
      />

      <div ref={contentRef} className="relative z-10 max-w-3xl mx-auto text-center">
        <div data-reveal className="inline-block brutalist-border px-4 py-2 mb-7 bg-vintage-amber -rotate-1">
          <span className="font-lato font-black text-[11px] uppercase tracking-[0.3em] text-vintage-maroon">
            {BRAND.tagline}
          </span>
        </div>

        <h2
          data-reveal
          className="font-cinzel font-black uppercase leading-none text-vintage-maroon mb-6"
          style={{ fontSize: 'clamp(2.25rem, 5.5vw, 4.75rem)' }}
        >
          Let&apos;s Turn Your<br />
          <span className="text-vintage-amber-d">Story</span> Into<br />
          Lasting Growth.
        </h2>

        <p
          data-reveal
          className="font-cormorant italic text-vintage-charcoal/80 text-xl md:text-2xl mb-4"
        >
          {BRAND.brandThought}
        </p>

        <p
          data-reveal
          lang="hi"
          className="font-devanagari text-vintage-maroon font-bold text-lg mb-10"
        >
          {BRAND.taglineHindi}
        </p>

        <div data-reveal className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            ref={ctaRef}
            href="/contact"
            className="bg-vintage-maroon text-vintage-cream font-lato font-black uppercase tracking-widest px-8 py-4 min-h-[48px] brutalist-border brutalist-shadow active-press hover:bg-vintage-amber hover:text-vintage-maroon transition-colors inline-flex items-center gap-3 justify-center"
          >
            <Phone size={18} />
            Book a Free 30-Min Call
          </Link>

          <a
            href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent("Namaste! I'd like to discuss my business story with Parchar India.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border-4 border-vintage-maroon text-vintage-maroon font-lato font-black uppercase tracking-widest px-8 py-4 min-h-[48px] inline-flex items-center gap-3 justify-center hover:bg-vintage-maroon hover:text-vintage-cream transition-colors"
          >
            <MessageCircle size={18} />
            WhatsApp Us
          </a>
        </div>

        <p data-reveal className="mt-10 font-lato text-vintage-charcoal/70 text-sm">
          Based in Bhagalpur, Bihar · Serving brands across India · {BRAND.phone}
        </p>
      </div>
    </section>
  )
}
