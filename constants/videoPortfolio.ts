export type CommercialBrand =
  | 'Tanishq'
  | 'Helios'
  | 'Taneira'
  | 'Mia by Tanishq'
  | 'Titan Eye+';

export type VideoCategory = 'Content Creation' | 'Digital Advertising';

export type VideoFormat =
  | 'Product Showcase'
  | 'Model & Presenter'
  | 'Showroom & Customer';

export interface CommercialVideoItem {
  id: string;
  driveId: string;
  title: string;
  brand: CommercialBrand;
  primaryCategory: VideoCategory;
  categories: VideoCategory[];
  format: VideoFormat;
  styleNote: string;
  fileExtension: 'mov' | 'mp4';
  durationSeconds: number;
  width: number;
  height: number;
  aspectRatio: '9:16';
  posterUrl: string;
  streamUrl: string;
  previewUrl: string;
  driveViewUrl: string;
  featuredOnHome?: boolean;
}

export const COMMERCIAL_BRANDS: readonly CommercialBrand[] = [
  'Tanishq',
  'Helios',
  'Taneira',
  'Mia by Tanishq',
  'Titan Eye+',
] as const;

export const VIDEO_CATEGORIES: readonly VideoCategory[] = [
  'Content Creation',
  'Digital Advertising',
] as const;

export const VIDEO_FORMATS: readonly VideoFormat[] = [
  'Product Showcase',
  'Model & Presenter',
  'Showroom & Customer',
] as const;

interface RawCommercialVideoSeed {
  id: string;
  driveId: string;
  title: string;
  brand: CommercialBrand;
  primaryCategory: VideoCategory;
  categories: VideoCategory[];
  format: VideoFormat;
  styleNote: string;
  fileExtension: 'mov' | 'mp4';
  durationSeconds: number;
  width: number;
  height: number;
  featuredOnHome?: boolean;
}

const COMMERCIAL_VIDEO_SEEDS: readonly RawCommercialVideoSeed[] = [
  {
    id: 'tanishq-zero-making-offer',
    driveId: '1JcmTwlCP40iwT_LoS3mA3exPFsz6GLxS',
    title: 'Tanishq Zero Making Charge Offer',
    brand: 'Tanishq',
    primaryCategory: 'Digital Advertising',
    categories: ['Digital Advertising', 'Content Creation'],
    format: 'Model & Presenter',
    styleNote: 'Presenter-Led Offer Campaign',
    fileExtension: 'mov',
    durationSeconds: 22.53,
    width: 1080,
    height: 1920,
  },
  {
    id: 'tanishq-kalyani-bangles-unboxing',
    driveId: '1LQRONrJc9ZB0NBTKhiGMPl8sPEchtenS',
    title: 'Tanishq Kalyani Gold Bangles Unboxing',
    brand: 'Tanishq',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation', 'Digital Advertising'],
    format: 'Product Showcase',
    styleNote: 'Jewellery Unboxing & Detail',
    fileExtension: 'mov',
    durationSeconds: 18.41,
    width: 1080,
    height: 1920,
    featuredOnHome: true,
  },
  {
    id: 'taneira-bridal-saree-showcase',
    driveId: '1aITxt1RJep49USCKlLnna8989OLwYcfq',
    title: 'Taneira Bridal Saree Collection',
    brand: 'Taneira',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation', 'Digital Advertising'],
    format: 'Model & Presenter',
    styleNote: 'Bridal Saree Editorial',
    fileExtension: 'mov',
    durationSeconds: 23.57,
    width: 1080,
    height: 1920,
    featuredOnHome: true,
  },
  {
    id: 'helios-watch-restoration-before-after',
    driveId: '1XOzg3QYQEy8v11UKP4BwDZ5u_SL0eIbG',
    title: 'Helios Watch Care & Restoration Reel',
    brand: 'Helios',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation', 'Digital Advertising'],
    format: 'Product Showcase',
    styleNote: 'Service Before & After Showcase',
    fileExtension: 'mov',
    durationSeconds: 36.48,
    width: 1080,
    height: 1920,
  },
  {
    id: 'helios-emerald-dial-unboxing',
    driveId: '1GdGglB5USgb6XQkvYBvjj7P7gvaCczXf',
    title: 'Helios Emerald Dial Timepiece Unboxing',
    brand: 'Helios',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation'],
    format: 'Product Showcase',
    styleNote: 'Luxury Watch Unboxing',
    fileExtension: 'mov',
    durationSeconds: 20.57,
    width: 1080,
    height: 1920,
    featuredOnHome: true,
  },
  {
    id: 'helios-customer-boutique-story',
    driveId: '1Kn52-n_sjy-Mwim5zUhKiyoDOkmy8N_M',
    title: 'Helios Client Experience Film',
    brand: 'Helios',
    primaryCategory: 'Digital Advertising',
    categories: ['Digital Advertising', 'Content Creation'],
    format: 'Showroom & Customer',
    styleNote: 'Customer & Showroom Story',
    fileExtension: 'mp4',
    durationSeconds: 26.99,
    width: 1080,
    height: 1920,
  },
  {
    id: 'helios-boutique-walkthrough',
    driveId: '1UajlaKeZqX6yvqDpeF7kRst6G-Lop0y3',
    title: 'Helios Boutique Guided Walkthrough',
    brand: 'Helios',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation'],
    format: 'Model & Presenter',
    styleNote: 'Presenter Showroom Walkthrough',
    fileExtension: 'mp4',
    durationSeconds: 102.85,
    width: 1080,
    height: 1920,
  },
  {
    id: 'tanishq-gold-purity-craft',
    driveId: '1q-h2hSWw5Lxe7E819Wp5YyI--8dGu9Y8',
    title: 'Tanishq Gold Purity & Craftsmanship',
    brand: 'Tanishq',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation', 'Digital Advertising'],
    format: 'Product Showcase',
    styleNote: 'Gold Purity & Craft Film',
    fileExtension: 'mp4',
    durationSeconds: 32.06,
    width: 1080,
    height: 1920,
  },
  {
    id: 'mia-customer-showroom-story',
    driveId: '1h3NxjU2n9BYtriTcqMCIxo4dq_9Mw_CT',
    title: 'Mia by Tanishq Patron Story',
    brand: 'Mia by Tanishq',
    primaryCategory: 'Digital Advertising',
    categories: ['Digital Advertising', 'Content Creation'],
    format: 'Showroom & Customer',
    styleNote: 'Customer & Showroom Story',
    fileExtension: 'mov',
    durationSeconds: 18.28,
    width: 1080,
    height: 1920,
    featuredOnHome: true,
  },
  {
    id: 'mia-fine-jewellery-unboxing-vlog',
    driveId: '1fmS1LxA6y5lbZrvlct_JTTLLlzN-ITbc',
    title: 'Mia by Tanishq Everyday Fine Jewellery Vlog',
    brand: 'Mia by Tanishq',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation'],
    format: 'Model & Presenter',
    styleNote: 'Presenter Unboxing Feature',
    fileExtension: 'mp4',
    durationSeconds: 62.38,
    width: 1080,
    height: 1920,
  },
  {
    id: 'titan-eye-sunglasses-unboxing',
    driveId: '1o76vThfTvOXlat-qS2yBUjjN1LxlXU3U',
    title: 'Titan Eye+ Designer Sunglasses Unboxing',
    brand: 'Titan Eye+',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation'],
    format: 'Product Showcase',
    styleNote: 'Eyewear Unboxing Reel',
    fileExtension: 'mov',
    durationSeconds: 17.77,
    width: 1080,
    height: 1920,
  },
  {
    id: 'tanishq-showroom-brand-film',
    driveId: '1asYqG25BnzFLBZK1FR8CFDFky_jtjw-H',
    title: 'Tanishq Flagship Showroom Brand Film',
    brand: 'Tanishq',
    primaryCategory: 'Digital Advertising',
    categories: ['Digital Advertising', 'Content Creation'],
    format: 'Showroom & Customer',
    styleNote: 'Showroom Brand Film',
    fileExtension: 'mp4',
    durationSeconds: 149.91,
    width: 1080,
    height: 1920,
  },
  {
    id: 'taneira-saree-stylist-walkthrough',
    driveId: '1E3kB42Z-RBM2o12ABk13fLudkIXCvZ2Q',
    title: 'Taneira Handloom Stylist Walkthrough',
    brand: 'Taneira',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation'],
    format: 'Model & Presenter',
    styleNote: 'Saree Stylist Walkthrough',
    fileExtension: 'mp4',
    durationSeconds: 146.11,
    width: 1080,
    height: 1920,
  },
  {
    id: 'taneira-festive-shopping-film',
    driveId: '1l92ys6OT-cTekKbWqDDFmcOGP5XtNi4s',
    title: 'Taneira Festive Saree Shopping Experience',
    brand: 'Taneira',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation', 'Digital Advertising'],
    format: 'Showroom & Customer',
    styleNote: 'Showroom & Festive Event Film',
    fileExtension: 'mov',
    durationSeconds: 20.52,
    width: 1080,
    height: 1920,
  },
  {
    id: 'tanishq-heritage-jhumka-macro',
    driveId: '1ZYb9jOMsBODrHDuYhZL1G7nFyFNhcwnq',
    title: 'Tanishq Heritage Gold Jhumka Macro',
    brand: 'Tanishq',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation', 'Digital Advertising'],
    format: 'Product Showcase',
    styleNote: 'Macro Jewellery Reel',
    fileExtension: 'mov',
    durationSeconds: 30.08,
    width: 1080,
    height: 1920,
  },
  {
    id: 'tanishq-showroom-entrance-reveal',
    driveId: '1aMmYEQpU5oYFJqYq1UdXTvKsZwhqBCuQ',
    title: 'Tanishq Showroom Entrance Reveal',
    brand: 'Tanishq',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation'],
    format: 'Showroom & Customer',
    styleNote: 'Brand Entrance Reveal',
    fileExtension: 'mp4',
    durationSeconds: 48.04,
    width: 720,
    height: 1280,
  },
  {
    id: 'titan-eye-specialist-explainer',
    driveId: '1YoiaNKR-lsPUHzwRu8h-j51wt9ySZdBY',
    title: 'Titan Eye+ Optometrist Advisory Film',
    brand: 'Titan Eye+',
    primaryCategory: 'Digital Advertising',
    categories: ['Digital Advertising', 'Content Creation'],
    format: 'Model & Presenter',
    styleNote: 'Eye Specialist Explainer',
    fileExtension: 'mov',
    durationSeconds: 90.07,
    width: 1080,
    height: 1920,
  },
  {
    id: 'tanishq-hindi-offer-campaign',
    driveId: '1Y5HNUpvRFhfKLC4Vo5BPu-qsgXpUJt2S',
    title: 'Tanishq Festive Offer Film (Hindi Cut)',
    brand: 'Tanishq',
    primaryCategory: 'Digital Advertising',
    categories: ['Digital Advertising', 'Content Creation'],
    format: 'Model & Presenter',
    styleNote: 'Hindi Subtitled Offer Ad',
    fileExtension: 'mov',
    durationSeconds: 22.53,
    width: 1080,
    height: 1920,
  },
  {
    id: 'helios-festive-forty-percent-offer',
    driveId: '1eXIrNbWSviOxB0E_3HpdeGyULF1yAP7G',
    title: 'Helios Festive 40% Off Showroom Ad',
    brand: 'Helios',
    primaryCategory: 'Digital Advertising',
    categories: ['Digital Advertising'],
    format: 'Showroom & Customer',
    styleNote: 'Festive Offer Showroom Campaign',
    fileExtension: 'mp4',
    durationSeconds: 37.82,
    width: 1080,
    height: 1920,
  },
  {
    id: 'titan-eye-bogo-vision-camp',
    driveId: '1bxcxL9Oog5sGnA77ZEai8dNbyuf_LibZ',
    title: 'Titan Eye+ Complimentary Eye Check & BOGO Campaign',
    brand: 'Titan Eye+',
    primaryCategory: 'Digital Advertising',
    categories: ['Digital Advertising'],
    format: 'Showroom & Customer',
    styleNote: 'Showroom Offer & Eye Test Campaign',
    fileExtension: 'mp4',
    durationSeconds: 61.48,
    width: 2160,
    height: 3840,
    featuredOnHome: true,
  },
  {
    id: 'helios-collector-case-showcase',
    driveId: '1aImMGgF4YJ1dfA0SrCjjJHTHpzbHjnYo',
    title: 'Helios Signature Collector Case Showcase',
    brand: 'Helios',
    primaryCategory: 'Content Creation',
    categories: ['Content Creation', 'Digital Advertising'],
    format: 'Product Showcase',
    styleNote: 'Watch Collector Case Showcase',
    fileExtension: 'mp4',
    durationSeconds: 29.82,
    width: 1080,
    height: 1920,
  },
  {
    id: 'tanishq-rivaah-wedding-offer',
    driveId: '1T_XQgxTyHAz5gqtCSGJ6MCqkqN0ddGW_',
    title: 'Tanishq Bridal & Wedding Offer Film',
    brand: 'Tanishq',
    primaryCategory: 'Digital Advertising',
    categories: ['Digital Advertising', 'Content Creation'],
    format: 'Model & Presenter',
    styleNote: 'Wedding Offer Presenter Film',
    fileExtension: 'mov',
    durationSeconds: 27.14,
    width: 1080,
    height: 1920,
    featuredOnHome: true,
  },
];

export const COMMERCIAL_VIDEOS: readonly CommercialVideoItem[] =
  COMMERCIAL_VIDEO_SEEDS.map((item) => ({
    ...item,
    aspectRatio: '9:16' as const,
    posterUrl: `https://lh3.googleusercontent.com/d/${item.driveId}=w800`,
    streamUrl: `/api/drive-video/${item.driveId}`,
    previewUrl: `https://drive.google.com/file/d/${item.driveId}/preview`,
    driveViewUrl: `https://drive.google.com/file/d/${item.driveId}/view`,
  }));

export const FEATURED_COMMERCIAL_VIDEOS: readonly CommercialVideoItem[] =
  COMMERCIAL_VIDEOS.filter((video) => video.featuredOnHome === true);

export const ALLOWED_DRIVE_IDS: ReadonlySet<string> = new Set(
  COMMERCIAL_VIDEOS.map((video) => video.driveId)
);

function normalizeParamToken(value: string | null): string {
  if (!value) {
    return '';
  }

  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    decoded = value;
  }

  return decoded
    .replace(/\+/g, ' ')
    .replace(/&/g, ' ')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const CATEGORY_PARAM_MAP: Record<string, VideoCategory> = {
  'content-creation': 'Content Creation',
  'digital-advertising': 'Digital Advertising',
};

const BRAND_PARAM_MAP: Record<string, CommercialBrand> = {
  tanishq: 'Tanishq',
  helios: 'Helios',
  taneira: 'Taneira',
  'mia-by-tanishq': 'Mia by Tanishq',
  mia: 'Mia by Tanishq',
  'titan-eye': 'Titan Eye+',
  'titan-eye-plus': 'Titan Eye+',
};

const FORMAT_PARAM_MAP: Record<string, VideoFormat> = {
  'product-showcase': 'Product Showcase',
  'model-presenter': 'Model & Presenter',
  'model-and-presenter': 'Model & Presenter',
  'showroom-customer': 'Showroom & Customer',
  'showroom-and-customer': 'Showroom & Customer',
  'customer-showroom': 'Showroom & Customer',
};

export function normalizeCategoryParam(
  value: string | null
): 'All' | VideoCategory {
  const token = normalizeParamToken(value);
  if (!token || token === 'all') {
    return 'All';
  }
  return CATEGORY_PARAM_MAP[token] ?? 'All';
}

export function normalizeBrandParam(
  value: string | null
): 'All' | CommercialBrand {
  const token = normalizeParamToken(value);
  if (!token || token === 'all' || token === 'all-brands') {
    return 'All';
  }
  return BRAND_PARAM_MAP[token] ?? 'All';
}

export function normalizeFormatParam(
  value: string | null
): 'All' | VideoFormat {
  const token = normalizeParamToken(value);
  if (!token || token === 'all' || token === 'all-formats') {
    return 'All';
  }
  return FORMAT_PARAM_MAP[token] ?? 'All';
}
