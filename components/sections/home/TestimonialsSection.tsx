'use client'
import { useEffect, useRef } from 'react'
import { safeRevealElements } from '@/lib/safeReveal'
import { TESTIMONIALS, PARTNER_COMMITMENTS } from '@/constants/content'
import SectionLabel from '@/components/ui/SectionLabel'
import { Star, ShieldCheck } from 'lucide-react'

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const hasVerifiedTestimonials = TESTIMONIALS.length > 0

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.commitment-card')
    if (!cards) return
    return safeRevealElements(cards, { y: 26, duration: 0.55, stagger: 0.08 })
  }, [hasVerifiedTestimonials])

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 px-5 md:px-8 bg-vintage-maroon relative overflow-hidden"
      id="commitments"
      aria-label={hasVerifiedTestimonials ? 'Client testimonials' : 'Partner commitments'}
    >
      <div className="absolute inset-0 bg-halftone-maroon opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="mb-14">
          <SectionLabel tone="light" className="mb-6">
            {hasVerifiedTestimonials ? 'What Partners Say' : "The Founder's Promise"}
          </SectionLabel>
          <h2 className="font-cinzel font-black text-vintage-cream text-h2 uppercase leading-none mb-4">
            {hasVerifiedTestimonials ? (
              <>
                Words That<br />
                <span className="text-vintage-amber">Matter Most</span>
              </>
            ) : (
              <>
                Built On<br />
                <span className="text-vintage-amber">Honest Commitments</span>
              </>
            )}
          </h2>
          {!hasVerifiedTestimonials && (
            <p className="font-lato text-vintage-cream/80 text-base md:text-lg max-w-2xl">
              We never publish fabricated testimonials or inflated screenshots. Here are the four operating standards every business owner gets when partnering with Parchar India.
            </p>
          )}
        </div>

        {hasVerifiedTestimonials ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <article
                key={testimonial.id}
                className="commitment-card brutalist-border p-6 bg-vintage-cream flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={14} className="text-vintage-amber fill-vintage-amber" />
                    ))}
                  </div>
                  <blockquote>
                    <p className="font-cormorant italic text-vintage-charcoal text-xl leading-relaxed mb-6">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </blockquote>
                </div>
                <footer className="flex items-center gap-3 pt-4 border-t border-vintage-maroon/15">
                  <div className="w-10 h-10 bg-vintage-maroon brutalist-border-thin flex items-center justify-center font-cinzel font-black text-vintage-amber text-sm">
                    {testimonial.author.charAt(0)}
                  </div>
                  <cite className="not-italic">
                    <span className="font-cinzel font-black text-vintage-maroon text-sm block">
                      {testimonial.author}
                    </span>
                    <span className="font-lato text-vintage-charcoal/70 text-xs tracking-wider uppercase">
                      {testimonial.role}
                    </span>
                  </cite>
                </footer>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PARTNER_COMMITMENTS.map((item) => (
              <article
                key={item.number}
                className="commitment-card brutalist-border p-6 bg-vintage-cream flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-cinzel font-black text-2xl text-vintage-amber-d">
                      {item.number}
                    </span>
                    <ShieldCheck size={20} className="text-vintage-forest" aria-hidden />
                  </div>
                  <h3 className="font-cinzel font-black text-vintage-maroon text-lg uppercase leading-snug mb-3">
                    {item.title}
                  </h3>
                  <p className="font-lato text-vintage-charcoal/85 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
