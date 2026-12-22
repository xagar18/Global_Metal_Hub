import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  FileCheck2,
} from 'lucide-react'
import { Link } from 'react-router'
import {
  buildEnquiryUrl,
  buildMaterialUrl,
  getCatalogueBreadcrumbs,
  getGradeProducts,
  getMaterialVisualPath,
  getRelatedGrades,
  getRelatedTechnicalResourcesForGrade,
} from '../../lib/catalog/queries.ts'
import type { MaterialCategory, MaterialGrade } from '../../types/catalog.ts'
import { Breadcrumbs } from '../catalog/Breadcrumbs.tsx'
import { ChemicalCompositionTable } from '../catalog/ChemicalCompositionTable.tsx'
import { EnquiryCTA } from '../catalog/EnquiryCTA.tsx'
import { GradeCard } from '../catalog/GradeCard.tsx'
import { MechanicalPropertiesTable } from '../catalog/MechanicalPropertiesTable.tsx'
import { ProductFormCard } from '../catalog/ProductFormCard.tsx'
import { TechnicalSpecificationTable } from '../catalog/TechnicalSpecificationTable.tsx'
import type { TechnicalSpecRow } from '../catalog/TechnicalSpecificationTable.tsx'

export interface GradePageTemplateProps {
  material: MaterialCategory
  grade: MaterialGrade
}

function formatRange(
  min: number | null,
  max: number | null,
  typical: number | null,
): string {
  if (min !== null && max !== null) return `${min} – ${max}`
  if (min !== null) return `≥ ${min}`
  if (max !== null) return `≤ ${max}`
  if (typical !== null) return String(typical)
  return '—'
}

export function GradePageTemplate({ material, grade }: GradePageTemplateProps) {
  const breadcrumbs = getCatalogueBreadcrumbs({
    materialSlug: material.slug,
    gradeSlug: grade.slug,
  })
  const assignedProducts = getGradeProducts(material.slug, grade.slug)
  const relatedGrades = getRelatedGrades(grade.id)
  const relatedResources = getRelatedTechnicalResourcesForGrade(grade.id)
  const visualSrc = getMaterialVisualPath(material.category)

  const quoteHref = buildEnquiryUrl({
    materialSlug: material.slug,
    gradeSlug: grade.slug,
  })
  const mtcRequestHref = buildEnquiryUrl({
    materialSlug: material.slug,
    gradeSlug: grade.slug,
    topic: 'MTC',
  })

  const hasVerifiedChemical =
    grade.chemicalComposition.status === 'verified' &&
    grade.chemicalComposition.elements.length > 0
  const hasVerifiedMechanical =
    grade.mechanicalProperties.status === 'verified' &&
    grade.mechanicalProperties.properties.length > 0
  const hasVerifiedPhysical =
    grade.physicalProperties.status === 'verified' &&
    grade.physicalProperties.properties.length > 0
  const hasVerifiedStandards = grade.applicableStandards.length > 0

  const physicalRows: TechnicalSpecRow[] = hasVerifiedPhysical
    ? grade.physicalProperties.properties.map((prop) => ({
        label: prop.label,
        value: formatRange(prop.min, prop.max, prop.typical),
        unit: prop.unit,
        notes: prop.notes,
      }))
    : []

  const standardRows: TechnicalSpecRow[] = grade.applicableStandards.map(
    (std) => ({
      label: std.code,
      value: std.organization,
      notes: std.title ?? std.scope,
    }),
  )

  // Always-accurate grade identification table derived strictly from central data
  const designationRows: TechnicalSpecRow[] = [
    { label: 'Material Category', value: material.name },
    { label: 'Grade Designation', value: grade.name },
  ]
  if (grade.commonAliases.length > 0) {
    designationRows.push({
      label: 'Common Designations / Aliases',
      value: grade.commonAliases.join(', '),
    })
  }
  designationRows.push({
    label: 'Assigned Product Forms',
    value: assignedProducts.map((p) => p.productType.name).join(', '),
  })

  const pendingSections: { title: string; detail: string }[] = []
  if (!hasVerifiedStandards) {
    pendingSections.push({
      title: 'Applicable Standards',
      detail: 'ASTM, ASME, EN, DIN & IS codes confirmed per form on enquiry',
    })
  }
  if (!hasVerifiedChemical) {
    pendingSections.push({
      title: 'Chemical Composition',
      detail: 'Audited heat analysis supplied via Mill Test Certificate (MTC)',
    })
  }
  if (!hasVerifiedMechanical) {
    pendingSections.push({
      title: 'Mechanical Properties',
      detail: 'Tensile, yield, elongation & hardness supplied per condition',
    })
  }
  if (!hasVerifiedPhysical) {
    pendingSections.push({
      title: 'Physical Properties',
      detail: 'Verified density and thermal properties available on datasheet',
    })
  }

  return (
    <article>
      {/* 1. BREADCRUMBS */}
      <Breadcrumbs items={breadcrumbs} />

      {/* 2. GRADE HERO SECTION */}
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
              </span>

              <h1 className="gmh-h1">{grade.name} Products</h1>

              <p className="gmh-text-lead">{grade.shortDescription}</p>

              {grade.commonAliases.length > 0 && (
                <div
                  className="gmh-page-hero__meta"
                  aria-label="Common alternative designations"
                >
                  <span className="gmh-text-xs">Designations:</span>
                  {grade.commonAliases.map((alias) => (
                    <span key={alias} className="gmh-badge gmh-badge--spec">
                      {alias}
                    </span>
                  ))}
                </div>
              )}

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
                    Available Products ({assignedProducts.length})
                  </span>
                </a>

                {grade.technicalDatasheetUrl && (
                  <a
                    href={grade.technicalDatasheetUrl}
                    download
                    className="gmh-btn gmh-btn--secondary gmh-btn--lg"
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>Download Technical Information</span>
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
              <span className="gmh-facts-bar__label">Grade</span>
              <span className="gmh-facts-bar__value">{grade.name}</span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Assigned Forms</span>
              <span className="gmh-facts-bar__value">
                {assignedProducts.length}
              </span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Technical Data</span>
              <span className="gmh-facts-bar__value">
                {hasVerifiedChemical && hasVerifiedMechanical
                  ? 'Verified'
                  : 'MTC on Request'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* 3. GRADE OVERVIEW */}
      <section
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-labelledby="overview-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-grid gmh-grid--sidebar">
            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">Grade Overview</span>
              <h2 id="overview-heading" className="gmh-h2">
                {grade.name} Characteristics &amp; Supply Scope
              </h2>
              <div className="gmh-prose">
                <p>{grade.description}</p>
                <p>
                  Part of the{' '}
                  <Link
                    to={buildMaterialUrl(material.slug)}
                    className="gmh-link"
                  >
                    {material.name}
                  </Link>{' '}
                  material family, {grade.name} is catalogued across{' '}
                  {assignedProducts.length} assigned industrial product{' '}
                  {assignedProducts.length === 1 ? 'form' : 'forms'} serving{' '}
                  {grade.industries.join(', ')} requirements.
                </p>
              </div>
            </div>

            <aside className="gmh-mat-overview-card">
              <h3 className="gmh-h4">On This Page</h3>
              <ul className="gmh-stack gmh-stack--sm">
                <li>
                  <a href="#available-product-forms" className="gmh-link">
                    Available Products in {grade.name} ({assignedProducts.length})
                  </a>
                </li>
                <li>
                  <a href="#technical-specifications" className="gmh-link">
                    Technical Specifications &amp; Standards
                  </a>
                </li>
                <li>
                  <a href="#industrial-applications" className="gmh-link">
                    Industrial Applications &amp; Sectors
                  </a>
                </li>
                {relatedGrades.length > 0 && (
                  <li>
                    <a href="#related-grades" className="gmh-link">
                      Related Material Grades ({relatedGrades.length})
                    </a>
                  </li>
                )}
              </ul>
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

      {/* 4. MOST IMPORTANT — AVAILABLE PRODUCTS IN THIS GRADE */}
      <section
        id="available-product-forms"
        className="gmh-section"
        aria-labelledby="product-forms-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">Level 3 — Product Forms</span>
              <h2 id="product-forms-heading" className="gmh-section-head__title">
                Available Products in {grade.name}
              </h2>
              <p className="gmh-section-head__lead">
                Only product forms explicitly assigned to {grade.name} in our
                central catalogue are shown below. Open any product to inspect
                form-level details or request a direct quote.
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

      {/* 5 & 6. TECHNICAL SPECIFICATIONS & APPLICABLE STANDARDS */}
      <section
        id="technical-specifications"
        className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
        aria-labelledby="tech-specs-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-section-head" style={{ marginBottom: 0 }}>
            <span className="gmh-eyebrow">Technical Specifications</span>
            <h2 id="tech-specs-heading" className="gmh-section-head__title">
              {grade.name} Technical Information &amp; Standards
            </h2>
            <p className="gmh-section-head__lead">
              Published specification tables reflect strictly verified standard
              data. Values pending audit are never estimated or copied from
              other grades.
            </p>
          </div>

          {/* Verified Grade Identification Table */}
          <TechnicalSpecificationTable
            caption={`${grade.name} — Material Identification & Catalogue Scope`}
            rows={designationRows}
          />

          {/* Verified Standards Table (Rendered ONLY when verified standards exist) */}
          {hasVerifiedStandards && (
            <div id="applicable-standards" className="gmh-stack">
              <h3 className="gmh-h3">Applicable Standards</h3>
              <TechnicalSpecificationTable
                caption={`${grade.name} — Verified Applicable Standards`}
                rows={standardRows}
              />
            </div>
          )}

          {/* Verified Chemical Composition Table */}
          {hasVerifiedChemical && (
            <div id="chemical-composition" className="gmh-stack">
              <h3 className="gmh-h3">Chemical Composition</h3>
              <ChemicalCompositionTable
                gradeName={grade.name}
                composition={grade.chemicalComposition}
              />
            </div>
          )}

          {/* Verified Mechanical Properties Table */}
          {hasVerifiedMechanical && (
            <div id="mechanical-properties" className="gmh-stack">
              <h3 className="gmh-h3">Mechanical Properties</h3>
              <MechanicalPropertiesTable
                gradeName={grade.name}
                properties={grade.mechanicalProperties}
              />
            </div>
          )}

          {/* Verified Physical Properties Table */}
          {hasVerifiedPhysical && (
            <div id="physical-properties" className="gmh-stack">
              <h3 className="gmh-h3">Physical Properties</h3>
              <TechnicalSpecificationTable
                caption={`${grade.name} — Verified Physical Properties`}
                rows={physicalRows}
                sourceStandard={grade.physicalProperties.sourceStandard}
              />
            </div>
          )}

          {/* Cohesive Pending-Verification Notice (Zero Repetitive Empty Tables) */}
          {pendingSections.length > 0 && (
            <div className="gmh-grade-pending-panel" role="status">
              <div className="gmh-grade-pending-panel__head">
                <div className="gmh-cluster" style={{ alignItems: 'flex-start' }}>
                  <FileCheck2
                    className="gmh-spec-notice__icon"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="gmh-h4">
                      Verified Technical Documentation Available on Request
                    </h3>
                    <p
                      className="gmh-text-sm"
                      style={{ marginTop: 'var(--space-1)', maxWidth: '46rem' }}
                    >
                      The technical sections below are currently pending
                      standard-table publication for {grade.name}. Request an
                      official Mill Test Certificate (MTC) or specification
                      datasheet from our sales engineering desk.
                    </p>
                  </div>
                </div>

                <Link
                  to={mtcRequestHref}
                  className="gmh-btn gmh-btn--secondary gmh-btn--sm"
                >
                  Request {grade.name} MTC / Datasheet
                </Link>
              </div>

              <div className="gmh-grade-pending-grid">
                {pendingSections.map((sec) => (
                  <div key={sec.title} className="gmh-grade-pending-item">
                    <span className="gmh-grade-pending-item__title">
                      {sec.title}
                    </span>
                    <span className="gmh-grade-pending-item__status">
                      {sec.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. INDUSTRIAL APPLICATIONS */}
      <section
        id="industrial-applications"
        className="gmh-section"
        aria-labelledby="apps-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-grid gmh-grid--split">
            <div className="gmh-stack">
              <span className="gmh-eyebrow">Industrial Uses</span>
              <h2 id="apps-heading" className="gmh-h2">
                Typical Applications of {grade.name}
              </h2>
              <ul className="gmh-bullet-list">
                {grade.applications.map((application) => (
                  <li key={application} className="gmh-bullet-list__item">
                    <CheckCircle2
                      className="gmh-bullet-list__icon"
                      aria-hidden="true"
                    />
                    <span>{application}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="gmh-stack">
              <span className="gmh-eyebrow">Sectors Supplied</span>
              <h2 className="gmh-h2">Industries Served</h2>
              <p className="gmh-text-sm">
                Procurement and engineering teams specify {grade.name} across
                these industrial sectors:
              </p>
              <div className="gmh-grid gmh-grid--cols-2 gmh-grid--tight">
                {grade.industries.map((industry) => (
                  <Link
                    key={industry}
                    to="/industries"
                    className="gmh-industry-card"
                  >
                    <span className="gmh-industry-card__title">{industry}</span>
                    <span className="gmh-industry-card__meta">
                      {grade.name} supply sector
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. RELATED MATERIAL GRADES */}
      {relatedGrades.length > 0 && (
        <section
          id="related-grades"
          className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
          aria-labelledby="related-grades-heading"
        >
          <div className="gmh-container gmh-container--wide">
            <div className="gmh-section-head gmh-section-head--split">
              <div className="gmh-section-head__body">
                <span className="gmh-eyebrow">Complementary Alloys</span>
                <h2
                  id="related-grades-heading"
                  className="gmh-section-head__title"
                >
                  Related Material Grades
                </h2>
                <p className="gmh-section-head__lead">
                  Compare alternative and complementary grades connected to{' '}
                  {grade.name} in the Global Metal Hub database.
                </p>
              </div>

              <Link
                to={buildMaterialUrl(material.slug)}
                className="gmh-link gmh-link--arrow"
              >
                <span>All {material.name} Grades</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="gmh-grid gmh-grid--cols-3">
              {relatedGrades.map((rel) => (
                <GradeCard
                  key={rel.grade.id}
                  materialSlug={rel.material.slug}
                  materialName={rel.material.name}
                  grade={rel.grade}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. RELATED TECHNICAL RESOURCES (Article Cards When Linked + Core Documentation Links) */}
      <section
        className="gmh-section gmh-section--sm"
        aria-labelledby="grade-resources-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--md">
          {relatedResources.length > 0 && (
            <>
              <div className="gmh-section-head" style={{ marginBottom: 0 }}>
                <span className="gmh-eyebrow">Engineering Guides</span>
                <h2
                  id="grade-resources-heading"
                  className="gmh-section-head__title"
                >
                  Related Technical Resources
                </h2>
              </div>

              <div className="gmh-grid gmh-grid--cols-3">
                {relatedResources.map((res) => (
                  <Link
                    key={res.id}
                    to={res.href}
                    className="gmh-card gmh-card--interactive gmh-card--compact"
                  >
                    <span className="gmh-badge gmh-badge--neutral">
                      {res.category}
                    </span>
                    <h3
                      className="gmh-card__title"
                      style={{ marginTop: 'var(--space-3)' }}
                    >
                      {res.title}
                    </h3>
                    <p className="gmh-card__body">{res.summary}</p>
                  </Link>
                ))}
              </div>
            </>
          )}

          <div className="gmh-mat-resources-strip">
            <div className="gmh-cluster">
              <BookOpen
                size={18}
                style={{ color: 'var(--color-text-heading)' }}
                aria-hidden="true"
              />
              <div>
                <h2
                  id={
                    relatedResources.length === 0
                      ? 'grade-resources-heading'
                      : undefined
                  }
                  className="gmh-h5"
                >
                  Technical Documentation &amp; Surface Finishing for{' '}
                  {grade.name}
                </h2>
                <p className="gmh-text-xs">
                  Review standards frameworks, Mill Test Certificate (MTC)
                  traceability, and enquiry-based surface finishes.
                </p>
              </div>
            </div>

            <div className="gmh-cluster">
              <Link
                to="/technical-resources"
                className="gmh-btn gmh-btn--primary gmh-btn--sm"
              >
                Technical Resources
              </Link>
              <Link
                to="/quality"
                className="gmh-btn gmh-btn--secondary gmh-btn--sm"
              >
                Quality &amp; MTC
              </Link>
              <Link
                to="/coating-and-surface-treatments"
                className="gmh-btn gmh-btn--ghost gmh-btn--sm"
              >
                Coatings &amp; Finishes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. GRADE-SPECIFIC ENQUIRY SECTION (Prefills Material & Grade) */}
      <EnquiryCTA
        subjectContext={`${grade.name} (${material.name})`}
        title={`Looking for ${grade.name} Products?`}
        description="Share your required product form, dimensions, thickness, quantity and applicable standard. Our team will review your requirement."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo={quoteHref}
        variant="navy"
      />
    </article>
  )
}
