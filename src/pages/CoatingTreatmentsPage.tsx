import { ArrowRight, Info } from 'lucide-react'
import { Link } from 'react-router'
import { EnquiryCTA } from '../components/catalog/EnquiryCTA.tsx'
import { CorporatePageHero } from '../components/corporate/CorporatePageHero.tsx'
import { AeoQuickAnswer } from '../components/technical/AeoQuickAnswer.tsx'
import { TechnicalFaqSection } from '../components/technical/TechnicalFaqSection.tsx'
import { EDITORIAL_PHOTOS } from '../lib/catalog/media.ts'
import { PRODUCTS_ROOT_PATH } from '../lib/catalog/queries.ts'
import { coatingsPageData } from '../lib/corporate/index.ts'
import { CORPORATE_AEO_FAQS, getCorporateAeoBrief } from '../lib/seo/aeo.ts'

export function CoatingTreatmentsPage() {
  const aeoBrief = getCorporateAeoBrief('/coating-and-surface-treatments')
  const pageFaqs = CORPORATE_AEO_FAQS['/coating-and-surface-treatments'] ?? []
  return (
    <article>
      <CorporatePageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Quality & Certifications', href: '/quality' },
          { label: 'Coating & Surface Treatments' },
        ]}
        eyebrow={coatingsPageData.eyebrow}
        badge="Enquiry-Based Supply Options"
        title={coatingsPageData.heading}
        lead={coatingsPageData.lead}
        primaryCta={{
          label: 'Submit Surface Finish Enquiry',
          to: '/request-a-quote?topic=Coating%20%26%20Surface%20Treatment',
          variant: 'accent',
        }}
        secondaryCta={{
          label: 'Explore Material Range',
          to: PRODUCTS_ROOT_PATH,
        }}
        visual={{
          src: EDITORIAL_PHOTOS.surfaceTreatments.src,
          alt: EDITORIAL_PHOTOS.surfaceTreatments.alt,
          captionLeft: 'Supply-Network Surface & Coating Coordination',
          captionRight: 'ON ENQUIRY',
          width: EDITORIAL_PHOTOS.surfaceTreatments.width,
          height: EDITORIAL_PHOTOS.surfaceTreatments.height,
        }}
      />

      {aeoBrief && <AeoQuickAnswer brief={aeoBrief} />}

      {/* Explicit Supplier-Network Disclosure */}
      <section
        className="gmh-section gmh-section--sm gmh-section--grey gmh-section--bordered-bottom"
        aria-label="Supply network scope"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-spec-notice">
            <Info className="gmh-spec-notice__icon" aria-hidden="true" />
            <div className="gmh-spec-notice__body">
              <p className="gmh-spec-notice__title">
                Coordinated Through Qualified Mills &amp; Approved Supply
                Partners
              </p>
              <p className="gmh-spec-notice__text">
                {coatingsPageData.networkDisclosure}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Surface Treatments & Coating Options */}
      <section
        className="gmh-section"
        aria-labelledby="coatings-options-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head">
            <span className="gmh-eyebrow">Enquiry-Based Requirements</span>
            <h2
              id="coatings-options-heading"
              className="gmh-section-head__title"
            >
              Surface Finishes &amp; Protective Treatment Options
            </h2>
            <p className="gmh-section-head__lead">
              Feasibility, applicable standards, and lead time for each surface
              condition are confirmed per grade, product form, and order volume.
            </p>
          </div>

          <div className="gmh-grid gmh-grid--cols-2">
            {coatingsPageData.treatments.map((item) => (
              <div key={item.id} className="gmh-treatment-card">
                <div className="gmh-cluster gmh-cluster--between">
                  <h3 className="gmh-h3">{item.name}</h3>
                  <span className="gmh-badge gmh-badge--gold">
                    {item.availabilityStatus === 'confirmed_network'
                      ? 'Supply Network Option'
                      : 'Enquiry-Based Requirement'}
                  </span>
                </div>

                <p className="gmh-text-sm">{item.summary}</p>

                <div className="gmh-treatment-card__meta">
                  <p>
                    <strong style={{ color: 'var(--color-text-heading)' }}>
                      Typical Material Relevance:{' '}
                    </strong>
                    {item.applicableMaterialsNote}
                  </p>
                  <p>
                    <strong style={{ color: 'var(--color-text-heading)' }}>
                      What to Specify:{' '}
                    </strong>
                    {item.enquiryGuidance}
                  </p>
                </div>

                <div style={{ marginTop: 'auto' }}>
                  <Link
                    to={`/request-a-quote?topic=${encodeURIComponent(item.name)}`}
                    className="gmh-link gmh-link--arrow"
                  >
                    <span>Enquire About {item.name}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TechnicalFaqSection
        headingId="coatings-faqs-heading"
        subjectName="Coating & Surface Treatments"
        faqs={pageFaqs}
      />

      <EnquiryCTA
        subjectContext="Coating & Surface Treatment Requirements"
        title="Need Specific Surface Finishes or Protective Coatings?"
        description="Specify your material grade, product form, target finish or coating system, and quantity so our team can confirm availability across our supply network."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo="/request-a-quote?topic=Coating%20%26%20Surface%20Treatment"
        variant="navy"
      />
    </article>
  )
}
