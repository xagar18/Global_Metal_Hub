/**
 * Global Metal Hub — Centralised Technical FAQs Builder (SEO + AEO Grounded)
 *
 * Generates accurate, direct-answer FAQs dynamically from verified grade
 * chemistry, form-specific mechanical standards, physical properties, grade
 * equivalents, and product-form technical profiles—avoiding generic filler
 * while giving search engines and AI answer engines high-precision Q&A pairs.
 */

import type {
  MaterialCategory,
  MaterialGrade,
  ProductType,
} from '../../types/catalog.ts'
import type { TechnicalFaqItem } from '../../types/corporate.ts'
import type {
  CategorizedStandardReference,
  GradeChemicalComposition,
  GradeEquivalentEntry,
  GradeMechanicalProperties,
  GradePhysicalProperties,
  GradeTechnicalProfile,
  MechanicalPropertySet,
} from '../../types/technical.ts'

function formatElementLimit(el: {
  symbol: string
  min: number | null
  max: number | null
  displayValue?: string
}): string {
  const limit =
    el.displayValue ??
    (el.min !== null && el.max !== null
      ? `${el.min}–${el.max}%`
      : el.max !== null
        ? `≤ ${el.max}%`
        : el.min !== null
          ? `≥ ${el.min}%`
          : '')
  return `${el.symbol}: ${limit}`.trim()
}

function pickKeyAlloyingElements<
  T extends { symbol: string; isBalance?: boolean },
>(elements: readonly T[], limit: number): T[] {
  const traceSymbols = new Set(['P', 'S', 'Si', 'O', 'H'])
  const nonBalance = elements.filter((el) => !el.isBalance)
  const major = nonBalance.filter((el) => !traceSymbols.has(el.symbol))
  const minor = nonBalance.filter((el) => traceSymbols.has(el.symbol))
  return [...major, ...minor].slice(0, limit)
}

export function buildGradeTechnicalFaqs(params: {
  material: MaterialCategory
  grade: MaterialGrade
  chem: GradeChemicalComposition | null
  mech: GradeMechanicalProperties | null
  phys?: GradePhysicalProperties | null
  equivalents: GradeEquivalentEntry | null
  standards: readonly CategorizedStandardReference[]
  profile: GradeTechnicalProfile | null
}): readonly TechnicalFaqItem[] {
  const { material, grade, chem, mech, phys, equivalents, standards, profile } =
    params
  const faqs: TechnicalFaqItem[] = []

  // 1. Direct AEO Chemical Composition Question (top engineer/AI search intent)
  if (chem && chem.status === 'verified' && chem.elements.length > 0) {
    const keyElements = pickKeyAlloyingElements(chem.elements, 6)
      .map(formatElementLimit)
      .join(', ')
    faqs.push({
      id: `faq-${grade.id}-composition`,
      question: `What is the chemical composition of ${grade.name}${equivalents?.uns ? ` (UNS ${equivalents.uns})` : ''}?`,
      answer: `Per ${chem.sourceStandard} (${chem.basis}), key verified element limits for ${grade.name} include ${keyElements}. Heat-specific ladle analysis is confirmed on EN 10204 3.1 Mill Test Certificates supplied with orders when requested.`,
    })
  }

  // 2. Governing Standards Question
  const productStds = standards
    .filter((s) => s.category === 'product' || s.category === 'material')
    .slice(0, 4)
    .map((s) => s.code)

  if (productStds.length > 0) {
    faqs.push({
      id: `faq-${grade.id}-standards`,
      question: `Which international standards govern ${grade.name} (${equivalents?.uns ? `UNS ${equivalents.uns}` : material.name})?`,
      answer: `${grade.name} is governed by product-form-specific specifications including ${productStds.join(', ')}. Dimensional tolerances and testing (such as EN 10204 3.1 Mill Test Certificates) follow the applicable ASTM, ASME, EN, or API standard confirmed at order stage.`,
    })
  }

  // 3. International Equivalent Designations Question
  if (equivalents && (equivalents.enNumber || equivalents.din || equivalents.jis)) {
    const parts: string[] = []
    if (equivalents.uns) parts.push(`UNS ${equivalents.uns}`)
    if (equivalents.enNumber) {
      parts.push(
        `EN ${equivalents.enNumber}${equivalents.enName ? ` (${equivalents.enName})` : ''}`,
      )
    }
    if (equivalents.jis) parts.push(`JIS ${equivalents.jis}`)
    faqs.push({
      id: `faq-${grade.id}-equivalents`,
      question: `What are the international equivalent designations for ${grade.name}?`,
      answer: `Common reference designations for ${grade.name} include ${parts.join(', ')}.${equivalents.notes ? ` ${equivalents.notes}` : ' Exact interchangeability should always be confirmed against project chemical, mechanical, and code requirements.'}`,
    })
  }

  // 4. Form-Specific Mechanical Differences Question
  if (mech && mech.sets.length > 1) {
    const summary = mech.sets
      .slice(0, 3)
      .map((s) => `${s.formScopeLabel} (${s.sourceStandard})`)
      .join('; ')
    faqs.push({
      id: `faq-${grade.id}-mech-forms`,
      question: `Do ${grade.name} pipes, plates, bars, and flanges share identical mechanical requirements?`,
      answer: `No. Mechanical property minimums and hardness limits depend on product form, section thickness, and heat-treatment condition—for example: ${summary}. Always refer to the specific product-form page and governing ASTM/EN standard for acceptance limits.`,
    })
  }

  // 5. Physical Properties (Density & Melting Range) AEO Question
  if (phys && phys.status === 'verified' && phys.properties.length > 0) {
    const keyPhys = phys.properties
      .filter((p) => {
        const l = p.label.toLowerCase()
        return (
          l.includes('density') ||
          l.includes('melting') ||
          l.includes('thermal conductivity') ||
          l.includes('modulus')
        )
      })
      .slice(0, 3)
      .map((p) => `${p.label}: ${p.value} ${p.unit}`.trim())
      .filter(Boolean)

    if (keyPhys.length > 0) {
      faqs.push({
        id: `faq-${grade.id}-physical`,
        question: `What are the key physical properties (density and melting range) of ${grade.name}?`,
        answer: `Indicative physical properties for ${grade.name} (${phys.sourceReference}) include ${keyPhys.join('; ')}. Physical values are engineering reference data rather than order acceptance minimums.`,
      })
    }
  }

  // 6. Welding & Heat Treatment
  if (profile?.weldingAndFabrication) {
    faqs.push({
      id: `faq-${grade.id}-fabrication`,
      question: `What welding and heat-treatment considerations apply to ${grade.name}?`,
      answer: `${profile.heatTreatment} ${profile.weldingAndFabrication}`,
    })
  }

  // 7. Commercial Supply Model
  faqs.push({
    id: `faq-${grade.id}-supply`,
    question: `In what product forms and supply model does Global Metal Hub offer ${grade.name}?`,
    answer: `Global Metal Hub operates as an industrial supplier, stockist, and international exporter (not a primary mill manufacturer). ${grade.name} is catalogued across ${grade.availableProducts.length} product forms; exact stock sizes, cut lengths, surface finishes, and inspection documentation are confirmed per enquiry.`,
  })

  return faqs
}

export function buildProductFormTechnicalFaqs(params: {
  material: MaterialCategory
  grade: MaterialGrade
  productType: ProductType
  chem?: GradeChemicalComposition | null
  formStandards: readonly CategorizedStandardReference[]
  applicableMechanicalSets: readonly MechanicalPropertySet[]
  supplyConditions: readonly string[]
  equivalents: GradeEquivalentEntry | null
  profile: GradeTechnicalProfile | null
}): readonly TechnicalFaqItem[] {
  const {
    material,
    grade,
    productType,
    chem,
    formStandards,
    applicableMechanicalSets,
    supplyConditions,
    equivalents,
    profile,
  } = params

  const pageTitle = `${grade.name} ${productType.name}`
  const faqs: TechnicalFaqItem[] = []

  const keyStds = formStandards
    .filter(
      (s) =>
        s.category === 'product' ||
        s.category === 'material' ||
        s.category === 'dimensional',
    )
    .slice(0, 4)
    .map((s) => s.code)

  if (keyStds.length > 0) {
    faqs.push({
      id: `faq-${grade.id}-${productType.id}-stds`,
      question: `Which standards apply specifically to ${pageTitle}?`,
      answer: `Verified specifications applicable to ${pageTitle}${equivalents?.uns ? ` (UNS ${equivalents.uns})` : ''} include ${keyStds.join(', ')}. Governing edition, supplementary NDT, and dimensional tolerances are confirmed against your purchase order.`,
    })
  }

  if (applicableMechanicalSets.length > 0) {
    const primary = applicableMechanicalSets[0]
    const propSummary = primary.properties
      .slice(0, 3)
      .map((p) => {
        const val =
          p.displayValue ??
          (p.min !== null && p.max !== null
            ? `${p.min}–${p.max}`
            : p.min !== null
              ? `≥ ${p.min}`
              : p.max !== null
                ? `≤ ${p.max}`
                : p.typical !== null && p.typical !== undefined
                  ? `~${p.typical}`
                  : '')
        return `${p.label}: ${val} ${p.unit}`
      })
      .join('; ')

    faqs.push({
      id: `faq-${grade.id}-${productType.id}-mech`,
      question: `What are the mechanical property requirements for ${pageTitle}?`,
      answer: `Under ${primary.sourceStandard} (${primary.condition}), ${primary.valueType === 'standard_minimum' ? 'specified benchmark values include' : 'indicative reference values include'} ${propSummary}. Exact acceptance values depend on wall thickness/section size, temper, and applicable standard edition.`,
    })
  }

  if (chem && chem.status === 'verified' && chem.elements.length > 0) {
    const keyElements = pickKeyAlloyingElements(chem.elements, 5)
      .map(formatElementLimit)
      .join(', ')
    const equivParts = [
      equivalents?.uns ? `UNS ${equivalents.uns}` : null,
      equivalents?.enNumber ? `EN ${equivalents.enNumber}` : null,
      equivalents?.jis ? `JIS ${equivalents.jis}` : null,
    ].filter(Boolean)

    faqs.push({
      id: `faq-${grade.id}-${productType.id}-chem`,
      question: `What is the chemical composition and equivalent designation for ${pageTitle}?`,
      answer: `${pageTitle}${equivParts.length > 0 ? ` (${equivParts.join(', ')})` : ''} follows ${chem.sourceStandard} with verified key element limits of ${keyElements}. Heat analysis is certified on EN 10204 3.1 MTCs on order request.`,
    })
  }

  const dimStds = formStandards
    .filter((s) => s.category === 'dimensional')
    .slice(0, 3)
    .map((s) => s.code)
  if (dimStds.length > 0) {
    faqs.push({
      id: `faq-${grade.id}-${productType.id}-dims`,
      question: `Which dimensional and tolerance standards govern ${pageTitle}?`,
      answer: `Standard dimensional tolerances for ${pageTitle} reference ${dimStds.join(', ')}. Cut-to-length sizing, schedules, or special tolerances are confirmed prior to order acceptance.`,
    })
  }

  if (supplyConditions.length > 0) {
    faqs.push({
      id: `faq-${grade.id}-${productType.id}-conditions`,
      question: `What supply conditions and classifications are relevant for ${pageTitle}?`,
      answer: `Depending on order specification and governing standard, ${pageTitle} are commonly classified and sourced in conditions such as ${supplyConditions.join('; ')}. Global Metal Hub operates as a supplier, stockist, and exporter and confirms exact ready-stock or mill-sourced availability on enquiry.`,
    })
  }

  if (profile) {
    faqs.push({
      id: `faq-${grade.id}-${productType.id}-rfq`,
      question: `What technical information should I provide when requesting a quote for ${pageTitle}?`,
      answer: `Include your target ${productType.name.toLowerCase()} dimensions, governing standard, heat-treatment/temper or surface finish, required quantity, testing/MTC level (e.g., EN 10204 3.1), and delivery destination so our ${material.name.toLowerCase()} sales desk can prepare an accurate quotation.`,
    })
  }

  return faqs
}
