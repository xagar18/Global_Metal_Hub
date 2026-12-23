/**
 * Global Metal Hub — Centralised Aluminium Technical Database Entry Point
 * (Exclusive Hindalco Reference — https://www.hindalco.com/ & https://www.hindalcoalmex.com/)
 */

import type { MaterialCategory, MaterialGrade, ProductType } from '../../../types/catalog.ts'
import type { TechnicalFaqItem } from '../../../types/corporate.ts'
import type {
  CategorizedStandardReference,
  GradeChemicalComposition,
  GradeEquivalentEntry,
  GradeMechanicalProperties,
  GradePhysicalProperties,
  GradeStandardsSpec,
  GradeTechnicalProfile,
  MaterialCategoryTechnicalProfile,
  MechanicalPropertySet,
  ProductFormTechnicalSpec,
} from '../../../types/technical.ts'
import {
  ALUMINIUM_CHEMICAL_COMPOSITIONS,
  ALUMINIUM_CHEMICAL_NOTICES,
} from './chemical-composition.ts'
import {
  ALUMINIUM_GRADE_COMPARISONS,
  getAluminiumComparisonsForGrade,
} from './grade-comparisons.ts'
import {
  ALUMINIUM_GRADE_EQUIVALENTS,
  ALUMINIUM_GRADE_PROFILES,
  ALUMINIUM_MATERIAL_PROFILE,
} from './grades.ts'
import {
  ALUMINIUM_MECHANICAL_PROPERTIES,
  getAluminiumMechanicalVerificationNotice,
  HINDALCO_DOP_MECHANICAL_MATRICES,
} from './mechanical-properties.ts'
import {
  ALUMINIUM_PHYSICAL_PROPERTIES,
  ALUMINIUM_PHYSICAL_QUALITATIVE,
} from './physical-properties.ts'
import {
  ALUMINIUM_PRODUCT_FORM_SPECS,
  buildAluminiumProductFormSpec,
} from './product-specifications.ts'
import {
  HINDALCO_SOURCE_REFERENCES,
  resolveHindalcoSources,
} from './source-references.ts'
import {
  ALUMINIUM_TECHNICAL_STANDARDS,
  ALUMINIUM_MATERIAL_GOVERNING_STANDARDS,
} from './technical-standards.ts'
import {
  ALUMINIUM_TEMPER_DESIGNATIONS,
  getApplicableAluminiumTempers,
} from './temper-designations.ts'
import type {
  HindalcoSourceReference,
  ResolvedAluminiumExtension,
} from './types.ts'

export function isAluminiumMaterialId(materialId: string): boolean {
  return materialId === 'aluminium'
}

export function isAluminiumGradeId(gradeId: string): boolean {
  return gradeId.startsWith('al-')
}

export function getAluminiumChemicalComposition(
  gradeId: string,
): GradeChemicalComposition | null {
  return ALUMINIUM_CHEMICAL_COMPOSITIONS[gradeId] ?? null
}

export function getAluminiumMechanicalProperties(
  gradeId: string,
): GradeMechanicalProperties | null {
  return ALUMINIUM_MECHANICAL_PROPERTIES[gradeId] ?? null
}

export function getAluminiumPhysicalProperties(
  gradeId: string,
): GradePhysicalProperties | null {
  return ALUMINIUM_PHYSICAL_PROPERTIES[gradeId] ?? null
}

export function getAluminiumStandardsSpec(
  gradeId: string,
): GradeStandardsSpec | null {
  return ALUMINIUM_TECHNICAL_STANDARDS[gradeId] ?? null
}

export function getAluminiumGradeEquivalent(
  gradeId: string,
): GradeEquivalentEntry | null {
  return ALUMINIUM_GRADE_EQUIVALENTS[gradeId] ?? null
}

export function getAluminiumGradeProfile(
  gradeId: string,
): GradeTechnicalProfile | null {
  return ALUMINIUM_GRADE_PROFILES[gradeId] ?? null
}

export function getAluminiumMaterialProfile(): MaterialCategoryTechnicalProfile {
  return ALUMINIUM_MATERIAL_PROFILE
}

export function getAluminiumProductFormSpec(
  productTypeId: string,
): ProductFormTechnicalSpec | null {
  return buildAluminiumProductFormSpec(productTypeId)
}

export function getAluminiumMaterialExtension(): ResolvedAluminiumExtension {
  const allSourceIds = Object.keys(HINDALCO_SOURCE_REFERENCES)
  return {
    isExclusiveHindalco: true,
    applicableTempers: ALUMINIUM_TEMPER_DESIGNATIONS,
    dopMechanicalMatrix: null,
    chemicalNotice: null,
    mechanicalNotice: null,
    physicalQualitative: null,
    comparisons: ALUMINIUM_GRADE_COMPARISONS,
    sources: resolveHindalcoSources(allSourceIds),
  }
}

export function getAluminiumGradeExtension(
  gradeId: string,
): ResolvedAluminiumExtension {
  const applicableTempers = getApplicableAluminiumTempers(gradeId)
  const dopMechanicalMatrix = HINDALCO_DOP_MECHANICAL_MATRICES[gradeId] ?? null
  const chemicalNotice = ALUMINIUM_CHEMICAL_NOTICES[gradeId] ?? null
  const mechanicalNotice = getAluminiumMechanicalVerificationNotice(gradeId)
  const physicalQualitative = ALUMINIUM_PHYSICAL_QUALITATIVE[gradeId] ?? null
  const comparisons = getAluminiumComparisonsForGrade(gradeId)

  const sourceIds: string[] = ['hindalco-aluminium-overview', 'hindalco-certifications']
  if (dopMechanicalMatrix) sourceIds.push(dopMechanicalMatrix.sourceId)
  if (chemicalNotice) sourceIds.push(...chemicalNotice.sourceIds)
  if (mechanicalNotice) sourceIds.push(...mechanicalNotice.sourceIds)
  if (physicalQualitative) {
    sourceIds.push(...physicalQualitative.verificationNotice.sourceIds)
    for (const attr of physicalQualitative.documentedAttributes) {
      sourceIds.push(attr.sourceId)
    }
  }
  for (const t of applicableTempers) sourceIds.push(...t.sourceIds)
  for (const c of comparisons) sourceIds.push(...c.sourceIds)

  return {
    isExclusiveHindalco: true,
    applicableTempers,
    dopMechanicalMatrix,
    chemicalNotice,
    mechanicalNotice,
    physicalQualitative,
    comparisons,
    sources: resolveHindalcoSources(sourceIds),
  }
}

export function getAluminiumProductFormExtension(
  gradeId: string,
  productTypeId: string,
): ResolvedAluminiumExtension {
  const applicableTempers = getApplicableAluminiumTempers(gradeId, productTypeId)
  const rawMatrix = HINDALCO_DOP_MECHANICAL_MATRICES[gradeId] ?? null
  const dopMechanicalMatrix =
    rawMatrix && rawMatrix.appliesToForms.includes(productTypeId)
      ? rawMatrix
      : null

  const chemicalNotice = ALUMINIUM_CHEMICAL_NOTICES[gradeId] ?? null
  const mechanicalNotice = getAluminiumMechanicalVerificationNotice(
    gradeId,
    productTypeId,
  )
  const physicalQualitative = ALUMINIUM_PHYSICAL_QUALITATIVE[gradeId] ?? null
  const comparisons = getAluminiumComparisonsForGrade(gradeId)
  const formBundle = ALUMINIUM_PRODUCT_FORM_SPECS[productTypeId]

  const sourceIds: string[] = ['hindalco-aluminium-overview']
  if (formBundle) sourceIds.push(...formBundle.sourceIds)
  if (dopMechanicalMatrix) sourceIds.push(dopMechanicalMatrix.sourceId)
  if (chemicalNotice) sourceIds.push(...chemicalNotice.sourceIds)
  if (mechanicalNotice) sourceIds.push(...mechanicalNotice.sourceIds)
  if (physicalQualitative) {
    sourceIds.push(...physicalQualitative.verificationNotice.sourceIds)
  }
  for (const t of applicableTempers) sourceIds.push(...t.sourceIds)

  return {
    isExclusiveHindalco: true,
    applicableTempers,
    dopMechanicalMatrix,
    chemicalNotice,
    mechanicalNotice,
    physicalQualitative,
    comparisons,
    sources: resolveHindalcoSources(sourceIds),
  }
}

export function buildAluminiumGradeFaqs(params: {
  grade: MaterialGrade
  standards: readonly CategorizedStandardReference[]
  mech: GradeMechanicalProperties | null
}): readonly TechnicalFaqItem[] {
  const { grade, standards, mech } = params
  const ext = getAluminiumGradeExtension(grade.id)
  const faqs: TechnicalFaqItem[] = []

  const stdCodes = standards.slice(0, 4).map((s) => s.code)
  if (stdCodes.length > 0) {
    faqs.push({
      id: `faq-${grade.id}-hindalco-stds`,
      question: `Which Hindalco-documented standards apply to ${grade.name}?`,
      answer: `Official Hindalco documentation maps ${grade.name} to applicable standards including ${stdCodes.join(', ')}. Governing edition, temper, and inspection documentation are confirmed in writing at quotation stage.`,
    })
  }

  if (ext.dopMechanicalMatrix) {
    const tempers = [...new Set(ext.dopMechanicalMatrix.rows.map((r) => r.temper))]
    faqs.push({
      id: `faq-${grade.id}-hindalco-mech`,
      question: `What mechanical properties does Hindalco publish for ${grade.name}?`,
      answer: `Hindalco Hirakud-FRP publishes ${ext.dopMechanicalMatrix.rows.length} official EN 15088:2005 / EN 485-2 Declarations of Performance for ${grade.name} flat-rolled products across tempers ${tempers.join(', ')}. ${ext.dopMechanicalMatrix.thicknessBoundaryNote}`,
    })
  } else if (mech?.status === 'pending_verification') {
    faqs.push({
      id: `faq-${grade.id}-hindalco-mech`,
      question: `Why are numerical chemical and mechanical tables for ${grade.name} marked for Hindalco TDS verification?`,
      answer: `Global Metal Hub uses Hindalco as its exclusive technical reference for Aluminium and never fills gaps from third-party websites. While official Hindalco certificates confirm ${grade.name} alloy approvals and tempers, element % limits and numerical MPa/physical tables are not publicly tabulated on hindalco.com and are confirmed directly from official Hindalco Technical Datasheets and Mill Test Certificates upon enquiry.`,
    })
  }

  if (ext.applicableTempers.length > 0) {
    faqs.push({
      id: `faq-${grade.id}-hindalco-tempers`,
      question: `Which temper designations are documented by Hindalco for ${grade.name}?`,
      answer: `Official Hindalco documentation confirms tempers including ${ext.applicableTempers.map((t) => t.code).join(', ')} depending on product form and thickness. Always specify your target alloy, temper, and product form when submitting an RFQ.`,
    })
  }

  faqs.push({
    id: `faq-${grade.id}-gmh-supply`,
    question: `Is Global Metal Hub Hindalco or an authorised Hindalco distributor?`,
    answer: `No. Global Metal Hub operates independently as an industrial metal supplier, stockist, and international exporter offering ${grade.name} across ${grade.availableProducts.length} catalogued product forms. Official Hindalco documentation is cited exclusively as our Aluminium technical reference.`,
  })

  return faqs
}

export function buildAluminiumProductFormFaqs(params: {
  material: MaterialCategory
  grade: MaterialGrade
  productType: ProductType
  formStandards: readonly CategorizedStandardReference[]
  applicableMechanicalSets: readonly MechanicalPropertySet[]
}): readonly TechnicalFaqItem[] {
  const { grade, productType, formStandards, applicableMechanicalSets } = params
  const ext = getAluminiumProductFormExtension(grade.id, productType.id)
  const pageTitle = `${grade.name} ${productType.name}`
  const faqs: TechnicalFaqItem[] = []

  if (formStandards.length > 0) {
    faqs.push({
      id: `faq-${grade.id}-${productType.id}-hindalco-stds`,
      question: `Which Hindalco-documented standards govern ${pageTitle}?`,
      answer: `Official Hindalco certificates and product documentation map ${pageTitle} to applicable standards including ${formStandards.slice(0, 4).map((s) => s.code).join(', ')}. Governing edition and inspection scope are confirmed on your quotation.`,
    })
  }

  if (ext.dopMechanicalMatrix && applicableMechanicalSets.length > 0) {
    const tempers = [...new Set(ext.dopMechanicalMatrix.rows.map((r) => r.temper))]
    faqs.push({
      id: `faq-${grade.id}-${productType.id}-hindalco-dop`,
      question: `Are Hindalco mechanical properties available for ${pageTitle}?`,
      answer: `Yes. Hindalco Hirakud-FRP publishes ${ext.dopMechanicalMatrix.rows.length} EN 15088:2005 / EN 485-2 Declarations of Performance applicable to ${grade.name} flat-rolled stock across tempers ${tempers.join(', ')}. ${ext.dopMechanicalMatrix.thicknessBoundaryNote}`,
    })
  } else if (ext.mechanicalNotice) {
    faqs.push({
      id: `faq-${grade.id}-${productType.id}-hindalco-verify`,
      question: `How are mechanical and chemical specifications verified for ${pageTitle}?`,
      answer: `${ext.mechanicalNotice.explanation} ${ext.mechanicalNotice.enquiryAction}`,
    })
  }

  faqs.push({
    id: `faq-${grade.id}-${productType.id}-rfq`,
    question: `What details should I provide when requesting a quote for ${pageTitle}?`,
    answer: `Include alloy (${grade.name}), required temper${ext.applicableTempers.length > 0 ? ` (e.g., ${ext.applicableTempers.slice(0, 4).map((t) => t.code).join(', ')})` : ''}, exact ${productType.name.toLowerCase()} dimensions, governing standard, surface finish, quantity, and delivery destination. Global Metal Hub supplies ${pageTitle} independently as a stockist and exporter.`,
  })

  return faqs
}

export function getAllHindalcoSources(): readonly HindalcoSourceReference[] {
  return Object.values(HINDALCO_SOURCE_REFERENCES)
}

export {
  ALUMINIUM_CHEMICAL_COMPOSITIONS,
  ALUMINIUM_CHEMICAL_NOTICES,
  ALUMINIUM_MECHANICAL_PROPERTIES,
  HINDALCO_DOP_MECHANICAL_MATRICES,
  ALUMINIUM_PHYSICAL_PROPERTIES,
  ALUMINIUM_PHYSICAL_QUALITATIVE,
  ALUMINIUM_TEMPER_DESIGNATIONS,
  ALUMINIUM_PRODUCT_FORM_SPECS,
  ALUMINIUM_TECHNICAL_STANDARDS,
  ALUMINIUM_MATERIAL_GOVERNING_STANDARDS,
  ALUMINIUM_GRADE_COMPARISONS,
  ALUMINIUM_GRADE_PROFILES,
  ALUMINIUM_GRADE_EQUIVALENTS,
  ALUMINIUM_MATERIAL_PROFILE,
  HINDALCO_SOURCE_REFERENCES,
}
