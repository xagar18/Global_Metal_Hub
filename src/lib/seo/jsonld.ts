/**
 * Global Metal Hub — Schema.org JSON-LD Structured Data Builders
 *
 * Uses strictly verified data from siteConfig and the central product database.
 * Never fabricates pricing, ratings, stock counts, or unverified certifications.
 */

import type { TechnicalFaqItem } from '../../types/corporate.ts'
import type {
  MaterialCategory,
  MaterialGrade,
  ResolvedGradeProduct,
} from '../../types/catalog.ts'
import type { BreadcrumbItem } from '../../types/navigation.ts'
import type { SiteConfig } from '../../types/site.ts'
import { contactPageData } from '../corporate/index.ts'
import {
  getGradeTechnicalData,
  getProductFormTechnicalData,
} from '../technical/index.ts'

function buildVerifiedPostalAddress(): Record<string, unknown> | undefined {
  const addr = contactPageData.businessAddress
  if (!addr.verified || !addr.line1) return undefined

  const streetAddress = [addr.line1, addr.line2].filter(Boolean).join(', ')
  return {
    '@type': 'PostalAddress',
    streetAddress,
    ...(addr.city ? { addressLocality: addr.city } : {}),
    ...(addr.state ? { addressRegion: addr.state } : {}),
    ...(addr.postalCode ? { postalCode: addr.postalCode } : {}),
    addressCountry: addr.country,
  }
}

function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '')
}

function toAbsoluteUrl(siteUrl: string, path: string): string {
  const base = trimTrailingSlash(siteUrl)
  if (!path || path === '/') return `${base}/`
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}

export function buildWebSiteSchema(
  site: SiteConfig,
): Record<string, unknown> {
  const base = trimTrailingSlash(site.siteUrl)
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.brandName,
    url: `${base}/`,
    description: site.defaultSeo.description,
  }
}

export function buildOrganizationSchema(
  site: SiteConfig,
): Record<string, unknown> {
  const base = trimTrailingSlash(site.siteUrl)
  const address = buildVerifiedPostalAddress()

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.brandName,
    alternateName: site.shortName,
    url: `${base}/`,
    logo: toAbsoluteUrl(base, encodeURI(site.schemaLogoPath ?? site.logoPath)),
    email: site.contact.salesEmail,
    telephone: site.contact.phoneDisplay,
    taxID: site.contact.gstin,
    ...(address ? { address } : {}),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: site.contact.salesEmail,
        telephone: site.contact.phoneDisplay,
      },
    ],
  }
}

export function buildContactPageSchema(
  site: SiteConfig,
  canonicalUrl: string,
): Record<string, unknown> {
  const address = buildVerifiedPostalAddress()

  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${site.brandName}`,
    url: canonicalUrl,
    mainEntity: {
      '@type': 'Organization',
      name: site.brandName,
      email: site.contact.salesEmail,
      telephone: site.contact.phoneDisplay,
      taxID: site.contact.gstin,
      ...(address ? { address } : {}),
    },
  }
}

export function buildFaqPageSchema(
  faqs: readonly TechnicalFaqItem[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function buildBreadcrumbListSchema(
  breadcrumbs: readonly BreadcrumbItem[],
  siteUrl: string,
  currentPath: string,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: toAbsoluteUrl(siteUrl, crumb.href ?? currentPath),
    })),
  }
}

export function buildCollectionPageSchema(params: {
  name: string
  description: string
  canonicalUrl: string
  itemUrls?: { name: string; url: string }[]
}): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: params.name,
    description: params.description,
    url: params.canonicalUrl,
  }

  if (params.itemUrls && params.itemUrls.length > 0) {
    schema.mainEntity = {
      '@type': 'ItemList',
      numberOfItems: params.itemUrls.length,
      itemListElement: params.itemUrls.map((entry, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: entry.name,
        url: entry.url,
      })),
    }
  }

  return schema
}

export function buildGradeProductSchema(params: {
  site: SiteConfig
  material: MaterialCategory
  grade: MaterialGrade
  canonicalUrl: string
  productForm?: ResolvedGradeProduct
}): Record<string, unknown> {
  const { site, material, grade, canonicalUrl, productForm } = params

  const name = productForm
    ? `${grade.name} ${productForm.productType.name}`
    : `${grade.name} (${material.name})`

  const description = productForm
    ? (productForm.assignment.description ??
      `${grade.name} ${productForm.productType.name} supplied by ${site.brandName}. ${productForm.productType.description}`)
    : grade.description

  const additionalProperty: Record<string, unknown>[] = [
    {
      '@type': 'PropertyValue',
      name: 'Material Category',
      value: material.name,
    },
    {
      '@type': 'PropertyValue',
      name: 'Grade Designation',
      value: grade.name,
    },
  ]

  if (productForm) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Product Form',
      value: productForm.productType.name,
    })

    if (productForm.assignment.sizeRange) {
      additionalProperty.push({
        '@type': 'PropertyValue',
        name: 'Size Range',
        value: productForm.assignment.sizeRange,
      })
    }

    if (productForm.assignment.supplyConditions.length > 0) {
      additionalProperty.push({
        '@type': 'PropertyValue',
        name: 'Supply Conditions',
        value: productForm.assignment.supplyConditions.join(', '),
      })
    }
  }

  // Keep product-form standards strictly isolated to verified form-scoped standards
  const gradeTech = getGradeTechnicalData(material, grade)
  const formTech = productForm
    ? getProductFormTechnicalData(material, grade, productForm.productType)
    : null

  if (gradeTech.unsNumber) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'UNS Designation',
      value: gradeTech.unsNumber,
    })
  }

  if (gradeTech.equivalents?.enNumber) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'EN Designation',
      value: gradeTech.equivalents.enNumber,
    })
  }

  const formScopedStandards = formTech
    ? formTech.formStandards.filter(
        (s) => s.category === 'product' || s.category === 'material',
      )
    : gradeTech.standards.filter(
        (s) => s.category === 'product' || s.category === 'material',
      )

  const legacyStandards = productForm
    ? productForm.assignment.applicableStandards
    : grade.applicableStandards

  const standardCodes =
    formScopedStandards.length > 0
      ? formScopedStandards.slice(0, 5).map((s) => s.code)
      : legacyStandards.map((s) => s.code)

  if (standardCodes.length > 0) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Applicable Standards',
      value: standardCodes.join(', '),
    })
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    category: productForm
      ? `${material.name} > ${grade.name} > ${productForm.productType.name}`
      : `${material.name} > ${grade.name}`,
    material: material.name,
    url: canonicalUrl,
    brand: {
      '@type': 'Brand',
      name: site.brandName,
    },
    additionalProperty,
  }
}
