# Test Suite Ready — Parchar India Commercial Video Portfolio

> **Status**: READY FOR M4 EXECUTION  
> **Test Infrastructure**: `TEST_INFRA.md`  
> **Suite Entrypoint**: `node tests/e2e/run-all.mjs`  
> **Suite Mode**: Opaque-box Playwright E2E (`1.62.1`, `.mjs` ESM JavaScript, Tiers 1–4)

---

## 1. How to Run the Tests

```bash
# Run full Tiers 1–4 suite (defaults to BASE_URL=http://localhost:3000 and auto-detects /usr/bin/google-chrome)
node tests/e2e/run-all.mjs

# Run a single tier
node tests/e2e/run-all.mjs --tier 1
node tests/e2e/run-all.mjs --tier 2
node tests/e2e/run-all.mjs --tier 3
node tests/e2e/run-all.mjs --tier 4

# List all registered tests without launching a browser
node tests/e2e/run-all.mjs --list

# Custom target URL or Playwright bundled Chromium fallback
BASE_URL=http://localhost:3000 CHROME_BIN=playwright node tests/e2e/run-all.mjs
```

---

## 2. Coverage Summary (Tiers 1–4)

| Tier | File | Registered Tests | Coverage Focus |
|---|---|---|---|
| **Tier 1** | `tests/e2e/tier1-features.mjs` | 9 (`T1-F1-01` .. `T1-F9-01`, `>=5` assertions per feature) | All 22 unique Drive IDs, HTTP 206 Range proxy (`.mov`/`.mp4` <100MB & >100MB), `=w800` poster loading & zero-preload, Play/Pause & single-active invariant, Category/Brand/Format filters, Brand Story Blueprints separation, Vintage Parcharak design tokens, `/` curated reels, `/services` cross-links |
| **Tier 2** | `tests/e2e/tier2-boundaries.mjs` | 6 (`T2-B1-01` .. `T2-B6-01`) | Zero-match filter empty state & Reset, invalid/malformed URL query params, 404 on invalid/path-traversal/off-by-one Drive IDs, 1-byte & near-EOF `moov` Range seek, rapid 4× Play/Pause + 3-card switching invariant, `page.route` network failure triggering Drive `/preview` / link fallback |
| **Tier 3** | `tests/e2e/tier3-combinations.mjs` | 4 (`T3-C1-01` .. `T3-C4-01`) | Pairwise Category × Brand, Category × Format, Brand × Format matrices, 3-way filter + playback, `/services` -> `/portfolio?category=...` -> Brand filter -> Play chaining |
| **Tier 4** | `tests/e2e/tier4-scenarios.mjs` | 5 (`T4-S1-01` .. `T4-S5-01`) | 5 end-to-end visitor journeys across `/`, `/services`, `/portfolio`, `/portfolio/[slug]`, plus full 4-viewport matrix (`320x568`, `375x812`, `768x1024`, `1440x900`) asserting `scrollWidth <= innerWidth`, 0 `console.error`, and 0 `pageerror` |
| **Total** | `tests/e2e/` | **24 test suites** | Full opaque-box verification across F1–F10 |

---

## 3. Feature Verification Checklist

- [x] **F1**: 22 unique Google Drive IDs from `ORIGINAL_REQUEST.md` verified once each with zero duplicates, clean titles, and 9:16 portrait framing (`T1-F1-01`).
- [x] **F2**: HTTP 206 Range streaming (`bytes=0-1048575`, `bytes=0-0`, near-EOF `moov` seek), `Content-Type: video/mp4`, `Accept-Ranges: bytes`, `Content-Disposition: inline`, `HEAD` 200, and `404` rejection of invalid IDs (`T1-F2-01`, `T2-B3-01`, `T2-B4-01`).
- [x] **F3**: All 22 poster images verified loaded (`complete && naturalWidth > 0`) with 0 `/api/drive-video/` fetches on initial load (`T1-F3-01`).
- [x] **F4**: Videos start paused, Play/Pause toggles playback, starting a second video pauses the first, rapid toggles/3-card switching maintain single-active invariant, and error triggers Drive preview/link fallback (`T1-F4-01`, `T2-B5-01`, `T2-B6-01`).
- [x] **F5**: Category, Brand (exact counts 8/6/3/2/3), Format, pairwise combinations, zero-match empty state + reset, and invalid query-param degradation (`T1-F5-01`, `T2-B1-01`, `T2-B2-01`, `T3-C1-01`..`T3-C3-01`).
- [x] **F6**: 5 Bihar Concept Studies cleanly separated under `"Brand Story Blueprints"` with `/portfolio/[slug]` links intact and zero Drive IDs mixed in (`T1-F6-01`, `T4-S4-01`).
- [x] **F7**: Vintage Parcharak palette (`#F5EBD0`, `#7A1E1E`), Cinzel/Lato fonts, and non-overlapping sticky controls (`T1-F7-01`).
- [x] **F8**: Homepage `/` curated commercial reels (4–6 unique Drive IDs), loaded posters, Play/Pause + single-active behavior, and `/portfolio` CTA (`T1-F8-01`, `T4-S1-01`).
- [x] **F9**: `/services` `#content-creation` & `#digital-advertising` cross-links to `/portfolio?category=...` + chained filtering & playback (`T1-F9-01`, `T3-C4-01`, `T4-S2-01`).
- [x] **F10**: 4-viewport matrix (`320x568`, `375x812`, `768x1024`, `1440x900`) across `/`, `/services`, `/portfolio`, `/portfolio/[slug]` (`T4-S5-01`).

---

## 4. Pre-Handoff Static Verification Results

- `find tests/e2e -name '*.mjs' -print0 | xargs -0 -n1 node --check` -> **EXIT 0** (all 9 `.mjs` files valid ESM syntax)
- `npx tsc --noEmit` -> **EXIT 0** (0 errors)
- `npm run lint` -> **EXIT 0** (`✔ No ESLint warnings or errors`)
- `node tests/e2e/run-all.mjs --help` & `--list` -> **EXIT 0** (24 tests listed across Tiers 1–4)
- `node tests/e2e/run-all.mjs --tier 1` -> Launched `/usr/bin/google-chrome` (`HeadlessChrome/159.0.0.0`), ran all 9 Tier 1 checks, printed structured tier summary, and exited `1` as expected prior to M1–M3 completion.
