/**
 * Global Metal Hub — Site & Company Configuration Schema
 */

import type { SeoMetadata } from './catalog.ts'

export interface ComingSoonConfig {
  /**
   * When false, visitors directly access the main website on `/`.
   * When true, `/` displays the pre-launch Coming Soon page (while private
   * review remains accessible via `/?preview=site`).
   * Can also be overridden via `VITE_COMING_SOON_ENABLED=true|false`.
   */
  enabled: boolean
  /** Direct route where the Coming Soon page always remains accessible. */
  routePath: string
}

export interface SiteContactConfig {
  salesEmail: string
  phoneDisplay: string
  phoneHref: string
  gstin: string
  headquartersLocation: string | null
  registeredOfficeAddress?: string
}

export interface SiteConfig {
  brandName: string
  tradeName?: string
  shortName: string
  tagline: string
  siteUrl: string
  siteUrlVerified: boolean
  logoPath: string
  logoRetinaPath?: string
  schemaLogoPath?: string
  ogImagePath?: string
  comingSoon?: ComingSoonConfig
  contact: SiteContactConfig
  certifications: string[]
  defaultSeo: SeoMetadata
}
