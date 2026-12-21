import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { CustomEase } from 'gsap/CustomEase'

// Note: SplitText, DrawSVGPlugin, and Flip are all free inside gsap@3.15+ if needed later.

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, CustomEase)

  // Custom eases matching Parchar India's calm editorial storytelling feel
  CustomEase.create('parchar.reveal', '0.16, 1, 0.3, 1')     // Smooth, confident
  CustomEase.create('parchar.bounce', '0.34, 1.56, 0.64, 1') // Slight overshoot
  CustomEase.create('parchar.drift', '0.25, 0.46, 0.45, 0.94') // Gentle drift

  // GSAP defaults
  gsap.defaults({
    ease: 'parchar.reveal',
    duration: 0.7,
  })

  // ScrollTrigger defaults & mobile URL-bar stability
  ScrollTrigger.config({
    ignoreMobileResize: true,
  })
  ScrollTrigger.defaults({
    toggleActions: 'play none none none',
  })
}

export { gsap, ScrollTrigger, ScrollToPlugin, CustomEase }
