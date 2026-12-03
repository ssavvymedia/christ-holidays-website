# Fix Log: Session 2 (2 December 2026)

All fixes below were merged to `main` in PR #4 (commit `edade52`) and verified live on 3 December 2026. See `audit/HANDOVER.md` for the next steps.

## Verification
- `eslint`, `tsc --noEmit` and `next build` all pass.
- A local production build was crawled with Playwright: 57 pages, 0 broken links, 0 console errors, 0 mobile overflow, valid JSON-LD on every page, and one H1 per page.
- Lighthouse was run on the homepage, three times each against the original build (HEAD before fixes) and the fixed build, both served the same way by `next start`. Performance was 88–92 vs 90–92 and LCP was 3.3–3.4 s for both, so there is **no regression**. The live CDN is faster than `next start`, so the absolute numbers are lower than production.

## Fixed

| Audit ID | Fix | Files |
|---|---|---|
| TECH-01 / BUG-07 | 301 redirects for 21 known legacy URLs, for example `/about-us` → `/about`, `/contact-us` → `/contact`, `/services` → `/travel-services`, `/packages` → `/tour-packages`, `/domestic-packages`, `/international-packages`, `/home`, `/gallery`, `/privacy-policy`. The trailing-slash versions resolve in 2 hops (308 slash strip, then 308 to the target). | `next.config.ts` |
| TECH-02 | Sitemap no longer stamps every URL with the build time. `changefreq` and `priority` were removed (Google ignores them). The sitemap now has 57 URLs, including the new family page. | `src/app/sitemap.ts` |
| TECH-03 | The 404 page outputs one `noindex` robots tag. It previously had two conflicting tags; the redundant `index, follow` default was removed from the root layout. | `src/app/not-found.tsx`, `src/app/layout.tsx` |
| TECH-04 | `/favicon.ico` (16/32/48 px) generated from the existing app icon | `src/app/favicon.ico` |
| TECH-05 | Non-standard `Host:` line removed from robots.txt | `src/app/robots.ts` |
| TECH-06 | Security headers: HSTS with `includeSubDomains`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`. A CSP was **not** added; it needs testing on a preview deployment first. | `next.config.ts` |
| TECH-07 | Footer column headings changed from `<h2>` to `<p>` | `src/components/Footer.tsx` |
| ONP-01 | Homepage H1 changed to "Tour Packages from Salem, Madurai & Tuticorin". The "plan with experts" line moved into the intro. | `src/app/page.tsx` |
| ONP-02 | Homepage title is now "Tour Packages from Salem, Madurai & Tuticorin \| Christ Holidays" (62 characters) | `src/app/page.tsx` |
| ONP-03 | About and Contact titles no longer repeat the brand | `src/app/about/page.tsx`, `src/app/contact/page.tsx` |
| ONP-04 | Each of the 13 packages has its own 134–153-character meta description. The repeated "Enquire for the price. Enquire for the price…" is gone. | `src/data/packages.ts`, `src/app/tour-packages/[slug]/page.tsx` |
| §6.5 cannibalisation | Sample package titles changed to "{Destination} 5 Days 4 Nights Itinerary (Sample Plan)" so they don't compete with the destination pages. The Middle East hub description now covers the region instead of only Dubai. The homepage no longer emits a duplicate FAQPage schema (it stays on `/faq`). | same, plus `src/data/catalog.ts` |
| ONP-08 / BUG-04 | New page `/travel-experiences/family-holidays` with destination-specific FAQs. It is linked from the homepage card, the nav ("Family & Groups") and the footer. | `src/data/catalog.ts`, `src/app/travel-experiences/family-holidays/page.tsx`, `src/lib/site.ts` |
| ONP-11 | Footer now links Munnar, Coorg, Manali, Rajasthan and Andaman, which were the pages with the fewest internal links | `src/components/Footer.tsx` |
| BUG-01 | Enquiry form validates the phone (10–15 digits) and the email when given. Tested: "abc", "12345" and "not-an-email" are rejected, and "+91 96298 79026" and "9629879026" are accepted. | `src/components/EnquiryForm.tsx` |
| BUG-03 | GA4 events: `click_whatsapp`, `click_call`, `click_email` (site-wide delegated listener) and `generate_lead` (both forms). Verified in `dataLayer`. **Action for the site owner:** mark these as key events in GA4 Admin → Events. | `src/lib/analytics.ts`, `src/components/ClickTracker.tsx`, forms |
| BUG-05 | The privacy policy now discloses Google Analytics 4, its cookies, its purpose and how to opt out | `src/app/legal/privacy-policy/page.tsx` |
| BUG-06 | The trip date picker blocks past dates (the minimum is set on focus, so the static HTML never carries the build date) | `src/components/TripForm.tsx` |
| CRO-04 | Sticky mobile bar (Call · WhatsApp · Enquire) on phones. The four phone blocks are hidden from the mobile header, which drops from about 230 px to 120 px; the three branch numbers moved into the mobile menu under "Call an office". Desktop is unchanged. | `src/components/MobileCtaBar.tsx`, `src/components/Header.tsx`, `src/app/layout.tsx` |
| PERF-01 (partial) | The hero polaroid images request a 160 px size instead of the full srcset | `src/app/page.tsx` |

## Not fixed: these need information or decisions from the business

| Audit ID | What's needed |
|---|---|
| LOC-01, LOC-02, SCH-02, SCH-03 | Real street addresses, PIN codes, opening hours and map links for each **staffed** office, plus the agreed founding year and story. With those, add them to `src/lib/site.ts` and the `PostalAddress` in `src/lib/seo.ts`, and remove the "address not listed" copy. |
| SCH-01 | Confirm the official profile URLs (Instagram `@christholidays`? which of the two Facebook pages? Justdial? Google Business Profiles?), then add them as `sameAs` |
| TECH-01 (complete) | The full list of old URLs from Search Console's "Not found (404)" report. Add them to `legacyRedirects` in `next.config.ts`. |
| TECH-08 | Confirm ownership of `besttoursandtravels.christholidaystravels.com` and `christholidaystravels.phoenixmartservice.in` |
| BUG-02 | Choose where leads are stored (Google Sheet, CRM or email service). Forms still hand off to WhatsApp only, but they are now tracked. |
| ONP-05, ONP-06, CRO-01, CRO-02 | Indicative "from ₹" prices, customer reviews and testimonials, accreditations, office and trip photos, and the destination content rebuilds (audit §9) |
| LOC-03, LOC-04 | Google Business Profile claims and verification, and a review-request process |
| CSP header | Test a Content-Security-Policy on a preview deployment before enabling it |
