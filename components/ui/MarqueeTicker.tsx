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
  separatorClassName?: string
}

export default function MarqueeTicker({
  items,
  direction = 'left',
  speed = 48,
  className = '',
  itemClassName = '',
  separator = '◆',
  separatorClassName = 'text-vintage-amber opacity-80',
}: MarqueeTickerProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Two identical halves so translateX(-50%) <-> translateX(0) loops seamlessly with zero gap
  const singleSet = [...items, ...items]

  useEffect(() => {
    const track = trackRef.current
    const parent = wrapperRef.current
    if (!track || !parent) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let ctx: gsap.Context | null = null
    let tween: gsap.core.Tween | null = null
    let resizeTimer: number | null = null
    let cancelled = false

    const initAnimation = () => {
      if (cancelled || !track) return
      ctx?.revert()

      const halfWidth = track.scrollWidth / 2
      if (!halfWidth || halfWidth <= 0) return

      ctx = gsap.context(() => {
        const fromX = direction === 'left' ? 0 : -halfWidth
        const toX = direction === 'left' ? -halfWidth : 0

        gsap.set(track, { x: fromX })
        tween = gsap.to(track, {
          x: toX,
          duration: speed,
          ease: 'none',
          repeat: -1,
        })
      }, trackRef)
    }

    const onEnter = () => {
      if (tween) gsap.to(tween, { timeScale: 0.2, duration: 0.45, overwrite: 'auto' })
    }
    const onLeave = () => {
      if (tween) gsap.to(tween, { timeScale: 1, duration: 0.45, overwrite: 'auto' })
    }
    const onResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(initAnimation, 180)
    }

    // Listeners attached ONCE outside gsap.context() so they never stack on resize
    parent.addEventListener('mouseenter', onEnter)
    parent.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', onResize, { passive: true })

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(initAnimation)
    } else {
      initAnimation()
    }

    return () => {
      cancelled = true
      if (resizeTimer !== null) window.clearTimeout(resizeTimer)
      parent.removeEventListener('mouseenter', onEnter)
      parent.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', onResize)
      ctx?.revert()
    }
  }, [direction, speed, items])

  const renderGroup = (prefix: string, ariaHidden?: boolean) => (
    <div
      className="flex items-center shrink-0 whitespace-nowrap"
      aria-hidden={ariaHidden || undefined}
    >
      {singleSet.map((item, i) => (
        <span
          key={`${prefix}-${i}`}
          className={`flex items-center gap-6 px-3 shrink-0 ${itemClassName}`}
        >
          <span>{item}</span>
          <span className={`text-[10px] ${separatorClassName}`} aria-hidden="true">
            {separator}
          </span>
        </span>
      ))}
    </div>
  )

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <div
        ref={trackRef}
        className="flex w-max items-center whitespace-nowrap will-change-transform"
      >
        {renderGroup('a')}
        {renderGroup('b', true)}
      </div>
    </div>
  )
}
