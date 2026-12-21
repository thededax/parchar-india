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

export const TICKER_STORIES_TOP = [
  'Grandfather’s ink faded. His promise never did.',
  'First lamp lit before the lane wakes.',
  'Names in a red ledger outlive algorithms.',
  'A wooden counter worn smooth by trust.',
  'He sold cloth. She bought a blessing.',
  'Chai poured first. Business talked later.',
  'A hand-painted signboard outlasts ten trends.',
  'Before feeds, a voice carried the truth.',
]

export const TICKER_STORIES_BOTTOM = [
  'Nobody remembers a pitch. Everyone remembers a feeling.',
  'Every signboard hides a father’s courage.',
  'Not louder noise — a truer voice.',
  'Quiet work. Stories people carry home.',
  'A town remembers who kept their word.',
  'Ink dries. Trust stays warm.',
  'Strangers forget ads. Neighbours retell stories.',
  'Ordinary hands. Unforgettable craft.',
]

export const TICKER_ITEMS = TICKER_STORIES_TOP

export const SERVICES_FAQ_DATA = [
  {
    q: 'What is the shortest time we can work together?',
    a: 'We ask for three months at the start. Good work takes a few rounds of listening, shooting, and learning what actually moves buyers — ninety days gives us room to build steady rhythm and track real inquiries instead of chasing one-week spikes.',
  },
  {
    q: 'Do you take on clients outside Bihar?',
    a: 'Yes. Our desk is in Bhagalpur, and we work with businesses across India remotely — from Patna and Ranchi to Delhi, Mumbai, and smaller cities that rarely get thoughtful creative work.',
  },
  {
    q: 'How long before we see a difference?',
    a: 'Organic reels and story content usually build steady recall over two to three months. Paid campaigns start showing inquiry patterns within one to two weeks. Full brand identity work takes four to six weeks from first call to final files.',
  },
  {
    q: 'Are the films and brand stories on your portfolio real work?',
    a: 'Yes. Every commercial reel in our portfolio is real video work produced for brands like Tanishq, Helios, Taneira, Mia by Tanishq, and Titan Eye+. The five Brand Story Blueprints right below them break down how each brand’s films were framed and turned into stories people actually stop to watch.',
  },
  {
    q: 'What do you actually use AI for?',
    a: 'Quiet background help, never fake voice or gimmicks. We use simple tools to organize shoot calendars, test local hooks faster, and route WhatsApp inquiries without letting leads go cold — so the final story always sounds like a real person talking.',
  },
  {
    q: 'How do custom proposals and payments work?',
    a: 'We skip fixed price cards and start with a free 30-minute call to understand your shop, audience, and goals. After that you get a clear written scope. Monthly retainers are billed in advance, and one-time projects run 50% upfront and 50% on delivery via UPI or bank transfer.',
  },
]
