# Website Audit: Christ Holiday's & Travels Pvt. Ltd.

**Site:** https://christholidaystravels.com/
**Audit date:** 2 December 2026
**Scope:** Every URL found by crawling (56 indexable URLs), the Next.js source in `ssavvymedia/christ-holidays-website` (live site matches repo HEAD `d41c446`), Lighthouse lab tests, functional QA, and an off-site brand and competitor scan.

Supporting files in this folder:
- `url-inventory.csv`: one row per URL with status, title, description length, H1, word count, inlinks and schema types
- `PROGRESS_LOG.md`: what was done, which tools were used, what is blocked, and where to pick up next

---

## How to read this report

Each finding is labelled with how it was established:

| Label | Meaning |
|---|---|
| **VERIFIED** | Reproduced on the live site in this audit, with the evidence quoted. |
| **SOURCE** | Confirmed in the repository code, which is what is deployed. |
| **THIRD-PARTY** | Seen in search-engine results summaries about other sites (Justdial, Instagram, Facebook, Google's index). Confirm before acting. |
| **RECOMMENDATION** | Opinion or strategy, not a defect. |

### Data sources that were NOT available (no figures were invented)

| Data | Status | Effect on this report |
|---|---|---|
| Google Search Console / GA4 | No access | No real impressions, clicks, indexing status, rankings or conversion data. |
| Keyword volume and difficulty (Semrush, Ahrefs, Keyword Planner) | No access | Volume and difficulty are marked "n/a". Keywords are prioritised on intent and business fit. |
| Backlinks and authority (Ahrefs DR, Moz DA) | No access | Not reported. |
| PageSpeed Insights API / CrUX field data | The keyless API returned **HTTP 429 (daily quota exceeded)** | Lighthouse 12 was run locally in Chromium against the live URLs instead. These are lab results, not field Core Web Vitals. |
| Google Business Profile dashboard | No access | GBP is assessed only from public signals. |
| ChatGPT / Perplexity / Gemini / Copilot | Not tested | **No claims are made about current AI visibility or citations.** |
| Web search | US-only index | Local Indian SERPs were not observed directly. |
| Competitor websites | Not fetched (network allowlist) | The competitor comparison uses public, observable facts only. |
| Wayback Machine | Blocked | The full legacy URL list could not be recovered. Use Search Console. |

---

## 1. Executive Summary

The site is a **technically clean, fast, well-built Next.js site with very little to rank with.**

**What works (VERIFIED):**
- Every URL returns 200 and is in the sitemap.
- Canonicals are self-referencing, and HTTPS and HSTS are on.
- `www` redirects to the apex domain and trailing slashes redirect.
- There are no broken links or images, no mobile overflow, and one H1 per page.
- Every image has alt text.
- Lighthouse mobile performance is 96–98, desktop is 100, CLS is 0, SEO is 100 and accessibility is 100.

**What holds it back:**

1. **Content is thin and hedged.** Destination pages average about 320 words, and roughly a third of that is repeated office and CTA boilerplate. There are:
   - no prices
   - no "best time to visit" depth
   - no visa or cost answers
   - no blog or guides

   The copy repeatedly says what the company will *not* commit to ("No fixed fare", "Weather is never guaranteed", "Approval is not guaranteed"). That is honest, but it gives Google and AI engines nothing to quote.
2. **The brand entity is broken across the web.** The new site says:
   - founded **2012** (the owner later confirmed this; do not publish another year)
   - **no street address** ("Street addresses are not listed on this website")
   - no social profiles, reviews or awards

   Third-party sources indexed for the same domain show:
   - a Salem street address
   - a 2012 (or 2007/2009) start date
   - awards from 2018–2021
   - a Justdial listing reported at **4.8★ from 188 reviews**
   - an Instagram account
   - two Facebook pages
   - two other websites using the brand

   Search engines and LLMs cannot reconcile these into one trustworthy entity.
3. **The site migration lost the old URLs.** Old WordPress-style URLs such as `/about-us/` now go through a 308 redirect to a **404**. Any rankings and backlinks those pages held are lost.
4. **Leads cannot be measured.** Every form only opens WhatsApp. Nothing is stored, no email arrives, and **no GA4 event fires** on WhatsApp, call or form actions. The business cannot see which pages produce enquiries.
5. **There are no trust signals on the site:**
   - no testimonials or reviews
   - no awards
   - no IATA/TAAI/TAFI or Ministry of Tourism approval
   - no GST or CIN
   - no address or map
   - no photos of the offices or team (except the founder)

   For a travel agency asking strangers for advance payments, this is the biggest conversion barrier.

**Overall health score: 54 / 100** (method in section 2).

**The three highest-return actions:**
1. Publish the real office addresses with Google Business Profiles, and reconcile the founding year and NAP details everywhere (Days 1–7).
2. Redirect the legacy URLs and add conversion tracking (Days 1–7).
3. Rebuild the 20 destination pages into genuinely useful guides with indicative "from" prices, best time to visit, durations, visas and real FAQs, and start a travel-guide section (Days 8–90).

---

## 2. Overall Website Health Score

The score is a weighted judgement against the evidence in this report, not a tool's number.

| Area | Weight | Score | Basis |
|---|---|---|---|
| Technical SEO and crawlability | 15% | 85 | Clean 200s, canonicals and sitemap. Deductions: legacy URLs 404, identical sitemap `lastmod` values, a duplicate robots meta tag on the 404 page, no `/favicon.ico`. |
| Performance (lab) | 10% | 95 | Lighthouse mobile 96–98, desktop 100, CLS 0, LCP 2.1–2.4 s mobile. |
| On-page SEO | 15% | 55 | Good structure. Weak homepage H1 and title, over-long package meta descriptions with a repeated sentence, brand duplicated in two titles. |
| Content depth and E-E-A-T | 20% | 25 | About 200 unique words per destination page, no prices, no guides or blog, templated FAQs. |
| Structured data | 10% | 65 | Valid, well-linked graph. No `sameAs`, street address, geo, opening hours, reviews or offers. |
| Local SEO and entity consistency | 15% | 25 | No published addresses, conflicting founding years, profiles not linked. |
| Conversion and UX | 15% | 45 | WhatsApp is prominent. No lead capture, tracking, trust signals, prices or sticky mobile CTA. |
| **Weighted total** | 100% | **≈54** | |

---

## 3. Complete URL Inventory

There are 56 URLs, all `200`, all indexable, all self-canonical and all in `sitemap.xml`. The crawl discovered no URLs outside the sitemap and no orphan pages. Per-URL detail is in `url-inventory.csv`.

| Type | Count | URLs |
|---|---|---|
| Home | 1 | `/` |
| Company and utility | 7 | `/about`, `/contact`, `/faq`, `/destinations`, `/travel-services`, `/locations`, `/tour-packages` |
| Location | 3 | `/locations/salem`, `/locations/madurai`, `/locations/thoothukudi` |
| Legal | 2 | `/legal/privacy-policy`, `/legal/terms-and-conditions` |
| Category hubs | 2 | `/domestic-tour-packages`, `/international-tour-packages` |
| Region hubs | 9 | `/domestic-tour-packages/{south-india, north-india, islands, east-india}`, `/international-tour-packages/{asia, middle-east, europe, africa, americas}` |
| Destination pages | 15 | Kerala, Munnar, Goa, Ooty, Coorg, Kashmir, Manali, Rajasthan, Andaman, Singapore, Thailand, Bali, Malaysia, Maldives, Sri Lanka, Dubai (Europe is a region hub, so it is counted above) |
| Experience pages | 3 | `/travel-experiences/{honeymoon-packages, group-tours, corporate-tours}` |
| Sample packages | 13 | `/tour-packages/{dubai-5-days-4-nights, singapore-4-days-3-nights, kashmir-6-days-5-nights, bali-5-days-4-nights, kerala-5-days-4-nights, thailand-5-days-4-nights, maldives-5-days-4-nights, andaman-6-days-5-nights, goa-4-days-3-nights, ooty-3-days-2-nights, malaysia-5-days-4-nights, sri-lanka-6-days-5-nights, europe-multi-city}` |

**Pages the brief asked about that do not exist** (VERIFIED as 404 or absent):
- blog
- family holidays page
- customised tours page
- dedicated flight booking and hotel booking pages (they are anchors on `/travel-services`)
- budget and luxury pages
- visa guides

**Weakly linked pages** (internal inlinks, VERIFIED): Africa 2, Americas 2, Rajasthan 3, Munnar 4, Coorg 4, Manali 4, and Goa, Ooty, Malaysia and Sri Lanka packages 3. All other hub pages get about 56 inlinks from the header and footer.

**Root files:**

| File | Status |
|---|---|
| `robots.txt` | 200. Allows all, declares the sitemap and a non-standard `Host:` line. |
| `sitemap.xml` | 200, 56 URLs |
| `manifest.webmanifest` | 200 |
| `/favicon.ico` | **404** |
| `/llms.txt` | 404 |
| `/.well-known/security.txt` | 404 |

---

## 4. Technical SEO Audit

Effort key: **S** = under 2 hours, **M** = half a day to 2 days, **L** = more than 2 days.

### TECH-01: Legacy URLs redirect into 404s (Critical, VERIFIED)
- **Affected:** `/about-us/`, `/contact-us/`, `/services/`, `/packages/`, `/gallery/`, `/blog/`, `/home/`, `/domestic-packages/`, `/international-packages/`, and any other URL from the previous site.
- **Evidence:** `curl https://christholidaystravels.com/about-us/` returns `308 → /about-us`, and `/about-us` returns `404`. Search results still list `https://christholidaystravels.com/about-us/` (THIRD-PARTY: search index).
- **Impact:** Rankings, backlinks and bookmarks held by the old site are dropped. Google sees soft migration failure signals.
- **Fix:**
  1. Export every old URL from Search Console (Pages report plus Links report) and any old sitemap or CMS export.
  2. Add permanent redirects in `next.config.ts` → `redirects()`, for example:
     - `/about-us` → `/about`
     - `/contact-us` → `/contact`
     - `/services` → `/travel-services`
     - `/packages` → `/tour-packages`
     - `/domestic-packages` → `/domestic-tour-packages`
     - `/international-packages` → `/international-tour-packages`
     - `/home` → `/`
  3. Map each old package or destination URL to its nearest new equivalent. Let `/wp-admin`, `/feed` and similar paths 404 or return 410.
- **Verify:** `curl -I` each old URL and confirm a single 301/308 to a 200 page. Watch Search Console "Not found (404)".
- **Effort:** M

### TECH-02: All sitemap `lastmod` values equal the build time (Medium, VERIFIED + SOURCE)
- **Evidence:** All 56 `<lastmod>` values are `2026-12-02T05:52:38.609Z`. `src/app/sitemap.ts` uses `lastModified: new Date()`.
- **Impact:** Google learns to ignore `lastmod` when it is always "now", which weakens recrawl prioritisation once content starts changing.
- **Fix:** Store a real `updatedAt` per page in `src/data/catalog.ts` and `src/data/packages.ts`, and emit that. Drop `changefreq` and `priority`, which Google ignores.
- **Verify:** Dates in the sitemap differ per URL and change only when content changes.
- **Effort:** S

### TECH-03: The 404 page outputs two robots meta tags (Low, VERIFIED)
- **Evidence:** `/does-not-exist` contains both `<meta name="robots" content="noindex"/>` and `<meta name="robots" content="noindex, nofollow"/>`.
- **Fix:** Keep only one tag, set in `src/app/not-found.tsx` metadata.
- **Verify:** View the source of any 404 URL.
- **Effort:** S

### TECH-04: No `/favicon.ico` (Low, VERIFIED)
- **Evidence:** `/favicon.ico` returns 404. `icon.png` and `apple-icon.png` are present.
- **Impact:** Some crawlers, browsers and feed readers request `/favicon.ico` directly.
- **Fix:** Add `src/app/favicon.ico`, with 48×48 as a multiple of 48 px as Google recommends.
- **Effort:** S

### TECH-05: Non-standard `Host:` directive in robots.txt (Low, VERIFIED)
- **Fix:** Remove `host` from `src/app/robots.ts`. Only Yandex used it.
- **Effort:** S

### TECH-06: Missing security headers (Low, VERIFIED)
- **Evidence:** The response headers include only `strict-transport-security: max-age=63072000`. There is no CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` or `X-Frame-Options`.
- **Impact:** This is a hygiene issue, not a ranking factor. It matters for trust audits and for Lighthouse Best Practices.
- **Fix:** Add a `headers()` block in `next.config.ts` with `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` and a CSP that allows googletagmanager.com. Consider adding `includeSubDomains; preload` to HSTS.
- **Effort:** S

### TECH-07: Footer headings use H2 on every page (Low, VERIFIED)
- **Evidence:** "Explore | Destinations | Travel Services | Company" are H2s on all 56 pages.
- **Fix:** Change them to `<p>` or `<h3>` styled as headings in `src/components/Footer.tsx`, so the page outline reflects the content.
- **Effort:** S

### TECH-08: Other subdomains and sites use the brand (High, THIRD-PARTY)
- **Evidence:** The search index shows `besttoursandtravels.christholidaystravels.com` and `christholidaystravels.phoenixmartservice.in`, both titled "Christ Holidays Travels". They could not be fetched from this environment.
- **Impact:** These may be duplicate or old copies competing with the main domain, or content the business does not control.
- **Fix:** Confirm ownership. Then either 301 them to the matching pages on the main domain, set them to `noindex`, or ask the third-party host to take them down.
- **Verify:** A `site:christholidaystravels.com` search shows only the apex domain.
- **Effort:** S–M

### Items checked and passing (VERIFIED)
- HTTPS and HSTS are on.
- `www` returns a 308 to the apex domain, and trailing slashes return a 308 to the no-slash URL.
- Query strings canonicalise to the clean URL.
- Uppercase paths return 404 (correct, with no duplicates).
- Pages are server-rendered (`x-nextjs-prerender: 1`), and all content is present in the HTML without JavaScript.
- There is no hreflang. That is correct for a single-language `en-IN` site.
- No pagination exists.
- There are zero broken internal links and zero broken images.
- No redirect chains exist inside the site.
- Mobile viewport is set, and no page overflows horizontally at Pixel 7 width.

---

## 5. On-Page SEO Audit

### ONP-01: Homepage H1 has no topical keyword (High, VERIFIED)
- **Evidence:** The H1 is "Plan Your Next Holiday with Experts" (`src/app/page.tsx:161`).
- **Fix:** Use something like "Tour Packages & Holiday Planning from Salem, Madurai and Thoothukudi". Keep the brand line as styled sub-copy.
- **Effort:** S

### ONP-02: Homepage title is 78 characters (Medium, VERIFIED)
- **Evidence:** "Christ Holidays & Travels | Holiday Packages from Salem, Madurai and Tuticorin". Google truncates at about 60 characters.
- **Fix:** Use "Tour Packages from Salem, Madurai & Tuticorin | Christ Holidays" (≈62 characters).
- **Effort:** S

### ONP-03: Brand repeated twice in two titles (Low, VERIFIED)
- **Evidence:**
  - "About Christ Holidays & Travels | Christ Holidays & Travels"
  - "Contact Christ Holidays & Travels | Christ Holidays & Travels"
- **Fix:** Set `absolute: true` in `pageMetadata` for these pages, or retitle them "About Us — Founded by Dr. B. Absal Sherif" and "Contact Salem, Madurai & Tuticorin Offices".
- **Effort:** S

### ONP-04: Package meta descriptions are 200–278 characters, and four repeat a sentence (Medium, VERIFIED + SOURCE)
- **Evidence:** The Thailand, Andaman, Goa and Ooty package descriptions end with "…Enquire for the price. Enquire for the price with Christ Holidays & Travels…".
- **Cause:** `src/app/tour-packages/[slug]/page.tsx` appends a suffix to `overview`, and those overviews already end with "Enquire for the price." (`src/data/packages.ts` lines 161, 207, 231 and Ooty).
- **Fix:** Add a dedicated `metaDescription` field of 140–155 characters per package.
- **Effort:** S

### ONP-05: Destination and region pages are thin (Critical, VERIFIED)
- **Evidence:** Rendered main-content word counts:
  - destination pages: 270–406 words
  - package pages: 206–246 words
  - `/locations`: 94 words
  - `/contact`: 152 words
  - `/faq`: 166 words

  About 110–130 words on each page are shared boilerplate (office cards, the enquiry band, templated FAQs). The Kerala page, one of the richest, covers four places in a sentence each, one "when to travel" paragraph, and three sample cards with no duration or price.
- **Impact:** These pages cannot compete with aggregator pages that list prices, itineraries, reviews and 1,500+ words, such as TravelTriangle's Kerala-from-Madurai listings, which show "from ₹11,625" (THIRD-PARTY). They also give AI engines nothing quotable.
- **Fix:** Use the destination page template in section 9. Aim for 1,200–2,000 useful words per priority destination.
- **Effort:** L

### ONP-06: No indicative prices anywhere (High, VERIFIED + RECOMMENDATION)
- **Evidence:** Every package and destination page says "Enquire for price". The FAQ says "No confirmed fares are published here."
- **Impact:** "Price" and "cost" queries are among the most common for travel ("Singapore tour package cost from India"). Searchers who need a budget figure bounce to sites that show one. Google cannot show price-annotated results.
- **Fix:** Publish "Starting from ₹X per person (twin sharing, ex-Salem/Madurai/Chennai, month Y)", with the assumptions listed and an "indicative, confirmed in quote" note. Review the figures monthly.
- **Effort:** M (the business must supply the rates)

### ONP-07: Templated FAQs on about 30 pages (Medium, VERIFIED + SOURCE)
- **Evidence:** `faqsFor(place)` in `src/data/catalog.ts` produces the same three questions on every destination and region page:
  - "How do I enquire about a {place} holiday?"
  - "Do you publish {place} package prices? No…"
  - "Can a {place} trip be a honeymoon…?"

  In addition, the 10 homepage FAQs duplicate `/faq` exactly.
- **Impact:** These are near-duplicate blocks that answer no real traveller question. FAQ rich results are restricted to government and health sites since 2023, so they add no SERP feature either.
- **Fix:** Replace them with 5–8 destination-specific questions per page (see the AEO section).
- **Effort:** M

### ONP-08: Homepage "Family Holidays → Learn more" goes to Group Tours (Medium, VERIFIED + SOURCE)
- **Evidence:** `src/app/page.tsx:118` sets `href: "/travel-experiences/group-tours"`. There is no family page.
- **Fix:** Create `/travel-experiences/family-holidays` (section 9) and link to it.
- **Effort:** S (link) / M (page)

### ONP-09: The hero shows a "Paris" polaroid but there is no Paris or France page (Low, VERIFIED)
- **Evidence:** `src/app/page.tsx:137`
- **Fix:** Either link the image to `/international-tour-packages/europe`, or swap it for a destination that has a page.
- **Effort:** S

### ONP-10: Footer "Customised Holidays" links to `/contact` (Low, SOURCE)
- **Evidence:** `Footer.tsx:80`
- **Fix:** Create a `/customised-holidays` page and link it there.
- **Effort:** M

### ONP-11: Weak internal linking between related destinations (Medium, VERIFIED)
- **Evidence:** Rajasthan has 3 inlinks. Coorg, Manali and Munnar have 4 each. Africa and Americas have 2.
- **Fix:**
  - Add "Similar destinations" and "Combine with" modules, for example Kerala ↔ Munnar ↔ Ooty ↔ Coorg, or Singapore ↔ Malaysia ↔ Thailand.
  - Add a "Popular from Tamil Nadu" link block to the footer.
  - Link guides to destinations once guides exist.
- **Effort:** M

### Passing (VERIFIED)
- There is exactly one H1 per page, and it matches the topic on inner pages.
- All 56 titles are unique.
- All meta descriptions are unique and present.
- Every `<img>` has an `alt` attribute, and decorative images use `alt=""`.
- Open Graph and Twitter cards are present on all pages. They use one shared `og.png`; see ONP-12.

### ONP-12: One shared OG image for all pages (Low, VERIFIED)
- **Fix:** Generate per-destination OG images from the page hero (Next `opengraph-image.tsx`). This improves WhatsApp and Facebook share CTR, which matters because WhatsApp is the main sales channel.
- **Effort:** S–M

---

## 6. Travel Keyword Research

**Business reality check** (from the site itself):
- Three offices in Tamil Nadu: Salem (head office), Madurai and Thoothukudi.
- Sells custom domestic and international holidays, plus flights, hotels and visa guidance.
- Has no fixed departures and no online payment.

Recommendations stay inside that capability. Search volume and difficulty are **n/a**, because no keyword tool was available. Validate them in Google Keyword Planner or Semrush before committing content budget.

**Priority key:**
- **P1:** strong commercial intent and an existing page to upgrade
- **P2:** commercial intent but a new page is needed
- **P3:** informational support content

### 6.1 Local and commercial (highest conversion likelihood)

| Primary keyword | Secondary keywords | Intent | Target URL | Priority |
|---|---|---|---|---|
| travel agency in Salem | tours and travels Salem, best travel agents in Salem, travel agency near me (Salem) | Local commercial | `/locations/salem` | P1 |
| travel agency in Madurai | tour operators Madurai, tours and travels Madurai | Local commercial | `/locations/madurai` | P1 |
| travel agency in Tuticorin | travel agency Thoothukudi, tours and travels Tuticorin | Local commercial | `/locations/thoothukudi` | P1 |
| holiday packages from Madurai | tour packages from Madurai, international packages from Madurai | Commercial | `/locations/madurai` plus a "Departing from Madurai" section | P1 |
| tour packages from Salem | holiday packages from Salem | Commercial | `/locations/salem` | P1 |
| tour packages from Tamil Nadu | holiday packages from Tamil Nadu | Commercial | `/` and `/domestic-tour-packages` | P2 |
| international tour operators in Tamil Nadu | international holiday packages from Tamil Nadu | Commercial | `/international-tour-packages` | P2 |
| visa agent in Salem / Madurai | Dubai visa agent Madurai, Schengen visa help Salem | Local commercial | `/travel-services/visa-assistance` (new) | P2 |
| air ticket booking Salem | flight booking agent Madurai | Local commercial | `/travel-services/flight-booking` (new) | P3 |

### 6.2 International destinations

| Primary keyword | Secondary keywords | Intent | Target URL | Priority |
|---|---|---|---|---|
| Dubai tour package from Madurai / Chennai | Dubai package price, Dubai 5 days itinerary, Dubai honeymoon package | Commercial | `/international-tour-packages/middle-east/dubai` | P1 |
| Singapore tour package from India | Singapore 4 days package price, Singapore family package | Commercial | `/international-tour-packages/asia/singapore` | P1 |
| Malaysia tour package | Malaysia Singapore combo package, Kuala Lumpur Langkawi package | Commercial | `/international-tour-packages/asia/malaysia` plus combo page | P1 |
| Thailand tour package | Bangkok Pattaya package, Phuket Krabi package | Commercial | `/international-tour-packages/asia/thailand` | P1 |
| Bali tour package | Bali honeymoon package, Bali 5 days itinerary | Commercial | `/international-tour-packages/asia/bali` | P1 |
| Maldives tour package | Maldives honeymoon package, Maldives water villa package | Commercial | `/international-tour-packages/asia/maldives` | P1 |
| Sri Lanka tour package | Sri Lanka package from Chennai, Ramayana trail Sri Lanka | Commercial | `/international-tour-packages/asia/sri-lanka` | P1 |
| Vietnam tour package | Vietnam package from India, Hanoi Halong Bay package | Commercial | `/international-tour-packages/asia/vietnam` (new) | P2 |
| Europe tour package | Europe package from India, Switzerland Paris package | Commercial | `/international-tour-packages/europe` | P2 |
| Singapore Malaysia package | Singapore Malaysia Thailand combo | Commercial | `/tour-packages/singapore-malaysia-7-days` (new) | P2 |

### 6.3 Domestic destinations

| Primary keyword | Secondary keywords | Intent | Target URL | Priority |
|---|---|---|---|---|
| Kerala tour package | Kerala package from Madurai/Salem, Munnar Alleppey package, Kerala houseboat package | Commercial | `/domestic-tour-packages/south-india/kerala` | P1 |
| Kashmir tour package | Kashmir package from Chennai, Kashmir honeymoon package | Commercial | `/domestic-tour-packages/north-india/kashmir` | P1 |
| Andaman tour package | Andaman package from Chennai, Havelock Neil package | Commercial | `/domestic-tour-packages/islands/andaman` | P1 |
| Goa tour package | Goa package from Salem/Madurai | Commercial | `/domestic-tour-packages/south-india/goa` | P2 |
| Ooty / Kodaikanal tour package | Ooty package from Salem, Kodaikanal package from Madurai | Commercial | Ooty page plus `/south-india/kodaikanal` (new) | P1 (both are near the offices) |
| Himachal tour package | Manali Shimla package, Himachal honeymoon | Commercial | Manali page; rename or extend to Himachal | P2 |
| Rajasthan tour package | Golden Triangle tour, Jaipur Udaipur package | Commercial | `/domestic-tour-packages/north-india/rajasthan` | P2 |
| North East India tour package | Sikkim Darjeeling package, Meghalaya package | Commercial | `/domestic-tour-packages/east-india` (rename to North East) | P2 |
| Tamil Nadu tour package | Rameswaram Kanyakumari package, temple tour Tamil Nadu | Commercial | `/domestic-tour-packages/south-india/tamil-nadu` (new) | P2 |
| Yercaud / Kolli Hills trip | Yercaud weekend package (from Salem) | Commercial and local | New Salem-area page, if the business sells it | P3 |

### 6.4 Travel intent

| Primary keyword | Secondary keywords | Target URL | Priority |
|---|---|---|---|
| honeymoon packages | international honeymoon packages, honeymoon packages from Tamil Nadu, budget honeymoon packages | `/travel-experiences/honeymoon-packages` | P1 |
| family holiday packages | family tour packages with kids, family trip abroad from India | `/travel-experiences/family-holidays` (new) | P2 |
| group tour packages | friends group trip, college tour packages, church/pilgrimage group tours | `/travel-experiences/group-tours` | P2 |
| corporate tour packages | corporate offsite, incentive tour, MICE | `/travel-experiences/corporate-tours` | P2 |
| customised holiday packages | tailor-made tours, custom itinerary | `/customised-holidays` (new) | P2 |
| budget international trips | cheapest international trip from India, under ₹50,000 | Guide article | P3 |
| luxury holidays | luxury Maldives, luxury Dubai | Section on destination pages first. Create a page only when you have the inventory. | P3 |

### 6.5 Cannibalisation (VERIFIED)
- **`/international-tour-packages/middle-east` vs `/international-tour-packages/middle-east/dubai`:**
  - The Middle East hub's meta description is about Dubai only ("Dubai holidays, with Abu Dhabi available…").
  - Both pages target "Dubai packages".
  - **Fix:** Make the hub about the region (UAE, Oman, Saudi or Umrah if the business sells it, Qatar, Jordan) or fold it into the Dubai page.
- **`/domestic-tour-packages/south-india/kerala` vs `/south-india/munnar` vs `/tour-packages/kerala-5-days-4-nights`:**
  - All three target Kerala and Munnar packages.
  - **Fix:** Kerala is the money page. Munnar targets "Munnar tour package / Munnar honeymoon". The sample package targets "Kerala 5 days itinerary". Differentiate the titles and H1s accordingly.
- **Each destination page vs its `/tour-packages/{slug}` sample:**
  - Both are titled "X Tour Package(s)".
  - **Fix:** Retitle the samples by itinerary, for example "Dubai 5 Days 4 Nights Itinerary (Sample Plan)", and link them from the destination page as "itinerary options".
- **Homepage FAQ vs `/faq`:**
  - The same 10 Q&As are marked up twice.
  - **Fix:** Keep the full set on `/faq`. Show 4 different questions on the homepage.

---

## 7. AEO Audit (Answer Engine Optimization)

### Current readiness (VERIFIED)

| Signal | Status |
|---|---|
| Question-format headings | Only in FAQ accordions. Body H2s are labels ("Sample ideas", "Related pages"). |
| Direct, quotable answers | Mostly absent. Answers to key questions defer to "enquire". |
| Best-time-to-visit answers | One or two sentences on a few pages ("September to March…") |
| Cost answers | None |
| Duration answers ("how many days") | Only implied by sample packages |
| Visa and document answers | None, beyond "approval is not guaranteed" |
| Comparison content | None |
| Tables or lists for extraction | Bullets only. No tables. |
| FAQPage schema | Present on 31 pages, but the questions are templated |
| Blog or guides | None (`/blog` returns 404) |

**AEO-01 (High):** Of the questions in the brief, none are answered on the site today:
- best time to visit Dubai
- Singapore package cost from India
- best honeymoon destinations
- best family destinations
- days needed for Malaysia
- what's included in an international package
- how to choose a reliable agency
- documents for international travel

The FAQ "What is included in a package?" answers with "the quotation… confirms what is included".

### AEO content opportunity report

| # | Question (real traveller phrasing) | Format and placement | Schema |
|---|---|---|---|
| 1 | What is the best time to visit Dubai? | 40–60-word direct answer plus a month-by-month table, on the Dubai page | FAQPage item (on-page), Article for the guide |
| 2 | How much does a Dubai trip cost from Chennai/Madurai for 5 days? | Cost-breakdown table (flights, visa, hotel tiers, activities), on the Dubai page | Offer `priceSpecification` on the package |
| 3 | How much does a Singapore tour package cost from India? | Same pattern, on the Singapore page | Same |
| 4 | How many days are enough for Singapore / Malaysia / Bali / Thailand? | One-line answer plus 3-, 5- and 7-day outlines | ItemList |
| 5 | Is a visa required for Indians for Thailand / Malaysia / Sri Lanka / Maldives / Dubai / Singapore? | A "Visa at a glance" box on each page, linking to a visa guide. Cite the official source and a "checked on" date. | Article |
| 6 | What documents are required for international travel from India? | Checklist guide | HowTo is no longer shown in Google; use plain Article plus a list |
| 7 | What is included in an international tour package? | Standard inclusions and exclusions table, used site-wide | — |
| 8 | Best international honeymoon destinations from India (by budget) | Comparison guide with a table: budget band, flight time, visa, best months | Article, ItemList |
| 9 | Best family holiday destinations from South India | Comparison guide | Article |
| 10 | Singapore vs Malaysia vs Thailand for a first trip abroad | Comparison article | Article |
| 11 | Bali vs Maldives for honeymoon | Comparison article | Article |
| 12 | Kerala vs Kashmir honeymoon | Comparison article | Article |
| 13 | Best time to visit Kashmir / Kerala / Andaman / Ooty | Each destination page | FAQPage item |
| 14 | How to reach Andaman from Chennai / Madurai; ferry to Havelock | Destination page section | — |
| 15 | How do I choose a reliable travel agency? (accreditations, GST invoice, written quote, payment terms) | Guide that also showcases the company's own credentials | Article, Organization |
| 16 | Is it cheaper to book a package or plan independently? | Guide | Article |
| 17 | How far in advance should I book an international trip? | Guide | Article |
| 18 | Can I get a Dubai visa without flight tickets / with a package? | Visa page | FAQPage item |
| 19 | Schengen visa from Tamil Nadu: where to apply (VFS Chennai) | Visa guide | Article |
| 20 | Group tour vs private tour: which is better for families? | Guide | Article |

**Writing rules for AEO:**
1. Put the answer in the first sentence under a question-form H2 or H3, in 40–60 words.
2. Follow it with a table or list.
3. Name the source and add a "Last checked: Month YYYY" line for visa and price facts.
4. Use the founder or a named staff member as the author, with credentials (E-E-A-T).

---

## 8. GEO Audit (Generative Engine Optimization)

**No AI platform was tested.** This section assesses whether an LLM *could* understand and cite the brand.

| Factor | Finding | Evidence |
|---|---|---|
| Entity name | Inconsistent | Site and schema use "Christ Holidays & Travels". The logo reads "Christ Holiday's & Travels Pvt. Ltd.". Social and Justdial use "Christ Holidays And Travels Pvt Ltd" (THIRD-PARTY). |
| Founding date | **Owner confirmed 2012** | The official founding year is 2012. The search-indexed old site says 25/12/2012. Justdial says 2007. Another listing says 2009 (THIRD-PARTY). Publish 2012 only. |
| Address | **Absent on site** | The site says "Street addresses are not listed on this website". The old site and Justdial show "32, Advaitha Ashram Road, Opp. New Bus Stand Road, Swarnapuri, Salem 636004" (THIRD-PARTY). |
| Organization schema | Good structure | `Organization` + `TravelAgency`, `legalName`, founder `Person`, three branch `TravelAgency`/`LocalBusiness` nodes with `parentOrganization`, all linked by `@id`. |
| `sameAs` | **Missing** | No links to Instagram `@christholidays`, Facebook, Justdial, LinkedIn, GBP or MCA company records. |
| Person entity | Partial | The founder has a description but no `sameAs` (LinkedIn), no `alumniOf` or `hasCredential`, and no author role on content (there is no content to author). |
| Brand mentions and citations | Very low | Brand searches return only own and directory profiles. A search for the founder's name returned no relevant results. |
| Topical authority | Low | 20 short destination pages and no guides. |
| Unique expertise | Under-used | The founder's 18 years and past roles (Club Mahindra, Sterling Holidays, Radisson) and the Arabian Travel Market photo are on `/about`, but nowhere else. Awards from 2018–2021 on the old site (THIRD-PARTY) are gone. |
| Reviews and reputation | Off-site only | The site has no reviews. Justdial reportedly shows 4.8★ from 188 reviews (THIRD-PARTY). |
| Machine-readable summary | None | There is no `/llms.txt`. It is optional and unproven, but cheap to add. |

**GEO recommendations, in order:**
1. **Reconcile the facts first.** Agree one legal name, one brand name, one founding story, and one NAP per office. Publish them on `/about` and `/locations/*`, and update GBP, Justdial, IndiaMART, Facebook, Instagram and the MCA filing to match. The owner confirmed the official founding year is 2012. Publish that year on `/about`. LLMs will repeat whichever version appears most consistently.
2. **Add `sameAs`** to the Organization node, listing every official profile. Add `foundingDate`, `address` with `streetAddress` and `postalCode`, `geo`, `openingHoursSpecification`, `vatID` or GST number if appropriate, `hasMap` (the GBP URL), and `knowsAbout` (destinations).
3. **Publish citable first-party facts.** For example:
   - "Our most-booked international destination from Madurai in 2026 was …"
   - "Typical Dubai 5N cost from Madurai in March: ₹X–₹Y"
   - "We have planned N trips since 2012"

   Original numbers are what LLMs cite.
4. **Author pages.** Create `/about/dr-b-absal-sherif` and pages for named travel consultants with photos, experience and destinations visited. Attribute every guide to an author.
5. **Earn external mentions:**
   - local press (The Hindu Madurai/Salem, Dinamalar, Dinathanthi)
   - trade association listings (TAAI, TAFI, ADTOI)
   - Kerala, Dubai and Singapore tourism-board partner directories, if eligible
   - university and college tour partnerships
   - testimonials on YouTube and Instagram
6. **Add an `/llms.txt`** listing the company facts, offices and key pages. It is low effort, and the benefit is unproven.

---

## 9. Destination Content Gaps and Strategy

### Gap matrix for existing destination pages (VERIFIED against rendered content)

✓ = present, ~ = a sentence only, ✗ = absent.

| Page | Overview | Best time | Duration | Places | Inclusions / exclusions | Stay info | Transport / how to reach | Itinerary | Price / "from" | Specific FAQs | Booking process |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Kerala | ~ | ~ | ~ | ✓ (4) | ✗ (on sample only) | ✗ | ✗ | link to sample | ✗ | ✗ (templated) | ✗ (site-wide only) |
| Kashmir | ~ | ~ | ✗ | ✓ | ✗ | ~ houseboat | ✗ | link | ✗ | ✗ | ✗ |
| Dubai | ~ | ✗ | ✗ | ✓ bullets | ✗ | ✗ | ✗ | link | ✗ | ✗ | ✗ |
| Singapore, Thailand, Bali, Malaysia, Maldives, Sri Lanka | ~ | ✗ / ~ | ✗ | ✓ | ✗ | ✗ | ✗ | link | ✗ | ✗ | ✗ |
| Goa, Ooty, Munnar, Coorg, Manali, Rajasthan, Andaman | ~ | ~ | ✗ | ✓ | ✗ | ✗ | ✗ | some link | ✗ | ✗ | ✗ |
| Europe, Africa, Americas, East India | ~ | ✗ | ✗ | names only | ✗ | ✗ | ✗ | Europe only | ✗ | ✗ | ✗ |

### Recommended destination page template (each section is an H2)
1. **[Destination] Tour Packages from Tamil Nadu**: 80-word overview including who it suits and the starting price.
2. **Package options**: 2–4 cards giving nights, route, hotel tier, "from ₹" and a link to the itinerary.
3. **Best time to visit [Destination]**: direct answer plus a month table covering weather, crowds and price level.
4. **How many days do you need?**: 3/5/7-day recommendations.
5. **Places to visit**: 6–10 items, each 50–80 words, with your own photos where possible.
6. **What's included / not included**: a standard table.
7. **Hotels we commonly book**: tiers by area. Name properties only if you actually book them.
8. **Getting there from Madurai / Salem / Tuticorin / Chennai / Coimbatore**: airports, typical connections, ferries.
9. **Visa and documents** (international): at-a-glance box with the official link and a "checked" date.
10. **Sample itinerary**: day by day (move or merge the `/tour-packages/*` content here, or link to it).
11. **Traveller reviews**: real, attributed, dated.
12. **FAQs**: 5–8 specific questions.
13. **How booking works**: enquiry → quote → advance → vouchers → support, with payment terms.
14. **Enquiry form plus WhatsApp**, with tracking.

### 60 prioritised content opportunities

Priority is commercial value × current capability (only destinations and services the site already says it sells, unless marked "confirm").

| # | Page or article | Type | URL suggestion | Priority |
|---|---|---|---|---|
| 1 | Rebuild Dubai page to the template | Destination | existing | P1 |
| 2 | Rebuild Singapore page | Destination | existing | P1 |
| 3 | Rebuild Malaysia page | Destination | existing | P1 |
| 4 | Rebuild Thailand page | Destination | existing | P1 |
| 5 | Rebuild Bali page | Destination | existing | P1 |
| 6 | Rebuild Maldives page | Destination | existing | P1 |
| 7 | Rebuild Sri Lanka page | Destination | existing | P1 |
| 8 | Rebuild Kerala page | Destination | existing | P1 |
| 9 | Rebuild Kashmir page | Destination | existing | P1 |
| 10 | Rebuild Andaman page | Destination | existing | P1 |
| 11 | Rebuild Ooty page (add Coonoor and departure from Salem) | Destination | existing | P1 |
| 12 | Rebuild Goa page | Destination | existing | P2 |
| 13 | Rebuild Munnar page (differentiate from Kerala) | Destination | existing | P2 |
| 14 | Rebuild Coorg page | Destination | existing | P2 |
| 15 | Rebuild Manali page; consider renaming to Himachal (Shimla + Manali) | Destination | `/north-india/himachal` with a redirect | P2 |
| 16 | Rebuild Rajasthan page with a Golden Triangle section | Destination | existing | P2 |
| 17 | Kodaikanal tour packages (near Madurai) | Destination | `/south-india/kodaikanal` | P1 (confirm) |
| 18 | Tamil Nadu temple and heritage tours (Rameswaram, Kanyakumari, Thanjavur) | Destination | `/south-india/tamil-nadu` | P2 (confirm) |
| 19 | Singapore + Malaysia combo package | Package | `/tour-packages/singapore-malaysia-6n` | P1 |
| 20 | Vietnam tour packages | Destination | `/asia/vietnam` | P2 (confirm) |
| 21 | Abu Dhabi + Dubai package | Package | `/tour-packages/dubai-abu-dhabi-5n` | P2 |
| 22 | Switzerland and Paris Europe package | Package | `/tour-packages/europe-paris-switzerland` | P2 (confirm) |
| 23 | North East India (Sikkim, Darjeeling, Meghalaya) rebuild | Region | rename `/east-india` to `/north-east-india` with a redirect | P2 |
| 24 | Family holidays page | Experience | `/travel-experiences/family-holidays` | P1 |
| 25 | Customised holidays page | Service | `/customised-holidays` | P2 |
| 26 | Visa assistance page with country sub-sections | Service | `/travel-services/visa-assistance` | P1 |
| 27 | Dubai visa for Indians: documents, processing, cost | Visa guide | `/guides/dubai-visa-for-indians` | P1 |
| 28 | Thailand visa for Indians | Visa guide | `/guides/thailand-visa-for-indians` | P2 |
| 29 | Singapore visa for Indians | Visa guide | `/guides/singapore-visa-for-indians` | P2 |
| 30 | Malaysia visa for Indians | Visa guide | `/guides/malaysia-visa-for-indians` | P2 |
| 31 | Schengen visa from Tamil Nadu | Visa guide | `/guides/schengen-visa-from-tamil-nadu` | P2 |
| 32 | Sri Lanka ETA for Indians | Visa guide | `/guides/sri-lanka-visa-for-indians` | P3 |
| 33 | Documents checklist for first international trip | Prep guide | `/guides/international-travel-documents-checklist` | P1 |
| 34 | Passport application tips (Madurai/Salem PSK) | Prep guide | `/guides/passport-application-tamil-nadu` | P3 (confirm the service is offered) |
| 35 | Forex and cards abroad for Indian travellers | Prep guide | `/guides/forex-for-international-trips` | P3 |
| 36 | Travel insurance for international trips | Prep guide | `/guides/travel-insurance` | P3 |
| 37 | Best time to visit Dubai (month by month) | Seasonal | `/guides/best-time-to-visit-dubai` (or a section on the Dubai page) | P2 |
| 38 | Best time to visit Kashmir | Seasonal | section or guide | P2 |
| 39 | Best time to visit Kerala, including monsoon Ayurveda | Seasonal | section or guide | P2 |
| 40 | Best time to visit Andaman | Seasonal | section or guide | P3 |
| 41 | Summer holiday destinations from Tamil Nadu (April–May school break) | Seasonal | `/guides/summer-holiday-destinations-from-tamil-nadu` | P1 |
| 42 | Christmas and New Year holiday ideas (December peak) | Seasonal | `/guides/christmas-new-year-holidays` | P1 (time-sensitive) |
| 43 | Pongal and Diwali long-weekend trips | Seasonal | `/guides/pongal-long-weekend-trips` | P2 |
| 44 | Best international honeymoon destinations from India by budget | Comparison | `/guides/best-international-honeymoon-destinations` | P1 |
| 45 | Best family holiday destinations from South India | Comparison | `/guides/best-family-holiday-destinations` | P1 |
| 46 | Singapore vs Malaysia vs Thailand | Comparison | `/guides/singapore-vs-malaysia-vs-thailand` | P2 |
| 47 | Bali vs Maldives for honeymoon | Comparison | `/guides/bali-vs-maldives-honeymoon` | P2 |
| 48 | Kerala vs Kashmir for honeymoon | Comparison | `/guides/kerala-vs-kashmir-honeymoon` | P2 |
| 49 | Cheapest international trips from India (budget bands) | Budget | `/guides/budget-international-trips-from-india` | P2 |
| 50 | Dubai 5-day itinerary for families | Itinerary | upgrade `/tour-packages/dubai-5-days-4-nights` | P2 |
| 51 | Kerala 5-day itinerary (Kochi, Munnar, Alleppey) | Itinerary | upgrade the existing sample | P2 |
| 52 | Kashmir 6-day itinerary | Itinerary | upgrade the existing sample | P2 |
| 53 | Andaman 6-day itinerary, with ferry details | Itinerary | upgrade the existing sample | P2 |
| 54 | Singapore 4-day itinerary with kids | Itinerary | upgrade the existing sample | P2 |
| 55 | How to choose a reliable travel agency (checklist) | Trust guide | `/guides/how-to-choose-a-travel-agency` | P2 |
| 56 | What's included in an international package (explainer) | Explainer | `/guides/whats-included-in-a-tour-package` | P2 |
| 57 | Group and college tour planning guide | Experience | `/guides/planning-a-group-tour` | P3 |
| 58 | Corporate offsite destinations near Tamil Nadu | Experience | `/guides/corporate-offsite-destinations-south-india` | P3 |
| 59 | Luxury Maldives and Dubai section (only with real inventory) | Luxury | sections on the destination pages | P3 |
| 60 | Customer trip stories (case studies with photos) | E-E-A-T | `/stories/{slug}` | P2 |

**Doorway-page guardrail:** do **not** create "Dubai packages from Salem", "Dubai packages from Madurai" and "Dubai packages from Tuticorin" as near-identical pages. Use one Dubai page with a "Departing from" section. The three location pages carry the local intent.

---

## 10. Competitor Analysis

**Limits:** No ranking, backlink or authority data was available, and competitor sites were not crawled. Each competitor below was observed in search results for the target queries. Comparisons use only what those results show. Treat this as a shortlist to benchmark with Semrush or Ahrefs.

### Direct and local competitors (same cities, similar service)

| # | Competitor | Where seen | Observed positioning | Gap for Christ Holidays |
|---|---|---|---|---|
| 1 | **Riya Travel, Salem (Swarnapuri)** | WeddingWire honeymoon listing | National brand branch, "incorporated 1980" | Compete on founder-led, personal service. You can't match its heritage. |
| 2 | **Thomas Cook, Salem (Omalur, Meyyanur)** | WeddingWire listings | Europe, Dubai and Thailand honeymoons; a listing shows "₹35,000 per person" starting prices | They show prices; you don't. |
| 3 | **SOTC, Salem and Madurai (KK Nagar)** | WeddingWire; SOTC store locator | National brand with GBP-style store pages per branch | Store-locator pages with full NAP are what you lack. |
| 4 | **Madurai Holidays** | TourTravelWorld profile | Madurai tour operator: hotels, cabs, train, passport and visa | Similar scope; local directory presence. |
| 5 | **Madurai Mani Travels** | Google Business listing | Madurai tour operator with a GBP presence | GBP presence in Madurai. |
| 6 | **Altima Travels / Canaan Travel Hub, Thoothukudi** | TourTravelWorld | Thoothukudi operators with listed packages | Directory listings with package prices. |

### Large marketplaces and aggregators (they set the SERP baseline; you can't outrank them on head terms)

| # | Platform | Observed |
|---|---|---|
| 7 | **TravelTriangle** | Has city-origin pages ("tour packages from Salem", "from Madurai", "Kerala tour from Madurai") with "from ₹" prices, ratings ("4.8/5, 123,417 reviews") and hundreds of paginated listings. It dominates "from {city}" queries. |
| 8 | **Thomas Cook India / SOTC (online)** | Origin-city pages, for example "Dubai tour packages from Coimbatore" at ₹53,173 for 5N/6D. |
| 9 | **Pickyourtrail** | Origin-city pages, for example Dubai from Chennai "starting ₹41,343". This is a Chennai-based brand with strong South India relevance. |
| 10 | **Thrillophilia / Holidify / Flamingo Travels / TourMyIndia** | Destination-plus-origin pages with FAQs ("no direct flights from Coimbatore to Dubai…"). |

### Pattern across competitors, and the gaps you can use
- **Everyone else shows a "from ₹" price.** You are the only one in this set that shows none.
- **Aggregators win on breadth, not trust.** Search summaries noted mixed reviews ("expected better local knowledge"). Your advantages are a named, credentialed founder, three local offices, and a WhatsApp line answered by a person. Lead with that: "Speak to our Madurai office" plus real photos and reviews.
- **National chains win on brand, not personal service.** Counter with case studies and Tamil-language support (if offered), which none of these results showed.
- **Nobody in these results had strong first-party guides** for Tamil Nadu departures, such as "Dubai from Madurai: flight routes via Chennai/Colombo, best months, cost". That is a winnable long-tail position.
- **Tamil-language content:** no competitor in these results targeted Tamil queries. A Tamil version of the top pages (with hreflang `ta-IN`) is a later-stage opportunity, if staff can write it well.

---

## 11. Schema Markup Audit

### Present and valid (VERIFIED; all JSON-LD parses)

| Type | Where | Notes |
|---|---|---|
| `WebSite` | All pages (graph) | Fine. No `SearchAction`, which is correct because there is no site search. |
| `Organization` + `TravelAgency` | All pages (graph) | Has `legalName`, `logo`, `email`, `telephone`, `founder`, `contactPoint`×3, `subOrganization`×3. |
| `Person` (founder) | All pages (graph) | Has `jobTitle`, `image`, `description`, `worksFor`. |
| `TravelAgency` + `LocalBusiness` ×3 | All pages (graph); repeated on each location page with the same `@id` | Consistent. |
| `BreadcrumbList` | All inner pages | Correct item URLs. |
| `FAQPage` | Home, `/faq`, and 29 catalog pages | Valid, but no rich-result eligibility (Google restricted FAQ rich results to authoritative government and health sites in 2023). Keep it only where the Q&A is genuinely unique. |
| `ItemList` | `/tour-packages` | Lists all 13 samples. |
| `TouristTrip` | 13 package pages | Has `itinerary` and `provider`. |

### Errors and gaps

| ID | Issue | Priority | Fix |
|---|---|---|---|
| SCH-01 | No `sameAs` on Organization or Person | High | Add every official profile URL. |
| SCH-02 | Branch `PostalAddress` has only locality, region and country. No `streetAddress`, `postalCode`, `geo`, `openingHoursSpecification` or `hasMap`. | High | Depends on publishing the real addresses (LOC-01). Without a street address, Google treats these as weak LocalBusiness entities. |
| SCH-03 | No `foundingDate` | Medium | Add it after reconciling the date (GEO). |
| SCH-04 | `TouristTrip` has no `offers`, `touristType` is generic, and there is no `image` | Medium | Add `offers: {@type: Offer, price, priceCurrency: "INR", availability, validFrom, priceSpecification}` once indicative prices exist. Add `image` and per-package `touristType` ("Honeymooners", "Families"). |
| SCH-05 | No `Article` / `BlogPosting` with `author` → `Person` | Medium (once guides exist) | Add to every guide, with `datePublished`/`dateModified` and an author `@id`. |
| SCH-06 | No `Review` / `AggregateRating` | Medium | Only mark up first-party reviews collected on the site. Self-serving review stars for LocalBusiness/Organization are not shown by Google, but the markup still helps entity understanding. Never copy Justdial or Google reviews into markup. |
| SCH-07 | `Product` is not used | — | Correct. Do not add `Product` to tours; `TouristTrip` + `Offer` is the right model. |
| SCH-08 | No `WebPage` nodes | Low | Optional: `WebPage` with `about`, `primaryImageOfPage` and `isPartOf: #website`. |

**Recommended architecture:** one `@graph` per page containing:
- `WebSite`
- `Organization`/`TravelAgency` (with `sameAs`, `foundingDate`, full `address`)
- `Person` (founder plus authors)
- three branch `TravelAgency` nodes (full NAP, `geo`, hours, `hasMap`)
- the page node (`WebPage` / `CollectionPage` / `Article` / `TouristTrip`)
- `BreadcrumbList`

Link everything by `@id`. Validate with the Rich Results Test and validator.schema.org on every template after deployment.

---

## 12. Performance Audit (actual Lighthouse 12 lab results)

**Method:**
- Lighthouse 12 CLI, local headless Chromium, run against the live URLs on 2 December 2026.
- Default mobile emulation (Moto G Power, slow 4G throttling) and `--preset=desktop`.
- The test machine is not in India, so TTFB reflects a Vercel edge cache HIT near the tester.
- These are lab results, **not field Core Web Vitals**. CrUX/PSI field data was unavailable (HTTP 429). INP cannot be measured in the lab; TBT is the proxy.

| Page | Device | Perf | SEO | A11y | Best Practices* | FCP | LCP | TBT | CLS | Speed Index | Page weight |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | Mobile | **96** | 100 | 100 | 96 | 1.1 s | 2.4 s | 170 ms | 0 | 1.5 s | 498 KiB |
| `/` | Desktop | **100** | 100 | 100 | 96 | 0.3 s | 0.7 s | 10 ms | 0 | 0.4 s | 954 KiB |
| `/international-tour-packages/middle-east/dubai` | Mobile | 98 | 100 | 100 | 96 | 0.9 s | 2.3 s | 60 ms | 0 | 0.9 s | 343 KiB |
| `/tour-packages/kerala-5-days-4-nights` | Mobile | 97 | 100 | 100 | 96 | 0.9 s | 2.4 s | 70 ms | 0 | 0.9 s | 351 KiB |
| `/contact` | Mobile | 97 | 100 | 100 | 96 | 0.9 s | 2.1 s | 150 ms | 0 | 1.0 s | 323 KiB |
| `/about` | Mobile | 98 | 100 | 100 | 96 | 0.9 s | 2.2 s | 90 ms | 0 | 0.9 s | 379 KiB |

\*The 4-point Best Practices deduction is `errors-in-console`, caused by **this test environment blocking googletagmanager.com**. It is not a site defect.

Root HTML responded in about 30 ms (Vercel CDN `x-vercel-cache: HIT`, statically prerendered).

**Opportunities (all minor):**

| ID | Finding | Evidence | Fix | Priority |
|---|---|---|---|---|
| PERF-01 | Desktop homepage serves oversized images | `uses-responsive-images`: estimated 277 KiB savings | Tighten `sizes` on the destination explorer and polaroid images in `src/app/page.tsx` (for example the polaroids render about 240 px but are requested from the 640 w srcset). | Low |
| PERF-02 | The LCP hero image could be discovered earlier | `lcp-discovery-insight` flagged on mobile and desktop | Hero uses `priority` with `fill`. Check that a `<link rel=preload>` with `fetchpriority=high` is emitted, and use `quality={70}`. The source `hero.jpg` is 665 KB; re-export it at about 2400 px wide, under 300 KB. | Low |
| PERF-03 | Unused and legacy JavaScript | 29 KiB unused, 14 KiB legacy | Set a modern `browserslist` and check that client components (`Reveal`, `DestinationExplorer`) aren't over-hydrating. | Low |
| PERF-04 | DOM size of 888 elements on home | — | Acceptable. Watch it as content grows. | Low |
| PERF-05 | Third-party: only GA4 (`afterInteractive`) | Main-thread impact 0 ms | No action. Keep GTM/pixels to a minimum. | — |

**Next step:** add a PSI API key or check Search Console's Core Web Vitals report to get **field** data for Indian mobile users on 4G. Lab results are excellent, but field data is what ranks.

---

## 13. Website Bugs and Functional Testing

**Tested** (Playwright against live, desktop 1366×900 and Pixel 7):
- all 56 pages for broken images and horizontal overflow
- mobile menu open/close and links
- desktop dropdown keyboard access
- FAQ accordion
- destination explorer tabs
- the home trip form
- the contact enquiry form (empty, invalid and valid input)
- `tel:`, `mailto:` and `wa.me` link formats

| Bug ID | URL | Steps to reproduce | Expected | Actual | Severity | Recommended fix |
|---|---|---|---|---|---|---|
| BUG-01 | `/contact` (and every page using `EnquiryForm`) | Enter Name "QA Test", Phone "abc", Email "not-an-email" → Send on WhatsApp | Phone and email rejected with an inline error | Form accepts both and opens WhatsApp with "Phone: abc" | Medium | In `src/components/EnquiryForm.tsx`, validate phone (`/^\+?[0-9\s-]{10,15}$/`) and validate email when present. Add `inputMode="tel"`. |
| BUG-02 | All pages with forms | Submit any enquiry | The lead is recorded somewhere the business controls, and a confirmation is shown | Only `window.open(wa.me…)`. Nothing is stored or emailed. Desktop users without WhatsApp Web land on a WhatsApp interstitial, and the lead is lost if they abandon it. | **High** | Add a server action or API route that stores the lead (sheet, CRM or email via Resend) **and** then offers WhatsApp. Show an on-page "Thanks, we'll call you within X hours". |
| BUG-03 | All pages | Click any WhatsApp, `tel:` or form submit | A GA4 event (`generate_lead`, `click_whatsapp`, `click_call`) | No events: only the base GA config runs (`src/app/layout.tsx`); `grep gtag(` finds no event calls | **High** | Add `gtag('event', …)` on click handlers, or use GTM click triggers. Mark them as key events in GA4. |
| BUG-04 | `/` | Click "Family Holidays → Learn more" | A family holidays page | Opens `/travel-experiences/group-tours` | Medium | See ONP-08. |
| BUG-05 | `/legal/privacy-policy` | Read "Cookies and logs" | It discloses analytics cookies | Says the site "does not include a marketing tracker", but GA4 `G-6KYT5MDJXE` loads on every page and sets `_ga` cookies | **High** (legal/trust) | Disclose Google Analytics, its purpose, retention and opt-out. Review against the DPDP Act 2023. Consider a consent banner. |
| BUG-06 | `/` home trip form | Choose a date | Past dates blocked | `#trip-date` has no `min`, so past dates can be sent | Low | Set `min={today}`. |
| BUG-07 | Legacy URLs | Open `/about-us/` | 301 to `/about` | 308 → 404 | **Critical** | See TECH-01. |
| BUG-08 | `/does-not-exist` | View source | One robots meta tag | Two conflicting robots meta tags | Low | See TECH-03. |
| BUG-09 | Viewports 1024–1279 px (common laptops) | Load any page | Full desktop navigation | The primary nav is `hidden xl:flex`, so laptops at 1024–1279 px get the hamburger menu | Low | Consider showing the nav from `lg:` with condensed labels. Check with the analytics viewport report. |

**Working correctly (VERIFIED):**
- The mobile menu opens and shows 21 links.
- The accordion toggles `aria-expanded`.
- The Domestic/International tabs filter cards correctly.
- Keyboard Tab reveals and focuses dropdown items (`:focus-within`).
- The empty contact form shows an accessible `role="alert"` error.
- The home trip form blocks an empty submit with native validation.
- `tel:` links use E.164 format.
- `wa.me` links pre-fill context-specific messages.
- No JavaScript errors were seen on any page (GTM excluded as above).

---

## 14. Local SEO and Reputation

| ID | Finding | Evidence | Priority | Fix |
|---|---|---|---|---|
| LOC-01 | **No street addresses on the site** | `/contact`: "Street addresses are not listed on this website". The FAQ says the same. Location pages say "shared when you arrange a visit". | **Critical** | Publish the full address, PIN code, opening hours and an embedded map for each **real, staffed** office. Without an address a page cannot be a strong local landing page, and Google cannot match the site to a GBP pin. |
| LOC-02 | NAP and founding inconsistent across the web | THIRD-PARTY: the old site and Justdial show "32, Advaitha Ashram Road, Opp. New Bus Stand Road, Swarnapuri, Salem 636004", Justdial says "founded 2007", and the old site says 2012. The owner confirmed 2012 as the official founding year. Phone numbers also reportedly differ between sources. | **Critical** | Build a citation sheet (Justdial, Sulekha, IndiaMART, TourTravelWorld, Facebook ×2, Instagram, GBP ×3, MCA) and correct each listing to one NAP per office. |
| LOC-03 | Google Business Profiles not linked or verified from the site | No GBP link, `hasMap` or review link anywhere | High | Claim or verify one GBP **per staffed office**, with primary category "Travel agency", secondary "Tour operator" and "Visa consultant" if true. Link each from its location page and from `sameAs`. |
| LOC-04 | Reviews not used | THIRD-PARTY: Justdial reported 4.8★ from 188 reviews. The site shows zero. | High | Show a review widget or quotes with a source link and date. Start a GBP review request after every trip (WhatsApp template with a direct review link). Reply to every review. |
| LOC-05 | Two Facebook pages | THIRD-PARTY: `facebook.com/Christholidays/` and `facebook.com/people/Christ-Holidays-Travels-Pvt-Ltd/61551403841867/` | Medium | Merge them, or mark one as official. |
| LOC-06 | Location pages are thin (about 205 words, near-identical template) | VERIFIED | High | Add per-office content: manager name and photo, office photos, landmark directions, nearest airport and railway, departures popular from that city, local reviews, and a map. |
| LOC-07 | No service-area language for nearby towns | VERIFIED | Medium | Mention genuinely served towns on each location page (Salem: Namakkal, Erode, Dharmapuri; Madurai: Dindigul, Virudhunagar, Theni; Thoothukudi: Tirunelveli, Tiruchendur). Do **not** create pages for towns without an office. |
| LOC-08 | Possible branch-listing gaps | THIRD-PARTY: no Justdial result found for the Madurai or Thoothukudi branches | Medium | Verify that these branches are real staffed offices before listing them. If they are, create GBP and Justdial listings. If they are phone-only, present them as "service areas" instead. |

**No fake locations:** GBP must only be created where staff serve customers at that address during stated hours.

---

## 15. Conversion Rate Optimization

### Can a visitor quickly…

| Question | Verdict | Evidence |
|---|---|---|
| Understand the agency? | Partly | Clear value line; the founder story is buried on `/about` |
| Discover destinations? | Yes | Destination explorer and nav |
| Compare packages? | **No** | No prices, hotel tiers or comparison |
| Understand inclusions? | Weakly | Generic "Often included" lists, identical for every package |
| View itineraries? | Yes, for 13 samples | Short (one line per day) |
| Find pricing or request a quote? | Quote only | "Enquire for price" everywhere |
| Contact the company? | **Yes, strongly** | Phones in the header, WhatsApp everywhere |
| Enquire via WhatsApp? | Yes | Pre-filled, context-aware messages |
| Trust the company before paying? | **No** | No reviews, address, accreditations, GST/CIN, office photos, trip photos or payment safeguards |

### Main barriers, in order
1. Missing trust proof (CRO-01).
2. No price anchors (CRO-02).
3. WhatsApp-only capture with no tracking (BUG-02, BUG-03).
4. Defensive copy. Phrases such as "Weather is never guaranteed", "Approval is not guaranteed", "No confirmed fares are published", "Shopping time does not need to be booked" and "The street address is shared when you visit" appear repeatedly and read as evasive (CRO-03).
5. The mobile header uses about 230 px (27%) of the first screen on a Pixel 7 for four phone blocks before the hero, and there is no sticky CTA once the user scrolls (CRO-04).

### Recommendations

| ID | Change | Where | Priority |
|---|---|---|---|
| CRO-01 | Add a trust bar under the hero showing "Since 20XX", "N trips planned", "4.8★ on Google/Justdial (N reviews)" with a link, accreditations (IATA/TAAI/TAFI/MoT, only if held), and "GST-registered Pvt. Ltd.". Add a testimonials carousel with name, city, trip and photo. Add an office photo strip. | Home, destination pages, contact | Critical |
| CRO-02 | Show "From ₹X per person" on every package card, with a tooltip listing the assumptions. | Home cards, `/tour-packages`, destination pages | High |
| CRO-03 | Rewrite the hedges positively. For example, "Prices change with dates and hotels" becomes "Get an exact quote in 2 hours: tell us your dates." Keep the disclaimers in the terms and quote, not in every intro. | Site-wide copy | High |
| CRO-04 | Mobile: collapse the four phone blocks into one "Call" button with a branch picker, and add a sticky bottom bar (Call · WhatsApp · Enquire) after scrolling. | `src/components/Header.tsx`, new `StickyCta` | High |
| CRO-05 | Two-step enquiry form: step 1 asks destination, month and travellers; step 2 asks name and phone. Store the lead, then offer "Continue on WhatsApp". Show the response-time promise. | `EnquiryForm`, `TripForm` | High |
| CRO-06 | Add an enquiry form to every destination page. Today only a WhatsApp band and "Contact form" link appear there. | `CatalogView` | Medium |
| CRO-07 | Add a "How payment works" block (advance %, balance date, GST invoice, accepted methods). Wary first-time international buyers need it. | Package and destination pages | Medium |
| CRO-08 | Package pages: richer days (hotel area, meals, transfer type), a hotel tier selector, and "Customise this trip" as the CTA. | `tour-packages/[slug]` | Medium |
| CRO-09 | Hero: replace the generic stock lake with a real customer trip photo or a destination montage. Keep the WhatsApp CTA. Add a secondary "See packages" button. | Home | Low |
| CRO-10 | Exit-intent or scroll-depth offer for a "Free itinerary PDF" in exchange for name and phone. Use only if lead storage exists. | Destination pages | Low |

---

## 16. Missing Opportunities (summary)
- A blog or guides hub (0 articles today).
- Indicative pricing.
- Reviews and testimonials on site.
- Street addresses, maps and opening hours.
- `sameAs` and social links (Instagram, Facebook): no outbound social links on any page.
- Family holidays and customised holidays pages.
- Visa service pages per country.
- Combo packages (Singapore + Malaysia, Dubai + Abu Dhabi).
- Departures from nearby airports (Madurai IXM, Tuticorin TCR, Salem SXV, Coimbatore CJB, Chennai MAA) on every international page.
- Per-page OG images for WhatsApp sharing.
- Lead storage and analytics events.
- Redirects for legacy URLs.
- Tamil-language versions of the top pages (later stage).
- YouTube and Instagram reels embedded on destination pages (E-E-A-T through first-hand footage).
- An email or WhatsApp broadcast list for seasonal offers.

---

## 17. Recommended Website Architecture

```
/
├── /tour-packages/                         (all itineraries; filters: domestic/international/theme/duration)
│   └── /tour-packages/{destination}-{n}-nights-{theme?}
├── /domestic-tour-packages/
│   ├── /south-india/   kerala, munnar, ooty, kodaikanal*, coorg, goa, tamil-nadu*
│   ├── /north-india/   kashmir, himachal (manali → redirect), rajasthan, golden-triangle*
│   ├── /north-east-india/  (rename of /east-india, 301)
│   └── /islands/       andaman, lakshadweep* (only if sold)
├── /international-tour-packages/
│   ├── /asia/          singapore, malaysia, thailand, bali, maldives, sri-lanka, vietnam*
│   ├── /middle-east/   dubai, abu-dhabi section, oman* (confirm)
│   ├── /europe/        switzerland*, france*, … (only once real itineraries exist)
│   └── /africa, /americas  (keep as enquiry pages, or noindex until content exists)
├── /travel-experiences/
│   ├── honeymoon-packages, family-holidays*, group-tours, corporate-tours
├── /customised-holidays*
├── /travel-services/
│   ├── visa-assistance* (+ country sections), flight-booking*, hotel-booking*
├── /guides/*                               (visa, best-time, comparisons, checklists, seasonal)
├── /stories/*                              (customer trip case studies)
├── /reviews*
├── /about/  (+ /about/dr-b-absal-sherif*, /about/team*)
├── /locations/  salem, madurai, thoothukudi  (full NAP, map, hours, reviews)
├── /contact, /faq, /legal/*
```

\* = new page

**Linking rules:**
- Each guide links to 1–3 destination money pages.
- Each destination page links to its region hub, 2–4 sibling destinations, its itineraries, its visa guide, and the nearest office.
- Breadcrumbs follow the folder structure, as they do today.

---

## 18. 90-Day SEO Growth Roadmap

**Owner key:**
- **Dev:** the agency maintaining this repo
- **SEO:** SEO lead
- **Biz:** owner or founder, the person who holds facts, prices and photos
- **Content:** writer
- **Ops:** office staff

### Days 1–7: Critical fixes

| Task | Issue IDs | Owner | Depends on | Effort | KPI and verification |
|---|---|---|---|---|---|
| Export old URLs from GSC and add 301 redirects | TECH-01, BUG-07 | SEO + Dev | GSC access | M | 0 legacy URLs returning 404 in the GSC Pages report within 14 days |
| Decide the canonical company facts (name, founding story, NAP ×3, hours) | LOC-02, GEO | Biz | — | S | One signed-off fact sheet |
| Publish addresses, maps and hours on `/contact` and `/locations/*`; remove "address not listed" copy | LOC-01 | Dev | Fact sheet | S | Addresses live on all four pages |
| Claim or verify GBP for each staffed office and link them | LOC-03 | Biz + SEO | Fact sheet | M | 3 verified GBPs (or as many as are real) |
| Add GA4 events for WhatsApp, call, email and form submit; mark them as key events | BUG-03 | Dev | — | S | Events visible in GA4 DebugView |
| Store leads server-side, then hand off to WhatsApp | BUG-02 | Dev | Choice of store | M | 100% of form submissions in the lead store |
| Fix form validation and the past-date picker | BUG-01, BUG-06 | Dev | — | S | Manual retest |
| Update the privacy policy to disclose GA4 | BUG-05 | Biz + Dev | — | S | Published |
| Fix the package meta descriptions, homepage title and H1, about/contact titles | ONP-01–04 | Dev | — | S | Recrawl shows new tags |
| Fix the sitemap `lastmod`, 404 robots tag, favicon and `Host` line | TECH-02–05 | Dev | — | S | `curl` checks |
| Resolve the other subdomains | TECH-08 | Biz + Dev | — | S | `site:` search clean |
| Fix the Family Holidays and Paris links | ONP-08, ONP-09 | Dev | — | S | Click test |

### Days 8–30: SEO foundation

| Task | Issue IDs | Owner | Depends on | Effort | KPI |
|---|---|---|---|---|---|
| Correct all citations (Justdial, Facebook ×2, Instagram, IndiaMART, Sulekha, TourTravelWorld) | LOC-02, LOC-05 | Ops + SEO | Fact sheet | M | 100% NAP match in the citation sheet |
| Schema upgrade: `sameAs`, `foundingDate`, full address, `geo`, hours, `hasMap` | SCH-01–03 | Dev | GBP URLs | S | Rich Results Test passes; 0 errors |
| Trust bar, testimonials, office photos, accreditations | CRO-01, LOC-04 | Biz + Dev | Reviews and photos collected | M | On-page; track enquiry rate |
| Review-request process after every trip | LOC-04 | Ops | GBP | S | +20 new GBP reviews in 30 days |
| Mobile header slimming and sticky CTA bar | CRO-04 | Dev | — | M | Mobile CTA click rate (from BUG-03 events) |
| Indicative "from" prices on the top 8 packages | ONP-06, CRO-02 | Biz + Dev | Rates | M | Prices live and dated |
| Rebuild the 6 P1 destination pages to the template (Dubai, Singapore, Malaysia, Kerala, Kashmir, Andaman) | ONP-05, AEO | Content + SEO + Biz | Prices, photos | L | 1,200+ useful words each; GSC impressions for "{destination} tour package" |
| Replace templated FAQs with specific ones on rebuilt pages; stop duplicating the home FAQ | ONP-07 | Content | Rebuilds | M | Unique FAQs per page |
| Resolve cannibalisation (Middle East hub, sample-package titles) | §6.5 | SEO + Dev | — | S | One URL ranking per query in GSC |
| Internal-link modules ("Similar destinations", "Combine with") | ONP-11 | Dev | — | M | Every destination page has ≥8 inlinks |
| Founder author page, plus `Person` `sameAs` | GEO | Content + Dev | LinkedIn URL | S | Live |
| Location pages enriched (manager, photos, directions, local departures) | LOC-06, LOC-07 | Content + Biz | Photos | M | Each above 500 unique words |
| Get PSI field data with an API key, or watch the GSC CWV report | PERF | SEO | Key | S | All URLs "Good" in CrUX |

### Days 31–90: Organic growth

| Task | Owner | Depends on | Effort | KPI |
|---|---|---|---|---|
| Rebuild the remaining 10 destination pages and hubs | Content + SEO | Template proven | L | All destination pages above 1,000 useful words |
| Launch `/guides/`, publishing 2–3 guides per week from the list of 60 (visa guides and seasonal pieces first; Christmas/New Year and summer-holiday guides are time-sensitive) | Content + SEO | Author page | L | 20+ guides by Day 90; guide → destination click-through tracked |
| New pages: family holidays, customised holidays, visa assistance, Singapore + Malaysia combo, Kodaikanal (confirm), Vietnam (confirm) | Content + Dev | Biz confirmation | L | Indexed; impressions in GSC |
| Customer trip stories (4–6 case studies with photos and video) | Biz + Content | Customer consent | M | Live; used in social |
| Digital PR and links: local press feature on the founder, association listings, college and corporate partnerships, supplier partner pages | SEO + Biz | Fact sheet | M | 10+ new referring domains (measure in Ahrefs/GSC Links) |
| Per-destination OG images | Dev | — | S | WhatsApp share previews correct |
| Two-step enquiry form; A/B test the hero | Dev + SEO | Lead storage | M | +25% enquiry conversion rate vs Days 8–30 baseline |
| Optional `llms.txt` with company facts | Dev | Fact sheet | S | Live |
| Monthly AI-visibility test: ask ChatGPT, Perplexity, Gemini and Copilot "best travel agency in Madurai/Salem/Tuticorin" and five destination questions, and log whether the brand is cited | SEO | — | S per month | Baseline Day 30, then a trend |
| Evaluate Tamil-language versions of the top 5 pages | SEO + Biz | Writer available | M | Decision documented |

### KPIs to report monthly (set the baseline on Day 7, once tracking exists)

| Metric | Source | Day-90 target (indicative) |
|---|---|---|
| Organic clicks and impressions | GSC | Track the trend. There is no baseline today, so no number is invented. |
| Non-brand queries with impressions | GSC | Increase month on month |
| Pages indexed / legacy 404s | GSC | All 56+ indexed; 0 legacy 404s |
| Key events (WhatsApp, call, form) by landing page | GA4 | Baseline in week 2, then +25% |
| GBP calls, direction requests, website clicks | GBP Insights | Baseline, then trend |
| Review count and average rating | GBP | +60 reviews in 90 days; ≥4.7 |
| Referring domains | GSC Links / Ahrefs | +10 |
| Core Web Vitals (field) | CrUX / GSC | All "Good" |
| AI citation log | Manual monthly test | First documented citation |

---

## Sources consulted

**Live site (crawled 2 December 2026):** https://christholidaystravels.com/ plus its `robots.txt` and `sitemap.xml`.

**Search-engine result summaries** (THIRD-PARTY; summarised by the search tool, not visited directly):
- Instagram [@christholidays](https://www.instagram.com/christholidays/)
- Facebook [Christholidays](https://www.facebook.com/Christholidays/) and [Christ Holidays & Travels Pvt Ltd](https://www.facebook.com/people/Christ-Holidays-Travels-Pvt-Ltd/61551403841867/)
- [Justdial listing](https://www.justdial.com/Salem/Christ-Holidays-and-Travels-Pvt-Ltd-Near-Mangalavilash-Hotel-Swarnapuri/0427PX427-X427-170719094514-B9G4_BZDET)
- [thecompanycheck.com](https://www.thecompanycheck.com/org/christ-holidays-and-travels/26160b42f3)
- [besttoursandtravels.christholidaystravels.com](https://besttoursandtravels.christholidaystravels.com/) and [christholidaystravels.phoenixmartservice.in](https://christholidaystravels.phoenixmartservice.in/)
- Competitor and aggregator listings:
  - [TravelTriangle from Salem](https://traveltriangle.com/tour-packages/from-salem/page/4)
  - [TravelTriangle from Madurai](https://traveltriangle.com/international-tour-packages/from-madurai/page/11)
  - [TravelTriangle Kerala from Madurai](https://traveltriangle.com/packages/kerala-tour-from-madurai)
  - [Thomas Cook Dubai from Coimbatore](https://www.thomascook.in/holidays/international-tour-packages/dubai-tour-packages-from-coimbatore)
  - [Pickyourtrail Dubai from Chennai](https://pickyourtrail.com/packages-from-chennai/dubai)
  - [Flamingo Travels Singapore from Chennai](https://www.flamingotravels.co.in/international-tour-packages/singapore-packages-from-chennai)
  - [Thrillophilia Dubai from Coimbatore](https://www.thrillophilia.com/cities/dubai/tours/from-coimbatore)
  - [Riya Travel Salem (WeddingWire)](https://www.weddingwire.in/honeymoon/riya-travel-salem--e224623)
  - [Thomas Cook Meyyanur (WeddingWire)](https://www.weddingwire.in/honeymoon/thomas-cook-meyyanur--e202615)
  - [SOTC Salem (WeddingWire)](https://www.weddingwire.in/honeymoon/sotc-for-holidays-salem--e197575)
  - [SOTC Madurai store](https://stores.sotc.in/locator/madurai/kk-nagar/sotc-for-holidays-in-kk-nagar-madurai--8DNOGv/home)
  - [Madurai Holidays (TourTravelWorld)](https://www.tourtravelworld.com/travel-agents/madurai-holidays-2132342/)
  - [Madurai Mani Travels (Google Business)](https://business.google.com/v/madurai-mani-travels/05033055325348100026/8ea6/_)
  - [TourTravelWorld Tuticorin packages](https://www.tourtravelworld.com/packages/tuticorin-holiday-packages.htm)
  - [TourMyIndia Thoothukudi](https://tourmyindia.com/states/tamilnadu/thoothukudi.html)
