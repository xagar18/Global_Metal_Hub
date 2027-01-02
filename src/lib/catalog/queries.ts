/**
 * Global Metal Hub — Central Catalogue Query, Breadcrumb & URL Utilities
 *
 * All future page templates, internal linking sections, breadcrumbs, and
 * sitemap generators consume these pure helpers instead of importing JSON files.
 */

import type {
  CatalogueUrlEntry,
  MaterialCategory,
  MaterialCategoryGroup,
  MaterialGrade,
  ProductType,
  ResolvedGradeProduct,
  StandardReference,
  TechnicalResourceItem,
} from '../../types/catalog.ts'
import type { BreadcrumbItem } from '../../types/navigation.ts'
import type { SiteConfig } from '../../types/site.ts'
import {
  gradeProductsByGradeId,
  gradeProductsByPath,
  gradesById,
  gradesByPath,
  materials,
  materialsById,
  materialsBySlug,
  productTypes,
  productTypesById,
  productTypesBySlug,
  siteConfig,
} from './index.ts'

/* --------------------------------------------------------------------------
   URL Builders (Single Canonical Pattern — No Trailing Slashes)
   -------------------------------------------------------------------------- */

export const PRODUCTS_ROOT_PATH = '/products'

export function buildMaterialUrl(materialSlug: string): string {
  return `${PRODUCTS_ROOT_PATH}/${materialSlug}`
}

export function buildGradeUrl(materialSlug: string, gradeSlug: string): string {
  return `${PRODUCTS_ROOT_PATH}/${materialSlug}/${gradeSlug}`
}

export function buildGradeProductUrl(
  materialSlug: string,
  gradeSlug: string,
  productTypeSlug: string,
): string {
  return `${PRODUCTS_ROOT_PATH}/${materialSlug}/${gradeSlug}/${productTypeSlug}`
}

/* --------------------------------------------------------------------------
   Site & Taxonomy Queries
   -------------------------------------------------------------------------- */

export function getSiteConfig(): SiteConfig {
  return siteConfig
}

export function getAllMaterials(): readonly MaterialCategory[] {
  return materials
}

export function getFeaturedMaterials(): MaterialCategory[] {
  return materials.filter((material) => material.featured)
}

export function getMaterialById(id: string): MaterialCategory | undefined {
  return materialsById.get(id)
}

export function getMaterialBySlug(slug: string): MaterialCategory | undefined {
  return materialsBySlug.get(slug)
}

export function getAllProductTypes(): readonly ProductType[] {
  return productTypes
}

export function getProductTypeById(id: string): ProductType | undefined {
  return productTypesById.get(id)
}

export function getProductTypeBySlug(slug: string): ProductType | undefined {
  return productTypesBySlug.get(slug)
}

/* --------------------------------------------------------------------------
   Grade & Grade × Product Form Queries
   -------------------------------------------------------------------------- */

export function getGradesByMaterialSlug(
  materialSlug: string,
): readonly MaterialGrade[] {
  return materialsBySlug.get(materialSlug)?.grades ?? []
}

export function getGradeById(
  gradeId: string,
): { material: MaterialCategory; grade: MaterialGrade; href: string } | undefined {
  const entry = gradesById.get(gradeId)
  if (!entry) return undefined
  return {
    ...entry,
    href: buildGradeUrl(entry.material.slug, entry.grade.slug),
  }
}

export function getGradeBySlugs(
  materialSlug: string,
  gradeSlug: string,
): { material: MaterialCategory; grade: MaterialGrade; href: string } | undefined {
  const entry = gradesByPath.get(`${materialSlug}/${gradeSlug}`)
  if (!entry) return undefined
  return {
    ...entry,
    href: buildGradeUrl(entry.material.slug, entry.grade.slug),
  }
}

export function getFeaturedGrades(): {
  material: MaterialCategory
  grade: MaterialGrade
  href: string
}[] {
  const featured: {
    material: MaterialCategory
    grade: MaterialGrade
    href: string
  }[] = []

  for (const material of materials) {
    for (const grade of material.grades) {
      if (grade.featured) {
        featured.push({
          material,
          grade,
          href: buildGradeUrl(material.slug, grade.slug),
        })
      }
    }
  }

  return featured
}

/**
 * Selects a balanced, diverse set of featured grades across materials using
 * round-robin sampling from central featured entries (zero hardcoded IDs).
 */
export function getHomepageFeaturedGrades(limit = 8): {
  material: MaterialCategory
  grade: MaterialGrade
  href: string
}[] {
  const byMaterial = materials
    .map((material) =>
      material.grades
        .filter((grade) => grade.featured)
        .map((grade) => ({
          material,
          grade,
          href: buildGradeUrl(material.slug, grade.slug),
        })),
    )
    .filter((bucket) => bucket.length > 0)

  const selected: {
    material: MaterialCategory
    grade: MaterialGrade
    href: string
  }[] = []

  let pass = 0
  while (selected.length < limit) {
    let addedInPass = false
    for (const bucket of byMaterial) {
      if (selected.length >= limit) break
      const item = bucket[pass]
      if (item) {
        selected.push(item)
        addedInPass = true
      }
    }
    if (!addedInPass) break
    pass += 1
  }

  return selected
}

export function getProductTypeGradeCounts(): ReadonlyMap<string, number> {
  const counts = new Map<string, number>()
  for (const material of materials) {
    for (const grade of material.grades) {
      for (const assigned of grade.availableProducts) {
        counts.set(
          assigned.productTypeId,
          (counts.get(assigned.productTypeId) ?? 0) + 1,
        )
      }
    }
  }
  return counts
}

export function getMaterialsOfferingProductType(
  productTypeSlug: string,
): MaterialCategory[] {
  const productType = productTypesBySlug.get(productTypeSlug)
  if (!productType) return []

  return materials.filter((material) =>
    material.grades.some((grade) =>
      grade.availableProducts.some(
        (assigned) => assigned.productTypeId === productType.id,
      ),
    ),
  )
}

export interface IndustrySummaryItem {
  name: string
  materialCount: number
  gradeCount: number
  materials: MaterialCategory[]
}

export function getIndustrySummary(): IndustrySummaryItem[] {
  const map = new Map<
    string,
    { materials: Map<string, MaterialCategory>; gradeCount: number }
  >()

  for (const material of materials) {
    for (const grade of material.grades) {
      for (const industry of grade.industries) {
        const entry = map.get(industry) ?? {
          materials: new Map<string, MaterialCategory>(),
          gradeCount: 0,
        }
        entry.materials.set(material.id, material)
        entry.gradeCount += 1
        map.set(industry, entry)
      }
    }
  }

  return [...map.entries()]
    .map(([name, info]) => ({
      name,
      materialCount: info.materials.size,
      gradeCount: info.gradeCount,
      materials: [...info.materials.values()],
    }))
    .sort((a, b) => b.gradeCount - a.gradeCount || a.name.localeCompare(b.name))
}

export function getGradeProducts(
  materialSlug: string,
  gradeSlug: string,
): readonly ResolvedGradeProduct[] {
  const entry = gradesByPath.get(`${materialSlug}/${gradeSlug}`)
  if (!entry) return []
  return gradeProductsByGradeId.get(entry.grade.id) ?? []
}

export function getGradeProductBySlugs(
  materialSlug: string,
  gradeSlug: string,
  productTypeSlug: string,
): ResolvedGradeProduct | undefined {
  return gradeProductsByPath.get(
    `${materialSlug}/${gradeSlug}/${productTypeSlug}`,
  )
}

/* --------------------------------------------------------------------------
   Internal Linking & Breadcrumbs
   -------------------------------------------------------------------------- */

export function getRelatedGrades(
  gradeId: string,
): { material: MaterialCategory; grade: MaterialGrade; href: string }[] {
  const source = gradesById.get(gradeId)
  if (!source) return []

  const results: {
    material: MaterialCategory
    grade: MaterialGrade
    href: string
  }[] = []

  for (const relatedId of source.grade.relatedGrades) {
    const resolved = getGradeById(relatedId)
    if (resolved) results.push(resolved)
  }

  return results
}

export function getSiblingProducts(
  materialSlug: string,
  gradeSlug: string,
  currentProductTypeSlug: string,
): ResolvedGradeProduct[] {
  return getGradeProducts(materialSlug, gradeSlug).filter(
    (item) => item.productType.slug !== currentProductTypeSlug,
  )
}

export interface RelatedProductOfferingsResult {
  /** Other product forms assigned to the SAME grade (e.g., SS 304 Tubes, Plates, Sheets) */
  sameGradeOtherForms: ResolvedGradeProduct[]
  /** Same product form in RELATED grades where that form is actually assigned (e.g., SS 316 Pipes, SS 316L Pipes) */
  relatedGradesSameForm: ResolvedGradeProduct[]
}

export function getRelatedProductOfferings(
  materialSlug: string,
  gradeSlug: string,
  productTypeSlug: string,
  options?: { maxSiblingForms?: number; maxRelatedGrades?: number },
): RelatedProductOfferingsResult {
  const maxSiblingForms = options?.maxSiblingForms ?? 4
  const maxRelatedGrades = options?.maxRelatedGrades ?? 3

  const current = getGradeProductBySlugs(
    materialSlug,
    gradeSlug,
    productTypeSlug,
  )
  if (!current) {
    return { sameGradeOtherForms: [], relatedGradesSameForm: [] }
  }

  const sameGradeOtherForms = getSiblingProducts(
    materialSlug,
    gradeSlug,
    productTypeSlug,
  ).slice(0, maxSiblingForms)

  const relatedGrades = getRelatedGrades(current.grade.id)
  const relatedGradesSameForm: ResolvedGradeProduct[] = []

  for (const rel of relatedGrades) {
    if (relatedGradesSameForm.length >= maxRelatedGrades) break
    const matchingForm = getGradeProductBySlugs(
      rel.material.slug,
      rel.grade.slug,
      current.productType.slug,
    )
    if (matchingForm) {
      relatedGradesSameForm.push(matchingForm)
    }
  }

  return {
    sameGradeOtherForms,
    relatedGradesSameForm,
  }
}

export function getMaterialVisualPath(category: MaterialCategoryGroup): string {
  const categoryPhotoMap: Record<MaterialCategoryGroup, string> = {
    'stainless-and-duplex': '/images/photos/mat-stainless-steel.webp',
    'carbon-and-alloy-steel': '/images/photos/mat-carbon-steel.webp',
    'non-ferrous-metals': '/images/photos/mat-aluminium.webp',
    'nickel-and-superalloys': '/images/photos/mat-inconel.webp',
    'specialty-metals': '/images/photos/mat-titanium.webp',
  }
  return categoryPhotoMap[category] ?? '/images/photos/mat-stainless-steel.webp'
}

export interface MaterialProductRangeItem {
  productType: ProductType
  matchingGrades: {
    grade: MaterialGrade
    href: string
  }[]
}

/**
 * Returns ONLY product forms supported by at least one grade of this material,
 * together with direct links to each grade's Level 3 product form page.
 */
export function getMaterialProductRange(
  material: MaterialCategory,
): MaterialProductRangeItem[] {
  const grouped = new Map<
    string,
    { productType: ProductType; matchingGrades: { grade: MaterialGrade; href: string }[] }
  >()

  for (const grade of material.grades) {
    for (const assignment of grade.availableProducts) {
      const productType = productTypesById.get(assignment.productTypeId)
      if (!productType) continue

      const existing = grouped.get(productType.id) ?? {
        productType,
        matchingGrades: [],
      }
      existing.matchingGrades.push({
        grade,
        href: buildGradeProductUrl(material.slug, grade.slug, productType.slug),
      })
      grouped.set(productType.id, existing)
    }
  }

  return [...grouped.values()].sort(
    (a, b) => a.productType.displayOrder - b.productType.displayOrder,
  )
}

/**
 * Computes related materials dynamically from the central database using:
 * 1. Bidirectional cross-material `relatedGrades` links
 * 2. Same alloy category group affinity
 * 3. Shared industrial sector overlap
 */
export function getRelatedMaterials(
  materialId: string,
  limit = 4,
): MaterialCategory[] {
  const source = materialsById.get(materialId)
  if (!source) return []

  const scores = new Map<string, number>()
  const sourceIndustries = new Set<string>()

  for (const grade of source.grades) {
    for (const ind of grade.industries) sourceIndustries.add(ind)
    for (const relId of grade.relatedGrades) {
      const target = gradesById.get(relId)
      if (target && target.material.id !== source.id) {
        scores.set(
          target.material.id,
          (scores.get(target.material.id) ?? 0) + 10,
        )
      }
    }
  }

  // Inbound cross-material relatedGrades links + category/industry affinity
  for (const candidate of materials) {
    if (candidate.id === source.id) continue

    let score = scores.get(candidate.id) ?? 0

    for (const cGrade of candidate.grades) {
      for (const relId of cGrade.relatedGrades) {
        const target = gradesById.get(relId)
        if (target && target.material.id === source.id) {
          score += 8
        }
      }
    }

    if (candidate.category === source.category) {
      score += 5
    }

    const candidateIndustries = new Set<string>()
    for (const cGrade of candidate.grades) {
      for (const ind of cGrade.industries) candidateIndustries.add(ind)
    }
    for (const ind of candidateIndustries) {
      if (sourceIndustries.has(ind)) score += 1
    }

    scores.set(candidate.id, score)
  }

  return materials
    .filter((mat) => mat.id !== source.id)
    .sort((a, b) => {
      const diff = (scores.get(b.id) ?? 0) - (scores.get(a.id) ?? 0)
      return diff !== 0 ? diff : a.displayOrder - b.displayOrder
    })
    .slice(0, limit)
}

export interface MaterialTechnicalSummary {
  verifiedStandards: StandardReference[]
  verifiedChemicalCount: number
  verifiedMechanicalCount: number
  verifiedPhysicalCount: number
  totalGrades: number
}

export function getMaterialTechnicalSummary(
  material: MaterialCategory,
): MaterialTechnicalSummary {
  const standardsByCode = new Map<string, StandardReference>()
  let verifiedChemicalCount = 0
  let verifiedMechanicalCount = 0
  let verifiedPhysicalCount = 0

  for (const grade of material.grades) {
    for (const std of grade.applicableStandards) {
      if (!standardsByCode.has(std.code)) standardsByCode.set(std.code, std)
    }
    for (const prod of grade.availableProducts) {
      for (const std of prod.applicableStandards) {
        if (!standardsByCode.has(std.code)) standardsByCode.set(std.code, std)
      }
    }

    if (
      grade.chemicalComposition.status === 'verified' &&
      grade.chemicalComposition.elements.length > 0
    ) {
      verifiedChemicalCount += 1
    }
    if (
      grade.mechanicalProperties.status === 'verified' &&
      grade.mechanicalProperties.properties.length > 0
    ) {
      verifiedMechanicalCount += 1
    }
    if (
      grade.physicalProperties.status === 'verified' &&
      grade.physicalProperties.properties.length > 0
    ) {
      verifiedPhysicalCount += 1
    }
  }

  return {
    verifiedStandards: [...standardsByCode.values()],
    verifiedChemicalCount,
    verifiedMechanicalCount,
    verifiedPhysicalCount,
    totalGrades: material.grades.length,
  }
}

export function getCatalogueBreadcrumbs(params: {
  materialSlug?: string
  gradeSlug?: string
  productSlug?: string
}): BreadcrumbItem[] {
  const trail: BreadcrumbItem[] = [{ label: 'Home', href: '/' }]

  if (!params.materialSlug) {
    trail.push({ label: 'Products' })
    return trail
  }

  trail.push({ label: 'Products', href: PRODUCTS_ROOT_PATH })

  const material = getMaterialBySlug(params.materialSlug)
  if (!material) return trail

  if (!params.gradeSlug) {
    trail.push({ label: material.name })
    return trail
  }

  trail.push({
    label: material.name,
    href: buildMaterialUrl(material.slug),
  })

  const gradeEntry = getGradeBySlugs(material.slug, params.gradeSlug)
  if (!gradeEntry) return trail

  if (!params.productSlug) {
    trail.push({ label: gradeEntry.grade.name })
    return trail
  }

  trail.push({
    label: gradeEntry.grade.name,
    href: gradeEntry.href,
  })

  const productEntry = getGradeProductBySlugs(
    material.slug,
    gradeEntry.grade.slug,
    params.productSlug,
  )
  if (productEntry) {
    trail.push({ label: productEntry.productType.name })
  }

  return trail
}

/* --------------------------------------------------------------------------
   Route & Sitemap Enumeration (Single Source of Truth)
   -------------------------------------------------------------------------- */

export function buildEnquiryUrl(params: {
  materialSlug?: string
  gradeSlug?: string
  productSlug?: string
  topic?: string
}): string {
  const query = new URLSearchParams()
  if (params.materialSlug) query.set('material', params.materialSlug)
  if (params.gradeSlug) query.set('grade', params.gradeSlug)
  if (params.productSlug) query.set('form', params.productSlug)
  if (params.topic) query.set('topic', params.topic)
  const qs = query.toString()
  return qs ? `/request-a-quote?${qs}` : '/request-a-quote'
}

/**
 * Returns verified technical articles / guides specifically linked to a grade.
 * Remains empty until verified technical resource entries are published, so
 * unrelated or placeholder articles are never displayed on grade pages.
 */
const VERIFIED_TECHNICAL_RESOURCES: readonly TechnicalResourceItem[] = []

export function getRelatedTechnicalResourcesForGrade(
  gradeId: string,
): TechnicalResourceItem[] {
  return VERIFIED_TECHNICAL_RESOURCES.filter((resource) =>
    resource.relatedGradeIds.includes(gradeId),
  )
}

export function getAllCatalogueUrls(): CatalogueUrlEntry[] {
  const urls: CatalogueUrlEntry[] = [{ path: PRODUCTS_ROOT_PATH, level: 'index' }]

  for (const material of materials) {
    urls.push({
      path: buildMaterialUrl(material.slug),
      level: 'material',
      materialId: material.id,
    })

    for (const grade of material.grades) {
      urls.push({
        path: buildGradeUrl(material.slug, grade.slug),
        level: 'grade',
        materialId: material.id,
        gradeId: grade.id,
      })

      const assigned = gradeProductsByGradeId.get(grade.id) ?? []
      for (const item of assigned) {
        urls.push({
          path: item.href,
          level: 'product',
          materialId: material.id,
          gradeId: grade.id,
          productTypeId: item.productType.id,
        })
      }
    }
  }

  return urls
}
