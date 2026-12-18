// ═══════════════════════════════════
// PARCHAR INDIA — CENTRALIZED CONTENT
// Re-exports & extends constants/siteContent.ts
// ═══════════════════════════════════

import {
  BRAND_CONFIG,
  BRAND_PILLARS,
  PORTFOLIO_CASE_STUDIES,
  VERIFIED_METRICS_CONFIG,
  VERIFIED_TESTIMONIALS_CONFIG,
  PARTNER_COMMITMENTS,
} from './siteContent'

export const BRAND = {
  ...BRAND_CONFIG,
}

export const NAV_LINKS = [
  { label: 'Home',      href: '/',         number: '01' },
  { label: 'Services',  href: '/services',  number: '02' },
  { label: 'Portfolio', href: '/portfolio', number: '03' },
  { label: 'About',     href: '/about',     number: '04' },
  { label: 'Contact',   href: '/contact',   number: '05' },
]

export const SERVICES = [
  {
    id: 'social-media',
    number: '01',
    title: 'Social Media Management',
    subtitle: 'Your Voice, Amplified Daily',
    description:
      "End-to-end management of your brand's presence across Instagram, Facebook, YouTube, and LinkedIn. Strategy, story-led content calendars, consistent publishing, and clear monthly analytics.",
    icon: 'megaphone',
    features: ['Story-Led Calendar', 'Consistent Publishing', 'Community Care', 'Monthly Analytics'],
  },
  {
    id: 'content-creation',
    number: '02',
    title: 'Content Creation',
    subtitle: 'Craft That Commands Attention',
    description:
      "From scroll-stopping reels to tactile brand photography, we create visual stories in English, Hindi, and Hinglish that reflect your craft and convert viewers into loyal customers.",
    icon: 'camera',
    features: ['Reels & Short Video', 'Brand Photography', 'Editorial Design', 'Bilingual Copywriting'],
  },
  {
    id: 'brand-identity',
    number: '03',
    title: 'Brand Identity & Design',
    subtitle: 'Legacy Begins With a Mark',
    description:
      "Build a brand identity that feels rooted and unforgettable. Logo systems, Brand DNA guidelines, colour architecture, typography, and print/digital collateral for growing businesses.",
    icon: 'pen-tool',
    features: ['Logo & Monogram', 'Brand DNA Guidelines', 'Visual Identity', 'Packaging & Print'],
  },
  {
    id: 'digital-advertising',
    number: '04',
    title: 'Digital Advertising',
    subtitle: 'Reach. Convert. Repeat.',
    description:
      'Precision-targeted campaigns on Meta, Google, and YouTube. We manage creative, regional audience targeting, landing page alignment, and continuous optimization.',
    icon: 'target',
    features: ['Meta Ads', 'Google Search & Display', 'YouTube Campaigns', 'Lead Quality Tracking'],
  },
  {
    id: 'website-design',
    number: '05',
    title: 'Website Design & Development',
    subtitle: 'Your Digital Headquarters',
    description:
      "Fast, mobile-first, conversion-ready websites that express your brand's positioning clearly. From editorial landing pages to custom service and booking experiences.",
    icon: 'monitor',
    features: ['Story-Led Landing Pages', 'Fast Static & SSR Web', 'Local SEO Foundations', 'Mobile First'],
  },
  {
    id: 'marketing-strategy',
    number: '06',
    title: 'Strategy & AI Growth Systems',
    subtitle: 'The Blueprint Before The Battle',
    description:
      'Practical marketing consulting paired with AI-powered growth systems. We streamline repetitive content workflows, lead routing, and growth roadmaps without losing your human voice.',
    icon: 'chart-line',
    features: ['90-Day Growth Roadmap', 'AI Content Workflows', 'Competitor Positioning', 'Lead Routing Systems'],
  },
]

export const STATS = VERIFIED_METRICS_CONFIG.useVerifiedStats && VERIFIED_METRICS_CONFIG.verifiedStats.length > 0
  ? VERIFIED_METRICS_CONFIG.verifiedStats
  : VERIFIED_METRICS_CONFIG.operatingBenchmarks

export const TESTIMONIALS = VERIFIED_TESTIMONIALS_CONFIG.testimonials

export { PARTNER_COMMITMENTS, BRAND_PILLARS }

export const PORTFOLIO_ITEMS = PORTFOLIO_CASE_STUDIES

export const WHY_US = [
  {
    icon: '◆',
    title: 'Local Roots, Modern Craft',
    description:
      "We understand Bihar's market, language, and buyer psychology firsthand — while crafting visual systems and campaigns built to national standards.",
  },
  {
    icon: '◆',
    title: 'The Parchar India Philosophy',
    description:
      'Before feeds and algorithms, trust was earned face-to-face. At Parchar India, we blend the warmth of real word-of-mouth with the reach of digital storytelling.',
  },
  {
    icon: '◆',
    title: 'AI-Powered Growth Systems',
    description:
      'We use practical AI workflows behind the scenes to remove repetitive bottlenecks, sharpen consistency, and speed up delivery — never as a hollow gimmick.',
  },
  {
    icon: '◆',
    title: 'One Accountable Partner',
    description:
      'Strategy, brand identity, content, ads, web, and growth systems under one roof — clear communication, full asset ownership, and zero agency jargon.',
  },
]

export const PROCESS_STEPS = [
  { number: '01', title: 'Discovery',  description: 'Deep dive into your business truth, customers, and local reputation. We listen before we pitch.' },
  { number: '02', title: 'Story & DNA', description: 'Define the core narrative, voice, and 90-day positioning roadmap tailored to your goals.' },
  { number: '03', title: 'Craft',      description: 'Our team designs every visual, reel, and web touchpoint with obsessive brand consistency.' },
  { number: '04', title: 'AI Systems', description: 'Set up practical publishing, lead-capture, and workflow automations so momentum never stalls.' },
  { number: '05', title: 'Growth',     description: 'Launch, review honest metrics together, and refine continuously for compounding trust.' },
]

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    subtitle: 'For new & local businesses building consistency',
    price: '₹9,999',
    period: 'per month',
    features: [
      '2 Social Media Platforms',
      '15 Story-Led Posts per Month',
      'Core Graphic Design & Copy',
      'AI-Assisted Publishing Calendar',
      'Monthly Analytics Review',
    ],
    cta: 'Start With Starter',
    popular: false,
  },
  {
    id: 'growth',
    name: 'Growth',
    subtitle: 'For businesses ready to scale reach & inquiries',
    price: '₹24,999',
    period: 'per month',
    features: [
      '4 Social Media Platforms',
      '30 Posts + 8 Reels per Month',
      'Story-First Content & Scriptwriting',
      'Ad Campaign Management (up to ₹10K ad spend)',
      'Weekly Analytics & Strategy Call',
      'WhatsApp Lead Routing & Priority Support',
    ],
    cta: 'Choose Growth Plan',
    popular: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'Full-service storytelling & growth partnership',
    price: '₹59,999',
    period: 'per month',
    features: [
      'All Platforms + YouTube',
      'High-Volume Posts & Reels Pipeline',
      'On-Site Shoot Support (1 day/month)',
      'Ad Campaign Management (up to ₹30K ad spend)',
      'Website Care & Landing Page Updates',
      'Dedicated Account Lead & AI Growth Workflows',
    ],
    cta: 'Partner With Premium',
    popular: false,
  },
]

export const TICKER_ITEMS = [
  'We Craft Stories',
  'Brand Identity Design',
  'Social Media Management',
  'AI-Powered Growth Systems',
  'Content & Reels Craft',
  'Digital Advertising',
  'Website Design',
  'Marketing Strategy',
  'Bhagalpur · Bihar · India',
  'Story-First Branding',
]

export const SERVICES_FAQ_DATA = [
  {
    q: 'Minimum kitne months ka contract hai?',
    a: 'Hamara minimum retainer 3 months ka hota hai. Story aur brand trust banne mein time lagta hai — 3 months mein hum aapki positioning set karte hain, content aur AI workflows chalu karte hain, aur real inquiries track karte hain.',
  },
  {
    q: 'Kya aap outside Bihar bhi kaam karte hain?',
    a: 'Haan, bilkul! Bhagalpur hamara base hai, aur hamari team remotely poore India ke brands ke saath kaam karti hai — chahe aap Patna, Delhi, Mumbai, ya kisi bhi tier-2/3 city se ho.',
  },
  {
    q: 'Results kitne time mein dikhne lagte hain?',
    a: 'Organic social media aur storytelling mein steady traction typically 2–3 months mein dikhta hai. Paid campaigns (Google/Meta Ads) 1–2 weeks mein inquiry data dene lagte hain, aur Brand Identity projects 4–6 weeks mein ready hote hain.',
  },
  {
    q: 'Portfolio mein Concept Studies kyun likha hai?',
    a: 'Transparency hamare liye sabse zaroori hai. Abhi portfolio mein 5 representative Concept Studies hain jo dikhati hain ki hum local Bihar businesses ke liye 5-act story framework aur AI workflows kaise design karte hain. Verified client case studies jaise-jaise partnerships complete hoti hain, yahan add ki jaati hain.',
  },
  {
    q: 'AI-Powered Growth Systems ka matlab kya hai?',
    a: 'Hum AI ko kisi flashy gimmick ki tarah nahi, balki practical backend helper ki tarah use karte hain — jaise content calendars speed up karna, regional hooks test karna, aur WhatsApp/form inquiries ko fast route karna — taaki aapki story 100% human rahe aur kaam tez chale.',
  },
  {
    q: 'Custom package aur payment structure kya hai?',
    a: 'Aap apne goals ke hisaab se custom scope le sakte hain — free 30-minute discovery call ke baad hum clear proposal dete hain. Monthly plans advance billing par chalte hain, aur one-time projects 50% advance / 50% delivery par hote hain (UPI aur bank transfer accepted).',
  },
]
