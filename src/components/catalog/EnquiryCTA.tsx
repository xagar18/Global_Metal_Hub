import { ArrowRight, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { getSiteConfig } from '../../lib/catalog/queries.ts'

export interface EnquiryCTAProps {
  subjectContext: string
  eyebrow?: string
  title?: string
  description?: string
  primaryCtaLabel?: string
  primaryCtaTo?: string
  variant?: 'navy' | 'light'
}

export function EnquiryCTA({
  subjectContext,
  eyebrow = 'Direct Trade & Export Enquiry',
  title,
  description,
  primaryCtaLabel = 'Request a Quote',
  primaryCtaTo = '/request-a-quote',
  variant = 'navy',
}: EnquiryCTAProps) {
  const site = getSiteConfig()
  const resolvedTitle =
    title ?? `Request a Quote for ${subjectContext}`
  const resolvedDescription =
    description ??
    `Share your required sizes, quantities, delivery destination, and inspection requirements for ${subjectContext}. Our export and trading desk responds directly.`

  const mailtoSubject = encodeURIComponent(`RFQ — ${subjectContext}`)
  const mailtoBody = encodeURIComponent(
    `Hello Global Metal Hub Sales Desk,\n\nWe would like to request a quote for: ${subjectContext}\n\nRequired dimensions / schedule / thickness:\nQuantity:\nDestination port / city:\nAdditional inspection / MTC requirements:\n`,
  )
  const mailtoHref = `mailto:${site.contact.salesEmail}?subject=${mailtoSubject}&body=${mailtoBody}`

  const isNavy = variant === 'navy'

  return (
    <section className="gmh-section gmh-section--sm" aria-label="Sales enquiry">
      <div className="gmh-container gmh-container--wide">
        <div
          className={`gmh-cta ${isNavy ? 'gmh-cta--navy' : 'gmh-cta--light'}`}
        >
          <div className="gmh-cta__inner">
            <div className="gmh-cta__content">
              <span className="gmh-eyebrow">{eyebrow}</span>
              <h2 className="gmh-h2">{resolvedTitle}</h2>
              <p className="gmh-text-lead">{resolvedDescription}</p>
              <p className="gmh-text-xs">
                Sales Desk:{' '}
                <a
                  href={mailtoHref}
                  className={isNavy ? 'gmh-link--inverse' : 'gmh-link'}
                >
                  <span className="gmh-code-spec">
                    {site.contact.salesEmail}
                  </span>
                </a>{' '}
                · GSTIN:{' '}
                <span className="gmh-code-spec">{site.contact.gstin}</span>
              </p>
            </div>

            <div className="gmh-cta__actions">
              <Link
                to={primaryCtaTo}
                className={`gmh-btn ${isNavy ? 'gmh-btn--accent' : 'gmh-btn--primary'} gmh-btn--lg`}
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={mailtoHref}
                className={`gmh-btn ${isNavy ? 'gmh-btn--inverse' : 'gmh-btn--secondary'} gmh-btn--lg`}
              >
                <Mail size={16} aria-hidden="true" />
                <span>Email RFQ</span>
              </a>
              <a
                href={site.contact.phoneHref}
                className={`gmh-btn ${isNavy ? 'gmh-btn--inverse' : 'gmh-btn--ghost'} gmh-btn--lg`}
              >
                <Phone size={16} aria-hidden="true" />
                <span>{site.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
