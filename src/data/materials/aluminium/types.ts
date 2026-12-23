/**
 * Global Metal Hub — Aluminium Technical Database Types (Exclusive Hindalco Reference)
 *
 * Strictly structured around official Hindalco Industries Limited
 * (https://www.hindalco.com/) and subsidiary Hindalco-Almex Aerospace Limited
 * (https://www.hindalcoalmex.com/) documentation.
 */

export type HindalcoDocumentType =
  | 'Official Product Web Page'
  | 'Official Industry Web Page'
  | 'Manufacturing Facility Profile'
  | 'Declaration of Performance (EN 15088:2005)'
  | 'Marine Classification Approval'
  | 'EU Construction Products Certificate (CPR)'
  | 'BIS Licence Endorsement'
  | 'Aerospace / Automotive / Lab Certification'
  | 'Primary Aluminium Ready Reckoner'
  | 'Aerospace Cast-House Product Specification'

export interface HindalcoSourceReference {
  id: string
  title: string
  url: string
  issuingUnit: string
  documentType: HindalcoDocumentType
  publicationOrIssueDate: string
  validUntil?: string
  summary: string
}

export type AluminiumTemperCategory = 'F' | 'O' | 'H' | 'T'

export interface AluminiumTemperRecord {
  code: string
  category: AluminiumTemperCategory
  categoryLabel: string
  name: string
  description: string
  relevanceToProperties: string
  applicableGrades: readonly string[]
  applicableForms: readonly string[]
  sourceIds: readonly string[]
  notes?: string
}

export interface HindalcoDoPMechanicalRow {
  alloy: 'AA 3003' | 'AA 5052' | 'AA 5083'
  temper: string
  thicknessRangeMm: string
  utsDisplay: string
  yieldDisplay: string
  elongationDisplay: string
  testDirection: string
  bendability?: string
  dopCode: string
  sourceUrl: string
}

export interface HindalcoDoPMechanicalMatrix {
  gradeId: string
  alloyDesignation: 'AA 3003' | 'AA 5052' | 'AA 5083'
  governingStandard: string
  notifiedBody: string
  plant: string
  appliesToForms: readonly string[]
  scopeSummary: string
  thicknessBoundaryNote: string
  sourceId: string
  rows: readonly HindalcoDoPMechanicalRow[]
}

export type TechnicalNoticeDomain = 'chemical' | 'mechanical' | 'physical'

export interface HindalcoVerificationNotice {
  domain: TechnicalNoticeDomain
  heading: string
  governingStandardMentioned?: string
  explanation: string
  enquiryAction: string
  sourceIds: readonly string[]
}

export interface AluminiumGradeComparisonRow {
  characteristic: string
  gradeAValue: string
  gradeBValue: string
}

export interface AluminiumGradeComparison {
  id: string
  title: string
  gradeAId: string
  gradeAName: string
  gradeBId: string
  gradeBName: string
  summary: string
  selectionGuidance: string
  rows: readonly AluminiumGradeComparisonRow[]
  sourceIds: readonly string[]
}

export interface AluminiumPhysicalQualitativeProfile {
  gradeId: string
  documentedAttributes: readonly {
    attribute: string
    hindalcoBasis: string
    sourceId: string
  }[]
  corrosionNotes: string
  thermalAndElectricalNotes: string
  verificationNotice: HindalcoVerificationNotice
}

export interface ResolvedAluminiumExtension {
  isExclusiveHindalco: true
  applicableTempers: readonly AluminiumTemperRecord[]
  dopMechanicalMatrix: HindalcoDoPMechanicalMatrix | null
  chemicalNotice: HindalcoVerificationNotice | null
  mechanicalNotice: HindalcoVerificationNotice | null
  physicalQualitative: AluminiumPhysicalQualitativeProfile | null
  comparisons: readonly AluminiumGradeComparison[]
  sources: readonly HindalcoSourceReference[]
}
