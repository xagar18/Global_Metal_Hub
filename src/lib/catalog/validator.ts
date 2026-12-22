/**
 * Global Metal Hub — Central Product Database Validation Engine
 *
 * Pure TypeScript (zero Node-only imports, zero external dependencies).
 * Shared between CLI build validation (`scripts/validate-catalog.ts`) and any
 * future automated test suite.
 */

import {
  MATERIAL_CATEGORIES,
  PRODUCT_TYPE_CATEGORIES,
} from '../../types/catalog.ts'
import type {
  MaterialCategory,
  MaterialCategoryGroup,
  MaterialGrade,
  ProductType,
  ProductTypeCategory,
} from '../../types/catalog.ts'
import type { NavigationConfig } from '../../types/navigation.ts'
import type { SiteConfig } from '../../types/site.ts'

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const ID_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const VALID_MATERIAL_GROUPS = new Set<string>(MATERIAL_CATEGORIES)
const VALID_PRODUCT_CATEGORIES = new Set<string>(PRODUCT_TYPE_CATEGORIES)
const VALID_VERIFICATION_STATUSES = new Set<string>([
  'verified',
  'pending_verification',
])

export interface ValidationIssue {
  severity: 'error' | 'warning'
  scope: string
  message: string
}

export interface CatalogValidationStats {
  materialCount: number
  gradeCount: number
  productTypeCount: number
  gradeProductCount: number
  totalCatalogueUrls: number
  gradesPendingTechnicalVerification: number
  gradesMissingApplicableStandards: number
  unusedProductTypes: string[]
}

export interface CatalogValidationResult {
  valid: boolean
  errors: ValidationIssue[]
  warnings: ValidationIssue[]
  stats: CatalogValidationStats
}

export interface RawCatalogBundle {
  materials: unknown[]
  productTypes: unknown
  navigation: unknown
  siteConfig: unknown
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => isNonEmptyString(item))
}

function validateSeo(
  seo: unknown,
  scope: string,
  errors: ValidationIssue[],
  seenTitles: Map<string, string>,
): void {
  if (!isRecord(seo)) {
    errors.push({ severity: 'error', scope, message: 'Missing or invalid `seo` object.' })
    return
  }

  if (!isNonEmptyString(seo.title)) {
    errors.push({ severity: 'error', scope, message: '`seo.title` must be a non-empty string.' })
  } else {
    const normalized = seo.title.trim().toLowerCase()
    const existingScope = seenTitles.get(normalized)
    if (existingScope) {
      errors.push({
        severity: 'error',
        scope,
        message: `Duplicate SEO title "${seo.title}" (already used by ${existingScope}).`,
      })
    } else {
      seenTitles.set(normalized, scope)
    }
  }

  if (!isNonEmptyString(seo.description)) {
    errors.push({
      severity: 'error',
      scope,
      message: '`seo.description` must be a non-empty string.',
    })
  }
}

function validateStandardsArray(
  value: unknown,
  scope: string,
  errors: ValidationIssue[],
): void {
  if (!Array.isArray(value)) {
    errors.push({
      severity: 'error',
      scope,
      message: '`applicableStandards` must be an array.',
    })
    return
  }

  for (let i = 0; i < value.length; i += 1) {
    const item = value[i]
    const itemScope = `${scope}.applicableStandards[${i}]`
    if (!isRecord(item)) {
      errors.push({ severity: 'error', scope: itemScope, message: 'Standard entry must be an object.' })
      continue
    }
    if (!isNonEmptyString(item.code)) {
      errors.push({ severity: 'error', scope: itemScope, message: '`code` must be a non-empty string.' })
    }
    if (!isNonEmptyString(item.organization)) {
      errors.push({
        severity: 'error',
        scope: itemScope,
        message: '`organization` must be a non-empty string.',
      })
    }
  }
}

function validateTechnicalBlock(
  block: unknown,
  fieldName: 'chemicalComposition' | 'mechanicalProperties' | 'physicalProperties',
  itemsKey: 'elements' | 'properties',
  scope: string,
  errors: ValidationIssue[],
): boolean {
  const blockScope = `${scope}.${fieldName}`
  if (!isRecord(block)) {
    errors.push({ severity: 'error', scope: blockScope, message: `Missing or invalid \`${fieldName}\` object.` })
    return true
  }

  if (typeof block.status !== 'string' || !VALID_VERIFICATION_STATUSES.has(block.status)) {
    errors.push({
      severity: 'error',
      scope: blockScope,
      message: '`status` must be "verified" or "pending_verification".',
    })
    return true
  }

  if (block.sourceStandard !== null && !isNonEmptyString(block.sourceStandard)) {
    errors.push({
      severity: 'error',
      scope: blockScope,
      message: '`sourceStandard` must be null or a non-empty string.',
    })
  }

  const items = block[itemsKey]
  if (!Array.isArray(items)) {
    errors.push({
      severity: 'error',
      scope: blockScope,
      message: `\`${itemsKey}\` must be an array.`,
    })
    return true
  }

  if (block.status === 'verified') {
    if (items.length === 0) {
      errors.push({
        severity: 'error',
        scope: blockScope,
        message: `Marked "verified" but \`${itemsKey}\` is empty.`,
      })
    }
    if (!isNonEmptyString(block.sourceStandard)) {
      errors.push({
        severity: 'error',
        scope: blockScope,
        message: 'Marked "verified" but `sourceStandard` is missing.',
      })
    }
  } else if (items.length > 0) {
    errors.push({
      severity: 'error',
      scope: blockScope,
      message: `Marked "pending_verification" but contains ${items.length} unverified ${itemsKey}. Keep unverified technical data empty.`,
    })
  }

  for (let i = 0; i < items.length; i += 1) {
    const entry = items[i]
    const entryScope = `${blockScope}.${itemsKey}[${i}]`
    if (!isRecord(entry)) {
      errors.push({ severity: 'error', scope: entryScope, message: 'Entry must be an object.' })
      continue
    }

    if (itemsKey === 'elements') {
      if (!isNonEmptyString(entry.symbol) || !isNonEmptyString(entry.name)) {
        errors.push({
          severity: 'error',
          scope: entryScope,
          message: 'Chemical element requires non-empty `symbol` and `name`.',
        })
      }
      if (entry.unit !== '%') {
        errors.push({
          severity: 'error',
          scope: entryScope,
          message: 'Chemical element `unit` must be "%".',
        })
      }
    } else {
      if (
        !isNonEmptyString(entry.key) ||
        !isNonEmptyString(entry.label) ||
        !isNonEmptyString(entry.unit)
      ) {
        errors.push({
          severity: 'error',
          scope: entryScope,
          message: 'Technical property requires non-empty `key`, `label`, and `unit`.',
        })
      }
    }
  }

  return block.status === 'pending_verification'
}

function validateProductTypes(
  raw: unknown,
  errors: ValidationIssue[],
): Map<string, ProductType> {
  const byId = new Map<string, ProductType>()
  const seenSlugs = new Set<string>()
  const seenOrders = new Set<number>()

  if (!Array.isArray(raw) || raw.length === 0) {
    errors.push({
      severity: 'error',
      scope: 'product-types.json',
      message: 'Product types file must be a non-empty array.',
    })
    return byId
  }

  for (let i = 0; i < raw.length; i += 1) {
    const item = raw[i]
    const scope = `product-types[${i}]`
    if (!isRecord(item)) {
      errors.push({ severity: 'error', scope, message: 'Product type entry must be an object.' })
      continue
    }

    if (!isNonEmptyString(item.id) || !ID_REGEX.test(item.id)) {
      errors.push({ severity: 'error', scope, message: 'Invalid or missing kebab-case `id`.' })
    } else if (byId.has(item.id)) {
      errors.push({ severity: 'error', scope, message: `Duplicate product type id "${item.id}".` })
    }

    if (!isNonEmptyString(item.slug) || !SLUG_REGEX.test(item.slug)) {
      errors.push({ severity: 'error', scope, message: 'Invalid or missing kebab-case `slug`.' })
    } else if (seenSlugs.has(item.slug)) {
      errors.push({ severity: 'error', scope, message: `Duplicate product type slug "${item.slug}".` })
    } else {
      seenSlugs.add(item.slug)
    }

    if (!isNonEmptyString(item.name)) {
      errors.push({ severity: 'error', scope, message: 'Missing `name`.' })
    }
    if (!isNonEmptyString(item.singularName)) {
      errors.push({ severity: 'error', scope, message: 'Missing `singularName`.' })
    }
    if (!isNonEmptyString(item.description)) {
      errors.push({ severity: 'error', scope, message: 'Missing `description`.' })
    }
    if (typeof item.category !== 'string' || !VALID_PRODUCT_CATEGORIES.has(item.category)) {
      errors.push({
        severity: 'error',
        scope,
        message: `Invalid \`category\`: "${String(item.category)}".`,
      })
    }
    if (!isPositiveInteger(item.displayOrder)) {
      errors.push({ severity: 'error', scope, message: '`displayOrder` must be a positive integer.' })
    } else if (seenOrders.has(item.displayOrder)) {
      errors.push({
        severity: 'error',
        scope,
        message: `Duplicate product type displayOrder ${item.displayOrder}.`,
      })
    } else {
      seenOrders.add(item.displayOrder)
    }

    if (
      isNonEmptyString(item.id) &&
      isNonEmptyString(item.slug) &&
      isNonEmptyString(item.name) &&
      isNonEmptyString(item.singularName) &&
      isNonEmptyString(item.description) &&
      typeof item.category === 'string' &&
      VALID_PRODUCT_CATEGORIES.has(item.category) &&
      isPositiveInteger(item.displayOrder)
    ) {
      byId.set(item.id, {
        id: item.id,
        name: item.name,
        singularName: item.singularName,
        slug: item.slug,
        description: item.description,
        category: item.category as ProductTypeCategory,
        displayOrder: item.displayOrder,
      })
    }
  }

  return byId
}

function validateNavigationConfig(
  raw: unknown,
  errors: ValidationIssue[],
): NavigationConfig | null {
  const scope = 'navigation.json'
  if (!isRecord(raw)) {
    errors.push({ severity: 'error', scope, message: 'Navigation config must be an object.' })
    return null
  }

  if (!Array.isArray(raw.primaryLinks) || raw.primaryLinks.length === 0) {
    errors.push({ severity: 'error', scope, message: '`primaryLinks` must be a non-empty array.' })
  } else {
    const seenIds = new Set<string>()
    for (let i = 0; i < raw.primaryLinks.length; i += 1) {
      const link = raw.primaryLinks[i]
      if (!isRecord(link) || !isNonEmptyString(link.id) || !isNonEmptyString(link.label) || !isNonEmptyString(link.href)) {
        errors.push({
          severity: 'error',
          scope: `${scope}.primaryLinks[${i}]`,
          message: 'Primary link requires non-empty `id`, `label`, and `href`.',
        })
        continue
      }
      if (seenIds.has(link.id)) {
        errors.push({
          severity: 'error',
          scope: `${scope}.primaryLinks[${i}]`,
          message: `Duplicate primary link id "${link.id}".`,
        })
      }
      seenIds.add(link.id)
    }
  }

  if (!isRecord(raw.primaryCta) || !isNonEmptyString(raw.primaryCta.label) || !isNonEmptyString(raw.primaryCta.href)) {
    errors.push({ severity: 'error', scope: `${scope}.primaryCta`, message: 'Invalid `primaryCta`.' })
  }

  if (!isRecord(raw.productsMenu)) {
    errors.push({ severity: 'error', scope: `${scope}.productsMenu`, message: 'Missing `productsMenu`.' })
  } else {
    if (!isNonEmptyString(raw.productsMenu.allProductsHref) || !isNonEmptyString(raw.productsMenu.allProductsLabel)) {
      errors.push({
        severity: 'error',
        scope: `${scope}.productsMenu`,
        message: 'Missing `allProductsHref` or `allProductsLabel`.',
      })
    }
    if (!isRecord(raw.productsMenu.materialGroupLabels)) {
      errors.push({
        severity: 'error',
        scope: `${scope}.productsMenu.materialGroupLabels`,
        message: 'Missing `materialGroupLabels`.',
      })
    } else {
      for (const group of MATERIAL_CATEGORIES) {
        if (!isNonEmptyString(raw.productsMenu.materialGroupLabels[group])) {
          errors.push({
            severity: 'error',
            scope: `${scope}.productsMenu.materialGroupLabels`,
            message: `Missing label for material group "${group}".`,
          })
        }
      }
    }
    if (!Array.isArray(raw.productsMenu.megaMenuColumns) || raw.productsMenu.megaMenuColumns.length === 0) {
      errors.push({
        severity: 'error',
        scope: `${scope}.productsMenu.megaMenuColumns`,
        message: '`megaMenuColumns` must be a non-empty array.',
      })
    } else {
      for (let i = 0; i < raw.productsMenu.megaMenuColumns.length; i += 1) {
        const col = raw.productsMenu.megaMenuColumns[i]
        const colScope = `${scope}.productsMenu.megaMenuColumns[${i}]`
        if (!isRecord(col) || !isNonEmptyString(col.id) || !isNonEmptyString(col.title)) {
          errors.push({
            severity: 'error',
            scope: colScope,
            message: 'Mega-menu column requires non-empty `id` and `title`.',
          })
          continue
        }
        if (col.layout !== 'detailed' && col.layout !== 'compact') {
          errors.push({
            severity: 'error',
            scope: colScope,
            message: '`layout` must be "detailed" or "compact".',
          })
        }
        if (!isPositiveInteger(col.maxGradesPerMaterial)) {
          errors.push({
            severity: 'error',
            scope: colScope,
            message: '`maxGradesPerMaterial` must be a positive integer.',
          })
        }
      }
    }
  }

  if (!Array.isArray(raw.footerColumns)) {
    errors.push({ severity: 'error', scope: `${scope}.footerColumns`, message: '`footerColumns` must be an array.' })
  }

  return raw as unknown as NavigationConfig
}

function validateSiteConfig(
  raw: unknown,
  errors: ValidationIssue[],
  warnings: ValidationIssue[],
): SiteConfig | null {
  const scope = 'site-config.json'
  if (!isRecord(raw)) {
    errors.push({ severity: 'error', scope, message: 'Site config must be an object.' })
    return null
  }

  if (!isNonEmptyString(raw.brandName) || !isNonEmptyString(raw.shortName) || !isNonEmptyString(raw.tagline)) {
    errors.push({ severity: 'error', scope, message: '`brandName`, `shortName`, and `tagline` are required.' })
  }

  if (!isNonEmptyString(raw.siteUrl) || !raw.siteUrl.startsWith('https://')) {
    errors.push({ severity: 'error', scope, message: '`siteUrl` must be a valid https:// URL.' })
  }

  if (raw.siteUrlVerified === false) {
    warnings.push({
      severity: 'warning',
      scope,
      message: '`siteUrlVerified` is false — confirm canonical production domain before publishing sitemap/canonicals.',
    })
  }

  if (!isRecord(raw.contact)) {
    errors.push({ severity: 'error', scope: `${scope}.contact`, message: 'Missing `contact` object.' })
  } else {
    if (!isNonEmptyString(raw.contact.salesEmail) || !raw.contact.salesEmail.includes('@')) {
      errors.push({ severity: 'error', scope: `${scope}.contact`, message: 'Invalid `salesEmail`.' })
    }
    if (!isNonEmptyString(raw.contact.phoneDisplay) || !isNonEmptyString(raw.contact.phoneHref)) {
      errors.push({ severity: 'error', scope: `${scope}.contact`, message: 'Missing phone details.' })
    }
    if (!isNonEmptyString(raw.contact.gstin)) {
      errors.push({ severity: 'error', scope: `${scope}.contact`, message: 'Missing `gstin`.' })
    }
  }

  if (!Array.isArray(raw.certifications)) {
    errors.push({ severity: 'error', scope, message: '`certifications` must be an array.' })
  }

  if (!isRecord(raw.defaultSeo) || !isNonEmptyString(raw.defaultSeo.title) || !isNonEmptyString(raw.defaultSeo.description)) {
    errors.push({ severity: 'error', scope: `${scope}.defaultSeo`, message: 'Invalid `defaultSeo`.' })
  }

  if (raw.comingSoon !== undefined) {
    if (!isRecord(raw.comingSoon)) {
      errors.push({ severity: 'error', scope: `${scope}.comingSoon`, message: '`comingSoon` must be an object.' })
    } else {
      if (typeof raw.comingSoon.enabled !== 'boolean') {
        errors.push({ severity: 'error', scope: `${scope}.comingSoon`, message: '`comingSoon.enabled` must be a boolean.' })
      }
      if (!isNonEmptyString(raw.comingSoon.routePath) || !raw.comingSoon.routePath.startsWith('/')) {
        errors.push({ severity: 'error', scope: `${scope}.comingSoon`, message: '`comingSoon.routePath` must start with "/".' })
      }
    }
  }

  return raw as unknown as SiteConfig
}

export function validateCatalogData(bundle: RawCatalogBundle): CatalogValidationResult {
  const errors: ValidationIssue[] = []
  const warnings: ValidationIssue[] = []

  const productTypesById = validateProductTypes(bundle.productTypes, errors)
  validateNavigationConfig(bundle.navigation, errors)
  validateSiteConfig(bundle.siteConfig, errors, warnings)

  const seenMaterialIds = new Set<string>()
  const seenMaterialSlugs = new Set<string>()
  const seenMaterialOrders = new Set<number>()
  const seenGradeIds = new Set<string>()
  const seenSeoTitles = new Map<string, string>()
  const seenCanonicalUrls = new Set<string>(['/products'])
  const usedProductTypeIds = new Set<string>()

  const parsedGradesForRelCheck: { grade: MaterialGrade; scope: string }[] = []

  let gradeCount = 0
  let gradeProductCount = 0
  let gradesPendingTechnicalVerification = 0
  let gradesMissingApplicableStandards = 0

  if (!Array.isArray(bundle.materials) || bundle.materials.length === 0) {
    errors.push({
      severity: 'error',
      scope: 'materials',
      message: 'At least one material category JSON file is required.',
    })
  } else {
    for (let mIdx = 0; mIdx < bundle.materials.length; mIdx += 1) {
      const mat = bundle.materials[mIdx]
      const matLabel = isRecord(mat) && isNonEmptyString(mat.id) ? mat.id : `materials[${mIdx}]`
      const matScope = `material:${matLabel}`

      if (!isRecord(mat)) {
        errors.push({ severity: 'error', scope: matScope, message: 'Material file root must be an object.' })
        continue
      }

      if (!isNonEmptyString(mat.id) || !ID_REGEX.test(mat.id)) {
        errors.push({ severity: 'error', scope: matScope, message: 'Invalid or missing kebab-case `id`.' })
      } else if (seenMaterialIds.has(mat.id)) {
        errors.push({ severity: 'error', scope: matScope, message: `Duplicate material id "${mat.id}".` })
      } else {
        seenMaterialIds.add(mat.id)
      }

      if (!isNonEmptyString(mat.slug) || !SLUG_REGEX.test(mat.slug)) {
        errors.push({ severity: 'error', scope: matScope, message: 'Invalid or missing kebab-case `slug`.' })
      } else if (seenMaterialSlugs.has(mat.slug)) {
        errors.push({ severity: 'error', scope: matScope, message: `Duplicate material slug "${mat.slug}".` })
      } else {
        seenMaterialSlugs.add(mat.slug)
        const materialUrl = `/products/${mat.slug}`
        if (seenCanonicalUrls.has(materialUrl)) {
          errors.push({ severity: 'error', scope: matScope, message: `Duplicate URL "${materialUrl}".` })
        }
        seenCanonicalUrls.add(materialUrl)
      }

      if (!isNonEmptyString(mat.name)) {
        errors.push({ severity: 'error', scope: matScope, message: 'Missing `name`.' })
      }
      if (!isNonEmptyString(mat.shortDescription)) {
        errors.push({ severity: 'error', scope: matScope, message: 'Missing `shortDescription`.' })
      }
      if (!isNonEmptyString(mat.fullDescription)) {
        errors.push({ severity: 'error', scope: matScope, message: 'Missing `fullDescription`.' })
      }
      if (typeof mat.category !== 'string' || !VALID_MATERIAL_GROUPS.has(mat.category)) {
        errors.push({
          severity: 'error',
          scope: matScope,
          message: `Invalid material category group "${String(mat.category)}".`,
        })
      }
      if (typeof mat.featured !== 'boolean') {
        errors.push({ severity: 'error', scope: matScope, message: '`featured` must be boolean.' })
      }
      if (!isPositiveInteger(mat.displayOrder)) {
        errors.push({ severity: 'error', scope: matScope, message: '`displayOrder` must be a positive integer.' })
      } else if (seenMaterialOrders.has(mat.displayOrder)) {
        errors.push({
          severity: 'error',
          scope: matScope,
          message: `Duplicate material displayOrder ${mat.displayOrder}.`,
        })
      } else {
        seenMaterialOrders.add(mat.displayOrder)
      }

      validateSeo(mat.seo, matScope, errors, seenSeoTitles)

      if (!Array.isArray(mat.grades) || mat.grades.length === 0) {
        errors.push({
          severity: 'error',
          scope: matScope,
          message: '`grades` must be a non-empty array.',
        })
        continue
      }

      const seenGradeSlugsInMaterial = new Set<string>()
      const seenGradeOrdersInMaterial = new Set<number>()

      for (let gIdx = 0; gIdx < mat.grades.length; gIdx += 1) {
        const grade = mat.grades[gIdx]
        const gLabel = isRecord(grade) && isNonEmptyString(grade.id) ? grade.id : `grades[${gIdx}]`
        const gradeScope = `${matScope} -> grade:${gLabel}`
        gradeCount += 1

        if (!isRecord(grade)) {
          errors.push({ severity: 'error', scope: gradeScope, message: 'Grade entry must be an object.' })
          continue
        }

        if (!isNonEmptyString(grade.id) || !ID_REGEX.test(grade.id)) {
          errors.push({ severity: 'error', scope: gradeScope, message: 'Invalid or missing kebab-case `id`.' })
        } else if (seenGradeIds.has(grade.id)) {
          errors.push({ severity: 'error', scope: gradeScope, message: `Duplicate global grade id "${grade.id}".` })
        } else {
          seenGradeIds.add(grade.id)
        }

        if (!isNonEmptyString(grade.slug) || !SLUG_REGEX.test(grade.slug)) {
          errors.push({ severity: 'error', scope: gradeScope, message: 'Invalid or missing kebab-case `slug`.' })
        } else if (seenGradeSlugsInMaterial.has(grade.slug)) {
          errors.push({
            severity: 'error',
            scope: gradeScope,
            message: `Duplicate grade slug "${grade.slug}" inside material "${matLabel}".`,
          })
        } else {
          seenGradeSlugsInMaterial.add(grade.slug)
          if (isNonEmptyString(mat.slug)) {
            const gradeUrl = `/products/${mat.slug}/${grade.slug}`
            if (seenCanonicalUrls.has(gradeUrl)) {
              errors.push({ severity: 'error', scope: gradeScope, message: `Duplicate URL "${gradeUrl}".` })
            }
            seenCanonicalUrls.add(gradeUrl)
          }
        }

        if (grade.materialId !== mat.id) {
          errors.push({
            severity: 'error',
            scope: gradeScope,
            message: `\`materialId\` ("${String(grade.materialId)}") must match parent material id ("${String(mat.id)}").`,
          })
        }

        if (!isNonEmptyString(grade.name)) {
          errors.push({ severity: 'error', scope: gradeScope, message: 'Missing `name`.' })
        }
        if (!isNonEmptyString(grade.shortDescription)) {
          errors.push({ severity: 'error', scope: gradeScope, message: 'Missing `shortDescription`.' })
        }
        if (!isNonEmptyString(grade.description)) {
          errors.push({ severity: 'error', scope: gradeScope, message: 'Missing `description`.' })
        }
        if (!Array.isArray(grade.commonAliases) || !grade.commonAliases.every((a) => isNonEmptyString(a))) {
          errors.push({ severity: 'error', scope: gradeScope, message: '`commonAliases` must be a string array.' })
        }
        if (!isStringArray(grade.applications) || grade.applications.length === 0) {
          errors.push({ severity: 'error', scope: gradeScope, message: '`applications` must be a non-empty string array.' })
        }
        if (!isStringArray(grade.industries) || grade.industries.length === 0) {
          errors.push({ severity: 'error', scope: gradeScope, message: '`industries` must be a non-empty string array.' })
        }
        if (!Array.isArray(grade.relatedGrades) || !grade.relatedGrades.every((r) => isNonEmptyString(r))) {
          errors.push({ severity: 'error', scope: gradeScope, message: '`relatedGrades` must be a string array.' })
        }
        if (typeof grade.featured !== 'boolean') {
          errors.push({ severity: 'error', scope: gradeScope, message: '`featured` must be boolean.' })
        }
        if (!isPositiveInteger(grade.displayOrder)) {
          errors.push({ severity: 'error', scope: gradeScope, message: '`displayOrder` must be a positive integer.' })
        } else if (seenGradeOrdersInMaterial.has(grade.displayOrder)) {
          errors.push({
            severity: 'error',
            scope: gradeScope,
            message: `Duplicate grade displayOrder ${grade.displayOrder} inside material "${matLabel}".`,
          })
        } else {
          seenGradeOrdersInMaterial.add(grade.displayOrder)
        }

        validateStandardsArray(grade.applicableStandards, gradeScope, errors)
        if (Array.isArray(grade.applicableStandards) && grade.applicableStandards.length === 0) {
          gradesMissingApplicableStandards += 1
        }

        const chemPending = validateTechnicalBlock(
          grade.chemicalComposition,
          'chemicalComposition',
          'elements',
          gradeScope,
          errors,
        )
        const mechPending = validateTechnicalBlock(
          grade.mechanicalProperties,
          'mechanicalProperties',
          'properties',
          gradeScope,
          errors,
        )
        const physPending = validateTechnicalBlock(
          grade.physicalProperties,
          'physicalProperties',
          'properties',
          gradeScope,
          errors,
        )

        if (chemPending || mechPending || physPending) {
          gradesPendingTechnicalVerification += 1
        }

        validateSeo(grade.seo, gradeScope, errors, seenSeoTitles)

        if (!Array.isArray(grade.availableProducts) || grade.availableProducts.length === 0) {
          errors.push({
            severity: 'error',
            scope: gradeScope,
            message: '`availableProducts` must be a non-empty array of assigned product forms.',
          })
        } else {
          const seenProductTypesInGrade = new Set<string>()

          for (let pIdx = 0; pIdx < grade.availableProducts.length; pIdx += 1) {
            const assignment = grade.availableProducts[pIdx]
            const prodScope = `${gradeScope}.availableProducts[${pIdx}]`

            if (!isRecord(assignment)) {
              errors.push({ severity: 'error', scope: prodScope, message: 'Product assignment must be an object.' })
              continue
            }

            if (!isNonEmptyString(assignment.productTypeId)) {
              errors.push({ severity: 'error', scope: prodScope, message: 'Missing `productTypeId`.' })
              continue
            }

            const registeredProductType = productTypesById.get(assignment.productTypeId)
            if (!registeredProductType) {
              errors.push({
                severity: 'error',
                scope: prodScope,
                message: `Unknown productTypeId "${assignment.productTypeId}" (not in product-types.json).`,
              })
              continue
            }

            if (seenProductTypesInGrade.has(assignment.productTypeId)) {
              errors.push({
                severity: 'error',
                scope: prodScope,
                message: `Duplicate productTypeId "${assignment.productTypeId}" in grade "${gLabel}".`,
              })
              continue
            }

            seenProductTypesInGrade.add(assignment.productTypeId)
            usedProductTypeIds.add(assignment.productTypeId)
            gradeProductCount += 1

            validateStandardsArray(assignment.applicableStandards, prodScope, errors)

            if (
              !Array.isArray(assignment.supplyConditions) ||
              !assignment.supplyConditions.every((s) => isNonEmptyString(s))
            ) {
              errors.push({
                severity: 'error',
                scope: prodScope,
                message: '`supplyConditions` must be an array of non-empty strings.',
              })
            }

            if (isNonEmptyString(mat.slug) && isNonEmptyString(grade.slug)) {
              const prodUrl = `/products/${mat.slug}/${grade.slug}/${registeredProductType.slug}`
              if (seenCanonicalUrls.has(prodUrl)) {
                errors.push({ severity: 'error', scope: prodScope, message: `Duplicate URL "${prodUrl}".` })
              }
              seenCanonicalUrls.add(prodUrl)
            }
          }
        }

        parsedGradesForRelCheck.push({
          grade: grade as unknown as MaterialGrade,
          scope: gradeScope,
        })
      }

      // Check material category type exhaustiveness
      if (typeof mat.category === 'string' && VALID_MATERIAL_GROUPS.has(mat.category)) {
        const _typedGroup: MaterialCategoryGroup = mat.category as MaterialCategoryGroup
        void _typedGroup
      }
    }
  }

  // Second pass: validate relatedGrades referential integrity across all materials
  for (const { grade, scope } of parsedGradesForRelCheck) {
    if (!Array.isArray(grade.relatedGrades)) continue
    const seenRelated = new Set<string>()
    for (const relatedId of grade.relatedGrades) {
      if (relatedId === grade.id) {
        errors.push({
          severity: 'error',
          scope,
          message: `Grade "${grade.id}" cannot reference itself in \`relatedGrades\`.`,
        })
      } else if (!seenGradeIds.has(relatedId)) {
        errors.push({
          severity: 'error',
          scope,
          message: `Broken \`relatedGrades\` reference "${relatedId}" — grade id does not exist.`,
        })
      } else if (seenRelated.has(relatedId)) {
        errors.push({
          severity: 'error',
          scope,
          message: `Duplicate \`relatedGrades\` reference "${relatedId}".`,
        })
      }
      seenRelated.add(relatedId)
    }
  }

  // Check if any product types in registry are currently unused (informational warning)
  const unusedProductTypes: string[] = []
  for (const [id] of productTypesById) {
    if (!usedProductTypeIds.has(id)) {
      unusedProductTypes.push(id)
      warnings.push({
        severity: 'warning',
        scope: `product-type:${id}`,
        message: `Product type "${id}" is registered in product-types.json but not yet assigned to any grade.`,
      })
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    stats: {
      materialCount: seenMaterialIds.size,
      gradeCount,
      productTypeCount: productTypesById.size,
      gradeProductCount,
      totalCatalogueUrls: seenCanonicalUrls.size,
      gradesPendingTechnicalVerification,
      gradesMissingApplicableStandards,
      unusedProductTypes,
    },
  }
}

export function assertValidMaterialList(materials: MaterialCategory[]): MaterialCategory[] {
  return [...materials].sort((a, b) => a.displayOrder - b.displayOrder)
}
