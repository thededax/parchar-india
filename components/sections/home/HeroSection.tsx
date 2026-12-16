'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { gsap } from '@/lib/gsap'
import { BRAND } from '@/constants/content'
import { ArrowRight, PhoneCall } from 'lucide-react'

const FRAME_COUNT = 65
const getFrameSrc = (index: number) =>
  `/hero-frames/frame-${index.toString().padStart(3, '0')}.webp`

interface LeftPageRect {
  left: number
  top: number
  width: number
  height: number
}

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const imagesRef = useRef<(HTMLImageElement | null)[]>([])
  const frameObjRef = useRef({ frame: 0 })

  const [activeBeat, setActiveBeat] = useState<1 | 2 | 3>(1)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [isDesktopLandscape, setIsDesktopLandscape] = useState(true)
  const [leftPageRect, setLeftPageRect] = useState<LeftPageRect | null>(null)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(motionQuery.matches)

    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return

    let isMounted = true
    imagesRef.current = new Array(FRAME_COUNT).fill(null)

    const findNearestLoadedFrame = (targetIndex: number): HTMLImageElement | null => {
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, targetIndex))
      const exact = imagesRef.current[clamped]
      if (exact && exact.complete && exact.naturalWidth > 0) return exact

      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        const back = clamped - offset
        if (back >= 0) {
          const imgBack = imagesRef.current[back]
          if (imgBack && imgBack.complete && imgBack.naturalWidth > 0) return imgBack
        }
        const fwd = clamped + offset
        if (fwd < FRAME_COUNT) {
          const imgFwd = imagesRef.current[fwd]
          if (imgFwd && imgFwd.complete && imgFwd.naturalWidth > 0) return imgFwd
        }
      }
      return null
    }

    const getDrawMetrics = (imgWidth: number, imgHeight: number, canvasWidth: number, canvasHeight: number) => {
      const imgRatio = imgWidth / imgHeight
      const canvasRatio = canvasWidth / canvasHeight

      let renderWidth = canvasWidth
      let renderHeight = canvasHeight
      let offsetX = 0
      let offsetY = 0

      if (window.innerWidth >= 768 && canvasRatio >= 1) {
        if (imgRatio > canvasRatio) {
          renderWidth = canvasHeight * imgRatio
          offsetX = (canvasWidth - renderWidth) * 0.42
        } else {
          renderHeight = canvasWidth / imgRatio
          offsetY = (canvasHeight - renderHeight) * 0.5
        }
      } else {
        if (imgRatio > canvasRatio) {
          renderWidth = canvasWidth
          renderHeight = canvasWidth / imgRatio
          offsetY = (canvasHeight - renderHeight) / 2
        } else {
          renderHeight = canvasHeight
          renderWidth = canvasHeight * imgRatio
          offsetX = (canvasWidth - renderWidth) / 2
        }
      }

      return { renderWidth, renderHeight, offsetX, offsetY, canvasRatio }
    }

    const renderImage = (img: HTMLImageElement) => {
      if (!canvas || !context) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const canvasWidth = canvas.width / dpr
      const canvasHeight = canvas.height / dpr
      if (canvasWidth <= 0 || canvasHeight <= 0) return

      const imgWidth = img.naturalWidth || img.width || 1280
      const imgHeight = img.naturalHeight || img.height || 720
      const { renderWidth, renderHeight, offsetX, offsetY } = getDrawMetrics(
        imgWidth,
        imgHeight,
        canvasWidth,
        canvasHeight
      )

      context.clearRect(0, 0, canvasWidth, canvasHeight)
      context.drawImage(img, offsetX, offsetY, renderWidth, renderHeight)
    }

    const resizeCanvas = () => {
      if (!canvas || !context || !isMounted) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return

      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      const landscapeMode = window.innerWidth >= 768 && window.innerWidth >= window.innerHeight
      setIsDesktopLandscape(landscapeMode)

      const { renderWidth, renderHeight, offsetX, offsetY, canvasRatio } = getDrawMetrics(
        1280,
        720,
        rect.width,
        rect.height
      )
      if (landscapeMode && canvasRatio >= 1) {
        setLeftPageRect({
          left: Math.round(offsetX + renderWidth * 0.135),
          top: Math.round(offsetY + renderHeight * 0.25),
          width: Math.round(renderWidth * 0.245),
          height: Math.round(renderHeight * 0.52),
        })
      } else {
        setLeftPageRect(null)
      }

      const targetIdx = motionQuery.matches ? FRAME_COUNT - 1 : Math.round(frameObjRef.current.frame)
      const img = findNearestLoadedFrame(targetIdx)
      if (img) renderImage(img)
    }

    const loadFrame = (idx: number) => {
      const img = new window.Image()
      img.onload = () => {
        if (!isMounted) return
        imagesRef.current[idx] = img
        const targetIdx = motionQuery.matches ? FRAME_COUNT - 1 : Math.round(frameObjRef.current.frame)
        if (idx === targetIdx || idx === 0) {
          renderImage(img)
        }
      }
      img.onerror = () => {
        // Ignore single-frame network hiccup; nearest-loaded-frame fallback handles continuity
      }
      img.src = getFrameSrc(idx + 1)
    }

    if (motionQuery.matches) {
      loadFrame(FRAME_COUNT - 1)
      setActiveBeat(1)
      window.addEventListener('resize', resizeCanvas)
      resizeCanvas()
      return () => {
        isMounted = false
        window.removeEventListener('resize', resizeCanvas)
      }
    }

    // Load key beat frames immediately, then preload all remaining frames
    ;[0, 12, 22, 36, 48, FRAME_COUNT - 1].forEach(loadFrame)
    for (let i = 1; i < FRAME_COUNT - 1; i++) {
      if (![12, 22, 36, 48].includes(i)) loadFrame(i)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const ctx = gsap.context(() => {
      gsap.to(frameObjRef.current, {
        frame: FRAME_COUNT - 1,
        ease: 'none',
        onUpdate: () => {
          const targetIdx = Math.round(frameObjRef.current.frame)
          const img = findNearestLoadedFrame(targetIdx)
          if (img) renderImage(img)
        },
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
          onUpdate: (self) => {
            const p = self.progress
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${p})`
            }
            if (p < 0.28) {
              setActiveBeat(1)
            } else if (p < 0.58) {
              setActiveBeat(2)
            } else {
              setActiveBeat(3)
            }
          },
        },
      })
    }, containerRef)

    return () => {
      isMounted = false
      window.removeEventListener('resize', resizeCanvas)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className={`hero-outer-section relative w-full bg-[#19110D] pt-[72px] ${
        reducedMotion ? 'min-h-[88vh]' : 'h-[320vh] md:h-[360vh]'
      }`}
      aria-label="Parchar India Story Hero"
    >
      <div
        className={`hero-sticky-stage ${
          reducedMotion
            ? 'relative min-h-[calc(100svh-72px)] hero-sticky-stage--reduced'
            : 'sticky top-[72px] h-[calc(100svh-72px)]'
        } w-full overflow-x-hidden overflow-y-auto md:overflow-hidden bg-[#19110D]`}
      >
        {/* Book Canvas Stage: uncropped 16:9 on mobile & portrait tablet; full viewport on landscape desktop */}
        <div className="hero-book-stage bg-[#19110D]">
          <Image
            src={reducedMotion ? getFrameSrc(FRAME_COUNT) : getFrameSrc(1)}
            alt="Vintage Parchar India leather-bound story book on a warm wooden desk"
            fill
            priority
            sizes="100vw"
            className="hero-book-img"
          />

          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full block z-10"
            aria-hidden="true"
          />

          {!reducedMotion && (
            <div
              className="absolute bottom-0 left-0 right-0 h-[3px] bg-vintage-cream/15 z-30 pointer-events-none"
              aria-hidden="true"
            >
              <div
                ref={progressBarRef}
                className="h-full bg-vintage-amber origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          )}

          {/* Landscape vignette scrim on left for Beat 1 legibility */}
          <div
            className={`hero-landscape-block absolute inset-0 z-20 pointer-events-none transition-opacity duration-500 ${
              activeBeat === 1 || reducedMotion ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'linear-gradient(90deg, rgba(20,12,9,0.93) 0%, rgba(20,12,9,0.78) 40%, rgba(20,12,9,0.16) 64%, rgba(20,12,9,0.28) 100%)',
            }}
          />

          {/* Desktop Landscape Beat 3: Left-page editorial story callout synced onto open book's blank left page */}
          {!reducedMotion && isDesktopLandscape && leftPageRect && (
            <div
              className={`hero-landscape-only flex-col justify-center z-30 absolute p-3 lg:p-4 transition-all duration-500 ${
                activeBeat === 3
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 translate-y-3 pointer-events-none'
              }`}
              style={{
                left: `${leftPageRect.left}px`,
                top: `${leftPageRect.top}px`,
                width: `${leftPageRect.width}px`,
                height: `${leftPageRect.height}px`,
              }}
            >
              <div className="bg-[#F5EBD0]/90 backdrop-blur-[2px] border-2 border-vintage-maroon/45 p-3.5 lg:p-4 shadow-sm flex flex-col gap-2.5 overflow-hidden">
                <span className="font-lato font-black text-[9px] lg:text-[10px] uppercase tracking-[0.24em] text-vintage-maroon block">
                  Chapter I · Craft + AI
                </span>
                <h2 className="font-cinzel font-black text-vintage-maroon text-sm lg:text-lg leading-tight uppercase">
                  Story-First Growth Systems
                </h2>
                <p className="font-lato text-vintage-charcoal text-[11px] lg:text-xs leading-relaxed">
                  We pair Indian storytelling warmth with branding, digital campaigns, and practical AI workflows — so your business is felt, remembered, and chosen.
                </p>
                <p className="font-cormorant italic text-vintage-maroon/90 text-xs lg:text-sm border-l-2 border-vintage-amber pl-2.5 leading-snug">
                  &ldquo;{BRAND.brandThought}&rdquo;
                </p>

                <div className="pt-2 border-t border-vintage-maroon/20 flex flex-wrap items-center gap-2">
                  <Link
                    href="/contact"
                    className="bg-vintage-maroon text-vintage-cream font-lato font-black text-[10px] uppercase tracking-widest px-3 py-1.5 hover:bg-vintage-amber hover:text-vintage-maroon transition-colors inline-flex items-center gap-1"
                  >
                    Start Your Story <ArrowRight size={12} />
                  </Link>
                  <Link
                    href="/portfolio"
                    className="font-lato font-black text-[10px] uppercase tracking-widest text-vintage-maroon underline underline-offset-4 hover:text-vintage-amber-d"
                  >
                    Explore Work
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Beat 1 Hero Overlay (Desktop Left Column / Portrait Below Book Stage) — Immediate Accessible <h1> */}
        <div
          className={`hero-beat-overlay z-30 px-4 py-4 sm:px-8 sm:py-6 lg:px-16 transition-all duration-500 ${
            activeBeat === 1 || reducedMotion
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'hero-beat-overlay--hidden'
          }`}
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-vintage-maroon/95 border-2 border-vintage-amber px-2.5 py-0.5 sm:px-3 sm:py-1 mb-2.5 sm:mb-3 lg:mb-5">
              <span className="w-2 h-2 rounded-full bg-vintage-amber" aria-hidden />
              <span className="font-lato font-black text-[9px] sm:text-[10px] uppercase tracking-[0.24em] sm:tracking-[0.28em] text-vintage-cream">
                Bhagalpur · Bihar · India
              </span>
            </div>

            <h1
              className="font-cinzel font-black text-vintage-cream uppercase leading-[1.02] mb-2 lg:mb-3"
              style={{ fontSize: 'clamp(1.75rem, 4.8vw, 4.25rem)' }}
            >
              {BRAND.tagline}
            </h1>

            <p className="font-cormorant italic text-vintage-amber-l text-base sm:text-xl lg:text-2xl leading-snug mb-1.5 sm:mb-2 lg:mb-3">
              Every Business Has A Story. We Turn Yours Into Growth.
            </p>

            <p
              lang="hi"
              className="font-devanagari text-vintage-cream text-sm sm:text-lg mb-3 lg:mb-4"
            >
              {BRAND.taglineHindi}
            </p>

            <p className="hidden sm:block font-lato text-vintage-cream/85 text-sm lg:text-base leading-relaxed max-w-md mb-5 lg:mb-6">
              {BRAND.brandThought} Story-first branding, digital marketing, and AI-powered growth systems.
            </p>

            {/* Above-the-fold CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Link
                href="/contact"
                className="bg-vintage-amber text-vintage-charcoal font-lato font-black text-[11px] sm:text-xs uppercase tracking-widest px-4 py-2.5 sm:px-5 sm:py-3.5 min-h-[44px] border-2 border-vintage-cream brutalist-shadow-sm active-press hover:bg-vintage-cream hover:text-vintage-maroon transition-colors inline-flex items-center gap-2"
              >
                Start Your Story
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/portfolio"
                className="border-2 border-vintage-cream/80 bg-[#19110D]/70 text-vintage-cream font-lato font-black text-[11px] sm:text-xs uppercase tracking-widest px-4 py-2.5 sm:px-5 sm:py-3.5 min-h-[44px] hover:bg-vintage-cream hover:text-vintage-maroon transition-colors inline-flex items-center"
              >
                Explore Work
              </Link>
              <Link
                href="/contact?service=marketing-strategy"
                className="hidden sm:inline-flex items-center gap-1.5 font-lato font-bold text-xs uppercase tracking-wider text-vintage-amber-l hover:text-vintage-cream underline underline-offset-4 py-2"
              >
                <PhoneCall size={13} />
                Book a Free 30-Min Call
              </Link>
            </div>

            {!reducedMotion && (
              <div className="flex items-center gap-3 mt-4 sm:mt-7 text-vintage-cream/75">
                <span className="w-7 h-[1px] bg-vintage-amber" aria-hidden />
                <span className="font-lato uppercase text-[10px] tracking-[0.24em] sm:tracking-[0.26em]">
                  Scroll to open the story book
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Beat 2 Tension Line (Book Opening) */}
        {!reducedMotion && (
          <div
            className={`hero-beat-overlay hero-beat2-overlay z-30 px-5 py-5 transition-all duration-500 items-center ${
              activeBeat === 2
                ? 'opacity-100 pointer-events-auto'
                : 'hero-beat2-overlay--hidden hero-beat-overlay--hidden'
            }`}
          >
            <div className="bg-[#19110D]/90 border-2 border-vintage-amber px-6 py-4 max-w-xl text-center shadow-brutalist-sm">
              <span className="font-lato font-black text-[10px] uppercase tracking-[0.3em] text-vintage-amber block mb-1.5">
                Chapter I · The Real Gap
              </span>
              <p className="font-cormorant italic text-vintage-cream text-lg sm:text-xl lg:text-2xl leading-snug">
                &ldquo;Most local businesses don&apos;t lack quality — they lack a story people remember and trust.&rdquo;
              </p>
            </div>
          </div>
        )}

        {/* Mobile & Portrait Tablet Beat 3 Narrative Panel (Below the Uncropped Open Book) */}
        {!reducedMotion && (
          <div
            className={`hero-portrait-only relative z-30 flex-1 px-5 sm:px-8 py-4 flex-col justify-center transition-all duration-500 ${
              activeBeat === 3 ? 'opacity-100' : 'hero-portrait-only--hidden'
            }`}
          >
            <div className="bg-vintage-cream border-2 border-vintage-maroon p-4 sm:p-6 max-w-xl mx-auto w-full brutalist-shadow-sm">
              <span className="font-lato font-black text-[10px] uppercase tracking-[0.26em] text-vintage-maroon block mb-1">
                Chapter I · Story + Craft + AI
              </span>
              <h2 className="font-cinzel font-black text-vintage-maroon text-lg sm:text-xl uppercase leading-tight mb-1.5">
                Story-First Growth Systems
              </h2>
              <p className="font-lato text-vintage-charcoal text-xs sm:text-sm leading-relaxed mb-3">
                We unite Indian storytelling warmth with branding, marketing, and practical AI-powered growth systems — turning everyday trust into measurable growth.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/contact"
                  className="bg-vintage-maroon text-vintage-cream font-lato font-black text-[11px] uppercase tracking-widest px-4 py-2.5 min-h-[44px] inline-flex items-center gap-1.5"
                >
                  Start Your Story <ArrowRight size={13} />
                </Link>
                <Link
                  href="/portfolio"
                  className="border-2 border-vintage-maroon text-vintage-maroon font-lato font-black text-[11px] uppercase tracking-widest px-4 py-2.5 min-h-[44px] inline-flex items-center"
                >
                  Explore Work
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
