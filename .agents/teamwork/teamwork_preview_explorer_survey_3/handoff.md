# Handoff Report — Survey Explorer 3 (`teamwork_preview_explorer_survey_3`)

**Type**: Hard  
**Summary**: Baseline `npx tsc --noEmit` and `npm run lint` both pass with exit code `0` and zero warnings/errors. Port `3000` is currently served by an unmanaged interactive `npm run start` -> `next start` process (`PID 5327 -> 5338 -> 5339` on `/dev/pts/0`) using `.next` built on Dec 12, so `npm run build` was intentionally not run in-place. Both cached headless Playwright (`1.62.1` + Chromium `1234`) and Chrome DevTools MCP (connected to Brave on `127.0.0.1:9222`) are verified working across `320x568`, `375x812`, `768x1024`, and `1440x900`.

---

## 1. Observation

### 1.1 Toolchain & Baseline Build/Lint Configuration
- `/home/thededax/Documents/parchar india latest/package.json` (lines 5–31):
  - Scripts: `"dev": "next dev"`, `"build": "next build"`, `"start": "next start"`, `"lint": "next lint"`.
  - Dependencies: `next@^14.2.22`, `react@^18`, `react-dom@^18`, `framer-motion@^11.18.2`, `gsap@^3.15.0`, `lenis@^1.1.14`, `lucide-react@^0.383.0`, `clsx@^2.1.1`, `tailwind-merge@^2.6.1`.
  - DevDependencies: `typescript@^5`, `eslint@^8`, `eslint-config-next@^14.2.22`, `tailwindcss@^3.4.1`, `postcss@^8`. No `vitest`, `jest`, `playwright`, or `puppeteer` is declared in `package.json`.
- `/home/thededax/Documents/parchar india latest/tsconfig.json` (lines 1–27): `"strict": true`, `"noEmit": true`, `"include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"]`.
- `/home/thededax/Documents/parchar india latest/.eslintrc.json` (lines 1–4): `{ "extends": "next/core-web-vitals" }`.
- `/home/thededax/Documents/parchar india latest/next.config.mjs` (lines 1–27): `images.formats: ['image/avif', 'image/webp']`, `remotePatterns` allows `https://lh3.googleusercontent.com` and `https://images.unsplash.com`; `X-Frame-Options: DENY` header is set on `/(.*)`.
- Baseline command execution (`2026-12-16T14:50:28Z`):
  - `npx tsc --noEmit` -> `TSC_EXIT=0` (no output/errors).
  - `npm run lint` -> `✔ No ESLint warnings or errors`, `LINT_EXIT=0`.
  - `npm run build` -> Intentionally NOT executed to avoid mutating `.next` underneath the running `next start` server.
- `.next` directory inspection (`ls -la .next` and `.next/BUILD_ID`):
  - Built at `Dec 12 21:41`, `BUILD_ID`: `FdUyt_DGWK_dd8pusRLUV`.
  - `git status --short` shows uncommitted working-tree modifications/untracked files across `app/` and `components/` (including `app/page.tsx`, `app/portfolio/PortfolioPageClient.tsx`, `app/services/ServicesPageClient.tsx`, `constants/content.ts`, `constants/siteContent.ts`), meaning the live `.next` directory predates current working-tree edits.

### 1.2 Live Server on Port 3000 & Process Management
- `ss -tulpn | grep 3000`:
  - `tcp LISTEN 0 511 *:3000 *:* users:(("next-server (v1",pid=5339,fd=25))`
- Process hierarchy (`ps -ef` and `/proc/<pid>`):
  - `PID 5327` (PPID `4066`, user `thededax`, tty `pts/0`, stat `Ssl+`, started `19:35:38` IST): `npm run start`
  - `PID 5338` (PPID `5327`, user `thededax`, tty `pts/0`, stat `S+`): `sh -c next start`
  - `PID 5339` (PPID `5338`, user `thededax`, tty `pts/0`, stat `Sl+`): `next-server (v14.2.22)`
  - `PID 4066` (PPID `3728`): `/home/thededax/Downloads/Antigravity-x64/resources/bin/language_server ...`
  - `PID 3728` (PPID `1326` systemd user): `/home/thededax/Downloads/Antigravity-x64/antigravity`
- Working directory & stdio of `5338` / `5339`:
  - `/proc/5338/cwd` and `/proc/5339/cwd` -> `/home/thededax/Documents/parchar india latest`
  - `/proc/5338/fd/{0,1,2}` and `/proc/5339/fd/{0,1,2}` -> `/dev/pts/0` (interactive PTY; no dedicated log file).
- Process managers checked:
  - `pm2`: `command not found`.
  - `tmux`, `screen`, `supervisor`: none running (`ps aux` found none).
  - `systemctl --user list-units --type=service --state=running`: only desktop/GNOME/D-Bus/PipeWire services; no Next.js/node service unit.
- Live HTTP baseline (`curl -sS -o /dev/null -w "status=%{http_code} size=%{size_download} time=%{time_total}s\n"`):
  - `http://localhost:3000/` -> `status=200 size=116787 time=0.051011s`
  - `http://localhost:3000/portfolio` -> `status=200 size=54088 time=0.013265s`
  - `http://localhost:3000/services` -> `status=200 size=80436 time=0.016949s`

### 1.3 Available Browser, Media & Testing Tooling
- Runtime & CLI binaries (`which` / `--version`):
  - `node`: `/home/thededax/.nvm/versions/node/v24.22.1/bin/node` (`v24.22.1`)
  - `npm`: `/home/thededax/.nvm/versions/node/v24.22.1/bin/npm` (`11.19.1`)
  - `npx`: `/home/thededax/.nvm/versions/node/v24.22.1/bin/npx`
  - `google-chrome` / `google-chrome-stable`: `/usr/bin/google-chrome` (`Google Chrome 159.0.8154.107`)
  - `brave-browser`: `/usr/bin/brave-browser` (`Brave Browser 158.1.100.62`, currently running with `--remote-debugging-port=9222` on `127.0.0.1:9222`, PID `4097`)
  - `ffmpeg` / `ffprobe`: `/home/thededax/.local/bin/ffmpeg` and `/home/thededax/.local/bin/ffprobe` (`7.0.2-static`)
  - `chromium`, `chromium-browser`, `firefox`, `playwright`, `puppeteer`, `vitest`, `jest`: `NOT FOUND` in `$PATH`, global npm (`npm list -g --depth=0`), or local `node_modules/.bin`.
  - Python `playwright`: `ModuleNotFoundError: No module named 'playwright'`.
- Cached Playwright installation (verified present & runnable):
  - Package in npx cache: `/home/thededax/.npm/_npx/e41f203b7505f1fb/node_modules/playwright` (`1.62.1`), binary `/home/thededax/.npm/_npx/e41f203b7505f1fb/node_modules/.bin/playwright` (`Version 1.62.1`).
  - Note: Running plain `npx playwright --version` failed with `npm error npx canceled due to missing packages and no YES option: ["playwright@1.66.0"]` because `npx` attempts to install latest `1.66.0` instead of reusing the `1.62.1` cache.
  - Pre-installed browser binaries in `~/.cache/ms-playwright/`:
    - `chromium-1234/chrome-linux64/chrome` (`DEPENDENCIES_VALIDATED`, `INSTALLATION_COMPLETE`)
    - `chromium_headless_shell-1234/chrome-headless-shell-linux64`
    - `ffmpeg-1011`
- Headless Playwright verification against `http://localhost:3000`:
  - Executed via `NODE_PATH=/home/thededax/.npm/_npx/e41f203b7505f1fb/node_modules node -e ...` using `chromium.launch({ headless: true })`:
  - `/` (`domcontentloaded`):
    - `320x568`: `{"innerWidth":320,"innerHeight":568,"scrollWidth":320}`
    - `375x812`: `{"innerWidth":375,"innerHeight":812,"scrollWidth":375}`
    - `768x1024`: `{"innerWidth":768,"innerHeight":1024,"scrollWidth":768}`
    - `1440x900`: `{"innerWidth":1440,"innerHeight":900,"scrollWidth":1440}`
  - `/portfolio` (`networkidle`, `pageerror` + console `error` listeners):
    - `320x568`, `375x812`, `768x1024`, `1440x900`: `scrollWidth === innerWidth` for all 4 viewports, `errors=0`.
  - `/services` (`networkidle`, `pageerror` + console `error` listeners):
    - `320x568`, `375x812`, `768x1024`, `1440x900`: `scrollWidth === innerWidth` for all 4 viewports, `errors=0`.
- Chrome DevTools MCP verification:
  - Active and connected to Brave on `127.0.0.1:9222` (`list_pages` returned 16 open tabs including `http://localhost:3000/portfolio` on tab 2).
  - Tested on an isolated background tab (`new_page` with `background: true`, `isolatedContext: "survey-explorer-3"` -> page 17) using `emulate`:
    - `viewport: "320x568x2,mobile,touch"` -> `{"innerWidth":320,"innerHeight":568,"scrollWidth":320}`
    - `viewport: "1440x900x1"` -> `{"innerWidth":1440,"innerHeight":900,"scrollWidth":1425}` (15px scrollbar width in non-overlay desktop mode)
  - Closed page 17 afterwards (`close_page`).

---

## 2. Logic Chain

1. **Why `npm run build` must be sequenced with stopping port 3000**: Because `PID 5339` (`next-server (v14.2.22)`) is running `next start` against `/home/thededax/Documents/parchar india latest/.next` (Observation 1.2), executing `npm run build` while `PID 5339` is alive would overwrite `.next` manifests and static chunks mid-flight. Stopping `PID 5327/5338/5339` first, running `npm run build`, and starting a fresh `next start` avoids serving mismatched chunk hashes.
2. **How port 3000 must be restarted**: Because no daemon/process manager (`pm2`, `systemd`, `supervisor`, `tmux`, `screen`) owns `PID 5327`—it was launched interactively on `/dev/pts/0` under Antigravity `language_server` (`PID 4066`)—any restart from a non-interactive subagent shell must (a) terminate the existing process group (`kill 5339 5338 5327` or `kill -TERM -5327`), (b) run `npm run build`, and (c) launch the new server detached from the subcommand shell (e.g. `nohup npm run start > /tmp/parchar-next-start.log 2>&1 < /dev/null &` or `setsid`) so it persists listening on `:3000`.
3. **Why baseline typecheck/lint are clean**: `npx tsc --noEmit` and `npm run lint` both exited `0` with zero warnings (Observation 1.1), so any future TypeScript or ESLint failures introduced during implementation can be attributed strictly to new/edited code.
4. **Best browser testing strategy**: Even though `playwright` is not in `package.json` or `$PATH`, `playwright@1.62.1` and Chromium `1234` are already cached locally and verified across all 4 required viewports (`320x568`, `375x812`, `768x1024`, `1440x900`) when invoked with `NODE_PATH=/home/thededax/.npm/_npx/e41f203b7505f1fb/node_modules`. Chrome DevTools MCP (`emulate` on an isolated background tab) also works at `320x568`–`1440x900`, though Playwright avoids interfering with the user's open Brave browser session (`16` active tabs). Note that `playwright-1234` Chromium vs system Google Chrome (`159.0.8154.107`) / Brave (`158.1.100.62`) may differ in proprietary H.264/AAC `.mov` codec support—if `.mov` playback in Playwright Chromium hits `MEDIA_ERR_SRC_NOT_SUPPORTED`, test with `channel: 'chrome'` (`/usr/bin/google-chrome`) or Brave via Chrome DevTools MCP as well as verifying the required codec/Drive fallback.

---

## 3. Caveats

- `npm run build` was intentionally NOT run to preserve the live `.next` directory on port 3000; therefore, baseline `next build` exit status was not empirically tested in this survey (only `tsc` and `lint` were executed).
- Headless Chromium (`chromium-1234` bundled by Playwright) typically lacks proprietary H.264/AAC codecs compared to `/usr/bin/google-chrome` (`159.0.8154.107`) and `/usr/bin/brave-browser` (`158.1.100.62`). Video `.mov`/`.mp4` codec playback testing after implementation should check both headless Playwright Chromium and Chrome/Brave (`executablePath: '/usr/bin/google-chrome'` or Chrome DevTools MCP).
- Because the user already has 16 tabs open in Brave on `127.0.0.1:9222`, any Chrome DevTools MCP checks should always create an `isolatedContext` background tab and close it afterward (never `resize_page` on user tabs; use `emulate` with `viewport`).
- Plain `npx playwright` will try to download `playwright@1.66.0` and fail offline/non-interactively unless `NODE_PATH=/home/thededax/.npm/_npx/e41f203b7505f1fb/node_modules` or the cached `.bin/playwright` path is used (or `playwright` is invoked via `npx --yes playwright@1.62.1`).

---

## 4. Conclusion

1. **Baseline Quality Gate**: `npx tsc --noEmit` and `npm run lint` both pass with exit `0` and zero warnings.
2. **Safe Build & Restart Procedure for Port 3000**:
   - Inspect/stop the existing unmanaged PTY-bound server (`PID 5327` `npm run start` -> `5338` `sh -c next start` -> `5339` `next-server (v14.2.22)` on `/dev/pts/0`), e.g.:
     ```bash
     kill 5339 5338 5327
     ```
     (confirm port `3000` is free via `ss -tulpn | grep 3000`).
   - Run `npm run build` in `/home/thededax/Documents/parchar india latest`.
   - Start a fresh detached production server:
     ```bash
     nohup npm run start > /tmp/parchar-next-start.log 2>&1 < /dev/null &
     ```
     (or run `npm run start` via the background/daemon command runner with `IsDaemon: true`) and verify HTTP `200` on `/`, `/portfolio`, and `/services`.
3. **Browser & Media Tooling Ready for Verification**:
   - **Headless Playwright (recommended for automated 4-viewport & interaction checks)**: `NODE_PATH=/home/thededax/.npm/_npx/e41f203b7505f1fb/node_modules node <script.js>` (Playwright `1.62.1` + Chromium `1234`, plus optional `executablePath: '/usr/bin/google-chrome'` for H.264/AAC `.mov` testing).
   - **Chrome DevTools MCP**: Connected to Brave (`127.0.0.1:9222`); use `new_page` (`background: true`, `isolatedContext: "..."`) + `emulate` (`viewport: "320x568x2,mobile,touch"`, etc.) + `close_page`.
   - **Media inspection**: `ffmpeg` & `ffprobe` (`7.0.2-static`) available in `/home/thededax/.local/bin/`.

---

## 5. Verification Method

To independently verify every claim in this report:
1. **Toolchain baseline**:
   ```bash
   cd "/home/thededax/Documents/parchar india latest"
   npx tsc --noEmit && npm run lint
   ```
   Expected: both exit `0`, zero ESLint warnings/errors.
2. **Live server process & HTTP status**:
   ```bash
   ss -tulpn | grep 3000
   ps -ef | grep -E "5327|5338|5339" | grep -v grep
   for p in / /portfolio /services; do curl -sS -o /dev/null -w "$p -> %{http_code}\n" "http://localhost:3000$p"; done
   ```
   Expected: `next-server` on `:3000` (PID `5339` until restarted), all three routes return `200`.
3. **Browser tooling & 4-viewport rendering**:
   ```bash
   /home/thededax/.npm/_npx/e41f203b7505f1fb/node_modules/.bin/playwright --version
   ffprobe -version | head -n 2
   google-chrome --version
   ```
   Expected: `Version 1.62.1`, `ffprobe version 7.0.2-static`, `Google Chrome 159.0.8154.107`.
4. **Invalidation conditions**:
   - If the user restarts or closes `/dev/pts/0` in Antigravity, PIDs `5327/5338/5339` will change or port `3000` will stop listening.
   - If `~/.npm/_npx/e41f203b7505f1fb` is pruned, `NODE_PATH` to that cache path will fail and `playwright` would need reinstalling.
