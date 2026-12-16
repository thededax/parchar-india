'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { safeRevealElements } from '@/lib/safeReveal'
import SectionLabel from '@/components/ui/SectionLabel'
import OrnamentalDivider from '@/components/ui/OrnamentalDivider'
import { SERVICES, PRICING_PLANS, SERVICES_FAQ_DATA as FAQ_DATA } from '@/constants/content'
import {
  Check,
  Megaphone,
  Camera,
  PenTool,
  Target,
  Monitor,
  BarChart3,
  ChevronDown,
  Minus,
} from 'lucide-react'

const ICONS = [Megaphone, Camera, PenTool, Target, Monitor, BarChart3]

const COMPARISON_DATA = [
  { feature: 'Social Platforms', starter: '2', growth: '4', premium: 'All + YouTube' },
  { feature: 'Posts / Month', starter: '15', growth: '30 + 8 Reels', premium: 'High-Volume Pipeline' },
  { feature: 'Ad Spend Managed', starter: '—', growth: 'Up to ₹10K', premium: 'Up to ₹30K' },
  { feature: 'AI Content & Lead Workflows', starter: 'Calendar', growth: 'Calendar + Routing', premium: 'Full Custom Suite' },
  { feature: 'On-Site Shoot Support', starter: '—', growth: 'Guidance', premium: '1 Day / Month' },
  { feature: 'Strategy Calls', starter: 'Monthly', growth: 'Weekly', premium: 'On-Demand' },
  { feature: 'Website Maintenance', starter: '—', growth: '—', premium: '✓' },
  { feature: 'Dedicated Account Lead', starter: '—', growth: 'Priority', premium: '✓' },
]

export default function ServicesPageClient() {
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const [isAnnual, setIsAnnual] = useState(false)
  const [openFAQ, setOpenFAQ] = useState<number | null>(0)
  const [showComparison, setShowComparison] = useState(false)

  useEffect(() => {
    if (!heroTitleRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.from(heroTitleRef.current!, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
    }, heroTitleRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const cards = document.querySelectorAll('.svc-detail-card')
    const pricingCards = document.querySelectorAll('.pricing-card')
    const faqItems = document.querySelectorAll('.faq-item')

    const c1 = safeRevealElements(cards, { y: 28, duration: 0.6, stagger: 0.06 })
    const c2 = safeRevealElements(pricingCards, { y: 24, duration: 0.55, stagger: 0.08 })
    const c3 = safeRevealElements(faqItems, { y: 18, duration: 0.45, stagger: 0.05 })

    return () => {
      c1()
      c2()
      c3()
    }
  }, [])

  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 320)
    return () => window.clearTimeout(t)
  }, [showComparison, openFAQ])

  const getPrice = (monthlyPrice: string) => {
    if (!isAnnual) return monthlyPrice
    const num = parseInt(monthlyPrice.replace(/[^\d]/g, ''), 10)
    const annualMonthly = Math.round(num * 0.8)
    return `₹${annualMonthly.toLocaleString('en-IN')}`
  }

  return (
    <>
      {/* Hero */}
      <section
        className="relative bg-cream-grid pt-28 pb-12 sm:pt-32 sm:pb-16 px-5 md:px-8 border-b-8 border-vintage-maroon overflow-hidden"
        aria-label="Services hero"
      >
        {/* Symmetrically centered ornamental frame */}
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
              href="#pricing"
              className="bg-vintage-maroon text-vintage-cream font-lato font-black text-xs uppercase tracking-widest px-6 py-3.5 min-h-[44px] brutalist-border-thin brutalist-shadow-sm hover:bg-vintage-amber hover:text-vintage-maroon transition-colors inline-flex items-center"
            >
              View INR Pricing ↓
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
      <section className="py-0 bg-vintage-cream" aria-label="Service details">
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

      {/* Pricing */}
      <section className="py-24 px-5 md:px-8 bg-halftone" id="pricing" aria-label="Pricing plans">
        <div className="max-w-6xl mx-auto">
          <SectionLabel className="mb-6">Pricing</SectionLabel>
          <h2 className="font-cinzel font-black text-h2 text-vintage-maroon uppercase mb-8 leading-none">
            Transparent<br />
            <span className="text-vintage-amber-d">Pricing</span>
          </h2>

          {/* Monthly / Annual Toggle — Equal-width 2-column grid */}
          <div className="flex flex-col items-center gap-3 mb-12">
            <div className="pricing-toggle w-full max-w-[360px]" role="group" aria-label="Billing cycle toggle">
              <div className={`pricing-toggle-pill ${isAnnual ? 'annual' : ''}`} />
              <button
                type="button"
                onClick={() => setIsAnnual(false)}
                aria-pressed={!isAnnual}
                className={`relative z-10 font-lato font-black text-xs uppercase tracking-widest px-4 py-3 min-h-[44px] transition-colors flex items-center justify-center ${
                  !isAnnual ? 'text-vintage-cream' : 'text-vintage-maroon'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setIsAnnual(true)}
                aria-pressed={isAnnual}
                className={`relative z-10 font-lato font-black text-xs uppercase tracking-widest px-3 py-3 min-h-[44px] transition-colors flex flex-col sm:flex-row items-center justify-center gap-1 ${
                  isAnnual ? 'text-vintage-cream' : 'text-vintage-maroon'
                }`}
              >
                <span>Annual</span>
                <span
                  className={`text-[9px] px-1.5 py-0.5 leading-none font-black ${
                    isAnnual
                      ? 'bg-vintage-amber text-vintage-charcoal'
                      : 'bg-vintage-maroon text-vintage-amber'
                  }`}
                >
                  SAVE 20%
                </span>
              </button>
            </div>
            {isAnnual && (
              <p className="font-lato text-xs text-vintage-maroon font-bold">
                Showing effective monthly rate when billed annually.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`pricing-card brutalist-border p-6 sm:p-8 flex flex-col transition-all duration-300 hover:-translate-y-2 ${
                  plan.popular
                    ? 'bg-vintage-maroon text-vintage-cream shadow-brutalist md:-translate-y-2'
                    : 'bg-vintage-cream text-vintage-maroon hover:shadow-brutalist'
                }`}
              >
                {plan.popular && (
                  <div className="bg-vintage-amber text-vintage-maroon font-lato font-black text-[10px] uppercase tracking-widest px-3 py-1 self-start mb-4">
                    ★ Most Popular
                  </div>
                )}
                <h3
                  className={`font-cinzel font-black text-2xl uppercase mb-1 ${
                    plan.popular ? 'text-vintage-cream' : 'text-vintage-maroon'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`font-lato text-sm mb-6 ${
                    plan.popular ? 'text-vintage-cream/80' : 'text-vintage-charcoal/75'
                  }`}
                >
                  {plan.subtitle}
                </p>

                <div className="mb-6">
                  <div className="flex flex-wrap items-baseline gap-2">
                    {isAnnual && (
                      <span
                        className={`font-lato text-sm line-through ${
                          plan.popular ? 'text-vintage-cream/55' : 'text-vintage-charcoal/50'
                        }`}
                      >
                        {plan.price}
                      </span>
                    )}
                    <span
                      className={`font-cinzel font-black text-4xl ${
                        plan.popular ? 'text-vintage-amber' : 'text-vintage-maroon'
                      }`}
                    >
                      {getPrice(plan.price)}
                    </span>
                    <span
                      className={`font-lato text-sm ${
                        plan.popular ? 'text-vintage-cream/75' : 'text-vintage-charcoal/70'
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>
                  {isAnnual && (
                    <span
                      className={`font-lato text-xs block mt-1 ${
                        plan.popular ? 'text-vintage-amber-l' : 'text-vintage-forest font-bold'
                      }`}
                    >
                      Billed annually (20% off)
                    </span>
                  )}
                </div>

                <OrnamentalDivider className={`mb-6 ${plan.popular ? 'opacity-30' : ''}`} />

                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className={`flex items-start gap-2 font-lato text-sm ${
                        plan.popular ? 'text-vintage-cream/90' : 'text-vintage-charcoal/85'
                      }`}
                    >
                      <Check
                        size={15}
                        className={`mt-0.5 flex-shrink-0 ${
                          plan.popular ? 'text-vintage-amber' : 'text-vintage-maroon'
                        }`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contact?service=${plan.id}`}
                  className={`block text-center font-lato font-black text-xs uppercase tracking-widest py-3.5 px-6 min-h-[44px] brutalist-border-thin transition-colors ${
                    plan.popular
                      ? 'bg-vintage-amber text-vintage-maroon hover:bg-vintage-cream'
                      : 'bg-vintage-maroon text-vintage-cream hover:bg-vintage-amber hover:text-vintage-maroon'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center font-lato text-vintage-charcoal/75 text-sm mt-10">
            All plans begin with a free 30-minute story & growth call. Custom packages available.
          </p>

          {/* Comparison Table Toggle */}
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowComparison(!showComparison)}
              aria-expanded={showComparison}
              className="inline-flex items-center gap-2 font-lato font-black text-xs uppercase tracking-widest text-vintage-maroon hover:text-vintage-amber-d transition-colors px-4 py-2.5 min-h-[44px]"
            >
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${showComparison ? 'rotate-180' : ''}`}
              />
              {showComparison ? 'Hide' : 'Show'} Full Comparison
            </button>
          </div>

          {showComparison && (
            <div className="mt-6">
              <p className="sm:hidden text-center font-lato text-[11px] uppercase tracking-wider text-vintage-charcoal/70 mb-2">
                ← Swipe table horizontally to compare →
              </p>
              <div className="brutalist-border overflow-x-auto bg-vintage-cream">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b-4 border-vintage-maroon">
                    <th className="text-left p-4 font-cinzel font-black text-vintage-maroon uppercase">
                      Feature
                    </th>
                    <th className="text-center p-4 font-cinzel font-black text-vintage-maroon uppercase">
                      Starter
                    </th>
                    <th className="text-center p-4 font-cinzel font-black text-vintage-amber uppercase bg-vintage-maroon">
                      Growth
                    </th>
                    <th className="text-center p-4 font-cinzel font-black text-vintage-maroon uppercase">
                      Premium
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_DATA.map((row, i) => (
                    <tr key={i} className="border-b-2 border-vintage-maroon/20">
                      <td className="p-4 font-lato font-bold text-sm text-vintage-charcoal">
                        {row.feature}
                      </td>
                      <td className="p-4 text-center font-lato text-sm text-vintage-charcoal/80">
                        {row.starter === '—' ? (
                          <Minus size={14} className="mx-auto text-vintage-charcoal/40" />
                        ) : (
                          row.starter
                        )}
                      </td>
                      <td className="p-4 text-center font-lato font-bold text-sm bg-vintage-maroon/5 text-vintage-maroon">
                        {row.growth === '—' ? (
                          <Minus size={14} className="mx-auto text-vintage-charcoal/40" />
                        ) : (
                          row.growth
                        )}
                      </td>
                      <td className="p-4 text-center font-lato text-sm text-vintage-charcoal/80">
                        {row.premium === '—' ? (
                          <Minus size={14} className="mx-auto text-vintage-charcoal/40" />
                        ) : (
                          row.premium
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section — Hinglish + Accessible ARIA */}
      <section
        className="py-24 px-5 md:px-8 bg-vintage-cream border-t-8 border-vintage-maroon"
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
              const panelId = `faq-panel-${i}`
              return (
                <div
                  key={i}
                  className={`faq-item brutalist-border transition-colors duration-300 ${
                    isOpen ? 'bg-vintage-maroon text-vintage-cream' : 'bg-vintage-cream'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFAQ(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full text-left p-5 min-h-[56px] flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-1 h-8 rounded-full transition-colors duration-300 ${
                          isOpen ? 'bg-vintage-amber' : 'bg-vintage-maroon/30'
                        }`}
                        aria-hidden
                      />
                      <span
                        className={`font-cinzel font-black text-sm sm:text-base uppercase ${
                          isOpen ? 'text-vintage-cream' : 'text-vintage-maroon'
                        }`}
                      >
                        {faq.q}
                      </span>
                    </div>
                    <ChevronDown
                      size={20}
                      aria-hidden
                      className={`flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-vintage-amber' : 'text-vintage-maroon'
                      }`}
                    />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    className={`faq-answer ${isOpen ? 'open' : ''}`}
                  >
                    <div className="px-4 pb-4 pl-6 sm:px-5 sm:pb-5 sm:pl-10">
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
    </>
  )
}
