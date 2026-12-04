# Phase 2 – Organic SEO Growth & Recruiter Visibility Report
**Website:** `https://aanya-interior-portfolio.vercel.app/`  
**Date:** 04 December 2026  
**Role:** Senior SEO Growth Engineer  
**Target Objective:** Improve organic visibility and recruiter conversion for international interior design and industrial design internship searches.  

---

## 1. Task 1 – Technical Refinements Implemented

Building on the baseline audit in `POST_DEPLOYMENT_SEO_AUDIT.md`, the following technical refinements were implemented without altering visual design or existing portfolio functionality:

1. **Mobile LCP & Responsive Image Optimization:**
   - Removed `initial={{ opacity: 0 }}` from the above-the-fold hero copy and hero portrait container in `components/HeroInteractive.tsx` so the LCP text (`<h1>`) and hero portrait (`aanya-portrait.webp`) paint immediately on initial SSR render without waiting for JavaScript hydration.
   - Added `priority` and `fetchPriority="high"` to the hero portrait using `next/image` (`<Image>`).
   - Enabled Next.js Image Optimization by removing `images: { unoptimized: true }` in `next.config.ts` and migrating `ProjectCard.tsx` and `HeroInteractive.tsx` to `next/image` with responsive `sizes` attributes.
   - Added explicit `width={640}` and `height={460}` + `loading="lazy"` to `components/CertificatesCarousel.tsx` to eliminate `unsized-images`.
2. **Scoped `ProfilePage` & `FAQPage` JSON-LD Placement:**
   - Removed `ProfilePage` and `FAQPage` from `app/layout.tsx` (retaining `Person` and `WebSite` globally).
   - Moved `ProfilePage` and `FAQPage` JSON-LD into `app/page.tsx` so they are emitted exclusively on `/` while `/projects/[slug]` emits `Person`, `WebSite`, `CreativeWork`, and `BreadcrumbList`.
3. **Metadata Title & Description Lengths:**
   - Tightened homepage meta description (`app/layout.tsx`) to **155 characters** for clean SERP display without truncation.
   - Tightened project `metaTitle` (51–58 characters) and `metaDescription` (146–155 characters) across all 6 projects in `data/projects.ts`.
4. **Accessibility Fixes (`95/100` → Target `100/100`):**
   - Fixed `heading-order`: Changed `<h4>` to `<h3>` inside `software-cards-grid` in `app/page.tsx`.
   - Fixed `label-content-name-mismatch`: Removed redundant `aria-label` on `<a className="brand">` in `app/page.tsx` so accessible name matches visible text.
   - Fixed `color-contrast`: Adjusted `--muted` (`#71796f` → `#555d54`) and `--sage` (`#7c9b87` → `#587260`) in `app/globals.css` to meet WCAG 2.1 AA (`>= 4.5:1`) contrast against `#f4f1e9` while preserving the warm beige/sage palette.

---

## 2. Task 2 – Keyword Strategy & Page Mapping (Recruiter & Internship Focus)

| Target Keyword | Search Intent | Assigned Page | Supporting Elements |
| :--- | :--- | :--- | :--- |
| **Interior Design Student Portfolio** | Recruiter / Academic Evaluation | `/` (Homepage) | Hero kicker, B.Des credentials, 6-project showcase |
| **Interior and Spatial Design Portfolio** | Studio & Firm Discovery | `/` & `/#work` | Spatial vs. Furniture category filters, `WebSite` schema |
| **Industrial Design Portfolio** | Product / Furniture Studio Hiring | `/` & `/projects/dining-chair-furniture-design` | 1:1 physical prototyping, joinery, Banasthali Top 20% |
| **Residential Interior Design Projects** | Residential Architecture Studios | `/projects/shulabh-residential-interior-ahmedabad` | Passive cooling, terracotta jaali, Kota stone, CAD plans |
| **Furniture Design Portfolio** | Bespoke & Modular Furniture Studios | `/projects/centre-table-furniture-design` | Space-saving nesting mechanism, tubular steel + timber |
| **Interior Design Internship Portfolio** | Internship Applications (2027) | `/#about` & `/#contact` | Resume PDF download, software stack, workshop certificates |
| **Junior Interior Designer Portfolio** | Entry-Level Studio Recruitment | `/` & `/projects/tide-and-terra-rooftop-cafe-pune` | Hospitality zoning, 3ds Max renders, lighting & materials |

---

## 3. Task 3 – Recruiter-Focused Content Alignment

Every project case study (`data/projects.ts` + `app/projects/[slug]/page.tsx`) explicitly communicates the 8 pillars design directors and recruiters evaluate:
1. **Design Thinking:** Problem briefs and user-centered research (e.g., Bagru construction workers, Banasthali wheelchair users).
2. **Problem-Solving:** Site constraints, 9m setbacks, 1500mm MoHUA turning radii, compact apartment seating.
3. **Space Planning:** Zoned floor plans, circulation separation, indoor-outdoor hospitality flow.
4. **Ergonomics:** Anthropometric clearances, 98°–102° thoracic backrest angles, grab bar heights.
5. **Material Selection:** Terracotta jaali, Kota stone, lime-wash, travertine, teak wood, bent tubular steel.
6. **Technical Drawings:** Dimensioned AutoCAD plans, elevations, longitudinal/cross sections, joinery details.
7. **3D Visualization:** 3ds Max and SketchUp spatial renders and studio suite views.
8. **Design Process:** Structured *Observe → Imagine → Resolve* workflow from sketches and 1:1 prototypes to final presentation.

---

## 4. Task 4 – External Authority & Portfolio Distribution Plan (Zero Spam)

To build genuine referring domains and recruiter discovery without fake backlinks or spam directories:

| Platform | Strategic Action | Target Link Destination | Cadence |
| :--- | :--- | :--- | :--- |
| **LinkedIn** | Update headline to *"Interior & Industrial Design Student \| Spatial Planning, Ergonomics, AutoCAD, 3ds Max \| Seeking 2027 Internships"*; pin portfolio in **Featured** and **Contact Info**. | `https://aanya-interior-portfolio.vercel.app/` | Week 1 |
| **Behance** | Publish 6 individual project case-study boards (cover render + process + CAD drawings) with a direct *"Full Technical Case Study"* link in each description. | `/projects/[slug]` (1-to-1 per project) | Weeks 2–4 |
| **Coroflot** | Create an Industrial & Furniture Design profile showcasing *Dining Chair* (1:1 prototype) and *Centre Table*, linking to the portfolio. | `/projects/dining-chair-furniture-design` & `/` | Week 3 |
| **Pinterest** | Create boards (*Sustainable Spatial Design*, *Ergonomic Furniture Prototypes*, *3D Hospitality Interiors*) pinning renders with alt text & canonical project URLs. | Individual `/projects/[slug]` URLs | Weeks 2–6 |
| **Design Communities** | Share documented case studies (e.g., MoHUA barrier-free toilet audit, Bagru modular shelter) on **Archinect**, **Core77** student forums, and **Banasthali Design alumni** showcases. | `/projects/universal-toilet-accessible-design` & `/projects/workers-module-bagru` | Weeks 4–8 |

---

## 5. Task 5 – 90-Day SEO Tracking Dashboard & Baselines

**Baseline Recorded (04 December 2026):**
* **Desktop Lighthouse:** Performance `99` | Accessibility `95` | Best Practices `100` | SEO `100` | LCP `0.8 s` | CLS `0`
* **Mobile Lighthouse (Pre-Fix):** Performance `89` | Accessibility `95` | Best Practices `100` | SEO `100` | LCP `3.4 s` | CLS `0`
* **Indexed Pages (GSC):** Pending initial GSC sitemap submission (`sitemap.xml` without leading `/`) & URL Inspection.

| Metric | Data Source | Day 1 Baseline | Day 30 Target | Day 60 Target | Day 90 Target |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Indexed Pages** | GSC → Pages | Pending GSC submit | 7 / 7 | 7 / 7 | 7 / 7 |
| **Search Impressions** | GSC → Performance | 0 | 200–400 | 800–1,500 | 2,500–4,000 |
| **Organic Clicks** | GSC → Performance | 0 | 15–30 | 60–120 | 180–300 |
| **Average Position** | GSC → Performance | N/A | Track baseline | Top 20 (long-tail) | Top 10 (niche queries) |
| **Branded Search Queries** | GSC (`"Aanya Jain"`) | 0 | Tracked | Top 3 | #1 |
| **Non-Branded Search Queries** | GSC (excluding `"Aanya"`) | 0 | 5+ queries | 20+ queries | 40+ queries |
| **Referring Domains** | GSC → Links / Ahrefs | 0–1 (Heyzine) | 3–4 (LinkedIn, Behance, Bing) | 5–7 (+Coroflot, Pinterest) | 8–10 (+Communities) |
| **Recruiter Contact Conversions** | GA4 (`mailto:`, `tel:`, Resume PDF clicks) | Baseline | Tracked via GA4 | 10+ resume/contact actions | 25+ actions |

*(Note: Targets represent realistic operational milestones for monitoring rather than guaranteed Google ranking promises.)*
