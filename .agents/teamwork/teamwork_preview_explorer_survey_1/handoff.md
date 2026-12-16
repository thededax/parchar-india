# Survey Explorer 1 — Codebase & Design System Inventory Handoff

**Summary**: Parchar India is a Next.js 14.2.22 App Router site (React 18, TypeScript 5, Tailwind CSS 3.4.1, GSAP 3.15, Lenis 1.1, Framer Motion 11.18, Lucide React 0.383) styled with a vintage Parcharak editorial-brutalist design system (`#F5EBD0`, `#7A1E1E`, `#D9942B`, `#1F3D2E`, `#282B2B`; `Cinzel`, `Cormorant Garamond`, `Lato`). Currently there are zero video components; `/portfolio` and `/` (`PortfolioTeaser`) render only the 5 Bihar `PORTFOLIO_CASE_STUDIES`, while `/services` renders 6 `SERVICES` blocks (`Content Creation` and `Digital Advertising` only link to `/contact?service=...`).

---

## 1. Observation

### 1.1 Git Status & Recent History
Command executed: `git status && git log -n 5 --oneline`
- **HEAD commit**: `3bf17a1 Update parchar-india with latest site code and design updates` (only 1 commit shown in `git log -n 5`).
- **Working tree state**: Dirty with extensive uncommitted refactorings already in progress across `app/`, `components/`, `constants/`, `lib/`, `hooks/`, `public/`, `next.config.mjs`, `.eslintrc.json`, `tailwind.config.ts`, plus untracked files (`DESIGN.md`, `Parchar_India_Brand_DNA_English.pdf`, `app/fonts/`, `app/not-found.tsx`, `app/portfolio/[slug]/`, `app/privacy-policy/`, `app/terms/`, `components/sections/home/ManifestoSection.tsx`, `constants/siteContent.ts`, `lib/safeReveal.ts`, `public/brand-lockup.webp`, `public/brand-mark.*`, `public/hero-frames/`, `skills/`, `.agents/`).
- **Running server process**: `ps aux | grep -E "next|node"` showed `sh -c next start` running (`PID 5338`) on the machine.

### 1.2 Repository File Inventory
- **Root files**: `.eslintrc.json`, `.gitignore`, `DESIGN.md`, `Parchar_India_Brand_DNA_English.pdf`, `README.md`, `next-env.d.ts`, `next.config.mjs`, `package.json`, `package-lock.json`, `postcss.config.mjs`, `tailwind.config.ts`, `tsconfig.json`, `tsconfig.tsbuildinfo`.
- **App routes (`app/`)**:
  - `app/layout.tsx`, `app/globals.css`, `app/error.tsx`, `app/not-found.tsx`, `app/robots.ts`, `app/sitemap.ts`, `app/favicon.ico`
  - `app/fonts/`: `noto-devanagari-{400,500,700}.woff2`
  - `app/page.tsx` (`/`)
  - `app/about/page.tsx`, `app/about/AboutPageClient.tsx`
  - `app/contact/page.tsx`, `app/contact/ContactPageClient.tsx`
  - `app/portfolio/page.tsx`, `app/portfolio/PortfolioPageClient.tsx`, `app/portfolio/[slug]/page.tsx`
  - `app/services/page.tsx`, `app/services/ServicesPageClient.tsx`
  - `app/privacy-policy/page.tsx`, `app/terms/page.tsx`
- **Data & Utilities**:
  - `constants/siteContent.ts`, `constants/content.ts`
  - `lib/gsap.ts`, `lib/safeReveal.ts`, `lib/splitText.ts`, `lib/utils.ts`
  - `hooks/useMagneticHover.ts`
- **Components (`components/`)**:
  - `animations/CounterAnimation.tsx`
  - `layout/Navbar.tsx`, `layout/Footer.tsx`
  - `providers/SmoothScrollProvider.tsx`
  - `sections/home/`: `HeroSection.tsx`, `TickerSection.tsx`, `ManifestoSection.tsx`, `ServicesSection.tsx`, `WhyUsSection.tsx`, `PortfolioTeaser.tsx`, `TestimonialsSection.tsx`, `StatsSection.tsx`, `FinalCTASection.tsx`
  - `ui/`: `FloatingWhatsApp.tsx`, `MarqueeTicker.tsx`, `OrnamentalDivider.tsx`, `ScrollProgress.tsx`, `SectionLabel.tsx`, `StampBadge.tsx`
- **Public assets (`public/`)**: `__forms.html`, `brand-lockup.webp`, `brand-mark.png`, `brand-mark.webp`, `mascot.png`, `og-image.png`, `hero-frames/frame-001.webp` … `frame-065.webp`.

### 1.3 `package.json` Dependencies & Tooling
From `/home/thededax/Documents/parchar india latest/package.json:1-32`:
- **Framework**: `next: ^14.2.22`, `react: ^18`, `react-dom: ^18`
- **Styling & UI**: `tailwindcss: ^3.4.1`, `clsx: ^2.1.1`, `tailwind-merge: ^2.6.1`, `lucide-react: ^0.383.0`
- **Motion & Scroll**: `gsap: ^3.15.0`, `framer-motion: ^11.18.2`, `lenis: ^1.1.14`
- **Dev**: `typescript: ^5`, `eslint: ^8`, `eslint-config-next: ^14.2.22`, `postcss: ^8`, `@types/node: ^20`, `@types/react: ^18`, `@types/react-dom: ^18`
- **Scripts**: `dev` (`next dev`), `build` (`next build`), `start` (`next start`), `lint` (`next lint`)
- **TSConfig** (`tsconfig.json:1-26`): `strict: true`, path alias `@/*` -> `./*`.
- **ESLint** (`.eslintrc.json:1-4`): extends `next/core-web-vitals`.

### 1.4 `next.config.mjs`
From `/home/thededax/Documents/parchar india latest/next.config.mjs:1-26`:
- `images.formats`: `['image/avif', 'image/webp']`
- `images.remotePatterns`:
  - `{ protocol: 'https', hostname: 'lh3.googleusercontent.com' }`
  - `{ protocol: 'https', hostname: 'images.unsplash.com' }`
  - *(Note: `drive.google.com` is NOT currently in `remotePatterns`.)*
- `headers()` on `/(.*)`: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
- `compress: true`, `poweredByHeader: false`. No `output: 'export'` is set (standard Next.js server mode for `next start`).

### 1.5 Design System, Colors & Typography
From `tailwind.config.ts:11-86`, `app/globals.css:8-300`, and `app/layout.tsx:3-56`:
- **Important warning about `DESIGN.md`**: `DESIGN.md` (untracked at root) is an unrelated style reference for "Azione" (`#fbfaf6`, `#813413`, `PP Editorial Old`). The actual Parchar India site exclusively uses the vintage Parcharak palette & brutalist styling defined in `tailwind.config.ts` and `app/globals.css`.
- **Colors (`tailwind.config.ts:12-24` & `app/globals.css:10-22`)**:
  - `vintage-cream`: `#F5EBD0` (`--color-cream`), `-d`: `#EEE0BC`, `-l`: `#FBF6EC`
  - `vintage-amber`: `#D9942B` (`--color-amber`), `-l`: `#E8B84B`, `-d`: `#B87D1E`
  - `vintage-maroon`: `#7A1E1E` (`--color-maroon`), `-l`: `#9B2C2C`, `-d`: `#5C1616`
  - `vintage-forest`: `#1F3D2E` (`--color-forest`), `-l`: `#2A5240`
  - `vintage-charcoal`: `#282B2B` (`--color-charcoal`)
  - `whatsapp`: `#25D366`
- **Typography (`app/layout.tsx:17-56`, `tailwind.config.ts:26-38`, `app/globals.css:196-202`)**:
  - `font-cinzel` (`--font-cinzel`, weights `400, 600, 700, 900`) — display headings, card titles, uppercase headers.
  - `font-cormorant` (`--font-cormorant`, weights `400, 500, 600, 700`, normal/italic) — italic editorial subtitles & pull-quotes.
  - `font-lato` (`--font-lato`, weights `300, 400, 700, 900`, normal/italic) — body text, eyebrows, buttons, badges (`font-black uppercase tracking-widest`).
  - `font-baskerville` (`--font-baskerville`, `Libre_Baskerville` 400/700) — footer oversized wordmark.
  - `font-devanagari` (`--font-devanagari`, local woff2 400/500/700) — Hindi tagline (`lang="hi"`).
- **Brutalist & Heritage CSS Utilities (`app/globals.css:83-300`)**:
  - Borders/shadows: `.brutalist-border` (3px->4px maroon), `.brutalist-border-thin` (2px maroon), `.brutalist-shadow` (`8px 8px 0 #D9942B`), `.brutalist-shadow-maroon` (`12px 12px 0 #7A1E1E`), `.brutalist-shadow-sm` (`4px 4px 0 #D9942B`), `.active-press`.
  - Backgrounds: `.bg-cream-grid`, `.bg-halftone`, `.bg-halftone-dense`, `.bg-halftone-maroon`, `.card-heritage-{maroon,amber,forest,charcoal,deep-maroon}`.
  - Body border: `body` itself has a `4px` (`6px` sm, `8px` md) solid maroon border (`app/globals.css:64-78`) and `overflow-x: clip`.

### 1.6 Current Structure of `/portfolio`, `/`, `/services`, and Shared Components
1. **Data Modules (`constants/siteContent.ts` & `constants/content.ts`)**:
   - `CaseStudyItem` (`constants/siteContent.ts:168-187`) defines `{ id, slug, isConceptStudy, title, category, serviceId, tags, summary, focusOutcome, themeClass, accentColor, storyArc }`.
   - `PORTFOLIO_CASE_STUDIES` (`constants/siteContent.ts:189-320`, re-exported as `PORTFOLIO_ITEMS` in `constants/content.ts:98`) holds the 5 Bihar Concept Studies: `Kumar Electronics` (`Brand Identity`), `Priya's Boutique` (`Social Media`), `Singh Construction` (`Digital Advertising`), `Bhagalpur Sweets` (`Content Creation`), `Bihar Travel Co.` (`Website Design`).
   - Zero video/media items or `<video>` tags exist anywhere in `app/` or `components/` (verified via `grep_search`).
2. **`/portfolio` (`app/portfolio/page.tsx` & `app/portfolio/PortfolioPageClient.tsx`)**:
   - `PortfolioPageClient.tsx` (`'use client'`) has a hero (`"Case Study Blueprints"` / `"Stories We've Crafted"`), a sticky category filter bar (`top-[74px] md:top-[76px] z-30`) with `CATEGORIES = ['All', 'Brand Identity', 'Social Media', 'Digital Advertising', 'Content Creation', 'Website Design']`, and a stacked full-width list of `filteredItems` linking to `/portfolio/[slug]`, followed by a bottom CTA section.
   - Reveal animations use `safeRevealElements(reveals, ...)` in `useEffect(..., [activeFilter])` + `ScrollTrigger.refresh()` after 50ms (`PortfolioPageClient.tsx:39-48`).
   - `app/portfolio/page.tsx` currently renders `<PortfolioPageClient />` directly without `<Suspense>` (important: if `useSearchParams()` is added to `PortfolioPageClient`, Next 14 requires `<Suspense>` in `app/portfolio/page.tsx`, exactly like `app/contact/page.tsx:13-22`).
3. **Homepage `/` (`app/page.tsx` + `components/sections/home/*`)**:
   - Section order (`app/page.tsx:20-34`): `HeroSection` -> `TickerSection` -> `ManifestoSection` -> `ServicesSection` -> `WhyUsSection` -> `PortfolioTeaser` -> `TestimonialsSection` -> `StatsSection` -> `FinalCTASection`.
   - `ServicesSection.tsx:42-123` maps `SERVICES` (6 cards in `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`, alternating maroon/cream-l surfaces, `.gold-border-draw`, Lucide icons). Each card currently links only to `/contact?service=${service.id}`. Specifically:
     - `Content Creation` (`id: 'content-creation'`, index 1, `Camera` icon, `constants/content.ts:39-47`)
     - `Digital Advertising` (`id: 'digital-advertising'`, index 3, `Target` icon, `constants/content.ts:59-67`)
   - `PortfolioTeaser.tsx:47-153` slices `PORTFOLIO_ITEMS.slice(0, 4)` in a 2-column grid with staggered desktop ScrollTrigger parallax (`.portfolio-card-even`), linking each card to `/portfolio/${item.slug}` and header/mobile CTA to `/portfolio`.
4. **`/services` (`app/services/page.tsx` & `app/services/ServicesPageClient.tsx`)**:
   - `ServicesPageClient.tsx:128-201` renders alternating full-width horizontal split rows (`id={service.id}`) for each item in `SERVICES` (maroon/amber icon block + cream text block with `SectionLabel`/number, `h2`, italic subtitle, `OrnamentalDivider`, description, 4 bullet features, and single CTA button `Enquire About This Service →` -> `/contact?service=${service.id}`).
   - Neither `content-creation` nor `digital-advertising` currently links to `/portfolio?category=...`.
5. **Layout, Shared UI & Motion Infrastructure**:
   - `Navbar.tsx:52`: fixed `h-[72px]` header (`z-50`), links `Home`, `Services`, `Portfolio`, `About`, `Contact` + `Start Your Story` CTA.
   - `Footer.tsx:85-102`: renders `NAV_LINKS` and `SERVICES` anchored to `/services#${service.id}`.
   - `SectionLabel` (`components/ui/SectionLabel.tsx`): `tone?: 'default' | 'light'`, animated flanking amber rules (`animate?: boolean`).
   - `OrnamentalDivider` (`components/ui/OrnamentalDivider.tsx`): `.ornament-divider` amber lines with `◆`.
   - `SmoothScrollProvider.tsx` (`components/providers/SmoothScrollProvider.tsx`): runs Lenis on non-touch, non-reduced-motion devices synced to GSAP ticker (`gsap.ticker.lagSmoothing(0)`). `app/globals.css:227-229` disables `pointer-events` on `iframe` while Lenis is actively scrolling (`.lenis.lenis-scrolling iframe { pointer-events: none; }`).
   - `safeReveal.ts` (`lib/safeReveal.ts`): GSAP ScrollTrigger batch reveal helper that keeps elements above/inside viewport immediately visible (`opacity: 1`) and has a passive scroll fallback so dynamically filtered cards never get stuck at `opacity: 0`.
   - `utils.ts` (`lib/utils.ts`): exports `cn(...)`.

---

## 2. Logic Chain

1. **Design system separation**: Because `DESIGN.md` describes an unrelated template ("Azione") while `tailwind.config.ts`, `app/globals.css`, `app/layout.tsx`, and all `app/` + `components/` files implement the vintage Parcharak system (`#F5EBD0`, `#7A1E1E`, `#D9942B`, `#1F3D2E`, `#282B2B`, `Cinzel`/`Cormorant Garamond`/`Lato`, `.brutalist-border`, `.brutalist-shadow`), any new video cards, filter bars, and homepage reel showcases must strictly follow `tailwind.config.ts` and `app/globals.css` — ignoring `DESIGN.md`.
2. **Existing `/portfolio` route structure**: `PortfolioPageClient.tsx` currently conflates the 5 Bihar Concept Studies with the primary `/portfolio` showcase (`Categories` filter bar filters only the 5 studies). Integrating 22 real commercial reels while keeping the 5 Concept Studies cleanly separated under their own **"Brand Story Blueprints"** section (`R1`) means:
   - The top/primary showcase on `/portfolio` should feature the **22 Commercial Reels** with Category (`All`, `Content Creation`, `Digital Advertising`), Brand (`All Brands`, `Tanishq`, `Helios`, `Taneira`, `Mia by Tanishq`, `Titan Eye+`), and Format/Style (`All Formats`, `Product Showcase`, `Model & Presenter`, `Showroom & Customer`) filters.
   - Below a clear visual divider (`OrnamentalDivider` / section band), the existing 5 Bihar Concept Studies should sit in their own dedicated **"Brand Story Blueprints"** section (preserving links to `/portfolio/[slug]`), so visitors immediately distinguish live commercial work from 5-act concept blueprints.
3. **Query-param pre-filtering (`R3`)**: `app/contact/page.tsx` already demonstrates the exact Next.js 14 pattern needed for `useSearchParams()` — wrapping the client component (`PortfolioPageClient`) in `<Suspense>` inside `app/portfolio/page.tsx` so `next build` succeeds without static-bailout errors. Supporting `?category=content-creation` / `?category=digital-advertising` (or human-readable values normalized case-insensitively) lets `/services` (`Content Creation` and `Digital Advertising` blocks in `ServicesPageClient.tsx:191-196` and optionally `ServicesSection.tsx`) link straight into a pre-filtered `/portfolio` reel view.
4. **Google Drive Video Playback & Posters (`R2`)**:
   - Currently `next.config.mjs:5-8` allows `lh3.googleusercontent.com` but not `drive.google.com`. If poster thumbnails use `https://drive.google.com/thumbnail?id=<ID>&sz=w1000` (or `lh3.googleusercontent.com/d/<ID>=w1000`), either add `drive.google.com` to `images.remotePatterns` in `next.config.mjs` or use `lh3.googleusercontent.com/d/<ID>=w800` (or standard `<img>` / Next `<Image>` with configured host) and verify HTTP 200.
   - Note that `X-Frame-Options: DENY` in `next.config.mjs:15` only restricts *other* sites framing Parchar India; it does **not** block Parchar India from rendering an `<iframe src="https://drive.google.com/file/d/<ID>/preview">` fallback if a browser cannot decode `.mov` natively.
   - For direct original-quality `<video>` streaming with HTTP 206 Range support + click-to-Play/Pause + single-active-video coordination: build a dedicated React context or custom event/ref registry (`VideoPlaybackProvider` or shared active-ID state/callback) wrapping the video grid so starting any video pauses the currently playing `<video>` element (and resets/switches any active fallback preview). Start all videos paused (`preload="metadata"` or `preload="none"` with crisp poster image so 22 videos don't saturate bandwidth on initial page load).
5. **Homepage Integration (`R3`)**: On `/`, `PortfolioTeaser.tsx` currently shows `Selected Concept Studies`. Adding a dedicated curated **Commercial Reels** showcase section (or integrating a curated 4–6 reel strip cleanly above/distinct from Concept Studies, e.g. `CommercialReelsTeaser` between `WhyUsSection` and `PortfolioTeaser` or inside a dual-band showcase) surfaces real brand reels on `/` without cluttering the page, with each reel playable inline (9:16 framing, single-active-video pause behavior) and a CTA to `/portfolio`.
6. **GSAP / Reveal compatibility**: `PortfolioPageClient.tsx` re-runs `safeRevealElements` when filters change (`PortfolioPageClient.tsx:39-48`). When rendering filterable 22 video cards, filter state changes should ensure newly revealed cards don't stay invisible (`safeRevealElements` handles viewport items immediately, or plain CSS transitions on filter changes avoid ScrollTrigger thrashing across 22 cards).

---

## 3. Caveats

- **Unexplored files**: I did not inspect `app/about/*`, `app/privacy-policy/page.tsx`, `app/terms/page.tsx`, `app/error.tsx`, `app/not-found.tsx`, `app/robots.ts`, `lib/splitText.ts`, or `components/animations/CounterAnimation.tsx` in full, as they were outside the core scope (`/`, `/portfolio`, `/services`, styles, config).
- **Google Drive `.mov` Codec & Redirect Behavior**: While `ORIGINAL_REQUEST.md` notes all 22 IDs are verified publicly accessible (HTTP 200 + HTTP 206 Range + public thumbnails), browser `<video>` playback of `.mov` (QuickTime/HEVC/ProRes vs H.264/AAC) varies across Chromium/Firefox/Safari, and Google Drive direct download URLs (`drive.usercontent.google.com/download?id=...&export=download&confirm=t` vs `drive.google.com/uc?export=download&id=...`) can occasionally hit virus-scan confirmation interstitials on >100MB files (7 of the 22 files are >100MB, up to 415.2MB). The implementing team should test actual `<video>` playback + Range headers in headless Chromium and ensure the Drive preview fallback (`https://drive.google.com/file/d/<ID>/preview` or direct fallback) works cleanly on `onError` / unsupported codec.
- **Pre-existing dirty git state**: The workspace already has uncommitted edits on `main`. Implementers should preserve existing uncommitted work and avoid destructive git commands.

---

## 4. Conclusion

The codebase has a clean, strongly typed vintage Parcharak design system and modular Next.js 14 App Router structure, making it straightforward to integrate the 22 commercial reels cleanly without clutter.

**Recommended Architecture for Implementation**:
1. **New Data Module (`constants/videoPortfolio.ts`)**:
   - Define `CommercialBrand` (`'Tanishq' | 'Helios' | 'Taneira' | 'Mia by Tanishq' | 'Titan Eye+'`), `VideoCategory` (`'Content Creation' | 'Digital Advertising'`), and `VideoFormat` (`'Product Showcase' | 'Model & Presenter' | 'Showroom & Customer'`).
   - Export `COMMERCIAL_VIDEOS: CommercialVideoItem[]` containing all 22 unique Google Drive IDs (matching `ORIGINAL_REQUEST.md` 1-for-1), clean human-readable titles, brand, primary/all categories, format, file size/metadata, `driveId`, verified poster thumbnail URL, direct stream URL, and preview fallback URL, plus helper filter constants and featured homepage subset (`FEATURED_COMMERCIAL_VIDEOS`).
2. **Next Config Update (`next.config.mjs`)**:
   - Add `{ protocol: 'https', hostname: 'drive.google.com' }` (and `drive.usercontent.google.com` if needed) to `images.remotePatterns` alongside existing `lh3.googleusercontent.com`.
3. **Reusable 9:16 Video Card & Single-Active Coordinator (`components/portfolio/VideoReelCard.tsx` & `VideoReelsGrid.tsx`)**:
   - Styled with `.brutalist-border`, `.brutalist-shadow-sm`, `bg-vintage-charcoal` / `bg-vintage-cream-l`, `Cinzel` titles, `Lato` uppercase brand/category/format badges.
   - `aspect-[9/16]` container, poster thumbnail visible when paused, `preload="metadata"` (or `none` until play) so initial page load is fast and all videos start paused.
   - Clicking anywhere on the video frame or the dedicated Play/Pause button toggles playback; central `activeVideoId` state pauses any previously playing `<video>` ref immediately when a new video starts (`onPlay` / click handler).
   - Graceful `onError` fallback to Google Drive `/preview` iframe or direct Drive watch link if a browser cannot decode a `.mov` stream natively.
4. **Updated `/portfolio` (`app/portfolio/page.tsx` & `app/portfolio/PortfolioPageClient.tsx`)**:
   - Wrap `<PortfolioPageClient />` in `<Suspense>` in `app/portfolio/page.tsx` and read `?category=` (and optional `?brand=`, `?format=`) via `useSearchParams()`.
   - Render the primary **"Commercial Films & Reels"** section with clean filter controls (Category: `All` / `Content Creation` / `Digital Advertising`; Brand chips; Format chips; count indicator) above a responsive grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`).
   - Keep the 5 Bihar Concept Studies cleanly separated below in their own **"Brand Story Blueprints"** section (`id="blueprints"`), preserving `/portfolio/[slug]` routes and 5-act study cards.
5. **Homepage & Services Cross-Linking (`/` & `/services`)**:
   - On `/`: Add a curated `CommercialReelsTeaser` section (e.g., 4–6 signature reels across brands, 9:16 cards with inline Play/Pause + single-active-video behavior, linking to `/portfolio?category=content-creation` / `/portfolio`). Keep `PortfolioTeaser` clearly labeled as `Brand Story Blueprints` / `Selected Concept Studies`.
   - On `/services` (`ServicesPageClient.tsx`): In the `Content Creation` (`id="content-creation"`) and `Digital Advertising` (`id="digital-advertising"`) sections, add a secondary CTA link (`Watch Reels in Portfolio →`) pointing to `/portfolio?category=content-creation` and `/portfolio?category=digital-advertising` respectively (and optionally on `ServicesSection.tsx` on `/`).

---

## 5. Verification Method

To independently verify these findings:
1. **Inspect configuration & design tokens**:
   - `view_file` on `/home/thededax/Documents/parchar india latest/package.json`, `next.config.mjs`, `tailwind.config.ts`, `app/globals.css`, `app/layout.tsx`.
2. **Inspect current pages & data modules**:
   - `view_file` on `constants/siteContent.ts`, `constants/content.ts`, `app/portfolio/PortfolioPageClient.tsx`, `app/services/ServicesPageClient.tsx`, `components/sections/home/PortfolioTeaser.tsx`, `components/sections/home/ServicesSection.tsx`, `app/contact/page.tsx`.
3. **Baseline build/lint/typecheck commands** (from `/home/thededax/Documents/parchar india latest`):
   - `npx tsc --noEmit`
   - `npm run lint`
   - `npm run build`
4. **Invalidation conditions**: This survey reflects the repository at commit `3bf17a1` plus working tree state as of `2026-12-16T14:51:34Z`. Any edits to `package.json`, `next.config.mjs`, `constants/*`, or `app/portfolio/*` invalidate the corresponding sections above.
