# Post-Deployment Technical SEO Audit
**Website:** `https://aanya-interior-portfolio.vercel.app/`  
**Audit Date:** 04 December 2026  
**Auditor:** Senior Technical SEO Auditor  
**Scope:** Live production verification across Homepage, 6 Project Case Studies, `robots.txt`, `sitemap.xml`, `llms.txt`, Redirects, JSON-LD, GA4 Configuration, and Lighthouse (Mobile & Desktop)  

---

## 1. Executive Summary

A post-deployment technical SEO audit was executed directly against the live production site on Vercel (`https://aanya-interior-portfolio.vercel.app/`).  

**Overall Verdict:** The technical SEO foundation is **strong and crawl-ready** (`SEO: 100/100` on both Mobile and Desktop Lighthouse, `0` accidental `noindex` directives, `0` missing image `alt` attributes, valid XML sitemap with 7 canonical URLs, and working 308 redirects).  
* **Critical Issues:** `0`
* **High Issues:** `0`
* **Medium Issues:** `4` (`llms.txt` missing Markdown links — **fixed in this audit**; `ProfilePage`/`FAQPage` JSON-LD inherited on project subpages; Mobile LCP `3.4 s` due to unoptimized/unsized images; Google Search Console indexing not yet confirmed in Search Console)
* **Low Issues:** `3` (Minor heading order & contrast/label accessibility flags in Lighthouse; meta description/title lengths slightly exceeding 160/65 chars on some pages; `bf-cache` restoration warning)

> **Important Note on Google Indexing:** No claim of Google indexing is made here. Authoritative indexing status requires checking **Google Search Console → Pages / URL Inspection** after submitting `sitemap.xml` (without a leading slash).

---

## 2. Live URL, HTTP Status, Canonical & HTML Tag Inspection

All 7 canonical pages were fetched live via HTTP GET and parsed:

| URL | HTTP Status | `X-Robots-Tag` / `<meta name="robots">` | Canonical URL | `<title>` (Chars) | `<meta name="description">` (Chars) | `<h1>` Count & Text | Images / Missing `alt` |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| `/` | `200` | `none` / `index, follow` | `https://aanya-interior-portfolio.vercel.app` | `Aanya Jain \| Interior & Industrial Design Portfolio` (55) | 192 raw (187 decoded) | `1` — `Thoughtful spaces.Meaningful living.` | `10` / `0` |
| `/projects/workers-module-bagru` | `200` | `none` / `index, follow` | `https://aanya-interior-portfolio.vercel.app/projects/workers-module-bagru` | 66 chars | 163 chars | `1` — `Worker’s Module` | `3` / `0` |
| `/projects/centre-table-furniture-design` | `200` | `none` / `index, follow` | `https://aanya-interior-portfolio.vercel.app/projects/centre-table-furniture-design` | 74 chars | 153 chars | `1` — `Centre Table` | `3` / `0` |
| `/projects/tide-and-terra-rooftop-cafe-pune` | `200` | `none` / `index, follow` | `https://aanya-interior-portfolio.vercel.app/projects/tide-and-terra-rooftop-cafe-pune` | 76 chars | 159 chars | `1` — `Tide & Terra` | `3` / `0` |
| `/projects/universal-toilet-accessible-design` | `200` | `none` / `index, follow` | `https://aanya-interior-portfolio.vercel.app/projects/universal-toilet-accessible-design` | 62 chars | 171 chars | `1` — `Universal Toilet` | `3` / `0` |
| `/projects/shulabh-residential-interior-ahmedabad` | `200` | `none` / `index, follow` | `https://aanya-interior-portfolio.vercel.app/projects/shulabh-residential-interior-ahmedabad` | 80 chars | 153 chars | `1` — `Shulabh` | `3` / `0` |
| `/projects/dining-chair-furniture-design` | `200` | `none` / `index, follow` | `https://aanya-interior-portfolio.vercel.app/projects/dining-chair-furniture-design` | 63 chars | 183 raw (178 decoded) | `1` — `Dining Chair` | `3` / `0` |

### Observations:
* **No accidental `noindex` or `nofollow`:** Every page returns `index, follow` with no `X-Robots-Tag` block.
* **Single `<h1>` per page:** Every page has exactly one descriptive `<h1>`.
* **Image `alt` text:** `0` images across all 7 live HTML responses have empty or missing `alt` attributes.

---

## 3. `robots.txt` & `sitemap.xml` Verification

### 3.1 `robots.txt` (`https://aanya-interior-portfolio.vercel.app/robots.txt`)
* Returns `200 OK` with `Allow: /` for `*`, `Googlebot`, `Googlebot-Image`, `Bingbot`, `Applebot`, `PerplexityBot`, `ClaudeBot`, and `GPTBot`.
* `Disallow: /_next/` and `Disallow: /private/`.
* Declares `Sitemap: https://aanya-interior-portfolio.vercel.app/sitemap.xml`.

### 3.2 `sitemap.xml` (`https://aanya-interior-portfolio.vercel.app/sitemap.xml`)
* Valid XML containing **exactly the 7 intended canonical URLs** (`/` + 6 `/projects/[slug]` pages) with `<image:image>` entries, `<lastmod>`, `<changefreq>`, and `<priority>`.
* Contains zero duplicate, non-canonical, or redirected URLs.

---

## 4. Redirects & 404 Handling Verification

All configured redirects in `next.config.ts` and custom 404 handling were tested live via `HEAD` requests:

| Request Path | Observed HTTP Code | Observed `Location` Header | Status |
| :--- | :---: | :--- | :---: |
| `/about` | `308` | `/#about` | Pass |
| `/projects` | `308` | `/#work` | Pass |
| `/skills` | `308` | `/#skills` | Pass |
| `/certifications` | `308` | `/#certifications` | Pass |
| `/portfolio` | `308` | `/#archive` | Pass |
| `/contact` | `308` | `/#contact` | Pass |
| `/projects/workers-module` | `308` | `/projects/workers-module-bagru` | Pass |
| `/projects/centre-table` | `308` | `/projects/centre-table-furniture-design` | Pass |
| `/projects/tide-and-terra` | `308` | `/projects/tide-and-terra-rooftop-cafe-pune` | Pass |
| `/projects/universal-toilet` | `308` | `/projects/universal-toilet-accessible-design` | Pass |
| `/projects/shulabh` | `308` | `/projects/shulabh-residential-interior-ahmedabad` | Pass |
| `/projects/dining-chair` | `308` | `/projects/dining-chair-furniture-design` | Pass |
| `/non-existent-404-check` | `404` | — | Pass |

---

## 5. Structured Data (JSON-LD) & GA4 Verification

### 5.1 JSON-LD Inspection
* **Homepage (`/`):** Emits `Person`, `WebSite`, `ProfilePage`, `FAQPage`.
* **Project Pages (`/projects/[slug]`):** Emit `CreativeWork` and `BreadcrumbList`, plus the inherited `Person`, `WebSite`, `ProfilePage`, and `FAQPage` from `app/layout.tsx`.
* No `LocalBusiness`, `ProfessionalService`, or fabricated rating schemas are present.

### 5.2 GA4 Configuration Verification
* Verified in `app/layout.tsx`: GA4 loads via `next/script` (`strategy="afterInteractive"`) only when `process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID` is defined in the environment.
* **No secrets or environment variables are exposed in source code or client bundles** when unset. Currently `NEXT_PUBLIC_GA_MEASUREMENT_ID` is not set in production (optional until you add a `G-XXXXXXXXXX` Measurement ID in Vercel Environment Variables).

---

## 6. Lighthouse Performance & Core Web Vitals (Observed Live Metrics)

Executed via headless Chrome Lighthouse CLI against `https://aanya-interior-portfolio.vercel.app/` on 04 December 2026:

| Category / Metric | Mobile (Observed) | Desktop (Observed) |
| :--- | :---: | :---: |
| **Performance** | **89 / 100** | **99 / 100** |
| **Accessibility** | **95 / 100** | **95 / 100** |
| **Best Practices** | **100 / 100** | **100 / 100** |
| **SEO** | **100 / 100** | **100 / 100** |
| **First Contentful Paint (FCP)** | `1.6 s` | `0.5 s` |
| **Largest Contentful Paint (LCP)** | `3.4 s` | `0.8 s` |
| **Total Blocking Time (TBT)** | `80 ms` | `0 ms` |
| **Cumulative Layout Shift (CLS)** | `0` | `0` |
| **Speed Index** | `3.2 s` | `0.8 s` |
| **Time to Interactive (TTI)** | `3.5 s` | `0.8 s` |

---

## 7. Content Quality Check (Duplicate, Thin, or Misleading Content)

* **Duplicate Content:** None detected across the 7 canonical URLs. Each project case study has unique titles, descriptions, briefs, dimensions, materials, and drawings.
* **Thin Content:** None. Every case study contains structured multi-section documentation (research, objectives, design development, materials, deliverables, and learning outcomes).
* **Misleading Claims:** None. Aanya is accurately presented as a 7th-semester B.Des Industrial Design student at Banasthali Vidyapith (Batch 2023–2027), with no fabricated studio addresses or commercial claims.

---

## 8. Prioritized Issue Register (Critical / High / Medium / Low)

| Severity | Issue | Evidence / Impact | Status & Recommended Action |
| :---: | :--- | :--- | :--- |
| **Medium** | **`llms.txt` lacked Markdown links (PageSpeed Insights Agentic Browsing failure)** | PageSpeed Insights reported: *"llms.txt does not follow recommendations — File does not appear to contain any links."* | **Fixed in this audit:** Updated `public/llms.txt` to use standard Markdown links `[Title](url)` for all 6 projects, resume PDF, sitemap, and social links. |
| **Medium** | **Mobile LCP is `3.4 s` (`Performance: 89/100`)** | Lighthouse Mobile flagged `unsized-images`, `uses-responsive-images` (~347 KiB potential savings), `offscreen-images` (~104 KiB), and `modern-image-formats` (~67 KiB) due to `images: { unoptimized: true }` in `next.config.ts`. | **Open (Optimization):** Add explicit `width`/`height` attributes on `<img>` tags and generate mobile-sized WebP variants (or enable Next.js Image Optimization) in a future performance pass. |
| **Medium** | **`ProfilePage` & `FAQPage` JSON-LD emitted on project subpages** | `app/layout.tsx` injects `ProfilePage` and `FAQPage` globally, so `/projects/[slug]` pages also emit `FAQPage` even though the FAQ section is only on `/`. | **Open (Low-Risk Cleanup):** Scope `ProfilePage` and `FAQPage` JSON-LD exclusively to the homepage (`/`), leaving `Person` and `WebSite` global. |
| **Medium** | **Google Search Console indexing unconfirmed** | `site:aanya-interior-portfolio.vercel.app` is not yet confirmed indexed; GSC sitemap submission and URL Inspection must be completed in Search Console. | **Pending User Action:** Submit `sitemap.xml` (no leading `/`) in GSC and click **Request Indexing** on `/` and all 6 `/projects/...` URLs. |
| **Low** | **Accessibility minor flags (`95/100`)** | Lighthouse flagged `heading-order`, `color-contrast`, and `label-content-name-mismatch` on select elements. | **Open:** Audit heading levels (`h2`→`h3`), muted text contrast, and `aria-label` vs visible link text alignment. |
| **Low** | **Meta description & title truncation on some pages** | Homepage description is 187 chars; some project titles are 66–80 chars (above ~160 / ~65 char SERP display thresholds). | **Open:** Optionally tighten descriptions to ≤155 chars and titles to ≤60 chars if SERP truncation is observed in GSC. |
| **Low** | **Back/forward cache (`bf-cache`) restoration warning** | Lighthouse Mobile noted 1 `bf-cache` failure reason. | **Open:** Minor impact; review unload/cache headers if optimizing for instant back-button navigation. |
