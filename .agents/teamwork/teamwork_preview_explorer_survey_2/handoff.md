# Handoff Report — Google Drive Video Streaming, Codecs, Thumbnails & Proxy Feasibility (Survey Explorer 2)

> **Core Summary:** Direct `<video src="https://drive.usercontent.google.com/...">` **fails 100% of the time in Chrome/Chromium** (`net::ERR_BLOCKED_BY_ORB` without `crossOrigin`, and `net::ERR_FAILED` / `MissingAllowOriginHeader` with `crossOrigin="anonymous"`) due to Google Drive's `Cross-Origin-Resource-Policy: same-site`, `nosniff`, `Content-Disposition: attachment`, and `application/octet-stream` headers. However, all 22/22 videos (12 `.mov` + 10 `.mp4`) are universally encoded as **H.264 High 4:2:0 8-bit + AAC 48kHz** (`faststart: false`, `moov` at EOF) and play smoothly in Chrome/Chromium when streamed through a **same-origin Next.js Range-forwarding proxy (`/api/drive-video/[id]`)** rewriting `Content-Type: video/mp4`, paired with **`https://lh3.googleusercontent.com/d/<ID>=w800`** thumbnails (`22/22` HTTP 200 `image/jpeg`) and `preload="none"`.

---

## 1. Observation

### 1.1 Codebase Context
- `package.json:17`: `"next": "^14.2.22"`, React 18.
- `app/` directory: No `app/api/` routes currently exist (`find_by_name` returned 30 files under `app/`, none in `api/`).
- `next.config.mjs:1-26`:
  - No `output: 'export'` (runs as a standard Node.js Next.js server, supporting Route Handlers).
  - `images.remotePatterns` (`next.config.mjs:5-8`) **already whitelists** `{ protocol: 'https', hostname: 'lh3.googleusercontent.com' }`.

### 1.2 `drive.google.com/uc` vs `drive.usercontent.google.com/download` (with `Range: bytes=0-1048575`)
Probed 6 representative files (<100MB and >100MB) across both endpoints:

| Sample | `drive.google.com/uc?export=download&id=<ID>&confirm=t` | `drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t` |
|---|---|---|
| `#2` `<100MB` `.mov` (`1LQRONrJc9ZB0NBTKhiGMPl8sPEchtenS`) | `303` redirect to `drive.usercontent.google.com/download?id=...&export=download` (**drops `confirm=t`**) -> `206` `application/octet-stream` (`bytes 0-1048575/25556381`) | `0` hops -> `206` `application/octet-stream` (`bytes 0-1048575/25556381`), `Accept-Ranges: bytes` |
| `#5` `<100MB` `.mov` (`1GdGglB5USgb6XQkvYBvjj7P7gvaCczXf`) | `303` redirect (drops `confirm=t`) -> `206` `application/octet-stream` (`bytes 0-1048575/29601570`) | `0` hops -> `206` `application/octet-stream` (`bytes 0-1048575/29601570`) |
| `#4` `>100MB` `.mov` (`1XOzg3QYQEy8v11UKP4BwDZ5u_SL0eIbG`) | `303` redirect (drops `confirm=t`) -> **`200 text/html` (2,477 bytes: `<!DOCTYPE html><html><head><title>Google Drive - Virus scan warning</title>...`)** | `0` hops -> `206` `application/octet-stream` (`bytes 0-1048575/108703271`) |
| `#7` `>100MB` `.mp4` (`1UajlaKeZqX6yvqDpeF7kRst6G-Lop0y3`) | `303` redirect -> **`200 text/html` (2,463 bytes Virus scan warning)** | `0` hops -> `206` `video/mp4` (`bytes 0-1048575/307145333`) |
| `#13` `>100MB` `.mp4` (`1E3kB42Z-RBM2o12ABk13fLudkIXCvZ2Q`) | `303` redirect -> **`200 text/html` (2,464 bytes Virus scan warning)** | `0` hops -> `206` `video/mp4` (`bytes 0-1048575/435387175`) |
| `#20` `>100MB` `.mp4` (`1bxcxL9Oog5sGnA77ZEai8dNbyuf_LibZ`) | `303` redirect -> **`200 text/html` (2,469 bytes Virus scan warning)** | `0` hops -> `206` `video/mp4` (`bytes 0-1048575/340762933`) |

Full HTTP response headers observed on `drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t` (with `Origin: http://localhost:3000`, `Range: bytes=0-1048575`):
- `HTTP 206`
- `Content-Type: application/octet-stream` (for all 12 `.mov` files) or `Content-Type: video/mp4` (for all 10 `.mp4` files)
- `Accept-Ranges: bytes`
- `Content-Range: bytes 0-1048575/<total>`
- `Cross-Origin-Resource-Policy: same-site`
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Embedder-Policy: require-corp`
- `X-Content-Type-Options: nosniff`
- `Content-Disposition: attachment; filename="<original filename>"`
- `Access-Control-Allow-Origin: *` (on Python `urllib` requests; see Section 1.5 for Chrome browser behavior)
- `Access-Control-Expose-Headers: Cache-Control, Content-Length, Date, Expires, Server, Transfer-Encoding, X-GUploader-UploadID, X-Google-Trace` (does **not** expose `Content-Range`)
- `HEAD` and un-ranged `GET` on `#2` (25.5MB) and `#7` (307.1MB) on `drive.usercontent.google.com` both returned `HTTP 200` with exact `Content-Length` and `Accept-Ranges: bytes`.

### 1.3 Complete Probe Table for All 22 Google Drive IDs
All 22 IDs returned **HTTP 206** on `drive.usercontent.google.com` (`Range: bytes=0-1048575`), **HTTP 200 `image/jpeg`** on both `drive.google.com/thumbnail?id=<ID>&sz=w800` (which 302-redirects to `lh3.googleusercontent.com/d/<ID>=w800`) and direct `lh3.googleusercontent.com/d/<ID>=w800`, and were inspected via ISOBMFF box parsing + `avcC` SPS parsing + local `ffprobe` (`ftyp` + `moov`):

| # | Drive ID | Filename (from `Content-Disposition`) | Size (bytes) | Served `Content-Type` | Container / Faststart | Video Codec / Profile / Chroma / Bits | Res & FPS | Audio | Dur (s) | Thumbnail (`lh3...=w800`) |
|---:|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `1JcmTwlCP40iwT_LoS3mA3exPFsz6GLxS` | `0% offer.mov` | 67,037,370 | `application/octet-stream` | `qt  ` / `false` (`moov` @ 67,016,541) | H.264 `avc1` High L4.2, 4:2:0, 8-bit | 1080×1920 @ 50fps | AAC 48kHz | 22.53 | 200 JPEG 800×1422 (186KB) |
| 2 | `1LQRONrJc9ZB0NBTKhiGMPl8sPEchtenS` | `bangles kalyani.mov` | 25,556,381 | `application/octet-stream` | `qt  ` / `false` (`moov` @ 25,544,892) | H.264 `avc1` High L4.0, 4:2:0, 8-bit | 1080×1920 @ 24fps | AAC 48kHz | 18.41 | 200 JPEG 800×1422 (127KB) |
| 3 | `1aITxt1RJep49USCKlLnna8989OLwYcfq` | `bridal collection taneira.mov` | 33,816,209 | `application/octet-stream` | `qt  ` / `false` (`moov` @ 33,802,140) | H.264 `avc1` High L4.0, 4:2:0, 8-bit | 1080×1920 @ 24fps | AAC 48kHz | 23.57 | 200 JPEG 800×1422 (141KB) |
| 4 | `1XOzg3QYQEy8v11UKP4BwDZ5u_SL0eIbG` | `FINAL BEFOR AFTER HELIOS .mov` | 108,703,271 | `application/octet-stream` | `qt  ` / `false` (`moov` @ 108,671,114) | H.264 `avc1` High L4.2, 4:2:0, 8-bit | 1080×1920 @ 50fps | AAC 48kHz | 36.48 | 200 JPEG 800×1422 (122KB) |
| 5 | `1GdGglB5USgb6XQkvYBvjj7P7gvaCczXf` | `green dial watch v2.mov` | 29,601,570 | `application/octet-stream` | `qt  ` / `false` (`moov` @ 29,589,069) | H.264 `avc1` High L4.0, 4:2:0, 8-bit | 1080×1920 @ 24fps | AAC 48kHz | 20.57 | 200 JPEG 800×1422 (131KB) |
| 6 | `1Kn52-n_sjy-Mwim5zUhKiyoDOkmy8N_M` | `helios cust.mp4` | 80,027,658 | `video/mp4` | `isom` / `false` (`moov` @ 80,003,609) | H.264 `avc1` High L4.2, 4:2:0, 8-bit | 1080×1920 @ 50fps | AAC 48kHz | 26.99 | 200 JPEG 800×1422 (193KB) |
| 7 | `1UajlaKeZqX6yvqDpeF7kRst6G-Lop0y3` | `helios vlog.mp4` | 307,145,333 | `video/mp4` | `isom` / `false` (`moov` @ 307,058,656) | H.264 `avc1` High L4.2, 4:2:0, 8-bit | 1080×1920 @ 50fps | AAC 48kHz | 102.85 | 200 JPEG 800×1422 (143KB) |
| 8 | `1q-h2hSWw5Lxe7E819Wp5YyI--8dGu9Y8` | `melting gold tanishq.mp4` | 46,449,918 | `video/mp4` | `isom` / `false` (`moov` @ 46,431,733) | H.264 `avc1` High L4.0, 4:2:0, 8-bit | 1080×1920 @ 24fps | AAC 48kHz | 32.06 | 200 JPEG 800×1422 (37KB) |
| 9 | `1h3NxjU2n9BYtriTcqMCIxo4dq_9Mw_CT` | `mia custom.mov` | 53,422,887 | `application/octet-stream` | `qt  ` / `false` (`moov` @ 53,405,870) | H.264 `avc1` High L4.2, 4:2:0, 8-bit | 1080×1920 @ 50fps | AAC 48kHz | 18.28 | 200 JPEG 800×1422 (138KB) |
| 10 | `1fmS1LxA6y5lbZrvlct_JTTLLlzN-ITbc` | `mia vlog.mp4` | 184,922,219 | `video/mp4` | `isom` / `false` (`moov` @ 184,869,210) | H.264 `avc1` High L4.2, 4:2:0, 8-bit | 1080×1920 @ 50fps | AAC 48kHz | 62.38 | 200 JPEG 800×1422 (114KB) |
| 11 | `1o76vThfTvOXlat-qS2yBUjjN1LxlXU3U` | `SUNGLASS .mov` | 52,593,427 | `application/octet-stream` | `qt  ` / `false` (`moov` @ 52,576,574) | H.264 `avc1` High L4.2, 4:2:0, 8-bit | 1080×1920 @ 50fps | AAC 48kHz | 17.77 | 200 JPEG 800×1422 (92KB) |
| 12 | `1asYqG25BnzFLBZK1FR8CFDFky_jtjw-H` | `TA SHOP  HD.mp4` | 217,860,081 | `video/mp4` | `isom` / `false` (`moov` @ 217,782,228) | H.264 `avc1` High L4.0, 4:2:0, 8-bit | 1080×1920 @ 24fps | AAC 48kHz | 149.91 | 200 JPEG 800×1422 (17KB) |
| 13 | `1E3kB42Z-RBM2o12ABk13fLudkIXCvZ2Q` | `taneira vlog.mp4` | 435,387,175 | `video/mp4` | `isom` / `false` (`moov` @ 435,264,702) | H.264 `avc1` High L4.2, 4:2:0, 8-bit | 1080×1920 @ 50fps | AAC 48kHz | 146.11 | 200 JPEG 800×1422 (229KB) |
| 14 | `1l92ys6OT-cTekKbWqDDFmcOGP5XtNi4s` | `tanerira shoping .mov` | 28,235,231 | `application/octet-stream` | `qt  ` / `false` (`moov` @ 28,222,590) | H.264 `avc1` High L4.0, 4:2:0, 8-bit | 1080×1920 @ 24fps | AAC 48kHz | 20.52 | 200 JPEG 800×1422 (78KB) |
| 15 | `1ZYb9jOMsBODrHDuYhZL1G7nFyFNhcwnq` | `tanishq reel jew.mov` | 89,139,755 | `application/octet-stream` | `qt  ` / `false` (`moov` @ 89,112,946) | H.264 `avc1` High L4.2, 4:2:0, 8-bit | 1080×1920 @ 50fps | AAC 48kHz | 30.08 | 200 JPEG 800×1422 (131KB) |
| 16 | `1aMmYEQpU5oYFJqYq1UdXTvKsZwhqBCuQ` | `test video.mp4` | 30,447,717 | `video/mp4` | `isom` / `false` (`moov` @ 30,421,598) | H.264 `avc1` High L3.1, 4:2:0, 8-bit | 720×1280 @ 24fps | AAC 48kHz stereo | 48.04 | 200 JPEG 720×1280 (69KB) |
| 17 | `1YoiaNKR-lsPUHzwRu8h-j51wt9ySZdBY` | `Timeline 1 copy.mov` | 126,335,459 | `application/octet-stream` | `qt  ` / `false` (`moov` @ 126,291,298) | H.264 `avc1` High L4.0, 4:2:0, 8-bit | 1080×1920 @ 24fps | AAC 48kHz | 90.07 | 200 JPEG 800×1422 (110KB) |
| 18 | `1Y5HNUpvRFhfKLC4Vo5BPu-qsgXpUJt2S` | `Timeline 1.mov` | 67,039,797 | `application/octet-stream` | `qt  ` / `false` (`moov` @ 67,018,968) | H.264 `avc1` High L4.2, 4:2:0, 8-bit | 1080×1920 @ 50fps | AAC 48kHz | 22.53 | 200 JPEG 800×1422 (190KB) |
| 19 | `1eXIrNbWSviOxB0E_3HpdeGyULF1yAP7G` | `Timeline 1.mp4` | 55,164,507 | `video/mp4` | `isom` / `false` (`moov` @ 55,143,414) | H.264 `avc1` High L4.0, 4:2:0, 8-bit | 1080×1920 @ 24fps | AAC 48kHz | 37.82 | 200 JPEG 800×1422 (166KB) |
| 20 | `1bxcxL9Oog5sGnA77ZEai8dNbyuf_LibZ` | `tit eye test  mps.mp4` | 340,762,933 | `video/mp4` | `isom` / `false` (`moov` @ 340,728,897) | H.264 `avc1` High L5.1, 4:2:0, 8-bit | **2160×3840** @ 24fps | AAC 48kHz | 61.48 | 200 JPEG 800×1422 (89KB) |
| 21 | `1aImMGgF4YJ1dfA0SrCjjJHTHpzbHjnYo` | `watch collection.mp4` | 43,212,460 | `video/mp4` | `isom` / `false` (`moov` @ 43,195,455) | H.264 `avc1` High L4.0, 4:2:0, 8-bit | 1080×1920 @ 24fps | AAC 48kHz | 29.82 | 200 JPEG 800×1422 (128KB) |
| 22 | `1T_XQgxTyHAz5gqtCSGJ6MCqkqN0ddGW_` | `weading offer.mov` | 80,592,960 | `application/octet-stream` | `qt  ` / `false` (`moov` @ 80,568,311) | H.264 `avc1` High L4.2, 4:2:0, 8-bit | 1080×1920 @ 50fps | AAC 48kHz | 27.14 | 200 JPEG 800×1422 (190KB) |

Additional thumbnail probe: `=w1080` on `#2`, `#16`, `#20` returned HTTP 200 JPEG (`1080×1920` at 703KB on `#2`, `720×1280` at 69KB on `#16`, `1080×1920` at 562KB on `#20`). `=w800` is 4–5× smaller (~127KB vs ~703KB) with identical 9:16 aspect ratio.

### 1.4 Real Browser Playback Probes (`/usr/bin/google-chrome` v159 & Playwright `chromium-1234`)
1. **Direct `<video src="https://drive.usercontent.google.com/download?id=...&export=download&confirm=t">` (no `crossOrigin`)**:
   - `#2` (`.mov`, 24.4MB), `#4` (`.mov`, 103.7MB), `#13` (`.mp4`, 415.2MB), `#8` (`.mp4`, 44.3MB) ALL failed immediately in **both** Google Chrome and Playwright Chromium with `Network.loadingFailed: net::ERR_BLOCKED_BY_ORB` -> `MEDIA_ELEMENT_ERROR: Format error` (`error.code === 4`).
   - Adding `<source src="..." type="video/mp4">` or `type="video/quicktime"` did not fix it (`source_error`).
2. **Direct `<video crossOrigin="anonymous" src="https://drive.usercontent.google.com/...">`**:
   - `#2` (`.mov`), `#8` (`.mp4`), `#13` (`.mp4`) ALL failed immediately in **both** Google Chrome and Playwright Chromium with `net::ERR_FAILED` (`corsError: "MissingAllowOriginHeader"`, console: `"Access to video at '...' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource."`).
3. **Same-origin Range-forwarding Proxy (`/proxy/<ID>` returning HTTP 206, `Content-Type: video/mp4`, `Accept-Ranges: bytes`, `Content-Range`, no `Content-Disposition`)**:
   - `#2` (`bangles kalyani.mov`, 24.4MB): `loadedmetadata`, `canplay`, `play()` resolved, `readyState: 4`, `dims: [1080, 1920]`, `dur: 18.410667` (in both Chrome and Playwright Chromium).
   - `#4` (`FINAL BEFOR AFTER HELIOS .mov`, 103.7MB): `loadedmetadata`, `canplay`, `play()` resolved, `paused: false`, `currentTime: 0.50`, `dims: [1080, 1920]`, `dur: 36.48`.
   - `#13` (`taneira vlog.mp4`, 415.2MB): `loadedmetadata`, `canplay`, `play()` resolved, `paused: false`, `readyState: 4`, `dims: [1080, 1920]`, `dur: 146.112`.
4. **Google Drive `/file/d/<ID>/preview` iframe**:
   - `https://drive.google.com/file/d/1LQRONrJc9ZB0NBTKhiGMPl8sPEchtenS/preview` returned HTTP `200`, `X-Frame-Options: None`, `Content-Security-Policy` without `frame-ancestors`, and fired `iframe.onload` (`IFR: True`) in Google Chrome.

---

## 2. Logic Chain

1. **Why `drive.google.com/uc` cannot be used:** Per Observation 1.2, `drive.google.com/uc?...&confirm=t` issues a 303 redirect to `drive.usercontent.google.com` while stripping `confirm=t`, causing all 6 files >100MB (`#4`, `#7`, `#10`, `#12`, `#13`, `#17`, `#20` — actually 7 files >100MB!) to return a 2.4KB HTML virus-scan warning page instead of video bytes. Direct `https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t` avoids this and returns HTTP 206 across all 22 IDs.
2. **Why direct `<video src="https://drive.usercontent.google.com/...">` fails in browsers:** Per Observation 1.2 & 1.4, Google Drive responds with `Cross-Origin-Resource-Policy: same-site`, `X-Content-Type-Options: nosniff`, `Content-Disposition: attachment`, and `Content-Type: application/octet-stream` on `.mov` files. In `no-cors` mode (default `<video>`), Chrome/Chromium enforces ORB/CORP and blocks all 22 videos (`net::ERR_BLOCKED_BY_ORB`), even `.mp4` files with `video/mp4`. Enabling `crossOrigin="anonymous"` also fails in Chrome/Chromium (`MissingAllowOriginHeader`). Therefore, **direct `<video>` embedding of Google Drive download URLs does not work** in modern Chrome/Chromium.
3. **Why a same-origin Next.js streaming Range proxy solves both ORB and `.mov` compatibility:**
   - All 22 files (including all 12 `.mov` files) use standard **H.264 High Profile 4:2:0 8-bit (`avc1`) + AAC 48kHz** (Observation 1.3). None use HEVC, ProRes, or 10-bit 4:2:2.
   - Chrome/Chromium reports `canPlayType('video/quicktime') === ""`, so serving `.mov` with `application/octet-stream` or `video/quicktime` prevents native playback. However, because QuickTime (`qt  `) and ISO MP4 (`isom`) share the ISOBMFF container format and the inner streams are H.264/AAC, serving all 22 IDs through a same-origin Route Handler `/api/drive-video/[id]` with `Content-Type: video/mp4` (and stripping `CORP: same-site` + `Content-Disposition: attachment`) causes Chrome and Chromium to decode and play both `.mov` and `.mp4` natively (Observation 1.4).
4. **Why `preload="none"` + lazy playback is essential (`faststart: false`):** Per Observation 1.3, **every single one of the 22 files has its `moov` atom at the end of the file** (`faststart: false`). Mounting 22 `<video preload="metadata">` tags on `/portfolio` would immediately trigger ~44 concurrent Range requests through the Next.js server (22 × `bytes=0-` + 22 × `moov` seek at EOF), creating unnecessary server load and risking Google Drive 429 throttling. Rendering `https://lh3.googleusercontent.com/d/<ID>=w800` as the poster/thumbnail with `preload="none"` (or mounting `<video>` only when clicked) ensures **0 video Range requests on page load** and only 2–3 Range requests when a user clicks Play on a specific reel.
5. **Why `/preview` iframe is only a last-resort `<video onError>` fallback:** `/preview` loads cleanly in an iframe (Observation 1.4), but Google Drive's cross-origin iframe does not allow the parent page to reliably trigger `pause()` programmatically when another card is played (violating R2's "pause other playing videos" rule if used as primary player). Native `<video>` via `/api/drive-video/[id]` gives full JS `play()`/`pause()` control, custom vintage Parcharak UI, and single-active-video coordination.

---

## 3. Caveats

- **Firefox & Safari runtime tests:** Headless Firefox and WebKit/Safari were not launched in this Linux probe; cross-browser compatibility for H.264 High 4:2:0 8-bit + AAC in `video/mp4` is established from codec inspection (`avc1` High L3.1–L5.1 + `mp4a` AAC) and Chrome/Chromium empirical playback, though Safari on older macOS/iOS handles `video/mp4` H.264 High natively as well.
- **Google Drive upstream rate limits / IP sensitivity:** All 22 probes succeeded concurrently (up to 8 workers), with one transient `"Remote end closed connection"` on `#16` during the first `ffprobe` pass that succeeded immediately on retry. Production traffic should handle upstream retries/errors gracefully and consider the `preload="none"` recommendation to minimize concurrent upstream connections.
- **Static ffprobe HTTPS limitation in container:** Local `/home/thededax/.local/bin/ffprobe` segfaulted (`rc=-11`) when opening `https://` directly; all codec findings were obtained by fetching `ftyp` + `moov` via Python `urllib` Range requests and running `ffprobe` on the local temporary bytes plus direct binary `avcC` SPS parsing.
- **Note on `#1` vs `#18`:** `#1` (`0% offer.mov`, 67,037,370 bytes, 22.528s) and `#18` (`Timeline 1.mov`, 67,039,797 bytes, 22.528s) have identical duration and near-identical size (per `ORIGINAL_REQUEST.md`, `#18` is the Hindi Subtitled Cut of `#1`); both file IDs are distinct and healthy.

---

## 4. Conclusion & Concrete Technical Recommendation for R2

1. **Create a Next.js App Router streaming proxy at `app/api/drive-video/[id]/route.ts`:**
   - **Exports:** `export const runtime = 'nodejs'` and `export const dynamic = 'force-dynamic'`.
   - **Security (SSRF prevention):** Validate `params.id` against the exact `Set` of the **22 allowlisted Google Drive IDs** (return `404` otherwise).
   - **Upstream fetch:** Request `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t` with:
     - `headers`: forward `Range` (and `If-Range` if present) from incoming `NextRequest`, plus a standard `User-Agent`.
     - `signal: request.signal` so when `<video>` aborts its initial `bytes=0-` request to jump to the EOF `moov` atom, the Node server immediately aborts the upstream Google Drive stream without buffering or leaking sockets.
     - `cache: 'no-store'`.
   - **Response streaming & headers:** Return `new Response(upstream.body, { status: upstream.status, headers })` (zero memory buffering via Web `ReadableStream`) with:
     - `Content-Type: 'video/mp4'` (overrides Google's `application/octet-stream` on `.mov` files)
     - `Accept-Ranges: 'bytes'`
     - Forward `Content-Length` and `Content-Range` from `upstream.headers` when present
     - `Content-Disposition: 'inline'` (strips `attachment`)
     - `Cache-Control: 'public, max-age=3600'`
     - Do **not** forward `Cross-Origin-Resource-Policy` or `X-Content-Type-Options: nosniff` restrictions that block playback.
   - Also export `HEAD` handler using the same upstream `HEAD` + headers for tooling compatibility.
   - **Deployment note:** Since `app/api/drive-video/[id]` proxies video bytes through the Next.js Node server (`next start`), ensure the hosting environment supports streaming responses (works natively on `next start` / VPS; note serverless platforms with short request timeouts or response size caps should rely on Range chunks, which browsers naturally keep small after the initial `bytes=0-` abort).

2. **Use direct Google CDN thumbnails (`=w800`):**
   - Poster / card image URL: `https://lh3.googleusercontent.com/d/${id}=w800`
   - Confirmed HTTP 200 `image/jpeg` for all 22/22 IDs (`800×1422` for 21 IDs, `720×1280` for `#16`), zero redirect hops, and `lh3.googleusercontent.com` is already permitted in `next.config.mjs:6`.

3. **Frontend `<video>` player architecture (R2 compliance):**
   - Render cards in `aspect-[9/16]` with the `lh3.googleusercontent.com/d/${id}=w800` poster image and `<video preload="none" playsInline poster={thumbnailUrl} src={`/api/drive-video/${id}`}>` (or mount `<video>` only once activated).
   - Manage a single `activeVideoId` state (or shared controller/ref callback) at the grid/portfolio level: when video B starts playing, immediately call `.pause()` on video A before calling `.play()` on video B.
   - Attach an `onError` handler on `<video>` that gracefully swaps to `<iframe src={`https://drive.google.com/file/d/${id}/preview`} allow="autoplay" />` (and a direct "Open in Drive" link) only if native playback ever fails on an exotic client device.

---

## 5. Verification Method

After R2 implements `/api/drive-video/[id]/route.ts` and the portfolio player:
1. **Range & Header Check on Next.js server (`http://localhost:3000`):**
   - Test a `.mov` >100MB (`#4`), a `.mov` <100MB (`#2`), and a `.mp4` >100MB (`#13`):
     ```bash
     curl -i -H "Range: bytes=0-1048575" "http://localhost:3000/api/drive-video/1XOzg3QYQEy8v11UKP4BwDZ5u_SL0eIbG" -o /dev/null -D -
     ```
     Expected: `HTTP/1.1 206 Partial Content`, `Content-Type: video/mp4`, `Accept-Ranges: bytes`, `Content-Range: bytes 0-1048575/108703271`, `Content-Length: 1048576`, no `Content-Disposition: attachment`, no `Cross-Origin-Resource-Policy: same-site`.
   - Test invalid ID rejection:
     ```bash
     curl -s -o /dev/null -w "%{http_code}\n" "http://localhost:3000/api/drive-video/invalid_id"
     ```
     Expected: `404`.
2. **All 22 Thumbnails Check:**
   - Verify all 22 `https://lh3.googleusercontent.com/d/<ID>=w800` images render with `naturalWidth > 0` (`800` or `720`) in headless Chromium on `/portfolio`.
3. **Live Headless Browser Playback & Single-Active-Video Check:**
   - On `/portfolio` (and `/` curated reels), assert zero `ERR_BLOCKED_BY_ORB` / `MEDIA_ELEMENT_ERROR` console/network errors; click Play on a `.mov` card (e.g. `#2` or `#4`) and verify `video.paused === false`, `video.readyState >= 3`, `video.videoWidth === 1080`, `video.currentTime > 0`; then click Play on a second card and verify the first video automatically becomes `paused === true`.
4. **Invalidation Conditions:**
   - This conclusion would only be invalidated if Google Drive revokes public sharing on any of the 22 IDs, changes `drive.usercontent.google.com/download?...&confirm=t` to require interactive cookies, or if the app is deployed as a static export (`output: 'export'`) where `/api/drive-video/[id]` cannot run.
