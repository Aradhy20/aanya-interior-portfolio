# On-Page Content & Recruiter Conversion Optimization Report
**Website:** `https://aanya-interior-portfolio.vercel.app/`  
**Date:** 04 December 2026  

---

## 1. Seven-Page On-Page Audit Summary

All 7 indexed URLs were audited for search intent alignment, metadata lengths, heading hierarchy, image alt text, internal linking, and case-study depth:

1. **Titles & Meta Descriptions:**
   - Homepage description tightened to **155 characters** in `app/layout.tsx` to prevent SERP truncation while highlighting spatial planning, ergonomic furniture, CAD drawings, 3D renders, and internship readiness.
   - All 6 project `metaTitle` (51–58 chars) and `metaDescription` (146–155 chars) values tightened in `data/projects.ts`.
2. **Heading Hierarchy (`H1` → `H2` → `H3`):**
   - Every page maintains a single descriptive `<h1>`.
   - Fixed skipped heading level (`<h4>` inside `software-cards-grid` updated to `<h3>` in `app/page.tsx`).
3. **Structured Data Scoping:**
   - `Person` and `WebSite` remain global in `app/layout.tsx`.
   - `ProfilePage` and `FAQPage` moved to `app/page.tsx` so project subpages emit only `Person`, `WebSite`, `CreativeWork`, and `BreadcrumbList`.
4. **Case-Study Depth (All 6 Projects):**
   - Verified that every project in `data/projects.ts` and `app/projects/[slug]/page.tsx` presents genuine documentation for: **Design Problem**, **Research & Site Analysis**, **Ideation & Objectives**, **Concept Development**, **Space Planning / Ergonomics**, **Material Selection**, **Technical Drawings**, **3D Visualization**, and **Learning Outcomes**.

---

## 2. Recruiter Conversion & GA4 Event Tracking

To measure real recruiter engagement beyond pageviews:
- Created `lib/analytics.ts` and `components/TrackedLink.tsx`.
- Wired GA4 custom events across all key conversion points (`HeroInteractive.tsx`, `app/page.tsx`, `MobileMenuDrawer.tsx`, `app/projects/[slug]/page.tsx`):
  - `resume_download` (with `event_label`: `hero`, `header_nav`, `about_cv`, `contact_cta`, `mobile_drawer`, `project_<slug>`)
  - `contact_click` (with `contact_channel`: `email`, `phone`, `portfolio_book`)
- Updated Contact CTA copy in `app/page.tsx` to explicitly state **2027 Interior, Spatial & Industrial Design internship availability (remote, hybrid, or on-site across India and international studios)**.
