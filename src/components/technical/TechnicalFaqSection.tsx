import type { TechnicalFaqItem } from '../../types/corporate.ts'
import { FaqAccordion } from '../corporate/FaqAccordion.tsx'

export interface TechnicalFaqSectionProps {
  headingId: string
  subjectName: string
  faqs: readonly TechnicalFaqItem[]
}

export function TechnicalFaqSection({
  headingId,
  subjectName,
  faqs,
}: TechnicalFaqSectionProps) {
  if (faqs.length === 0) return null

  return (
    <section
      id="technical-faqs"
      className="gmh-section gmh-section--white gmh-section--bordered-top"
      aria-labelledby={headingId}
    >
      <div className="gmh-container gmh-container--wide">
        <div className="gmh-faq-split">
          <div className="gmh-stack gmh-stack--md">
            <span className="gmh-eyebrow">Engineering &amp; Procurement Q&amp;A</span>
            <h2 id={headingId} className="gmh-h2">
              {subjectName} — Frequently Asked Questions
            </h2>
            <p className="gmh-text-sm">
              Key technical, standards, and commercial supply guidance relevant
              to specifying and sourcing {subjectName}.
            </p>
          </div>

          <FaqAccordion items={faqs} />
        </div>
      </div>
    </section>
  )
}
