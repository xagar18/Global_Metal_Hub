/**
 * Global Metal Hub — SEO & Structured Data Types
 */

export interface ResolvedPageSeo {
  title: string
  description: string
  canonicalUrl: string | null
  robots: 'index, follow' | 'noindex, follow'
  ogType: 'website' | 'product'
  ogTitle: string
  ogDescription: string
  ogUrl: string | null
  ogSiteName: string
  ogImage: string
  jsonLd: Record<string, unknown>[]
  isNotFound: boolean
}
