/**
 * Global Metal Hub — Central Product Catalogue Registry
 *
 * Auto-discovers all material category files in `src/data/materials/*.json`
 * via Vite's `import.meta.glob` and pre-builds fast O(1) lookup maps for
 * materials, grades, product types, and grade × product form combinations.
 *
 * Adding a new material JSON file or assigning a product type to an existing
 * grade updates the entire application automatically with zero component edits.
 */

import rawNavigation from '../../data/navigation/navigation.json'
import rawProductTypes from '../../data/product-types/product-types.json'
import rawSiteConfig from '../../data/site-config/site-config.json'
import type {
  MaterialCategory,
  MaterialGrade,
  ProductType,
  ResolvedGradeProduct,
} from '../../types/catalog.ts'
import type { NavigationConfig } from '../../types/navigation.ts'
import type { SiteConfig } from '../../types/site.ts'

const materialModules = import.meta.glob<MaterialCategory>(
  '../../data/materials/*.json',
  {
    eager: true,
    import: 'default',
  },
)

export const siteConfig: SiteConfig = rawSiteConfig as SiteConfig
export const navigationConfig: NavigationConfig =
  rawNavigation as NavigationConfig

export const productTypes: readonly ProductType[] = [
  ...(rawProductTypes as ProductType[]),
].sort((a, b) => a.displayOrder - b.displayOrder)

export const productTypesById: ReadonlyMap<string, ProductType> = new Map(
  productTypes.map((pt) => [pt.id, pt]),
)

export const productTypesBySlug: ReadonlyMap<string, ProductType> = new Map(
  productTypes.map((pt) => [pt.slug, pt]),
)

export const materials: readonly MaterialCategory[] = Object.values(
  materialModules,
)
  .map((material) => ({
    ...material,
    grades: [...material.grades].sort((a, b) => a.displayOrder - b.displayOrder),
  }))
  .sort((a, b) => a.displayOrder - b.displayOrder)

export const materialsById: ReadonlyMap<string, MaterialCategory> = new Map(
  materials.map((material) => [material.id, material]),
)

export const materialsBySlug: ReadonlyMap<string, MaterialCategory> = new Map(
  materials.map((material) => [material.slug, material]),
)

const gradeIdEntries: [string, { material: MaterialCategory; grade: MaterialGrade }][] = []
const gradePathEntries: [string, { material: MaterialCategory; grade: MaterialGrade }][] = []
const gradeProductPathEntries: [string, ResolvedGradeProduct][] = []
const gradeProductsByGradeIdMap = new Map<string, ResolvedGradeProduct[]>()

for (const material of materials) {
  for (const grade of material.grades) {
    const record = { material, grade }
    gradeIdEntries.push([grade.id, record])
    gradePathEntries.push([`${material.slug}/${grade.slug}`, record])

    const resolvedProducts: ResolvedGradeProduct[] = []

    for (const assignment of grade.availableProducts) {
      const productType = productTypesById.get(assignment.productTypeId)
      if (!productType) continue

      const href = `/products/${material.slug}/${grade.slug}/${productType.slug}`
      const resolved: ResolvedGradeProduct = {
        material,
        grade,
        productType,
        assignment,
        href,
      }

      resolvedProducts.push(resolved)
      gradeProductPathEntries.push([
        `${material.slug}/${grade.slug}/${productType.slug}`,
        resolved,
      ])
    }

    resolvedProducts.sort(
      (a, b) => a.productType.displayOrder - b.productType.displayOrder,
    )
    gradeProductsByGradeIdMap.set(grade.id, resolvedProducts)
  }
}

export const gradesById: ReadonlyMap<
  string,
  { material: MaterialCategory; grade: MaterialGrade }
> = new Map(gradeIdEntries)

export const gradesByPath: ReadonlyMap<
  string,
  { material: MaterialCategory; grade: MaterialGrade }
> = new Map(gradePathEntries)

export const gradeProductsByPath: ReadonlyMap<string, ResolvedGradeProduct> =
  new Map(gradeProductPathEntries)

export const gradeProductsByGradeId: ReadonlyMap<
  string,
  readonly ResolvedGradeProduct[]
> = gradeProductsByGradeIdMap
