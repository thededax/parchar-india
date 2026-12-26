# Ready-to-Paste Fix Kit — parcharindia.com

## Immediate Code Fixes (Deploy First)
1. **`constants/siteContent.ts` line 21** — Replace:
   ```ts
   website: 'https://parchar-india.netlify.app',
   ```
   With:
   ```ts
   website: 'https://parcharindia.com',
   ```
2. **`app/robots.ts` line 10** — Replace hardcoded Netlify URL with `BRAND_CONFIG.website`:
   ```ts
   import { MetadataRoute } from 'next'
   import { BRAND_CONFIG } from '@/constants/siteContent'

   export default function robots(): MetadataRoute.Robots {
     return {
       rules: {
         userAgent: '*',
         allow: '/',
         disallow: ['/api/'],
       },
       sitemap: `${BRAND_CONFIG.website}/sitemap.xml`,
     }
   }
   ```
3. **Replace hardcoded Netlify canonicals** in:
   - `app/about/page.tsx` → `alternates: { canonical: `${BRAND_CONFIG.website}/about` }`
   - `app/contact/page.tsx` → `alternates: { canonical: `${BRAND_CONFIG.website}/contact` }`
   - `app/portfolio/page.tsx` → `alternates: { canonical: `${BRAND_CONFIG.website}/portfolio` }`
4. **`next.config.mjs` headers** — Add HSTS once HTTPS redirect is confirmed:
   ```js
   { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }
   ```
5. **Deploy `02-llms.txt`** to `public/llms.txt` (optional AI-agent summary; not used as a Google ranking signal).
6. **Deploy `01-organization-schema.jsonld`** by updating `organizationJsonLd` in `app/layout.tsx` (after updating `BRAND_CONFIG.website`).

## TO CONFIRM (Client Input Required Before Adding to Live Schema/Copy)
- Exact street/office address and GPS coordinates (`streetAddress`, `geo`) in Bhagalpur 812001
- Founder's real legal name & portrait (`FOUNDER_CONFIG.fullName`, `FOUNDER_CONFIG.portraitSrc`)
- Registered legal entity name (`Proprietorship` / `LLP` / `Pvt Ltd`) & designated Grievance Officer full legal name
- Whether the `graphy.com` learning community belongs to Parchar India or another entity
- Verified client testimonials (`VERIFIED_TESTIMONIALS_CONFIG.testimonials`) & audited performance stats (`VERIFIED_METRICS_CONFIG.verifiedStats`)
- Contact form backend on Hostinger (current code POSTs to Netlify Forms `/__forms.html`!)
