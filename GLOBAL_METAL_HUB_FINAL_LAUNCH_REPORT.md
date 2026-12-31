# GLOBAL METAL HUB — FINAL LAUNCH & PRODUCTION DEPLOYMENT REPORT

**Launch Preparation Date:** 31 December 2026  
**Production Domain:** `https://gmhmetal.com`  
**Hosting Platform:** Netlify (Static SSG — `dist/`)  
**Workspace:** `c:\Users\sagar\Desktop\CodeHub\Global Metal Hub`  
**Application Stack:** React 19.3.1 · React Router 8.5.5 · TypeScript ~7.0.2 · Vite 8.4.2 (Rolldown SSG) · Oxlint 1.94.0 · Node v26.7.0 (Netlify pinned to `NODE_VERSION = "24"`) · pnpm 11.25.0  

---

## Executive Launch Status

The **Global Metal Hub** website has been transitioned completely from its pre-launch Coming Soon configuration to a **complete, public-ready, production B2B industrial metals platform** with **zero Coming Soon pages, zero demo/placeholder notices, zero TODO strings in production bundles, and zero build, lint, TypeScript, SEO, or browser errors**.

- **Production Build:** **VERIFIED & COMPLETE** (`dist/` generated with **433** indexable prerendered static HTML routes, `dist/404.html`, `dist/sitemap.xml`, `dist/robots.txt`, `dist/llms.txt`, `dist/llms-full.txt`, and `dist/__forms.html`).
- **Automated Verification Suites:** **100% PASSED** (`validate:data`, `lint`, `tsc -b`, `audit:seo`, `qa:verify`, `pnpm audit --prod`, and full `dist/` placeholder leak scan).
- **Real Headless Chrome Verification:** **150 / 150 page loads PASSED** across 6 viewports (`1920px`, `1440px`, `1024px`, `768px`, `430px`, `375px`), plus **6 / 6 interactive E2E user journeys PASSED** and **9 desktop & mobile screenshots visually inspected**.
- **Netlify Live Deployment:** **NOT EXECUTED FROM THIS WORKSPACE** (Netlify CLI is not installed and no Netlify API token or `.netlify` site link exists on this machine). Exact one-step deployment instructions for the existing Netlify production site are provided in Section 9.

---

## 1. Pages and Routes Inspected

All **433 indexable production routes** plus `dist/404.html` and the retired `/coming-soon` redirect path were statically audited (`audit:seo` & `qa:verify`), and **55 representative routes** (covering every page template, all 14 material categories, every requested product portfolio segment, calculators, query-parameterized routes, 404 probes, and `/coming-soon`) were loaded in real headless Chrome across Desktop (`1440px`), Mobile (`375px`), and a multi-viewport matrix (`1920px`, `1024px`, `768px`, `430px`) for **150 total Chrome page loads**:

| Route Group | Total Built Routes | Static Audit Coverage | Live Chrome Loads Verified | Status |
|---|---:|---:|---:|---|
| **Homepage & Corporate Pages** (`/`, `/about`, `/industries`, `/quality`, `/coating-and-surface-treatments`, `/technical-resources`, `/contact`, `/request-a-quote`, `/privacy-policy`, `/terms`) | 10 | 10 / 10 (100%) | 44 loads (Desktop + Mobile + Tablet + Wide) | **VERIFIED** |
| **Metal Weight Calculators** (`/calculators` + 15 product calculators `/calculators/pipe` through `/calculators/flanges`) | 16 | 16 / 16 (100%) | 14 loads (Index + Pipe, Sheet, Fittings, Flanges + prefilled query) | **VERIFIED** |
| **Catalogue Index & Level-1 Material Categories** (`/products` + all 14 materials: Stainless Steel, Duplex, Super Duplex, Carbon Steel, Alloy Steel, Aluminium, Brass, Copper, Nickel Alloys, Inconel, Hastelloy, Monel, Incoloy, Titanium) | 15 | 15 / 15 (100%) | 34 loads (all 15 routes × Desktop & Mobile + multi-viewport) | **VERIFIED** |
| **Level-2 Alloy Grades** (`/products/:materialSlug/:gradeSlug`) | 50 | 50 / 50 (100%) | Verified via static SSG, `qa:verify`, and drill-down checks | **VERIFIED** |
| **Level-3 Grade × Product Form Specifications** (`/products/:materialSlug/:gradeSlug/:productSlug` across 15 product forms; 408 unassigned combinations strictly excluded) | 342 | 342 / 342 (100%) | 46 loads (covering SS Pipes/Tubes/Plates/Sheets, CS Pipes/Flanges, Alloy Steel P11/4140, Duplex/Super Duplex, Nickel/Inconel/Hastelloy, Brass, Titanium, Fittings, Flanges, Aluminium 3003/5083/6061) | **VERIFIED** |
| **Query-Parameterized Routes** (`/products?form=pipes`, `/request-a-quote?material=...&notes=...`, `/calculators/pipe?material=...`) | Dynamic | Verified | 6 loads (Desktop + Mobile; 0 React hydration errors) | **VERIFIED** |
| **System 404 Handling** (`dist/404.html`, `/nonexistent-launch-probe`, `/products/aluminium/7075/coils`) | 1 | Verified | 4 loads (true HTTP `404`, `noindex, follow`, 0 JS exceptions) | **VERIFIED** |
| **Retired Pre-Launch Redirect** (`/coming-soon` → `301` → `/`) | Redirect | Verified absent from `dist/` | 2 loads (verified `301` redirect to live `/` in local mirror of `netlify.toml`) | **VERIFIED (Local); Live Netlify rule UNTESTED until deploy** |
| **Total Indexable Production Routes** | **433** | **433 / 433 (100%)** | **150 / 150 Chrome loads PASSED** | **PASS** |

---

## 2. Coming-Soon and Placeholder Content Removed

Every Coming Soon page, pre-launch toggle, demo message, empty placeholder section, and internal `TODO:` note was permanently removed from the codebase and production build:

1. **Removed Coming Soon Page, Styles & Helper Completely**
   - Deleted `src/pages/ComingSoonPage.tsx` (1,728 lines), `src/App.css` (1,990 lines of unused pre-launch CSS), and `src/lib/site/comingSoon.ts`.
   - Removed `"comingSoon": { "enabled": true, "routePath": "/coming-soon" }` from `src/data/site-config/site-config.json`, `src/types/site.ts`, and `src/lib/catalog/validator.ts`.
   - Simplified `src/App.tsx` so `/` unconditionally renders `<SiteLayout><HomePage /></SiteLayout>` with no `?preview=coming-soon`, `?preview=site`, or localhost bypass gating.
   - Removed `COMING_SOON_FAQS`, `getHomeEffectiveFaqs()`, `getComingSoonKeywords()`, the `/coming-soon` SEO route branch, the `(Pre-Launch)` homepage title/description branch, and `.gmh-cs-lead` speakable selector from `src/lib/seo/aeo.ts`, `src/lib/seo/keywords.ts`, `src/lib/seo/metadata.ts`, and `src/lib/seo/jsonld.ts`.
   - Removed `/coming-soon` prerendering from `src/entry-server.tsx` and `scripts/prerender.ts`, and updated `scripts/audit-seo.ts` and `scripts/qa-verify.ts` to assert that `dist/coming-soon/index.html` does **not** exist and `dist/index.html` contains zero Coming Soon or Pre-Launch copy.
   - Added permanent `301` redirects in `netlify.toml` from `/coming-soon` and `/coming-soon/*` to `/` so any legacy bookmarks or crawlers land directly on the live production homepage.

2. **Removed Enquiry Form Demo & Placeholder Notices**
   - Removed `mode: 'demo_placeholder'`, `demoDelayMs`, `"Frontend demonstration only — no backend API is connected yet"`, `"Enquiry Validated (Frontend Demonstration — Backend API Not Yet Connected)"`, and `.gmh-form-alert--demo` across `src/lib/enquiry/submitEnquiry.ts`, `src/components/forms/EnquiryForm.tsx`, `src/types/enquiry.ts`, and `src/styles/components.css`.
   - Replaced with production-grade enquiry submission supporting custom backend APIs (`VITE_ENQUIRY_API_URL`), Netlify Forms (`VITE_NETLIFY_FORMS_ENABLED=true` + `public/__forms.html`), and transparent Direct Email Dispatch (`mailto:sales@gmhmetal.com` + clipboard copy + `tel:+917506690181`).

3. **Replaced Empty "Editorial Hub Ready" Section on `/technical-resources`**
   - Completed Section 6 of `/technical-resources` (`src/data/technical-resources/technical-resources.json` & `src/pages/TechnicalResourcesPage.tsx`) with **6 factual Metallurgical Selection & Procurement Guides** strictly grounded in existing verified catalogue data (SS 304/304L/316L, Duplex S32205 vs. Super Duplex S32750, ASME B36.10M/B36.19M & BWG piping, Wrought Aluminium & Tempers under Hindalco reference, High-Nickel Superalloys Inconel 625/Hastelloy C276/Monel 400, and EN 10204 3.1 MTC & Traceability), each linking directly to its corresponding verified specification/calculator/quality page.
   - Renamed footer/navigation labels from `"Technical Resources & Blog"` to `"Technical Resources"` (`SiteFooter.tsx`, `navigation.json`) to eliminate any implied unbuilt blog expectation.

4. **Stripped Internal `TODO:` Strings from Production Data Bundles**
   - Removed `"TODO: ..."` notes and `todoFields` metadata from `src/data/company/company.json`, `src/data/contact/contact.json`, `src/data/quality/quality.json`, `src/data/quality/coatings.json`, `src/data/technical-resources/technical-resources.json`, and `src/types/corporate.ts` so zero `TODO` text ships in compiled JS bundles.

5. **Surfaced Verified Corporate Registration Details on `/about` & `/quality`**
   - Added a **Registered Business Identity** card to `src/pages/AboutPage.tsx` and **Verified Trade Registration + Order-Specific Mill Documentation** cards to `src/pages/QualityPage.tsx` using only verified GST registration details (`GLOBAL METAL HUB`, GSTIN `27CBYPC3668K1ZW`, Mumbai office) without fabricating any ISO or accreditation claims.

6. **Confirmed Zero Leaks Across Production Output**
   - Full regex scan of every `.html`, `.js`, `.css`, `.xml`, and `.txt` file in `dist/` confirmed **0 matches** for `coming soon`, `under construction`, `pre-launch`, `frontend demonstration`, `demo_placeholder`, `TODO:`, `FIXME`, and `editorial hub ready`.

---

## 3. Issues Identified During Final Launch Audit

| # | Area | Issue Identified | Severity |
|---|---|---|---|
| 1 | Production Root Route (`/`) | `site-config.json` still had `"comingSoon": { "enabled": true }` and `/coming-soon` remained prerendered, causing `dist/index.html` to serve the Coming Soon page with `(Pre-Launch)` metadata. | Critical |
| 2 | Enquiry Forms (Sitewide) | `submitEnquiry.ts` and `EnquiryForm.tsx` displayed `"Enquiry Validated (Frontend Demonstration — Backend API Not Yet Connected)"` on submission, exposing demo wording to live international buyers, and lacked Netlify Forms static detection markup or real `File` upload wiring. | High |
| 3 | `/technical-resources` Section 6 | `articles.items` was empty (`[]`), rendering an unfinished `"Verified Technical Articles & Guides — Editorial Hub Ready"` placeholder notice; footer/nav still labeled the link `"Technical Resources & Blog"`. | Medium |
| 4 | Production JS Bundles | Internal `"TODO: ..."` strings from `company.json`, `contact.json`, `quality.json`, `coatings.json`, and `technical-resources.json` were compiled directly into `dist/assets/corporate-data-*.js`. | Medium |
| 5 | Domain Verification Warning | `site-config.json` had `"siteUrlVerified": false`, triggering a validation warning in `pnpm run validate:data`. | Medium |
| 6 | Netlify Runtime Compatibility | `netlify.toml` pinned `NODE_VERSION = "22"`, whereas `package.json` runs native TypeScript scripts (`node scripts/validate-catalog.ts`, `node scripts/prerender.ts`), which require Node 22.18+ or Node 24 Active LTS without flags; `netlify.toml` also lacked `301` redirects for retired `/coming-soon` URLs. | Medium |
| 7 | Bundle Bloat from Retired CSS | Unused `src/App.css` (1,990 lines of Coming Soon CSS) added ~34.4 kB raw (~4.75 kB gzip) to every page's global stylesheet, and `ComingSoonPage.tsx` added ~32.6 kB raw (~6.8 kB gzip) to `index-*.js`. | Low |
| 8 | About & Quality Pages | Verified GST registration details already present in `company.json` (`officialDetails`) were not displayed on `/about`, and `/quality` showed a plain status notice instead of structured verified registration + MTC documentation cards. | Low |

---

## 4. Issues Fixed

All **8 identified launch blockers and polish items** were implemented and verified cleanly:

- **Removed all Coming Soon code, assets, routes, and toggles** (`ComingSoonPage.tsx`, `App.css`, `comingSoon.ts`, `App.tsx`, `entry-server.tsx`, `site-config.json`, `site.ts`, `validator.ts`, `metadata.ts`, `aeo.ts`, `keywords.ts`, `jsonld.ts`, `prerender.ts`, `audit-seo.ts`, `qa-verify.ts`, `README.md`).
- **Confirmed canonical production domain** (`"siteUrl": "https://gmhmetal.com"`, `"siteUrlVerified": true`), bringing `pnpm run validate:data` to **0 errors, 0 warnings**.
- **Upgraded Enquiry & RFQ system** (`public/__forms.html`, `src/lib/enquiry/submitEnquiry.ts`, `src/components/forms/EnquiryForm.tsx`, `src/types/enquiry.ts`, `src/styles/components.css`) with zero demo/placeholder text, full Netlify Forms build-time detection + `FormData` file upload support, custom API support, honeypot spam protection (`bot-field`), and transparent direct email dispatch + clipboard copy + telephone CTAs.
- **Completed `/technical-resources` Section 6** with 6 verified metallurgical/procurement guides and updated footer/nav labels from `"Technical Resources & Blog"` to `"Technical Resources"`.
- **Cleaned all JSON data files** (`company.json`, `contact.json`, `quality.json`, `coatings.json`, `technical-resources.json`, `corporate.ts`) to eliminate `TODO:` bundle leaks.
- **Enhanced `/about` and `/quality`** with factual GST-verified registration identity (`GLOBAL METAL HUB`, GSTIN `27CBYPC3668K1ZW`, Mumbai address) and honest MTC documentation disclosures.
- **Hardened `netlify.toml` and `public/robots.txt`**: upgraded build environment to `NODE_VERSION = "24"`, added `301` permanent redirects for `/coming-soon` and `/coming-soon/*` → `/`, added `X-Robots-Tag: noindex, nofollow` for `/__forms.html` and `Disallow: /__forms.html` in `robots.txt`, preserved strict HSTS + CSP + cache headers and true HTTP `404` handling.
- **Reduced production bundle sizes**: global CSS shrank from `152.63 kB` (`20.52 kB` gzip) to **`118.28 kB` (`15.77 kB` gzip)** (`-23%` gzip); main JS shrank from `295.93 kB` (`62.26 kB` gzip) to **`263.29 kB` (`55.42 kB` gzip)** (`-11%` gzip).

---

## 5. Forms and Enquiry Functionality Tested

| Surface / Capability | Verification Method | Result | Notes |
|---|---|---|---|
| **RFQ Form (`/request-a-quote`) Query Prefill** | Headless Chrome E2E (`?material=stainless-steel&grade=316l&form=pipes&qty=5+MT&notes=ASTM+A312+EN+10204+3.1`) | **TESTED & VERIFIED** | Auto-populated Material, Grade, Product Form, Requirement (`SS 316L Pipes (Stainless Steel)`), Quantity (`5 MT`), and Notes. |
| **Form Validation & Attachment Guards** | `qa:verify` unit suite + Chrome E2E empty submit | **TESTED & VERIFIED** | Enforces all 7 required/format rules (including zero-quantity rejection), rejects `.exe` and `>10 MB` files, accepts `.pdf`/`.xlsx`/`.docx`/`.csv`/`.dwg`/`.dxf`/`.png`/`.jpg`. |
| **Direct Email Dispatch (`mailto:`) & Phone (`tel:`)** | Chrome E2E on `/request-a-quote` & `/products/stainless-steel/304/pipes` | **TESTED & VERIFIED** | Generates complete structured RFQ `mailto:sales@gmhmetal.com?subject=...&body=...`, clipboard copy with legacy fallback, and `tel:+917506690181`. Zero demo/placeholder copy. |
| **Inline Product Page Enquiry Forms (342 Pages)** | Chrome E2E on `/products/stainless-steel/304/pipes` | **TESTED & VERIFIED** | Auto-populates exact product context and canonical product URL; validates and renders clean ready-to-send dispatch panel. |
| **WhatsApp Links** | Code & data verification (`contact.json`) | **VERIFIED (INTENTIONALLY OMITTED)** | No verified WhatsApp Business number exists in verified project records (`whatsapp.verified: false`), so no unverified/broken WhatsApp link is fabricated. Can be activated anytime by setting a verified number in `src/data/contact/contact.json`. |
| **Netlify Forms Server Capture (`gmh-enquiry`)** | Static markup verified in `dist/__forms.html` (`data-netlify="true"`, all 18 fields + honeypot + file input) | **CONFIGURED — UNTESTED ON LIVE NETLIFY** | Requires enabling **Forms → Form detection** in the Netlify dashboard, adding email notification to `sales@gmhmetal.com`, and setting `VITE_NETLIFY_FORMS_ENABLED=true` in Netlify Environment Variables, then redeploying. |
| **Custom Backend API (`VITE_ENQUIRY_API_URL`)** | Code-verified fetch transport & error fallback | **UNTESTED (NO BACKEND PROVISIONED)** | No external backend server or SMTP credentials exist in this repository. Forms do **not** pretend a server received the enquiry when neither `VITE_ENQUIRY_API_URL` nor `VITE_NETLIFY_FORMS_ENABLED=true` is enabled. |

---

## 6. SEO and Google Indexing Verification

All SEO checks were executed programmatically by `pnpm run audit:seo` across all **433 built HTML routes**, `dist/404.html`, `dist/sitemap.xml`, `dist/robots.txt`, `dist/llms.txt`, `dist/llms-full.txt`, and `dist/__forms.html`:

- **Production Domain Consistency:** **VERIFIED** — Every canonical tag, Open Graph URL, JSON-LD `@id`/URL, `sitemap.xml` `<loc>`, `robots.txt` Sitemap directive, and `llms.txt` link points exclusively to `https://gmhmetal.com` (zero staging/localhost/preview URLs).
- **Unique Titles, Descriptions, Keywords & Canonicals:** **433 / 433 VERIFIED** (0 duplicates, 0 missing). Homepage `<title>` is now `Global Metal Hub — Industrial Metals Supplier, Stockist & Exporter India`.
- **Heading Hierarchy:** **433 / 433 VERIFIED** — Exactly 1 `<h1>` per page; clean semantic `<main id="main-content">` landmark on every page.
- **Open Graph & Twitter Cards:** **433 / 433 VERIFIED** (`og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`, `og:image` `1200×630`, `og:url`, `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`).
- **Structured Data (JSON-LD):** **1,715 JSON-LD blocks validated** with 0 syntax errors and 0 fabricated keys (`price`, `aggregateRating`, `review`, `hasCredential` strictly absent): `BreadcrumbList (432)`, `Organization (26)`, `AboutPage (1)`, `FAQPage (431)`, `WebPage (415)`, `CollectionPage (16)`, `ContactPage (1)`, `WebSite (1)`, `Product (392)`, plus `SpeakableSpecification` on `433 / 433` pages.
- **Internal Linking:** **68,084 internal `<a href="/...">` links checked — 0 broken**.
- **Image Alt Text, Dimensions & Assets:** **1,280 `<img>` elements checked — 0 missing `alt`, 0 missing explicit `width`/`height`, 0 missing files on disk**.
- **Sitemap & Robots:** `dist/sitemap.xml` contains exactly **433 canonical URLs** (`lastmod: 2026-12-31`), strictly excluding `404.html`, `__forms.html`, and retired `/coming-soon`. `dist/robots.txt` permits indexing of `/` and major search/AI crawlers while disallowing `/404.html`, `/__not-found__`, and `/__forms.html`.
- **404 Indexability:** `dist/404.html` emits `<meta name="robots" content="noindex, follow" />` and omits `<link rel="canonical">` so invalid routes return true HTTP `404` without Soft 404 indexing issues.
- **Untested Live Indexing Items:** Live Google Search Console verification, sitemap submission (`https://gmhmetal.com/sitemap.xml`), and live Googlebot crawl confirmation must be performed after deploying to Netlify.

---

## 7. Mobile and Desktop Verification

Executed via real headless Google Chrome against the built `dist/` static site:

- **Viewports Tested:** Desktop Wide (`1920×1080`), Desktop Standard (`1440×900`), Small Laptop (`1024×768`), Tablet (`768×1024`), Large Mobile (`430×932`), and Compact Mobile (`375×812`).
- **Page Load Matrix:** **150 / 150 page loads PASSED**:
  - **0** JavaScript runtime or React hydration (`#418`) exceptions
  - **0** unexpected console errors
  - **0** failed asset or network requests
  - **0** broken images (every eager and scrolled lazy-loaded image verified `complete && naturalWidth > 0`)
  - **0** horizontal viewport overflows (`scrollWidth <= innerWidth` across all 150 loads)
  - **0** clipped non-table buttons or badges across all 150 loads
- **Interactive Browser Journeys Verified (6 / 6 PASSED):**
  1. Desktop Products MegaMenu open/close (`70` catalogue links, `Escape` dismissal) and Homepage Material Family filter tabs (`14 → 3 → 14` cards).
  2. Mobile Navigation Drawer at `375px` (open, `gmh-scroll-lock` active, drill-down into Products, Back navigation, clean close).
  3. `/technical-resources` Section 6 renders all **6** Engineering Guides with valid internal links and zero `"Editorial Hub Ready"` placeholder text.
  4. `/request-a-quote` query prefill (`material`, `grade`, `form`, `qty`, `notes`), required-field validation alert, and production Ready-to-Send email dispatch panel (`mailto:sales@gmhmetal.com` + `tel:+917506690181`).
  5. `/calculators/pipe` live weight calculation (`32.96 kg` for 1 pc 2" Sch 40S SS 304 × 6 m → live recalculation to `329.57 kg` for 10 pcs) and one-click prefilled RFQ handoff URL.
  6. `/products/stainless-steel/304/pipes` inline auto-prefilled product enquiry submission.
- **Visual Inspection:** Reviewed 9 rendered PNG screenshots (`home-desktop-1440`, `home-mobile-375`, `about-desktop-1440`, `quality-desktop-1440`, `technical-resources-desktop-1440`, `rfq-submitted-desktop-1440`, `contact-mobile-375`, `ss304-pipes-desktop-1440`, `ss304-pipes-mobile-375`) confirming consistent industrial B2B Navy/Gold/White visual identity, crisp typography, clean card grids, aligned breadcrumbs, and balanced mobile stacking.

---

## 8. Production Build Results

| Command / Check | Result | Key Metrics |
|---|---|---|
| `pnpm run validate:data` | **PASSED** | **0 errors, 0 warnings** (14 materials, 50 grades, 15 forms, 342 specs, 34 Hindalco sources / 57 DoP rows) |
| `pnpm run lint` (`oxlint`) | **PASSED** | **0 warnings, 0 errors** across 126 files (188ms) |
| `pnpm exec tsc -b` | **PASSED** | **0 errors** |
| `pnpm run build` | **PASSED** | Client built in 2.34s (2,436 modules); SSR built in 244ms (135 modules); 433 HTML routes + `404.html` + `sitemap.xml` + `llms.txt` + `llms-full.txt` prerendered in 63.3s; 6/6 invalid route probes passed |
| `pnpm run audit:seo` | **PASSED** | **0 errors** (433 pages, 68,084 links, 1,280 images, 1,715 JSON-LD blocks, `__forms.html` & zero Coming Soon verified) |
| `pnpm run qa:verify` | **PASSED** | **0 failures** (14→50→342 hierarchy, 408 unassigned combos absent, 7 enquiry validation checks, 29 OK + 5 true-404 live HTTP probes) |
| `pnpm audit --prod` | **PASSED** | `No known vulnerabilities found` |
| `dist/` Placeholder & Secret Scan | **PASSED** | **0** leaked Coming Soon, Pre-Launch, Demo, Placeholder, or `TODO:` tokens; **0** exposed secrets or API keys |

### Final Production Asset Sizes (`dist/assets/`)

| Asset | Raw Size | Gzip Size |
|---|---:|---:|
| `index-mRhrPyCu.css` | 118.28 kB | 15.77 kB |
| `index-CqC8F5Z_.js` | 263.29 kB | 55.42 kB |
| `technical-specs-uI0MUZVQ.js` | 250.76 kB | 51.87 kB |
| `calculators-Bg_7QpMY.js` | 241.24 kB | 56.81 kB |
| `vendor-react-BmRYEC0S.js` | 218.79 kB | 68.30 kB |
| `aluminium-technical-D-b5hFd5.js` | 202.44 kB | 44.97 kB |
| `technical-profiles-Dwncj91v.js` | 143.23 kB | 42.98 kB |
| `catalog-data-Cn013rRo.js` | 110.11 kB | 17.42 kB |
| `vendor-router-Dl0VVfyw.js` | 38.67 kB | 13.87 kB |
| `corporate-data-CYPycj5u.js` | 24.46 kB | 8.66 kB |
| `vendor-icons-CP6U1a03.js` | 13.24 kB | 5.10 kB |
| `rolldown-runtime-Dl_DZoUm.js` | 0.59 kB | 0.35 kB |

---

## 9. Deployment Status & Exact Netlify Production Launch Instructions

### Current Deployment Status
- **Local Production Artifact (`dist/`):** **BUILT & VERIFIED READY FOR PRODUCTION**.
- **Remote Netlify Deployment:** **NOT EXECUTED AUTOMATICALLY** because `netlify` CLI is not installed on this machine and no authorised Netlify authentication token or linked `.netlify/state.json` exists in this workspace.
- **Git Repository Status:** Changes are staged/modified locally on `main` (origin: `https://github.com/xagar18/Global_Metal_Hub.git`) and have **not** been pushed automatically.

### Option A — Deploy via Existing GitHub-Connected Netlify Production Site (Recommended)

If your existing Netlify site (`gmhmetal.com`) auto-deploys from `main` on `https://github.com/xagar18/Global_Metal_Hub.git`:

1. **Check Netlify Site Environment Variables first (Site configuration → Environment variables):**
   - Remove any legacy `VITE_COMING_SOON_ENABLED` variable if previously set (no longer used, keeping settings clean).
   - Confirm Build Command is `pnpm run build` and Publish Directory is `dist` (already declared in `netlify.toml`, with `NODE_VERSION = "24"`).
2. **Commit and push the launch-ready codebase to `main`:**
   ```powershell
   git add -A
   git commit -m "chore: final production launch — remove coming soon, complete guides, harden forms & netlify config"
   git push origin main
   ```
3. **Wait for Netlify to complete the build** (`pnpm run build` takes ~75–90 seconds on Netlify) and verify deployment succeeded on the existing production domain `https://gmhmetal.com`.

### Option B — Deploy via Netlify CLI to the Existing Production Site

If you deploy manually via CLI (do **not** create a new site):

```powershell
pnpm dlx netlify-cli login
pnpm dlx netlify-cli link   # Select your EXISTING Global Metal Hub production site (gmhmetal.com)
pnpm dlx netlify-cli deploy --prod --dir=dist
```

### Enable Server-Side Form Capture via Netlify Forms (Recommended — Zero External Credentials Needed)

Static Netlify Forms markup (`public/__forms.html`, `name="gmh-enquiry"`, honeypot protected, supports BOQ file uploads) is already built into `dist/__forms.html`:

1. In Netlify Dashboard for your existing site, open **Forms → Enable form detection**.
2. Go to **Site configuration → Notifications → Emails and webhooks → Form submission notifications**, and add an **Email notification** for form `gmh-enquiry` sending to **`sales@gmhmetal.com`**.
3. Go to **Site configuration → Environment variables**, add:
   - Key: `VITE_NETLIFY_FORMS_ENABLED`
   - Value: `true`
4. Trigger a clean production redeploy (**Deploys → Trigger deploy → Clear cache and deploy site**).
5. Submit a test enquiry on `https://gmhmetal.com/request-a-quote` and confirm it appears in **Netlify Dashboard → Forms → `gmh-enquiry`** and delivers an email notification to `sales@gmhmetal.com`.

*(Note: Until `VITE_NETLIFY_FORMS_ENABLED=true` or `VITE_ENQUIRY_API_URL` is configured, all enquiry forms operate transparently in Direct Email Dispatch mode — validating inputs and opening a pre-populated `mailto:sales@gmhmetal.com` message plus clipboard summary copy and `+91 7506690181` direct call CTA.)*

### Immediate Post-Deploy Live Verification Checklist

Once live on `https://gmhmetal.com`:
1. Visit `https://gmhmetal.com/` — verify the full Global Metal Hub homepage loads over HTTPS with valid SSL certificate and zero Coming Soon content.
2. Visit `https://gmhmetal.com/coming-soon` — verify it returns HTTP `301` redirecting to `https://gmhmetal.com/`.
3. Visit `https://gmhmetal.com/products/stainless-steel/304/pipes` and hard-refresh (`Ctrl+Shift+R`) — verify direct nested-route HTTP `200` load.
4. Visit `https://gmhmetal.com/nonexistent-check` — verify HTTP `404` status (not `200`).
5. Inspect response headers (`Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Cache-Control`).
6. In **Google Search Console**, verify ownership of `https://gmhmetal.com` and submit `https://gmhmetal.com/sitemap.xml`.

---

## 10. Remaining Limitations & Explicitly Untested Items

To maintain full transparency between **verified** and **untested** functionality:

1. **Live Netlify Edge & HTTPS/SSL Verification (Untested Locally):** Live TLS certificate validity, HTTP→HTTPS forced redirect, DNS resolution for `https://gmhmetal.com`, live delivery of `netlify.toml` response headers (`HSTS`, `CSP`, `Cache-Control`), and live Netlify edge execution of the `/coming-soon` → `/` `301` redirect can only be verified after deploying to Netlify.
2. **Server-Side Form Capture & Email Delivery (Requires Netlify Dashboard Activation or Backend API):** No SMTP server or external backend API credentials are stored in this repository. Direct Email Dispatch (`mailto:sales@gmhmetal.com` + clipboard copy + phone) is **tested and working immediately**; automatic server-side capture via Netlify Forms (`gmh-enquiry`) is **wired and ready**, pending activation of Form Detection + `VITE_NETLIFY_FORMS_ENABLED=true` in the Netlify dashboard as outlined in Section 9.
3. **Optional Unverified Business Fields (Intentionally Omitted):** Verified WhatsApp Business number, Google Maps embed URL, office hours, and company ISO certificates were not present in verified project records and were strictly not invented. All existing verified details (`GLOBAL METAL HUB`, GSTIN `27CBYPC3668K1ZW`, Mumbai address, `sales@gmhmetal.com`, `+91 7506690181`) are displayed cleanly and consistently.
4. **Third-Party Hindalco Certificate PDF Refresh Monitoring (Non-Blocking):** Three externally hosted Hindalco reference PDFs cited on Aluminium pages (`Alupuram AS9100`, `Kuppam QUALICOAT`, `Renukoot Dedal CPR`) carry published validity dates around late 2026 / Jan 2027 and remain clearly labeled `(Cited PDF valid to: ...)`. Periodically check `https://www.hindalco.com/about-us/certifications` in Q1 2027 to update URLs once Hindalco publishes renewed PDFs.
5. **Real-User Field Metrics (CrUX / Google Search Console):** Real-user LCP/INP/CLS and live Google indexing status require production visitor traffic after launch.
