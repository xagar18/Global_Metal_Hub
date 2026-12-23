import { ArrowRight, Download } from 'lucide-react'
import { Link } from 'react-router'
import {
  buildEnquiryUrl,
  buildMaterialUrl,
  getCatalogueBreadcrumbs,
  getGradeProducts,
  getMaterialVisualPath,
  getRelatedGrades,
} from '../../lib/catalog/queries.ts'
import { getGradeTechnicalData } from '../../lib/technical/index.ts'
import type { MaterialCategory, MaterialGrade } from '../../types/catalog.ts'
import { Breadcrumbs } from '../catalog/Breadcrumbs.tsx'
import { EnquiryCTA } from '../catalog/EnquiryCTA.tsx'
import { ProductFormCard } from '../catalog/ProductFormCard.tsx'
import { ApplicableStandardsSection } from '../technical/ApplicableStandardsSection.tsx'
import { ApplicationsSection } from '../technical/ApplicationsSection.tsx'
import { ChemicalCompositionTable } from '../technical/ChemicalCompositionTable.tsx'
import { GradeEquivalentsTable } from '../technical/GradeEquivalentsTable.tsx'
import { MechanicalPropertiesTable } from '../technical/MechanicalPropertiesTable.tsx'
import { PhysicalPropertiesTable } from '../technical/PhysicalPropertiesTable.tsx'
import { RelatedGradesSection } from '../technical/RelatedGradesSection.tsx'
import { TechnicalCharacteristicsSection } from '../technical/TechnicalCharacteristicsSection.tsx'
import { TechnicalFaqSection } from '../technical/TechnicalFaqSection.tsx'
import { TechnicalInformationNotice } from '../technical/TechnicalInformationNotice.tsx'

export interface GradePageTemplateProps {
  material: MaterialCategory
  grade: MaterialGrade
}

export function GradePageTemplate({ material, grade }: GradePageTemplateProps) {
  const breadcrumbs = getCatalogueBreadcrumbs({
    materialSlug: material.slug,
    gradeSlug: grade.slug,
  })
  const assignedProducts = getGradeProducts(material.slug, grade.slug)
  const relatedGrades = getRelatedGrades(grade.id)
  const visualSrc = getMaterialVisualPath(material.category)
  const tech = getGradeTechnicalData(material, grade)

  const quoteHref = buildEnquiryUrl({
    materialSlug: material.slug,
    gradeSlug: grade.slug,
  })

  const hasChemical =
    tech.chemicalComposition?.status === 'verified' &&
    tech.chemicalComposition.elements.length > 0
  const hasMechanical =
    tech.mechanicalProperties?.status === 'verified' &&
    tech.mechanicalProperties.sets.length > 0
  const hasPhysical =
    tech.physicalProperties?.status === 'verified' &&
    tech.physicalProperties.properties.length > 0
  const hasStandards = tech.standards.length > 0
  const hasEquivalents = Boolean(tech.equivalents)

  const primaryStd = tech.standards.find(
    (s) => s.category === 'material' || s.category === 'product',
  )

  return (
    <article>
      {/* 1. BREADCRUMBS */}
      <Breadcrumbs items={breadcrumbs} />

      {/* 2. GRADE HERO */}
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
                {tech.unsNumber && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{tech.unsNumber}</span>
                  </>
                )}
              </span>

              <h1 className="gmh-h1">
                {grade.name} Products &amp; Technical Specifications
              </h1>

              <p className="gmh-text-lead">{grade.shortDescription}</p>

              <div
                className="gmh-page-hero__meta"
                aria-label="Material designations and governing standard"
              >
                {tech.unsNumber && (
                  <span className="gmh-badge gmh-badge--navy">
                    {tech.unsNumber}
                  </span>
                )}
                {tech.equivalents?.enNumber && (
                  <span className="gmh-badge gmh-badge--spec">
                    EN {tech.equivalents.enNumber}
                  </span>
                )}
                {primaryStd && (
                  <span className="gmh-badge gmh-badge--spec">
                    {primaryStd.code.split('(')[0].trim()}
                  </span>
                )}
                {grade.commonAliases.slice(0, 2).map((alias) => (
                  <span key={alias} className="gmh-badge gmh-badge--neutral">
                    {alias}
                  </span>
                ))}
              </div>

              <div className="gmh-page-hero__actions">
                <Link
                  to={quoteHref}
                  className="gmh-btn gmh-btn--accent gmh-btn--lg"
                >
                  <span>Request a Quote</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>

                <a
                  href="#available-product-forms"
                  className="gmh-btn gmh-btn--primary gmh-btn--lg"
                >
                  <span>
                    Available Product Forms ({assignedProducts.length})
                  </span>
                </a>

                {grade.technicalDatasheetUrl && (
                  <a
                    href={grade.technicalDatasheetUrl}
                    download
                    className="gmh-btn gmh-btn--secondary gmh-btn--lg"
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>Download Datasheet</span>
                  </a>
                )}
              </div>
            </div>

            <figure className="gmh-mat-hero__visual">
              <img
                src={visualSrc}
                alt={`${grade.name} ${material.name.toLowerCase()} industrial metal products across assigned tubular, flat-rolled, bar, and piping forms`}
                className="gmh-mat-hero__img"
                width={800}
                height={540}
                fetchPriority="high"
                decoding="async"
              />
              <figcaption className="gmh-mat-hero__caption">
                <span>
                  {material.name} · {grade.name}
                  {tech.unsNumber ? ` (${tech.unsNumber})` : ''}
                </span>
                <span className="gmh-code-spec">
                  {assignedProducts.length}{' '}
                  {assignedProducts.length === 1 ? 'FORM' : 'FORMS'}
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="gmh-facts-bar" aria-label={`${grade.name} summary`}>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Material Category</span>
              <span className="gmh-facts-bar__value">{material.name}</span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Grade / UNS</span>
              <span className="gmh-facts-bar__value">
                {grade.name}
                {tech.equivalents?.uns ? ` (${tech.equivalents.uns})` : ''}
              </span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Assigned Forms</span>
              <span className="gmh-facts-bar__value">
                {assignedProducts.length}
              </span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Standards Indexed</span>
              <span className="gmh-facts-bar__value">
                {tech.standards.length}
              </span>
            </div>
          </div>

          <nav
            className="gmh-jump-links"
            aria-label={`${grade.name} technical sections`}
          >
            <a href="#overview" className="gmh-jump-pill">
              Overview
            </a>
            <a href="#characteristics" className="gmh-jump-pill">
              Characteristics
            </a>
            <a href="#available-product-forms" className="gmh-jump-pill">
              Product Forms ({assignedProducts.length})
            </a>
            {hasChemical && (
              <a href="#chemical-composition" className="gmh-jump-pill">
                Chemical Composition
              </a>
            )}
            {hasMechanical && (
              <a href="#mechanical-properties" className="gmh-jump-pill">
                Mechanical Properties
              </a>
            )}
            {hasPhysical && (
              <a href="#physical-properties" className="gmh-jump-pill">
                Physical Properties
              </a>
            )}
            {hasStandards && (
              <a href="#applicable-standards" className="gmh-jump-pill">
                Standards
              </a>
            )}
            {hasEquivalents && (
              <a href="#grade-equivalents" className="gmh-jump-pill">
                Equivalents
              </a>
            )}
            <a href="#industrial-applications" className="gmh-jump-pill">
              Applications
            </a>
            {tech.faqs.length > 0 && (
              <a href="#technical-faqs" className="gmh-jump-pill">
                FAQs
              </a>
            )}
          </nav>
        </div>
      </header>

      {/* 3. MATERIAL OVERVIEW */}
      <section
        id="overview"
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-labelledby="overview-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-grid gmh-grid--sidebar">
            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">Material Overview</span>
              <h2 id="overview-heading" className="gmh-h2">
                {grade.name} Technical Profile &amp; Supply Scope
              </h2>
              <div className="gmh-prose">
                <p>{tech.profile?.overview ?? grade.description}</p>
                <p>
                  Catalogued under{' '}
                  <Link
                    to={buildMaterialUrl(material.slug)}
                    className="gmh-link"
                  >
                    {material.name}
                  </Link>
                  , {grade.name} is supplied by Global Metal Hub across{' '}
                  {assignedProducts.length} distinct industrial product{' '}
                  {assignedProducts.length === 1 ? 'form' : 'forms'} serving{' '}
                  {grade.industries.join(', ')} requirements.
                </p>
              </div>
            </div>

            <aside className="gmh-mat-overview-card">
              <h3 className="gmh-h4">Quick Technical Summary</h3>
              <dl className="gmh-mat-overview-list">
                <div className="gmh-mat-overview-row">
                  <dt>Grade</dt>
                  <dd>{grade.name}</dd>
                </div>
                {tech.unsNumber && (
                  <div className="gmh-mat-overview-row">
                    <dt>UNS Designation</dt>
                    <dd className="gmh-code-spec">{tech.unsNumber}</dd>
                  </div>
                )}
                {tech.equivalents?.enNumber && (
                  <div className="gmh-mat-overview-row">
                    <dt>EN Reference</dt>
                    <dd className="gmh-code-spec">
                      {tech.equivalents.enNumber}
                    </dd>
                  </div>
                )}
                <div className="gmh-mat-overview-row">
                  <dt>Product Forms</dt>
                  <dd className="gmh-tabular">{assignedProducts.length}</dd>
                </div>
                <div className="gmh-mat-overview-row">
                  <dt>Certification</dt>
                  <dd>EN 10204 3.1 MTC on Order</dd>
                </div>
              </dl>
              <Link
                to={buildMaterialUrl(material.slug)}
                className="gmh-btn gmh-btn--secondary gmh-btn--sm gmh-btn--block"
              >
                View All {material.name} Grades
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. KEY CHARACTERISTICS, ADVANTAGES, LIMITATIONS, HEAT TREATMENT & FABRICATION */}
      {tech.profile && (
        <section
          id="characteristics"
          className="gmh-section"
          aria-labelledby="characteristics-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div className="gmh-section-head" style={{ marginBottom: 0 }}>
              <span className="gmh-eyebrow">
                Metallurgical Characteristics &amp; Fabrication
              </span>
              <h2
                id="characteristics-heading"
                className="gmh-section-head__title"
              >
                {grade.name} Key Characteristics, Heat Treatment &amp; Supply
              </h2>
              <p className="gmh-section-head__lead">
                Core engineering attributes, practical selection considerations,
                heat treatment, welding, surface finishes, and inspection
                coordination for {grade.name}.
              </p>
            </div>

            <TechnicalCharacteristicsSection
              gradeName={grade.name}
              profile={tech.profile}
            />
          </div>
        </section>
      )}

      {/* 5. AVAILABLE PRODUCT FORMS IN THIS GRADE */}
      <section
        id="available-product-forms"
        className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
        aria-labelledby="product-forms-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">Level 3 — Product Forms</span>
              <h2 id="product-forms-heading" className="gmh-section-head__title">
                Available Product Forms in {grade.name}
              </h2>
              <p className="gmh-section-head__lead">
                Open any product form below for form-specific dimensional
                standards, mechanical requirements, classifications, and an
                auto-prefilled RFQ form.
              </p>
            </div>
            <span className="gmh-badge gmh-badge--navy">
              {assignedProducts.length}{' '}
              {assignedProducts.length === 1 ? 'Product Form' : 'Product Forms'}
            </span>
          </div>

          <div className="gmh-grid gmh-grid--cols-3">
            {assignedProducts.map((item) => (
              <ProductFormCard key={item.productType.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. CHEMICAL COMPOSITION */}
      {hasChemical && tech.chemicalComposition && (
        <section
          id="chemical-composition"
          className="gmh-section"
          aria-labelledby="chem-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div className="gmh-section-head" style={{ marginBottom: 0 }}>
              <span className="gmh-eyebrow">Material Chemistry</span>
              <h2 id="chem-heading" className="gmh-section-head__title">
                {grade.name} Chemical Composition
              </h2>
              <p className="gmh-section-head__lead">
                Verified elemental limits (% by weight) per governing material
                specification. Heat-specific chemical analysis is certified on
                order Mill Test Certificates.
              </p>
            </div>

            <ChemicalCompositionTable
              gradeName={grade.name}
              composition={tech.chemicalComposition}
            />
          </div>
        </section>
      )}

      {/* 7. MECHANICAL PROPERTIES (PRODUCT-FORM SPECIFIC) */}
      {hasMechanical && tech.mechanicalProperties && (
        <section
          id="mechanical-properties"
          className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
          aria-labelledby="mech-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div className="gmh-section-head" style={{ marginBottom: 0 }}>
              <span className="gmh-eyebrow">Strength &amp; Ductility</span>
              <h2 id="mech-heading" className="gmh-section-head__title">
                {grade.name} Mechanical Properties by Product Form
              </h2>
              <p className="gmh-section-head__lead">
                Mechanical requirements vary across plates, pipes, tubes, bars,
                fittings, and forged flanges depending on governing ASTM/EN
                standards and heat-treatment condition.
              </p>
            </div>

            <MechanicalPropertiesTable
              subjectName={grade.name}
              sets={tech.mechanicalProperties.sets}
            />
          </div>
        </section>
      )}

      {/* 8. PHYSICAL & TECHNICAL PROPERTIES */}
      {hasPhysical && tech.physicalProperties && (
        <section
          id="physical-properties"
          className="gmh-section"
          aria-labelledby="phys-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div className="gmh-section-head" style={{ marginBottom: 0 }}>
              <span className="gmh-eyebrow">Physical &amp; Thermal Data</span>
              <h2 id="phys-heading" className="gmh-section-head__title">
                {grade.name} Physical &amp; Technical Properties
              </h2>
              <p className="gmh-section-head__lead">
                Typical engineering reference data for density, melting range,
                thermal conductivity, electrical resistivity, elastic modulus,
                thermal expansion, and environmental characteristics.
              </p>
            </div>

            <PhysicalPropertiesTable
              gradeName={grade.name}
              physical={tech.physicalProperties}
            />
          </div>
        </section>
      )}

      {/* 9. APPLICABLE INTERNATIONAL STANDARDS & EQUIVALENTS */}
      {(hasStandards || hasEquivalents) && (
        <section
          id="applicable-standards"
          className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
          aria-labelledby="standards-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            {hasStandards && (
              <div className="gmh-stack gmh-stack--lg">
                <div className="gmh-section-head" style={{ marginBottom: 0 }}>
                  <span className="gmh-eyebrow">
                    Standards &amp; Specifications
                  </span>
                  <h2
                    id="standards-heading"
                    className="gmh-section-head__title"
                  >
                    {grade.name} Applicable International Standards
                  </h2>
                  <p className="gmh-section-head__lead">
                    Verified standards organized into Material, Product,
                    Dimensional, and Testing &amp; Inspection specifications.
                  </p>
                </div>

                <ApplicableStandardsSection
                  subjectName={grade.name}
                  standards={tech.standards}
                />
              </div>
            )}

            {hasEquivalents && tech.equivalents && (
              <div id="grade-equivalents" className="gmh-stack gmh-stack--md">
                <div className="gmh-section-head" style={{ marginBottom: 0 }}>
                  <span className="gmh-eyebrow">Global Cross-Reference</span>
                  <h2 className="gmh-section-head__title">
                    {grade.name} Equivalent Material Grades
                  </h2>
                </div>

                <GradeEquivalentsTable
                  gradeName={grade.name}
                  equivalents={tech.equivalents}
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* 10. APPLICATIONS & INDUSTRIES */}
      <section
        id="industrial-applications"
        className="gmh-section"
        aria-labelledby="apps-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-section-head" style={{ marginBottom: 0 }}>
            <span className="gmh-eyebrow">Industrial Suitability</span>
            <h2 id="apps-heading" className="gmh-section-head__title">
              Applications &amp; Industries for {grade.name}
            </h2>
            <p className="gmh-section-head__lead">
              Practical industrial uses aligned with the metallurgical,
              mechanical, and corrosion profile of {grade.name}.
            </p>
          </div>

          <ApplicationsSection
            subjectName={grade.name}
            applicationDetails={tech.profile?.applicationDetails}
            applications={grade.applications}
            industries={grade.industries}
          />
        </div>
      </section>

      {/* 11. RELATED MATERIAL GRADES */}
      <RelatedGradesSection
        headingId="related-grades-heading"
        eyebrow="Complementary Alloys"
        title="Related Material Grades"
        lead={`Compare alternative and complementary grades connected to ${grade.name} in the Global Metal Hub database.`}
        viewAllHref={buildMaterialUrl(material.slug)}
        viewAllLabel={`All ${material.name} Grades`}
        relatedGrades={relatedGrades}
      />

      {/* 12. TECHNICAL FAQS */}
      <TechnicalFaqSection
        headingId="grade-faqs-heading"
        subjectName={grade.name}
        faqs={tech.faqs}
      />

      {/* 13. TECHNICAL INFORMATION NOTICE */}
      <TechnicalInformationNotice
        subjectName={grade.name}
        quoteHref={quoteHref}
      />

      {/* 14. REQUEST A QUOTE CTA */}
      <EnquiryCTA
        subjectContext={`${grade.name} (${material.name})`}
        title={`Looking for ${grade.name} Products?`}
        description="Share your required product form, dimensions, thickness or schedule, governing standard, and quantity. Our sales desk will respond promptly."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo={quoteHref}
        variant="navy"
      />
    </article>
  )
}
