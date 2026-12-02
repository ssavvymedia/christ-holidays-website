# Audit Progress Log: christholidaystravels.com

## Session 1: 2 December 2026

### Environment
- The Default cloud environment blocked all outbound hosts.
- A personal environment **`christ-holidays-website`** was created. It allows `christholidaystravels.com`, `www.christholidaystravels.com`, `pagespeedonline.googleapis.com` and package registries. Use it for future audit sessions.
- Still blocked from this environment:
  - competitor sites
  - `web.archive.org`
  - `googletagmanager.com` (this caused the GA "console error" in Lighthouse; it is not a site bug)
  - subdomains of the brand
- The PageSpeed Insights API with no key returned **429 (daily quota)**. A key is needed for field (CrUX) data.

### Completed
| Phase | Status | Output |
|---|---|---|
| Discovery: robots, sitemap, root files | Done | 56 URLs; root files checked |
| Full rendered crawl (Playwright) | Done | `url-inventory.csv` |
| Repo vs live parity | Done | Live = repo HEAD `d41c446` |
| Technical SEO (status, redirects, canonicals, headers, 404s, legacy URLs) | Done | Report §4 |
| On-page review of all 56 pages | Done | Report §5 |
| Keyword map (intent-based; **no volumes, no tool access**) | Done | Report §6 |
| AEO / GEO assessment (**no AI platform tested**) | Done | Report §7–8 |
| Content gaps plus 60 opportunities | Done | Report §9 |
| Competitor shortlist (from search results only; no metrics) | Done | Report §10 |
| Schema validation (all JSON-LD parsed) | Done | Report §11 |
| Lighthouse 12 lab tests, 5 pages mobile plus home desktop | Done | Report §12 |
| Functional QA (forms, nav, accordion, tabs, overflow, keyboard) | Done | Report §13 |
| Local SEO / reputation (public signals only) | Done | Report §14 |
| CRO | Done | Report §15 |
| Architecture plus 90-day roadmap | Done | Report §17–18 |

### Open items for the next session
1. **Search Console access:** pull the old-URL list for redirects (TECH-01), plus indexing, queries and CWV.
2. **GA4 access:** baseline traffic and landing pages.
3. **PSI API key:** field CWV for the home, destination, package and contact templates. Re-run Lighthouse from an India-region machine if possible.
4. **Keyword volumes:** run the §6 keyword list through Keyword Planner, Semrush or Ahrefs (location: India / Tamil Nadu) and add volume and difficulty columns.
5. **Backlinks:** Ahrefs or Semrush profile for the domain and the 10 competitors.
6. **Verify the THIRD-PARTY items** directly:
   - the Justdial rating and address
   - which Facebook page is official
   - the founding-date story
   - ownership of `besttoursandtravels.christholidaystravels.com` and `christholidaystravels.phoenixmartservice.in`
   - whether the Madurai and Thoothukudi offices are staffed premises
7. **GBP audit** with owner access: categories, description, photos, Q&A, review responses.
8. **AI visibility baseline:** manually query ChatGPT Search, Perplexity, Gemini and Copilot and record the results in a dated table.
9. **Re-test after fixes:** rerun the `crawl.js`/`qa.js`/Lighthouse procedure below.

### How to re-run the checks
- **Crawl:** Playwright with the proxy `http://127.0.0.1:33867`. Seed from `sitemap.xml`, follow internal links, and record status, title, meta, H1–H3, word count, links, images and JSON-LD.
- **Lighthouse:** `npx lighthouse@12 <url> --chrome-path=/opt/pw-browsers/chromium-*/chrome-linux64/chrome --chrome-flags="--headless=new --no-sandbox --proxy-server=http://127.0.0.1:33867" --output=json` (add `--preset=desktop` for desktop).
- **Legacy URLs:** `curl -I https://christholidaystravels.com/about-us/` should show one 301/308 to a 200 page.
