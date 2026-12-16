// ═══════════════════════════════════════════════════════════════════════
// PARCHAR INDIA — CENTRALIZED CLIENT & BRAND CONFIGURATION
// Pending client-supplied details are marked with [CLIENT INPUT REQUIRED]
// ═══════════════════════════════════════════════════════════════════════

export const BRAND_CONFIG = {
  name: 'Parchar India',
  tagline: 'We Craft Stories',
  secondaryTagline: 'Timeless Messages. Lasting Impact.',
  taglineHindi: 'आपका संदेश, हमारी आवाज़',
  brandThought: 'Marketing becomes powerful when a business story is not only told, but felt.',
  coreIdea: 'Make the real story behind a business visible, memorable and useful for growth.',
  established: '2024',
  location: 'Bhagalpur, Bihar, India',
  postalCode: '812001',
  addressLine: 'Bhagalpur, Bihar, India 812001',
  mapsUrl: 'https://maps.google.com/?q=Bhagalpur,Bihar,812001,India',
  phone: '+91 9279483979',
  whatsapp: '+919279483979',
  email: 'hello@parcharindia.com',
  website: 'https://parchar-india.netlify.app',
  socials: {
    instagram: 'https://www.instagram.com/parcharindia',
    facebook: 'https://www.facebook.com/parcharindia',
    linkedin: 'https://www.linkedin.com/company/parcharindia',
  },
}

export const FOUNDER_CONFIG = {
  // [CLIENT INPUT REQUIRED]: Set fullName to the founder's real name when ready (e.g. 'Aarav Kumar')
  fullName: null as string | null,
  displayTitle: "Founder's Note",
  role: 'Founder & Creative Director · Bhagalpur',
  // [CLIENT INPUT REQUIRED]: Set portraitSrc to a real portrait path under /public (e.g. '/images/founder.webp')
  // Leave null to display the authentic Parcharak woodcut emblem (/mascot.png) instead of a placeholder.
  portraitSrc: null as string | null,
  portraitAlt: 'Parcharak woodcut town-crier emblem representing Parchar India',
  quote: 'Marketing becomes powerful when a business story is not only told, but felt.',
  paragraphs: [
    'We started Parchar India in Bhagalpur with a quiet conviction: local and regional Indian businesses carry extraordinary legacy, craft, and trust — yet most digital marketing treats them like disposable templates.',
    'Before algorithms, there was the Parcharak — the town crier whose voice carried news people actually believed. Our work brings that same human honesty into modern branding, storytelling, and practical AI-powered growth systems.',
    'We do not sell overnight vanity spikes. We sit with founders, listen to what built their reputation offline, and turn that truth into a brand story and digital engine built to compound over years.',
  ],
}

export const LEGAL_CONFIG = {
  // [CLIENT INPUT REQUIRED]: Replace with registered legal entity name (Proprietorship / LLP / Pvt Ltd) & GSTIN/Udyam if applicable
  legalEntityName: 'Parchar India',
  registrationStatus: 'Independent Creative & Growth Studio, Bhagalpur',
  // [CLIENT INPUT REQUIRED]: Replace with complete street/office address in Bhagalpur
  registeredAddress: 'Bhagalpur, Bihar 812001, India',
  // [CLIENT INPUT REQUIRED]: Replace with the designated Grievance Officer's full legal name (IT Act 2000 & DPDP Act 2023)
  grievanceOfficerName: 'Founder & Designated Grievance Officer, Parchar India',
  grievanceOfficerEmail: 'hello@parcharindia.com',
  grievanceOfficerPhone: '+91 9279483979',
  jurisdiction: 'Bhagalpur, Bihar, India',
  policyLastUpdated: 'December 2026',
}

export interface VerifiedTestimonial {
  id: number
  quote: string
  author: string
  role: string
  rating: number
}

export const VERIFIED_TESTIMONIALS_CONFIG = {
  // [CLIENT INPUT REQUIRED]: Populate with verified, permission-granted client quotes when ready.
  // While empty, the site transparently displays Partner Commitments rather than fabricated quotes.
  testimonials: [] as VerifiedTestimonial[],
}

export interface VerifiedStat {
  value: string
  label: string
  description: string
}

export const VERIFIED_METRICS_CONFIG = {
  // [CLIENT INPUT REQUIRED]: Set useVerifiedStats to true and supply audited metrics when available.
  useVerifiedStats: false,
  verifiedStats: [] as VerifiedStat[],
  operatingBenchmarks: [
    {
      value: '2024',
      label: 'Founded in Bhagalpur',
      description: 'Rooted in Bihar, serving India',
    },
    {
      value: '5-Act',
      label: 'Story Arc System',
      description: 'Problem · Story · Strategy · Execution · Result',
    },
    {
      value: '06',
      label: 'Craft Disciplines',
      description: 'Branding, Content, Ads, Web & AI Systems',
    },
    {
      value: '< 24h',
      label: 'Direct Human Reply',
      description: 'WhatsApp & Email Partner Desk',
    },
  ],
}

export const PARTNER_COMMITMENTS = [
  {
    number: '01',
    title: 'Listen Before We Pitch',
    description:
      'Every partnership starts with understanding your storefront, your buyers, and the reputation you already earned offline — before we touch a single design.',
  },
  {
    number: '02',
    title: 'Story-First, Never Template-First',
    description:
      'We build visual identities, reels, and campaigns around human truth in English, Hindi, and Hinglish — so your brand feels unmistakably yours.',
  },
  {
    number: '03',
    title: 'Practical AI Growth Systems',
    description:
      'We deploy AI workflows behind the scenes to remove repetitive bottlenecks, speed up turnaround, and keep publishing consistent — never as a hollow gimmick.',
  },
  {
    number: '04',
    title: 'Full Ownership & Honest Proof',
    description:
      'Your ad accounts, creative files, and customer data always belong to you. We measure real inquiries and trust — never inflated vanity metrics.',
  },
]

export const BRAND_PILLARS = [
  {
    number: '01',
    title: 'Story',
    statement: 'Every business has a story.',
    detail: 'We uncover the founder journey, craft, and local trust that customers actually remember.',
  },
  {
    number: '02',
    title: 'Identity',
    statement: 'Strong branding makes a business memorable.',
    detail: 'Distinctive marks, disciplined colour systems, and editorial typography that stand apart.',
  },
  {
    number: '03',
    title: 'Growth',
    statement: 'Creative work should contribute to business growth.',
    detail: 'Every reel, landing page, and campaign connects storytelling to real inquiries and footfall.',
  },
  {
    number: '04',
    title: 'AI Systems',
    statement: 'AI removes repetitive work and improves speed and consistency.',
    detail: 'Practical content pipelines, lead routing, and analytics workflows — keeping human craft at the centre.',
  },
  {
    number: '05',
    title: 'Trust',
    statement: 'For local businesses, trust is more valuable than attention alone.',
    detail: 'Long-term community credibility across Bihar and India beats short-lived viral noise.',
  },
]

export interface CaseStudyItem {
  id: number
  slug: string
  isConceptStudy: boolean
  title: string
  category: string
  serviceId: string
  tags: string[]
  summary: string
  focusOutcome: string
  themeClass: string
  accentColor: string
  storyArc: {
    problem: string
    story: string
    strategy: string
    execution: string
    result: string
  }
}

export const PORTFOLIO_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 1,
    slug: 'kumar-electronics',
    isConceptStudy: true,
    title: 'Kumar Electronics',
    category: 'Brand Identity',
    serviceId: 'brand-identity',
    tags: ['Identity System', 'Storefront Story', 'Print & Social'],
    summary:
      'Concept brand refresh for a 30-year family electronics retailer in Bhagalpur — uniting multi-generational trust with modern retail clarity.',
    focusOutcome: 'Heritage Rebrand Blueprint',
    themeClass: 'card-heritage-maroon',
    accentColor: '#7A1E1E',
    storyArc: {
      problem:
        'A trusted three-decade local appliance showroom looked outdated next to national e-commerce chains, struggling to earn attention from younger first-time homebuyers.',
      story:
        'Families in Bhagalpur did not buy from Kumar Electronics just for discounts — they came because the owner personally explained every warranty and service promise.',
      strategy:
        'Reposition the shop from "commodity appliance store" to "Bhagalpur\'s Trusted Home Advisor" using a heritage crest, warm vernacular copy, and an AI-assisted festival catalog pipeline.',
      execution:
        'Crafted a clean serif-and-monogram identity system, in-store signage templates, Hindi/English product comparison cards, and founder-led explainer reel scripts.',
      result:
        'A cohesive concept blueprint showing how legacy brick-and-mortar trust translates into daily digital discoverability without losing family warmth.',
    },
  },
  {
    id: 2,
    slug: 'priyas-boutique',
    isConceptStudy: true,
    title: "Priya's Boutique",
    category: 'Social Media',
    serviceId: 'social-media',
    tags: ['Instagram', 'Reels Craft', 'AI Content Workflow'],
    summary:
      'Concept 90-day social storytelling engine for a regional women\'s ethnic & bridal boutique — turning craftsmanship into consistent showroom visits.',
    focusOutcome: '90-Day Editorial Reels System',
    themeClass: 'card-heritage-amber',
    accentColor: '#B87D1E',
    storyArc: {
      problem:
        'Sporadic catalog photos on Instagram failed to justify bespoke tailoring prices or bring bridal shoppers into the boutique.',
      story:
        'Every hand-finished Bhagalpuri silk saree and bridal lehenga carries hours of artisan detail and personal styling care that static price tags hide.',
      strategy:
        'Build a structured 3-pillar content calendar (Artisan Detail, Bride Stories, Styling Guides) supported by AI-assisted caption structuring and WhatsApp appointment routing.',
      execution:
        'Designed warm parchment carousel templates, 60-second behind-the-loom reel storyboards, and localized festive lookbooks timed to Bihar wedding seasons.',
      result:
        'Demonstrates how consistent story-first reels and direct WhatsApp booking prompts turn passive scrollers into qualified showroom consultations.',
    },
  },
  {
    id: 3,
    slug: 'singh-construction',
    isConceptStudy: true,
    title: 'Singh Construction',
    category: 'Digital Advertising',
    serviceId: 'digital-advertising',
    tags: ['Meta & Google Ads', 'Landing Page', 'Lead Routing'],
    summary:
      'Concept full-funnel lead generation architecture for a regional residential & commercial builder focused on transparency and site-visit bookings.',
    focusOutcome: 'High-Trust Lead Funnel',
    themeClass: 'card-heritage-forest',
    accentColor: '#1F3D2E',
    storyArc: {
      problem:
        'Property buyers hesitate to submit inquiries on generic real-estate ads because of unclear pricing, hidden timelines, and cold follow-ups.',
      story:
        'Homeowners in Bihar invest life savings into land and construction; they choose builders who show real site engineering, material quality, and clear milestones.',
      strategy:
        'Pair geo-targeted Search & Meta campaigns with a dedicated story-driven project dossier page and instant automated WhatsApp acknowledgment.',
      execution:
        'Structured bilingual ad creatives highlighting structural transparency, a clean mobile-first inquiry page, and CRM-ready lead qualification prompts.',
      result:
        'Establishes a repeatable inquiry architecture designed to filter out low-intent clicks and prioritize serious family site-visit bookings.',
    },
  },
  {
    id: 4,
    slug: 'bhagalpur-sweets',
    isConceptStudy: true,
    title: 'Bhagalpur Sweets',
    category: 'Content Creation',
    serviceId: 'content-creation',
    tags: ['Food Photography', 'Festival Reels', 'Packaging Story'],
    summary:
      'Concept visual storytelling and festive gifting campaign for a heritage mithai house — celebrating pure ingredients and Bhagalpur nostalgia.',
    focusOutcome: 'Festive Gifting Narrative',
    themeClass: 'card-heritage-charcoal',
    accentColor: '#282B2B',
    storyArc: {
      problem:
        'Corporate and family festive gifting orders were drifting toward mass-produced packaged brands during Diwali, Chhath, and wedding seasons.',
      story:
        'The aroma of slow-roasted besan, pure ghee, and decades-old family recipes carries emotional memories no factory box can replicate.',
      strategy:
        'Anchor the campaign around "Ghar Jaisi Mithas" — tactile macro photography, kitchen craft reels, and pre-order WhatsApp gifting catalogs.',
      execution:
        'Art-directed warm editorial packaging concepts, short-form sensory kitchen stories, and streamlined festive bulk-order messaging.',
      result:
        'Illustrates how heritage food brands can command premium festive gifting demand by spotlighting craft and provenance.',
    },
  },
  {
    id: 5,
    slug: 'bihar-travel-co',
    isConceptStudy: true,
    title: 'Bihar Travel Co.',
    category: 'Website Design',
    serviceId: 'website-design',
    tags: ['Web Architecture', 'Local SEO', 'AI Trip Desk'],
    summary:
      'Concept editorial web experience for regional heritage & cultural tourism across Vikramshila, Bodh Gaya, Rajgir, and Bhagalpur.',
    focusOutcome: 'Editorial Booking Experience',
    themeClass: 'card-heritage-deep-maroon',
    accentColor: '#5C1616',
    storyArc: {
      problem:
        'Travelers searching for Bihar circuits encountered cluttered directories or outdated booking forms that undersold the region\'s living history.',
      story:
        'Bihar is home to millennia of scholarship, riverine silk traditions, and sacred heritage — it deserves a digital front door worthy of its story.',
      strategy:
        'Design a fast, mobile-first editorial itinerary site paired with local SEO landing pages and an AI-assisted itinerary inquiry triage flow.',
      execution:
        'Mapped out curated circuit storytelling pages, transparent package breakdowns, and frictionless mobile inquiry cards.',
      result:
        'Showcases how narrative web design and clear regional SEO turn curiosity about Bihar into confident travel bookings.',
    },
  },
]
