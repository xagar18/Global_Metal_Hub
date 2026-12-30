/**
 * Global Metal Hub — Schema.org JSON-LD Knowledge Graph & AEO Builders
 *
 * Uses strictly verified data from siteConfig and the central product database.
 * Links entities cleanly via stable `@id` identifiers (`#organization`, `#website`,
 * `#webpage`, `#product`) and adds `SpeakableSpecification` for Answer Engines.
 *
 * Never fabricates pricing, ratings, stock counts, or unverified certifications.
 */

import type {
  MaterialCategory,
  MaterialGrade,
  ResolvedGradeProduct,
} from '../../types/catalog.ts'
import type { TechnicalFaqItem } from '../../types/corporate.ts'
import type { BreadcrumbItem } from '../../types/navigation.ts'
import type { SiteConfig } from '../../types/site.ts'
import { contactPageData } from '../corporate/index.ts'
import {
  getGradeTechnicalData,
  getProductFormTechnicalData,
} from '../technical/index.ts'

const SPEAKABLE_SELECTORS = [
  '.gmh-aeo-summary',
  'h1',
  '.gmh-text-lead',
  '.gmh-cs-lead',
] as const

const ORGANIZATION_KNOWS_ABOUT = [
  'Stainless Steel (304, 304L, 316, 316L, 321, 310S, 904L)',
  'Duplex & Super Duplex Steel (2205, 2507)',
  'Carbon Steel & Alloy Steel (A106 Gr B, API 5L, A335 P11/P22, 4140, 4340)',
  'Aluminium Alloys (1100, 2024, 3003, 5052, 5083, 6061, 6063, 6082, 7075)',
  'Copper & Brass Industrial Alloys',
  'Nickel Superalloys (Inconel, Hastelloy, Monel, Incoloy)',
  'Titanium Alloys (Grade 2, Grade 5)',
  'Industrial Pipes, Tubes, Plates, Sheets, Coils, Bars, Fittings & Flanges',
  'ASTM, ASME, EN, DIN, JIS & API Material Specifications',
  'EN 10204 3.1 Mill Test Certificates & Export Metal Supply',
] as const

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

export function getOrganizationId(siteUrl: string): string {
  return `${trimTrailingSlash(siteUrl)}/#organization`
}

export function getWebSiteId(siteUrl: string): string {
  return `${trimTrailingSlash(siteUrl)}/#website`
}

export function buildWebSiteSchema(
  site: SiteConfig,
): Record<string, unknown> {
  const base = trimTrailingSlash(site.siteUrl)
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': getWebSiteId(site.siteUrl),
    name: site.brandName,
    alternateName: site.shortName,
    url: `${base}/`,
    inLanguage: 'en',
    description: site.defaultSeo.description,
    publisher: {
      '@id': getOrganizationId(site.siteUrl),
    },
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
    '@id': getOrganizationId(site.siteUrl),
    name: site.brandName,
    legalName: site.tradeName ?? site.brandName,
    alternateName: site.shortName,
    url: `${base}/`,
    description:
      'Independent B2B industrial metal supplier, stockist, and international exporter based in Mumbai, India, supplying stainless steel, duplex steel, carbon steel, alloy steel, aluminium, copper, brass, nickel alloys, and titanium across pipes, tubes, plates, sheets, coils, bars, fittings, and flanges.',
    logo: {
      '@type': 'ImageObject',
      url: toAbsoluteUrl(base, encodeURI(site.schemaLogoPath ?? site.logoPath)),
      width: 512,
      height: 357,
    },
    email: site.contact.salesEmail,
    telephone: site.contact.phoneDisplay,
    taxID: site.contact.gstin,
    areaServed: ['India', 'Worldwide'],
    knowsAbout: [...ORGANIZATION_KNOWS_ABOUT],
    ...(address ? { address } : {}),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: site.contact.salesEmail,
        telephone: site.contact.phoneDisplay,
        areaServed: ['IN', 'Worldwide'],
        availableLanguage: ['English', 'Hindi'],
      },
    ],
  }
}

export function buildWebPageSchema(params: {
  site: SiteConfig
  type?: 'WebPage' | 'AboutPage'
  name: string
  description: string
  url: string
  keywords?: readonly string[]
  aboutName?: string
}): Record<string, unknown> {
  const {
    site,
    type = 'WebPage',
    name,
    description,
    url,
    keywords,
    aboutName,
  } = params

  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    name,
    description,
    url,
    inLanguage: 'en',
    isPartOf: {
      '@id': getWebSiteId(site.siteUrl),
    },
    publisher: {
      '@id': getOrganizationId(site.siteUrl),
    },
    ...(aboutName
      ? {
          about: {
            '@type': 'Thing',
            name: aboutName,
          },
        }
      : {}),
    ...(keywords && keywords.length > 0
      ? { keywords: keywords.join(', ') }
      : {}),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: [...SPEAKABLE_SELECTORS],
    },
  }
}

export function buildContactPageSchema(
  site: SiteConfig,
  canonicalUrl: string,
  keywords?: readonly string[],
): Record<string, unknown> {
  const address = buildVerifiedPostalAddress()

  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${canonicalUrl}#webpage`,
    name: `Contact ${site.brandName}`,
    url: canonicalUrl,
    inLanguage: 'en',
    isPartOf: {
      '@id': getWebSiteId(site.siteUrl),
    },
    ...(keywords && keywords.length > 0
      ? { keywords: keywords.join(', ') }
      : {}),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: [...SPEAKABLE_SELECTORS],
    },
    mainEntity: {
      '@type': 'Organization',
      '@id': getOrganizationId(site.siteUrl),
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
    inLanguage: 'en',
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
  site: SiteConfig
  name: string
  description: string
  canonicalUrl: string
  keywords?: readonly string[]
  itemUrls?: { name: string; url: string }[]
}): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${params.canonicalUrl}#webpage`,
    name: params.name,
    description: params.description,
    url: params.canonicalUrl,
    inLanguage: 'en',
    isPartOf: {
      '@id': getWebSiteId(params.site.siteUrl),
    },
    publisher: {
      '@id': getOrganizationId(params.site.siteUrl),
    },
    ...(params.keywords && params.keywords.length > 0
      ? { keywords: params.keywords.join(', ') }
      : {}),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: [...SPEAKABLE_SELECTORS],
    },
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

function formatSchemaMetricValue(
  min: number | null,
  max: number | null,
  typical: number | null | undefined,
  unit: string,
  displayValue?: string,
): string {
  if (displayValue) return `${displayValue} ${unit}`.trim()
  if (min !== null && max !== null) return `${min}–${max} ${unit}`.trim()
  if (min !== null) return `≥ ${min} ${unit}`.trim()
  if (max !== null) return `≤ ${max} ${unit}`.trim()
  if (typical !== null && typical !== undefined) return `~${typical} ${unit}`.trim()
  return ''
}

export function buildGradeProductSchema(params: {
  site: SiteConfig
  material: MaterialCategory
  grade: MaterialGrade
  canonicalUrl: string
  keywords?: readonly string[]
  productForm?: ResolvedGradeProduct
}): Record<string, unknown> {
  const { site, material, grade, canonicalUrl, keywords, productForm } = params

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
    {
      '@type': 'PropertyValue',
      name: 'Supply Model',
      value: 'Independent Industrial Metal Supplier, Stockist & Exporter',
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

  // Keep product-form standards & technical metrics strictly verified & isolated
  const gradeTech = getGradeTechnicalData(material, grade)
  const formTech = productForm
    ? getProductFormTechnicalData(material, grade, productForm.productType)
    : null
  const alExt = formTech?.aluminiumExtension ?? gradeTech.aluminiumExtension

  const alternateNames: string[] = []
  for (const alias of grade.commonAliases.slice(0, 3)) {
    alternateNames.push(
      productForm ? `${alias} ${productForm.productType.name}` : alias,
    )
  }

  if (gradeTech.unsNumber) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'UNS Designation',
      value: gradeTech.unsNumber,
    })
    alternateNames.push(
      productForm
        ? `${gradeTech.unsNumber} ${productForm.productType.name}`
        : gradeTech.unsNumber,
    )
  }

  if (gradeTech.equivalents?.enNumber) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'EN Designation',
      value: gradeTech.equivalents.enNumber,
    })
    alternateNames.push(gradeTech.equivalents.enNumber)
  }

  if (gradeTech.equivalents?.jis) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'JIS Equivalent',
      value: gradeTech.equivalents.jis,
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

  // Verified Dimensional Standards (product-form pages)
  const dimStds = (formTech?.formStandards ?? [])
    .filter((s) => s.category === 'dimensional')
    .slice(0, 3)
    .map((s) => s.code)
  if (dimStds.length > 0) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Dimensional Standards',
      value: dimStds.join(', '),
    })
  }

  // Verified Mechanical Benchmarks (ONLY when verified & form-matched)
  const activeMechSet = formTech
    ? formTech.applicableMechanicalSets[0]
    : gradeTech.mechanicalProperties?.status === 'verified'
      ? gradeTech.mechanicalProperties.sets[0]
      : undefined

  if (activeMechSet) {
    const uts = activeMechSet.properties.find((p) =>
      p.label.toLowerCase().includes('tensile'),
    )
    const ys = activeMechSet.properties.find((p) =>
      p.label.toLowerCase().includes('yield'),
    )
    if (uts) {
      const val = formatSchemaMetricValue(
        uts.min,
        uts.max,
        uts.typical,
        uts.unit,
        uts.displayValue,
      )
      if (val) {
        additionalProperty.push({
          '@type': 'PropertyValue',
          name: `Tensile Strength (${activeMechSet.sourceStandard})`,
          value: val,
        })
      }
    }
    if (ys) {
      const val = formatSchemaMetricValue(
        ys.min,
        ys.max,
        ys.typical,
        ys.unit,
        ys.displayValue,
      )
      if (val) {
        additionalProperty.push({
          '@type': 'PropertyValue',
          name: `Yield Strength (${activeMechSet.sourceStandard})`,
          value: val,
        })
      }
    }
  }

  // Verified Physical Density (ONLY when verified)
  if (gradeTech.physicalProperties?.status === 'verified') {
    const density = gradeTech.physicalProperties.properties.find((p) =>
      p.label.toLowerCase().includes('density'),
    )
    if (density) {
      const val = `${density.value} ${density.unit}`.trim()
      if (val) {
        additionalProperty.push({
          '@type': 'PropertyValue',
          name: 'Density',
          value: val,
        })
      }
    }
  }

  // Aluminium Exclusive Hindalco Documented Tempers & Reference Disclosure
  if (alExt) {
    if (alExt.applicableTempers.length > 0) {
      additionalProperty.push({
        '@type': 'PropertyValue',
        name: 'Documented Tempers (Hindalco Reference)',
        value: alExt.applicableTempers.map((t) => t.code).join(', '),
      })
    }
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Technical Reference Source',
      value: 'Official Hindalco Documentation (Exclusive Aluminium Reference)',
    })
  }

  const dedupedAltNames = [...new Set(alternateNames.filter(Boolean))]

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${canonicalUrl}#product`,
    name,
    ...(dedupedAltNames.length > 0 ? { alternateName: dedupedAltNames } : {}),
    description,
    category: productForm
      ? `${material.name} > ${grade.name} > ${productForm.productType.name}`
      : `${material.name} > ${grade.name}`,
    material: material.name,
    url: canonicalUrl,
    ...(keywords && keywords.length > 0
      ? { keywords: keywords.join(', ') }
      : {}),
    brand: {
      '@type': 'Brand',
      name: site.brandName,
    },
    additionalProperty,
  }
}
