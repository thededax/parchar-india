# Dispatch — Worker M4 (Build, Live Server Launch & Tiers 1–4 E2E Pass)
Assigned by: teamwork_preview_orchestrator_1 (`a049e374-9994-4154-a1a4-03813c1880b0`)
Date: 2026-12-16T15:54:00Z
Scope: Build verification (`tsc`, `lint`, `build`), detached `next start` on `http://localhost:3000`, and 100% pass on `node tests/e2e/run-all.mjs` (Tiers 1–4).

## 2026-12-16T15:53:26Z
Objective (Milestone M4 — Phase 1: Clean Build, Live `:3000` Production Server & 100% Tiers 1–4 E2E Pass):
1. Check if anything is listening on port `3000` (`ss -tulpn | grep 3000`). If any stale Next server is running on `:3000`, stop it cleanly first.
2. Run full static & build verification in `/home/thededax/Documents/parchar india latest`:
   - `npx tsc --noEmit` (must exit 0)
   - `npm run lint` (must exit 0 with zero errors or ESLint warnings)
   - `npm run build` (must exit 0)
3. Start the production Next.js server detached on `http://localhost:3000` and keep it running after subagent exits.
4. Run `node tests/e2e/run-all.mjs` until 24/24 pass with exit code `0`.
5. Confirm final live server health (`ss -tulpn | grep 3000`, PID, HTTP 200 on `/`, `/portfolio`, `/services`).
