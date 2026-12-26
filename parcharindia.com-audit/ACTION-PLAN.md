# Action Plan — parcharindia.com

## Quick Wins (Days 1–7)
| Priority | Task | Surface | Effort | Unblocks / Depends On | Verify / Falsify Check | Leading Indicator |
|---|---|---|---|---|---|---|
| **Critical** | Change `BRAND_CONFIG.website` to `https://parcharindia.com` in `constants/siteContent.ts` | Codebase/CMS | Low | Fixes canonicals, OG URLs, JSON-LD, sitemap | `grep -rn "netlify.app" app/ constants/` returns only intentional refs; live HTML canonicals use `parcharindia.com` | Zero Netlify URLs in GSC |
| **Critical** | Replace hardcoded Netlify URLs in `app/robots.ts`, `app/about/page.tsx`, `app/contact/page.tsx`, `app/portfolio/page.tsx` | Codebase/CMS | Low | Depends on `BRAND_CONFIG.website` | `/robots.txt` declares `https://parcharindia.com/sitemap.xml` (200 OK) | Sitemap fetched cleanly in GSC |
| **Critical** | Adjust Hostinger CDN bot challenge so search, AI, and social preview bots receive HTTP 200 | Hosting/DNS | Medium | Unblocks live crawls, AI citations, WhatsApp/LinkedIn previews | `curl -I https://parcharindia.com/` returns 200 (not 403) + GSC URL Inspection passes | Crawl stats rise without 403 spikes |
| **High** | Verify/fix Contact form backend on Hostinger (currently posts to Netlify `/__forms.html`) | Codebase/CMS | Medium | Protects lead capture | Test submission arrives in inbox/CRM within 60 seconds | Zero failed POST `/__forms.html` requests |
| **High** | Enforce 301 redirects: `http://` → `https://` and `www.` → apex | Hosting/DNS | Low | Consolidates authority & enables HSTS safely | Single-hop 301 verified via `transport_check.py` | Only `https://parcharindia.com/` indexed |
| **Medium** | Add HSTS in `next.config.mjs`, trim titles ≤ 60 chars, remove `keywords` meta, deploy `public/llms.txt` & updated JSON-LD | Codebase/CMS | Low | Depends on `BRAND_CONFIG.website` & HTTPS redirect | Rich Results Test shows `https://parcharindia.com`; titles ≤ 60 chars | Higher SERP CTR & clean schema |

## Strategic Investments (Weeks 2–8)
| Priority | Task | Surface | Effort | Unblocks / Depends On | Verify / Falsify Check | Leading Indicator |
|---|---|---|---|---|---|---|
| **High** | Disambiguate from `parchar.in` (Mumbai): claim Bhagalpur Google Business Profile, verify social links, confirm `graphy.com` ownership | Off-Site Accounts | Medium | Needs real street address (`TO CONFIRM`) | 30-day WebSearch grounding separates Bhagalpur from Mumbai | Local Map Pack impressions in Bhagalpur |
| **High** | Build dedicated service pages (`/services/social-media`, `/services/commercial-reels`, `/services/brand-identity`, `/services/website-design`, `/services/ai-growth`) + Bihar/Bhagalpur guides | Codebase/CMS | High | Unblocks non-branded ranking beyond homepage | Each page indexed with unique H1, intent-matched copy, and internal links | Non-brand impressions in GSC |
| **Medium** | Add founder name/photo, named Grievance Officer, legal entity, and 3–5 verified client testimonials | Codebase/CMS | Medium | Needs client input (`TO CONFIRM`) | About/Home display real attribution & quotes | Higher contact conversion rate |
| **Medium** | Compress `mascot.png`, `manifesto-craft.jpg`, `hero-desk.jpg`, `og-image.png`; move Drive video proxy to cached CDN; audit GSAP + Framer Motion + Lenis overlap | Codebase/CMS + Hosting | Medium | Unblocks strong CWV (LCP/INP) | Field CrUX/PSI: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 | Faster reel start & lower bounce rate |
| **Medium** | Add `VideoObject` schema for 22 reels & `BreadcrumbList` on `/portfolio/[slug]`; replace dynamic `new Date()` sitemap `lastmod` | Codebase/CMS | Medium | Depends on stable public URLs | Schema Validator passes with zero errors | Video/case-study rich impressions |

## 30-Day Recheck Protocol (Target: 2027-01-23)
1. Confirm `parcharindia.com` serves HTTP 200 cleanly and `seo-drift baseline` is captured.
2. Connect Google Search Console, Bing Webmaster Tools / IndexNow, and PageSpeed Insights API key in `~/.config/claude-seo/`.
3. Re-run 5-query brand grounding check to verify `Parchar India (Bhagalpur)` is cleanly separated from `parchar.in (Mumbai)`.
4. Re-check non-branded rankings for `digital marketing agency Bhagalpur`, `branding agency Bihar`, and `commercial reels production Bihar`.
