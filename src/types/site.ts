/**
 * Global Metal Hub — Site & Company Configuration Schema
 */

import type { SeoMetadata } from './catalog.ts'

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
  contact: SiteContactConfig
  certifications: string[]
  defaultSeo: SeoMetadata
}
