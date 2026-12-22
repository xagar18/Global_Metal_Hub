import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Layers,
} from 'lucide-react'
import { Link } from 'react-router'
import { getNavigationConfig } from '../../lib/catalog/navigation.ts'
import {
  buildEnquiryUrl,
  buildGradeUrl,
  getCatalogueBreadcrumbs,
  getMaterialProductRange,
  getMaterialTechnicalSummary,
  getMaterialVisualPath,
  getRelatedMaterials,
  PRODUCTS_ROOT_PATH,
} from '../../lib/catalog/queries.ts'
import type { MaterialCategory } from '../../types/catalog.ts'
import { Breadcrumbs } from '../catalog/Breadcrumbs.tsx'
import { EnquiryCTA } from '../catalog/EnquiryCTA.tsx'
import { GradeCard } from '../catalog/GradeCard.tsx'
import { MaterialCard } from '../catalog/MaterialCard.tsx'
import { ProductFormIcon } from '../catalog/ProductFormIcon.tsx'
import { TechnicalSpecificationTable } from '../catalog/TechnicalSpecificationTable.tsx'
import type { TechnicalSpecRow } from '../catalog/TechnicalSpecificationTable.tsx'

export interface MaterialPageTemplateProps {
  material: MaterialCategory
}

const PRODUCT_CATEGORY_LABELS: Record<string, string> = {
  tubular: 'Tubular',
  'flat-rolled': 'Flat Rolled',
  'long-products': 'Long Products',
  'piping-components': 'Piping Components',
  'formed-and-structural': 'Formed & Structural',
}

export function MaterialPageTemplate({ material }: MaterialPageTemplateProps) {
  const navConfig = getNavigationConfig()
  const groupLabel = navConfig.productsMenu.materialGroupLabels[material.category]
  const breadcrumbs = getCatalogueBreadcrumbs({ materialSlug: material.slug })
  const visualSrc = getMaterialVisualPath(material.category)
  const materialQuoteHref = buildEnquiryUrl({ materialSlug: material.slug })

  // Data-driven product range (ONLY forms assigned to at least 1 grade of this material)
  const productRange = getMaterialProductRange(material)
  const technicalSummary = getMaterialTechnicalSummary(material)
  const relatedMaterials = getRelatedMaterials(material.id, 4)

  // Data-driven applications & industrial sectors derived from material's grades
  const applicationsSet = new Set<string>()
  const industriesMap = new Map<string, number>()

  for (const grade of material.grades) {
    for (const app of grade.applications) applicationsSet.add(app)
    for (const ind of grade.industries) {
      industriesMap.set(ind, (industriesMap.get(ind) ?? 0) + 1)
    }
  }

  const uniqueApplications = [...applicationsSet]
  const industryEntries = [...industriesMap.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  )

  const totalGradeFormOfferings = material.grades.reduce(
    (sum, grade) => sum + grade.availableProducts.length,
    0,
  )

  const verifiedStandardRows: TechnicalSpecRow[] =
    technicalSummary.verifiedStandards.map((std) => ({
      label: std.code,
      value: std.organization,
      notes: std.title ?? std.scope,
    }))

  return (
    <article>
      {/* SECTION 1 — BREADCRUMBS */}
      <Breadcrumbs items={breadcrumbs} />

      {/* SECTION 2 — MATERIAL HERO */}
      <header className="gmh-mat-hero">
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-mat-hero__grid">
            <div className="gmh-page-hero__top">
              <span className="gmh-eyebrow">{groupLabel}</span>
              <h1 className="gmh-h1">{material.name} Products &amp; Grades</h1>
              <p className="gmh-text-lead">{material.shortDescription}</p>
              <div className="gmh-page-hero__actions">
                <a
                  href="#available-grades"
                  className="gmh-btn gmh-btn--primary gmh-btn--lg"
                >
                  <span>Explore Grades ({material.grades.length})</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <Link
                  to={materialQuoteHref}
                  className="gmh-btn gmh-btn--accent gmh-btn--lg"
                >
                  Request a Quote
                </Link>
              </div>
            </div>

            <figure className="gmh-mat-hero__visual">
              <img
                src={visualSrc}
                alt={`${material.name} industrial metal forms including seamless pipes, plates, coils, and engineered bars`}
                className="gmh-mat-hero__img"
                width={800}
                height={540}
                fetchPriority="high"
                decoding="async"
              />
              <figcaption className="gmh-mat-hero__caption">
                <span>{material.name} · Industrial Supply Programme</span>
                <span className="gmh-code-spec">
                  {material.grades.length}{' '}
                  {material.grades.length === 1 ? 'GRADE' : 'GRADES'}
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="gmh-facts-bar" aria-label={`${material.name} summary`}>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Material Category</span>
              <span className="gmh-facts-bar__value">{material.name}</span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Available Grades</span>
              <span className="gmh-facts-bar__value">
                {material.grades.length}
              </span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Product Forms</span>
              <span className="gmh-facts-bar__value">{productRange.length}</span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Grade × Form Items</span>
              <span className="gmh-facts-bar__value">
                {totalGradeFormOfferings}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* SECTION 3 — MATERIAL OVERVIEW */}
      <section
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-labelledby="mat-overview-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-grid gmh-grid--sidebar">
            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">Material Overview</span>
              <h2 id="mat-overview-heading" className="gmh-h2">
                {material.name} Supply Characteristics &amp; Scope
              </h2>
              <div className="gmh-prose">
                <p>{material.fullDescription}</p>
                <p>
                  Global Metal Hub supplies {material.name.toLowerCase()} across{' '}
                  {material.grades.length} structured{' '}
                  {material.grades.length === 1 ? 'grade' : 'grades'} and{' '}
                  {productRange.length} industrial product{' '}
                  {productRange.length === 1 ? 'form' : 'forms'}, supporting
                  project bills of materials across {industryEntries.length}{' '}
                  industrial{' '}
                  {industryEntries.length === 1 ? 'sector' : 'sectors'}.
                </p>
              </div>
            </div>

            <aside
              className="gmh-mat-overview-card"
              aria-label={`${material.name} portfolio characteristics`}
            >
              <h3 className="gmh-h4">Catalogue Profile</h3>
              <dl className="gmh-mat-overview-list">
                <div className="gmh-mat-overview-row">
                  <dt>Alloy Family</dt>
                  <dd>{groupLabel}</dd>
                </div>
                <div className="gmh-mat-overview-row">
                  <dt>Grades Catalogued</dt>
                  <dd className="gmh-tabular">{material.grades.length}</dd>
                </div>
                <div className="gmh-mat-overview-row">
                  <dt>Supported Forms</dt>
                  <dd className="gmh-tabular">{productRange.length}</dd>
                </div>
                <div className="gmh-mat-overview-row">
                  <dt>Primary Supply Model</dt>
                  <dd>Supplier, Stockist &amp; Exporter</dd>
                </div>
                <div className="gmh-mat-overview-row">
                  <dt>Documentation Support</dt>
                  <dd>MTC &amp; Inspection on Request</dd>
                </div>
              </dl>
              <Link
                to={materialQuoteHref}
                className="gmh-btn gmh-btn--secondary gmh-btn--sm gmh-btn--block"
              >
                Enquire About {material.name}
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 4 — AVAILABLE GRADES (Primary Focus) */}
      <section
        id="available-grades"
        className="gmh-section"
        aria-labelledby="grades-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">Level 2 — Material Grades</span>
              <h2 id="grades-heading" className="gmh-section-head__title">
                Explore Available Grades
              </h2>
              <p className="gmh-section-head__lead">
                Every {material.name.toLowerCase()} grade available in our
                central catalogue. Open any grade to inspect its assigned
                product forms, applications, and technical references.
              </p>
            </div>
            <span className="gmh-badge gmh-badge--navy">
              {material.grades.length}{' '}
              {material.grades.length === 1 ? 'Grade' : 'Grades'} Available
            </span>
          </div>

          <div className="gmh-grid gmh-grid--cols-3">
            {material.grades.map((grade) => (
              <GradeCard
                key={grade.id}
                materialSlug={material.slug}
                grade={grade}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — PRODUCT RANGE (Direct Grade-Scoped Level 3 Links) */}
      <section
        id="product-range"
        className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
        aria-labelledby="product-range-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head">
            <span className="gmh-eyebrow">Level 3 — Product Range</span>
            <h2 id="product-range-heading" className="gmh-section-head__title">
              {material.name} Product Forms
            </h2>
            <p className="gmh-section-head__lead">
              Product forms currently assigned across {material.name} grades.
              Select a grade chip beneath any product form to open its exact
              grade-level product page.
            </p>
          </div>

          <div className="gmh-grid gmh-grid--cols-3">
            {productRange.map(({ productType, matchingGrades }) => {
              const visibleChips = matchingGrades.slice(0, 6)
              const overflowCount = matchingGrades.length - visibleChips.length

              return (
                <div key={productType.id} className="gmh-mat-range-card">
                  <div className="gmh-mat-range-card__head">
                    <div className="gmh-mat-range-card__title-wrap">
                      <span className="gmh-product-type-card__icon-wrap">
                        <ProductFormIcon
                          productTypeId={productType.id}
                          className="gmh-product-type-card__icon"
                        />
                      </span>
                      <div>
                        <h3 className="gmh-h4">{productType.name}</h3>
                        <span className="gmh-text-xs">
                          {PRODUCT_CATEGORY_LABELS[productType.category] ??
                            productType.category}
                        </span>
                      </div>
                    </div>

                    <span className="gmh-badge gmh-badge--neutral">
                      {matchingGrades.length}{' '}
                      {matchingGrades.length === 1 ? 'grade' : 'grades'}
                    </span>
                  </div>

                  <p className="gmh-text-sm">{productType.description}</p>

                  <div className="gmh-mat-range-card__grades">
                    <span className="gmh-mat-range-card__grades-label">
                      Browse {productType.name} by Grade
                    </span>
                    <div className="gmh-tag-list">
                      {visibleChips.map(({ grade, href }) => (
                        <Link
                          key={`${productType.id}-${grade.id}`}
                          to={href}
                          className="gmh-mat-grade-chip"
                        >
                          <span>{grade.name}</span>
                        </Link>
                      ))}
                      {overflowCount > 0 && (
                        <a href="#available-grades" className="gmh-mat-grade-chip">
                          +{overflowCount} more
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6 — INDUSTRIAL APPLICATIONS */}
      <section
        id="applications"
        className="gmh-section"
        aria-labelledby="applications-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head">
            <span className="gmh-eyebrow">Industrial Relevance</span>
            <h2 id="applications-heading" className="gmh-section-head__title">
              Industrial Applications of {material.name}
            </h2>
            <p className="gmh-section-head__lead">
              Target industrial sectors and engineering uses supported by our{' '}
              {material.name.toLowerCase()} grades.
            </p>
          </div>

          <div className="gmh-grid gmh-grid--split">
            <div className="gmh-stack">
              <h3 className="gmh-h3">Key Industrial Sectors</h3>
              <div className="gmh-grid gmh-grid--cols-2 gmh-grid--tight">
                {industryEntries.map(([industryName, gradeCount]) => (
                  <Link
                    key={industryName}
                    to="/industries"
                    className="gmh-industry-card"
                  >
                    <span className="gmh-industry-card__title">
                      {industryName}
                    </span>
                    <span className="gmh-industry-card__meta">
                      {gradeCount} {material.name}{' '}
                      {gradeCount === 1 ? 'grade' : 'grades'}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="gmh-stack">
              <h3 className="gmh-h3">Representative Applications</h3>
              <ul className="gmh-bullet-list">
                {uniqueApplications.slice(0, 8).map((application) => (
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
          </div>
        </div>
      </section>

      {/* SECTION 7 — TECHNICAL INFORMATION (Never Renders Empty Technical Tables) */}
      <section
        id="technical-information"
        className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
        aria-labelledby="tech-info-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-section-head" style={{ marginBottom: 0 }}>
            <span className="gmh-eyebrow">Technical Information</span>
            <h2 id="tech-info-heading" className="gmh-section-head__title">
              {material.name} Standards &amp; Technical References
            </h2>
            <p className="gmh-section-head__lead">
              Global Metal Hub publishes strictly verified specification data.
              Project-specific chemical analyses, mechanical test reports, and
              Mill Test Certificates are supplied per grade upon enquiry.
            </p>
          </div>

          {verifiedStandardRows.length > 0 && (
            <TechnicalSpecificationTable
              caption={`Verified Applicable Standards for ${material.name}`}
              rows={verifiedStandardRows}
            />
          )}

          <div className="gmh-mat-tech-grid">
            <div className="gmh-mat-tech-card">
              <div className="gmh-mat-tech-card__head">
                <h3 className="gmh-h4">Applicable Standards</h3>
                <Layers className="gmh-mat-tech-card__icon" aria-hidden="true" />
              </div>
              <p className="gmh-text-sm">
                {verifiedStandardRows.length > 0
                  ? `${verifiedStandardRows.length} verified standard specifications published across ${material.name} grades.`
                  : `Applicable ASTM, ASME, EN, DIN, or IS standards for ${material.name} are confirmed by grade and product form at quotation stage.`}
              </p>
            </div>

            <div className="gmh-mat-tech-card">
              <div className="gmh-mat-tech-card__head">
                <h3 className="gmh-h4">Chemical Composition References</h3>
                <FileCheck2
                  className="gmh-mat-tech-card__icon"
                  aria-hidden="true"
                />
              </div>
              <p className="gmh-text-sm">
                {technicalSummary.verifiedChemicalCount > 0
                  ? `Verified chemical composition limits available on ${technicalSummary.verifiedChemicalCount} of ${technicalSummary.totalGrades} grades.`
                  : `Audited heat-analysis chemical limits for ${material.name} grades are supplied via Mill Test Certificates (MTC) upon request.`}
              </p>
            </div>

            <div className="gmh-mat-tech-card">
              <div className="gmh-mat-tech-card__head">
                <h3 className="gmh-h4">Mechanical Properties References</h3>
                <ClipboardCheck
                  className="gmh-mat-tech-card__icon"
                  aria-hidden="true"
                />
              </div>
              <p className="gmh-text-sm">
                {technicalSummary.verifiedMechanicalCount > 0
                  ? `Verified tensile, yield, and elongation tables available on ${technicalSummary.verifiedMechanicalCount} of ${technicalSummary.totalGrades} grades.`
                  : `Condition-specific mechanical test records for ${material.name} are provided against your target grade and product form enquiry.`}
              </p>
            </div>
          </div>

          <div className="gmh-mat-resources-strip">
            <div className="gmh-cluster">
              <BookOpen
                size={18}
                style={{ color: 'var(--color-text-heading)' }}
                aria-hidden="true"
              />
              <div>
                <p className="gmh-h5">Related Technical Resources</p>
                <p className="gmh-text-xs">
                  Inspect grade-level specifications, quality documentation, and
                  engineering references.
                </p>
              </div>
            </div>

            <div className="gmh-cluster">
              {material.grades.slice(0, 2).map((grade) => (
                <Link
                  key={grade.id}
                  to={buildGradeUrl(material.slug, grade.slug)}
                  className="gmh-btn gmh-btn--ghost gmh-btn--sm"
                >
                  {grade.name} Specs
                </Link>
              ))}
              <Link
                to="/quality"
                className="gmh-btn gmh-btn--secondary gmh-btn--sm"
              >
                Quality &amp; Documentation
              </Link>
              <Link
                to="/technical-resources"
                className="gmh-btn gmh-btn--primary gmh-btn--sm"
              >
                Technical Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — RELATED MATERIALS (Data-Driven Graph Relationships) */}
      {relatedMaterials.length > 0 && (
        <section
          className="gmh-section"
          aria-labelledby="related-materials-heading"
        >
          <div className="gmh-container gmh-container--wide">
            <div className="gmh-section-head gmh-section-head--split">
              <div className="gmh-section-head__body">
                <span className="gmh-eyebrow">Related Material Categories</span>
                <h2
                  id="related-materials-heading"
                  className="gmh-section-head__title"
                >
                  Complementary Industrial Materials
                </h2>
                <p className="gmh-section-head__lead">
                  Material categories closely related to {material.name} by
                  alloy family, grade cross-references, and shared industrial
                  applications.
                </p>
              </div>

              <Link to={PRODUCTS_ROOT_PATH} className="gmh-link gmh-link--arrow">
                <span>View All Material Categories</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="gmh-grid gmh-grid--cols-4">
              {relatedMaterials.map((relMat) => (
                <MaterialCard
                  key={relMat.id}
                  material={relMat}
                  groupLabel={
                    navConfig.productsMenu.materialGroupLabels[relMat.category]
                  }
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 9 — ENQUIRY CTA */}
      <EnquiryCTA
        subjectContext={material.name}
        title={`Looking for ${material.name} in a Specific Grade?`}
        description="Share your required grade, product form, dimensions and quantity. Our team will assist with your enquiry."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo={materialQuoteHref}
        variant="navy"
      />
    </article>
  )
}
