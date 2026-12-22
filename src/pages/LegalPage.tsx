import { CorporatePageHero } from '../components/corporate/CorporatePageHero.tsx'
import { getSiteConfig } from '../lib/catalog/queries.ts'

export interface LegalPageProps {
  documentType: 'privacy-policy' | 'terms'
}

export function LegalPage({ documentType }: LegalPageProps) {
  const site = getSiteConfig()
  const isPrivacy = documentType === 'privacy-policy'

  return (
    <article>
      <CorporatePageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: isPrivacy ? 'Privacy Policy' : 'Terms & Conditions' },
        ]}
        eyebrow={isPrivacy ? 'Legal & Compliance' : 'Legal & Trade Terms'}
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        lead={
          isPrivacy
            ? 'How Global Metal Hub handles business contact details and commercial quotation enquiries.'
            : 'General commercial and technical information terms governing use of the Global Metal Hub website and product catalogue.'
        }
      />

      <section className="gmh-section">
        <div className="gmh-container gmh-container--narrow">
          {isPrivacy ? (
            <div className="gmh-prose">
              <h2>1. Information Collected for B2B Enquiries</h2>
              <p>
                {site.brandName} collects business contact and specification
                information voluntarily provided by buyers through email,
                telephone, or quotation enquiry forms solely to evaluate
                industrial metal requirements, prepare commercial quotations,
                and coordinate supply documentation.
              </p>
              <h2>2. Use &amp; Confidentiality</h2>
              <p>
                We do not sell, rent, or trade buyer enquiry details to third
                parties. Information is shared strictly as necessary to source
                materials, coordinate inspection/testing, or arrange domestic
                and international freight dispatch on confirmed orders.
              </p>
              <h2>3. Contact for Privacy Requests</h2>
              <p>
                For questions or requests regarding your submitted business
                contact information, email our trade desk at{' '}
                <a
                  href={`mailto:${site.contact.salesEmail}`}
                  className="gmh-link"
                >
                  {site.contact.salesEmail}
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="gmh-prose">
              <h2>1. Informational Catalogue Scope</h2>
              <p>
                Material categories, alloy grade summaries, and product form
                listings published on the {site.brandName} website are intended
                for general industrial procurement reference. Product form
                availability, dimensional tolerances, and applicable standards
                are subject to formal confirmation per enquiry.
              </p>
              <h2>2. Commercial Quotations &amp; Orders</h2>
              <p>
                Final pricing, material specifications, Mill Test Certificate
                (MTC) requirements, inspection protocols, delivery schedules,
                and Incoterms are governed exclusively by formal written
                quotations and confirmed purchase orders issued by{' '}
                {site.brandName} (GSTIN:{' '}
                <span className="gmh-code-spec">{site.contact.gstin}</span>).
              </p>
              <h2>3. Contact</h2>
              <p>
                Direct all commercial or specification questions to{' '}
                <a
                  href={`mailto:${site.contact.salesEmail}`}
                  className="gmh-link"
                >
                  {site.contact.salesEmail}
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </section>
    </article>
  )
}
