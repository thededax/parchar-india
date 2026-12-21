'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { safeRevealElements } from '@/lib/safeReveal'
import SectionLabel from '@/components/ui/SectionLabel'
import OrnamentalDivider from '@/components/ui/OrnamentalDivider'
import { SERVICES, SERVICES_FAQ_DATA as FAQ_DATA } from '@/constants/content'
import {
  Megaphone,
  Camera,
  PenTool,
  Target,
  Monitor,
  BarChart3,
  ChevronDown,
} from 'lucide-react'

const ICONS = [Megaphone, Camera, PenTool, Target, Monitor, BarChart3]

export default function ServicesPageClient() {
  const pageRef = useRef<HTMLDivElement>(null)
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])
  const panelRefs = useRef<(HTMLDivElement | null)[]>([])
  const innerRefs = useRef<(HTMLDivElement | null)[]>([])
  const iconRefs = useRef<(SVGSVGElement | null)[]>([])
  const hasMountedFaqRef = useRef(false)

  const [openFAQ, setOpenFAQ] = useState<number | null>(0)

  useEffect(() => {
    if (!heroTitleRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.from(heroTitleRef.current!, {
        y: 26,
        opacity: 0,
        duration: 0.7,
        ease: 'parchar.reveal',
      })
    }, heroTitleRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const scope = pageRef.current
    if (!scope) return
    const cards = scope.querySelectorAll('.svc-detail-card')
    const faqItems = scope.querySelectorAll('.faq-item')

    const c1 = safeRevealElements(cards, { y: 24, duration: 0.48, stagger: 0.05 })
    const c2 = safeRevealElements(faqItems, { y: 16, duration: 0.4, stagger: 0.04 })

    return () => {
      c1()
      c2()
    }
  }, [])

  // Smooth, GPU-friendly GSAP FAQ accordion (with reduced-motion support & onComplete ScrollTrigger refresh)
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isInitialMount = !hasMountedFaqRef.current
    hasMountedFaqRef.current = true

    const ctx = gsap.context(() => {
      FAQ_DATA.forEach((_, i) => {
        const panel = panelRefs.current[i]
        const inner = innerRefs.current[i]
        const icon = iconRefs.current[i]
        if (!panel || !inner || !icon) return

        const isOpen = openFAQ === i

        // Instant positioning on first mount so initial open FAQ never flickers
        if (isInitialMount || reduceMotion) {
          gsap.set(panel, { height: isOpen ? 'auto' : 0, overflow: 'hidden' })
          gsap.set(inner, { autoAlpha: isOpen ? 1 : 0, y: isOpen ? 0 : -6 })
          gsap.set(icon, { rotation: isOpen ? 180 : 0 })
          return
        }

        const tl = gsap.timeline({
          defaults: { overwrite: 'auto' },
          onComplete: () => {
            if (isOpen) {
              gsap.set(panel, { height: 'auto' })
            }
            ScrollTrigger.refresh()
          },
        })

        if (isOpen) {
          tl.to(panel, { height: 'auto', duration: 0.4, ease: 'power3.out' }, 0)
            .to(inner, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out' }, 0.06)
            .to(icon, { rotation: 180, duration: 0.34, ease: 'power2.out' }, 0)
        } else {
          tl.to(inner, { autoAlpha: 0, y: -6, duration: 0.18, ease: 'power2.in' }, 0)
            .to(panel, { height: 0, duration: 0.32, ease: 'power3.inOut' }, 0.04)
            .to(icon, { rotation: 0, duration: 0.3, ease: 'power2.out' }, 0)
        }
      })
    }, pageRef)

    return () => ctx.revert()
  }, [openFAQ])

  const handleFaqKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = FAQ_DATA.length - 1
    let nextIndex: number | null = null

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      nextIndex = index === last ? 0 : index + 1
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      nextIndex = index === 0 ? last : index - 1
    } else if (e.key === 'Home') {
      e.preventDefault()
      nextIndex = 0
    } else if (e.key === 'End') {
      e.preventDefault()
      nextIndex = last
    }

    if (nextIndex !== null) {
      triggerRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div ref={pageRef}>
      {/* Hero */}
      <section
        className="relative bg-cream-grid pt-28 pb-12 sm:pt-32 sm:pb-16 px-5 md:px-8 border-b-8 border-vintage-maroon overflow-hidden"
        aria-label="Services hero"
      >
        <div
          className="hidden sm:block absolute inset-x-6 md:inset-x-12 top-24 bottom-6 border border-vintage-amber/75 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <SectionLabel className="mb-6">
            Our Offerings
          </SectionLabel>
          <h1
            ref={heroTitleRef}
            className="font-cinzel font-black text-vintage-maroon uppercase leading-[1.04] mb-5"
            style={{ fontSize: 'clamp(2.25rem, 6.5vw, 5rem)' }}
          >
            Services That<br />
            <span className="text-vintage-amber-d">Move Markets</span>
          </h1>
          <p className="font-cormorant italic text-vintage-charcoal/85 text-xl md:text-2xl max-w-2xl mx-auto mb-8">
            Six story-first disciplines uniting human craft with practical AI-powered growth systems.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#service-details"
              className="bg-vintage-maroon text-vintage-cream font-lato font-black text-xs uppercase tracking-widest px-6 py-3.5 min-h-[44px] brutalist-border-thin brutalist-shadow-sm hover:bg-vintage-amber hover:text-vintage-maroon transition-colors inline-flex items-center"
            >
              Explore Our Craft ↓
            </a>
            <Link
              href="/contact?service=custom"
              className="border-2 border-vintage-maroon bg-vintage-cream-l text-vintage-maroon font-lato font-black text-xs uppercase tracking-widest px-6 py-3.5 min-h-[44px] hover:bg-vintage-maroon hover:text-vintage-cream transition-colors inline-flex items-center"
            >
              Book a Free 30-Min Call →
            </Link>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section id="service-details" className="py-0 bg-vintage-cream scroll-mt-20" aria-label="Service details">
        {SERVICES.map((service, i) => {
          const Icon = ICONS[i]
          const isEven = i % 2 === 0
          return (
            <div
              key={service.id}
              id={service.id}
              className={`svc-detail-card flex flex-col md:flex-row items-stretch border-b-8 border-vintage-maroon ${
                !isEven ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Visual */}
              <div
                className={`md:w-2/5 min-h-[160px] sm:min-h-[200px] md:min-h-[240px] flex items-center justify-center p-7 sm:p-10 md:p-12 ${
                  isEven ? 'bg-vintage-maroon' : 'bg-vintage-amber'
                } relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-halftone opacity-20 pointer-events-none" />
                <div className="relative z-10 text-center">
                  <Icon
                    size={56}
                    aria-hidden
                    className={`mx-auto mb-3 ${isEven ? 'text-vintage-amber' : 'text-vintage-maroon'}`}
                  />
                  <div
                    className={`font-cinzel font-black text-6xl md:text-7xl opacity-20 select-none ${
                      isEven ? 'text-vintage-cream' : 'text-vintage-maroon'
                    }`}
                  >
                    {service.number}
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="md:w-3/5 p-7 sm:p-10 md:p-12 flex flex-col justify-center">
                <span className="font-lato font-black text-[10px] uppercase tracking-[0.35em] text-vintage-amber-d mb-2 block">
                  {service.number} / 06
                </span>
                <h2 className="font-cinzel font-black text-h3 text-vintage-maroon uppercase leading-tight mb-2">
                  {service.title}
                </h2>
                <p className="font-cormorant italic text-vintage-charcoal/75 text-xl mb-5">
                  {service.subtitle}
                </p>
                <OrnamentalDivider className="mb-5" />
                <p className="font-lato text-vintage-charcoal/85 text-base md:text-lg leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 font-lato text-sm text-vintage-charcoal/80"
                    >
                      <span className="text-vintage-amber-d font-bold" aria-hidden>
                        ◆
                      </span>{' '}
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="bg-vintage-maroon text-vintage-cream font-lato font-black text-xs uppercase tracking-widest px-6 py-3.5 min-h-[44px] brutalist-border hover:bg-vintage-amber hover:text-vintage-maroon transition-colors inline-flex items-center"
                  >
                    Enquire About This Service →
                  </Link>
                  {service.id === 'content-creation' && (
                    <Link
                      href="/portfolio?category=content-creation"
                      className="border-2 border-vintage-maroon bg-vintage-cream-l text-vintage-maroon font-lato font-black text-xs uppercase tracking-widest px-5 py-3.5 min-h-[44px] brutalist-shadow-sm hover:bg-vintage-amber hover:text-vintage-charcoal transition-colors inline-flex items-center"
                    >
                      Watch Content Creation Reels →
                    </Link>
                  )}
                  {service.id === 'digital-advertising' && (
                    <Link
                      href="/portfolio?category=digital-advertising"
                      className="border-2 border-vintage-maroon bg-vintage-cream-l text-vintage-maroon font-lato font-black text-xs uppercase tracking-widest px-5 py-3.5 min-h-[44px] brutalist-shadow-sm hover:bg-vintage-amber hover:text-vintage-charcoal transition-colors inline-flex items-center"
                    >
                      Watch Digital Advertising Reels →
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </section>

      {/* FAQ Section — Clear English + Smooth GSAP Accordion + WAI-ARIA */}
      <section
        id="faq"
        className="py-24 px-5 md:px-8 bg-vintage-cream"
        aria-label="Frequently asked questions"
      >
        <div className="max-w-3xl mx-auto">
          <SectionLabel className="mb-6">FAQ</SectionLabel>
          <h2 className="font-cinzel font-black text-h2 text-vintage-maroon uppercase mb-12 leading-none">
            Common<br />
            <span className="text-vintage-amber-d">Questions</span>
          </h2>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, i) => {
              const isOpen = openFAQ === i
              const triggerId = `faq-trigger-${i}`
              const panelId = `faq-panel-${i}`
              return (
                <div
                  key={faq.q}
                  className={`faq-item brutalist-border transition-colors duration-300 ${
                    isOpen ? 'bg-vintage-maroon text-vintage-cream' : 'bg-vintage-cream'
                  }`}
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[i] = el
                    }}
                    id={triggerId}
                    type="button"
                    onClick={() => setOpenFAQ(isOpen ? null : i)}
                    onKeyDown={(e) => handleFaqKeyDown(e, i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full text-left p-5 min-h-[58px] flex items-center justify-between gap-4 focus-visible:outline-vintage-amber"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-1 h-8 rounded-full flex-shrink-0 transition-colors duration-300 ${
                          isOpen ? 'bg-vintage-amber' : 'bg-vintage-maroon/30'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-cormorant font-semibold text-xl sm:text-[22px] leading-snug ${
                          isOpen ? 'text-vintage-cream' : 'text-vintage-maroon'
                        }`}
                      >
                        {faq.q}
                      </span>
                    </div>
                    <ChevronDown
                      ref={(el) => {
                        iconRefs.current[i] = el
                      }}
                      size={20}
                      aria-hidden="true"
                      className={`flex-shrink-0 ${
                        isOpen ? 'text-vintage-amber' : 'text-vintage-maroon'
                      }`}
                    />
                  </button>
                  <div
                    ref={(el) => {
                      panelRefs.current[i] = el
                    }}
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    className="overflow-hidden"
                    style={{ height: i === 0 ? 'auto' : 0 }}
                  >
                    <div
                      ref={(el) => {
                        innerRefs.current[i] = el
                      }}
                      className="px-4 pb-5 pl-6 sm:px-5 sm:pb-6 sm:pl-10"
                    >
                      <OrnamentalDivider className="mb-4 opacity-30" />
                      <p
                        className={`font-lato text-base leading-relaxed ${
                          isOpen ? 'text-vintage-cream/90' : 'text-vintage-charcoal/85'
                        }`}
                      >
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
