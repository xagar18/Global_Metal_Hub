/**
 * Global Metal Hub — Centralised Corporate Content Registry
 */

import rawCompany from '../../data/company/company.json'
import rawContact from '../../data/contact/contact.json'
import rawIndustries from '../../data/industries/industries.json'
import rawCoatings from '../../data/quality/coatings.json'
import rawQuality from '../../data/quality/quality.json'
import rawTechResources from '../../data/technical-resources/technical-resources.json'
import type {
  CoatingsPageData,
  CompanyAboutData,
  ContactPageData,
  IndustriesPageData,
  QualityPageData,
  TechnicalResourcesPageData,
} from '../../types/corporate.ts'

export const companyAboutData: CompanyAboutData =
  rawCompany as CompanyAboutData
export const industriesPageData: IndustriesPageData =
  rawIndustries as IndustriesPageData
export const qualityPageData: QualityPageData = rawQuality as QualityPageData
export const coatingsPageData: CoatingsPageData =
  rawCoatings as CoatingsPageData
export const technicalResourcesData: TechnicalResourcesPageData =
  rawTechResources as TechnicalResourcesPageData
export const contactPageData: ContactPageData = rawContact as ContactPageData
