'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { gsap } from '@/lib/gsap'
import { PORTFOLIO_ITEMS } from '@/constants/content'
import SectionLabel from '@/components/ui/SectionLabel'
import { splitTextIntoChars } from '@/lib/splitText'
import PortfolioModal from '@/components/ui/PortfolioModal'
import { ArrowRight } from 'lucide-react'

const CARD_GRADIENTS = [
  'card-kumar-electronics',
  'card-priya-boutique',
  'card-singh-construction',
  'card-bhagalpur-sweets',
  'card-bihar-travel',
]

const CATEGORIES = ['All', 'Brand Identity', 'Social Media', 'Digital Advertising', 'Content Creation', 'Website Design']

export default function PortfolioPageClient() {
  const heroRef = useRef<HTMLHeadingElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeFilter, setActiveFilter] = useState('All')
  const [modalItem, setModalItem] = useState<typeof PORTFOLIO_ITEMS[0] | null>(null)

  // Hero text animation
  useEffect(() => {
    if (!heroRef.current) return
    const ctx = gsap.context(() => {
      const result = splitTextIntoChars(heroRef.current!)
      gsap.fromTo(result.chars, {
        clipPath: 'inset(0 100% 0 0)',
      }, {
        clipPath: 'inset(0 0% 0 0)',
        stagger: 0.02,
        duration: 0.8,
        ease: 'power4.inOut',
        delay: 0.3,
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  // Cinematic reveals for each project
  useEffect(() => {
    const ctx = gsap.context(() => {
      const projects = gsap.utils.toArray<HTMLElement>('.portfolio-project')
      
      projects.forEach((project) => {
        const title = project.querySelector('.project-title')
        const details = project.querySelector('.project-details')
        const bg = project.querySelector('.project-bg')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: project,
            start: 'top 70%',
            end: 'bottom top',
            toggleActions: 'play none none reverse',
          }
        })

        tl.fromTo(bg, 
          { scale: 1.1, opacity: 0 }, 
          { scale: 1, opacity: 1, duration: 1.5, ease: 'power3.out' },
          0
        )
        tl.fromTo(title,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
          0.3
        )
        tl.fromTo(details,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
          0.5
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [activeFilter])

  // Filter items
  const filteredItems = activeFilter === 'All'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === activeFilter)

  return (
    <>
      {/* Hero */}
      <section className="relative bg-vintage-charcoal pt-32 pb-20 px-5 md:px-8 overflow-hidden" aria-label="Portfolio hero">
        <div className="absolute inset-0 bg-halftone-maroon opacity-10" />
        <div className="relative z-10 max-w-5xl mx-auto text-center md:text-left">
          <SectionLabel className="mb-8 opacity-40">Our Work</SectionLabel>
          <h1
            ref={heroRef}
            className="font-cinzel font-black text-vintage-cream uppercase leading-none mb-6"
            style={{ fontSize: 'clamp(3rem,8vw,5.5rem)' }}
          >
            Brands We&apos;ve Built
          </h1>
          <p className="font-cormorant italic text-vintage-cream/60 text-xl max-w-xl mx-auto md:mx-0">
            Five case studies. Real results. Real businesses. Real Bihar.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-[72px] z-40 py-4 px-5 md:px-8 bg-vintage-cream border-y-4 border-vintage-maroon shadow-md" aria-label="Portfolio filters">
        <div className="max-w-6xl mx-auto flex flex-nowrap md:flex-wrap gap-2 md:gap-3 overflow-x-auto no-scrollbar justify-start md:justify-center">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`flex-shrink-0 font-lato font-black text-[10px] md:text-xs uppercase tracking-widest px-4 md:px-5 py-2 md:py-2.5 brutalist-border-thin transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-vintage-maroon text-vintage-cream'
                  : 'bg-vintage-cream text-vintage-maroon hover:bg-vintage-maroon hover:text-vintage-cream'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Vertical Cinematic Showcase */}
      <section ref={containerRef} className="bg-vintage-charcoal" aria-label="Portfolio showcase">
        {filteredItems.length === 0 ? (
          <div className="py-32 text-center text-vintage-cream/50 font-lato text-xl">
            No projects found for this category.
          </div>
        ) : (
          filteredItems.map((item, i) => (
            <div
              key={item.id}
              className={`portfolio-project relative min-h-[80vh] md:min-h-screen flex items-center border-b-8 border-vintage-maroon/20 overflow-hidden cursor-pointer group`}
              onClick={() => setModalItem(item)}
            >
              {/* Background gradient & grain */}
              <div className={`project-bg absolute inset-0 ${CARD_GRADIENTS[i % CARD_GRADIENTS.length]} transition-transform duration-1000 group-hover:scale-105`}>
                <div className="absolute inset-0 bg-halftone-maroon mix-blend-overlay opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-vintage-charcoal via-vintage-charcoal/80 to-transparent opacity-90 md:opacity-70" />
              </div>

              <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-12 py-24 flex flex-col md:flex-row gap-12 items-end justify-between">
                
                {/* Left: Number & Title */}
                <div className="md:w-2/3">
                  <div className="flex items-center gap-6 mb-6 md:mb-12">
                    <span className="font-cinzel font-black text-white/20 select-none leading-none" style={{ fontSize: 'clamp(4rem, 10vw, 8rem)' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-lato font-black text-[10px] md:text-xs uppercase tracking-[0.3em] bg-vintage-amber text-vintage-charcoal px-3 py-1">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="project-title font-cinzel font-black text-vintage-cream uppercase leading-none mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}>
                    {item.title}
                  </h3>
                  <div className="project-details md:hidden">
                    <span className="font-lato font-black text-[10px] uppercase tracking-[0.3em] text-vintage-amber block mb-2">Key Result</span>
                    <span className="font-cinzel font-black text-vintage-cream text-2xl">{item.result}</span>
                  </div>
                </div>

                {/* Right: Details & Tags */}
                <div className="project-details md:w-1/3 flex flex-col md:items-end md:text-right gap-8">
                  <div className="hidden md:block">
                    <span className="font-lato font-black text-[10px] uppercase tracking-[0.3em] text-vintage-amber block mb-2">Key Result</span>
                    <span className="font-cinzel font-black text-vintage-cream text-4xl">{item.result}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    {item.tags.map(tag => (
                      <span key={tag} className="font-lato font-bold text-[9px] uppercase tracking-widest text-vintage-cream/60 border border-vintage-cream/20 px-3 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-3 text-vintage-amber font-lato font-black text-xs uppercase tracking-widest group-hover:text-vintage-cream transition-colors">
                    View Case Study <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>

              </div>
            </div>
          ))
        )}
      </section>

      {/* CTA */}
      <section className="py-20 px-5 md:px-8 bg-vintage-amber text-center" aria-label="Portfolio CTA">
        <h2 className="font-cinzel font-black text-vintage-maroon text-h2 uppercase mb-4">
          Your Brand.<br />Next In Line.
        </h2>
        <p className="font-lato text-vintage-maroon/70 text-lg mb-8">Ready to create a case study of your own?</p>
        <Link
          href="/contact"
          className="inline-block bg-vintage-maroon text-vintage-cream font-lato font-black uppercase tracking-widest px-10 py-4 brutalist-border active-press hover:bg-vintage-charcoal transition-colors"
        >
          Start Your Project
        </Link>
      </section>

      {/* Case Study Modal */}
      {modalItem && (
        <PortfolioModal item={modalItem} onClose={() => setModalItem(null)} />
      )}
    </>
  )
}
