'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { gsap } from '@/lib/gsap'
import { safeRevealElements } from '@/lib/safeReveal'
import SectionLabel from '@/components/ui/SectionLabel'
import StampBadge from '@/components/ui/StampBadge'
import OrnamentalDivider from '@/components/ui/OrnamentalDivider'
import { PROCESS_STEPS, BRAND } from '@/constants/content'
import { FOUNDER_CONFIG } from '@/constants/siteContent'
import { Award, MapPin, Sparkles, Globe } from 'lucide-react'

const TRUST_BADGES = [
  { icon: Award, label: 'Story-First Craft' },
  { icon: MapPin, label: 'Rooted in Bhagalpur' },
  { icon: Sparkles, label: 'Practical AI Systems' },
  { icon: Globe, label: 'Serving All India' },
]

export default function AboutPageClient() {
  const heroRef = useRef<HTMLHeadingElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const timelineLineRef = useRef<SVGLineElement>(null)
  const mobileTimelineRef = useRef<HTMLDivElement>(null)
  const mobileLineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.from(heroRef.current!, {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const timeline = timelineRef.current
    const line = timelineLineRef.current
    const mobileTimeline = mobileTimelineRef.current
    const mobileLine = mobileLineRef.current

    const cleanupNodes = timeline
      ? safeRevealElements(timeline.querySelectorAll('.timeline-node'), {
          y: 16,
          duration: 0.45,
          stagger: 0.08,
        })
      : () => {}

    const cleanupMobileSteps = mobileTimeline
      ? safeRevealElements(mobileTimeline.querySelectorAll('.mobile-timeline-step'), {
          y: 20,
          duration: 0.5,
          stagger: 0.08,
        })
      : () => {}

    const cleanupBadges = safeRevealElements(document.querySelectorAll('.trust-badge-card'), {
      y: 20,
      duration: 0.5,
      stagger: 0.06,
    })

    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      if (!timeline || !line) return
      const lineLength = line.getTotalLength()
      gsap.set(line, { strokeDasharray: lineLength, strokeDashoffset: lineLength })

      gsap.to(line, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 78%',
          end: 'bottom 58%',
          scrub: 1,
        },
      })
    })

    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      if (!mobileTimeline || !mobileLine) return
      gsap.fromTo(
        mobileLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top',
          ease: 'none',
          scrollTrigger: {
            trigger: mobileTimeline,
            start: 'top 80%',
            end: 'bottom 60%',
            scrub: 0.8,
          },
        }
      )
    })

    return () => {
      cleanupNodes()
      cleanupMobileSteps()
      cleanupBadges()
      mm.revert()
    }
  }, [])

  return (
    <>
      {/* Hero */}
      <section
        className="relative bg-cream-grid pt-28 pb-12 sm:pt-32 sm:pb-16 px-5 md:px-8 border-b-8 border-vintage-maroon overflow-hidden"
        aria-label="About hero"
      >
        {/* Symmetrically centered ornamental frame */}
        <div
          className="hidden sm:block absolute inset-x-6 md:inset-x-12 top-24 bottom-6 border border-vintage-amber/75 pointer-events-none"
          aria-hidden="true"
        />
        <div className="hidden md:block absolute right-16 bottom-10 opacity-15 select-none pointer-events-none" aria-hidden>
          <StampBadge size={160} animate={false} />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <SectionLabel className="mb-6">
            Our Story
          </SectionLabel>
          <h1
            ref={heroRef}
            className="font-cinzel font-black text-vintage-maroon uppercase leading-none mb-5"
            style={{ fontSize: 'clamp(2.5rem, 7.5vw, 5.5rem)' }}
          >
            THE LEGEND<br />
            <span className="text-vintage-amber-d">OF THE</span><br />
            PARCHARAK
          </h1>
          <p className="font-cormorant italic text-vintage-charcoal/85 text-xl md:text-2xl max-w-2xl mb-3">
            Before algorithms, there was the voice. Before feeds, the town square.
          </p>
          <p lang="hi" className="font-devanagari text-vintage-forest font-bold text-lg">
            {BRAND.taglineHindi}
          </p>
        </div>
      </section>

      {/* Genesis story */}
      <section
        className="py-24 px-5 md:px-8 bg-vintage-cream-l border-b-8 border-vintage-maroon"
        aria-label="Brand story"
      >
        <div className="max-w-3xl mx-auto">
          <SectionLabel className="mb-6">The Genesis</SectionLabel>
          <h2 className="font-cinzel font-black text-vintage-maroon text-h2 uppercase leading-none mb-6">
            Born in<br />
            <span className="text-vintage-amber-d">Bhagalpur</span>
          </h2>
          <div className="font-lato text-vintage-charcoal/85 text-lg leading-relaxed space-y-4">
            <p>
              Parchar India was founded in {BRAND.established} with a single conviction: Indian businesses deserve story-first marketing that truly understands their culture, their customers, and their community.
            </p>
            <p>
              The name &ldquo;Parchar&rdquo; — meaning &ldquo;proclamation&rdquo; or &ldquo;spreading the word&rdquo; — is our Brand DNA. We are the modern-day town criers (Parcharaks), turning the authentic story behind a business into a clear, memorable, commercially useful growth engine.
            </p>
            <p>
              Based in Bhagalpur, Bihar&apos;s silk city, we combine storytelling, brand identity, digital marketing, and practical AI-powered growth systems — removing repetitive friction so business owners grow with consistency and trust.
            </p>
          </div>
        </div>
      </section>

      {/* Founder's Note Section (No fake placeholder text or generic "P" avatar) */}
      <section
        className="py-24 px-5 md:px-8 bg-cream-grid border-b-8 border-vintage-maroon"
        aria-label="Founder's Note"
      >
        <div className="max-w-4xl mx-auto">
          <SectionLabel className="mb-6">{FOUNDER_CONFIG.displayTitle}</SectionLabel>
          <h2 className="font-cinzel font-black text-vintage-maroon text-h2 uppercase leading-none text-center mb-12">
            The Craft<br />
            <span className="text-vintage-amber-d">Behind Parchar</span>
          </h2>

          <div className="brutalist-border p-7 sm:p-10 bg-vintage-cream brutalist-shadow grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Emblem or Configured Portrait */}
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-44 h-44 sm:w-48 sm:h-48 brutalist-border bg-vintage-cream-l overflow-hidden mb-4">
                <Image
                  src={FOUNDER_CONFIG.portraitSrc || '/mascot.png'}
                  alt={FOUNDER_CONFIG.portraitAlt}
                  fill
                  sizes="192px"
                  className={
                    FOUNDER_CONFIG.portraitSrc
                      ? 'object-cover'
                      : 'object-contain p-2 ink-bleed'
                  }
                />
              </div>
              {FOUNDER_CONFIG.fullName && (
                <h3 className="font-cinzel font-black text-vintage-maroon text-lg uppercase">
                  {FOUNDER_CONFIG.fullName}
                </h3>
              )}
              <p className="font-lato font-black text-vintage-amber-d text-xs uppercase tracking-widest mt-1">
                {FOUNDER_CONFIG.role}
              </p>
            </div>

            {/* Typographic Founder's Note */}
            <div className="md:col-span-8">
              <blockquote className="font-cormorant italic text-vintage-maroon text-2xl leading-snug mb-4">
                &ldquo;{FOUNDER_CONFIG.quote}&rdquo;
              </blockquote>
              <OrnamentalDivider className="mb-5" />
              <div className="space-y-3 font-lato text-vintage-charcoal/85 text-sm sm:text-base leading-relaxed">
                {FOUNDER_CONFIG.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-5 md:px-8 bg-halftone" aria-label="Mission and Vision">
        <div className="max-w-5xl mx-auto">
          <SectionLabel className="mb-12">Mission & Vision</SectionLabel>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="brutalist-border p-8 bg-vintage-maroon text-vintage-cream brutalist-shadow">
              <h2 className="font-cinzel font-black text-2xl uppercase mb-4 text-vintage-amber">
                Our Mission
              </h2>
              <OrnamentalDivider className="mb-6 opacity-30" />
              <p className="font-lato text-vintage-cream/90 text-lg leading-relaxed">
                To make the real story behind every Indian business visible, memorable, and commercially useful — uniting cultural honesty, refined craft, and practical AI-powered growth systems.
              </p>
            </div>
            <div className="brutalist-border p-8 bg-vintage-amber text-vintage-maroon brutalist-shadow-maroon md:rotate-1">
              <h2 className="font-cinzel font-black text-2xl uppercase mb-4">Our Vision</h2>
              <OrnamentalDivider className="mb-6 opacity-30" />
              <p className="font-lato text-vintage-maroon/90 text-lg leading-relaxed">
                To become India&apos;s most trusted story-first growth partner — the name business owners across Bihar and beyond recommend when someone asks, &ldquo;Who tells brand stories people genuinely feel?&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline — Aligned SVG Line */}
      <section
        className="py-24 px-5 md:px-8 bg-vintage-forest text-vintage-cream"
        aria-label="Our process"
      >
        <div className="max-w-5xl mx-auto">
          <SectionLabel tone="light" className="mb-8">
            How We Work
          </SectionLabel>
          <h2 className="font-cinzel font-black text-h2 text-vintage-cream uppercase mb-16">
            Our Process
          </h2>

          {/* Desktop: Horizontal Timeline */}
          <div ref={timelineRef} className="hidden md:block relative">
            {/* SVG Timeline Line centered vertically at top-6 (half of w-12 h-12 = 24px) */}
            <svg className="absolute top-6 left-0 w-full h-1 overflow-visible" aria-hidden="true">
              <line
                ref={timelineLineRef}
                x1="10%"
                y1="0"
                x2="90%"
                y2="0"
                stroke="#D9942B"
                strokeWidth="3"
              />
            </svg>

            <div className="grid grid-cols-5 gap-4 relative">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number} className="relative px-2">
                  <div className="timeline-node w-12 h-12 bg-vintage-amber brutalist-border flex items-center justify-center mx-auto mb-6 relative z-10">
                    <span className="font-cinzel font-black text-vintage-maroon text-sm">
                      {step.number}
                    </span>
                  </div>

                  <div className="timeline-content text-center">
                    <h3 className="font-cinzel font-black text-vintage-cream uppercase text-base lg:text-lg mb-2">
                      {step.title}
                    </h3>
                    <p className="font-lato text-vintage-cream/80 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: Vertical Timeline with ScrollTrigger line draw */}
          <div ref={mobileTimelineRef} className="md:hidden relative pl-14">
            <div className="absolute left-5 -translate-x-1/2 top-2 bottom-2 w-[3px] bg-vintage-amber/20" aria-hidden />
            <div
              ref={mobileLineRef}
              className="absolute left-5 -translate-x-1/2 top-2 bottom-2 w-[3px] bg-vintage-amber origin-top"
              aria-hidden
            />
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="mobile-timeline-step relative pb-10 last:pb-0">
                <div className="absolute left-[-56px] top-0 w-10 h-10 bg-vintage-amber brutalist-border flex items-center justify-center z-10">
                  <span className="font-cinzel font-black text-vintage-maroon text-xs">
                    {step.number}
                  </span>
                </div>
                <div className="pt-1">
                  <h3 className="font-cinzel font-black text-vintage-cream uppercase text-lg mb-1.5">
                    {step.title}
                  </h3>
                  <p className="font-lato text-vintage-cream/80 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section
        className="py-16 px-5 md:px-8 bg-vintage-cream border-t-8 border-b-8 border-vintage-maroon"
        aria-label="Core credentials"
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {TRUST_BADGES.map((badge, i) => {
              const Icon = badge.icon
              return (
                <div
                  key={i}
                  className="trust-badge-card brutalist-border p-5 sm:p-6 text-center group hover:-translate-y-1 hover:shadow-brutalist transition-all duration-300 bg-vintage-cream relative overflow-hidden"
                >
                  <div className="gold-border-draw" />
                  <Icon size={28} className="mx-auto mb-3 text-vintage-amber-d" aria-hidden />
                  <p className="font-cinzel font-black text-vintage-maroon text-xs sm:text-sm uppercase">
                    {badge.label}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-5 md:px-8 bg-vintage-cream text-center">
        <h2 className="font-cinzel font-black text-h2 text-vintage-maroon uppercase mb-6">
          Ready to Craft<br />
          <span className="text-vintage-amber-d">Your Story?</span>
        </h2>
        <Link
          href="/contact"
          className="inline-block bg-vintage-maroon text-vintage-cream font-lato font-black uppercase tracking-widest px-10 py-4 brutalist-border brutalist-shadow active-press hover:bg-vintage-amber hover:text-vintage-maroon transition-colors"
        >
          Start Your Story
        </Link>
      </section>
    </>
  )
}
