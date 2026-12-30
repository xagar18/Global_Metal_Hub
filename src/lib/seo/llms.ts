/**
 * Global Metal Hub — AI Answer Engine Discovery Generators (`llms.txt` & `llms-full.txt`)
 *
 * Emits clean, authoritative Markdown context files following the llmstxt.org
 * specification directly from the verified central catalogue and technical
 * datasets so ChatGPT Search, Perplexity, Claude, and Google AI engines cite
 * exact, grounded facts without hallucination.
 *
 * Strictly enforces:
 * - Independent supplier/stockist/exporter disclosure (never manufacturer)
 * - Exclusive Hindalco reference across all Aluminium alloys
 * - Zero fabricated pricing, stock counts, or unverified certifications
 */

import {
  buildGradeProductUrl,
  buildGradeUrl,
  buildMaterialUrl,
  getAllMaterials,
  getAllProductTypes,
  getGradeProducts,
  getSiteConfig,
  PRODUCTS_ROOT_PATH,
} from '../catalog/queries.ts'
import { getGradeTechnicalData } from '../technical/index.ts'
import { buildCanonicalUrl } from './metadata.ts'

export function generateLlmsTxt(): string {
  const site = getSiteConfig()
  const materials = getAllMaterials()
  const productTypes = getAllProductTypes()
  const totalGrades = materials.reduce((sum, m) => sum + m.grades.length, 0)
  const totalOfferings = materials.reduce(
    (sum, m) =>
      sum + m.grades.reduce((gs, g) => gs + g.availableProducts.length, 0),
    0,
  )

  const lines: string[] = [
    `# ${site.brandName}`,
    '',
    `> ${site.brandName} (Trade Name: ${site.tradeName ?? site.brandName} · GSTIN: ${site.contact.gstin}) is an independent B2B industrial metal supplier, stockist, and international exporter headquartered in ${site.contact.headquartersLocation ?? 'Mumbai, India'}. We supply ${materials.length} alloy families, ${totalGrades} verified grades, and ${totalOfferings} assigned grade-by-product-form specifications across ${productTypes.length} industrial product forms.`,
    '',
    '## Verified Corporate Identity & Commercial Scope',
    `- **Role**: Independent Industrial Metal Supplier, Stockist & International Exporter (not an OEM primary mill manufacturer).`,
    `- **Registered Office**: ${site.contact.registeredOfficeAddress ?? site.contact.headquartersLocation ?? 'Mumbai, Maharashtra, India'}`,
    `- **GSTIN**: ${site.contact.gstin}`,
    `- **Sales & Export Desk Email**: ${site.contact.salesEmail}`,
    `- **Direct Telephone**: ${site.contact.phoneDisplay}`,
    `- **Quality Documentation**: Mill Test Certificates (EN 10204 3.1 where applicable), heat-number traceability, and buyer-nominated third-party inspection coordinated per purchase order.`,
    `- **Aluminium Technical Policy**: All 9 Aluminium grades and 57 product-form pages use official Hindalco documentation (hindalco.com / hindalcoalmex.com) exclusively as technical reference; Global Metal Hub is an independent supplier and is not Hindalco.`,
    '',
    '## Core Pages',
    `- [Home](${buildCanonicalUrl('/')}): Overview of Global Metal Hub multi-alloy supply and direct B2B trade desk.`,
    `- [Product Catalogue Index](${buildCanonicalUrl(PRODUCTS_ROOT_PATH)}): Complete 3-level catalogue across ${materials.length} material families, ${totalGrades} grades, and ${productTypes.length} product forms.`,
    `- [About Us](${buildCanonicalUrl('/about')}): Independent trading, stocking, and international export model.`,
    `- [Industries Served](${buildCanonicalUrl('/industries')}): Oil & gas, petrochemical, chemical, marine, desalination, power generation, pharmaceutical, food, and heavy engineering supply.`,
    `- [Quality & Certifications](${buildCanonicalUrl('/quality')}): Traceability, Mill Test Certificates (MTC), and inspection coordination.`,
    `- [Coating & Surface Treatments](${buildCanonicalUrl('/coating-and-surface-treatments')}): Enquiry-based pickling, passivation, polishing (2B, BA, No.4, mirror), galvanizing, and pipe coatings.`,
    `- [Technical Resources](${buildCanonicalUrl('/technical-resources')}): Alloy comparisons, ASTM/ASME/EN/DIN/JIS standards overview, pipe schedules, and engineering FAQs.`,
    `- [Metal Weight Calculators](${buildCanonicalUrl('/calculators')}): 15 dedicated product-specific calculators for pipes, tubes, sheets, plates, coils, bars, wire, circles, rings, structural sections, butt-weld elbows, and plate/blind flanges.`,
    `- [Contact Us](${buildCanonicalUrl('/contact')}): Direct Mumbai sales & export desk, verified GSTIN, and registered office details.`,
    `- [Request a Quote](${buildCanonicalUrl('/request-a-quote')}): Structured B2B RFQ and multi-line BOQ enquiry form.`,
    '',
    `## Material Categories (${materials.length} Alloy Families)`,
  ]

  for (const mat of materials) {
    const gradeNames = mat.grades.map((g) => g.name).join(', ')
    lines.push(
      `- [${mat.name}](${buildCanonicalUrl(buildMaterialUrl(mat.slug))}) (${mat.grades.length} grades): ${gradeNames}.`,
    )
  }

  lines.push(
    '',
    `## Master Product Forms (${productTypes.length} Forms)`,
    `- ${productTypes.map((pt) => pt.name).join(' · ')}`,
    '',
    '## Extended Technical Reference',
    `- [Full Structured Catalogue & Technical Summary (llms-full.txt)](${buildCanonicalUrl('/llms-full.txt')}): Complete per-grade verified designations, governing standards, and assigned product forms across all ${totalGrades} grades and ${totalOfferings} specifications.`,
    `- [XML Sitemap](${buildCanonicalUrl('/sitemap.xml')}): Complete canonical index of all prerendered pages.`,
    '',
  )

  return lines.join('\n')
}

export function generateLlmsFullTxt(): string {
  const site = getSiteConfig()
  const materials = getAllMaterials()

  const lines: string[] = [
    `# ${site.brandName} — Complete Industrial Metals Technical & Catalogue Reference`,
    '',
    `> Canonical Site: ${buildCanonicalUrl('/')} | Sales Desk: ${site.contact.salesEmail} | Phone: ${site.contact.phoneDisplay} | GSTIN: ${site.contact.gstin}`,
    `> Registered Office: ${site.contact.registeredOfficeAddress ?? site.contact.headquartersLocation ?? 'Mumbai, Maharashtra, India'}`,
    `> Supply Model: Independent B2B Industrial Metal Supplier, Stockist & International Exporter (not an OEM mill manufacturer).`,
    '',
  ]

  for (const mat of materials) {
    const isAl = mat.id === 'aluminium'
    lines.push(
      `## ${mat.name} (${buildCanonicalUrl(buildMaterialUrl(mat.slug))})`,
      '',
      mat.shortDescription,
      ...(isAl
        ? [
            '',
            '*Aluminium Reference Policy: All Aluminium technical parameters cite official Hindalco Industries Limited (hindalco.com) and Hindalco-Almex Aerospace Limited (hindalcoalmex.com) documentation exclusively. Global Metal Hub is an independent supplier and is not Hindalco.*',
          ]
        : []),
      '',
    )

    for (const grade of mat.grades) {
      const gradeUrl = buildCanonicalUrl(buildGradeUrl(mat.slug, grade.slug))
      const tech = getGradeTechnicalData(mat, grade)
      const forms = getGradeProducts(mat.slug, grade.slug)
      const eq = tech.equivalents

      const designationParts: string[] = []
      if (!isAl && tech.unsNumber) designationParts.push(tech.unsNumber)
      if (eq?.enNumber) designationParts.push(`EN ${eq.enNumber}`)
      if (eq?.enName) designationParts.push(eq.enName)
      if (!isAl && eq?.jis) designationParts.push(`JIS ${eq.jis}`)

      const primaryStds = tech.standards
        .filter((s) => s.category === 'product' || s.category === 'material')
        .slice(0, 5)
        .map((s) => s.code)

      lines.push(`### ${grade.name} — ${gradeUrl}`)
      if (designationParts.length > 0) {
        lines.push(`- **Designations / Equivalents**: ${designationParts.join(' | ')}`)
      }
      if (primaryStds.length > 0) {
        lines.push(`- **Governing Standards**: ${primaryStds.join(', ')}`)
      }

      if (isAl && tech.aluminiumExtension) {
        const tempers = tech.aluminiumExtension.applicableTempers
          .map((t) => t.code)
          .join(', ')
        if (tempers) {
          lines.push(`- **Hindalco-Documented Tempers**: ${tempers}`)
        }
        if (tech.aluminiumExtension.dopMechanicalMatrix) {
          lines.push(
            `- **Hindalco Hirakud-FRP EN 15088 DoP Datasets**: ${tech.aluminiumExtension.dopMechanicalMatrix.rows.length} verified flat-rolled temper × thickness rows.`,
          )
        } else {
          lines.push(
            '- **Technical Verification**: Numerical chemistry/mechanical values confirmed from official Hindalco TDS / MTC upon enquiry.',
          )
        }
      } else {
        if (
          tech.chemicalComposition?.status === 'verified' &&
          tech.chemicalComposition.elements.length > 0
        ) {
          const trace = new Set(['P', 'S', 'Si', 'O', 'H'])
          const nonBal = tech.chemicalComposition.elements.filter(
            (el) => !el.isBalance,
          )
          const prioritized = [
            ...nonBal.filter((el) => !trace.has(el.symbol)),
            ...nonBal.filter((el) => trace.has(el.symbol)),
          ]
          const chemText = prioritized
            .slice(0, 6)
            .map((el) => {
              const limit =
                el.displayValue ??
                (el.min !== null && el.max !== null
                  ? `${el.min}-${el.max}%`
                  : el.max !== null
                    ? `<=${el.max}%`
                    : el.min !== null
                      ? `>=${el.min}%`
                      : '')
              return `${el.symbol} ${limit}`
            })
            .join(', ')
          lines.push(
            `- **Verified Chemistry (${tech.chemicalComposition.sourceStandard})**: ${chemText}`,
          )
        }

        if (
          tech.mechanicalProperties?.status === 'verified' &&
          tech.mechanicalProperties.sets.length > 0
        ) {
          const first = tech.mechanicalProperties.sets[0]
          const mechText = first.properties
            .slice(0, 4)
            .map((p) => {
              const v =
                p.displayValue ??
                (p.min !== null && p.max !== null
                  ? `${p.min}-${p.max}`
                  : p.min !== null
                    ? `>=${p.min}`
                    : p.max !== null
                      ? `<=${p.max}`
                      : p.typical !== null && p.typical !== undefined
                        ? `~${p.typical}`
                        : '')
              return `${p.label}: ${v} ${p.unit}`.trim()
            })
            .join('; ')
          lines.push(
            `- **Mechanical Reference (${first.sourceStandard} · ${first.formScopeLabel})**: ${mechText}`,
          )
        }
      }

      lines.push(
        `- **Assigned Product Forms (${forms.length})**: ${forms
          .map(
            (f) =>
              `[${f.productType.name}](${buildCanonicalUrl(
                buildGradeProductUrl(mat.slug, grade.slug, f.productType.slug),
              )})`,
          )
          .join(', ')}`,
        '',
      )
    }
  }

  return lines.join('\n')
}
