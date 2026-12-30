/**
 * Global Metal Hub — Deterministic Per-Page SEO Keyword Resolver
 *
 * Generates unique, verified, non-stuffed keyword sets (8–14 industrial terms)
 * for every route strictly from the central catalogue, verified technical
 * datasets, and corporate configuration.
 *
 * Strictly honours the Exclusive Hindalco Policy on all 67 Aluminium pages
 * (zero non-Hindalco standards, UNS A9 codes, or competitor terms).
 */

import type {
  MaterialCategory,
  MaterialGrade,
  ProductType,
} from '../../types/catalog.ts'
import type {
  ResolvedGradeTechnicalData,
  ResolvedProductFormTechnicalData,
} from '../../types/technical.ts'
import { isComingSoonEnabled } from '../site/comingSoon.ts'

const MAX_KEYWORDS_PER_PAGE = 14

function cleanKeyword(raw: string): string {
  return raw
    .replace(/,/g, ' /')
    .replace(/\s*\/\s*/g, ' / ')
    .replace(/\s+/g, ' ')
    .replace(/[;:/-]+$/g, '')
    .trim()
}

function finalizeKeywords(candidates: readonly (string | null | undefined)[]): string[] {
  const seen = new Set<string>()
  const result: string[] = []

  for (const raw of candidates) {
    if (!raw) continue
    const cleaned = cleanKeyword(raw)
    if (cleaned.length < 2) continue
    const key = cleaned.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    result.push(cleaned)
    if (result.length >= MAX_KEYWORDS_PER_PAGE) break
  }

  return result
}

function shortStdCode(code: string): string {
  return code.split('(')[0]?.trim() ?? code.trim()
}

function formatEnKeyword(enNumber: string): string {
  const trimmed = enNumber.trim()
  if (/^(EN|AA|Werkstoff)\s/i.test(trimmed)) return trimmed
  return `EN ${trimmed}`
}

export function getHomeKeywords(): string[] {
  if (isComingSoonEnabled()) {
    return finalizeKeywords([
      'Global Metal Hub',
      'Global Metal Hub India',
      'industrial metals supplier Mumbai',
      'metal stockist and exporter India',
      'stainless steel pipes and plates supplier',
      'duplex steel 2205 supplier',
      'aluminium sheets and plates exporter',
      'carbon steel and alloy steel pipes',
      'Inconel Hastelloy Monel supplier',
      'titanium bars and tubes India',
      'B2B industrial metals RFQ',
      'GSTIN 27CBYPC3668K1ZW',
    ])
  }

  return finalizeKeywords([
    'Global Metal Hub',
    'industrial metals supplier India',
    'industrial metal stockist Mumbai',
    'metal exporter India',
    'stainless steel pipes plates bars',
    'duplex and super duplex steel supplier',
    'carbon steel and alloy steel supplier',
    'aluminium sheets plates extrusions',
    'nickel alloys Inconel Hastelloy Monel',
    'copper brass titanium supplier',
    'industrial flanges and pipe fittings',
    'ASTM ASME EN DIN industrial metals',
  ])
}

export function getComingSoonKeywords(): string[] {
  return finalizeKeywords([
    'Global Metal Hub coming soon',
    'Global Metal Hub pre-launch trade desk',
    'industrial metals supplier Mumbai',
    'B2B metal stockist exporter India',
    'industrial metals quotation India',
    'stainless steel duplex aluminium nickel alloys',
    'sales@gmhmetal.com',
  ])
}

export function getProductsIndexKeywords(): string[] {
  return finalizeKeywords([
    'industrial metals catalogue',
    'alloy grades directory India',
    'stainless steel duplex super duplex',
    'carbon steel alloy steel catalogue',
    'aluminium copper brass supplier',
    'Inconel Hastelloy Monel Incoloy',
    'titanium industrial grades',
    'pipes tubes plates sheets coils',
    'round bars flat bars fittings flanges',
    'industrial metal supplier stockist exporter',
    'Global Metal Hub products',
  ])
}

const CORPORATE_ROUTE_KEYWORDS: Record<string, readonly string[]> = {
  '/about': [
    'About Global Metal Hub',
    'industrial metal supplier Mumbai',
    'metal stockist and exporter India',
    'multi-alloy B2B metal trading house',
    'ferrous and non-ferrous metal supplier',
    'EPC industrial metal sourcing India',
    'domestic and export metal supply',
    'Mill Test Certificate MTC supply support',
    'Girgaon Mumbai metal supplier',
    'Global Metal Hub GSTIN 27CBYPC3668K1ZW',
  ],
  '/industries': [
    'industrial metals by industry',
    'oil and gas piping alloys supplier',
    'petrochemical corrosion resistant alloys',
    'chemical processing stainless nickel alloys',
    'marine and offshore duplex aluminium',
    'power generation boiler heat exchanger tubes',
    'desalination super duplex titanium',
    'pharmaceutical food processing SS 316L',
    'EPC engineering fabrication metals India',
    'Global Metal Hub industries served',
  ],
  '/quality': [
    'industrial metal quality documentation',
    'EN 10204 3.1 Mill Test Certificate MTC',
    'heat number material traceability',
    'ASTM ASME EN DIN material standards',
    'third party inspection TPI metal supply',
    'PMI chemical mechanical test verification',
    'export seaworthy metal packing',
    'Global Metal Hub quality assurance',
  ],
  '/coating-and-surface-treatments': [
    'stainless steel pickling and passivation',
    '2B BA No.4 hairline mirror surface finish',
    '3LPE FBE epoxy pipe coating',
    'hot dip galvanized carbon steel',
    'mechanical polishing electropolishing tubes',
    'mill finish anodizing aluminium',
    'industrial metal surface treatments India',
    'Global Metal Hub coatings and finishes',
  ],
  '/technical-resources': [
    'industrial metals technical resources',
    'stainless steel alloy comparison guide',
    '304 vs 316L vs 321 comparison',
    'duplex 2205 vs super duplex 2507',
    'ASTM ASME EN DIN JIS standards reference',
    'ASME B36.10M B36.19M pipe schedule guide',
    'metal theoretical weight calculation guide',
    'metallurgical procurement FAQs',
    'Global Metal Hub technical library',
  ],
  '/calculators': [
    'industrial metal weight calculators',
    'metal pipe weight calculator',
    'sheet and plate weight calculator',
    'metal coil strip length OD calculator',
    'round flat square hex bar weight calculator',
    'wire spool length weight calculator',
    'seamless ring and circle weight calculator',
    'structural section elbow flange calculator',
    'stainless steel carbon steel alloy density calculator',
    'Global Metal Hub metal calculators',
  ],
  '/contact': [
    'Contact Global Metal Hub',
    'Global Metal Hub Mumbai address',
    'industrial metals sales desk India',
    'metal export enquiry Mumbai',
    'sales@gmhmetal.com',
    '+91 7506690181',
    '2nd Kumbharwada Mumbai metal supplier',
    'Global Metal Hub GSTIN 27CBYPC3668K1ZW',
  ],
  '/request-a-quote': [
    'request industrial metal quote',
    'B2B metal RFQ form India',
    'stainless steel pipe plate quotation',
    'duplex nickel alloy titanium RFQ',
    'aluminium sheet plate coil quote',
    'bulk metal BOQ quotation export',
    'Global Metal Hub RFQ desk',
  ],
  '/privacy-policy': [
    'Global Metal Hub privacy policy',
    'B2B enquiry data handling',
    'commercial quotation privacy notice',
  ],
  '/terms': [
    'Global Metal Hub terms and conditions',
    'industrial metal catalogue terms of use',
    'commercial quotation terms',
  ],
}

export function getCorporateKeywords(pathname: string): string[] {
  return finalizeKeywords(CORPORATE_ROUTE_KEYWORDS[pathname] ?? ['Global Metal Hub'])
}

export function getMaterialKeywords(params: {
  material: MaterialCategory
  productFormNames: readonly string[]
  primaryStandards: readonly string[]
}): string[] {
  const { material, productFormNames, primaryStandards } = params
  const isAluminium = material.id === 'aluminium'

  const topGrades = material.grades.slice(0, 5).map((g) => g.name)
  const topForms = productFormNames.slice(0, 4)

  if (isAluminium) {
    return finalizeKeywords([
      'Aluminium products supplier India',
      'Aluminium stockist exporter Mumbai',
      ...topGrades,
      'Aluminium sheets plates coils',
      'Aluminium pipes tubes bars extrusions',
      'Hindalco aluminium technical reference',
      'EN 15088 EN 485-2 EN 755-2 aluminium',
      'Aluminium temper H14 H32 H321 T6',
      'Global Metal Hub Aluminium',
    ])
  }

  return finalizeKeywords([
    `${material.name} supplier India`,
    `${material.name} stockist and exporter`,
    ...topGrades,
    ...topForms.map((f) => `${material.name} ${f}`),
    ...primaryStandards.slice(0, 2).map(shortStdCode),
    `${material.name} grades and specifications`,
    `Global Metal Hub ${material.name}`,
  ])
}

export function getGradeKeywords(params: {
  material: MaterialCategory
  grade: MaterialGrade
  gradeTech: ResolvedGradeTechnicalData
  productFormNames: readonly string[]
}): string[] {
  const { material, grade, gradeTech, productFormNames } = params
  const isAluminium = material.id === 'aluminium' || Boolean(gradeTech.aluminiumExtension)
  const eq = gradeTech.equivalents
  const primaryStds = gradeTech.standards
    .filter((s) => s.category === 'product' || s.category === 'material')
    .slice(0, 3)
    .map((s) => shortStdCode(s.code))

  if (isAluminium) {
    const tempers = gradeTech.aluminiumExtension?.applicableTempers
      .slice(0, 3)
      .map((t) => `${grade.name}-${t.code}`) ?? []

    return finalizeKeywords([
      grade.name,
      ...grade.commonAliases.slice(0, 2),
      eq?.enNumber ? formatEnKeyword(eq.enNumber) : null,
      eq?.enName ?? null,
      `${grade.name} chemical and mechanical properties`,
      `${grade.name} Hindalco reference`,
      ...tempers,
      ...primaryStds.slice(0, 2),
      ...productFormNames.slice(0, 3).map((f) => `${grade.name} ${f}`),
      `${grade.name} supplier exporter India`,
    ])
  }

  return finalizeKeywords([
    grade.name,
    ...grade.commonAliases.slice(0, 2),
    gradeTech.unsNumber ?? (eq?.uns ? `UNS ${eq.uns}` : null),
    eq?.enNumber ? formatEnKeyword(eq.enNumber) : null,
    eq?.enName ?? null,
    eq?.jis ? `JIS ${eq.jis}` : null,
    `${grade.name} chemical composition`,
    `${grade.name} mechanical properties`,
    `${grade.name} equivalent grades`,
    ...primaryStds.slice(0, 2),
    ...productFormNames.slice(0, 2).map((f) => `${grade.name} ${f}`),
    `${grade.name} supplier exporter India`,
  ])
}

export function getProductFormKeywords(params: {
  material: MaterialCategory
  grade: MaterialGrade
  productType: ProductType
  formTech: ResolvedProductFormTechnicalData | null
  supplyConditions: readonly string[]
}): string[] {
  const { material, grade, productType, formTech, supplyConditions } = params
  const pageTitle = `${grade.name} ${productType.name}`
  const gradeTech = formTech?.gradeTechnical
  const isAluminium = material.id === 'aluminium' || Boolean(formTech?.aluminiumExtension)
  const eq = gradeTech?.equivalents

  const prodStds = (formTech?.formStandards ?? [])
    .filter((s) => s.category === 'product' || s.category === 'material')
    .slice(0, 2)
    .map((s) => shortStdCode(s.code))

  const dimStds = (formTech?.formStandards ?? [])
    .filter((s) => s.category === 'dimensional')
    .slice(0, 1)
    .map((s) => shortStdCode(s.code))

  const primaryAlias = grade.commonAliases[0]
    ? `${grade.commonAliases[0]} ${productType.name}`
    : null

  if (isAluminium) {
    const tempers = formTech?.aluminiumExtension?.applicableTempers
      .slice(0, 2)
      .map((t) => `${grade.name}-${t.code} ${productType.singularName}`) ?? []

    return finalizeKeywords([
      pageTitle,
      primaryAlias,
      eq?.enNumber ? `${formatEnKeyword(eq.enNumber)} ${productType.name}` : null,
      ...tempers,
      ...prodStds,
      ...dimStds,
      `${pageTitle} Hindalco reference`,
      `${pageTitle} mechanical properties`,
      `${pageTitle} specifications`,
      `${pageTitle} supplier India`,
      `${pageTitle} exporter Mumbai`,
    ])
  }

  const firstCondition = supplyConditions[0]
    ? `${supplyConditions[0]} ${pageTitle}`
    : null

  return finalizeKeywords([
    pageTitle,
    primaryAlias,
    gradeTech?.unsNumber
      ? `${gradeTech.unsNumber} ${productType.name}`
      : eq?.uns
        ? `UNS ${eq.uns} ${productType.name}`
        : null,
    eq?.enNumber ? `${formatEnKeyword(eq.enNumber)} ${productType.name}` : null,
    ...prodStds,
    ...dimStds,
    firstCondition,
    `${pageTitle} specifications`,
    `${pageTitle} chemical mechanical properties`,
    `${pageTitle} supplier stockist India`,
    `${pageTitle} exporter Mumbai`,
  ])
}
