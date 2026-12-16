# DISPATCH

## 2026-12-16T15:08:01Z
From: `a049e374-9994-4154-a1a4-03813c1880b0`
Role: `worker_m1` (`teamwork_preview_worker`)
Milestone: M1 — Video Catalog Data & Drive Streaming Proxy

Exclusive Write Ownership:
- `/home/thededax/Documents/parchar india latest/constants/videoPortfolio.ts`
- `/home/thededax/Documents/parchar india latest/app/api/drive-video/[id]/route.ts`

Requirements:
1. Implement `constants/videoPortfolio.ts` matching `PROJECT.md § Interface Contracts (1)` with all 22 unique Google Drive IDs from `ORIGINAL_REQUEST.md` lines 13-34, clean editorial titles, accurate metadata from Survey 2 probe table, 6 curated `featuredOnHome: true` reels across all 5 brands and both categories, and `normalizeCategoryParam`, `normalizeBrandParam`, `normalizeFormatParam`.
2. Implement `app/api/drive-video/[id]/route.ts` (`GET` & `HEAD`, `nodejs`, `force-dynamic`) allowlisting `ALLOWED_DRIVE_IDS`, streaming from `drive.usercontent.google.com/download?id=${id}&export=download&confirm=t` with `Range`/`If-Range` and `request.signal` forwarding, normalized `video/mp4` + `inline` + `Accept-Ranges: bytes` headers, zero buffering, graceful `AbortError` handling, and `502` on upstream failure.
3. Verify with `npx tsc --noEmit`, `npm run lint`, programmatic 22-ID + normalizer checks, and live HTTP Range/HEAD/404 verification.
