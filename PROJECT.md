# Project: Parchar India Commercial Video Portfolio

## Architecture

Parchar India is a Next.js 14.2.22 App Router application (React 18, TypeScript 5 strict mode, Tailwind CSS 3.4.1, GSAP 3.15, Lenis 1.1, Framer Motion 11.18, Lucide React 0.383) styled with a vintage Parcharak editorial-brutalist aesthetic.

### Empirical Streaming & Playback Architecture (from Phase 0 Survey)
1. **Why Direct `<video>` to Google Drive Fails**:
   - `drive.google.com/uc?export=download&id=<ID>&confirm=t` redirects (303) to `drive.usercontent.google.com` and drops `confirm=t`, returning a 2.4KB HTML virus-scan warning on all 7 files >100MB.
   - `drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t` returns HTTP 206 Partial Content for all 22 IDs, **but** includes `Cross-Origin-Resource-Policy: same-site`, `X-Content-Type-Options: nosniff`, `Content-Disposition: attachment`, and `Content-Type: application/octet-stream` on all 12 `.mov` files. Chrome/Chromium rejects direct cross-origin `<video>` requests with `net::ERR_BLOCKED_BY_ORB` (or `MissingAllowOriginHeader` with `crossOrigin="anonymous"`).
2. **Same-Origin Range Streaming Proxy (`/api/drive-video/[id]`)**:
   - All 22 files (12 `.mov` + 10 `.mp4`) are encoded as **H.264 High Profile 4:2:0 8-bit (`avc1`) + AAC 48kHz**, with `moov` at EOF (`faststart: false`).
   - Streaming through a same-origin Next.js App Router Route Handler (`app/api/drive-video/[id]/route.ts`) that allowlists only the 22 IDs, forwards `Range`/`If-Range` and `request.signal` to `drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t`, streams `upstream.body` without memory buffering, and normalizes `Content-Type: video/mp4` + `Content-Disposition: inline` enables native `<video>` playback in Chrome/Chromium for **both** `.mov` and `.mp4` files (verified up to 415.2MB).
   - Video elements use `preload="none"` and poster images from `https://lh3.googleusercontent.com/d/<ID>=w800` (verified HTTP 200 `image/jpeg` for all 22 IDs, `lh3.googleusercontent.com` already whitelisted in `next.config.mjs`) so initial page load triggers **0** video Range requests and all reels start paused.
   - An `onError` handler on `<video>` provides a graceful fallback to `https://drive.google.com/file/d/<ID>/preview` iframe + direct Drive link if a client browser cannot decode natively.

### Aesthetic & Design Tokens
- Strictly follow `tailwind.config.ts` and `app/globals.css` (do **NOT** use the unrelated `DESIGN.md` Azione reference):
  - Colors: `vintage-cream` (`#F5EBD0`, `-d: #EEE0BC`, `-l: #FBF6EC`), `vintage-maroon` (`#7A1E1E`, `-l: #9B2C2C`, `-d: #5C1616`), `vintage-amber` (`#D9942B`, `-l: #E8B84B`, `-d: #B87D1E`), `vintage-forest` (`#1F3D2E`), `vintage-charcoal` (`#282B2B`).
  - Fonts: `Cinzel` (`font-cinzel`), `Cormorant Garamond` (`font-cormorant`), `Lato` (`font-lato`), `Libre Baskerville` (`font-baskerville`), `Noto Sans Devanagari` (`font-devanagari`).
  - Utilities: `.brutalist-border`, `.brutalist-border-thin`, `.brutalist-shadow`, `.brutalist-shadow-sm`, `.bg-cream-grid`, `.bg-halftone`, `SectionLabel`, `OrnamentalDivider`.

---

## Feature Inventory

Every feature from `ORIGINAL_REQUEST.md` and Phase 0 Survey is assigned to a milestone below. No feature is unassigned.

| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| F1 | 22-Video Catalog Data Module | Typed catalog (`constants/videoPortfolio.ts`) containing all 22 unique Google Drive IDs exactly once with clean titles, brands, categories (`Content Creation` / `Digital Advertising`), formats (`Product Showcase` / `Model & Presenter` / `Showroom & Customer`), metadata, `=w800` poster URLs, `/api/drive-video/<id>` stream URLs, Drive preview URLs, and curated homepage IDs | M1 | ORIGINAL_REQUEST §Catalog, R1 |
| F2 | Same-Origin Drive Range Streaming Proxy | `app/api/drive-video/[id]/route.ts` (`GET` & `HEAD`, `nodejs`, `force-dynamic`) strictly allowlisting the 22 IDs (404 otherwise), forwarding `Range`/`If-Range` & `request.signal` to `drive.usercontent.google.com/download?id=...&export=download&confirm=t`, streaming `upstream.body` with HTTP 206, `Content-Type: video/mp4`, `Accept-Ranges: bytes`, `Content-Disposition: inline` | M1 | Survey 2, R2 |
| F3 | Verified 9:16 Poster Thumbnails | All 22 video cards render verified `https://lh3.googleusercontent.com/d/<ID>=w800` thumbnails with `naturalWidth > 0`, zero broken images, and crisp 9:16 framing (`preload="none"`) | M2 | Survey 2, R2 |
| F4 | Click Play/Pause, Single-Active & Fallback | Shared single-active-video controller (`VideoPlaybackProvider`) + `VideoReelCard` where all videos start paused, clicking frame or Play/Pause button toggles playback, playing a reel automatically pauses any previously playing reel, and `onError` falls back cleanly to Drive `/preview` iframe + direct Drive link | M2 | R2, Survey 2 |
| F5 | Categorized `/portfolio` Reels & Multi-Axis Filters | Primary **"Commercial Films & Reels"** section on `/portfolio` with Category (`All`, `Content Creation`, `Digital Advertising`), Brand (`All Brands`, `Tanishq`, `Helios`, `Taneira`, `Mia by Tanishq`, `Titan Eye+`), and Format (`All Formats`, `Product Showcase`, `Model & Presenter`, `Showroom & Customer`) filters, plus `<Suspense>`-wrapped `useSearchParams()` pre-filtering (`?category=...`, `?brand=...`, `?format=...`) | M2 | R1, R3, Survey 1 |
| F6 | Separation of 5 Bihar Concept Studies | Keep the 5 Bihar `PORTFOLIO_CASE_STUDIES` cleanly separated below the commercial reels under a dedicated **"Brand Story Blueprints"** section (`id="blueprints"`) on `/portfolio`, preserving `/portfolio/[slug]` routes | M2 | R1, Survey 1 |
| F7 | Uncluttered Vintage Parcharak Styling (Portfolio) | Clean, uncluttered editorial layout for filter bars, 9:16 cards, badges, and section hierarchy using vintage Parcharak tokens (`#F5EBD0`, `#7A1E1E`, `#D9942B`, `#1F3D2E`, `#282B2B`; `Cinzel`, `Cormorant Garamond`, `Lato`) | M2 | R3, Survey 1 |
| F8 | Curated Commercial Reels on Homepage (`/`) | Add curated real commercial reels showcase (`CommercialReelsTeaser`) on `/` with inline Play/Pause + single-active coordinator + CTA to `/portfolio`, and clearly distinguish `PortfolioTeaser` as Concept Studies / Brand Story Blueprints | M3 | R3, Survey 1 |
| F9 | `/services` Cross-Links to Filtered `/portfolio` | Cross-link `Content Creation` (`id="content-creation"`) and `Digital Advertising` (`id="digital-advertising"`) sections on `/services` (and homepage `ServicesSection`) directly to `/portfolio?category=content-creation` and `/portfolio?category=digital-advertising` | M3 | R3, Survey 1 |
| F10 | Opaque-Box E2E Test Suite (Tiers 1–4) | Independent Playwright E2E test harness & 4-tier test suite (`TEST_INFRA.md` -> `TEST_READY.md`) derived from `ORIGINAL_REQUEST.md` covering all features, boundaries, pairwise filter combinations, real-world flows, and 4 viewports (`320x568`, `375x812`, `768x1024`, `1440x900`) | E2E Testing Track | Project Pattern |
| F11 | Final Build, E2E Pass, Tier 5 Hardening & Live Server | Pass 100% Tiers 1–4 E2E suite, complete Tier 5 white-box adversarial hardening, pass `npx tsc --noEmit`, `npm run lint`, `npm run build` (0 errors/warnings), and restart detached `next start` on `http://localhost:3000` returning HTTP 200 across `/`, `/portfolio`, `/services` | M4 | Acceptance Criteria, Survey 3 |

---

## Milestones

> **Build & Server Safety Rule (from Survey 3)**: Port `3000` is currently served by an unmanaged process (`PID 5327/5338/5339`) using an older `.next` directory. Never run `npm run build` concurrently with another build or while an active `next start` process is serving `.next` that must stay live. Milestones M1–M3 run sequentially (`M1 -> M2 -> M3 -> M4`), while the **E2E Testing Track** runs in parallel (authoring tests without invoking `npm run build`). Before running `npm run build` in M1 (if needed for live verification) and in M4, cleanly terminate any stale `next-server` on `:3000`.

| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M1 | Video Catalog Data & Drive Streaming Proxy | `constants/videoPortfolio.ts`, `app/api/drive-video/[id]/route.ts`, `next.config.mjs` (if image/header tweaks needed) | none | DONE |
| M2 | Reel Player Components & `/portfolio` Integration | `components/portfolio/*`, `app/portfolio/page.tsx`, `app/portfolio/PortfolioPageClient.tsx` | M1 | DONE |
| M3 | Homepage Curated Reels & `/services` Cross-Links | `components/sections/home/CommercialReelsTeaser.tsx`, `components/sections/home/PortfolioTeaser.tsx`, `components/sections/home/ServicesSection.tsx`, `app/page.tsx`, `app/services/ServicesPageClient.tsx` | M1, M2 | DONE |
| E2E | E2E Testing Track (Tiers 1–4 Suite) | `TEST_INFRA.md`, automated Playwright E2E suite under `tests/e2e/` (or dedicated test dir), `TEST_READY.md` | none (parallel) | DONE (`TEST_READY.md` published) |
| M4 | Final Milestone: E2E Pass, Tier 5 Hardening & Live Server | Phase 1: 100% Tiers 1–4 E2E pass; Phase 2: Tier 5 adversarial hardening; clean `tsc`, `lint`, `build`, detached `next start` on `:3000` + HTTP 200 & 4-viewport verification | M1, M2, M3, E2E (`TEST_READY.md`) | IN_PROGRESS |

---

## Interface Contracts

### 1. `constants/videoPortfolio.ts` (Owned by M1, consumed by M2, M3)
```ts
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
  id: string;                 // URL-safe slug / ID
  driveId: string;            // Exact Google Drive file ID (unique across all 22)
  title: string;              // Clean human-readable commercial title
  brand: CommercialBrand;
  primaryCategory: VideoCategory;
  categories: VideoCategory[]; // Includes all applicable categories from catalog
  format: VideoFormat;
  styleNote: string;          // Concise style description (e.g., "Jewellery Unboxing")
  fileExtension: 'mov' | 'mp4';
  durationSeconds: number;
  width: number;
  height: number;
  aspectRatio: '9:16';
  posterUrl: string;          // https://lh3.googleusercontent.com/d/${driveId}=w800
  streamUrl: string;          // /api/drive-video/${driveId}
  previewUrl: string;         // https://drive.google.com/file/d/${driveId}/preview
  driveViewUrl: string;       // https://drive.google.com/file/d/${driveId}/view
  featuredOnHome?: boolean;
}

export const COMMERCIAL_BRANDS: readonly CommercialBrand[];
export const VIDEO_CATEGORIES: readonly VideoCategory[];
export const VIDEO_FORMATS: readonly VideoFormat[];
export const COMMERCIAL_VIDEOS: readonly CommercialVideoItem[]; // Length === 22
export const FEATURED_COMMERCIAL_VIDEOS: readonly CommercialVideoItem[]; // Curated 4-6 reels across brands
export const ALLOWED_DRIVE_IDS: ReadonlySet<string>; // Size === 22
export function normalizeCategoryParam(value: string | null): 'All' | VideoCategory;
export function normalizeBrandParam(value: string | null): 'All' | CommercialBrand;
export function normalizeFormatParam(value: string | null): 'All' | VideoFormat;
```

### 2. `app/api/drive-video/[id]/route.ts` (Owned by M1, consumed by M2, M3, E2E)
- `export const runtime = 'nodejs';`
- `export const dynamic = 'force-dynamic';`
- `GET(request: NextRequest, context: { params: { id: string } })` and `HEAD(...)`:
  - Validates `params.id` against `ALLOWED_DRIVE_IDS` (exact 22 IDs); returns `404` JSON `{ error: 'Video not found' }` if not allowlisted.
  - Fetches `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t` forwarding `Range` and `If-Range` headers (plus standard `User-Agent`), `signal: request.signal`, `cache: 'no-store'`.
  - Streams `upstream.body` directly (`new Response(upstream.body, { status: upstream.status, headers })`) with:
    - `Content-Type: video/mp4`
    - `Accept-Ranges: bytes`
    - `Content-Disposition: inline`
    - Forwarded `Content-Range` and `Content-Length` if present on `upstream.headers`
    - `Cache-Control: public, max-age=3600`
    - No `Cross-Origin-Resource-Policy: same-site` or `attachment` headers.

### 3. `components/portfolio/` Playback & Card Contract (Owned by M2, consumed by M3)
- `VideoPlaybackProvider` (`components/portfolio/VideoPlaybackContext.tsx`):
  - Coordinates `activeVideoId: string | null` and exposes `registerVideo(id, el)` / `requestPlay(id)` / `notifyPause(id)` so starting any video immediately pauses any other playing `<video>` element across the grid/page.
- `VideoReelCard` (`components/portfolio/VideoReelCard.tsx`):
  - Props: `{ video: CommercialVideoItem; priorityPoster?: boolean; showCategoryBadges?: boolean }`
  - Renders `aspect-[9/16]` frame, `posterUrl` thumbnail, `<video preload="none" playsInline>` starting paused, click-to-toggle Play/Pause on card/button, accessible Play/Pause button (`aria-label` / `aria-pressed`), and `onError` fallback to `iframe src={video.previewUrl}` + Drive link.

### 4. URL Query-Param Contract (Owned by M2, linked from M3 & E2E)
- `/portfolio?category=content-creation` or `/portfolio?category=Content+Creation` -> pre-selects `Content Creation` filter in Commercial Films & Reels.
- `/portfolio?category=digital-advertising` or `/portfolio?category=Digital+Advertising` -> pre-selects `Digital Advertising` filter.
- Optional `?brand=...` and `?format=...` normalized case-insensitively via `normalizeBrandParam` / `normalizeFormatParam`.
- `#blueprints` anchor targets the separated **"Brand Story Blueprints"** (5 Bihar Concept Studies) section.

---

## Code Layout

```
app/
├── api/drive-video/[id]/route.ts       # M1: Same-origin Drive Range streaming proxy (GET, HEAD)
├── page.tsx                            # M3: Homepage including curated CommercialReelsTeaser
├── portfolio/
│   ├── page.tsx                        # M2: Suspense wrapper around PortfolioPageClient
│   ├── PortfolioPageClient.tsx         # M2: Commercial Reels + filters + Brand Story Blueprints
│   └── [slug]/page.tsx                 # Existing: Bihar Concept Study detail pages (preserved)
└── services/
    └── ServicesPageClient.tsx          # M3: Cross-links from Content Creation & Digital Advertising
components/
├── portfolio/
│   ├── VideoPlaybackContext.tsx        # M2: Single-active-video coordinator
│   ├── VideoReelCard.tsx               # M2: 9:16 vertical reel player with Play/Pause & Drive fallback
│   └── CommercialReelsShowcase.tsx     # M2: Filterable 22-video showcase + filter bar
└── sections/home/
    ├── CommercialReelsTeaser.tsx       # M3: Curated homepage commercial reels section
    ├── PortfolioTeaser.tsx             # M3: Updated heading clarity for Concept Studies
    └── ServicesSection.tsx             # M3: Optional direct portfolio category link on home cards
constants/
└── videoPortfolio.ts                   # M1: All 22 Drive commercial reels + helpers + featured subset
tests/
└── e2e/                                # E2E Track & M4: Playwright E2E test suite (Tiers 1-5)
```
