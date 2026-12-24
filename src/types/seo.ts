/**
 * Global Metal Hub — SEO, AEO & Structured Data Types
 */

export type RobotsDirective =
  | 'index, follow'
  | 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  | 'noindex, follow'

export interface ResolvedPageSeo {
  title: string
  description: string
  keywords: string[]
  canonicalUrl: string | null
  robots: RobotsDirective
  ogType: 'website' | 'product'
  ogTitle: string
  ogDescription: string
  ogUrl: string | null
  ogSiteName: string
  ogImage: string
  jsonLd: Record<string, unknown>[]
  isNotFound: boolean
}
