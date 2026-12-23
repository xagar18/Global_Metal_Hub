/**
 * Global Metal Hub — Centralised Technical Specification TypeScript Schemas
 *
 * Designed to centralise verified metallurgy data by grade, product form,
 * and governing international standard without duplicating data across pages.
 * Strictly separates standard minimum/maximum specification limits from
 * indicative/typical engineering reference data.
 */

import type {
  MaterialCategoryGroup,
  VerificationStatus,
} from './catalog.ts'
import type { TechnicalFaqItem } from './corporate.ts'
import type { ResolvedAluminiumExtension } from '../data/materials/aluminium/types.ts'

export type StandardCategory =
  | 'material'
  | 'product'
  | 'dimensional'
  | 'testing'

export interface CategorizedStandardReference {
  code: string
  organization: string
  category: StandardCategory
  title: string
  scope?: string
  /** Optional list of productTypeIds this standard specifically governs */
  appliesToForms?: readonly string[]
}

export interface ChemicalElementLimit {
  symbol: string
  name: string
  min: number | null
  max: number | null
  nominal?: number | null
  /** Optional formatted expression for formulaic limits (e.g. "5×(C+N) – 0.70") */
  displayValue?: string
  unit: '%'
  isBalance?: boolean
  notes?: string
}

export interface GradeChemicalComposition {
  gradeId: string
  status: VerificationStatus
  unsNumber?: string
  sourceStandard: string
  basis: string
  sourceReference: string
  notes?: string
  elements: readonly ChemicalElementLimit[]
}

export interface MechanicalPropertyRow {
  key: string
  label: string
  min: number | null
  max: number | null
  typical?: number | null
  /** Optional formatted string when a range or dual-unit note is clearer */
  displayValue?: string
  unit: string
  notes?: string
}

export type MechanicalValueType = 'standard_minimum' | 'indicative_typical'

export interface MechanicalPropertySet {
  id: string
  /** ProductTypeIds covered by this standard set; omit for grade-wide default */
  appliesToForms?: readonly string[]
  formScopeLabel: string
  sourceStandard: string
  condition: string
  valueType: MechanicalValueType
  sourceReference: string
  notes?: string
  properties: readonly MechanicalPropertyRow[]
}

export interface GradeMechanicalProperties {
  gradeId: string
  status: VerificationStatus
  sets: readonly MechanicalPropertySet[]
}

export interface PhysicalPropertyRow {
  key: string
  label: string
  value: string
  unit: string
  condition?: string
  notes?: string
}

export interface GradePhysicalProperties {
  gradeId: string
  status: VerificationStatus
  sourceReference: string
  basisNote: string
  corrosionNotes?: string
  temperatureNotes?: string
  properties: readonly PhysicalPropertyRow[]
}

export interface GradeStandardsSpec {
  gradeId: string
  unsNumber?: string
  standards: readonly CategorizedStandardReference[]
}

export interface GradeEquivalentEntry {
  gradeId: string
  uns?: string
  enNumber?: string
  enName?: string
  din?: string
  jis?: string
  iso?: string
  bs?: string
  notes?: string
}

export interface SectorApplicationDetail {
  sector: string
  explanation: string
}

export interface GradeTechnicalProfile {
  gradeId: string
  overview: string
  keyCharacteristics: readonly string[]
  advantages: readonly string[]
  limitations: readonly string[]
  heatTreatment: string
  weldingAndFabrication: string
  surfaceFinishes: readonly string[]
  inspectionAndTesting: readonly string[]
  packagingAndSupply: string
  applicationDetails: readonly SectorApplicationDetail[]
}

export interface MaterialFamilySummary {
  name: string
  grades: readonly string[]
  summary: string
}

export interface MaterialCategoryTechnicalProfile {
  materialId: string
  technicalOverview: string
  metallurgicalFamilies: readonly MaterialFamilySummary[]
  keyCharacteristics: readonly string[]
  selectionConsiderations: readonly string[]
  governingStandards: readonly CategorizedStandardReference[]
  typicalSurfaceFinishes: readonly string[]
  inspectionAndDocumentation: readonly string[]
  faqs: readonly TechnicalFaqItem[]
}

export interface ProductClassificationItem {
  name: string
  description: string
}

export interface ProductSpecParameterRow {
  parameter: string
  specification: string
  standardBasis?: string
  notes?: string
}

export type MaterialSpecGroupKey =
  | MaterialCategoryGroup
  | 'stainless-steel'
  | 'duplex-steel'
  | 'super-duplex-steel'
  | 'carbon-steel'
  | 'alloy-steel'
  | 'aluminium'
  | 'brass'
  | 'copper'
  | 'nickel-group'
  | 'titanium'

export interface ProductFormTechnicalSpec {
  productTypeId: string
  technicalOverview: string
  productClassifications: readonly ProductClassificationItem[]
  specificationParameters: readonly ProductSpecParameterRow[]
  dimensionalStandardsByGroup: Partial<
    Record<MaterialSpecGroupKey, readonly CategorizedStandardReference[]>
  >
  supplyConditionsByGroup: Partial<
    Record<MaterialSpecGroupKey, readonly string[]>
  >
  surfaceFinishesByGroup?: Partial<
    Record<MaterialSpecGroupKey, readonly string[]>
  >
  /** Optional override parameter rows specific to an alloy family */
  groupParameterOverrides?: Partial<
    Record<MaterialSpecGroupKey, readonly ProductSpecParameterRow[]>
  >
  testingAndInspection: readonly string[]
  packagingAndSupply: string
  formApplicationGuidance: string
}

export interface ResolvedGradeTechnicalData {
  gradeId: string
  unsNumber?: string
  chemicalComposition: GradeChemicalComposition | null
  mechanicalProperties: GradeMechanicalProperties | null
  physicalProperties: GradePhysicalProperties | null
  standards: readonly CategorizedStandardReference[]
  equivalents: GradeEquivalentEntry | null
  profile: GradeTechnicalProfile | null
  faqs: readonly TechnicalFaqItem[]
  aluminiumExtension?: ResolvedAluminiumExtension
}

export interface ResolvedProductFormTechnicalData {
  gradeTechnical: ResolvedGradeTechnicalData
  formSpec: ProductFormTechnicalSpec
  applicableMechanicalSets: readonly MechanicalPropertySet[]
  isFormSpecificMechanicalMatch: boolean
  formStandards: readonly CategorizedStandardReference[]
  supplyConditions: readonly string[]
  surfaceFinishes: readonly string[]
  specificationParameters: readonly ProductSpecParameterRow[]
  faqs: readonly TechnicalFaqItem[]
  aluminiumExtension?: ResolvedAluminiumExtension
}
