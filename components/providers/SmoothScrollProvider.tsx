'use client'
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isTouchDevice || prefersReducedMotion) return

    let active = true
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const tickerFn = gsap.ticker.add((time: number) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    const refreshTriggers = () => {
      if (active) ScrollTrigger.refresh()
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshTriggers)
    }
    window.addEventListener('load', refreshTriggers)

    return () => {
      active = false
      lenisRef.current = null
      window.removeEventListener('load', refreshTriggers)
      gsap.ticker.remove(tickerFn)
      lenis.destroy()
    }
  }, [])

  // Clean scroll reset and single refresh on route changes
  useEffect(() => {
    if (typeof window !== 'undefined' && !window.location.hash) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }
    }
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 80)
    return () => window.clearTimeout(timer)
  }, [pathname])

  return <>{children}</>
}
