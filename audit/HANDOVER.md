# Christ Holidays & Travels Website: Final Handover

**Site:** https://christholidaystravels.com
**Repository:** `ssavvymedia/christ-holidays-website` (branch `main`)
**Hosting:** Vercel. Every push to `main` deploys to production automatically.
**Date:** 3 December 2026

This document has two parts:

- **Part A** lists what has already been done and is live.
- **Part B** is the task list for whoever continues the work (the Grok bot). Each task says what information is needed, which files to change and how to check the result.

Supporting files in this folder:

| File | Contents |
|---|---|
| `audit/AUDIT_REPORT.md` | The full audit, with every issue ID and its evidence |
| `audit/FIXES.md` | Detailed log of each fix |
| `audit/url-inventory.csv` | Every URL on the site, with its title and word count |
| `audit/PROGRESS_LOG.md` | Audit method and how to re-run the checks |

---

## Part A: What has been done

### A1. The audit (2 December 2026)

A complete audit of the live site covered:

- technical SEO and on-page SEO
- keywords
- AEO (answer engine optimisation) and GEO (generative engine optimisation)
- competitors
- content gaps
- schema
- performance
- functional QA
- local SEO
- conversion (CRO)

The full report with evidence is in `audit/AUDIT_REPORT.md`.

**Key findings:**

- **Performance was excellent.** Lighthouse scored 96–98 on mobile and 100 on desktop.
- **Content is thin.** Destination pages have about 200 unique words each, and no prices are shown.
- **The business has no single address and history online.** The site shows no street address, and third-party sites (Justdial and others) give different addresses and founding years.
- **Old URLs from the previous website led to 404 pages.**
- **Enquiries are neither tracked nor stored.** Forms open WhatsApp only.
- **The privacy policy said no analytics were used,** although Google Analytics is installed.

### A2. Fixes now live in production

Merged in [PR #4](https://github.com/ssavvymedia/christ-holidays-website/pull/4) (commit `edade52`). The deploy succeeded, and every item below was checked on the live site on 3 December 2026.

| # | Area | What was done | Status |
|---|---|---|---|
| 1 | Old URLs | 21 permanent redirects from old URLs to live pages: `/about-us` → `/about`, `/contact-us` → `/contact`, `/packages` → `/tour-packages`, `/privacy-policy`, `/services`, `/gallery`, `/domestic-packages`, `/international-packages`, `/honeymoon-packages` and others | Live ✅ |
| 2 | Sitemap | No longer stamps every page with the build date. Unused `changefreq` and `priority` fields removed. Now 57 URLs. | Live ✅ |
| 3 | 404 page | Outputs one "noindex" instruction instead of two conflicting ones | Live ✅ |
| 4 | Favicon | `/favicon.ico` added | Live ✅ |
| 5 | robots.txt | Non-standard `Host:` line removed | Live ✅ |
| 6 | Security headers | HSTS, nosniff, Referrer-Policy, X-Frame-Options and Permissions-Policy added | Live ✅ |
| 7 | Homepage SEO | Title and H1 are now "Tour Packages from Salem, Madurai & Tuticorin". Duplicate FAQ schema removed from the homepage (it stays on `/faq`). | Live ✅ |
| 8 | Page titles | About and Contact titles rewritten so they don't repeat the brand name | Live ✅ |
| 9 | Package pages | All 13 sample packages have their own meta description, and their titles are now "… Itinerary (Sample Plan)" so they don't compete with the destination pages | Live ✅ |
| 10 | New page | `/travel-experiences/family-holidays`, linked from the homepage, the menu ("Family & Groups") and the footer | Live ✅ |
| 11 | Internal links | Footer now links Munnar, Coorg, Manali, Rajasthan and Andaman | Live ✅ |
| 12 | Middle East page | Description now covers the whole region, not only Dubai | Live ✅ |
| 13 | Enquiry form | Phone (10–15 digits) and email are validated, and the phone field opens the number keypad on mobile | Live ✅ |
| 14 | Trip form | Past dates can no longer be chosen | Live ✅ |
| 15 | Analytics tracking | GA4 events `generate_lead`, `click_whatsapp`, `click_call` and `click_email` | Live ✅ |
| 16 | Privacy policy | Now discloses Google Analytics 4, its cookies and how to opt out | Live ✅ |
| 17 | Mobile | Sticky bottom bar (Call · WhatsApp · Enquire). The header is about 230 px → 120 px tall, and branch numbers moved into the menu. | Live ✅ |
| 18 | Images | Hero thumbnails request a smaller image size | Live ✅ |

**Checks run before the merge:**

- `eslint`, `tsc` and `next build` all passed.
- A Playwright crawl of 57 pages found 0 broken links, 0 console errors and 0 horizontal overflow.
- Lighthouse showed no performance regression.

---

## Part B: What Grok must do

### Ground rules for Grok

1. **Never invent business facts.** That means addresses, prices, reviews, ratings, founding dates, accreditations and customer names. If the owner hasn't supplied a fact, leave it out. A wrong address or a fake review does more harm than a missing one.
2. **Work on a branch and open a pull request.** Don't push directly to `main`, because `main` deploys straight to the live site.
3. **Before each merge,** run `npm run lint`, `npx tsc --noEmit` and `npm run build`. All three must pass.
4. After deploying, **check the live URL** for the item you changed.
5. **Stack:**
   - Next.js 16 (App Router), React 19, Tailwind 4 and TypeScript.
   - Before using any Next.js API, read the docs bundled at `node_modules/next/dist/docs/`.
6. **Where things live:**
   - Business data is in `src/lib/site.ts`.
   - Structured data (JSON-LD) is in `src/lib/seo.ts`.
   - Page content is in `src/data/catalog.ts` and `src/data/packages.ts`.
   - Redirects and headers are in `next.config.ts`.

### B1. Owner actions (no code needed)

The site owner does these, not Grok. Grok should remind the owner about them.

| # | Task | Where | Why |
|---|---|---|---|
| O1 | Mark `generate_lead`, `click_whatsapp` and `click_call` as **key events** | Google Analytics → Admin → Events | Until they are marked, GA4 doesn't count enquiries as conversions |
| O2 | Add the site to **Google Search Console** and submit `https://christholidaystravels.com/sitemap.xml` | search.google.com/search-console | Shows indexing status, search queries and old 404 URLs |
| O3 | **Claim and verify a Google Business Profile** for each staffed office (Salem, Madurai, Thoothukudi) | business.google.com | This is what makes the business appear in local "travel agency near me" results |
| O4 | Make the **name, address and phone identical** everywhere: Google, Justdial, Facebook, Instagram and IndiaMART | Each platform | Third-party listings currently show different addresses and founding years (2007, 2012, 2017) |
| O5 | Start a **review-request routine**: send the Google review link by WhatsApp after every trip | Google Business Profile | Reviews are the strongest local ranking and trust signal |
| O6 | Confirm whether the business owns `besttoursandtravels.christholidaystravels.com` and `christholidaystravels.phoenixmartservice.in` | DNS or the domain registrar | Unknown copies of the site can confuse Google and visitors |

### B2. Code tasks for Grok: waiting on information from the owner

Grok should ask the owner for the listed information first, then make the change.

#### G1. Add real office addresses (high priority)
- **Ask the owner for**, for each staffed office:
  - the street address and PIN code
  - opening hours
  - the Google Maps link
- **Files:**
  - `src/lib/site.ts`: add `streetAddress`, `postalCode`, `hours` and `mapUrl` to the `Branch` type and to each entry in `branches`.
  - `src/lib/seo.ts`: in `postalAddress()`, add `streetAddress` and `postalCode`. In `officeNode()`, add `openingHoursSpecification` and `hasMap`.
  - The location pages (`src/app/locations/*`) and `src/app/contact/page.tsx`: show the address, hours and a map link.
  - Remove the "Street addresses are not listed on this website" text in `src/app/contact/page.tsx` (around line 58), and the FAQ "Do you have a published street address?" in `src/lib/site.ts` (around line 170).
- **Check:** Google's Rich Results Test on `/locations/salem` shows a LocalBusiness with a full address.

#### G2. Confirm the founding year and story
- **Ask the owner:** which year is official? The site says 2017. Old listings say 2007 and 2012.
- **Files:**
  - `src/lib/site.ts`: `founder.founded`
  - `src/lib/seo.ts`: the organisation `description` (around line 140); add `foundingDate`
  - `src/app/about/page.tsx`: lines 13, 74, 87, 134 and 148
- **Check:** the same year appears everywhere on the site.

#### G3. Add official social profiles to the schema
- **Ask the owner for** the exact URLs of the official Instagram, Facebook (there are two pages; which one?), YouTube, Justdial and Google Business Profile.
- **File:** `src/lib/seo.ts`: add `sameAs: [ ... ]` to the Organization node. Optionally add icons to `src/components/Footer.tsx`.
- **Check:** Rich Results Test shows `sameAs` on the organisation.

#### G4. Redirect the remaining old URLs
- **Ask the owner for** a Search Console export from **Pages → Not found (404)** (available after O2).
- **File:** `next.config.ts`: add `{ source, destination }` entries to the `legacyRedirects` array. Point each one at the closest matching live page.
- **Check:** `curl -sIL https://christholidaystravels.com/<old-url>` ends at a 200 page.

#### G5. Store enquiries (lead capture)
- **Ask the owner** where leads should go: a Google Sheet, an email inbox or a CRM.
- **Files:**
  - Create a route handler or server action that saves the lead.
  - Call it from `src/components/EnquiryForm.tsx` and `src/components/TripForm.tsx` **before** WhatsApp opens.
  - Keep the WhatsApp hand-off.
  - Add a honeypot field to block spam.
  - Store all keys in Vercel environment variables, never in the code.
- **Check:**
  - A test enquiry arrives in the chosen destination.
  - GA4 still records `generate_lead`.
  - The privacy policy (`src/app/legal/privacy-policy/page.tsx`) says the form now stores details, and where.

#### G6. Prices, reviews, trust signals and photos
- **Ask the owner for:**
  - indicative "from ₹" prices per destination or package
  - real customer testimonials, with permission
  - accreditations (IATA, TAAI, Ministry of Tourism, and so on)
  - real office and trip photos
- **Files:**
  - `src/data/catalog.ts`: destination content
  - `src/data/packages.ts`: package prices
  - `src/app/page.tsx` and `src/app/about/page.tsx`: trust section
- **Schema:**
  - Add `offers` to TouristTrip **only** when a real price exists.
  - Add review markup **only** for genuine reviews shown on the page.
- **Check:** no invented numbers. Every price and review traces back to something the owner supplied.

### B3. Code tasks Grok can do now (no extra information needed)

#### G7. Expand the destination pages (content, high priority)
- Each destination page has about 200 unique words. Expand the top pages to 700–1,000 useful words each. Start with Kerala, Munnar, Ooty, Kodaikanal, Goa, Kashmir, Dubai, Singapore, Thailand, Maldives and Bali.
- **Cover, in each page:**
  - best time to visit (by month)
  - how to reach it from Salem, Madurai or Tuticorin (nearest airport or railway station, travel time)
  - ideal number of days
  - sample day plan
  - things to do
  - family, honeymoon and group suitability
  - visa notes (for international destinations)
  - five destination-specific FAQs
- **File:** `src/data/catalog.ts`.
- See audit §9 for the 60-item content plan.
- **Rules:**
  - Use only general travel facts that can be verified.
  - No prices unless the owner supplied them (G6).

#### G8. Write the blog and guide articles from the content plan
- Audit §9 lists 60 topics, for example "Kerala tour from Salem: 5-day plan", "Best time to visit Kashmir from Tamil Nadu" and "Dubai visa for Indians: checklist".
- Publish 2–4 a month. Link each one to its destination page.
- Add each new route to the sitemap. It is generated in `src/app/sitemap.ts`, so check that new routes appear there.

#### G9. Add a Content-Security-Policy header
- **File:** `next.config.ts`.
- The policy must allow:
  - Google Analytics (`www.googletagmanager.com`, `*.google-analytics.com`)
  - `wa.me`
  - Next.js inline scripts (use nonces or `'unsafe-inline'` for scripts at first)
- **Test it as `Content-Security-Policy-Report-Only` on a Vercel preview deployment first.** Enforce it only after the browser console shows no violations.

#### G10. Improve page speed further (optional)
- Live scores are already 96–98 on mobile. The remaining lab LCP opportunity is the homepage hero image.
- Check that it has `priority` and a correct `sizes` value.
- Keep checking with PageSpeed Insights after each change.

#### G11. Track AI-search visibility every month
- Each month, ask ChatGPT, Perplexity, Gemini and Copilot questions such as:
  - "best travel agency in Salem"
  - "Kerala tour package from Madurai"
  - "Dubai tour from Tuticorin"
- Record whether Christ Holidays is mentioned, and in which position.
- Keep a dated table in `audit/PROGRESS_LOG.md`.

### B4. Suggested order

| Week | Tasks |
|---|---|
| 1 | Owner: O1, O2, O3. Grok: collect the answers for G1, G2 and G3, then ship them in one pull request. |
| 2 | G4 (once Search Console has data), G5 lead storage, G9 CSP in report-only mode |
| 3–6 | G7 destination rewrites (3–4 pages a week), G6 as the owner supplies material |
| 7–12 | G8 articles (2–4 a month), O5 reviews, G11 monthly tracking, then re-run the audit checks in `audit/PROGRESS_LOG.md` |

### B5. How to check the live site after any deploy

```bash
B=https://christholidaystravels.com
curl -sL -o /dev/null -w '%{http_code} %{url_effective}\n' $B/about-us/
curl -sI $B/ | grep -iE 'strict-transport|x-content-type|referrer-policy|x-frame|permissions-policy'
curl -s $B/sitemap.xml | grep -c '<loc>'
curl -s $B/ | grep -o '<title>[^<]*'
```

Also run:

- **Google Rich Results Test** on `/`, `/locations/salem` and one destination page
- **PageSpeed Insights** on the homepage (mobile)
