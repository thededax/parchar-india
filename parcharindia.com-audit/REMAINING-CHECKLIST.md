# Remaining Hosting, Contact Backend & Off-Site Checklist — `parcharindia.com`

**Companion to:** `parcharindia.com-audit/ACTION-PLAN.md` and `parcharindia.com-audit/fixes/README.md`  
**Status:** Codebase Quick Wins (canonical domain, metadata/titles `<= 60` chars, `public/llms.txt`, Organization JSON-LD, and safe client-side contact form hardening) are handled in the repository. The items below require **Hostinger hosting/CDN configuration**, **server-side backend wiring**, **client-confirmed business inputs (`TO CONFIRM`)**, or **external account setup** before deployment is complete.

---

## 1. Contact Form Backend Migration (Netlify Forms -> Hostinger)

### Current State & Why Migration Is Required
- `app/contact/ContactPageClient.tsx` currently posts `application/x-www-form-urlencoded` data to `POST /__forms.html` with `data-netlify="true"` and `netlify-honeypot="bot-field"`, paired with the static registration stub `public/__forms.html`.
- `parcharindia.com` is hosted behind Hostinger CDN (`88.222.243.68`), where Netlify's edge form processor does not exist. On Hostinger, `POST /__forms.html` either fails with `405`/`403` (triggering the WhatsApp/email fallback notice) or returns static HTML without delivering the lead.
- `public/__forms.html` and the `/__forms.html` POST behavior have been intentionally preserved until a real Hostinger endpoint is provisioned and verified.

### Implementation Options

#### Option A — Recommended: Next.js Node/SSR Route Handler (`app/api/contact/route.ts`)
Use this option when Hostinger is running Next.js in Node/SSR mode (matching `next.config.mjs`, which does not set `output: 'export'`).

- [ ] **Create `app/api/contact/route.ts`** (`export const runtime = 'nodejs'`):
  - Parse JSON body (`name`, `contact`, `business`, `service`, `message`, `consent`, `botField`).
  - Reject bot submissions silently or with `400` if `botField` is non-empty.
  - Enforce server-side validation matching the client rules (`name.trim().length >= 2`, valid email or 7–15 digit phone, `message.trim().length >= 5`, `consent === true`).
  - Apply basic rate limiting (e.g., per-IP sliding window or Hostinger/edge rate-limit rules) to prevent spam abuse.
  - Record **DPDP Act 2023 consent metadata** in the forwarded lead/audit log: UTC timestamp, `consent: true`, policy version/date (`LEGAL_CONFIG.policyLastUpdated`), and submitted service category.
  - Dispatch the inquiry to the studio inbox (`hello@parcharindia.com`) via Hostinger SMTP (`nodemailer`) or Resend API.
- [ ] **Configure server-only environment variables** in Hostinger hPanel / runtime environment (never prefix with `NEXT_PUBLIC_`, never commit `.env*` files):
  - If using Hostinger SMTP (`nodemailer`): `SMTP_HOST`, `SMTP_PORT` (`465` or `587`), `SMTP_USER`, `SMTP_PASS`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` (`hello@parcharindia.com`).
  - If using Resend: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (verified on `parcharindia.com`), `CONTACT_TO_EMAIL`.
- [ ] **Switch `app/contact/ContactPageClient.tsx`** to `fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(...) })` and remove `data-netlify="true"`, `netlify-honeypot="bot-field"`, and the hidden `form-name` input.
- [ ] **Clean up Netlify stub**: Delete `public/__forms.html` **only after** live Hostinger delivery is verified.

#### Option B — Alternative: Static Export / External Form Endpoint
Use this option only if the site is later deployed as a static export without a Node.js runtime.

- [ ] Provision a verified external form endpoint (e.g., Formspree, Web3Forms, or a separate Hostinger PHP/Node mailer endpoint) and configure it via `NEXT_PUBLIC_CONTACT_ENDPOINT`.
- [ ] Keep honeypot (`bot-field`), server-side validation, and DPDP consent forwarding enabled on the receiving endpoint.
- [ ] Update `app/contact/ContactPageClient.tsx` to post to `process.env.NEXT_PUBLIC_CONTACT_ENDPOINT` and remove `public/__forms.html` once verified.

### Verification Gate (60-Second Live Delivery Test)
- [ ] Submit a real test inquiry from `https://parcharindia.com/contact` and confirm:
  - Browser Network tab shows `HTTP 200` (not `403`, `404`, or `405`).
  - Inquiry email (including name, contact, business, service, message, and DPDP consent timestamp) arrives in `hello@parcharindia.com` within **60 seconds**.
  - Honeypot test (non-empty `bot-field`) does not trigger an inbox email.
  - Zero failed `POST /__forms.html` requests remain in logs.

---

## 2. Hostinger CDN / WAF Edge Configuration (Fix HTTP 403 Bot Challenge)

### Issue Found in Audit
- Live requests to `https://parcharindia.com/` and `https://parcharindia.com/robots.txt` returned **HTTP 403** with `/hcdn-cgi/jschallenge` from Hostinger CDN (`88.222.243.68`) for non-browser HTTP clients.
- This blocks or degrades search crawlers, AI retrieval bots, and social link previewers (WhatsApp, LinkedIn, Facebook, X) when fetching OpenGraph/Twitter cards and sitemaps.

### Action Items
- [ ] Log in to **Hostinger hPanel -> Websites -> Security / CDN / WAF** for `parcharindia.com`.
- [ ] Review Bot Protection / "Under Attack" / JS Challenge rules triggering `/hcdn-cgi/jschallenge`.
- [ ] Relax or allowlist verified crawlers and automated retrieval clients so **search bots** (Googlebot, Bingbot), **AI retrieval bots** (OAI-SearchBot, GPTBot, ClaudeBot, PerplexityBot — as intended by `robots.txt` and `llms.txt`), and **social previewers** (WhatsApp, facebookexternalhit, LinkedInBot, Twitterbot) are **not** challenged with HTTP 403.
- [ ] Ensure static/discovery endpoints (`/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/og-image.png`, `/brand-mark.png`) bypass JS challenges cleanly.

### Verification Checks
- [ ] `curl -sSI https://parcharindia.com/` returns `HTTP/2 200` (no `/hcdn-cgi/jschallenge`, no `403`).
- [ ] `curl -sSI https://parcharindia.com/robots.txt` returns `HTTP/2 200` and body contains `Sitemap: https://parcharindia.com/sitemap.xml`.
- [ ] `curl -sSI https://parcharindia.com/sitemap.xml` and `curl -sSI https://parcharindia.com/llms.txt` both return `HTTP/2 200`.
- [ ] **Google Search Console -> URL Inspection -> Test Live URL** succeeds cleanly for `https://parcharindia.com/`.
- [ ] **WhatsApp / LinkedIn Post Inspector / Facebook Sharing Debugger** renders the `og:title`, `og:description`, and `/og-image.png` preview cleanly.

---

## 3. Single-Hop `301` Redirects (`http://` -> `https://` and `www.` -> Apex)

### Issue Found in Audit
- `http://parcharindia.com/` did not redirect cleanly to `https://parcharindia.com/`, and `www.parcharindia.com` resolved separately in `transport_check.py`.

### Action Items
- [ ] In Hostinger hPanel / edge rules / `.htaccess` (or reverse proxy), enable **Force HTTPS** and canonical domain forwarding so all variants resolve to the apex `https://parcharindia.com` in a **single `301` hop**:
  - `http://parcharindia.com/*` -> `301` -> `https://parcharindia.com/*`
  - `http://www.parcharindia.com/*` -> `301` -> `https://parcharindia.com/*`
  - `https://www.parcharindia.com/*` -> `301` -> `https://parcharindia.com/*`
- [ ] Confirm path and query string are preserved across the redirect (no blanket redirect to `/`).

### Verification Checks
- [ ] `curl -sIL -o /dev/null -w "%{http_code} %{url_effective} %{num_redirects}\n" http://parcharindia.com/` returns `200 https://parcharindia.com/ 1` (single `301` hop).
- [ ] `curl -sIL -o /dev/null -w "%{http_code} %{url_effective} %{num_redirects}\n" https://www.parcharindia.com/about` returns `200 https://parcharindia.com/about 1`.
- [ ] `http://www.parcharindia.com/` redirects to `https://parcharindia.com/` without multi-hop chains (`<= 1`–`2` hops max, ideally 1).

---

## 4. HSTS Prerequisite Gate (`next.config.mjs`)

> **CRITICAL GUARDRAIL:** `Strict-Transport-Security` was intentionally **not** added to `next.config.mjs` yet. Enabling HSTS before `http://` -> `https://` and `www.` -> apex `301` redirects are verified can lock visitors out if any subdomain or HTTP path lacks valid HTTPS.

### Prerequisite Gate (Complete Section 3 First)
- [ ] **Gate 1:** Confirm `http://parcharindia.com/`, `http://www.parcharindia.com/`, and `https://www.parcharindia.com/` all return clean `301` redirects to `https://parcharindia.com/` with valid TLS certificates.
- [ ] **Gate 2:** Only after Gate 1 passes, add the HSTS header in `next.config.mjs` inside `async headers()` under `source: '/(.*)'`:
  ```js
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }
  ```
- [ ] **Gate 3 (Deploy & Verify Live Headers):** Redeploy to Hostinger and inspect live `200 OK` response headers (`curl -sSI https://parcharindia.com/`):
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains` is present.
  - Existing headers from `next.config.mjs` are preserved:
    - `X-Frame-Options: DENY`
    - `X-Content-Type-Options: nosniff`
    - `Referrer-Policy: strict-origin-when-cross-origin`

---

## 5. Off-Site Disambiguation, `TO CONFIRM` Inputs & 30-Day Monitoring

### A. Brand Disambiguation (`parcharindia.com` Bhagalpur vs `parchar.in` Mumbai)
Audit WebSearch grounding showed AI/search results merging **Parchar India (Bhagalpur, Bihar)** with **`parchar.in` (Mumbai)** and detected a `graphy.com` community page in brand searches.

- [ ] **Google Business Profile (Bhagalpur, 812001):**
  - Claim and verify the **Parchar India** Google Business Profile in **Bhagalpur, Bihar 812001** once the exact street/office address is confirmed.
  - Set primary website to `https://parcharindia.com`, phone to `+91 9279483979`, and service areas to `Bhagalpur`, `Bihar`, `India`.
- [ ] **Social Profile NAP & URL Consistency:**
  - Audit Instagram (`https://www.instagram.com/parcharindia`), Facebook (`https://www.facebook.com/parcharindia`), and LinkedIn (`https://www.linkedin.com/company/parcharindia`).
  - Ensure every profile links directly to `https://parcharindia.com` (never `parchar-india.netlify.app`) and explicitly states **Bhagalpur, Bihar, India**.
- [ ] **`graphy.com` Ownership Verification:**
  - Confirm with the client whether the `graphy.com` learning community appearing in brand searches belongs to Parchar India or an unrelated entity.
  - If owned: link it back to `https://parcharindia.com` with Bhagalpur attribution. If unrelated: strengthen Bhagalpur entity signals across GBP, social profiles, and Organization JSON-LD `sameAs` so search engines separate the entities cleanly.

### B. Pending `TO CONFIRM` Client Inputs (Do Not Publish Until Verified)
Keep the following fields omitted from live schema and copy until written confirmation is received from the client:

- [ ] **Exact Street/Office Address & GPS Coordinates (`streetAddress`, `geo`)** in Bhagalpur `812001` (update `BRAND_CONFIG.addressLine`, `LEGAL_CONFIG.registeredAddress`, and `organizationJsonLd` `LocalBusiness.address` / `geo`).
- [ ] **Founder Real Legal Name & Portrait** (`FOUNDER_CONFIG.fullName`, `FOUNDER_CONFIG.portraitSrc` in `constants/siteContent.ts`).
- [ ] **Registered Legal Entity Name** (`Proprietorship` / `LLP` / `Pvt Ltd`, GSTIN/Udyam if applicable) & **Designated Grievance Officer Full Legal Name** under IT Act 2000 & DPDP Act 2023 (`LEGAL_CONFIG` in `constants/siteContent.ts`).
- [ ] **Verified, Permission-Granted Client Testimonials** (`VERIFIED_TESTIMONIALS_CONFIG.testimonials` in `constants/siteContent.ts`).
- [ ] **Audited Performance Stats** (`VERIFIED_METRICS_CONFIG.useVerifiedStats = true` and `verifiedStats` in `constants/siteContent.ts`).

### C. Search Console, Webmaster Tools & 30-Day Recheck Protocol (Target: `2027-01-23`)
- [ ] **Google Search Console:** Verify `https://parcharindia.com` (Domain property), submit `https://parcharindia.com/sitemap.xml`, and confirm zero `parchar-india.netlify.app` canonicals or `403` crawl spikes.
- [ ] **Bing Webmaster Tools & IndexNow:** Verify `https://parcharindia.com` and submit `https://parcharindia.com/sitemap.xml` (feeds Bing & Microsoft Copilot citations).
- [ ] **PageSpeed Insights / CrUX API:** Configure PSI key in `~/.config/claude-seo/` and benchmark mobile/desktop LCP (`<= 2.5s`), INP (`<= 200ms`), and CLS (`<= 0.1`).
- [ ] **Capture `seo-drift` Baseline:** Once live HTTP `200 OK` is confirmed across all routes, record the on-page SEO baseline for future regression checks.
- [ ] **30-Day Grounding & Ranking Recheck (`2027-01-23`):**
  - Re-run the 5-query brand grounding check to confirm **Parchar India (Bhagalpur)** is cleanly separated from **`parchar.in` (Mumbai)**.
  - Re-check non-branded visibility for `digital marketing agency Bhagalpur`, `branding agency Bihar`, and `commercial reels production Bihar`.
