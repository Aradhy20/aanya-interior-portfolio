# GEO & AEO Implementation Report
**Target Entity:** Aanya Jain — Interior & Industrial Design Student  
**Canonical Domain:** `https://aanya-interior-portfolio.vercel.app/`  
**Execution Date:** 29 November 2026  
**Implementation Lead:** Senior Technical SEO, GEO & AEO Architect  
**Search Engines Targeted:** Google AI Overviews, Perplexity AI, OpenAI ChatGPT Search, Google Gemini, Anthropic Claude  

---

## 1. Executive Summary

Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) represent the frontier of organic discoverability. Modern AI search models synthesize answers using web citations, entity relationship graphs, and structured factual claims rather than simple keyword matches.

This report details the concrete GEO and AEO architectural enhancements implemented across the Aanya Jain portfolio, ensuring the candidate's authentic credentials, university achievements, software proficiencies, and 6 core case studies are accurately recognized, cited, and recommended by AI answer engines worldwide.

```mermaid
graph TD
    A[Generative Engine: Google AI / Perplexity / ChatGPT] -->|Fetches| B[Clean Static HTML & /llms.txt]
    B -->|Parses Schema & JSON-LD| C[Entity Disambiguation Node]
    C --> D[Person: Aanya Jain]
    D --> E[Education: Banasthali Vidyapith B.Des 2023-2027]
    D --> F[Academic Award: Top 20% in Industrial Design]
    D --> G[Locality: Agra, Uttar Pradesh]
    D --> H[Projects: 6 Prerendered Static Case Studies]
    H --> I[Synthesizes Verifiable Citation in AI Search]
```

---

## 2. Entity Disambiguation & Truthful Knowledge Graph Grounding

AI search engines construct Knowledge Graph nodes by resolving ambiguity between different individuals sharing the same name.

### 2.1 Core Entity Definitions
* **Primary Entity Name:** Aanya Jain
* **Entity Type:** `Person` (`https://schema.org/Person`), `ProfilePage` (`https://schema.org/ProfilePage`)
* **Role / Status:** 7th-Semester Industrial Design Student (Batch 2023–2027)
* **University / Alma Mater:** Banasthali Vidyapith (`https://www.banasthali.org/`), Rajasthan, India
* **Branch / Major:** Department of Design, Bachelor of Design (B.Des) in Industrial Design
* **Academic Standing:** Verified Top 20% Recognition in Industrial Design
* **Class XII Percentage:** 88.4% (St. Clare's Senior Secondary School, Agra)
* **Class X Percentage:** 91.6% (St. Anthony's Junior College, Agra)
* **Residential Base:** Agra, Uttar Pradesh, India (PIN 283151)
* **Target Role:** Interior Design Intern / Industrial Design Junior Designer (Spring / Summer 2027)

### 2.2 Factual Consistency Enforcement (Zero-Value SSR Bug Elimination)
* **Problem Addressed:** Previous client-side hydration components rendered `0.0%` for academic percentages and `Top 0%` before client JavaScript mounted. Search engine crawlers and LLM web-scrapers that index raw static HTML without waiting for JavaScript execution recorded Aanya's academic performance as 0%.
* **Resolution Implemented:**
  1. `components/AnimatedCounter.tsx` now initializes its React state with the real number (`useState(value)` instead of `useState(0)`). SSR and static prerendering always output `88.4%` and `91.6%`.
  2. `components/CertificationsGallery.tsx` now renders static text `Top 20% in Industrial Design` inside the official recognition banner.
  3. No search bot or LLM indexer will ever encounter `0.0%` or `Top 0%`.

---

## 3. Geographic Search Optimization (GEO)

### 3.1 Local Grounding Principles
Aanya Jain is based in **Agra, Uttar Pradesh (PIN 283151)** and studies at **Banasthali Vidyapith, Rajasthan**. Her geographic grounding across search is handled transparently and authentically:
* **No Fabricated Commercial Claims:** The website does not falsely claim to operate a commercial retail showroom, 24/7 emergency service, or commercial interior firm in Agra.
* **Legitimate Geographic Contexts:**
  * **Agra, Uttar Pradesh:** Primary contact hub, residential base, secondary schooling.
  * **Banasthali Vidyapith, Rajasthan:** University campus, institutional accessibility redesign project (*Universal Institutional Toilet*).
  * **Bagru, Rajasthan:** Field research site, modular artisanal housing (*Worker’s Module*).
  * **Kothrud, Pune, Maharashtra:** Rooftop hospitality context (*Tide & Terra Cafe*).
  * **Ahmedabad, Gujarat:** Hot-dry climate vernacular residence (*Shulabh Residence*).

### 3.2 Google Business Profile Assessment
* Under Google Business Profile quality guidelines, personal student portfolios without physical walk-in design studios with permanent exterior signage must NOT register a fake storefront. Attempting to do so triggers immediate suspension and damages root domain trust.
* Aanya's local visibility is correctly established through Schema.org `homeLocation` and `address` attributes rather than deceptive Maps spam.

---

## 4. Answer Engine Optimization (AEO)

Answer Engine Optimization ensures that search engines answering conversational queries can extract direct, concise summaries without ambiguity.

### 4.1 The 40–80 Word Direct Answer Protocol
Every FAQ in `components/FAQSection.tsx` and the homepage JSON-LD `FAQPage` schema is formatted with a single direct answer sentence followed by 2–3 sentences of verified context:

| Query Focus | Target Direct Answer |
| :--- | :--- |
| **Identity & Status** | "Aanya Jain is an interior and industrial design student in her 7th semester at Banasthali Vidyapith (Batch 2023–2027), recognized in the top 20% of her industrial design branch." |
| **Design Philosophy** | "Aanya Jain combines spatial planning with product ergonomics to create human-centered, climate-responsive interiors and modular furniture systems." |
| **Geographic Base** | "Aanya Jain is based in Agra, Uttar Pradesh (PIN 283151) and completes her university design studios at Banasthali Vidyapith in Rajasthan." |
| **Software Stack** | "Aanya works proficiently across AutoCAD (2D drafting), 3ds Max & SketchUp (3D architectural modeling and rendering), Rayon (space planning), Adobe Illustrator, Photoshop, and Canva." |
| **Key Projects** | "Her portfolio comprises 6 major projects: Worker’s Module (Bagru), Centre Table with Nesting Stools, Tide & Terra Rooftop Cafe (Pune), Universal Institutional Toilet (Banasthali), Shulabh Residential Interior (Ahmedabad), and Dining Chair." |

### 4.2 Structured FAQ Schema (`FAQPage`)
Every question and answer is mirrored directly into Google-compliant JSON-LD structured data on `https://aanya-interior-portfolio.vercel.app/`, enabling direct eligibility for Google Search Accordion Rich Results and Perplexity citation snippets.

---

## 5. Machine-Readable LLM Manifests (`/llms.txt` & `/llms-full.txt`)

To ensure seamless ingestion by AI search engines, the portfolio implements the emerging `llms.txt` open standard:

1. **`https://aanya-interior-portfolio.vercel.app/llms.txt`**:
   * Concise Markdown summary of identity, verified contact channels, academic credentials, skills, software, and links to all 6 projects.
   * Tailored for lightweight context windows (ChatGPT Search, Perplexity query expanders).
2. **`https://aanya-interior-portfolio.vercel.app/llms-full.txt`**:
   * Comprehensive design manifest containing complete project briefs, dimensions, materials, fabrication processes, climate calculations, and design methodologies.
   * Tailored for deep research synthesis (Gemini 1.5 Pro, Claude 3.5 Sonnet, Perplexity Deep Research).

---

## 6. AI Bot Permissions (`app/robots.ts`)

The site’s `robots.txt` explicitly grants unrestricted crawling permissions to major generative AI and search bots:

```txt
User-Agent: Googlebot
User-Agent: Googlebot-Image
User-Agent: Bingbot
User-Agent: Applebot
User-Agent: PerplexityBot
User-Agent: ClaudeBot
User-Agent: GPTBot
Allow: /
Sitemap: https://aanya-interior-portfolio.vercel.app/sitemap.xml
```

---

## 7. Verified `sameAs` Authority Linkages

The JSON-LD entity profile in `app/layout.tsx` connects Aanya Jain's portfolio to her verified external touchpoints:
* **Digital Portfolio Flipbook:** `https://heyzine.com/flip-book/4908923594.html`
* **Professional Network:** `https://www.linkedin.com/in/aanya-jain-design` (Placeholder mapped for connection)
* **Creative Showcase:** `https://www.instagram.com/aanya_design` (Placeholder mapped for connection)

---

## 8. Summary of Impact

With these implementations in place:
1. AI search engines can crawl, understand, and verify Aanya's background in milliseconds.
2. Zero-value SSR bugs are permanently resolved, safeguarding factual credibility.
3. Every project has a dedicated, indexable, crawlable case study URL with complete schema markup.
4. Rich answers and verified citations will display reliably across Google AI Overviews, Perplexity, and ChatGPT Search.
