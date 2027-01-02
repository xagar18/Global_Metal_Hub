import { ArrowRight, FileCheck2, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import { EnquiryCTA } from '../components/catalog/EnquiryCTA.tsx'
import { CorporatePageHero } from '../components/corporate/CorporatePageHero.tsx'
import { FeatureCardGrid } from '../components/corporate/FeatureCardGrid.tsx'
import { AeoQuickAnswer } from '../components/technical/AeoQuickAnswer.tsx'
import { TechnicalFaqSection } from '../components/technical/TechnicalFaqSection.tsx'
import { EDITORIAL_PHOTOS } from '../lib/catalog/media.ts'
import { getSiteConfig, PRODUCTS_ROOT_PATH } from '../lib/catalog/queries.ts'
import { qualityPageData } from '../lib/corporate/index.ts'
import { CORPORATE_AEO_FAQS, getCorporateAeoBrief } from '../lib/seo/aeo.ts'

export function QualityPage() {
  const site = getSiteConfig()
  const aeoBrief = getCorporateAeoBrief('/quality')
  const pageFaqs = CORPORATE_AEO_FAQS['/quality'] ?? []
  const hasVerifiedCerts =
    qualityPageData.certifications.verified &&
    qualityPageData.certifications.items.length > 0

  return (
    <article>
      <CorporatePageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Quality & Certifications' },
        ]}
        eyebrow={qualityPageData.eyebrow}
        title={qualityPageData.heading}
        lead={qualityPageData.lead}
        primaryCta={{
          label: 'Request Documentation / Quote',
          to: '/request-a-quote?topic=MTC',
          variant: 'accent',
        }}
        secondaryCta={{
          label: 'Coating & Surface Treatments',
          to: '/coating-and-surface-treatments',
        }}
        visual={{
          src: EDITORIAL_PHOTOS.qualityInspection.src,
          alt: EDITORIAL_PHOTOS.qualityInspection.alt,
          captionLeft: 'Traceability, MTCs & Standards Alignment',
          captionRight: 'QUALITY FOCUS',
          width: EDITORIAL_PHOTOS.qualityInspection.width,
          height: EDITORIAL_PHOTOS.qualityInspection.height,
        }}
      />

      {aeoBrief && <AeoQuickAnswer brief={aeoBrief} />}

      {/* Overview */}
      <section
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-labelledby="quality-overview-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-grid gmh-grid--sidebar">
            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">Assurance Framework</span>
              <h2 id="quality-overview-heading" className="gmh-h2">
                Disciplined Documentation for Industrial Supply
              </h2>
              <div className="gmh-prose">
                {qualityPageData.overviewParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <aside className="gmh-mat-overview-card">
              <h3 className="gmh-h4">Related Supply Pages</h3>
              <p className="gmh-text-sm">
                Explore value-added surface treatments coordinated through our
                supply network or review technical specifications by grade.
              </p>
              <Link
                to="/coating-and-surface-treatments"
                className="gmh-btn gmh-btn--primary gmh-btn--sm gmh-btn--block"
              >
                <span>Coating &amp; Surface Treatments</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                to="/technical-resources"
                className="gmh-btn gmh-btn--secondary gmh-btn--sm gmh-btn--block"
              >
                Technical Resources
              </Link>
              <Link
                to={PRODUCTS_ROOT_PATH}
                className="gmh-btn gmh-btn--ghost gmh-btn--sm gmh-btn--block"
              >
                Browse Product Catalogue
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* 5 Core Quality Pillars */}
      <section
        className="gmh-section"
        aria-labelledby="quality-pillars-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head">
            <span className="gmh-eyebrow">Core Documentation Scope</span>
            <h2
              id="quality-pillars-heading"
              className="gmh-section-head__title"
            >
              Traceability, MTCs &amp; Inspection Coordination
            </h2>
          </div>

          <FeatureCardGrid items={qualityPageData.pillars} columns={3} />
        </div>
      </section>

      {/* International Material Standards */}
      <section
        className="gmh-section gmh-section--gold-soft"
        aria-labelledby="quality-standards-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-section-head" style={{ marginBottom: 0 }}>
            <span className="gmh-eyebrow">Applicable Standards</span>
            <h2
              id="quality-standards-heading"
              className="gmh-section-head__title"
            >
              {qualityPageData.standardsNote.heading}
            </h2>
            <p className="gmh-section-head__lead">
              {qualityPageData.standardsNote.summary}
            </p>
          </div>

          <div className="gmh-grid gmh-grid--cols-2">
            {qualityPageData.standardsNote.standardFamilies.map((std) => (
              <div key={std.code} className="gmh-card gmh-card--compact">
                <div className="gmh-card__header">
                  <h3 className="gmh-card__title">{std.code}</h3>
                  <span className="gmh-badge gmh-badge--spec">Reference</span>
                </div>
                <p
                  className="gmh-text-xs"
                  style={{
                    fontWeight: 'var(--weight-semibold)',
                    color: 'var(--color-text-heading)',
                    marginBottom: 'var(--space-2)',
                  }}
                >
                  {std.name}
                </p>
                <p className="gmh-card__body">{std.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Company Certifications (Strictly Verified-Only Display) */}
      <section
        className="gmh-section gmh-section--sm"
        aria-labelledby="quality-certs-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack">
          <div className="gmh-section-head" style={{ marginBottom: 0 }}>
            <span className="gmh-eyebrow">Company Credentials</span>
            <h2
              id="quality-certs-heading"
              className="gmh-section-head__title"
            >
              Certifications &amp; Mill Documentation
            </h2>
          </div>

          {hasVerifiedCerts ? (
            <div className="gmh-grid gmh-grid--cols-3">
              {qualityPageData.certifications.items.map((cert) => (
                <div key={cert.certificateNumber} className="gmh-card">
                  <div className="gmh-card__header">
                    <h3 className="gmh-card__title">{cert.name}</h3>
                    <ShieldCheck size={18} aria-hidden="true" />
                  </div>
                  <p className="gmh-text-xs gmh-code-spec">
                    {cert.issuingBody} · {cert.certificateNumber}
                  </p>
                  <p
                    className="gmh-card__body"
                    style={{ marginTop: 'var(--space-3)' }}
                  >
                    {cert.scope}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="gmh-grid gmh-grid--cols-2">
              <div className="gmh-card gmh-card--compact">
                <div className="gmh-card__header">
                  <h3 className="gmh-card__title">Verified Trade Registration</h3>
                  <ShieldCheck size={18} aria-hidden="true" />
                </div>
                <dl className="gmh-mat-overview-list" style={{ marginTop: 'var(--space-3)' }}>
                  <div className="gmh-mat-overview-row">
                    <dt>Trade Name</dt>
                    <dd>{site.tradeName ?? site.brandName}</dd>
                  </div>
                  <div className="gmh-mat-overview-row">
                    <dt>GSTIN</dt>
                    <dd className="gmh-code-spec">{site.contact.gstin}</dd>
                  </div>
                  {site.contact.headquartersLocation && (
                    <div className="gmh-mat-overview-row">
                      <dt>Headquarters</dt>
                      <dd>{site.contact.headquartersLocation}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="gmh-card gmh-card--compact">
                <div className="gmh-card__header">
                  <h3 className="gmh-card__title">Order-Specific Mill Documentation</h3>
                  <FileCheck2 size={18} aria-hidden="true" />
                </div>
                <p className="gmh-card__body" style={{ marginTop: 'var(--space-3)' }}>
                  Global Metal Hub publishes only officially verified company
                  credentials and never displays unverified accreditation badges.
                  Producing-mill EN 10204 3.1 Mill Test Certificates (MTC),
                  heat-number traceability sheets, and third-party inspection
                  dossiers are coordinated and supplied with confirmed orders.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <TechnicalFaqSection
        headingId="quality-faqs-heading"
        subjectName="Quality Documentation & Mill Test Certificates"
        faqs={pageFaqs}
      />

      <EnquiryCTA
        subjectContext="Quality Documentation & MTC Requirements"
        title="Have Specific Inspection or MTC Requirements?"
        description="Include your required material standard, EN 10204 certificate level, or third-party inspection protocol in your quotation enquiry."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo="/request-a-quote?topic=MTC"
        variant="navy"
      />
    </article>
  )
}
