import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router'
import type { SectorApplicationDetail } from '../../types/technical.ts'

export interface ApplicationsSectionProps {
  subjectName: string
  applicationDetails?: readonly SectorApplicationDetail[]
  applications: readonly string[]
  industries: readonly string[]
  formApplicationGuidance?: string
}

export function ApplicationsSection({
  subjectName,
  applicationDetails = [],
  applications,
  industries,
  formApplicationGuidance,
}: ApplicationsSectionProps) {
  if (
    applicationDetails.length === 0 &&
    applications.length === 0 &&
    industries.length === 0
  ) {
    return null
  }

  return (
    <div className="gmh-stack gmh-stack--lg">
      {formApplicationGuidance && (
        <div className="gmh-spec-notice">
          <div className="gmh-spec-notice__body">
            <p className="gmh-spec-notice__title">
              Form-Specific Engineering Suitability — {subjectName}
            </p>
            <p className="gmh-spec-notice__text">{formApplicationGuidance}</p>
          </div>
        </div>
      )}

      {applicationDetails.length > 0 && (
        <div className="gmh-grid gmh-grid--cols-2">
          {applicationDetails.map((item) => (
            <div key={item.sector} className="gmh-tech-mini-card">
              <h3 className="gmh-h4">{item.sector}</h3>
              <p className="gmh-text-sm">{item.explanation}</p>
            </div>
          ))}
        </div>
      )}

      <div className="gmh-grid gmh-grid--split">
        {applications.length > 0 && (
          <div className="gmh-stack">
            <h3 className="gmh-h3">Representative Industrial Uses</h3>
            <ul className="gmh-bullet-list">
              {applications.map((app) => (
                <li key={app} className="gmh-bullet-list__item">
                  <CheckCircle2
                    className="gmh-bullet-list__icon"
                    aria-hidden="true"
                  />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {industries.length > 0 && (
          <div className="gmh-stack">
            <div
              className="gmh-cluster"
              style={{ justifyContent: 'space-between' }}
            >
              <h3 className="gmh-h3">Industries Served</h3>
              <Link to="/industries" className="gmh-link gmh-link--arrow">
                <span>All Industries</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="gmh-grid gmh-grid--cols-2 gmh-grid--tight">
              {industries.map((ind) => (
                <Link key={ind} to="/industries" className="gmh-industry-card">
                  <span className="gmh-industry-card__title">{ind}</span>
                  <span className="gmh-industry-card__meta">
                    {subjectName} supply sector
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
