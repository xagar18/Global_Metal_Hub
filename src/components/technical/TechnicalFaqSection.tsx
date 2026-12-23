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
      className="gmh-section"
      aria-labelledby={headingId}
    >
      <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
        <div className="gmh-section-head" style={{ marginBottom: 0 }}>
          <span className="gmh-eyebrow">Engineering &amp; Procurement Q&amp;A</span>
          <h2 id={headingId} className="gmh-section-head__title">
            {subjectName} — Frequently Asked Technical Questions
          </h2>
          <p className="gmh-section-head__lead">
            Key technical, standards, and supply guidance relevant to specifying
            and sourcing {subjectName}.
          </p>
        </div>

        <FaqAccordion items={faqs} />
      </div>
    </section>
  )
}
