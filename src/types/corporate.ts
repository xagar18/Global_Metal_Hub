/**
 * Global Metal Hub — Centralised Corporate & Informational Page Schemas
 *
 * Explicitly models `verified` flags and editable `todo` fields so unverified
 * company credentials, addresses, certifications, or processing capabilities
 * are never fabricated or rendered as confirmed claims.
 */

export interface CorporateFeatureItem {
  id: string
  index?: string
  title: string
  description: string
  badge?: string
  href?: string
  hrefLabel?: string
}

export interface OfficialCompanyDetails {
  tradeName: string
  gstin: string
  registeredOfficeAddress: string
}

export interface CompanyAboutData {
  eyebrow: string
  heading: string
  lead: string
  roleBadge: string
  officialDetails?: OfficialCompanyDetails
  introductionParagraphs: string[]
  supplyApproachHeading: string
  supplyApproachLead: string
  supplyApproachPillars: CorporateFeatureItem[]
  sourcingPrinciplesHeading: string
  sourcingPrinciples: string[]
  todoFields: {
    foundedYear: number | null
    companyHistorySummary: string | null
    warehouseLocations: string[]
    exportRegionsConfirmed: string[]
    todoNote: string
  }
}

export interface IndustryProfileData {
  id: string
  name: string
  /** Exact industry labels in src/data/materials/*.json used to resolve verified materials & grades */
  catalogIndustryKeys: string[]
  summary: string
  materialRequirementsNote: string
}

export interface IndustriesPageData {
  eyebrow: string
  heading: string
  lead: string
  introNote: string
  sectors: IndustryProfileData[]
}

export interface VerifiedCertificationRecord {
  name: string
  issuingBody: string
  certificateNumber: string
  scope: string
  validUntil?: string
}

export interface QualityPageData {
  eyebrow: string
  heading: string
  lead: string
  overviewParagraphs: string[]
  pillars: CorporateFeatureItem[]
  standardsNote: {
    heading: string
    summary: string
    standardFamilies: { code: string; name: string; scope: string }[]
  }
  certifications: {
    verified: boolean
    items: VerifiedCertificationRecord[]
    todo: string
  }
}

export interface CoatingTreatmentItem {
  id: string
  name: string
  availabilityStatus: 'enquiry_based' | 'confirmed_network'
  summary: string
  applicableMaterialsNote: string
  enquiryGuidance: string
}

export interface CoatingsPageData {
  eyebrow: string
  heading: string
  lead: string
  networkDisclosure: string
  treatments: CoatingTreatmentItem[]
  todo: string
}

export interface GradeComparisonPair {
  id: string
  title: string
  summary: string
  gradeIds: string[]
}

export interface TechnicalFaqItem {
  id: string
  question: string
  answer: string
}

export interface TechnicalArticleItem {
  id: string
  title: string
  summary: string
  category: string
  slug: string
  publishedDate: string
}

export interface TechnicalResourcesPageData {
  eyebrow: string
  heading: string
  lead: string
  gradeComparisons: GradeComparisonPair[]
  standardsOverview: { code: string; scope: string }[]
  pipeDimensionsGuidance: {
    heading: string
    summary: string
    keyParameters: string[]
  }
  weightCalculationGuidance: {
    heading: string
    summary: string
    formInputs: { form: string; inputs: string }[]
  }
  articles: {
    items: TechnicalArticleItem[]
    todo: string
  }
  faqs: TechnicalFaqItem[]
}

export interface ContactPageData {
  eyebrow: string
  heading: string
  lead: string
  salesDeskNote: string
  businessAddress: {
    verified: boolean
    line1: string | null
    line2: string | null
    city: string | null
    state: string | null
    postalCode: string | null
    country: string
    fullAddress?: string | null
    todo: string
  }
  whatsapp: {
    verified: boolean
    number: string | null
    display: string | null
    todo: string
  }
  googleMaps: {
    verified: boolean
    embedUrl: string | null
    directionsUrl: string | null
    todo: string
  }
  businessHours: {
    verified: boolean
    label: string | null
    todo: string
  }
}
