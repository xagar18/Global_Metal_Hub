/**
 * Global Metal Hub — Centralised Technical Specification Resolver
 *
 * Single query layer combining `src/data/technical/*` modules for Material
 * Category pages, Grade pages, Product Form pages, SEO metadata, JSON-LD,
 * and catalogue validation scripts. Zero duplicated technical records.
 */

import { CHEMICAL_COMPOSITIONS } from '../../data/technical/chemical-compositions.ts'
import { GRADE_EQUIVALENTS } from '../../data/technical/grade-equivalents.ts'
import { FERROUS_GRADE_PROFILES } from '../../data/technical/grade-profiles-ferrous.ts'
import { NONFERROUS_GRADE_PROFILES } from '../../data/technical/grade-profiles-nonferrous.ts'
import { MATERIAL_CATEGORY_PROFILES } from '../../data/technical/material-category-profiles.ts'
import { MATERIAL_STANDARDS } from '../../data/technical/material-standards.ts'
import { MECHANICAL_PROPERTIES } from '../../data/technical/mechanical-properties.ts'
import { PHYSICAL_PROPERTIES } from '../../data/technical/physical-properties.ts'
import { PRODUCT_FORM_SPECS } from '../../data/technical/product-specifications.ts'
import {
  buildGradeTechnicalFaqs,
  buildProductFormTechnicalFaqs,
} from '../../data/technical/technical-faqs.ts'
import type {
  MaterialCategory,
  MaterialGrade,
  ProductType,
} from '../../types/catalog.ts'
import type {
  CategorizedStandardReference,
  GradeTechnicalProfile,
  MaterialCategoryTechnicalProfile,
  MaterialSpecGroupKey,
  MechanicalPropertySet,
  ProductFormTechnicalSpec,
  ResolvedGradeTechnicalData,
  ResolvedProductFormTechnicalData,
} from '../../types/technical.ts'

export const ALL_GRADE_PROFILES: Readonly<
  Record<string, GradeTechnicalProfile>
> = {
  ...FERROUS_GRADE_PROFILES,
  ...NONFERROUS_GRADE_PROFILES,
}

export function resolveMaterialSpecGroupKey(
  material: MaterialCategory,
): MaterialSpecGroupKey {
  switch (material.id) {
    case 'stainless-steel':
      return 'stainless-steel'
    case 'duplex-steel':
      return 'duplex-steel'
    case 'super-duplex-steel':
      return 'super-duplex-steel'
    case 'carbon-steel':
      return 'carbon-steel'
    case 'alloy-steel':
      return 'alloy-steel'
    case 'aluminium':
      return 'aluminium'
    case 'brass':
      return 'brass'
    case 'copper':
      return 'copper'
    case 'titanium':
      return 'titanium'
    case 'nickel-alloys':
    case 'inconel':
    case 'hastelloy':
    case 'monel':
    case 'incoloy':
      return 'nickel-group'
    default:
      return material.category
  }
}

export function getMaterialTechnicalProfile(
  materialId: string,
): MaterialCategoryTechnicalProfile | null {
  return MATERIAL_CATEGORY_PROFILES[materialId] ?? null
}

export function getProductFormTechnicalSpec(
  productTypeId: string,
): ProductFormTechnicalSpec | null {
  return PRODUCT_FORM_SPECS[productTypeId] ?? null
}

export function getGradeUnsNumber(gradeId: string): string | undefined {
  return (
    CHEMICAL_COMPOSITIONS[gradeId]?.unsNumber ??
    MATERIAL_STANDARDS[gradeId]?.unsNumber ??
    (GRADE_EQUIVALENTS[gradeId]?.uns
      ? `UNS ${GRADE_EQUIVALENTS[gradeId].uns}`
      : undefined)
  )
}

export function getPrimaryFormStandard(
  standards: readonly CategorizedStandardReference[],
): CategorizedStandardReference | undefined {
  return (
    standards.find((s) => s.category === 'product' && Boolean(s.appliesToForms)) ??
    standards.find((s) => s.category === 'product') ??
    standards.find((s) => s.category === 'material' && Boolean(s.appliesToForms)) ??
    standards.find((s) => s.category === 'material')
  )
}

export function getGradePrimaryStandards(
  gradeId: string,
  productTypeId?: string,
  limit = 2,
): readonly CategorizedStandardReference[] {
  const spec = MATERIAL_STANDARDS[gradeId]
  if (!spec) return []

  const filtered = productTypeId
    ? spec.standards.filter(
        (std) =>
          (std.category === 'product' || std.category === 'material') &&
          (!std.appliesToForms || std.appliesToForms.includes(productTypeId)),
      )
    : spec.standards.filter(
        (std) => std.category === 'product' || std.category === 'material',
      )

  const sorted = [...filtered].sort((a, b) => {
    const score = (s: CategorizedStandardReference) =>
      (s.category === 'product' ? 2 : 0) + (s.appliesToForms ? 1 : 0)
    return score(b) - score(a)
  })

  return sorted.slice(0, limit)
}

export function getGradeTechnicalData(
  material: MaterialCategory,
  grade: MaterialGrade,
): ResolvedGradeTechnicalData {
  const chem = CHEMICAL_COMPOSITIONS[grade.id] ?? null
  const mech = MECHANICAL_PROPERTIES[grade.id] ?? null
  const phys = PHYSICAL_PROPERTIES[grade.id] ?? null
  const stdSpec = MATERIAL_STANDARDS[grade.id] ?? null
  const equivalents = GRADE_EQUIVALENTS[grade.id] ?? null
  const profile = ALL_GRADE_PROFILES[grade.id] ?? null
  const standards = stdSpec?.standards ?? []
  const unsNumber = getGradeUnsNumber(grade.id)

  const faqs = buildGradeTechnicalFaqs({
    material,
    grade,
    chem,
    mech,
    equivalents,
    standards,
    profile,
  })

  return {
    gradeId: grade.id,
    unsNumber,
    chemicalComposition: chem,
    mechanicalProperties: mech,
    physicalProperties: phys,
    standards,
    equivalents,
    profile,
    faqs,
  }
}

export function getProductFormTechnicalData(
  material: MaterialCategory,
  grade: MaterialGrade,
  productType: ProductType,
): ResolvedProductFormTechnicalData | null {
  const formSpec = PRODUCT_FORM_SPECS[productType.id]
  if (!formSpec) return null

  const gradeTechnical = getGradeTechnicalData(material, grade)
  const groupKey = resolveMaterialSpecGroupKey(material)

  // Match strictly applicable mechanical property sets for THIS product form
  const allSets = gradeTechnical.mechanicalProperties?.sets ?? []
  const matchedSets: MechanicalPropertySet[] = allSets.filter(
    (set) =>
      !set.appliesToForms || set.appliesToForms.includes(productType.id),
  )
  const isFormSpecificMechanicalMatch = matchedSets.length > 0
  const applicableMechanicalSets = isFormSpecificMechanicalMatch
    ? matchedSets
    : allSets

  // Merge strictly applicable grade standards with form-specific dimensional standards (deduplicated by code)
  const seenCodes = new Set<string>()
  const formStandards: CategorizedStandardReference[] = []

  for (const std of gradeTechnical.standards) {
    if (std.appliesToForms && !std.appliesToForms.includes(productType.id)) {
      continue
    }
    if (!seenCodes.has(std.code)) {
      seenCodes.add(std.code)
      formStandards.push(std)
    }
  }

  const groupDimStandards = formSpec.dimensionalStandardsByGroup[groupKey] ?? []
  for (const std of groupDimStandards) {
    if (!seenCodes.has(std.code)) {
      seenCodes.add(std.code)
      formStandards.push(std)
    }
  }

  const supplyConditions =
    formSpec.supplyConditionsByGroup[groupKey] ?? []
  const surfaceFinishes =
    formSpec.surfaceFinishesByGroup?.[groupKey] ??
    gradeTechnical.profile?.surfaceFinishes ??
    []

  const specificationParameters =
    formSpec.groupParameterOverrides?.[groupKey] ??
    formSpec.specificationParameters

  const faqs = buildProductFormTechnicalFaqs({
    material,
    grade,
    productType,
    formStandards,
    applicableMechanicalSets,
    supplyConditions,
    equivalents: gradeTechnical.equivalents,
    profile: gradeTechnical.profile,
  })

  return {
    gradeTechnical,
    formSpec,
    applicableMechanicalSets,
    isFormSpecificMechanicalMatch,
    formStandards,
    supplyConditions,
    surfaceFinishes,
    specificationParameters,
    faqs,
  }
}

export function getMaterialTechnicalCoverage(material: MaterialCategory): {
  totalGrades: number
  verifiedChemicalCount: number
  verifiedMechanicalCount: number
  verifiedPhysicalCount: number
  verifiedStandardsCount: number
  verifiedEquivalentsCount: number
  verifiedProfilesCount: number
} {
  let verifiedChemicalCount = 0
  let verifiedMechanicalCount = 0
  let verifiedPhysicalCount = 0
  let verifiedStandardsCount = 0
  let verifiedEquivalentsCount = 0
  let verifiedProfilesCount = 0

  for (const grade of material.grades) {
    if (CHEMICAL_COMPOSITIONS[grade.id]?.status === 'verified') {
      verifiedChemicalCount += 1
    }
    if (MECHANICAL_PROPERTIES[grade.id]?.status === 'verified') {
      verifiedMechanicalCount += 1
    }
    if (PHYSICAL_PROPERTIES[grade.id]?.status === 'verified') {
      verifiedPhysicalCount += 1
    }
    if ((MATERIAL_STANDARDS[grade.id]?.standards.length ?? 0) > 0) {
      verifiedStandardsCount += 1
    }
    if (GRADE_EQUIVALENTS[grade.id]) {
      verifiedEquivalentsCount += 1
    }
    if (ALL_GRADE_PROFILES[grade.id]) {
      verifiedProfilesCount += 1
    }
  }

  return {
    totalGrades: material.grades.length,
    verifiedChemicalCount,
    verifiedMechanicalCount,
    verifiedPhysicalCount,
    verifiedStandardsCount,
    verifiedEquivalentsCount,
    verifiedProfilesCount,
  }
}

export {
  CHEMICAL_COMPOSITIONS,
  MECHANICAL_PROPERTIES,
  PHYSICAL_PROPERTIES,
  MATERIAL_STANDARDS,
  GRADE_EQUIVALENTS,
  PRODUCT_FORM_SPECS,
  MATERIAL_CATEGORY_PROFILES,
}
