import { ArrowLeft, ArrowRight, Calculator, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router'
import {
  buildCalculatorUrl,
  getCalculatorByProductTypeId,
} from '../../lib/calculators/registry.ts'
import {
  getProductFormSpecProfile,
  getProductVisualPath,
} from '../../lib/catalog/product-specs.ts'
import {
  buildEnquiryUrl,
  buildGradeUrl,
  buildMaterialUrl,
  getCatalogueBreadcrumbs,
  getRelatedProductOfferings,
  getSiteConfig,
} from '../../lib/catalog/queries.ts'
import { buildProductFormAeoBrief } from '../../lib/seo/aeo.ts'
import { buildCanonicalUrl } from '../../lib/seo/metadata.ts'
import {
  getPrimaryFormStandard,
  getProductFormTechnicalData,
} from '../../lib/technical/index.ts'
import type { ResolvedGradeProduct } from '../../types/catalog.ts'
import { Breadcrumbs } from '../catalog/Breadcrumbs.tsx'
import { EnquiryForm } from '../forms/EnquiryForm.tsx'
import { AeoQuickAnswer } from '../technical/AeoQuickAnswer.tsx'
import { AluminiumDopMatrixTable } from '../technical/AluminiumDopMatrixTable.tsx'
import { AluminiumGradeComparisonSection } from '../technical/AluminiumGradeComparisonSection.tsx'
import { AluminiumPhysicalQualitativeSection } from '../technical/AluminiumPhysicalQualitativeSection.tsx'
import { AluminiumTemperSection } from '../technical/AluminiumTemperSection.tsx'
import { ApplicableStandardsSection } from '../technical/ApplicableStandardsSection.tsx'
import { ApplicationsSection } from '../technical/ApplicationsSection.tsx'
import { ChemicalCompositionTable } from '../technical/ChemicalCompositionTable.tsx'
import { GradeEquivalentsTable } from '../technical/GradeEquivalentsTable.tsx'
import { HindalcoSourceReferencesSection } from '../technical/HindalcoSourceReferencesSection.tsx'
import { MechanicalPropertiesTable } from '../technical/MechanicalPropertiesTable.tsx'
import { PhysicalPropertiesTable } from '../technical/PhysicalPropertiesTable.tsx'
import { ProductSpecificationsTable } from '../technical/ProductSpecificationsTable.tsx'
import { RelatedGradesSection } from '../technical/RelatedGradesSection.tsx'
import { TechnicalCharacteristicsSection } from '../technical/TechnicalCharacteristicsSection.tsx'
import { TechnicalFaqSection } from '../technical/TechnicalFaqSection.tsx'
import { TechnicalInformationNotice } from '../technical/TechnicalInformationNotice.tsx'
import { TechnicalVerificationNotice } from '../technical/TechnicalVerificationNotice.tsx'

export interface ProductFormPageTemplateProps {
  item: ResolvedGradeProduct
}

const PRODUCT_CATEGORY_LABELS: Record<string, string> = {
  tubular: 'Tubular',
  'flat-rolled': 'Flat Rolled',
  'long-products': 'Long Products',
  'piping-components': 'Piping Components',
  'formed-and-structural': 'Formed & Structural',
}

export function ProductFormPageTemplate({
  item,
}: ProductFormPageTemplateProps) {
  const { material, grade, productType, assignment } = item
  const site = getSiteConfig()
  const breadcrumbs = getCatalogueBreadcrumbs({
    materialSlug: material.slug,
    gradeSlug: grade.slug,
    productSlug: productType.slug,
  })

  const specProfile = getProductFormSpecProfile(productType.id)
  const tech = getProductFormTechnicalData(material, grade, productType)
  const visualSrc = getProductVisualPath(productType, assignment.image)
  const canonicalUrl = buildCanonicalUrl(item.href)
  const categoryLabel =
    PRODUCT_CATEGORY_LABELS[productType.category] ?? productType.category

  const related = getRelatedProductOfferings(
    material.slug,
    grade.slug,
    productType.slug,
    { maxSiblingForms: 3, maxRelatedGrades: 3 },
  )

  const pageTitle = `${grade.name} ${productType.name}`
  const formDescription = assignment.description ?? productType.description
  const applications =
    assignment.applicationsOverride && assignment.applicationsOverride.length > 0
      ? assignment.applicationsOverride
      : grade.applications

  const quoteHref = buildEnquiryUrl({
    materialSlug: material.slug,
    gradeSlug: grade.slug,
    productSlug: productType.slug,
  })
  const matchedCalculator = getCalculatorByProductTypeId(productType.id)
  const calculatorHref = matchedCalculator
    ? buildCalculatorUrl(matchedCalculator.slug, {
        materialSlug: material.slug,
        gradeSlug: grade.slug,
      })
    : null

  const gradeTech = tech?.gradeTechnical ?? null
  const alExt = tech?.aluminiumExtension ?? null
  const isAluminiumHindalco = Boolean(alExt)
  const primaryFormStd = tech
    ? getPrimaryFormStandard(tech.formStandards)
    : undefined

  const hasChemical =
    gradeTech?.chemicalComposition?.status === 'verified' &&
    gradeTech.chemicalComposition.elements.length > 0
  const hasMechanical = Boolean(
    tech && tech.applicableMechanicalSets.length > 0,
  )
  const hasPhysical =
    gradeTech?.physicalProperties?.status === 'verified' &&
    gradeTech.physicalProperties.properties.length > 0
  const showChemicalSection = hasChemical || Boolean(alExt?.chemicalNotice)
  const showMechanicalSection =
    hasMechanical ||
    Boolean(alExt?.dopMechanicalMatrix) ||
    Boolean(alExt?.mechanicalNotice)
  const showPhysicalSection =
    hasPhysical || Boolean(alExt?.physicalQualitative)
  const hasStandards = Boolean(tech && tech.formStandards.length > 0)
  const hasEquivalents = Boolean(gradeTech?.equivalents)

  const aeoBrief = buildProductFormAeoBrief({
    material,
    grade,
    productType,
    formTech: tech,
    supplyConditions:
      assignment.supplyConditions.length > 0
        ? assignment.supplyConditions
        : (tech?.supplyConditions ?? []),
  })

  return (
    <article>
      {/* 1. BREADCRUMBS */}
      <Breadcrumbs items={breadcrumbs} />

      {/* 2. PRODUCT HERO */}
      <header className="gmh-mat-hero">
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-mat-hero__grid">
            <div className="gmh-page-hero__top">
              <span className="gmh-eyebrow">
                <Link
                  to={buildMaterialUrl(material.slug)}
                  className="gmh-link gmh-link--muted"
                  style={{ color: 'inherit' }}
                >
                  {material.name}
                </Link>
                <span aria-hidden="true">·</span>
                <Link
                  to={buildGradeUrl(material.slug, grade.slug)}
                  className="gmh-link gmh-link--muted"
                  style={{ color: 'inherit' }}
                >
                  {grade.name}
                </Link>
              </span>

              <h1 className="gmh-h1">{pageTitle}</h1>

              <p className="gmh-text-lead">{formDescription}</p>

              <div
                className="gmh-page-hero__meta"
                aria-label={`${pageTitle} standard designations`}
              >
                {isAluminiumHindalco && (
                  <span className="gmh-badge gmh-badge--navy">
                    Hindalco Reference
                  </span>
                )}
                {gradeTech?.unsNumber && (
                  <span className="gmh-badge gmh-badge--navy">
                    {gradeTech.unsNumber}
                  </span>
                )}
                {primaryFormStd && (
                  <span className="gmh-badge gmh-badge--spec">
                    {primaryFormStd.code.split('(')[0].trim()}
                  </span>
                )}
                {gradeTech?.equivalents?.enNumber && (
                  <span className="gmh-badge gmh-badge--neutral">
                    {gradeTech.equivalents.enNumber.startsWith('EN ') ||
                    gradeTech.equivalents.enNumber.startsWith('AA ')
                      ? gradeTech.equivalents.enNumber
                      : `EN ${gradeTech.equivalents.enNumber}`}
                  </span>
                )}
                <span className="gmh-badge gmh-badge--neutral">
                  {categoryLabel}
                </span>
              </div>

              <div className="gmh-page-hero__actions">
                <a
                  href="#product-enquiry"
                  className="gmh-btn gmh-btn--primary gmh-btn--lg"
                >
                  <span>Request a Quote</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <Link
                  to={buildGradeUrl(material.slug, grade.slug)}
                  className="gmh-btn gmh-btn--inverse gmh-btn--lg"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Full {grade.name} Grade Overview</span>
                </Link>
              </div>
            </div>

            <figure className="gmh-mat-hero__visual">
              <img
                src={visualSrc}
                alt={`${pageTitle} in ${material.name.toLowerCase()} — industrial ${categoryLabel.toLowerCase()} supply`}
                className="gmh-mat-hero__img"
                width={800}
                height={540}
                fetchPriority="high"
                decoding="async"
              />
              <figcaption className="gmh-mat-hero__caption">
                <span>
                  {grade.name} · {productType.name}
                </span>
                <span className="gmh-code-spec">
                  {primaryFormStd
                    ? primaryFormStd.code.split('(')[0].trim()
                    : categoryLabel.toUpperCase()}
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="gmh-facts-bar" aria-label={`${pageTitle} summary`}>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Material &amp; Grade</span>
              <span className="gmh-facts-bar__value">
                {grade.name} ({material.name})
              </span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Product Form</span>
              <span className="gmh-facts-bar__value">{productType.name}</span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Governing Spec</span>
              <span className="gmh-facts-bar__value">
                {primaryFormStd
                  ? primaryFormStd.code.split('(')[0].trim()
                  : 'Confirmed on RFQ'}
              </span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Standards Indexed</span>
              <span className="gmh-facts-bar__value">
                {tech?.formStandards.length ?? 0}
              </span>
            </div>
          </div>

          <nav
            className="gmh-jump-links"
            aria-label={`${pageTitle} technical sections`}
          >
            <a href="#product-overview" className="gmh-jump-pill">
              Overview
            </a>
            {alExt && alExt.applicableTempers.length > 0 && (
              <a href="#aluminium-tempers" className="gmh-jump-pill">
                Tempers ({alExt.applicableTempers.length})
              </a>
            )}
            <a href="#product-specifications" className="gmh-jump-pill">
              {productType.name} Specifications
            </a>
            {showChemicalSection && (
              <a href="#chemical-composition" className="gmh-jump-pill">
                Chemical Composition
              </a>
            )}
            {showMechanicalSection && (
              <a href="#mechanical-properties" className="gmh-jump-pill">
                Mechanical Properties
              </a>
            )}
            {showPhysicalSection && (
              <a href="#physical-properties" className="gmh-jump-pill">
                Physical Properties
              </a>
            )}
            {hasStandards && (
              <a href="#product-standards" className="gmh-jump-pill">
                Standards
              </a>
            )}
            <a href="#product-applications" className="gmh-jump-pill">
              Applications
            </a>
            {alExt && alExt.comparisons.length > 0 && (
              <a href="#grade-comparisons" className="gmh-jump-pill">
                Grade Comparison
              </a>
            )}
            {tech && tech.faqs.length > 0 && (
              <a href="#technical-faqs" className="gmh-jump-pill">
                FAQs
              </a>
            )}
            {alExt && alExt.sources.length > 0 && (
              <a href="#hindalco-sources" className="gmh-jump-pill">
                Hindalco Sources
              </a>
            )}
            <a href="#product-enquiry" className="gmh-jump-pill">
              Request Quote
            </a>
          </nav>
        </div>
      </header>

      {/* 2b. AEO DIRECT-ANSWER SUMMARY */}
      <AeoQuickAnswer brief={aeoBrief} />

      {/* 3. PRODUCT OVERVIEW */}
      <section
        id="product-overview"
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-labelledby="product-overview-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-grid gmh-grid--sidebar">
            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">Product Overview</span>
              <h2 id="product-overview-heading" className="gmh-h2">
                {pageTitle} — Technical Supply Profile
              </h2>
              <div className="gmh-prose">
                <p>{formDescription}</p>
                <p>{gradeTech?.profile?.overview ?? grade.description}</p>
                <p>{specProfile.enquiryGuidance}</p>
              </div>
            </div>

            <aside className="gmh-mat-overview-card">
              <h3 className="gmh-h4">Quick Specification Reference</h3>
              <dl className="gmh-mat-overview-list">
                <div className="gmh-mat-overview-row">
                  <dt>Material Grade</dt>
                  <dd>{grade.name}</dd>
                </div>
                {gradeTech?.unsNumber && (
                  <div className="gmh-mat-overview-row">
                    <dt>UNS Number</dt>
                    <dd className="gmh-code-spec">{gradeTech.unsNumber}</dd>
                  </div>
                )}
                <div className="gmh-mat-overview-row">
                  <dt>Product Form</dt>
                  <dd>{productType.name}</dd>
                </div>
                {primaryFormStd && (
                  <div className="gmh-mat-overview-row">
                    <dt>Primary Standard</dt>
                    <dd className="gmh-code-spec">
                      {primaryFormStd.code.split('(')[0].trim()}
                    </dd>
                  </div>
                )}
                <div className="gmh-mat-overview-row">
                  <dt>
                    {isAluminiumHindalco
                      ? 'Technical Reference'
                      : 'Documentation'}
                  </dt>
                  <dd>
                    {isAluminiumHindalco
                      ? 'Hindalco (Exclusive)'
                      : 'EN 10204 3.1 MTC on Order'}
                  </dd>
                </div>
              </dl>

              <div
                className="gmh-stack gmh-stack--sm"
                style={{
                  paddingTop: 'var(--space-3)',
                  borderTop: '1px solid var(--color-border-subtle)',
                }}
              >
                {calculatorHref && (
                  <Link
                    to={calculatorHref}
                    className="gmh-btn gmh-btn--primary gmh-btn--sm gmh-btn--block"
                  >
                    <Calculator size={14} aria-hidden="true" />
                    <span>Calculate {productType.singularName} Weight</span>
                  </Link>
                )}
                <Link
                  to={buildGradeUrl(material.slug, grade.slug)}
                  className="gmh-btn gmh-btn--secondary gmh-btn--sm gmh-btn--block"
                >
                  All {grade.name} Product Forms
                </Link>
                <Link
                  to={buildMaterialUrl(material.slug)}
                  className="gmh-btn gmh-btn--outline gmh-btn--sm gmh-btn--block"
                >
                  All {material.name} Grades
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3b. ALUMINIUM TEMPER DESIGNATIONS FOR THIS GRADE & FORM */}
      {alExt && alExt.applicableTempers.length > 0 && (
        <section
          id="aluminium-tempers"
          className="gmh-section gmh-section--bordered-bottom"
          aria-labelledby="form-tempers-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div className="gmh-section-head" style={{ marginBottom: 0 }}>
              <span className="gmh-eyebrow">Aluminium Tempers</span>
              <h2 id="form-tempers-heading" className="gmh-section-head__title">
                {pageTitle} — Applicable Temper Designations
              </h2>
              <p className="gmh-section-head__lead">
                Hindalco-documented temper designations applicable specifically
                to {pageTitle}.
              </p>
            </div>

            <AluminiumTemperSection
              subjectName={pageTitle}
              tempers={alExt.applicableTempers}
            />
          </div>
        </section>
      )}

      {/* 4. PRODUCT-SPECIFIC TECHNICAL SPECIFICATIONS */}
      {tech && (
        <section
          id="product-specifications"
          className="gmh-section"
          aria-labelledby="product-specs-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div className="gmh-section-head" style={{ marginBottom: 0 }}>
              <span className="gmh-eyebrow">
                {productType.name} Technical Specifications
              </span>
              <h2
                id="product-specs-heading"
                className="gmh-section-head__title"
              >
                {pageTitle} Specifications &amp; Classifications
              </h2>
              <p className="gmh-section-head__lead">
                Technical parameters, classifications, supply conditions,
                surface finishes, and inspection options tailored specifically
                to {productType.name.toLowerCase()} in {grade.name}.
              </p>
            </div>

            <ProductSpecificationsTable
              pageTitle={pageTitle}
              productTypeName={productType.name}
              technicalOverview={tech.formSpec.technicalOverview}
              parameters={tech.specificationParameters}
              classifications={tech.formSpec.productClassifications}
              supplyConditions={tech.supplyConditions}
              surfaceFinishes={tech.surfaceFinishes}
              testingAndInspection={tech.formSpec.testingAndInspection}
              packagingAndSupply={tech.formSpec.packagingAndSupply}
            />
          </div>
        </section>
      )}

      {/* 5. CHEMICAL COMPOSITION (REUSED FROM CENTRAL GRADE DATABASE) */}
      {showChemicalSection && (
        <section
          id="chemical-composition"
          className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
          aria-labelledby="form-chem-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div className="gmh-section-head" style={{ marginBottom: 0 }}>
              <span className="gmh-eyebrow">Grade Chemistry</span>
              <h2 id="form-chem-heading" className="gmh-section-head__title">
                {pageTitle} — Chemical Composition ({grade.name})
              </h2>
              <p className="gmh-section-head__lead">
                {isAluminiumHindalco
                  ? `Chemical composition verification status for ${grade.name} under Global Metal Hub’s exclusive Hindalco technical reference policy.`
                  : `Verified elemental composition requirements (% by weight) for ${grade.name}${gradeTech?.unsNumber ? ` (${gradeTech.unsNumber})` : ''}.`}
              </p>
            </div>

            {hasChemical && gradeTech?.chemicalComposition ? (
              <ChemicalCompositionTable
                gradeName={grade.name}
                composition={gradeTech.chemicalComposition}
              />
            ) : (
              alExt?.chemicalNotice && (
                <TechnicalVerificationNotice
                  notice={alExt.chemicalNotice}
                  quoteHref={quoteHref}
                />
              )
            )}
          </div>
        </section>
      )}

      {/* 6. MECHANICAL PROPERTIES (STRICTLY FORM-MATCHED) */}
      {showMechanicalSection && (
        <section
          id="mechanical-properties"
          className="gmh-section"
          aria-labelledby="form-mech-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div className="gmh-section-head" style={{ marginBottom: 0 }}>
              <span className="gmh-eyebrow">
                {productType.name} Strength &amp; Ductility
              </span>
              <h2 id="form-mech-heading" className="gmh-section-head__title">
                {pageTitle} Mechanical Properties
              </h2>
              <p className="gmh-section-head__lead">
                {isAluminiumHindalco
                  ? `Mechanical data for ${pageTitle} matched strictly to official Hindalco documentation for this product form (flat-rolled DoP values are never copied onto extruded forms).`
                  : `Mechanical requirements matched strictly to ${productType.name.toLowerCase()} specifications for ${grade.name} rather than copying generic plate or bar limits.`}
              </p>
            </div>

            {hasMechanical && tech && (
              <MechanicalPropertiesTable
                subjectName={pageTitle}
                sets={tech.applicableMechanicalSets}
              />
            )}

            {alExt?.dopMechanicalMatrix && (
              <AluminiumDopMatrixTable
                subjectName={pageTitle}
                matrix={alExt.dopMechanicalMatrix}
              />
            )}

            {!hasMechanical && !alExt?.dopMechanicalMatrix && alExt?.mechanicalNotice && (
              <TechnicalVerificationNotice
                notice={alExt.mechanicalNotice}
                quoteHref={quoteHref}
              />
            )}
          </div>
        </section>
      )}

      {/* 7. PHYSICAL & TECHNICAL PROPERTIES */}
      {showPhysicalSection && (
        <section
          id="physical-properties"
          className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
          aria-labelledby="form-phys-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div className="gmh-section-head" style={{ marginBottom: 0 }}>
              <span className="gmh-eyebrow">Physical &amp; Thermal Data</span>
              <h2 id="form-phys-heading" className="gmh-section-head__title">
                {grade.name} Physical &amp; Corrosion Properties
              </h2>
              <p className="gmh-section-head__lead">
                {isAluminiumHindalco
                  ? `Hindalco-documented qualitative physical, corrosion, and thermal/electrical attributes for ${grade.name}, with transparent TDS verification status for numerical constants.`
                  : 'Indicative engineering reference data for density, melting range, thermal conductivity, electrical resistivity, elastic modulus, thermal expansion, and environmental performance.'}
              </p>
            </div>

            {hasPhysical && gradeTech?.physicalProperties ? (
              <PhysicalPropertiesTable
                gradeName={grade.name}
                physical={gradeTech.physicalProperties}
              />
            ) : (
              alExt?.physicalQualitative && (
                <AluminiumPhysicalQualitativeSection
                  gradeName={grade.name}
                  profile={alExt.physicalQualitative}
                  quoteHref={quoteHref}
                />
              )
            )}
          </div>
        </section>
      )}

      {/* 8. APPLICABLE INTERNATIONAL STANDARDS (STRICTLY FORM-SCOPED) & EQUIVALENTS */}
      {(hasStandards || hasEquivalents) && (
        <section
          id="product-standards"
          className="gmh-section"
          aria-labelledby="standards-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            {hasStandards && tech && (
              <div className="gmh-stack gmh-stack--lg">
                <div className="gmh-section-head" style={{ marginBottom: 0 }}>
                  <span className="gmh-eyebrow">
                    Standards &amp; Compliance
                  </span>
                  <h2 id="standards-heading" className="gmh-section-head__title">
                    Applicable International Standards for {pageTitle}
                  </h2>
                  <p className="gmh-section-head__lead">
                    Verified standards strictly applicable to {pageTitle},
                    separated by Material, Product, Dimensional, and Testing
                    categories.
                  </p>
                </div>

                <ApplicableStandardsSection
                  subjectName={pageTitle}
                  standards={tech.formStandards}
                />
              </div>
            )}

            {hasEquivalents && gradeTech?.equivalents && (
              <div id="grade-equivalents" className="gmh-stack gmh-stack--md">
                <h2 className="gmh-h3">
                  {grade.name} International Grade Equivalents
                </h2>
                <GradeEquivalentsTable
                  gradeName={grade.name}
                  equivalents={gradeTech.equivalents}
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* 9. KEY CHARACTERISTICS, HEAT TREATMENT & WELDING CONSIDERATIONS */}
      {gradeTech?.profile && (
        <section
          id="material-characteristics"
          className="gmh-section gmh-section--gold-soft"
          aria-labelledby="form-char-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div className="gmh-section-head" style={{ marginBottom: 0 }}>
              <span className="gmh-eyebrow">
                Engineering Selection &amp; Fabrication
              </span>
              <h2 id="form-char-heading" className="gmh-section-head__title">
                {grade.name} Characteristics, Heat Treatment &amp; Welding
              </h2>
              <p className="gmh-section-head__lead">
                Key metallurgical advantages, design limitations, heat
                treatment, and welding considerations relevant when fabricating{' '}
                {pageTitle}.
              </p>
            </div>

            <TechnicalCharacteristicsSection
              gradeName={grade.name}
              profile={gradeTech.profile}
              compact
            />
          </div>
        </section>
      )}

      {/* 10. INDUSTRIAL APPLICATIONS */}
      <section
        id="product-applications"
        className="gmh-section"
        aria-labelledby="form-apps-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-section-head" style={{ marginBottom: 0 }}>
            <span className="gmh-eyebrow">Applications &amp; Industries</span>
            <h2 id="form-apps-heading" className="gmh-section-head__title">
              Industrial Applications of {pageTitle}
            </h2>
            <p className="gmh-section-head__lead">
              How {pageTitle} are deployed across process industries based on
              the alloy properties of {grade.name} and the geometry of{' '}
              {productType.name.toLowerCase()}.
            </p>
          </div>

          <ApplicationsSection
            subjectName={pageTitle}
            formApplicationGuidance={tech?.formSpec.formApplicationGuidance}
            applicationDetails={gradeTech?.profile?.applicationDetails}
            applications={applications}
            industries={grade.industries}
          />
        </div>
      </section>

      {/* 10b. ALUMINIUM GRADE COMPARISON (HINDALCO REFERENCE) */}
      {alExt && alExt.comparisons.length > 0 && (
        <AluminiumGradeComparisonSection
          comparisons={alExt.comparisons}
          headingId="form-al-comparisons-heading"
          title={`${grade.name} Grade Comparisons (Hindalco Reference)`}
        />
      )}

      {/* 11. RELATED PRODUCT FORMS & RELATED GRADES */}
      <RelatedGradesSection
        headingId="related-products-heading"
        eyebrow="Related Products & Grades"
        title={`Explore Related ${grade.name} Forms & ${productType.name} Grades`}
        lead={`Navigate directly to other assigned product forms in ${grade.name} or compare ${productType.name.toLowerCase()} in closely related grades.`}
        viewAllHref={buildGradeUrl(material.slug, grade.slug)}
        viewAllLabel={`All ${grade.name} Products`}
        sameGradeOtherForms={related.sameGradeOtherForms}
        relatedGradesSameForm={related.relatedGradesSameForm}
        gradeName={grade.name}
        productTypeName={productType.name}
      />

      {/* 12. TECHNICAL FAQS */}
      {tech && tech.faqs.length > 0 && (
        <TechnicalFaqSection
          headingId="form-faqs-heading"
          subjectName={pageTitle}
          faqs={tech.faqs}
        />
      )}

      {/* 12b. OFFICIAL HINDALCO SOURCE REFERENCES (ALUMINIUM ONLY) */}
      {alExt && alExt.sources.length > 0 && (
        <HindalcoSourceReferencesSection
          subjectName={pageTitle}
          sources={alExt.sources}
        />
      )}

      {/* 13. TECHNICAL INFORMATION NOTICE */}
      <TechnicalInformationNotice
        subjectName={pageTitle}
        quoteHref={quoteHref}
        isAluminiumHindalco={isAluminiumHindalco}
      />

      {/* 14. INLINE AUTO-PREFILLED PRODUCT ENQUIRY SECTION */}
      <section
        id="product-enquiry"
        className="gmh-section"
        aria-labelledby="product-enquiry-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-enquiry-layout">
            <EnquiryForm
              key={item.href}
              idPrefix="product-rfq"
              headingId="product-enquiry-heading"
              eyebrow="Direct Product Quotation"
              heading={`Request a Quote for ${pageTitle}`}
              intro={`Material (${material.name}), Grade (${grade.name}), Product Form (${productType.name}), and this product URL are prefilled automatically and remain editable below.`}
              initialMaterialSlug={material.slug}
              initialGradeSlug={grade.slug}
              initialProductSlug={productType.slug}
              productPageUrl={canonicalUrl}
            />

            <aside
              className="gmh-stack gmh-stack--md"
              aria-label="Direct sales desk contact"
            >
              <div className="gmh-mat-overview-card">
                <span className="gmh-eyebrow">Direct Sales Desk</span>
                <h3 className="gmh-h3">Need Immediate Assistance?</h3>
                <p className="gmh-text-sm">
                  For project bills of materials or multi-line packages covering{' '}
                  {pageTitle}, reach our commercial team directly:
                </p>

                <dl className="gmh-mat-overview-list">
                  <div className="gmh-mat-overview-row">
                    <dt>Sales Email</dt>
                    <dd>
                      <a
                        href={`mailto:${site.contact.salesEmail}?subject=${encodeURIComponent(`RFQ — ${pageTitle}`)}`}
                        className="gmh-link gmh-code-spec"
                      >
                        {site.contact.salesEmail}
                      </a>
                    </dd>
                  </div>
                  <div className="gmh-mat-overview-row">
                    <dt>Phone / Trade Desk</dt>
                    <dd>
                      <a
                        href={site.contact.phoneHref}
                        className="gmh-link gmh-code-spec"
                      >
                        {site.contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div className="gmh-mat-overview-row">
                    <dt>Registered GSTIN</dt>
                    <dd className="gmh-code-spec">{site.contact.gstin}</dd>
                  </div>
                </dl>

                <div className="gmh-stack gmh-stack--sm">
                  <a
                    href={`mailto:${site.contact.salesEmail}?subject=${encodeURIComponent(`RFQ — ${pageTitle}`)}`}
                    className="gmh-btn gmh-btn--primary gmh-btn--block"
                  >
                    <Mail size={15} aria-hidden="true" />
                    <span>Email {site.contact.salesEmail}</span>
                  </a>
                  <a
                    href={site.contact.phoneHref}
                    className="gmh-btn gmh-btn--secondary gmh-btn--block"
                  >
                    <Phone size={15} aria-hidden="true" />
                    <span>Call {site.contact.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="gmh-card gmh-card--subtle gmh-stack gmh-stack--sm">
                <h3 className="gmh-h4">Helpful Details for {productType.name}</h3>
                <p className="gmh-text-sm">{specProfile.enquiryGuidance}</p>
                <div className="gmh-stack gmh-stack--xs">
                  <Link to={quoteHref} className="gmh-link gmh-link--arrow">
                    <span>Open Dedicated Quote Page</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link
                    to="/technical-resources"
                    className="gmh-link gmh-link--arrow"
                  >
                    <span>Standards &amp; Dimension References</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link to="/quality" className="gmh-link gmh-link--arrow">
                    <span>Quality &amp; MTC Documentation</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link
                    to="/coating-and-surface-treatments"
                    className="gmh-link gmh-link--arrow"
                  >
                    <span>Coating &amp; Surface Treatments</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </article>
  )
}
