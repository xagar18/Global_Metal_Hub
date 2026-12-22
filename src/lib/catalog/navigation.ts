/**
 * Global Metal Hub — Data-Driven Product Navigation & Mega-Menu Builder
 *
 * Dynamically derives desktop multi-column mega-menu groups and mobile
 * hierarchical product trees straight from the central catalogue registry
 * and `navigation.json`. Zero material or grade lists are hardcoded in UI.
 */

import type {
  MegaMenuColumnGroup,
  MegaMenuData,
  MegaMenuGradeItem,
  MegaMenuMaterialItem,
  NavigationConfig,
} from '../../types/navigation.ts'
import {
  gradeProductsByGradeId,
  materials,
  navigationConfig,
} from './index.ts'
import { buildGradeUrl, buildMaterialUrl } from './queries.ts'

export function getNavigationConfig(): NavigationConfig {
  return navigationConfig
}

let cachedMegaMenuData: MegaMenuData | null = null

export function getProductsMegaMenuData(): MegaMenuData {
  if (cachedMegaMenuData) return cachedMegaMenuData

  const { productsMenu } = navigationConfig

  const megaMenuMaterials: MegaMenuMaterialItem[] = materials.map((material) => {
    const grades: MegaMenuGradeItem[] = material.grades.map((grade) => {
      const assignedProducts = gradeProductsByGradeId.get(grade.id) ?? []

      return {
        id: grade.id,
        name: grade.name,
        slug: grade.slug,
        href: buildGradeUrl(material.slug, grade.slug),
        availableProductCount: assignedProducts.length,
        products: assignedProducts.map((item) => ({
          id: item.productType.id,
          name: item.productType.name,
          slug: item.productType.slug,
          href: item.href,
        })),
      }
    })

    return {
      id: material.id,
      name: material.name,
      slug: material.slug,
      href: buildMaterialUrl(material.slug),
      categoryGroup: material.category,
      groupLabel: productsMenu.materialGroupLabels[material.category],
      shortDescription: material.shortDescription,
      gradeCount: grades.length,
      grades,
    }
  })

  const materialById = new Map(megaMenuMaterials.map((m) => [m.id, m]))
  const placedIds = new Set<string>()
  const columns: MegaMenuColumnGroup[] = []

  for (const rule of productsMenu.megaMenuColumns) {
    const columnMaterials: MegaMenuMaterialItem[] = []

    if (rule.materialIds && rule.materialIds.length > 0) {
      for (const matId of rule.materialIds) {
        const resolved = materialById.get(matId)
        if (resolved && !placedIds.has(resolved.id)) {
          columnMaterials.push(resolved)
          placedIds.add(resolved.id)
        }
      }
    }

    if (rule.includeRemaining) {
      for (const mat of megaMenuMaterials) {
        if (!placedIds.has(mat.id)) {
          columnMaterials.push(mat)
          placedIds.add(mat.id)
        }
      }
    }

    if (columnMaterials.length > 0) {
      columns.push({
        id: rule.id,
        title: rule.title,
        layout: rule.layout,
        maxGradesPerMaterial: rule.maxGradesPerMaterial,
        materials: columnMaterials,
      })
    }
  }

  const totalGradeCount = megaMenuMaterials.reduce(
    (sum, mat) => sum + mat.gradeCount,
    0,
  )

  cachedMegaMenuData = {
    allProductsHref: productsMenu.allProductsHref,
    allProductsLabel: productsMenu.allProductsLabel,
    rfqHref: productsMenu.rfqHref,
    rfqLabel: productsMenu.rfqLabel,
    totalMaterialCount: megaMenuMaterials.length,
    totalGradeCount,
    materials: megaMenuMaterials,
    columns,
  }

  return cachedMegaMenuData
}
