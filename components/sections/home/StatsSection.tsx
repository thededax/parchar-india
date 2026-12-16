'use client'
import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { safeRevealElements } from '@/lib/safeReveal'
import { STATS } from '@/constants/content'
import SectionLabel from '@/components/ui/SectionLabel'

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll('.stat-card')
    const cleanupReveal = safeRevealElements(cards, { y: 20, duration: 0.55, stagger: 0.08 })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return cleanupReveal
    }

    const ctx = gsap.context(() => {
      const lines = section.querySelectorAll('.stat-underline')
      if (!lines.length) return
      gsap.from(lines, {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 90%', once: true },
      })
    }, sectionRef)

    return () => {
      cleanupReveal()
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 px-5 md:px-8 bg-vintage-cream border-t-8 border-b-8 border-vintage-maroon"
      id="stats"
      aria-label="Operating benchmarks"
    >
      <div className="max-w-6xl mx-auto">
        <SectionLabel className="mb-10 md:mb-14">Studio Foundations</SectionLabel>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 md:gap-10">
          {STATS.map((stat, i) => (
            <div key={i} className="stat-card text-center">
              <div
                className="font-cinzel font-black text-vintage-maroon leading-none mb-3"
                style={{ fontSize: 'clamp(1.75rem, 5vw, 4rem)' }}
              >
                {stat.value}
              </div>
              <div className="stat-underline h-[3px] bg-vintage-amber mx-auto mb-3 w-3/5" />
              <h3 className="font-cinzel font-black text-xs sm:text-base text-vintage-maroon uppercase tracking-wide mb-1">
                {stat.label}
              </h3>
              <p className="font-lato text-vintage-charcoal/75 text-[11px] sm:text-xs tracking-wider uppercase leading-snug">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
