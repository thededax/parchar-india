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
  portraitAlt: 'Parchar India woodcut town-crier emblem',
  quote: 'Marketing becomes powerful when a business story is not only told, but felt.',
  paragraphs: [
    'We started Parchar India in Bhagalpur with a quiet conviction: local and regional Indian businesses carry extraordinary legacy, craft, and trust — yet most digital marketing treats them like disposable templates.',
    'Before algorithms, there was the town crier whose voice carried news people actually believed. Parchar India brings that same human honesty into modern branding, storytelling, and practical AI-powered growth systems.',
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
    slug: 'tanishq',
    isConceptStudy: false,
    title: 'Tanishq',
    category: 'Content & Offer Films',
    serviceId: 'content-creation',
    tags: ['Kalyani Bangles', '8 Commercial Films', 'English & Hindi'],
    summary:
      'Eight vertical films spanning Kalyani gold bangles, close-up jhumka shots, wedding offers, and a flagship showroom film in English and Hindi.',
    focusOutcome: '8-Film Jewellery Library',
    themeClass: 'card-heritage-maroon',
    accentColor: '#7A1E1E',
    storyArc: {
      problem:
        'Gold buyers hear the same loud festive discounts from every jeweller. Once every ad shouts a percentage, families stop trusting the shop behind it.',
      story:
        'A piece of gold rarely gets bought alone. Someone opens a Kalyani bangle box at a family table, turns a jhumka toward the light, or asks a simple question about purity and making charges before the wedding date.',
      strategy:
        'Split the eight films into two clear jobs: short 18-to-32-second detail reels that let the gold sit still on camera, and direct presenter-led offer cuts — including a dedicated Hindi cut — so local families hear the terms plainly.',
      execution:
        'Shot macro frames on the Kalyani bangles and heritage jhumkas, kept the purity film calm and factual, and saved the 150-second flagship cut and 48-second entrance reveal for buyers who wanted to see the floor before walking in.',
      result:
        'A balanced library where offer ads bring calls during peak wedding dates and detail films keep the showroom looking worth the visit year-round.',
    },
  },
  {
    id: 2,
    slug: 'helios',
    isConceptStudy: false,
    title: 'Helios',
    category: 'Product & Showroom Films',
    serviceId: 'content-creation',
    tags: ['Emerald Dial', 'Watch Restoration', '6 Commercial Films'],
    summary:
      'Six watch films covering an emerald dial unboxing, a watch restoration before-and-after, a collector case showcase, a guided walkthrough, and a festive showroom offer.',
    focusOutcome: '6-Film Timepiece Series',
    themeClass: 'card-heritage-amber',
    accentColor: '#B87D1E',
    storyArc: {
      problem:
        'Most people scroll right past flat wrist-shot ads because a phone screen cannot show how a watch actually feels, clicks, or ages after years of wear.',
      story:
        'Watch buyers notice small proof. A scratched strap coming back clean on a repair bench. An emerald dial catching warm light as the lid lifts. A calm salesperson walking someone through a counter instead of rushing them.',
      strategy:
        'Show the care behind the counter before pushing a discount. Pair short 20-to-36-second tactile clips (unboxing, restoration, collector case) with human walkthroughs and one clear festive 40%-off showroom cut.',
      execution:
        'Built the restoration reel around a simple before-and-after reveal, kept the 103-second boutique walkthrough conversational, and filmed a 27-second client experience story that lets a real visit carry the persuasion.',
      result:
        'Viewers get to see the boutique, the service bench, and the watches up close — turning casual watch scrollers into informed showroom walk-ins.',
    },
  },
  {
    id: 3,
    slug: 'taneira',
    isConceptStudy: false,
    title: 'Taneira',
    category: 'Handloom & Bridal Films',
    serviceId: 'content-creation',
    tags: ['Bridal Sarees', 'Stylist Walkthrough', '3 Commercial Films'],
    summary:
      'Three saree films built around bridal drapery, a 146-second handloom stylist walkthrough, and festive in-store shopping moments.',
    focusOutcome: '3-Film Saree Editorial',
    themeClass: 'card-heritage-forest',
    accentColor: '#1F3D2E',
    storyArc: {
      problem:
        'Quick catalog photos flatten handloom silk. A buyer planning a wedding or festival cannot tell how a border falls, catches evening light, or wears over a long day from a static square post.',
      story:
        'Buying a bridal or festive saree is usually a slow afternoon with family, hands touching fabric, comparing borders, and listening to a stylist explain which weave suits the occasion.',
      strategy:
        'Give the silk time to move. Pair two brisk 21-to-24-second visual hooks for festive and bridal discovery with a longer stylist-led walkthrough that answers real draping questions on camera.',
      execution:
        'Captured close movement across the bridal showcase, filmed genuine festive shopping energy on the floor, and let the 146-second stylist film run long enough for shoppers to actually study the weaves before visiting.',
      result:
        'Shoppers arrive already familiar with the collection and comfortable asking the stylist about specific weaves instead of browsing blindly.',
    },
  },
  {
    id: 4,
    slug: 'mia-by-tanishq',
    isConceptStudy: false,
    title: 'Mia by Tanishq',
    category: 'Everyday Jewellery Films',
    serviceId: 'social-media',
    tags: ['Patron Story', 'Unboxing Vlog', '2 Commercial Films'],
    summary:
      'An 18-second patron story paired with a 62-second everyday fine jewellery unboxing vlog.',
    focusOutcome: '2-Film Patron Funnel',
    themeClass: 'card-heritage-charcoal',
    accentColor: '#282B2B',
    storyArc: {
      problem:
        'Heavy bridal ads can make younger women feel fine jewellery is only for weddings or rare family occasions — something locked in a drawer most of the year.',
      story:
        'Everyday jewellery lives differently. People wear it to work, on dinners with friends, or as a small personal gift they pick out on a normal weekday.',
      strategy:
        'Keep the camera close and relaxed — one quick patron story to show how real shoppers react in the store, and one unhurried unboxing vlog that feels like a friend showing you a new ring or chain.',
      execution:
        'Paired a crisp 18-second showroom ad cut for quick attention with a 62-second presenter-led vlog focused on daily wearability and box-to-skin details.',
      result:
        'A natural two-step flow: fast social discovery through the patron clip, followed by warmer consideration through the everyday vlog.',
    },
  },
  {
    id: 5,
    slug: 'titan-eye-plus',
    isConceptStudy: false,
    title: 'Titan Eye+',
    category: 'Advisory & Campaign Films',
    serviceId: 'digital-advertising',
    tags: ['4K Campaign', 'Optometrist Guide', '3 Commercial Films'],
    summary:
      'Three eyewear films spanning a 4K complimentary eye check and BOGO campaign, a 90-second optometrist explainer, and a quick sunglasses unboxing.',
    focusOutcome: '3-Film Eye-Care Library',
    themeClass: 'card-heritage-deep-maroon',
    accentColor: '#5C1616',
    storyArc: {
      problem:
        'Eye check ads often look cold and medical, while BOGO frame promos alone attract bargain hunters who forget the store as soon as the sale ends.',
      story:
        'People put off eye checks until headaches start or frames bend. Hearing a real optometrist explain lens care calmly feels far more useful than reading a discount poster.',
      strategy:
        'Lead with care and practical advice, then give people an easy reason to walk in this week.',
      execution:
        'Produced a crisp 4K 61-second campaign uniting the complimentary eye test with the BOGO offer, backed it with a 90-second specialist explainer for viewers who wanted honest eye-care guidance, and added an 18-second sunglasses unboxing for lighter seasonal reach.',
      result:
        'Practical advice earns attention before the offer even lands, making the free eye check feel like genuine help rather than a sales hook.',
    },
  },
]
