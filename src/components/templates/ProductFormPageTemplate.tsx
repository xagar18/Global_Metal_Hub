import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Mail,
  Phone,
  Ruler,
} from 'lucide-react'
import { Link } from 'react-router'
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
import { buildCanonicalUrl } from '../../lib/seo/metadata.ts'
import type { ResolvedGradeProduct } from '../../types/catalog.ts'
import { Breadcrumbs } from '../catalog/Breadcrumbs.tsx'
import { EnquiryForm } from '../catalog/EnquiryForm.tsx'
import { ProductFormCard } from '../catalog/ProductFormCard.tsx'
import { TechnicalSpecificationTable } from '../catalog/TechnicalSpecificationTable.tsx'
import type { TechnicalSpecRow } from '../catalog/TechnicalSpecificationTable.tsx'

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

  // Build flexible per-product-form verified specifications table (NEVER mixes irrelevant fields)
  const coreSpecRows: TechnicalSpecRow[] = [
    { label: 'Material Category', value: material.name },
    { label: 'Material Grade', value: grade.name },
    { label: 'Product Form', value: productType.name },
    { label: 'Form Category', value: categoryLabel },
  ]

  if (assignment.sizeRange) {
    coreSpecRows.push({ label: 'Verified Size Range', value: assignment.sizeRange })
  }

  if (assignment.supplyConditions.length > 0) {
    coreSpecRows.push({
      label: 'Supply Conditions',
      value: assignment.supplyConditions.join(', '),
    })
  }

  if (assignment.specifications) {
    for (const field of specProfile.relevantFields) {
      const value = assignment.specifications[field.key]
      if (value && value.trim().length > 0) {
        coreSpecRows.push({ label: field.label, value })
      }
    }
  }

  // Dedicated Standards strictly scoped to THIS grade × product form
  const formStandardRows: TechnicalSpecRow[] =
    assignment.applicableStandards.map((std) => ({
      label: std.code,
      value: std.organization,
      notes: std.title ?? std.scope,
    }))

  // Verified available sizes table (if present in database)
  const hasVerifiedSizeTable =
    assignment.sizeTable?.status === 'verified' &&
    assignment.sizeTable.rows.length > 0

  // Verified variants (rendered ONLY when present and supported by data)
  const verifiedVariants = assignment.variants ?? []
  const hasVariantsSection =
    verifiedVariants.length > 0 || assignment.supplyConditions.length > 0

  const hasRelatedProducts =
    related.sameGradeOtherForms.length > 0 ||
    related.relatedGradesSameForm.length > 0

  return (
    <article>
      {/* 1. BREADCRUMBS */}
      <Breadcrumbs items={breadcrumbs} />

      {/* 2. PRODUCT HERO SECTION */}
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

              <div className="gmh-page-hero__actions">
                <a
                  href="#product-enquiry"
                  className="gmh-btn gmh-btn--accent gmh-btn--lg"
                >
                  <span>Request a Quote</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <Link
                  to={buildGradeUrl(material.slug, grade.slug)}
                  className="gmh-btn gmh-btn--secondary gmh-btn--lg"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Full {grade.name} Grade Specs</span>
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
                  {categoryLabel.toUpperCase()}
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="gmh-facts-bar" aria-label={`${pageTitle} summary`}>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Material</span>
              <span className="gmh-facts-bar__value">{material.name}</span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Grade</span>
              <span className="gmh-facts-bar__value">{grade.name}</span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Product Form</span>
              <span className="gmh-facts-bar__value">{productType.name}</span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Form Category</span>
              <span className="gmh-facts-bar__value">{categoryLabel}</span>
            </div>
          </div>
        </div>
      </header>

      {/* 3. PRODUCT OVERVIEW */}
      <section
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-labelledby="product-overview-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-grid gmh-grid--sidebar">
            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">Product Overview</span>
              <h2 id="product-overview-heading" className="gmh-h2">
                {pageTitle} Supply &amp; Characteristics
              </h2>
              <div className="gmh-prose">
                <p>{formDescription}</p>
                <p>{grade.description}</p>
                <p>{specProfile.enquiryGuidance}</p>
              </div>
            </div>

            <aside className="gmh-mat-overview-card">
              <h3 className="gmh-h4">Quick Reference</h3>
              <ul className="gmh-stack gmh-stack--sm">
                <li>
                  <a href="#product-specifications" className="gmh-link">
                    {productType.name} Specifications
                  </a>
                </li>
                <li>
                  <a href="#product-standards" className="gmh-link">
                    Applicable Standards
                  </a>
                </li>
                <li>
                  <a href="#available-dimensions" className="gmh-link">
                    Sizes &amp; Dimensions
                  </a>
                </li>
                <li>
                  <a href="#product-applications" className="gmh-link">
                    Applications &amp; Industries
                  </a>
                </li>
                <li>
                  <a href="#product-enquiry" className="gmh-link">
                    Enquire About {pageTitle}
                  </a>
                </li>
              </ul>

              <div
                className="gmh-stack gmh-stack--sm"
                style={{
                  paddingTop: 'var(--space-3)',
                  borderTop: '1px solid var(--color-border-subtle)',
                }}
              >
                <Link
                  to={buildGradeUrl(material.slug, grade.slug)}
                  className="gmh-btn gmh-btn--secondary gmh-btn--sm gmh-btn--block"
                >
                  All {grade.name} Product Forms
                </Link>
                <Link
                  to={buildMaterialUrl(material.slug)}
                  className="gmh-btn gmh-btn--ghost gmh-btn--sm gmh-btn--block"
                >
                  All {material.name} Grades
                </Link>
                <Link
                  to="/technical-resources"
                  className="gmh-btn gmh-btn--ghost gmh-btn--sm gmh-btn--block"
                >
                  Technical Resources &amp; Sizing Guides
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. FLEXIBLE PRODUCT SPECIFICATIONS */}
      <section
        id="product-specifications"
        className="gmh-section"
        aria-labelledby="product-specs-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-section-head" style={{ marginBottom: 0 }}>
            <span className="gmh-eyebrow">
              {productType.name} Specification Profile
            </span>
            <h2 id="product-specs-heading" className="gmh-section-head__title">
              {pageTitle} Specifications
            </h2>
            <p className="gmh-section-head__lead">
              Specification parameters below are tailored specifically to{' '}
              {productType.name.toLowerCase()} in {grade.name}. Unverified
              dimensional values are never assumed.
            </p>
          </div>

          <TechnicalSpecificationTable
            caption={`${pageTitle} — Core Technical Profile`}
            rows={coreSpecRows}
          />

          <div className="gmh-stack">
            <h3 className="gmh-h3">
              Key Specification Parameters for {productType.name}
            </h3>
            <div className="gmh-spec-params-grid">
              {specProfile.relevantFields.map((field) => {
                const verifiedValue = assignment.specifications?.[field.key]
                return (
                  <div key={field.key} className="gmh-spec-param-card">
                    <span className="gmh-spec-param-card__label">
                      {field.label}
                    </span>
                    <span className="gmh-spec-param-card__value">
                      {verifiedValue
                        ? verifiedValue
                        : 'Supplied per project specification on enquiry'}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5 & 6. PRODUCT STANDARDS & AVAILABLE SIZES / DIMENSIONS */}
      <section
        id="product-standards"
        className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
        aria-labelledby="standards-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          {/* Dedicated Standards Section (Strictly Isolated to This Grade × Form) */}
          <div className="gmh-stack">
            <span className="gmh-eyebrow">Standards &amp; Compliance</span>
            <h2 id="standards-heading" className="gmh-h2">
              {pageTitle} Standards
            </h2>

            {formStandardRows.length > 0 ? (
              <TechnicalSpecificationTable
                caption={`${pageTitle} — Verified Product Standards`}
                rows={formStandardRows}
              />
            ) : (
              <div className="gmh-spec-notice" role="status">
                <FileCheck2
                  className="gmh-spec-notice__icon"
                  aria-hidden="true"
                />
                <div className="gmh-spec-notice__body">
                  <p className="gmh-spec-notice__title">
                    Applicable Product Standards — Confirmed Per Order
                  </p>
                  <p className="gmh-spec-notice__text">
                    Audited ASTM, ASME, EN, DIN, ISO, API, or JIS specifications
                    applicable strictly to {pageTitle} are verified against your
                    manufacturing type and project bill of materials upon
                    enquiry. We do not assume standards across different grades
                    or product forms.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Available Sizes & Dimensions */}
          <div id="available-dimensions" className="gmh-stack">
            <span className="gmh-eyebrow">Dimensional Coverage</span>
            <h2 className="gmh-h2">Available Sizes &amp; Dimensions</h2>

            {hasVerifiedSizeTable && assignment.sizeTable ? (
              <div>
                <div className="gmh-table-wrap">
                  <table className="gmh-table gmh-table--striped">
                    <caption>{pageTitle} — Verified Dimensions</caption>
                    <thead>
                      <tr>
                        {assignment.sizeTable.columns.map((col) => (
                          <th key={col.key} scope="col">
                            {col.label}
                            {col.unit ? ` (${col.unit})` : ''}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {assignment.sizeTable.rows.map((row, rowIdx) => (
                        <tr key={`size-row-${rowIdx}`}>
                          {assignment.sizeTable!.columns.map((col) => (
                            <td key={col.key} className="gmh-tabular">
                              {row[col.key] ?? '—'}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {(assignment.sizeTable.sourceStandard ||
                  assignment.sizeTable.notes) && (
                  <p className="gmh-spec-source">
                    {assignment.sizeTable.sourceStandard && (
                      <>
                        Reference standard:{' '}
                        <span className="gmh-code-spec">
                          {assignment.sizeTable.sourceStandard}
                        </span>
                      </>
                    )}
                    {assignment.sizeTable.sourceStandard &&
                    assignment.sizeTable.notes
                      ? ' · '
                      : ''}
                    {assignment.sizeTable.notes}
                  </p>
                )}
              </div>
            ) : (
              <div className="gmh-dimensions-panel">
                <div className="gmh-cluster" style={{ alignItems: 'flex-start' }}>
                  <Ruler
                    size={20}
                    style={{
                      color: 'var(--color-text-heading)',
                      marginTop: '2px',
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  />
                  <div className="gmh-stack gmh-stack--sm">
                    <h3 className="gmh-h4">
                      Verified Size Availability Confirmed on Enquiry
                    </h3>
                    <p className="gmh-text-sm">
                      Global Metal Hub does not publish estimated inventory
                      tables. To check exact ready stock or mill supply sizes
                      for {pageTitle}, include the following{' '}
                      {productType.name.toLowerCase()} dimensions in your
                      enquiry below:
                    </p>
                  </div>
                </div>

                <div className="gmh-dimensions-axes">
                  {specProfile.sizeTableColumns.map((col) => (
                    <span key={col.key} className="gmh-badge gmh-badge--spec">
                      {col.label}
                      {col.unit ? ` (${col.unit})` : ''}
                    </span>
                  ))}
                </div>

                <div>
                  <a
                    href="#product-enquiry"
                    className="gmh-btn gmh-btn--primary gmh-btn--sm"
                  >
                    <span>Specify Required {productType.name} Dimensions</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. PRODUCT TYPES & VARIANTS (Strictly Conditional on Verified Data) */}
      {hasVariantsSection && (
        <section
          id="product-variants"
          className="gmh-section gmh-section--sm"
          aria-labelledby="variants-heading"
        >
          <div className="gmh-container gmh-container--wide">
            <div className="gmh-section-head">
              <span className="gmh-eyebrow">Manufacturing &amp; Supply Types</span>
              <h2 id="variants-heading" className="gmh-section-head__title">
                {pageTitle} Types &amp; Variants
              </h2>
            </div>

            {verifiedVariants.length > 0 ? (
              <div className="gmh-grid gmh-grid--cols-3">
                {verifiedVariants.map((variant) => (
                  <div
                    key={variant.name}
                    className="gmh-card gmh-card--compact"
                  >
                    <h3 className="gmh-h4">{variant.name}</h3>
                    {variant.description && (
                      <p
                        className="gmh-text-sm"
                        style={{ marginTop: 'var(--space-2)' }}
                      >
                        {variant.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="gmh-tag-list">
                {assignment.supplyConditions.map((cond) => (
                  <span key={cond} className="gmh-badge gmh-badge--navy">
                    {cond}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 8. INDUSTRIAL APPLICATIONS */}
      <section
        id="product-applications"
        className="gmh-section gmh-section--sm"
        aria-labelledby="form-apps-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-grid gmh-grid--split">
            <div className="gmh-stack">
              <span className="gmh-eyebrow">Industrial Uses</span>
              <h2 id="form-apps-heading" className="gmh-h2">
                Applications of {pageTitle}
              </h2>
              <ul className="gmh-bullet-list">
                {applications.map((app) => (
                  <li key={app} className="gmh-bullet-list__item">
                    <CheckCircle2
                      className="gmh-bullet-list__icon"
                      aria-hidden="true"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="gmh-stack">
              <span className="gmh-eyebrow">Target Sectors</span>
              <h2 className="gmh-h2">Industries Supplied</h2>
              <p className="gmh-text-sm">
                {pageTitle} are supplied to engineering and procurement teams
                across these sectors:
              </p>
              <div className="gmh-grid gmh-grid--cols-2 gmh-grid--tight">
                {grade.industries.map((ind) => (
                  <Link key={ind} to="/industries" className="gmh-industry-card">
                    <span className="gmh-industry-card__title">{ind}</span>
                    <span className="gmh-industry-card__meta">
                      {grade.name} · {productType.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. RELATED PRODUCTS (Same Grade Other Forms + Related Grades Same Form) */}
      {hasRelatedProducts && (
        <section
          id="related-products"
          className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
          aria-labelledby="related-products-heading"
        >
          <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
            <div
              className="gmh-section-head gmh-section-head--split"
              style={{ marginBottom: 0 }}
            >
              <div className="gmh-section-head__body">
                <span className="gmh-eyebrow">Related Products</span>
                <h2
                  id="related-products-heading"
                  className="gmh-section-head__title"
                >
                  Explore Related Forms &amp; Grades
                </h2>
                <p className="gmh-section-head__lead">
                  Navigate directly to other assigned product forms in{' '}
                  {grade.name} or compare {productType.name.toLowerCase()} in
                  closely related alloy grades.
                </p>
              </div>
              <Link
                to={buildGradeUrl(material.slug, grade.slug)}
                className="gmh-link gmh-link--arrow"
              >
                <span>All {grade.name} Products</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            {related.sameGradeOtherForms.length > 0 && (
              <div className="gmh-stack">
                <h3 className="gmh-h3">Other Product Forms in {grade.name}</h3>
                <div className="gmh-grid gmh-grid--cols-3">
                  {related.sameGradeOtherForms.map((sibling) => (
                    <ProductFormCard
                      key={sibling.href}
                      item={sibling}
                      showQuoteAction={false}
                    />
                  ))}
                </div>
              </div>
            )}

            {related.relatedGradesSameForm.length > 0 && (
              <div className="gmh-stack">
                <h3 className="gmh-h3">
                  {productType.name} in Related Grades
                </h3>
                <div className="gmh-grid gmh-grid--cols-3">
                  {related.relatedGradesSameForm.map((relProduct) => (
                    <ProductFormCard
                      key={relProduct.href}
                      item={relProduct}
                      showQuoteAction={false}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 10. INLINE AUTO-PREFILLED PRODUCT ENQUIRY SECTION */}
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
              heading={`Enquire About ${pageTitle}`}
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
                  For urgent bills of materials or multi-line project packages
                  covering {pageTitle}, reach our commercial team directly:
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
                  <Link
                    to={buildEnquiryUrl({
                      materialSlug: material.slug,
                      gradeSlug: grade.slug,
                      productSlug: productType.slug,
                    })}
                    className="gmh-link gmh-link--arrow"
                  >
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
                  <Link
                    to="/quality"
                    className="gmh-link gmh-link--arrow"
                  >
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
