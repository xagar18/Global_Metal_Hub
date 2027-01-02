import {
  Building2,
  Clock,
  FileText,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react'
import { useSearchParams } from 'react-router'
import { CorporatePageHero } from '../components/corporate/CorporatePageHero.tsx'
import { EnquiryForm } from '../components/forms/EnquiryForm.tsx'
import { AeoQuickAnswer } from '../components/technical/AeoQuickAnswer.tsx'
import { TechnicalFaqSection } from '../components/technical/TechnicalFaqSection.tsx'
import { EDITORIAL_PHOTOS } from '../lib/catalog/media.ts'
import { getSiteConfig } from '../lib/catalog/queries.ts'
import { contactPageData } from '../lib/corporate/index.ts'
import { CORPORATE_AEO_FAQS, getCorporateAeoBrief } from '../lib/seo/aeo.ts'

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const site = getSiteConfig()
  const aeoBrief = getCorporateAeoBrief('/contact')
  const pageFaqs = CORPORATE_AEO_FAQS['/contact'] ?? []

  const prefillMaterial = searchParams.get('material') ?? ''
  const prefillGrade = searchParams.get('grade') ?? ''
  const prefillForm =
    searchParams.get('form') ?? searchParams.get('product') ?? ''
  const prefillTopic = searchParams.get('topic') ?? ''

  const hasVerifiedAddress =
    contactPageData.businessAddress.verified &&
    Boolean(contactPageData.businessAddress.line1)
  const hasVerifiedWhatsApp =
    contactPageData.whatsapp.verified &&
    Boolean(contactPageData.whatsapp.number)
  const hasVerifiedMap =
    contactPageData.googleMaps.verified &&
    Boolean(contactPageData.googleMaps.embedUrl)
  const hasVerifiedHours =
    contactPageData.businessHours.verified &&
    Boolean(contactPageData.businessHours.label)

  const addressLines = hasVerifiedAddress
    ? [
        contactPageData.businessAddress.line1,
        contactPageData.businessAddress.line2,
        [
          contactPageData.businessAddress.city,
          [
            contactPageData.businessAddress.state,
            contactPageData.businessAddress.postalCode,
          ]
            .filter(Boolean)
            .join(' – '),
        ]
          .filter(Boolean)
          .join(', '),
        contactPageData.businessAddress.country,
      ].filter(Boolean)
    : []

  const whatsappDirectUrl =
    hasVerifiedWhatsApp && contactPageData.whatsapp.number
      ? `https://wa.me/${contactPageData.whatsapp.number.replace(/\D/g, '')}?text=${encodeURIComponent('Hello Global Metal Hub, I would like to share a metal supply enquiry.')}`
      : null

  return (
    <article>
      <CorporatePageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact Us' },
        ]}
        eyebrow={contactPageData.eyebrow}
        title={contactPageData.heading}
        lead={contactPageData.lead}
        visual={{
          src: EDITORIAL_PHOTOS.exportLogistics.src,
          alt: EDITORIAL_PHOTOS.exportLogistics.alt,
          captionLeft: 'Mumbai Trade Desk · Domestic & International Export',
          captionRight: 'SALES DESK',
          width: EDITORIAL_PHOTOS.exportLogistics.width,
          height: EDITORIAL_PHOTOS.exportLogistics.height,
        }}
      />

      {aeoBrief && <AeoQuickAnswer brief={aeoBrief} />}

      <section
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-label="Direct contact channels and enquiry form"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-enquiry-layout">
            {/* Reusable Medium-Sized Contact / Prefilled Enquiry Form */}
            <EnquiryForm
              key={`${prefillMaterial}|${prefillGrade}|${prefillForm}|${prefillTopic}`}
              idPrefix="contact-rfq"
              eyebrow="Quick Enquiry"
              heading="Send a Message or Enquiry"
              intro={contactPageData.salesDeskNote}
              submitLabel="Send Enquiry"
              initialMaterialSlug={prefillMaterial}
              initialGradeSlug={prefillGrade}
              initialProductSlug={prefillForm}
              initialTopic={prefillTopic}
            />

            {/* Verified Company Contact Sidebar */}
            <aside className="gmh-stack gmh-stack--md" aria-label="Verified company contact information">
              <div className="gmh-mat-overview-card">
                <span className="gmh-eyebrow">Direct Trade Contact</span>
                <h2 className="gmh-h3">{site.brandName}</h2>
                <p className="gmh-text-sm">
                  Verified commercial contact details for domestic and
                  international industrial metal enquiries.
                </p>

                <dl className="gmh-mat-overview-list">
                  <div className="gmh-mat-overview-row">
                    <dt>
                      <span className="gmh-cluster" style={{ gap: '6px' }}>
                        <Mail size={14} aria-hidden="true" />
                        <span>Sales Email</span>
                      </span>
                    </dt>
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
                    <dt>
                      <span className="gmh-cluster" style={{ gap: '6px' }}>
                        <Phone size={14} aria-hidden="true" />
                        <span>Telephone</span>
                      </span>
                    </dt>
                    <dd>
                      <a
                        href={site.contact.phoneHref}
                        className="gmh-link gmh-code-spec"
                      >
                        {site.contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>

                  {site.tradeName && (
                    <div className="gmh-mat-overview-row">
                      <dt>
                        <span className="gmh-cluster" style={{ gap: '6px' }}>
                          <Building2 size={14} aria-hidden="true" />
                          <span>Trade Name</span>
                        </span>
                      </dt>
                      <dd>{site.tradeName}</dd>
                    </div>
                  )}

                  <div className="gmh-mat-overview-row">
                    <dt>
                      <span className="gmh-cluster" style={{ gap: '6px' }}>
                        <FileText size={14} aria-hidden="true" />
                        <span>GSTIN</span>
                      </span>
                    </dt>
                    <dd className="gmh-code-spec">{site.contact.gstin}</dd>
                  </div>

                  {hasVerifiedHours && contactPageData.businessHours.label && (
                    <div className="gmh-mat-overview-row">
                      <dt>
                        <span className="gmh-cluster" style={{ gap: '6px' }}>
                          <Clock size={14} aria-hidden="true" />
                          <span>Business Hours</span>
                        </span>
                      </dt>
                      <dd>{contactPageData.businessHours.label}</dd>
                    </div>
                  )}
                </dl>

                <div className="gmh-stack gmh-stack--sm">
                  <a
                    href={`mailto:${site.contact.salesEmail}?subject=${encodeURIComponent('Trade Enquiry — Global Metal Hub')}`}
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
                  {whatsappDirectUrl && (
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gmh-btn gmh-btn--outline-gold gmh-btn--block"
                    >
                      <MessageSquare size={15} aria-hidden="true" />
                      <span>
                        WhatsApp{' '}
                        {contactPageData.whatsapp.display ?? 'Sales Desk'}
                      </span>
                    </a>
                  )}
                </div>
              </div>

              {/* Verified Business Address (Shown ONLY when verified address is supplied) */}
              {hasVerifiedAddress && addressLines.length > 0 && (
                <div className="gmh-card gmh-card--subtle gmh-stack gmh-stack--sm">
                  <div className="gmh-cluster">
                    <MapPin size={16} aria-hidden="true" />
                    <h3 className="gmh-h4">Registered Office Address</h3>
                  </div>
                  <address
                    className="gmh-text-sm"
                    style={{ fontStyle: 'normal' }}
                  >
                    {addressLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </address>
                  {contactPageData.googleMaps.verified &&
                    contactPageData.googleMaps.directionsUrl && (
                      <a
                        href={contactPageData.googleMaps.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gmh-link gmh-text-sm"
                      >
                        Open in Google Maps
                      </a>
                    )}
                </div>
              )}

              {/* Verified Google Map Embed (Shown ONLY when verified address & map URL exist) */}
              {hasVerifiedMap && contactPageData.googleMaps.embedUrl && (
                <iframe
                  title={`${site.brandName} office location map`}
                  src={contactPageData.googleMaps.embedUrl}
                  className="gmh-map-frame"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </aside>
          </div>
        </div>
      </section>

      <TechnicalFaqSection
        headingId="contact-faqs-heading"
        subjectName="Global Metal Hub Trade Desk"
        faqs={pageFaqs}
      />
    </article>
  )
}
