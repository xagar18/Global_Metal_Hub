import { CheckCircle2, Mail, Phone } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { CorporatePageHero } from '../components/corporate/CorporatePageHero.tsx'
import { EnquiryForm } from '../components/forms/EnquiryForm.tsx'
import { AeoQuickAnswer } from '../components/technical/AeoQuickAnswer.tsx'
import { TechnicalFaqSection } from '../components/technical/TechnicalFaqSection.tsx'
import { EDITORIAL_PHOTOS } from '../lib/catalog/media.ts'
import { getSiteConfig } from '../lib/catalog/queries.ts'
import { CORPORATE_AEO_FAQS, getCorporateAeoBrief } from '../lib/seo/aeo.ts'

const RFQ_CHECKLIST = [
  'Material Category, Alloy Grade & Product Form (pre-populated when opened from a product page)',
  'Dimensions, Outside Diameter / Width × Length, and Wall Thickness or Pipe Schedule',
  'Estimated Quantity (metric tons, meters, lengths, or piece count)',
  'Applicable Material Standard (e.g., ASTM, ASME, EN, DIN, API) and MTC requirements',
  'Delivery City, Country, or International Destination Port',
] as const

export function RequestQuotePage() {
  const [searchParams] = useSearchParams()
  const site = getSiteConfig()
  const aeoBrief = getCorporateAeoBrief('/request-a-quote')
  const pageFaqs = CORPORATE_AEO_FAQS['/request-a-quote'] ?? []

  const prefillMaterial = searchParams.get('material') ?? ''
  const prefillGrade = searchParams.get('grade') ?? ''
  const prefillForm =
    searchParams.get('form') ?? searchParams.get('product') ?? ''
  const prefillTopic = searchParams.get('topic') ?? ''
  const prefillQty = searchParams.get('qty') ?? ''
  const prefillDims = searchParams.get('dims') ?? ''
  const prefillThickness = searchParams.get('thickness') ?? ''
  const prefillNotes = searchParams.get('notes') ?? ''

  return (
    <article>
      <CorporatePageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Request a Quote' },
        ]}
        eyebrow="Commercial Quotation Desk"
        title="Request an Industrial Metal Quotation"
        lead="Share your required material category, grade, product form, dimensions, quantity, and delivery destination. Product selections opened from catalogue pages are prefilled automatically."
        visual={{
          src: EDITORIAL_PHOTOS.hero.src,
          alt: EDITORIAL_PHOTOS.hero.alt,
          captionLeft: 'Structured B2B Quotation & BOQ Desk',
          captionRight: 'EXPORT RFQ',
          width: EDITORIAL_PHOTOS.hero.width,
          height: EDITORIAL_PHOTOS.hero.height,
        }}
      />

      {aeoBrief && <AeoQuickAnswer brief={aeoBrief} />}

      <section
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-label="Request a quote form"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-enquiry-layout">
            <EnquiryForm
              key={`${prefillMaterial}|${prefillGrade}|${prefillForm}|${prefillTopic}|${prefillQty}|${prefillDims}|${prefillThickness}|${prefillNotes}`}
              idPrefix="quote-rfq"
              eyebrow="Structured RFQ"
              heading="Quotation Details"
              intro="Fill in your contact, product, and delivery requirements below. You may adjust any auto-populated material or grade selection."
              initialMaterialSlug={prefillMaterial}
              initialGradeSlug={prefillGrade}
              initialProductSlug={prefillForm}
              initialTopic={prefillTopic}
              initialQuantity={prefillQty}
              initialDimensions={prefillDims}
              initialThickness={prefillThickness}
              initialAdditionalRequirements={prefillNotes}
            />

            <aside className="gmh-stack gmh-stack--md">
              <div className="gmh-mat-overview-card">
                <span className="gmh-eyebrow">Quotation Checklist</span>
                <h2 className="gmh-h3">Details That Speed Up Review</h2>
                <ul className="gmh-bullet-list">
                  {RFQ_CHECKLIST.map((item) => (
                    <li key={item} className="gmh-bullet-list__item">
                      <CheckCircle2
                        className="gmh-bullet-list__icon"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="gmh-card gmh-card--subtle gmh-stack gmh-stack--sm">
                <span className="gmh-eyebrow">Direct Desk</span>
                <p className="gmh-text-sm">
                  Prefer emailing your BOQ or spreadsheet directly?
                </p>
                <a
                  href={`mailto:${site.contact.salesEmail}?subject=${encodeURIComponent('RFQ — Global Metal Hub')}`}
                  className="gmh-btn gmh-btn--primary gmh-btn--sm gmh-btn--block"
                >
                  <Mail size={14} aria-hidden="true" />
                  <span>{site.contact.salesEmail}</span>
                </a>
                <a
                  href={site.contact.phoneHref}
                  className="gmh-btn gmh-btn--secondary gmh-btn--sm gmh-btn--block"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{site.contact.phoneDisplay}</span>
                </a>
                <p className="gmh-text-xs">
                  GSTIN: <span className="gmh-code-spec">{site.contact.gstin}</span>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <TechnicalFaqSection
        headingId="rfq-faqs-heading"
        subjectName="Industrial Metal Quotations (RFQ)"
        faqs={pageFaqs}
      />
    </article>
  )
}
