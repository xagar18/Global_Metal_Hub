import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router'
import {
  buildMaterialGallerySlides,
  getProductFormPhoto,
} from '../../lib/catalog/media.ts'
import { getNavigationConfig } from '../../lib/catalog/navigation.ts'
import {
  buildEnquiryUrl,
  getCatalogueBreadcrumbs,
  getMaterialProductRange,
  getRelatedMaterials,
  PRODUCTS_ROOT_PATH,
} from '../../lib/catalog/queries.ts'
import { buildMaterialAeoBrief } from '../../lib/seo/aeo.ts'
import {
  getMaterialAluminiumExtension,
  getMaterialTechnicalCoverage,
  getMaterialTechnicalProfile,
} from '../../lib/technical/index.ts'
import type { MaterialCategory } from '../../types/catalog.ts'
import { Breadcrumbs } from '../catalog/Breadcrumbs.tsx'
import { EnquiryCTA } from '../catalog/EnquiryCTA.tsx'
import { GradeCard } from '../catalog/GradeCard.tsx'
import { MaterialCard } from '../catalog/MaterialCard.tsx'
import { ProductMediaGallery } from '../catalog/ProductMediaGallery.tsx'
import { AeoQuickAnswer } from '../technical/AeoQuickAnswer.tsx'
import { AluminiumGradeComparisonSection } from '../technical/AluminiumGradeComparisonSection.tsx'
import { AluminiumTemperSection } from '../technical/AluminiumTemperSection.tsx'
import { ApplicableStandardsSection } from '../technical/ApplicableStandardsSection.tsx'
import { ApplicationsSection } from '../technical/ApplicationsSection.tsx'
import { HindalcoSourceReferencesSection } from '../technical/HindalcoSourceReferencesSection.tsx'
import { TechnicalFaqSection } from '../technical/TechnicalFaqSection.tsx'
import { TechnicalInformationNotice } from '../technical/TechnicalInformationNotice.tsx'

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
  const materialQuoteHref = buildEnquiryUrl({ materialSlug: material.slug })

  const productRange = getMaterialProductRange(material)
  const gallerySlides = buildMaterialGallerySlides(
    material,
    productRange.map((entry) => entry.productType),
  )
  const techProfile = getMaterialTechnicalProfile(material.id)
  const techCoverage = getMaterialTechnicalCoverage(material)
  const alExt = getMaterialAluminiumExtension(material.id)
  const isAluminiumHindalco = Boolean(alExt)
  const relatedMaterials = getRelatedMaterials(material.id, 4)

  const applicationsSet = new Set<string>()
  const industriesSet = new Set<string>()

  for (const grade of material.grades) {
    for (const app of grade.applications) applicationsSet.add(app)
    for (const ind of grade.industries) industriesSet.add(ind)
  }

  const uniqueApplications = [...applicationsSet]
  const uniqueIndustries = [...industriesSet]

  const totalGradeFormOfferings = material.grades.reduce(
    (sum, grade) => sum + grade.availableProducts.length,
    0,
  )

  const aeoBrief = buildMaterialAeoBrief({
    material,
    productFormNames: productRange.map((entry) => entry.productType.name),
    primaryStandards: (techProfile?.governingStandards ?? []).map((s) => s.code),
    isAluminiumHindalco,
  })

  return (
    <article>
      {/* 1. BREADCRUMBS */}
      <Breadcrumbs items={breadcrumbs} />

      {/* 2. MATERIAL HERO */}
      <header className="gmh-mat-hero">
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-mat-hero__grid">
            <div className="gmh-page-hero__top">
              <span className="gmh-eyebrow">{groupLabel}</span>
              <h1 className="gmh-h1">
                {material.name} Products, Grades &amp; Technical Specifications
              </h1>
              <p className="gmh-text-lead">{material.shortDescription}</p>
              <div className="gmh-page-hero__actions">
                <Link
                  to={materialQuoteHref}
                  className="gmh-btn gmh-btn--primary gmh-btn--lg"
                >
                  <span>Request a Quote</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href="#available-grades"
                  className="gmh-btn gmh-btn--inverse gmh-btn--lg"
                >
                  <span>Explore Grades ({material.grades.length})</span>
                </a>
              </div>
            </div>

            <ProductMediaGallery
              slides={gallerySlides}
              ariaLabel={`${material.name} product photography gallery`}
              specTag={`${material.grades.length} ${material.grades.length === 1 ? 'GRADE' : 'GRADES'}`}
            />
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
              <span className="gmh-facts-bar__label">
                {isAluminiumHindalco ? 'Exclusive Reference' : 'Verified Grade Specs'}
              </span>
              <span className="gmh-facts-bar__value">
                {isAluminiumHindalco
                  ? 'Hindalco (57 DoPs)'
                  : `${techCoverage.verifiedChemicalCount} / ${techCoverage.totalGrades}`}
              </span>
            </div>
          </div>

          <nav
            className="gmh-jump-links"
            aria-label={`${material.name} page sections`}
          >
            <a href="#mat-overview" className="gmh-jump-pill">
              Material Overview
            </a>
            <a href="#available-grades" className="gmh-jump-pill">
              Grades ({material.grades.length})
            </a>
            {alExt && alExt.applicableTempers.length > 0 && (
              <a href="#aluminium-tempers" className="gmh-jump-pill">
                Tempers ({alExt.applicableTempers.length})
              </a>
            )}
            <a href="#product-range" className="gmh-jump-pill">
              Product Forms ({productRange.length})
            </a>
            {techProfile && techProfile.governingStandards.length > 0 && (
              <a href="#standards" className="gmh-jump-pill">
                Standards
              </a>
            )}
            <a href="#applications" className="gmh-jump-pill">
              Applications
            </a>
            {alExt && alExt.comparisons.length > 0 && (
              <a href="#grade-comparisons" className="gmh-jump-pill">
                Grade Comparisons
              </a>
            )}
            {techProfile && techProfile.faqs.length > 0 && (
              <a href="#technical-faqs" className="gmh-jump-pill">
                Technical FAQs
              </a>
            )}
            {alExt && alExt.sources.length > 0 && (
              <a href="#hindalco-sources" className="gmh-jump-pill">
                Hindalco Sources
              </a>
            )}
          </nav>
        </div>
      </header>

      {/* 2b. AEO DIRECT-ANSWER SUMMARY */}
      <AeoQuickAnswer brief={aeoBrief} />

      {/* 3. MATERIAL OVERVIEW & METALLURGICAL FAMILIES */}
      <section
        id="mat-overview"
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-labelledby="mat-overview-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-grid gmh-grid--sidebar">
            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">Material Overview</span>
              <h2 id="mat-overview-heading" className="gmh-h2">
                {material.name} Metallurgy &amp; Supply Scope
              </h2>
              <div className="gmh-prose">
                <p>{techProfile?.technicalOverview ?? material.fullDescription}</p>
                <p>{material.fullDescription}</p>
                {isAluminiumHindalco ? (
                  <p>
                    Global Metal Hub operates independently as an industrial
                    supplier, stockist, and exporter across{' '}
                    {material.grades.length} catalogued aluminium grades and{' '}
                    {totalGradeFormOfferings} grade-specific product-form pages.
                    All Aluminium technical datasets on Global Metal Hub cite
                    official Hindalco Industries Limited (hindalco.com) and
                    Hindalco-Almex Aerospace Limited (hindalcoalmex.com)
                    documentation exclusively.
                  </p>
                ) : (
                  <p>
                    Global Metal Hub operates as an industrial supplier, stockist,
                    and exporter across {material.grades.length} catalogued{' '}
                    {material.name.toLowerCase()}{' '}
                    {material.grades.length === 1 ? 'grade' : 'grades'} and{' '}
                    {totalGradeFormOfferings} grade-specific product-form pages,
                    each backed by verified chemical composition, form-specific
                    mechanical properties, physical data, and applicable
                    international standards.
                  </p>
                )}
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
                  <dt>Supported Product Forms</dt>
                  <dd className="gmh-tabular">{productRange.length}</dd>
                </div>
                <div className="gmh-mat-overview-row">
                  <dt>Grade × Form Pages</dt>
                  <dd className="gmh-tabular">{totalGradeFormOfferings}</dd>
                </div>
                <div className="gmh-mat-overview-row">
                  <dt>Supply Model</dt>
                  <dd>Supplier, Stockist &amp; Exporter</dd>
                </div>
                <div className="gmh-mat-overview-row">
                  <dt>
                    {isAluminiumHindalco
                      ? 'Technical Reference'
                      : 'Documentation'}
                  </dt>
                  <dd>
                    {isAluminiumHindalco
                      ? 'Hindalco (Exclusive)'
                      : 'EN 10204 3.1 MTC on Request'}
                  </dd>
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

          {/* Metallurgical Sub-Families & Key Characteristics / Selection Notes */}
          {techProfile && (
            <>
              {techProfile.metallurgicalFamilies.length > 0 && (
                <div className="gmh-stack gmh-stack--md">
                  <h3 className="gmh-h3">
                    {material.name} Alloy Sub-Families
                  </h3>
                  <div className="gmh-grid gmh-grid--cols-3">
                    {techProfile.metallurgicalFamilies.map((fam) => (
                      <div key={fam.name} className="gmh-tech-mini-card">
                        <h4 className="gmh-h4">{fam.name}</h4>
                        <p className="gmh-text-sm">{fam.summary}</p>
                        <div
                          className="gmh-tag-list"
                          style={{ marginTop: 'var(--space-2)' }}
                        >
                          {fam.grades.map((gName) => (
                            <span
                              key={gName}
                              className="gmh-badge gmh-badge--spec"
                            >
                              {gName}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="gmh-grid gmh-grid--split">
                <div className="gmh-tech-callout">
                  <div className="gmh-tech-callout__head">
                    <Sparkles size={18} aria-hidden="true" />
                    <h3 className="gmh-h4">Key Characteristics</h3>
                  </div>
                  <ul className="gmh-compact-list">
                    {techProfile.keyCharacteristics.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="gmh-tech-callout gmh-tech-callout--caution">
                  <div className="gmh-tech-callout__head">
                    <AlertTriangle size={18} aria-hidden="true" />
                    <h3 className="gmh-h4">
                      Engineering Selection Considerations
                    </h3>
                  </div>
                  <ul className="gmh-compact-list">
                    {techProfile.selectionConsiderations.map((item) => (
                      <li key={item}>
                        <AlertTriangle size={14} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 4. AVAILABLE GRADES */}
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
                Explore {material.name} Grades
              </h2>
              <p className="gmh-section-head__lead">
                {isAluminiumHindalco
                  ? 'Open any aluminium grade below to view Hindalco-verified mechanical data (where published), temper designations, applicable standards, product forms, grade comparisons, and official Hindalco source references.'
                  : `Open any ${material.name.toLowerCase()} grade below to view its verified chemical composition, product-form mechanical properties, physical properties, international standards, and equivalents.`}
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

      {/* 4b. ALUMINIUM TEMPER DESIGNATIONS (EXCLUSIVE HINDALCO REFERENCE) */}
      {alExt && alExt.applicableTempers.length > 0 && (
        <section
          id="aluminium-tempers"
          className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
          aria-labelledby="mat-tempers-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div className="gmh-section-head" style={{ marginBottom: 0 }}>
              <span className="gmh-eyebrow">Aluminium Temper System</span>
              <h2 id="mat-tempers-heading" className="gmh-section-head__title">
                Hindalco-Documented Aluminium Temper Designations
              </h2>
              <p className="gmh-section-head__lead">
                Temper designations verified across official Hindalco Hirakud-FRP
                Declarations of Performance, DNV &amp; IRS marine approvals, BIS
                IS 733:1983 licence, and Hindalco industry documentation.
              </p>
            </div>

            <AluminiumTemperSection
              subjectName={material.name}
              tempers={alExt.applicableTempers}
            />
          </div>
        </section>
      )}

      {/* 5. PRODUCT RANGE BY FORM */}
      <section
        id="product-range"
        className="gmh-section gmh-section--gold-soft"
        aria-labelledby="product-range-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head">
            <span className="gmh-eyebrow">Level 3 — Product Forms</span>
            <h2 id="product-range-heading" className="gmh-section-head__title">
              Available {material.name} Product Forms
            </h2>
            <p className="gmh-section-head__lead">
              Select any grade chip beneath a product form to inspect its
              form-specific specifications, standards, and mechanical limits.
            </p>
          </div>

          <div className="gmh-grid gmh-grid--cols-3">
            {productRange.map(({ productType, matchingGrades }) => {
              const visibleChips = matchingGrades.slice(0, 6)
              const overflowCount = matchingGrades.length - visibleChips.length
              const formPhoto = getProductFormPhoto(productType.id)

              return (
                <div key={productType.id} className="gmh-mat-range-card">
                  <div className="gmh-mat-range-card__media">
                    <img
                      src={formPhoto.src}
                      alt={`${material.name} ${productType.name} — ${formPhoto.alt}`}
                      width={formPhoto.width}
                      height={formPhoto.height}
                      className="gmh-mat-range-card__img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="gmh-mat-range-card__body">
                    <div className="gmh-mat-range-card__head">
                      <div className="gmh-mat-range-card__title-wrap">
                        <span className="gmh-card__eyebrow">
                          {PRODUCT_CATEGORY_LABELS[productType.category] ??
                            productType.category}
                        </span>
                        <h3 className="gmh-h4">{productType.name}</h3>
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
                          <a
                            href="#available-grades"
                            className="gmh-mat-grade-chip"
                          >
                            +{overflowCount} more
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. GOVERNING INTERNATIONAL STANDARDS & SURFACE / INSPECTION */}
      {techProfile && techProfile.governingStandards.length > 0 && (
        <section
          id="standards"
          className="gmh-section"
          aria-labelledby="mat-standards-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div className="gmh-section-head" style={{ marginBottom: 0 }}>
              <span className="gmh-eyebrow">Standards &amp; Specifications</span>
              <h2
                id="mat-standards-heading"
                className="gmh-section-head__title"
              >
                Applicable International Standards for {material.name}
              </h2>
              <p className="gmh-section-head__lead">
                Overview of verified material, product, dimensional, and testing
                specifications across {material.name} grades. Open any grade or
                product-form page for exact isolated standards.
              </p>
            </div>

            <ApplicableStandardsSection
              subjectName={material.name}
              standards={techProfile.governingStandards}
            />

            <div className="gmh-grid gmh-grid--split">
              <div className="gmh-tech-callout">
                <div className="gmh-tech-callout__head">
                  <Layers size={18} aria-hidden="true" />
                  <h3 className="gmh-h4">Typical Surface Finishes</h3>
                </div>
                <ul className="gmh-compact-list">
                  {techProfile.typicalSurfaceFinishes.map((fin) => (
                    <li key={fin}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{fin}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="gmh-tech-callout">
                <div className="gmh-tech-callout__head">
                  <ClipboardCheck size={18} aria-hidden="true" />
                  <h3 className="gmh-h4">
                    Inspection &amp; Mill Test Documentation
                  </h3>
                </div>
                <ul className="gmh-compact-list">
                  {techProfile.inspectionAndDocumentation.map((doc) => (
                    <li key={doc}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. INDUSTRIAL APPLICATIONS */}
      <section
        id="applications"
        className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
        aria-labelledby="applications-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-section-head" style={{ marginBottom: 0 }}>
            <span className="gmh-eyebrow">Applications &amp; Industries</span>
            <h2 id="applications-heading" className="gmh-section-head__title">
              Industrial Applications of {material.name}
            </h2>
            <p className="gmh-section-head__lead">
              Target industrial sectors and engineering uses supported across
              our {material.name.toLowerCase()} grade portfolio.
            </p>
          </div>

          <ApplicationsSection
            subjectName={material.name}
            applications={uniqueApplications.slice(0, 10)}
            industries={uniqueIndustries}
          />
        </div>
      </section>

      {/* 7b. ALUMINIUM GRADE COMPARISONS (HINDALCO REFERENCE) */}
      {alExt && alExt.comparisons.length > 0 && (
        <AluminiumGradeComparisonSection
          comparisons={alExt.comparisons}
          headingId="mat-al-comparisons-heading"
          title="Aluminium Grade Comparison Tables (Hindalco Reference)"
        />
      )}

      {/* 8. TECHNICAL FAQS */}
      {techProfile && techProfile.faqs.length > 0 && (
        <TechnicalFaqSection
          headingId="mat-faqs-heading"
          subjectName={material.name}
          faqs={techProfile.faqs}
        />
      )}

      {/* 9. RELATED MATERIALS */}
      {relatedMaterials.length > 0 && (
        <section
          className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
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

      {/* 9b. OFFICIAL HINDALCO SOURCE REFERENCES (ALUMINIUM ONLY) */}
      {alExt && alExt.sources.length > 0 && (
        <HindalcoSourceReferencesSection
          subjectName={material.name}
          sources={alExt.sources}
        />
      )}

      {/* 10. TECHNICAL INFORMATION NOTICE */}
      <TechnicalInformationNotice
        subjectName={material.name}
        quoteHref={materialQuoteHref}
        isAluminiumHindalco={isAluminiumHindalco}
      />

      {/* 11. ENQUIRY CTA */}
      <EnquiryCTA
        subjectContext={material.name}
        title={`Looking for ${material.name} in a Specific Grade or Form?`}
        description="Share your required grade, product form, dimensions, applicable standard, and quantity. Our sales desk will prepare a quotation."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo={materialQuoteHref}
        variant="navy"
      />
    </article>
  )
}
