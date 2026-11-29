# 90-Day Keyword Ranking & Search Visibility Roadmap
**Target Entity:** Aanya Jain | Interior & Industrial Design Portfolio  
**Canonical Domain:** `https://aanya-interior-portfolio.vercel.app/`  
**Execution Window:** Day 1 to Day 90 (Q1–Q2 2027)  
**Primary Objective:** Secure top 5 Google rankings for Tier 1 long-tail student & project keywords, establish prominent citations across Google AI Overviews and Perplexity, and capture inbound design studio internship inquiries.  

---

## 1. 90-Day Execution Timeline & Strategic Milestones

```mermaid
gantt
    title 90-Day Search & Discoverability Execution Roadmap
    dateFormat  YYYY-MM-DD
    section Phase 1 (Days 1-30)
    GSC Sitemap Submission & Index Request    :done, 2026-11-29, 7d
    Verify SSR 0% Bug Elimination             :done, 2026-11-29, 3d
    On-Page Tier 1 Keyword Implementation      :done, 2026-11-30, 10d
    First GSC Impression Baseline             :active, 2026-12-05, 15d
    section Phase 2 (Days 31-60)
    Internal Link Siloing & Semantic Anchors  :2026-12-20, 20d
    Bing Webmaster Tools Verification         :2026-12-25, 10d
    LinkedIn & Behance Authority Bridging     :2027-01-05, 20d
    First Page 1 Rankings for Long-Tail       :2027-01-15, 15d
    section Phase 3 (Days 61-90)
    Perplexity & ChatGPT Search Auditing      :2027-01-25, 20d
    Project 3D Render Image Indexing Audit    :2027-02-05, 15d
    Recruiter Inbound Inquiry Conversion      :2027-02-15, 20d
```

---

## 2. Phase-by-Phase Action Plan

### Phase 1: Days 1–30 — Technical Indexing & Tier 1 Keyword Absorption
* **Milestone Goal:** Ensure 100% of the 7 static routes are indexed by Googlebot, verified in Google Search Console, and capturing initial impressions.

1. **Day 1–3:**
   - Submit `sitemap.xml` directly in Google Search Console (without leading slash).
   - Use GSC URL Inspection to request immediate indexing for the homepage (`https://aanya-interior-portfolio.vercel.app/`).
   - Validate live HTTP 200 responses on all 6 project case studies and `google26bf2422c50d5339.html`.
2. **Day 4–10:**
   - Verify on-page keyword integration across `<title>`, `<meta description>`, `<h1>`, and image alt tags.
   - Confirm raw SSR HTML does not output `0.0%` or `Top 0%` by inspecting live curl outputs.
3. **Day 11–20:**
   - Monitor Google Search Console "Pages" report for index status confirmation (*Indexed, not submitted in sitemap* $\rightarrow$ *Submitted and indexed*).
   - Verify Googlebot smartphone crawl frequency.
4. **Day 21–30:**
   - Establish baseline metrics in GSC: total impressions, average CTR, top 10 appearing search queries.
   - Verify that `/llms.txt` and `/llms-full.txt` are accessible to AI bots (`GPTBot`, `PerplexityBot`).

### Phase 2: Days 31–60 — Entity Disambiguation & Authority Bridging
* **Milestone Goal:** Rank in the top 10 for low-competition branded and academic terms (`interior design student portfolio india`, `banasthali design student`, `space saving furniture design portfolio`).

1. **Day 31–40:**
   - Connect verified external channels to reinforce Google Knowledge Graph entity linking:
     - Update LinkedIn profile (`Featured` section) with a direct hyperlink to `https://aanya-interior-portfolio.vercel.app/`.
     - Link personal Behance projects to the corresponding `/projects/[slug]` case study URLs.
     - Ensure Heyzine flipbook description features the canonical live portfolio URL.
2. **Day 41–50:**
   - Review GSC "Search Results" queries report. Identify emerging keywords in positions 11–30.
   - Fine-tune secondary heading copy (`<h2>`, `<h3>`) in case study pages to target those emerging queries.
3. **Day 51–60:**
   - Set up Bing Webmaster Tools by importing verified Google Search Console credentials.
   - Verify image search indexing for 3D renders on Google Images (`site:aanya-interior-portfolio.vercel.app`).

### Phase 3: Days 61–90 — AI Answer Engine Domination & Conversion Tracking
* **Milestone Goal:** Secure verified direct citations in Google AI Overviews, Perplexity, and ChatGPT Search; convert traffic into design internship interview invitations.

1. **Day 61–70:**
   - Conduct conversational search prompts across Google AI Overviews, ChatGPT Search, and Perplexity AI:
     - *"Who is Aanya Jain, and what design projects has she completed?"*
     - *"Show me an interior design student portfolio in India focusing on sustainable housing."*
     - *"Who designed the Worker's Module in Bagru?"*
   - Verify that AI models quote the portfolio, Banasthali Vidyapith affiliation, and top 20% recognition.
2. **Day 71–80:**
   - Track inbound contact clicks on `aanyachandoriya2@gmail.com` and phone link `+91 7454876841`.
   - Track PDF resume download frequency via Google Analytics / Vercel Web Analytics.
3. **Day 81–90:**
   - Perform full Q1 SEO review comparing Day 1 baseline vs. Day 90 performance.
   - Document ranking positions for all 15 low-competition target keywords.
   - Refine design case study texts based on real recruiter search terms captured in GSC.

---

## 3. Measurable Key Performance Indicators (KPIs)

| Metric | Day 1 Baseline | Day 30 Target | Day 60 Target | Day 90 Target |
| :--- | :---: | :---: | :---: | :---: |
| **Indexed Pages (GSC)** | 1–2 pages | 7/7 pages (100%) | 7/7 pages | 7/7 pages |
| **Total Monthly Impressions** | 0–20 | 250–500 | 1,000–2,000 | 3,500–5,000+ |
| **Organic Monthly Clicks** | 0 | 15–30 | 75–150 | 250–400+ |
| **Top 10 Ranked Keywords** | 0 | 3–5 | 8–12 | 15+ |
| **AI Overview / Perplexity Citations** | Unindexed | Emerging | Stable Entity Node | Primary Citation |
| **Resume PDF Downloads** | Baseline | 10+ | 30+ | 75+ |

---

## 4. Weekly Monitoring Routine for Ongoing Health

* **Every Monday (10 mins):** Check Google Search Console -> **Performance** -> Filter by Last 7 Days. Note rising queries and click-through rates.
* **Every 1st of the Month (20 mins):** Run a live curl test to verify HTTP 200 status on all 6 project case studies, XML sitemap, and GSC verification files.
* **Quarterly (30 mins):** Update case study text with any newly won student design awards, completed semester workshops, or newly published academic recognition.
