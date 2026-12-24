/**
 * Global Metal Hub — Centralised Technical Specification Resolver
 *
 * Single query layer combining `src/data/technical/*` (non-Aluminium materials)
 * and `src/data/materials/aluminium/*` (exclusive Hindalco reference for ALL
 * Aluminium pages) across Material Category pages, Grade pages, Product Form
 * pages, SEO metadata, JSON-LD, and catalogue validation scripts.
 */

import {
  ALUMINIUM_CHEMICAL_COMPOSITIONS,
  ALUMINIUM_GRADE_EQUIVALENTS,
  ALUMINIUM_GRADE_PROFILES,
  ALUMINIUM_MATERIAL_PROFILE,
  ALUMINIUM_MECHANICAL_PROPERTIES,
  ALUMINIUM_PHYSICAL_PROPERTIES,
  ALUMINIUM_TECHNICAL_STANDARDS,
  buildAluminiumGradeFaqs,
  buildAluminiumProductFormFaqs,
  getAluminiumChemicalComposition,
  getAluminiumGradeEquivalent,
  getAluminiumGradeExtension,
  getAluminiumGradeProfile,
  getAluminiumMaterialExtension,
  getAluminiumMaterialProfile,
  getAluminiumMechanicalProperties,
  getAluminiumPhysicalProperties,
  getAluminiumProductFormExtension,
  getAluminiumProductFormSpec,
  getAluminiumStandardsSpec,
  isAluminiumGradeId,
  isAluminiumMaterialId,
} from '../../data/materials/aluminium/index.ts'
import type { ResolvedAluminiumExtension } from '../../data/materials/aluminium/types.ts'
import { CHEMICAL_COMPOSITIONS as BASE_CHEMICAL_COMPOSITIONS } from '../../data/technical/chemical-compositions.ts'
import { GRADE_EQUIVALENTS as BASE_GRADE_EQUIVALENTS } from '../../data/technical/grade-equivalents.ts'
import { FERROUS_GRADE_PROFILES } from '../../data/technical/grade-profiles-ferrous.ts'
import { NONFERROUS_GRADE_PROFILES } from '../../data/technical/grade-profiles-nonferrous.ts'
import { MATERIAL_CATEGORY_PROFILES as BASE_MATERIAL_CATEGORY_PROFILES } from '../../data/technical/material-category-profiles.ts'
import { MATERIAL_STANDARDS as BASE_MATERIAL_STANDARDS } from '../../data/technical/material-standards.ts'
import { MECHANICAL_PROPERTIES as BASE_MECHANICAL_PROPERTIES } from '../../data/technical/mechanical-properties.ts'
import { PHYSICAL_PROPERTIES as BASE_PHYSICAL_PROPERTIES } from '../../data/technical/physical-properties.ts'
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
  GradeChemicalComposition,
  GradeEquivalentEntry,
  GradeMechanicalProperties,
  GradePhysicalProperties,
  GradeStandardsSpec,
  GradeTechnicalProfile,
  MaterialCategoryTechnicalProfile,
  MaterialSpecGroupKey,
  MechanicalPropertySet,
  ProductFormTechnicalSpec,
  ResolvedGradeTechnicalData,
  ResolvedProductFormTechnicalData,
} from '../../types/technical.ts'

export const CHEMICAL_COMPOSITIONS: Readonly<
  Record<string, GradeChemicalComposition>
> = {
  ...BASE_CHEMICAL_COMPOSITIONS,
  ...ALUMINIUM_CHEMICAL_COMPOSITIONS,
}

export const MECHANICAL_PROPERTIES: Readonly<
  Record<string, GradeMechanicalProperties>
> = {
  ...BASE_MECHANICAL_PROPERTIES,
  ...ALUMINIUM_MECHANICAL_PROPERTIES,
}

export const PHYSICAL_PROPERTIES: Readonly<
  Record<string, GradePhysicalProperties>
> = {
  ...BASE_PHYSICAL_PROPERTIES,
  ...ALUMINIUM_PHYSICAL_PROPERTIES,
}

export const MATERIAL_STANDARDS: Readonly<Record<string, GradeStandardsSpec>> = {
  ...BASE_MATERIAL_STANDARDS,
  ...ALUMINIUM_TECHNICAL_STANDARDS,
}

export const GRADE_EQUIVALENTS: Readonly<Record<string, GradeEquivalentEntry>> = {
  ...BASE_GRADE_EQUIVALENTS,
  ...ALUMINIUM_GRADE_EQUIVALENTS,
}

export const ALL_GRADE_PROFILES: Readonly<
  Record<string, GradeTechnicalProfile>
> = {
  ...FERROUS_GRADE_PROFILES,
  ...NONFERROUS_GRADE_PROFILES,
  ...ALUMINIUM_GRADE_PROFILES,
}

export const MATERIAL_CATEGORY_PROFILES: Readonly<
  Record<string, MaterialCategoryTechnicalProfile>
> = {
  ...BASE_MATERIAL_CATEGORY_PROFILES,
  aluminium: ALUMINIUM_MATERIAL_PROFILE,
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
  if (isAluminiumMaterialId(materialId)) {
    return getAluminiumMaterialProfile()
  }
  return MATERIAL_CATEGORY_PROFILES[materialId] ?? null
}

export function getMaterialAluminiumExtension(
  materialId: string,
): ResolvedAluminiumExtension | null {
  if (!isAluminiumMaterialId(materialId)) return null
  return getAluminiumMaterialExtension()
}

export function getProductFormTechnicalSpec(
  productTypeId: string,
): ProductFormTechnicalSpec | null {
  return PRODUCT_FORM_SPECS[productTypeId] ?? null
}

export function getGradeUnsNumber(gradeId: string): string | undefined {
  if (isAluminiumGradeId(gradeId)) {
    return undefined
  }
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
  const spec = isAluminiumGradeId(gradeId)
    ? getAluminiumStandardsSpec(gradeId)
    : MATERIAL_STANDARDS[gradeId]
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
  if (isAluminiumMaterialId(material.id) || isAluminiumGradeId(grade.id)) {
    const chem = getAluminiumChemicalComposition(grade.id)
    const mech = getAluminiumMechanicalProperties(grade.id)
    const phys = getAluminiumPhysicalProperties(grade.id)
    const stdSpec = getAluminiumStandardsSpec(grade.id)
    const equivalents = getAluminiumGradeEquivalent(grade.id)
    const profile = getAluminiumGradeProfile(grade.id)
    const standards = stdSpec?.standards ?? []
    const aluminiumExtension = getAluminiumGradeExtension(grade.id)
    const faqs = buildAluminiumGradeFaqs({ grade, standards, mech })

    return {
      gradeId: grade.id,
      unsNumber: undefined,
      chemicalComposition: chem,
      mechanicalProperties: mech,
      physicalProperties: phys,
      standards,
      equivalents,
      profile,
      faqs,
      aluminiumExtension,
    }
  }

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
    phys,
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
  const isAl = isAluminiumMaterialId(material.id) || isAluminiumGradeId(grade.id)
  const formSpec = isAl
    ? getAluminiumProductFormSpec(productType.id)
    : PRODUCT_FORM_SPECS[productType.id]
  if (!formSpec) return null

  const gradeTechnical = getGradeTechnicalData(material, grade)
  const groupKey = resolveMaterialSpecGroupKey(material)

  // Match strictly applicable mechanical property sets for THIS product form.
  // For Aluminium, NEVER fall back to flat-rolled sets on extruded forms!
  const allSets = gradeTechnical.mechanicalProperties?.sets ?? []
  const matchedSets: MechanicalPropertySet[] = allSets.filter(
    (set) =>
      !set.appliesToForms || set.appliesToForms.includes(productType.id),
  )
  const isFormSpecificMechanicalMatch = matchedSets.length > 0
  const applicableMechanicalSets = isAl
    ? matchedSets
    : isFormSpecificMechanicalMatch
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

  if (!isAl) {
    const groupDimStandards = formSpec.dimensionalStandardsByGroup[groupKey] ?? []
    for (const std of groupDimStandards) {
      if (!seenCodes.has(std.code)) {
        seenCodes.add(std.code)
        formStandards.push(std)
      }
    }
  }

  const supplyConditions = formSpec.supplyConditionsByGroup[groupKey] ?? []
  const surfaceFinishes =
    formSpec.surfaceFinishesByGroup?.[groupKey] ??
    gradeTechnical.profile?.surfaceFinishes ??
    []

  const specificationParameters =
    formSpec.groupParameterOverrides?.[groupKey] ??
    formSpec.specificationParameters

  if (isAl) {
    const aluminiumExtension = getAluminiumProductFormExtension(
      grade.id,
      productType.id,
    )
    const faqs = buildAluminiumProductFormFaqs({
      material,
      grade,
      productType,
      formStandards,
      applicableMechanicalSets,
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
      aluminiumExtension,
    }
  }

  const faqs = buildProductFormTechnicalFaqs({
    material,
    grade,
    productType,
    chem: gradeTechnical.chemicalComposition,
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

export { PRODUCT_FORM_SPECS }
