'use client'
import { WHY_US } from '@/constants/content'
import SectionLabel from '@/components/ui/SectionLabel'

export default function WhyUsSection() {
  return (
    <section
      className="relative bg-vintage-maroon py-24 md:py-32 px-5 md:px-8"
      id="why-us"
      aria-label="Why choose Parchar India"
    >
      {/* Background Texture */}
      <div className="absolute inset-0 bg-halftone-maroon opacity-20 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-24 md:mb-32">
          <SectionLabel className="mb-6 opacity-60 text-vintage-cream border-vintage-cream/30">
            The Difference
          </SectionLabel>
          <h2 className="font-cinzel font-black text-vintage-cream uppercase leading-none mb-6"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            WHY <span className="text-vintage-amber">PARCHAR</span> INDIA?
          </h2>
          <p className="font-cormorant italic text-vintage-cream/80 text-xl md:text-2xl max-w-2xl mx-auto">
            &quot;We don&apos;t just post content. We craft cultural conversations that move Indian consumers to action.&quot;
          </p>
        </div>

        {/* Sticky Stacking Cards Container */}
        <div className="relative flex flex-col gap-8 pb-12">
          {WHY_US.map((item, i) => (
            <div 
              key={item.title}
              className="sticky brutalist-border bg-vintage-cream p-8 md:p-16 shadow-[0_-10px_40px_rgba(0,0,0,0.3)] flex flex-col md:flex-row gap-6 md:gap-12 items-center md:items-start transition-all"
              style={{
                top: `calc(8rem + ${i * 1.5}rem)`, // Each card sticks slightly lower than the previous one
                zIndex: i + 10,
              }}
            >
              {/* Number/Icon indicator */}
              <div className="md:w-1/4 flex-shrink-0 text-center md:text-left">
                <span className="font-cinzel font-black text-vintage-amber leading-none select-none"
                  style={{ fontSize: 'clamp(4rem, 8vw, 7rem)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="hidden md:block w-12 h-1 bg-vintage-maroon mt-4" />
              </div>

              {/* Content */}
              <div className="md:w-3/4 text-center md:text-left">
                <h3 className="font-cinzel font-black text-vintage-maroon text-2xl md:text-4xl uppercase mb-4">
                  {item.title}
                </h3>
                <p className="font-lato text-vintage-charcoal/80 text-base md:text-xl leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
