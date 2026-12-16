# Test Infrastructure — Parchar India Commercial Video Portfolio

> **Testing Track**: Independent Opaque-Box Playwright E2E Suite (Tiers 1–4)  
> **Authoritative Sources**: `.agents/teamwork/ORIGINAL_REQUEST.md`, `PROJECT.md`  
> **Test Directory**: `tests/e2e/` (`.mjs` ESM JavaScript)  
> **Target Base URL**: `process.env.BASE_URL || 'http://localhost:3000'`

---

## 1. Test Philosophy

1. **Opaque-Box Verification**: Every test interacts with the live Next.js server (`BASE_URL`) strictly through public HTTP endpoints (`/`, `/portfolio`, `/portfolio/[slug]`, `/services`, `/api/drive-video/[id]`), DOM accessibility attributes (`role`, `aria-label`, `aria-pressed`), user-visible headings/labels, URL query parameters, and standard HTMLMediaElement / Image DOM APIs (`video.paused`, `video.currentTime`, `video.readyState`, `img.complete`, `img.naturalWidth`). Tests never import application source modules (`app/`, `components/`, `constants/`) and never assert brittle internal Tailwind utility classes.
2. **Requirement-Derived Oracles**: Expected Drive IDs, brands, categories, formats, file extensions/sizes, Bihar Concept Studies, and streaming header requirements are derived directly from `ORIGINAL_REQUEST.md` and `PROJECT.md`.
3. **Strict Isolation & Cleanup**: Each test suite creates an isolated Playwright browser context (no shared cookies/cache/active video state across tests), cleans up any Playwright route interceptors after fault-injection tests, and leaves zero persistent side effects on the server.
4. **Native Codec + Fallback Realism**: The browser launcher auto-detects `/usr/bin/google-chrome` (or respects `CHROME_BIN`) so H.264/AAC `.mov` and `.mp4` streams play natively in headless mode, falling back cleanly to Playwright's bundled Chromium when needed. Fault-injection via `page.route` deterministically exercises `<video>` `onError` Drive preview fallback without mocking real happy-path playback.

---

## 2. Feature Inventory Mapped to `ORIGINAL_REQUEST.md`

| Feature ID | Feature Name | `ORIGINAL_REQUEST.md` Reference | Primary Test Tiers |
|---|---|---|---|
| **F1** | 22-Video Catalog Presence & Metadata Uniqueness | §Catalog (22 IDs), R1, Acceptance Criteria §Video Catalog | Tier 1, Tier 2, Tier 3 |
| **F2** | Same-Origin Drive HTTP 206 Range Streaming Proxy | R2, Acceptance Criteria §Playback | Tier 1, Tier 2 |
| **F3** | Verified 9:16 Poster Thumbnails & Lazy `preload="none"` | R2, Acceptance Criteria §Playback | Tier 1, Tier 4 |
| **F4** | Click Play/Pause, Single-Active Invariant & Fallback | R2, Acceptance Criteria §Playback | Tier 1, Tier 2, Tier 4 |
| **F5** | Categorized `/portfolio` Reels & Multi-Axis Filters | R1, R3, Acceptance Criteria §Video Catalog | Tier 1, Tier 2, Tier 3 |
| **F6** | Separation of 5 Bihar Concept Studies ("Brand Story Blueprints") | R1, Acceptance Criteria §Video Catalog | Tier 1, Tier 4 |
| **F7** | Uncluttered Vintage Parcharak Editorial Design & Tokens | R3 | Tier 1, Tier 4 |
| **F8** | Curated Commercial Reels on Homepage (`/`) | R3, Acceptance Criteria §Build & Live | Tier 1, Tier 4 |
| **F9** | `/services` Cross-Links to Filtered `/portfolio` | R3, Acceptance Criteria §Build & Live | Tier 1, Tier 3, Tier 4 |
| **F10** | 4-Viewport Responsive Matrix & Console/PageError Gate | Acceptance Criteria §Build, Responsive & Live | Tier 4 |

---

## 3. Test Architecture (`tests/e2e/`)

```text
tests/e2e/
├── run-all.mjs                  # Unified CLI runner (--tier, --list, --help, --json)
├── fixtures/
│   └── catalog-oracle.mjs       # Authoritative 22-video oracle + 5 Bihar Concept Studies
├── lib/
│   ├── browser.mjs              # Playwright 1.62.1 loader (local or cached npx) + Chrome/Chromium launch
│   ├── assert.mjs               # Strict assertion helpers & structured result collector
│   └── dom-helpers.mjs          # Opaque-box card/video/poster extractors, filter & playback helpers
├── tier1-features.mjs           # Tier 1: Core feature coverage (>=5 checks per feature F1-F9)
├── tier2-boundaries.mjs         # Tier 2: Boundary, error-path, near-EOF range & fault-injection fallback
├── tier3-combinations.mjs       # Tier 3: Pairwise Category x Brand x Format + cross-page filter chaining
└── tier4-scenarios.mjs          # Tier 4: 5 real-world visitor journeys + 4-viewport responsive matrix
```

### Playwright Resolution Strategy
- `tests/e2e/lib/browser.mjs` attempts `import('playwright')` first and automatically falls back to `/home/thededax/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs` via `createRequire` / `pathToFileURL`, so `node tests/e2e/run-all.mjs` runs out-of-the-box with zero manual `NODE_PATH` configuration or `package.json` edits.
- All test files are `.mjs` (ESM JavaScript) to stay excluded from `tsconfig.json`'s `**/*.ts` TypeScript compilation while passing `node --check`.

---

## 4. Tier Coverage & Scenario Matrix

### Tier 1 — Feature Coverage (`tier1-features.mjs`)
- **F1 (Catalog)**: Exactly 22 unique Drive IDs on `/portfolio`, 0 duplicates, all 5 brands (`Tanishq`: 8, `Helios`: 6, `Taneira`: 3, `Mia by Tanishq`: 2, `Titan Eye+`: 3), clean human-readable titles, 9:16 vertical aspect geometry.
- **F2 (Streaming Proxy)**: HTTP 206 `Range: bytes=0-1048575` on `.mov` <100MB, `.mov` >100MB, `.mp4` <100MB, `.mp4` >100MB; `Content-Type: video/mp4`, `Accept-Ranges: bytes`, `Content-Disposition: inline`, no `CORP: same-site`, valid ISOBMFF `ftyp` header, `HEAD` returns `200`.
- **F3 (Posters & Lazy Load)**: All 22 posters load cleanly (`complete && naturalWidth > 0` / HTTP 200 `image/*`), portrait orientation, 0 `/api/drive-video/` fetches on initial page load.
- **F4 (Playback & Single-Active)**: All 22 `<video>` elements start paused (`paused === true`); clicking Play starts playback (`paused === false`, `currentTime > 0 || readyState >= 2`); clicking Pause pauses it; playing video B automatically pauses video A; accessible Play/Pause buttons exist on every card.
- **F5 (Filters)**: Category (`All`, `Content Creation`, `Digital Advertising`), Brand (all 5 brands), and Format (`Product Showcase`, `Model & Presenter`, `Showroom & Customer`) filter visible reels accurately and update counts.
- **F6 (Concept Studies Separation)**: `"Brand Story Blueprints"` section (`#blueprints`) renders all 5 Bihar Concept Studies (`Kumar Electronics`, `Priya's Boutique`, `Singh Construction`, `Bhagalpur Sweets`, `Bihar Travel Co.`) completely separate from the 22 Commercial Reels and stays intact when reel filters change.
- **F7 (Vintage Parcharak Tokens)**: Verified cream background (`#F5EBD0`), maroon accent (`#7A1E1E`), Cinzel/Lato/Cormorant typography, and zero header/sticky-filter overlap.
- **F8 (Homepage Curated Reels)**: `/` renders curated commercial reels (4–6 valid Drive IDs), loaded posters, all videos starting paused, Play/Pause + single-active behavior, CTA to `/portfolio`, and distinct Concept Studies section.
- **F9 (Services Cross-Links)**: `/services` links `#content-creation` and `#digital-advertising` to `/portfolio?category=...`; navigating via link or direct URL pre-filters `/portfolio`.

### Tier 2 — Boundary & Corner Cases (`tier2-boundaries.mjs`)
- Zero-match filter (`Mia by Tanishq` × `Product Showcase`) renders graceful empty state + reset control restoring all 22 reels.
- Invalid/unknown URL query params (`/portfolio?category=invalid&brand=unknown&format=bogus`) degrade gracefully to `All` (22 reels, zero errors).
- Case-insensitive / encoded query param variants (`?category=CONTENT+CREATION`).
- Non-allowlisted / path-traversal / off-by-one Drive IDs on `/api/drive-video/[id]` return HTTP `404`.
- 1-byte Range (`bytes=0-0`) and near-EOF `moov` atom Range (`bytes=<total-65536>-<total-1>`) return HTTP `206` with `moov` box bytes.
- Rapid repeated Play/Pause clicks (4×) on same card + 3-card sequential switching preserve `<= 1` playing `<video>` invariant.
- Network-aborted `/api/drive-video/<id>` (`page.route` fault injection) triggers graceful Drive `/preview` iframe or Drive watch link fallback UI.

### Tier 3 — Cross-Feature Combinations (`tier3-combinations.mjs`)
- Pairwise **Category × Brand** checks (`Content Creation × Tanishq`, `Content Creation × Helios`, `Digital Advertising × Helios`, `Digital Advertising × Titan Eye+`, `Content Creation × Mia by Tanishq`, `Digital Advertising × Taneira`).
- Pairwise **Category × Format** checks (`Content Creation × Product Showcase`, `Digital Advertising × Showroom & Customer`, `Digital Advertising × Model & Presenter`).
- Pairwise **Brand × Format** checks (`Tanishq × Product Showcase`, `Helios × Product Showcase`, `Taneira × Model & Presenter`, `Titan Eye+ × Showroom & Customer`).
- Three-way **Category × Brand × Format** intersection + inline reel playback.
- Cross-page chaining: `/services` CTA -> `/portfolio?category=...` -> Brand filter -> Play reel.

### Tier 4 — Real-World Scenarios & 4-Viewport Matrix (`tier4-scenarios.mjs`)
1. **Scenario 1**: First-time visitor on `/` watches curated reels, validates single-active pause, navigates to `/portfolio`.
2. **Scenario 2**: Advertiser journey from `/services` Digital Advertising CTA -> pre-filtered `/portfolio` -> Brand filter -> reel playback -> reset to 22 reels.
3. **Scenario 3**: Multi-brand `.mov` (`>100MB`) and `.mp4` reel auditioning on `/portfolio` confirming smooth streaming and single-active discipline.
4. **Scenario 4**: Prospect explores Commercial Reels then scrolls to `"Brand Story Blueprints"` and clicks into `/portfolio/kumar-electronics` 5-act study.
5. **Scenario 5 (4-Viewport Responsive & Error Audit)**: Full sweep across `320x568`, `375x812`, `768x1024`, and `1440x900` on `/`, `/services`, `/portfolio`, and `/portfolio/bhagalpur-sweets` asserting HTTP 200, `scrollWidth <= innerWidth`, zero `console.error`, zero `pageerror`, and interactive filtering + Play/Pause on mobile (`375x812`) and desktop (`1440x900`).

---

## 5. Coverage Thresholds & Quality Gates

- **Tier 1–4 Pass Rate**: `100%` required in Milestone M4 before `next start` sign-off.
- **Per-Feature Check Depth**: `>= 5` assertions per feature (F1–F9) across Tier 1 & Tier 2.
- **Viewport Matrix**: `100%` pass across `320x568`, `375x812`, `768x1024`, `1440x900` with `0` horizontal overflow (`scrollWidth <= innerWidth`).
- **Runtime Hygiene**: `0` uncaught `pageerror` events and `0` `console.error` events across all non-fault-injection tests.
- **Static Checks**: Every `.mjs` file passes `node --check`; `npx tsc --noEmit` and `npm run lint` exit `0` with zero warnings.
