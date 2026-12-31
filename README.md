# Global Metal Hub — Industrial Metals B2B Website

Production B2B supplier, stockist, and international exporter web platform for **Global Metal Hub** (`https://gmhmetal.com`), built with **React 19**, **TypeScript**, **React Router**, and **Vite 8 (build-time SSG prerendering)**.

## Architecture

- **3-Level Data-Driven Catalogue**:
  - Level 1 — Material Categories (`/products/:materialSlug`): `14` materials in `src/data/materials/*.json`
  - Level 2 — Material Grades (`/products/:materialSlug/:gradeSlug`): `50` alloy grades
  - Level 3 — Grade × Product Forms (`/products/:materialSlug/:gradeSlug/:productSlug`): `342` assigned product offerings across `15` registered forms in `src/data/product-types/product-types.json`
- **Corporate & Quotation Pages**: `/`, `/about`, `/industries`, `/quality`, `/coating-and-surface-treatments`, `/technical-resources`, `/contact`, `/request-a-quote`, `/privacy-policy`, `/terms`
- **Engineering Calculators**: `/calculators` plus `15` dedicated product-form weight calculators (`/calculators/:calculatorSlug`)
- **Build-Time SSG Prerendering**: `scripts/prerender.ts` emits static crawlable HTML for all **433** indexable routes into `dist/`, plus `dist/404.html` (`noindex, follow`), `dist/sitemap.xml`, `dist/llms.txt`, and `dist/llms-full.txt`.

## Scripts

```bash
pnpm run dev            # Local Vite development server
pnpm run validate:data  # Validate central product database & technical integrity
pnpm run lint           # Run Oxlint checks
pnpm run build          # Validate data, type-check, build client + SSR, prerender 433 routes + sitemap.xml
pnpm run audit:seo      # Audit all 433 built HTML routes, JSON-LD, links, images, sitemap & robots.txt
pnpm run qa:verify      # Run product hierarchy, enquiry validation & live static HTTP probe checks
pnpm run preview        # Preview production build locally
```

## Enquiry Submission & Environment Variables

All enquiry forms (`/contact`, `/request-a-quote`, and all 342 product pages) validate business inputs and support three production transport modes in `src/lib/enquiry/submitEnquiry.ts`:

1. **Custom Backend API**: Set `VITE_ENQUIRY_API_URL` in Netlify Environment Variables to `POST` structured JSON payloads directly to your server endpoint.
2. **Netlify Forms**: Enable Form Detection in Netlify Dashboard (**Site configuration → Forms**), configure email notifications to `sales@gmhmetal.com`, and set `VITE_NETLIFY_FORMS_ENABLED=true`. Static form markup is pre-registered in `public/__forms.html` (`name="gmh-enquiry"`, honeypot protected, supports BOQ file attachments).
3. **Direct Email Dispatch (Default)**: Validates and formats the full structured RFQ for one-click dispatch via `mailto:sales@gmhmetal.com`, clipboard summary copy, or direct telephone (`+91 7506690181`).

## Deployment Configuration (Netlify)

Configured for **Netlify** in [netlify.toml](netlify.toml):

- **Production Domain**: `https://gmhmetal.com`
- **Build Command**: `pnpm run build`
- **Publish Directory**: `dist`
- **Legacy Redirects**: `/coming-soon` and `/coming-soon/*` permanently redirect (`301`) to `/`.
- **404 Handling**: Serves `dist/404.html` with a true HTTP `404` status (no wildcard `/* -> /index.html 200` SPA fallback, avoiding Soft 404s).
- **Security Headers**: HSTS (`max-age=31536000; includeSubDomains; preload`), CSP, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
