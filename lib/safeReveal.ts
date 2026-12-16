import { gsap, ScrollTrigger } from '@/lib/gsap'

interface SafeRevealOptions {
  y?: number
  duration?: number
  stagger?: number
  ease?: string
  start?: string
}

/**
 * GSAP ScrollTrigger.batch() reveal helper with mobile-aware batching,
 * prefers-reduced-motion compliance, and scroll-jump safety so elements
 * never remain stranded at opacity: 0 after fast scroll or hash jumps.
 */
export function safeRevealElements(
  elements: Element[] | NodeListOf<Element>,
  options: SafeRevealOptions = {}
): () => void {
  const list = Array.from(elements).filter((el): el is HTMLElement => el instanceof HTMLElement)
  if (list.length === 0) return () => {}

  const {
    y = 24,
    duration = 0.6,
    stagger = 0.08,
    ease = 'power3.out',
    start = 'top 92%',
  } = options

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    list.forEach((el) => gsap.set(el, { opacity: 1, y: 0, clearProps: 'transform,opacity' }))
    return () => {}
  }

  const pending = new Set<HTMLElement>()
  const triggerByEl = new Map<HTMLElement, ScrollTrigger>()
  const revealThreshold = () => window.innerHeight + 60

  const revealBatch = (batch: HTMLElement[]) => {
    const ready = batch.filter((el) => pending.has(el))
    if (ready.length === 0) return
    ready.forEach((el) => {
      pending.delete(el)
      triggerByEl.get(el)?.kill()
      triggerByEl.delete(el)
    })
    gsap.to(ready, {
      opacity: 1,
      y: 0,
      duration,
      stagger: ready.length > 1 ? stagger : 0,
      ease,
      overwrite: 'auto',
      clearProps: 'transform',
    })
  }

  // Elements already in or above the viewport stay immediately visible
  const pendingList: HTMLElement[] = []
  list.forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top <= revealThreshold()) {
      gsap.set(el, { opacity: 1, y: 0 })
    } else {
      gsap.set(el, { opacity: 0, y })
      pending.add(el)
      pendingList.push(el)
    }
  })

  if (pendingList.length === 0) return () => {}

  let batchTriggers: ScrollTrigger[] = []

  const ctx = gsap.context(() => {
    batchTriggers = ScrollTrigger.batch(pendingList, {
      start,
      once: true,
      interval: 0.08,
      batchMax: () => (window.innerWidth < 768 ? 2 : 6),
      onEnter: (targets) => {
        revealBatch(targets.filter((t): t is HTMLElement => t instanceof HTMLElement))
      },
      onEnterBack: (targets) => {
        revealBatch(targets.filter((t): t is HTMLElement => t instanceof HTMLElement))
      },
    })

    batchTriggers.forEach((st) => {
      if (st.trigger instanceof HTMLElement) {
        triggerByEl.set(st.trigger, st)
      }
    })
  })

  const rafId = window.requestAnimationFrame(() => {
    ScrollTrigger.refresh()
  })

  // Passive scroll safety net for programmatic hash/scrollIntoView jumps
  const checkVisibleOnScroll = () => {
    if (pending.size === 0) return
    const threshold = revealThreshold()
    const ready: HTMLElement[] = []
    pending.forEach((el) => {
      if (el.getBoundingClientRect().top <= threshold) {
        ready.push(el)
      }
    })
    revealBatch(ready)
  }

  window.addEventListener('scroll', checkVisibleOnScroll, { passive: true })

  return () => {
    window.cancelAnimationFrame(rafId)
    window.removeEventListener('scroll', checkVisibleOnScroll)
    batchTriggers.forEach((st) => st.kill())
    ctx.revert()
    gsap.killTweensOf(list)
  }
}
