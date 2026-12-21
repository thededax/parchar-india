import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Play } from 'lucide-react'

export default function HeroSection() {
  return (
    <section
      className="relative w-full bg-[#19110D] pt-[72px]"
      aria-label="Parchar India Hero"
    >
      <div className="hero-stage relative w-full bg-[#19110D] overflow-hidden">
        {/* Background / Top Photo Stage */}
        <div className="hero-media relative w-full aspect-[16/9] bg-[#19110D] overflow-hidden">
          <Image
            src="/hero-desk.jpg"
            alt="Open vintage sketchbook on a warm wooden desk featuring a heritage Indian pavilion sketch, brand growth cycle diagram, crimson leather journal, carved wooden printing blocks, brass inkwell, and textured paper swatches"
            fill
            priority
            quality={92}
            sizes="100vw"
            className="object-cover object-[52%_48%]"
          />

          {/* Portrait/mobile bottom feather so photo melts cleanly into the espresso copy panel */}
          <div
            className="hero-scrim-portrait absolute inset-x-0 bottom-0 h-24 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(25,17,13,0) 0%, rgba(25,17,13,0.65) 68%, rgba(25,17,13,1) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Landscape/desktop directional scrim anchoring the left wood pocket while keeping the open sketchbook bright */}
          <div
            className="hero-scrim-landscape absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,9,5,0.92) 0%, rgba(16,9,5,0.78) 28%, rgba(16,9,5,0.34) 44%, rgba(16,9,5,0.04) 62%, rgba(16,9,5,0.12) 100%), linear-gradient(180deg, rgba(16,9,5,0.22) 0%, rgba(16,9,5,0) 16%, rgba(16,9,5,0) 82%, rgba(16,9,5,0.36) 100%)',
            }}
            aria-hidden="true"
          />
        </div>

        {/* Hero Copy & CTAs — fluid left anchor keeps text strictly inside the dark wood pocket across 1024px–1920px+ */}
        <div className="hero-content relative z-10 w-full flex flex-col justify-center">
          <div className="w-full px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20 py-8 sm:py-10 md:py-12">
            <div className="w-full max-w-xl lg:max-w-[38vw] xl:max-w-[36vw] 2xl:max-w-[540px]">
              {/* Quiet eyebrow for instant 5-second positioning */}
              <p className="flex items-center gap-3 mb-4 sm:mb-5">
                <span className="w-7 h-px bg-vintage-amber shrink-0" aria-hidden="true" />
                <span className="font-lato font-bold text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-vintage-amber-l">
                  Story-First Branding &amp; Film Studio
                </span>
              </p>

              {/* High-contrast editorial pairing: stately Cinzel + warm italic Cormorant */}
              <h1 className="text-vintage-cream mb-5 sm:mb-6 drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]">
                <span
                  className="block font-cinzel font-semibold tracking-[0.02em] leading-[1.12]"
                  style={{ fontSize: 'clamp(1.85rem, 3.2vw, 3.35rem)' }}
                >
                  Turn Your Story
                </span>
                <span
                  className="block font-cormorant italic font-semibold text-vintage-amber-l leading-[1.02] mt-1"
                  style={{ fontSize: 'clamp(2.35rem, 4.35vw, 4.65rem)' }}
                >
                  Into Customer Growth
                </span>
              </h1>

              {/* Clear 2-line value proposition */}
              <p className="font-lato text-vintage-cream/85 text-[15px] sm:text-base xl:text-[1.0625rem] leading-[1.65] max-w-[40ch] mb-7 sm:mb-8">
                We turn the real craft behind Indian businesses into films, brand stories, and practical AI marketing people actually remember.
              </p>

              {/* Clear single-primary CTA hierarchy for stronger CTR */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3.5">
                <Link
                  href="/contact"
                  className="group bg-vintage-amber text-[#1A110C] font-lato font-black text-[11px] sm:text-xs uppercase tracking-[0.18em] px-6 sm:px-7 py-3.5 min-h-[48px] shadow-[0_10px_30px_-10px_rgba(217,148,43,0.65)] hover:bg-vintage-amber-l transition-all duration-300 inline-flex items-center gap-2.5 focus-visible:outline-vintage-cream"
                >
                  <span>Start Your Story</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/portfolio"
                  className="group font-lato font-bold text-[11px] sm:text-xs uppercase tracking-[0.18em] text-vintage-cream/90 hover:text-vintage-amber-l transition-colors py-2 min-h-[44px] inline-flex items-center gap-2.5 border-b border-vintage-cream/35 hover:border-vintage-amber-l focus-visible:outline-vintage-amber"
                >
                  <Play size={12} fill="currentColor" aria-hidden="true" className="text-vintage-amber" />
                  <span>Watch Our 22 Reels</span>
                </Link>
              </div>

              {/* Friction-reducing micro-copy + authentic brand trust cue */}
              <p className="mt-5 sm:mt-6 font-lato text-[11px] sm:text-xs text-vintage-cream/70 tracking-[0.02em] leading-relaxed max-w-[32ch] 2xl:max-w-none">
                Free 30-min call · Direct with founders · Films for Tanishq, Helios &amp; Taneira
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
