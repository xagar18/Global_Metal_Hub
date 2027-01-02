import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router'
import { EnquiryCTA } from '../components/catalog/EnquiryCTA.tsx'
import { MaterialCard } from '../components/catalog/MaterialCard.tsx'
import { CorporatePageHero } from '../components/corporate/CorporatePageHero.tsx'
import { FeatureCardGrid } from '../components/corporate/FeatureCardGrid.tsx'
import { AeoQuickAnswer } from '../components/technical/AeoQuickAnswer.tsx'
import { TechnicalFaqSection } from '../components/technical/TechnicalFaqSection.tsx'
import { EDITORIAL_PHOTOS } from '../lib/catalog/media.ts'
import { getNavigationConfig } from '../lib/catalog/navigation.ts'
import {
  getAllMaterials,
  getAllProductTypes,
  getIndustrySummary,
  getSiteConfig,
  PRODUCTS_ROOT_PATH,
} from '../lib/catalog/queries.ts'
import { companyAboutData } from '../lib/corporate/index.ts'
import { CORPORATE_AEO_FAQS, getCorporateAeoBrief } from '../lib/seo/aeo.ts'

export function AboutPage() {
  const site = getSiteConfig()
  const navConfig = getNavigationConfig()
  const materials = getAllMaterials()
  const productTypes = getAllProductTypes()
  const industries = getIndustrySummary().slice(0, 8)
  const totalGrades = materials.reduce((sum, m) => sum + m.grades.length, 0)
  const aeoBrief = getCorporateAeoBrief('/about')
  const pageFaqs = CORPORATE_AEO_FAQS['/about'] ?? []

  return (
    <article>
      <CorporatePageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About Us' },
        ]}
        eyebrow={companyAboutData.eyebrow}
        badge={companyAboutData.roleBadge}
        title={companyAboutData.heading}
        lead={companyAboutData.lead}
        primaryCta={{
          label: 'Explore Product Catalogue',
          to: PRODUCTS_ROOT_PATH,
          variant: 'primary',
        }}
        secondaryCta={{
          label: 'Request a Quote',
          to: '/request-a-quote',
        }}
        visual={{
          src: EDITORIAL_PHOTOS.stockyard.src,
          alt: EDITORIAL_PHOTOS.stockyard.alt,
          captionLeft: 'Industrial Metals Supplier, Stockist & Exporter',
          captionRight: 'GLOBAL TRADE',
          width: EDITORIAL_PHOTOS.stockyard.width,
          height: EDITORIAL_PHOTOS.stockyard.height,
        }}
        facts={[
          { label: 'Business Model', value: 'Supplier & Exporter' },
          { label: 'Material Categories', value: String(materials.length) },
          { label: 'Alloy Grades', value: String(totalGrades) },
          { label: 'Product Form Types', value: String(productTypes.length) },
        ]}
      />

      {aeoBrief && <AeoQuickAnswer brief={aeoBrief} />}

      {/* Company Role & Introduction */}
      <section
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-labelledby="about-role-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-grid gmh-grid--split">
            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">Who We Are</span>
              <h2 id="about-role-heading" className="gmh-h2">
                Focused on Industrial Metal Supply &amp; Export Execution
              </h2>
              <div className="gmh-prose">
                {companyAboutData.introductionParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="gmh-stack">
              <span className="gmh-eyebrow">Procurement Support</span>
              <h2 className="gmh-h3">
                {companyAboutData.sourcingPrinciplesHeading}
              </h2>
              <ul className="gmh-bullet-list">
                {companyAboutData.sourcingPrinciples.map((principle) => (
                  <li key={principle} className="gmh-bullet-list__item">
                    <CheckCircle2
                      className="gmh-bullet-list__icon"
                      aria-hidden="true"
                    />
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>

              {companyAboutData.officialDetails && (
                <div className="gmh-mat-overview-card" style={{ marginTop: 'var(--space-2)' }}>
                  <span className="gmh-eyebrow">Registered Business Identity</span>
                  <dl className="gmh-mat-overview-list">
                    <div className="gmh-mat-overview-row">
                      <dt>Trade Name</dt>
                      <dd>{companyAboutData.officialDetails.tradeName}</dd>
                    </div>
                    <div className="gmh-mat-overview-row">
                      <dt>GSTIN</dt>
                      <dd className="gmh-code-spec">
                        {companyAboutData.officialDetails.gstin}
                      </dd>
                    </div>
                    <div className="gmh-mat-overview-row">
                      <dt>Sales Desk</dt>
                      <dd>
                        <a
                          href={`mailto:${site.contact.salesEmail}`}
                          className="gmh-link gmh-code-spec"
                        >
                          {site.contact.salesEmail}
                        </a>
                      </dd>
                    </div>
                    <div className="gmh-mat-overview-row">
                      <dt>Registered Office</dt>
                      <dd>
                        <address style={{ fontStyle: 'normal' }}>
                          {companyAboutData.officialDetails.registeredOfficeAddress}
                        </address>
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Supply Approach Pillars */}
      <section
        className="gmh-section"
        aria-labelledby="about-approach-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head">
            <span className="gmh-eyebrow">How We Work</span>
            <h2 id="about-approach-heading" className="gmh-section-head__title">
              {companyAboutData.supplyApproachHeading}
            </h2>
            <p className="gmh-section-head__lead">
              {companyAboutData.supplyApproachLead}
            </p>
          </div>

          <FeatureCardGrid
            items={companyAboutData.supplyApproachPillars}
            columns={2}
          />
        </div>
      </section>

      {/* Data-Driven Portfolio Overview */}
      <section
        className="gmh-section gmh-section--gold-soft"
        aria-labelledby="about-portfolio-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">Product Portfolio</span>
              <h2
                id="about-portfolio-heading"
                className="gmh-section-head__title"
              >
                Ferrous, Non-Ferrous &amp; Specialty Material Range
              </h2>
              <p className="gmh-section-head__lead">
                Our catalogue covers {materials.length} material categories and{' '}
                {totalGrades} industrial alloy grades available across selected
                tubular, flat-rolled, bar, piping, and structural product forms.
              </p>
            </div>
            <Link to={PRODUCTS_ROOT_PATH} className="gmh-link gmh-link--arrow">
              <span>View All {materials.length} Categories</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="gmh-grid gmh-grid--cols-4">
            {materials.slice(0, 8).map((mat) => (
              <MaterialCard
                key={mat.id}
                material={mat}
                groupLabel={
                  navConfig.productsMenu.materialGroupLabels[mat.category]
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served Summary */}
      <section
        className="gmh-section gmh-section--sm"
        aria-labelledby="about-industries-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">Sectors Supported</span>
              <h2
                id="about-industries-heading"
                className="gmh-section-head__title"
              >
                Industries We Supply
              </h2>
            </div>
            <Link to="/industries" className="gmh-link gmh-link--arrow">
              <span>Explore All Industries</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="gmh-grid gmh-grid--cols-4">
            {industries.map((ind) => (
              <Link key={ind.name} to="/industries" className="gmh-industry-card">
                <span className="gmh-industry-card__title">{ind.name}</span>
                <span className="gmh-industry-card__meta">
                  {ind.materialCount}{' '}
                  {ind.materialCount === 1
                    ? 'material category'
                    : 'material categories'}{' '}
                  · {ind.gradeCount} {ind.gradeCount === 1 ? 'grade' : 'grades'}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TechnicalFaqSection
        headingId="about-faqs-heading"
        subjectName="Global Metal Hub"
        faqs={pageFaqs}
      />

      <EnquiryCTA
        subjectContext="Global Metal Hub Supply Enquiry"
        title="Ready to Source Industrial Metals for Your Next Project?"
        description="Share your material specification, grade, product form, dimensions, and quantity with our commercial trading desk."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo="/request-a-quote"
        variant="navy"
      />
    </article>
  )
}
