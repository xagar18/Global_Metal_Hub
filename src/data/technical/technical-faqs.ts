/**
 * Global Metal Hub — Centralised Technical FAQs Builder
 *
 * Generates accurate, technically grounded FAQs dynamically from verified
 * grade chemistry, form-specific mechanical standards, grade equivalents,
 * and product-form technical profiles—avoiding duplicate generic filler text
 * while ensuring every grade and product-form page has actionable Q&A content.
 */

import type { MaterialCategory, MaterialGrade, ProductType } from '../../types/catalog.ts'
import type { TechnicalFaqItem } from '../../types/corporate.ts'
import type {
  GradeChemicalComposition,
  GradeEquivalentEntry,
  GradeMechanicalProperties,
  GradeTechnicalProfile,
  MechanicalPropertySet,
  CategorizedStandardReference,
} from '../../types/technical.ts'

export function buildGradeTechnicalFaqs(params: {
  material: MaterialCategory
  grade: MaterialGrade
  chem: GradeChemicalComposition | null
  mech: GradeMechanicalProperties | null
  equivalents: GradeEquivalentEntry | null
  standards: readonly CategorizedStandardReference[]
  profile: GradeTechnicalProfile | null
}): readonly TechnicalFaqItem[] {
  const { material, grade, chem, mech, equivalents, standards, profile } = params
  const faqs: TechnicalFaqItem[] = []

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
  } else if (chem) {
    faqs.push({
      id: `faq-${grade.id}-composition`,
      question: `How is the chemical composition of ${grade.name} verified on orders?`,
      answer: `Chemical composition is verified against ${chem.sourceStandard} (${chem.basis}). Order-specific heat analysis and mechanical test values are documented on official Mill Test Certificates (e.g., EN 10204 3.1) supplied with dispatches when requested.`,
    })
  }

  if (profile?.weldingAndFabrication) {
    faqs.push({
      id: `faq-${grade.id}-fabrication`,
      question: `What welding and heat-treatment considerations apply to ${grade.name}?`,
      answer: `${profile.heatTreatment} ${profile.weldingAndFabrication}`,
    })
  }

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
    formStandards,
    applicableMechanicalSets,
    supplyConditions,
    equivalents,
    profile,
  } = params

  const pageTitle = `${grade.name} ${productType.name}`
  const faqs: TechnicalFaqItem[] = []

  const keyStds = formStandards
    .filter((s) => s.category === 'product' || s.category === 'material' || s.category === 'dimensional')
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
