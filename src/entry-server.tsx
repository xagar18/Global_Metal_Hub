/**
 * Global Metal Hub — Server-Side Prerender Entry (SSG)
 *
 * Compiled via `vite build --ssr src/entry-server.tsx --outDir dist-ssr`
 * and consumed by `scripts/prerender.ts` to emit indexable static HTML for
 * every valid route in the central catalogue plus `404.html`.
 */

import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { AppRoutes } from './App.tsx'
import { getAllCalculatorRoutePaths } from './lib/calculators/registry.ts'
import { getAllCatalogueUrls } from './lib/catalog/queries.ts'
import { generateLlmsFullTxt, generateLlmsTxt } from './lib/seo/llms.ts'
import { renderHeadTagsHtml, resolveRouteSeo } from './lib/seo/metadata.ts'
import { getComingSoonRoutePath } from './lib/site/comingSoon.ts'
import type { ResolvedPageSeo } from './types/seo.ts'

export { generateLlmsFullTxt, generateLlmsTxt, getComingSoonRoutePath }

export interface RenderedRouteResult {
  html: string
  headTagsHtml: string
  seo: ResolvedPageSeo
}

const STATIC_SITE_ROUTES = [
  '/',
  '/about',
  '/industries',
  '/quality',
  '/coating-and-surface-treatments',
  '/technical-resources',
  '/contact',
  '/request-a-quote',
  '/privacy-policy',
  '/terms',
]

export function getPrerenderRoutes(): string[] {
  return [
    ...STATIC_SITE_ROUTES,
    ...getAllCalculatorRoutePaths(),
    ...getAllCatalogueUrls().map((entry) => entry.path),
  ]
}

export function renderRoute(url: string): RenderedRouteResult {
  const seo = resolveRouteSeo(url)
  const headTagsHtml = renderHeadTagsHtml(seo)
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )

  return {
    html,
    headTagsHtml,
    seo,
  }
}
