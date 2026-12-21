import { gsap, ScrollTrigger } from '@/lib/gsap'

interface SafeRevealOptions {
  y?: number
  duration?: number
  stagger?: number
  ease?: string
  start?: string
}

let refreshTimer: number | null = null
function scheduleRefresh() {
  if (typeof window === 'undefined') return
  if (refreshTimer !== null) window.clearTimeout(refreshTimer)
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null
    ScrollTrigger.refresh()
  }, 60)
}

/**
 * GSAP ScrollTrigger.batch() reveal helper with crisp, non-sluggish reveals,
 * coalesced ScrollTrigger refreshes, prefers-reduced-motion compliance, and
 * self-detaching scroll-jump safety so elements never stay faded mid-scroll.
 */
export function safeRevealElements(
  elements: Element[] | NodeListOf<Element>,
  options: SafeRevealOptions = {}
): () => void {
  const list = Array.from(elements).filter((el): el is HTMLElement => el instanceof HTMLElement)
  if (list.length === 0) return () => {}

  const {
    y = 20,
    duration = 0.42,
    stagger = 0.05,
    ease = 'parchar.reveal',
    start = 'top 95%',
  } = options

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    list.forEach((el) => gsap.set(el, { autoAlpha: 1, y: 0, clearProps: 'transform,opacity,visibility' }))
    return () => {}
  }

  const pending = new Set<HTMLElement>()
  const triggerByEl = new Map<HTMLElement, ScrollTrigger>()
  const revealThreshold = () => window.innerHeight + 120
  let scrollListenerAttached = false

  const detachScrollListener = () => {
    if (!scrollListenerAttached) return
    window.removeEventListener('scroll', checkVisibleOnScroll)
    scrollListenerAttached = false
  }

  const revealBatch = (batch: HTMLElement[]) => {
    const ready = batch.filter((el) => pending.has(el))
    if (ready.length === 0) return
    ready.forEach((el) => {
      pending.delete(el)
      triggerByEl.get(el)?.kill()
      triggerByEl.delete(el)
    })
    if (pending.size === 0) detachScrollListener()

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

  const checkVisibleOnScroll = () => {
    if (pending.size === 0) {
      detachScrollListener()
      return
    }
    const threshold = revealThreshold()
    const ready: HTMLElement[] = []
    pending.forEach((el) => {
      if (el.getBoundingClientRect().top <= threshold) {
        ready.push(el)
      }
    })
    revealBatch(ready)
  }

  // Elements already in or near the viewport stay immediately visible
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
      interval: 0.04,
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

  scheduleRefresh()

  window.addEventListener('scroll', checkVisibleOnScroll, { passive: true })
  scrollListenerAttached = true

  return () => {
    detachScrollListener()
    batchTriggers.forEach((st) => st.kill())
    ctx.revert()
    gsap.killTweensOf(list)
  }
}
