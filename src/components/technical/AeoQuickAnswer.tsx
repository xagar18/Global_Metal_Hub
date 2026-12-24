import { Sparkles } from 'lucide-react'
import type { AeoQuickAnswerBrief } from '../../lib/seo/aeo.ts'

export interface AeoQuickAnswerProps {
  brief: AeoQuickAnswerBrief
  id?: string
}

/**
 * Answer Engine Optimization (AEO) Direct-Answer Summary Capsule
 *
 * Renders a concise, verified technical answer paired with structured `<dl>`
 * key facts directly beneath the page hero. Targeted by `SpeakableSpecification`
 * (`.gmh-aeo-summary`) in Schema.org JSON-LD so search engines and AI answer
 * engines extract exact, grounded specifications without hallucination.
 */
export function AeoQuickAnswer({
  brief,
  id = 'quick-answer',
}: AeoQuickAnswerProps) {
  const headingId = `${id}-heading`

  return (
    <section
      id={id}
      className="gmh-aeo-band"
      aria-labelledby={headingId}
    >
      <div className="gmh-container gmh-container--wide">
        <div className="gmh-aeo-box">
          <div className="gmh-aeo-box__head">
            <span className="gmh-aeo-box__eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              <span>{brief.eyebrow}</span>
            </span>
            <h2 id={headingId} className="gmh-aeo-box__question">
              {brief.question}
            </h2>
          </div>

          <p className="gmh-aeo-summary">{brief.answer}</p>

          {brief.facts.length > 0 && (
            <dl className="gmh-aeo-facts">
              {brief.facts.map((fact) => (
                <div key={fact.label} className="gmh-aeo-fact">
                  <dt className="gmh-aeo-fact__label">{fact.label}</dt>
                  <dd className="gmh-aeo-fact__value">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  )
}
