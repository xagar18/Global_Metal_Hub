# Global Metal Hub — Industrial Metals B2B Website

International B2B supplier, stockist, and exporter web platform built with **React 19**, **TypeScript**, **React Router**, and **Vite 8 (build-time SSG prerendering)**.

## Architecture

- **3-Level Data-Driven Catalogue**:
  - Level 1 — Material Categories (`/products/:materialSlug`): `14` materials in `src/data/materials/*.json`
  - Level 2 — Material Grades (`/products/:materialSlug/:gradeSlug`): `50` alloy grades
  - Level 3 — Grade × Product Forms (`/products/:materialSlug/:gradeSlug/:productSlug`): `342` assigned product offerings across `15` registered forms in `src/data/product-types/product-types.json`
- **Corporate & Quotation Pages**: `/`, `/about`, `/industries`, `/quality`, `/coating-and-surface-treatments`, `/technical-resources`, `/contact`, `/request-a-quote`, `/privacy-policy`, `/terms`
- **Engineering Calculators**: `/calculators` plus 15 dedicated product-form weight calculators (`/calculators/:calculatorSlug`)
- **Build-Time SSG Prerendering**: `scripts/prerender.ts` emits static crawlable HTML for all **433** indexable routes into `dist/`, plus `/coming-soon` (`noindex, follow`), `dist/404.html` (`noindex, follow`), `dist/sitemap.xml`, `dist/llms.txt`, and `dist/llms-full.txt`.

## Scripts

```bash
pnpm run dev            # Local Vite development server
pnpm run validate:data  # Validate central product database & relationships
pnpm run lint           # Run Oxlint checks
pnpm run build          # Validate data, type-check, build client + SSR, prerender 433 routes + sitemap.xml
pnpm run audit:seo      # Audit all 433 built HTML routes, JSON-LD, links, images, sitemap & robots.txt
pnpm run qa:verify      # Run product hierarchy, enquiry validation & live static HTTP probe checks
pnpm run preview        # Preview production build locally
```

## Coming Soon Page Toggle

The Coming Soon page is currently **enabled on `/` in production** (`gmhmetal.com`, with an integrated pre-launch Supply Programme explorer and Quick RFQ composer) and also remains available directly at `/coming-soon`.

- **Localhost (`pnpm run dev` / `pnpm run preview`)**: Automatically shows the **full main website** on `/` (`localhost`, `127.0.0.1`, `[::1]`) so you can inspect and develop the complete site locally. To preview the Coming Soon page on localhost, open `/coming-soon` or `/?preview=coming-soon`.
- **Production (`gmhmetal.com`)**: Serves the **Coming Soon** page on `/` whenever `comingSoon.enabled` is `true` (private site preview remains available via `/?preview=site`).

To enable or disable Coming Soon mode on `/`:

1. **Config file (recommended)**: Set `"comingSoon": { "enabled": false }` (or `true`) in `src/data/site-config/site-config.json`.
2. **Netlify environment variable override**: Set `VITE_COMING_SOON_ENABLED=false` (or `true`) in Netlify Site Configuration → Environment Variables and redeploy.

## Environment Variables (Future Backend Integration)

Enquiry forms and all website functionality are strictly **frontend-only** right now (validating inputs and providing `mailto:` and copy fallback). No backend API endpoint is connected yet. When you configure a backend separately later, you may set:

- `VITE_ENQUIRY_API_URL` — Optional `POST` JSON endpoint for `src/lib/enquiry/submitEnquiry.ts`.

## Deployment Configuration (Netlify)

Configured for **Netlify** in [netlify.toml](netlify.toml):

- **Build Command**: `pnpm run build`
- **Publish Directory**: `dist`
- **404 Handling**: Serves `dist/404.html` with a true HTTP `404` status (do **not** configure a `/* -> /index.html 200` SPA fallback, which causes Soft 404s for search engines).
- **Pre-Launch Checklist**:
  1. Confirm canonical production domain in `src/data/site-config/site-config.json` (`siteUrlVerified: true`) and `public/robots.txt`.
  2. Complete any optional remaining `TODO` entries in `src/data/company/company.json`, `src/data/quality/quality.json`, and `src/data/contact/contact.json` (WhatsApp, Google Maps, business hours).
  3. Connect backend / API endpoints separately when ready.
  4. Verify site ownership and submit `/sitemap.xml` in Google Search Console after production launch.
