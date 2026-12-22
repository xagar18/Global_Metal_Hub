/**
 * Global Metal Hub — Central Product Catalogue TypeScript Schemas
 *
 * Hierarchy:
 *   Level 1: MaterialCategory  (/products/:materialSlug)
 *   Level 2: MaterialGrade     (/products/:materialSlug/:gradeSlug)
 *   Level 3: ProductType       (/products/:materialSlug/:gradeSlug/:productTypeSlug)
 *
 * Technical specification structures explicitly separate verified data from
 * entries still pending verification so unverified values are never fabricated.
 */

export const MATERIAL_CATEGORIES = [
  'stainless-and-duplex',
  'carbon-and-alloy-steel',
  'non-ferrous-metals',
  'nickel-and-superalloys',
  'specialty-metals',
] as const

export type MaterialCategoryGroup = (typeof MATERIAL_CATEGORIES)[number]

export const PRODUCT_TYPE_CATEGORIES = [
  'tubular',
  'flat-rolled',
  'long-products',
  'piping-components',
  'formed-and-structural',
] as const

export type ProductTypeCategory = (typeof PRODUCT_TYPE_CATEGORIES)[number]

export type VerificationStatus = 'verified' | 'pending_verification'

export interface SeoMetadata {
  title: string
  description: string
  ogImage?: string
  noIndex?: boolean
}

export interface StandardReference {
  code: string
  organization: string
  title?: string
  scope?: string
}

export interface ChemicalElementValue {
  symbol: string
  name: string
  min: number | null
  max: number | null
  nominal: number | null
  unit: '%'
  isBalance?: boolean
}

export interface ChemicalCompositionSpec {
  status: VerificationStatus
  sourceStandard: string | null
  notes: string | null
  elements: ChemicalElementValue[]
}

export interface TechnicalMetricValue {
  key: string
  label: string
  min: number | null
  max: number | null
  typical: number | null
  unit: string
  notes?: string
}

export interface MechanicalPropertiesSpec {
  status: VerificationStatus
  sourceStandard: string | null
  condition: string | null
  notes: string | null
  properties: TechnicalMetricValue[]
}

export interface PhysicalPropertiesSpec {
  status: VerificationStatus
  sourceStandard: string | null
  notes: string | null
  properties: TechnicalMetricValue[]
}

/**
 * Product Form Registry Entry (Level 3 Master Taxonomy)
 */
export interface ProductType {
  id: string
  name: string
  singularName: string
  slug: string
  description: string
  category: ProductTypeCategory
  displayOrder: number
}

export interface ProductVariantItem {
  name: string
  description?: string
}

export interface ProductSizeColumn {
  key: string
  label: string
  unit?: string
}

export interface ProductSizeTableSpec {
  status: VerificationStatus
  columns: ProductSizeColumn[]
  rows: Record<string, string>[]
  sourceStandard?: string | null
  notes?: string | null
}

/**
 * Grade-specific assignment referencing a registered ProductType.
 * Only product forms genuinely offered in a given grade should appear here.
 */
export interface GradeProductAssignment {
  productTypeId: string
  /** Optional grade + form specific summary override */
  description?: string
  /** Verified standards specific strictly to this grade + product form combination */
  applicableStandards: StandardReference[]
  /** Verified manufacturing/supply forms (e.g., Seamless, Welded, Cold Rolled) */
  supplyConditions: string[]
  /** Optional verified dimensional range summary */
  sizeRange?: string
  /** Optional verified form-specific specification key-value overrides */
  specifications?: Record<string, string>
  /** Optional verified product variants supported for this grade × form */
  variants?: ProductVariantItem[]
  /** Optional verified available sizes / dimensions table */
  sizeTable?: ProductSizeTableSpec
  /** Optional custom industrial product photography path */
  image?: string
  /** Optional product-form-specific applications */
  applicationsOverride?: string[]
  /** Optional SEO override for /products/:materialSlug/:gradeSlug/:productSlug */
  seo?: Partial<SeoMetadata>
  featured?: boolean
}

/**
 * Material Grade Entry (Level 2)
 */
export interface MaterialGrade {
  id: string
  name: string
  slug: string
  materialId: string
  shortDescription: string
  description: string
  commonAliases: string[]
  applicableStandards: StandardReference[]
  chemicalComposition: ChemicalCompositionSpec
  mechanicalProperties: MechanicalPropertiesSpec
  physicalProperties: PhysicalPropertiesSpec
  /** Optional verified PDF/datasheet path; download CTA renders ONLY when present */
  technicalDatasheetUrl?: string
  availableProducts: GradeProductAssignment[]
  applications: string[]
  industries: string[]
  relatedGrades: string[]
  seo: SeoMetadata
  featured: boolean
  displayOrder: number
}

export interface TechnicalResourceItem {
  id: string
  title: string
  summary: string
  category: string
  href: string
  relatedGradeIds: string[]
}

/**
 * Material Category Entry (Level 1)
 */
export interface MaterialCategory {
  id: string
  name: string
  slug: string
  shortDescription: string
  fullDescription: string
  category: MaterialCategoryGroup
  grades: MaterialGrade[]
  seo: SeoMetadata
  featured: boolean
  displayOrder: number
}

/**
 * Resolved Grade + Product Form view model returned by central query utilities
 */
export interface ResolvedGradeProduct {
  material: MaterialCategory
  grade: MaterialGrade
  productType: ProductType
  assignment: GradeProductAssignment
  href: string
}

/**
 * Canonical URL entry emitted by the central route & sitemap enumerator
 */
export interface CatalogueUrlEntry {
  path: string
  level: 'index' | 'material' | 'grade' | 'product'
  materialId?: string
  gradeId?: string
  productTypeId?: string
}
