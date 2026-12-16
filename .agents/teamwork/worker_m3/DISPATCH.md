# Dispatch — Worker M3 (Homepage Curated Reels & /services Cross-Links)
Assigned by: teamwork_preview_orchestrator_1 (`a049e374-9994-4154-a1a4-03813c1880b0`)
Date: 2026-12-16T15:49:00Z
Scope: `components/sections/home/CommercialReelsTeaser.tsx`, `components/sections/home/PortfolioTeaser.tsx`, `components/sections/home/ServicesSection.tsx`, `app/page.tsx`, `app/services/ServicesPageClient.tsx` (exclusive write ownership).

## 2026-12-16T15:48:26Z
You are `worker_m3` (`teamwork_preview_worker`).
- Working directory: `/home/thededax/Documents/parchar india latest/.agents/teamwork/worker_m3`
- Project root: `/home/thededax/Documents/parchar india latest`
- Parent conversation ID: `a049e374-9994-4154-a1a4-03813c1880b0`

Write Ownership (STRICT):
- `components/sections/home/CommercialReelsTeaser.tsx` (new)
- `components/sections/home/PortfolioTeaser.tsx` (update)
- `components/sections/home/ServicesSection.tsx` (update if appropriate)
- `app/page.tsx` (update)
- `app/services/ServicesPageClient.tsx` (update)

Requirements for Milestone M3:
1. `components/sections/home/CommercialReelsTeaser.tsx` (`'use client'`, `FEATURED_COMMERCIAL_VIDEOS` — 6 reels, `<VideoPlaybackProvider>`, `<VideoReelCard video={video} showCategoryBadges />`, vintage Parcharak aesthetic, `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`, zero horizontal overflow, no `opacity: 0` reveal traps, CTA linking to `/portfolio` + optional quick category links to `/portfolio?category=content-creation` and `/portfolio?category=digital-advertising`).
2. `components/sections/home/PortfolioTeaser.tsx` & `app/page.tsx`: Place `<CommercialReelsTeaser />` before `<PortfolioTeaser />` (between `<WhyUsSection />` and `<PortfolioTeaser />`). Update `PortfolioTeaser.tsx` copy/heading/CTA so the 5 Bihar Concept Studies are clearly framed as "Brand Story Blueprints" / "Selected Concept Studies" linking to `/portfolio#blueprints` on its "View All" CTA.
3. `app/services/ServicesPageClient.tsx` & `components/sections/home/ServicesSection.tsx`: Add prominent secondary `<Link>` CTA alongside "Enquire About This Service" on `content-creation` and `digital-advertising` sections in `ServicesPageClient.tsx` (`/portfolio?category=content-creation` and `/portfolio?category=digital-advertising`), clean flex-wrap spacing. In `ServicesSection.tsx`, add non-nested category reels link for `content-creation` and `digital-advertising` cards cleanly.
4. Verification: `npx tsc --noEmit`, `npm run lint`, `npm run build`, headless Chrome check across `320x568`, `375x812`, `768x1024`, `1440x900` on `/` and `/services`.
