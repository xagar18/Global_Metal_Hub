/**
 * Global Metal Hub — Engineering Metal Calculators Type Contracts
 *
 * Strictly typed definitions for product-specific calculation engines,
 * verified material density resolution, validation, and transparent
 * assumption/confirmation notices.
 */

import type { ProductTypeCategory } from './catalog.ts'
import type { TechnicalFaqItem } from './corporate.ts'

export type CalculatorId =
  | 'pipe'
  | 'tube'
  | 'sheet'
  | 'plate'
  | 'coil'
  | 'round-bar'
  | 'flat-bar'
  | 'square-bar'
  | 'hex-bar'
  | 'wire'
  | 'circle'
  | 'ring'
  | 'structural-sections'
  | 'fittings'
  | 'flanges'

export type DimensionUnit = 'mm' | 'cm' | 'in' | 'um'
export type LengthUnit = 'm' | 'mm' | 'ft' | 'in' | 'km'
export type MassUnit = 'kg' | 'g' | 'mt' | 'lb'
export type DensityUnit = 'g/cm3' | 'kg/m3' | 'lb/in3'

export type DensitySourceStatus =
  | 'verified_catalogue'
  | 'aluminium_pending_tds'
  | 'aluminium_indicative_applied'
  | 'custom_manual'

export type ResultConfidenceLevel =
  | 'verified_nominal'
  | 'geometric_approximation'
  | 'unconfirmed_density'
  | 'density_required'

export interface DensitySelectionState {
  mode: 'catalogue' | 'custom'
  materialSlug: string
  gradeSlug: string
  /** Used when mode === 'custom' OR when Aluminium grade requires user-entered TDS/indicative density */
  manualDensityInput: string
  manualDensityUnit: DensityUnit
  /** True only when user explicitly clicks the indicative 2.70 g/cm³ helper for Aluminium */
  usedAluminiumIndicative: boolean
  /** When true, show all 14 materials even if this specific product form isn't stocked in that material */
  showAllCatalogueMaterials: boolean
}

export interface ResolvedDensityInfo {
  status: DensitySourceStatus
  /** Numeric density in g/cm³, or null if missing/invalid or Aluminium pending TDS input */
  densityGPerCm3: number | null
  materialName: string | null
  materialSlug: string | null
  gradeName: string | null
  gradeSlug: string | null
  isAluminium: boolean
  /** Whether the selected grade officially has this product form assigned in the catalogue */
  isAssignedInCatalogue: boolean
  sourceReference: string | null
  /** Human-readable explanation of density provenance or confirmation needed */
  note: string
  /** Validation message if manual input was entered and is invalid */
  error?: string
}

export interface CalculatorMetricItem {
  label: string
  value: string
  subValue?: string
  emphasis?: boolean
}

export interface CalculatorAssumptionNote {
  severity: 'info' | 'warning'
  title: string
  detail: string
}

export interface RfqPrefillPayload {
  materialSlug?: string
  gradeSlug?: string
  productSlug: string
  dimensions: string
  thickness: string
  quantity: string
  notes: string
}

export interface CalculationOutput {
  valid: boolean
  errors: Record<string, string>
  confidence: ResultConfidenceLevel
  confidenceLabel: string
  /** Prominent headline result (e.g. "163.13 kg" or "2,763.1 m") — null when validation fails or density missing for weight-only output */
  primaryMetric: {
    label: string
    value: string
    secondaryLine: string
    explanation: string
    /** Numeric weight in kg when the primary headline represents mass (enables live kg / MT / lb display toggle) */
    weightKg?: number
  } | null
  /** Weight + geometric breakdown cards */
  secondaryMetrics: CalculatorMetricItem[]
  /** Density-independent geometry metrics always available when geometry is valid */
  geometryMetrics: CalculatorMetricItem[]
  /** Documented formula name & symbolic equation */
  formulaTitle: string
  formulaExpression: string
  /** Live substituted values trace for auditability */
  formulaTrace: string | null
  /** Transparent assumptions, tolerances, and confirmation notices */
  assumptions: CalculatorAssumptionNote[]
  /** Formatted clipboard summary text */
  copySummaryText: string | null
  /** Pre-populated fields for Request a Quote handoff */
  rfqPrefill: RfqPrefillPayload | null
}

export interface CalculatorDefinition {
  id: CalculatorId
  slug: string
  productTypeId: string
  productTypeSlug: string
  category: ProductTypeCategory
  categoryLabel: string
  title: string
  shortTitle: string
  tagline: string
  cardDescription: string
  keyInputs: readonly string[]
  formulaBadge: string
  hasApproximationNote: boolean
  approximationShortNote?: string
  defaultMaterialSlug: string
  defaultGradeSlug: string
  seo: {
    title: string
    description: string
    keywords: readonly string[]
  }
  aeoQuestion: string
  aeoAnswer: string
  faqs: readonly TechnicalFaqItem[]
}
