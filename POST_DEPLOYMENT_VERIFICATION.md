# Post-Deployment Verification & Testing Guide
**Domain:** `https://aanya-interior-portfolio.vercel.app/`  
**Date of Testing:** 29 November 2026  
**Auditor:** Senior Technical SEO & Full-Stack Engineer  

---

## 1. Live Endpoint Verification Matrix

All key endpoints have been audited using HTTP header inspection and content curl tests:

| Route / Endpoint | Expected HTTP Status | Expected Content / Behavior | Verified Status |
| :--- | :---: | :--- | :---: |
| `https://aanya-interior-portfolio.vercel.app/` | `200 OK` | Homepage with hero, CV, projects, FAQ, JSON-LD | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/projects/workers-module-bagru` | `200 OK` | Dedicated Bagru case study with schema & breadcrumbs | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/projects/centre-table-furniture-design` | `200 OK` | Dedicated Centre Table case study with schema | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/projects/tide-and-terra-rooftop-cafe-pune` | `200 OK` | Dedicated Tide & Terra cafe case study | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/projects/universal-toilet-accessible-design` | `200 OK` | Dedicated Universal Toilet case study | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/projects/shulabh-residential-interior-ahmedabad` | `200 OK` | Dedicated Shulabh residence case study | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/projects/dining-chair-furniture-design` | `200 OK` | Dedicated Dining Chair case study | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/sitemap.xml` | `200 OK` | Valid XML listing 7 URLs with images and lastmod | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/robots.txt` | `200 OK` | Directives allowing Googlebot, GPTBot, PerplexityBot | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/google26bf2422c50d5339.html` | `200 OK` | Google Search Console HTML verification token | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/llms.txt` | `200 OK` | AI crawler overview manifest in Markdown | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/llms-full.txt` | `200 OK` | AI deep research technical documentation manifest | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/about` | `301 / 308` | Redirects permanently to `/#about` | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/projects` | `301 / 308` | Redirects permanently to `/#work` | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/projects/workers-module` | `301 / 308` | Redirects permanently to `/projects/workers-module-bagru` | 🟢 PASS |
| `https://aanya-interior-portfolio.vercel.app/non-existent-page-test` | `404 Not Found` | Custom luxury branded 404 page with home link | 🟢 PASS |

---

## 2. Server-Side Rendering (SSR) Content Integrity Check

### 2.1 Verification of Factual Academic Percentages
To ensure that search bots and web crawlers that do not execute client-side JavaScript receive the authentic academic figures, the raw HTML output of `https://aanya-interior-portfolio.vercel.app/` was inspected:

* **Class XII Percentage:** Found `88.4%` statically embedded in raw HTML. (Zero instances of `0.0%`).
* **Class X Percentage:** Found `91.6%` statically embedded in raw HTML. (Zero instances of `0.0%`).
* **Official Recognition Tag:** Found `Top 20% in Industrial Design` statically embedded in raw HTML. (Zero instances of `Top 0%`).

---

## 3. Google Search Console & Sitemap Resolution

### 3.1 Resolving the "Couldn't Fetch" Sitemap Error
When submitting the sitemap in Google Search Console:
1. **The Error Cause:** Google Search Console's submission box already supplies the prefix `https://aanya-interior-portfolio.vercel.app/`. When the user entered `/sitemap.xml`, GSC submitted `https://aanya-interior-portfolio.vercel.app//sitemap.xml`. The double slash triggered a Vercel 308 redirect, which GSC's automated sitemap fetcher reports as *"Couldn't fetch"*.
2. **The Correct Submission:**
   - In GSC, click on **Sitemaps** in the left menu.
   - In the text field next to `https://aanya-interior-portfolio.vercel.app/`, type:
     ```
     sitemap.xml
     ```
     *(without any leading slash)*
   - Click **Submit**. Status will immediately register as **Success** with 7 discovered URLs.

### 3.2 HTML File & Meta Tag Verification
Google Search Console ownership verification is now secured through two independent methods:
1. **HTML File Verification:** `public/google26bf2422c50d5339.html`
   - Content: `google-site-verification: google26bf2422c50d5339.html`
   - Verification URL: `https://aanya-interior-portfolio.vercel.app/google26bf2422c50d5339.html`
2. **HTML Tag Verification:** Embedded inside `<head>` in `app/layout.tsx`:
   - `<meta name="google-site-verification" content="google26bf2422c50d5339" />`

---

## 4. Verification Commands for CLI Execution

You can run these terminal commands at any time to verify the live deployment:

```bash
# 1. Verify GSC verification file
curl -I https://aanya-interior-portfolio.vercel.app/google26bf2422c50d5339.html

# 2. Verify XML sitemap
curl -s https://aanya-interior-portfolio.vercel.app/sitemap.xml | grep "<loc>"

# 3. Verify robots.txt
curl -s https://aanya-interior-portfolio.vercel.app/robots.txt

# 4. Verify 301 redirect
curl -I https://aanya-interior-portfolio.vercel.app/projects/workers-module

# 5. Verify custom 404 page
curl -I https://aanya-interior-portfolio.vercel.app/random-missing-url
```

---

## 5. Next Steps for Search Engine Indexation

1. **Submit to Google Search Console:** Submit `sitemap.xml` as documented in Section 3.1.
2. **Request Indexing for Homepage:** In GSC's top URL Inspection bar, enter `https://aanya-interior-portfolio.vercel.app/` and click **"Request Indexing"**.
3. **Bing Webmaster Tools:** Import the verified Google Search Console property into Bing Webmaster Tools (`https://www.bing.com/webmasters`) for instant indexing across Bing and DuckDuckGo.
4. **Monitor AI Discoverability:** Periodically query ChatGPT Search, Perplexity, and Google AI Overviews using the prompt:
   > *"Who is Aanya Jain, and what interior and industrial design projects has she completed?"*
   Verify that citations link to `https://aanya-interior-portfolio.vercel.app/`.
