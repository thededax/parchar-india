'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { safeRevealElements } from '@/lib/safeReveal'
import { SERVICES } from '@/constants/content'
import SectionLabel from '@/components/ui/SectionLabel'
import { Megaphone, Camera, PenTool, Target, Monitor, BarChart3 } from 'lucide-react'

const ICONS = [Megaphone, Camera, PenTool, Target, Monitor, BarChart3]

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.service-card')
    if (!cards) return
    return safeRevealElements(cards, { y: 36, duration: 0.65, stagger: 0.08 })
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-24 px-5 md:px-8 bg-vintage-cream"
      id="services"
      aria-label="Our services"
    >
      <div className="max-w-6xl mx-auto">
        <SectionLabel className="mb-6">Our Services</SectionLabel>

        <div className="mb-14">
          <h2 className="font-cinzel font-black text-h2 text-vintage-maroon leading-none uppercase mb-4">
            What We Craft<br />
            <span className="font-lato font-black text-base md:text-lg text-vintage-amber bg-vintage-maroon px-3 py-1 inline-block mt-2 -rotate-1">
              For Growing Brands
            </span>
          </h2>
          <p className="font-lato text-vintage-charcoal/80 text-lg max-w-xl mt-4">
            Six precision-crafted disciplines uniting story, identity, and practical AI-powered growth systems.
          </p>
        </div>

        <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[i]
            const isMaroon = i % 2 === 0
            return (
              <div
                key={service.id}
                className={`service-card brutalist-border p-6 transition-all duration-300 group relative overflow-hidden flex flex-col justify-between ${
                  isMaroon
                    ? 'bg-vintage-maroon text-vintage-cream hover:shadow-[12px_12px_0px_0px_#D9942B]'
                    : 'bg-vintage-cream-l text-vintage-maroon hover:shadow-[12px_12px_0px_0px_#7A1E1E]'
                } hover:-translate-y-1.5`}
              >
                <div className="gold-border-draw" />

                <div>
                  <div className="flex items-start justify-between mb-5">
                    <span
                      className={`font-lato font-black text-[11px] uppercase tracking-[0.3em] ${
                        isMaroon ? 'text-vintage-amber' : 'text-vintage-maroon/70'
                      }`}
                    >
                      {service.number}
                    </span>
                    <Icon
                      size={28}
                      aria-hidden
                      className={`transition-transform group-hover:rotate-12 group-hover:scale-110 duration-300 ${
                        isMaroon ? 'text-vintage-amber' : 'text-vintage-maroon'
                      }`}
                    />
                  </div>

                  <h3
                    className={`font-cinzel font-black text-xl mb-1.5 ${
                      isMaroon ? 'text-vintage-cream' : 'text-vintage-maroon'
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`font-cormorant italic text-base mb-4 ${
                      isMaroon ? 'text-vintage-amber-l' : 'text-vintage-charcoal/75'
                    }`}
                  >
                    {service.subtitle}
                  </p>
                  <p
                    className={`font-lato text-sm leading-relaxed mb-5 ${
                      isMaroon ? 'text-vintage-cream/85' : 'text-vintage-charcoal/80'
                    }`}
                  >
                    {service.description}
                  </p>

                  <ul className="flex flex-col gap-1.5 mb-6">
                    {service.features.map(f => (
                      <li
                        key={f}
                        className={`font-lato text-xs flex items-center gap-2 ${
                          isMaroon ? 'text-vintage-cream/80' : 'text-vintage-maroon/80'
                        }`}
                      >
                        <span className="text-vintage-amber" aria-hidden>◆</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <Link
                    href={`/contact?service=${service.id}`}
                    className={`font-lato font-black text-xs uppercase tracking-widest inline-flex items-center gap-2 group-hover:gap-3 transition-all py-1 ${
                      isMaroon ? 'text-vintage-amber-l' : 'text-vintage-maroon'
                    }`}
                  >
                    Enquire About This →
                  </Link>
                  {(service.id === 'content-creation' ||
                    service.id === 'digital-advertising') && (
                    <Link
                      href={`/portfolio?category=${service.id}`}
                      className={`font-lato font-black text-[11px] uppercase tracking-wider inline-flex items-center gap-1 border-b-2 border-vintage-amber pb-0.5 transition-colors ${
                        isMaroon
                          ? 'text-vintage-cream hover:text-vintage-amber-l'
                          : 'text-vintage-forest hover:text-vintage-maroon'
                      }`}
                    >
                      Watch Reels →
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-block bg-vintage-maroon text-vintage-cream font-lato font-black uppercase tracking-widest px-10 py-4 brutalist-border brutalist-shadow active-press hover:bg-vintage-amber hover:text-vintage-maroon transition-colors"
          >
            View All Services & Pricing
          </Link>
        </div>
      </div>
    </section>
  )
}
