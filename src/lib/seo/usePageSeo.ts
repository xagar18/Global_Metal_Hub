/**
 * Global Metal Hub — Client-Side Head Synchronization Hook
 *
 * Updates `<title>`, `<meta>`, `<link rel="canonical">`, keywords, Open Graph
 * tags, and JSON-LD structured data whenever client-side route navigation occurs.
 */

import { useEffect } from 'react'
import type { ResolvedPageSeo } from '../../types/seo.ts'

function upsertMeta(
  selectorAttr: 'name' | 'property',
  key: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${selectorAttr}="${key}"]`,
  )
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(selectorAttr, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function removeMeta(selectorAttr: 'name' | 'property', key: string): void {
  const element = document.head.querySelector(
    `meta[${selectorAttr}="${key}"]`,
  )
  if (element) element.remove()
}

function upsertCanonical(href: string | null): void {
  const existing = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  )
  if (!href) {
    if (existing) existing.remove()
    return
  }

  if (existing) {
    existing.setAttribute('href', href)
  } else {
    const link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    link.setAttribute('href', href)
    document.head.appendChild(link)
  }
}

function syncJsonLd(schemas: readonly Record<string, unknown>[]): void {
  const existing = document.head.querySelectorAll(
    'script[type="application/ld+json"][data-gmh-seo="true"]',
  )
  existing.forEach((node) => node.remove())

  for (const schema of schemas) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute('data-gmh-seo', 'true')
    script.textContent = JSON.stringify(schema)
    document.head.appendChild(script)
  }
}

export function usePageSeo(seo: ResolvedPageSeo): void {
  useEffect(() => {
    document.title = seo.title
    upsertMeta('name', 'description', seo.description)
    if (seo.keywords.length > 0) {
      upsertMeta('name', 'keywords', seo.keywords.join(', '))
    } else {
      removeMeta('name', 'keywords')
    }
    upsertMeta('name', 'author', seo.ogSiteName)
    upsertMeta('name', 'robots', seo.robots)
    upsertCanonical(seo.canonicalUrl)

    upsertMeta('property', 'og:type', seo.ogType)
    upsertMeta('property', 'og:locale', 'en_US')
    upsertMeta('property', 'og:site_name', seo.ogSiteName)
    upsertMeta('property', 'og:title', seo.ogTitle)
    upsertMeta('property', 'og:description', seo.ogDescription)
    upsertMeta('property', 'og:image', seo.ogImage)
    upsertMeta('property', 'og:image:type', 'image/png')
    upsertMeta('property', 'og:image:width', '1200')
    upsertMeta('property', 'og:image:height', '630')
    upsertMeta(
      'property',
      'og:image:alt',
      `${seo.ogSiteName} — Industrial Metals Supplier, Stockist & Exporter`,
    )

    if (seo.ogUrl) {
      upsertMeta('property', 'og:url', seo.ogUrl)
    } else {
      removeMeta('property', 'og:url')
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', seo.ogTitle)
    upsertMeta('name', 'twitter:description', seo.ogDescription)
    upsertMeta('name', 'twitter:image', seo.ogImage)

    syncJsonLd(seo.jsonLd)
  }, [seo])
}
