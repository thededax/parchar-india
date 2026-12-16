'use client'
import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { safeRevealElements } from '@/lib/safeReveal'

interface SectionLabelProps {
  children: string
  className?: string
  animate?: boolean
  tone?: 'default' | 'light'
}

export default function SectionLabel({
  children,
  className = '',
  animate = true,
  tone = 'default',
}: SectionLabelProps) {
  const leftRef  = useRef<HTMLSpanElement>(null)
  const rightRef = useRef<HTMLSpanElement>(null)
  const textRef  = useRef<HTMLSpanElement>(null)
  const wrapRef  = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!animate) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const wrap  = wrapRef.current
    const left  = leftRef.current
    const right = rightRef.current
    const text  = textRef.current
    if (!wrap || !left || !right || !text) return

    const cleanupText = safeRevealElements([text], { y: 8, duration: 0.35 })

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: wrap, start: 'top 92%', once: true },
      })
      tl.from(left,  { scaleX: 0, transformOrigin: 'right', duration: 0.5, ease: 'power3.out' })
        .from(right, { scaleX: 0, transformOrigin: 'left',  duration: 0.5, ease: 'power3.out' }, '<')
    }, wrap)

    return () => {
      cleanupText()
      ctx.revert()
    }
  }, [animate])

  const textColor = tone === 'light' ? 'text-vintage-amber-l' : 'text-vintage-amber-d'
  const lineColor = tone === 'light' ? 'bg-vintage-amber-l/70' : 'bg-vintage-amber'

  return (
    <div ref={wrapRef} className={`flex items-center gap-3 ${className}`}>
      <span ref={leftRef}  className={`flex-1 h-[2px] ${lineColor} block`} />
      <span
        ref={textRef}
        className={`font-lato font-black text-[11px] uppercase tracking-[0.35em] ${textColor} whitespace-nowrap`}
      >
        {children}
      </span>
      <span ref={rightRef} className={`flex-1 h-[2px] ${lineColor} block`} />
    </div>
  )
}
