/**
 * Authoritative test oracle derived strictly from:
 * - .agents/teamwork/ORIGINAL_REQUEST.md
 * - PROJECT.md
 * - constants/siteContent.ts (existing 5 Bihar Concept Studies)
 */

export const BRANDS = [
  'Tanishq',
  'Helios',
  'Taneira',
  'Mia by Tanishq',
  'Titan Eye+',
];

export const CATEGORIES = [
  'Content Creation',
  'Digital Advertising',
];

export const FORMATS = [
  'Product Showcase',
  'Model & Presenter',
  'Showroom & Customer',
];

export const VIEWPORTS = [
  { name: 'mobile-xs', width: 320, height: 568 },
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
];

/**
 * All 22 verified public Google Drive video IDs from ORIGINAL_REQUEST.md.
 * `formatBucket` indicates the expected format classification; #16 ("Brand Entrance Reveal")
 * could plausibly map to Showroom & Customer or Product Showcase depending on editorial tag,
 * so tests allow either for #16 while enforcing strict consistency on all others.
 */
export const CATALOG_VIDEOS = [
  {
    index: 1,
    driveId: '1JcmTwlCP40iwT_LoS3mA3exPFsz6GLxS',
    rawFilename: '0% offer.mov',
    sizeMB: 63.9,
    ext: 'mov',
    brand: 'Tanishq',
    categories: ['Digital Advertising', 'Content Creation'],
    formats: ['Model & Presenter'],
  },
  {
    index: 2,
    driveId: '1LQRONrJc9ZB0NBTKhiGMPl8sPEchtenS',
    rawFilename: 'bangles kalyani.mov',
    sizeMB: 24.4,
    ext: 'mov',
    brand: 'Tanishq',
    categories: ['Content Creation', 'Digital Advertising'],
    formats: ['Product Showcase'],
  },
  {
    index: 3,
    driveId: '1aITxt1RJep49USCKlLnna8989OLwYcfq',
    rawFilename: 'bridal collection taneira.mov',
    sizeMB: 32.2,
    ext: 'mov',
    brand: 'Taneira',
    categories: ['Content Creation', 'Digital Advertising'],
    formats: ['Model & Presenter'],
  },
  {
    index: 4,
    driveId: '1XOzg3QYQEy8v11UKP4BwDZ5u_SL0eIbG',
    rawFilename: 'FINAL BEFOR AFTER HELIOS .mov',
    sizeMB: 103.7,
    ext: 'mov',
    brand: 'Helios',
    categories: ['Content Creation', 'Digital Advertising'],
    formats: ['Product Showcase'],
  },
  {
    index: 5,
    driveId: '1GdGglB5USgb6XQkvYBvjj7P7gvaCczXf',
    rawFilename: 'green dial watch v2.mov',
    sizeMB: 28.2,
    ext: 'mov',
    brand: 'Helios',
    categories: ['Content Creation'],
    formats: ['Product Showcase'],
  },
  {
    index: 6,
    driveId: '1Kn52-n_sjy-Mwim5zUhKiyoDOkmy8N_M',
    rawFilename: 'helios cust.mp4',
    sizeMB: 76.3,
    ext: 'mp4',
    brand: 'Helios',
    categories: ['Digital Advertising', 'Content Creation'],
    formats: ['Showroom & Customer'],
  },
  {
    index: 7,
    driveId: '1UajlaKeZqX6yvqDpeF7kRst6G-Lop0y3',
    rawFilename: 'helios vlog.mp4',
    sizeMB: 292.9,
    ext: 'mp4',
    brand: 'Helios',
    categories: ['Content Creation'],
    formats: ['Model & Presenter'],
  },
  {
    index: 8,
    driveId: '1q-h2hSWw5Lxe7E819Wp5YyI--8dGu9Y8',
    rawFilename: 'melting gold tanishq.mp4',
    sizeMB: 44.3,
    ext: 'mp4',
    brand: 'Tanishq',
    categories: ['Content Creation', 'Digital Advertising'],
    formats: ['Product Showcase'],
  },
  {
    index: 9,
    driveId: '1h3NxjU2n9BYtriTcqMCIxo4dq_9Mw_CT',
    rawFilename: 'mia custom.mov',
    sizeMB: 50.9,
    ext: 'mov',
    brand: 'Mia by Tanishq',
    categories: ['Digital Advertising', 'Content Creation'],
    formats: ['Showroom & Customer'],
  },
  {
    index: 10,
    driveId: '1fmS1LxA6y5lbZrvlct_JTTLLlzN-ITbc',
    rawFilename: 'mia vlog.mp4',
    sizeMB: 176.4,
    ext: 'mp4',
    brand: 'Mia by Tanishq',
    categories: ['Content Creation'],
    formats: ['Model & Presenter'],
  },
  {
    index: 11,
    driveId: '1o76vThfTvOXlat-qS2yBUjjN1LxlXU3U',
    rawFilename: 'SUNGLASS .mov',
    sizeMB: 50.2,
    ext: 'mov',
    brand: 'Titan Eye+',
    categories: ['Content Creation'],
    formats: ['Product Showcase'],
  },
  {
    index: 12,
    driveId: '1asYqG25BnzFLBZK1FR8CFDFky_jtjw-H',
    rawFilename: 'TA SHOP  HD.mp4',
    sizeMB: 207.8,
    ext: 'mp4',
    brand: 'Tanishq',
    categories: ['Digital Advertising', 'Content Creation'],
    formats: ['Showroom & Customer'],
  },
  {
    index: 13,
    driveId: '1E3kB42Z-RBM2o12ABk13fLudkIXCvZ2Q',
    rawFilename: 'taneira vlog.mp4',
    sizeMB: 415.2,
    ext: 'mp4',
    brand: 'Taneira',
    categories: ['Content Creation'],
    formats: ['Model & Presenter'],
  },
  {
    index: 14,
    driveId: '1l92ys6OT-cTekKbWqDDFmcOGP5XtNi4s',
    rawFilename: 'tanerira shoping .mov',
    sizeMB: 26.9,
    ext: 'mov',
    brand: 'Taneira',
    categories: ['Content Creation', 'Digital Advertising'],
    formats: ['Showroom & Customer'],
  },
  {
    index: 15,
    driveId: '1ZYb9jOMsBODrHDuYhZL1G7nFyFNhcwnq',
    rawFilename: 'tanishq reel jew.mov',
    sizeMB: 85.0,
    ext: 'mov',
    brand: 'Tanishq',
    categories: ['Content Creation', 'Digital Advertising'],
    formats: ['Product Showcase'],
  },
  {
    index: 16,
    driveId: '1aMmYEQpU5oYFJqYq1UdXTvKsZwhqBCuQ',
    rawFilename: 'test video.mp4',
    sizeMB: 29.0,
    ext: 'mp4',
    brand: 'Tanishq',
    categories: ['Content Creation'],
    formats: ['Showroom & Customer', 'Product Showcase'],
  },
  {
    index: 17,
    driveId: '1YoiaNKR-lsPUHzwRu8h-j51wt9ySZdBY',
    rawFilename: 'Timeline 1 copy.mov',
    sizeMB: 120.5,
    ext: 'mov',
    brand: 'Titan Eye+',
    categories: ['Digital Advertising', 'Content Creation'],
    formats: ['Model & Presenter'],
  },
  {
    index: 18,
    driveId: '1Y5HNUpvRFhfKLC4Vo5BPu-qsgXpUJt2S',
    rawFilename: 'Timeline 1.mov',
    sizeMB: 63.9,
    ext: 'mov',
    brand: 'Tanishq',
    categories: ['Digital Advertising', 'Content Creation'],
    formats: ['Model & Presenter'],
  },
  {
    index: 19,
    driveId: '1eXIrNbWSviOxB0E_3HpdeGyULF1yAP7G',
    rawFilename: 'Timeline 1.mp4',
    sizeMB: 52.6,
    ext: 'mp4',
    brand: 'Helios',
    categories: ['Digital Advertising'],
    formats: ['Showroom & Customer'],
  },
  {
    index: 20,
    driveId: '1bxcxL9Oog5sGnA77ZEai8dNbyuf_LibZ',
    rawFilename: 'tit eye test  mps.mp4',
    sizeMB: 325.0,
    ext: 'mp4',
    brand: 'Titan Eye+',
    categories: ['Digital Advertising'],
    formats: ['Showroom & Customer'],
  },
  {
    index: 21,
    driveId: '1aImMGgF4YJ1dfA0SrCjjJHTHpzbHjnYo',
    rawFilename: 'watch collection.mp4',
    sizeMB: 41.2,
    ext: 'mp4',
    brand: 'Helios',
    categories: ['Content Creation', 'Digital Advertising'],
    formats: ['Product Showcase'],
  },
  {
    index: 22,
    driveId: '1T_XQgxTyHAz5gqtCSGJ6MCqkqN0ddGW_',
    rawFilename: 'weading offer.mov',
    sizeMB: 76.9,
    ext: 'mov',
    brand: 'Tanishq',
    categories: ['Digital Advertising', 'Content Creation'],
    formats: ['Model & Presenter'],
  },
];

export const ALL_DRIVE_IDS = CATALOG_VIDEOS.map((v) => v.driveId);
export const DRIVE_ID_SET = new Set(ALL_DRIVE_IDS);
export const VIDEO_BY_ID = new Map(CATALOG_VIDEOS.map((v) => [v.driveId, v]));

export const EXPECTED_BRAND_COUNTS = {
  Tanishq: 8,
  Helios: 6,
  Taneira: 3,
  'Mia by Tanishq': 2,
  'Titan Eye+': 3,
};

export const CONCEPT_STUDIES = [
  { title: 'Kumar Electronics', slug: 'kumar-electronics', category: 'Brand Identity' },
  { title: "Priya's Boutique", slug: 'priyas-boutique', category: 'Social Media' },
  { title: 'Singh Construction', slug: 'singh-construction', category: 'Digital Advertising' },
  { title: 'Bhagalpur Sweets', slug: 'bhagalpur-sweets', category: 'Content Creation' },
  { title: 'Bihar Travel Co.', slug: 'bihar-travel-co', category: 'Website Design' },
];

export const STREAM_PROBES = {
  movSmall: '1LQRONrJc9ZB0NBTKhiGMPl8sPEchtenS', // 24.4MB .mov
  movLarge: '1XOzg3QYQEy8v11UKP4BwDZ5u_SL0eIbG', // 103.7MB .mov
  mp4Small: '1q-h2hSWw5Lxe7E819Wp5YyI--8dGu9Y8', // 44.3MB .mp4
  mp4Large: '1E3kB42Z-RBM2o12ABk13fLudkIXCvZ2Q', // 415.2MB .mp4
};
