# Full SEO Audit Report — parcharindia.com

**Audit Date:** 2026-12-24  
**Mode:** Hybrid Audit (Local Next.js 14 Source Code + Unblocked Live Checks + WebSearch Grounding)  
**Business Type:** Local Service + Creative Agency (Story-First Branding, Commercial Reels & AI Growth, Bhagalpur, Bihar)  
**SEO Health Score:** **55 / 100**

## Executive Verdict
Parchar India has strong brand positioning, authentic storytelling, five real 5-act Brand Story Blueprints (Tanishq, Helios, Taneira, Mia by Tanishq, Titan Eye+), and solid Next.js fundamentals. However, **three critical migration/edge bugs are actively suppressing SEO, AI visibility, and crawl trust**:
1. **`BRAND_CONFIG.website` is still set to `https://parchar-india.netlify.app`** in `constants/siteContent.ts` line 21 — propagating the wrong domain into `metadataBase`, canonical URLs, `og:url`, JSON-LD `@id`/`url`/`logo`/`image`, and `sitemap.xml`.
2. **`app/robots.ts` hardcodes `https://parchar-india.netlify.app/sitemap.xml`**, which returns **HTTP 404** live.
3. **Live `https://parcharindia.com/` returns HTTP 403 (`/hcdn-cgi/jschallenge`)** from Hostinger CDN to non-browser HTTP clients — risking blocks for AI retrieval bots and social link previewers (WhatsApp/LinkedIn/X).

In addition, **the Contact form still submits to Netlify Forms (`/__forms.html`)** despite live hosting being on Hostinger CDN (`88.222.243.68`), and AI grounding merges **Parchar India (Bhagalpur)** with **`parchar.in` (Mumbai)**.

---

## Coverage & Data Limitations
| Source | Status | Note |
|---|---|---|
| Local Next.js 14 repo | Complete | All App Router routes, components, constants, `public/`, `next.config.mjs` |
| Live TLS & headers (`transport_check.py`) | Partial | Valid TLS 1.3 cert (83 days left); headers reflect Hostinger 403 challenge edge |
| Live `sitemap_discovery.py` | Complete | `robots.txt` sitemap 404; `/sitemap.xml` valid HTTP 200 |
| Live HTML crawl | Blocked | HTTP 403 `/hcdn-cgi/jschallenge` (never bypassed per policy) |
| Playwright visual/CWV screenshots | Skipped | `browser_ready: false` (Chromium download timed out earlier) |
| GSC / CrUX / PSI / GA4 / Bing / DataForSEO | Unavailable | No credentials configured in `~/.config/claude-seo/` |
| WebSearch grounding proxy | Complete | Confirmed Google indexing + `parchar.in` (Mumbai) entity collision |

---

## Weighted Score Breakdown
| Category | Weight | Score | Weighted |
|---|---:|---:|---:|
| Technical SEO | 22% | 42 | 9.24 |
| Content Quality | 23% | 62 | 14.26 |
| On-Page SEO | 20% | 55 | 11.00 |
| Schema / Structured Data | 10% | 58 | 5.80 |
| Performance (CWV) | 10% | 66 | 6.60 |
| AI Search Readiness | 10% | 40 | 4.00 |
| Images | 5% | 72 | 3.60 |
| **Overall** | **100%** | — | **55 / 100** |

---

## Top Findings by Severity

### Critical (Fix Immediately)
1. **Stale Netlify domain in `constants/siteContent.ts:21`** — `website: 'https://parchar-india.netlify.app'` breaks canonicals, OG URLs, JSON-LD `@id`/`url`/`logo`/`image`, and sitemap URLs across the whole app.
2. **Broken `Sitemap:` in `app/robots.ts:10`** — points to `https://parchar-india.netlify.app/sitemap.xml` (live HTTP 404).
3. **Hardcoded Netlify canonicals** — `app/about/page.tsx:7`, `app/contact/page.tsx:8`, and `app/portfolio/page.tsx:9` bypass `BRAND_CONFIG.website` with hardcoded `netlify.app` URLs.
4. **Live Hostinger CDN HTTP 403 JS challenge** — blocks non-browser crawlers/previewers on `parcharindia.com` and `/robots.txt`.

### High (Fix This Week)
5. **Contact form still posts to Netlify Forms (`/__forms.html`)** — `app/contact/ContactPageClient.tsx` + `public/__forms.html` likely fail on Hostinger unless an external handler intercepts them.
6. **HTTP → HTTPS & `www` consolidation** — `http://parcharindia.com/` did not redirect to `https://` and `www.parcharindia.com` resolved separately in `transport_check.py`.
7. **Brand-name collision with `parchar.in` (Mumbai)** — Google AI grounding merged Bhagalpur and Mumbai; `parcharindia.com` also does not appear in top results for `"digital marketing agency Bhagalpur Bihar"`.
8. **Missing E-E-A-T proof & dedicated service pages** — `FOUNDER_CONFIG.fullName`, `portraitSrc`, `VERIFIED_TESTIMONIALS_CONFIG`, and `VERIFIED_METRICS_CONFIG` are empty; all 6 services share `/services#anchors`.

### Medium / Low / Info
- **Missing HSTS** header (add in `next.config.mjs` once HTTPS redirect is confirmed) and weak CSP (`script-src`/`object-src`/`base-uri` missing on challenge edge).
- **Title tags > 60 chars** on layout default (69), home (67), and portfolio (69) — trimmed replacements are in [03-titles-and-descriptions.csv](file:///home/thededax/Documents/parchar%20india%20latest/parcharindia.com-audit/fixes/03-titles-and-descriptions.csv).
- **Schema gaps**: missing `VideoObject` for 22 reels & `BreadcrumbList` on `/portfolio/[slug]`.
- **`FAQPage` JSON-LD on `/services` (Info)**: Google retired FAQ rich results for all sites on May 7, 2026. No removal needed, just don't expect FAQ rich snippets.
- **Image/JS payload**: `mascot.png` (819 KB), `manifesto-craft.jpg` (744 KB), `hero-desk.jpg` (421 KB, `quality={92}`), `og-image.png` (263 KB), `brand-lockup.svg` (73 KB `unoptimized`); 4 Google font families + Devanagari + GSAP + Framer Motion + Lenis; Drive video proxy uses `cache: 'no-store'`.
- **Dynamic `new Date()` `lastmod`** in `app/sitemap.ts` + ignored `keywords` meta tag in `app/layout.tsx`.
- **Missing `public/llms.txt`** (optional AI-agent summary; draft saved in [02-llms.txt](file:///home/thededax/Documents/parchar%20india%20latest/parcharindia.com-audit/fixes/02-llms.txt)) and `app/manifest.ts`.

---

## Ready-to-Paste Fix Kit
All deployable fixes live in [fixes/](file:///home/thededax/Documents/parchar%20india%20latest/parcharindia.com-audit/fixes):
- [01-organization-schema.jsonld](file:///home/thededax/Documents/parchar%20india%20latest/parcharindia.com-audit/fixes/01-organization-schema.jsonld)
- [02-llms.txt](file:///home/thededax/Documents/parchar%20india%20latest/parcharindia.com-audit/fixes/02-llms.txt)
- [03-titles-and-descriptions.csv](file:///home/thededax/Documents/parchar%20india%20latest/parcharindia.com-audit/fixes/03-titles-and-descriptions.csv)
- [README.md](file:///home/thededax/Documents/parchar%20india%20latest/parcharindia.com-audit/fixes/README.md) (exact code diffs + `TO CONFIRM` client inputs)
