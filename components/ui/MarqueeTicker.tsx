'use client'
import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'

interface MarqueeTickerProps {
  items: string[]
  direction?: 'left' | 'right'
  speed?: number
  className?: string
  itemClassName?: string
  separator?: string
}

export default function MarqueeTicker({
  items,
  direction = 'left',
  speed = 25,
  className = '',
  itemClassName = '',
  separator = '◆',
}: MarqueeTickerProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Duplicate items for seamless loop
  const doubled = [...items, ...items, ...items, ...items]

  useEffect(() => {
    const track = trackRef.current
    const parent = wrapperRef.current
    if (!track || !parent) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let ctx: gsap.Context | null = null
    let cancelled = false

    const initAnimation = () => {
      if (cancelled || !track) return
      ctx?.revert()

      const totalW = track.scrollWidth / 2
      if (!totalW || totalW <= 0) return

      ctx = gsap.context(() => {
        const tween = gsap.to(track, {
          x: direction === 'left' ? -totalW : totalW,
          duration: speed,
          ease: 'none',
          repeat: -1,
          modifiers: {
            x: (x: string) => {
              const val = parseFloat(x) % totalW
              return (
                (direction === 'left'
                  ? val <= 0 ? val : val - totalW
                  : val >= 0 ? val : val + totalW) + 'px'
              )
            },
          },
        })

        const onEnter = () => gsap.to(tween, { timeScale: 0.25, duration: 0.4 })
        const onLeave = () => gsap.to(tween, { timeScale: 1, duration: 0.4 })

        parent.addEventListener('mouseenter', onEnter)
        parent.addEventListener('mouseleave', onLeave)

        return () => {
          parent.removeEventListener('mouseenter', onEnter)
          parent.removeEventListener('mouseleave', onLeave)
        }
      }, trackRef)
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(initAnimation)
    } else {
      initAnimation()
    }

    const onResize = () => initAnimation()
    window.addEventListener('resize', onResize)

    return () => {
      cancelled = true
      window.removeEventListener('resize', onResize)
      ctx?.revert()
    }
  }, [direction, speed])

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <div ref={trackRef} className="flex items-center whitespace-nowrap will-change-transform">
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className={`flex items-center gap-4 px-4 ${itemClassName}`}>
            <span>{item}</span>
            <span className="text-vintage-amber opacity-80" aria-hidden>{separator}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
