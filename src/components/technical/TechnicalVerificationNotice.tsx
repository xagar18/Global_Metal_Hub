import { ArrowRight, FileCheck2 } from 'lucide-react'
import { Link } from 'react-router'
import type { HindalcoVerificationNotice } from '../../data/materials/aluminium/types.ts'

export interface TechnicalVerificationNoticeProps {
  notice: HindalcoVerificationNotice
  quoteHref: string
}

export function TechnicalVerificationNotice({
  notice,
  quoteHref,
}: TechnicalVerificationNoticeProps) {
  return (
    <div className="gmh-grade-pending-panel">
      <div className="gmh-grade-pending-panel__head">
        <div className="gmh-stack gmh-stack--xs">
          <div className="gmh-cluster">
            <span className="gmh-badge gmh-badge--spec">
              Exclusive Hindalco Reference Policy
            </span>
            <span className="gmh-badge gmh-badge--neutral">
              Verification via Hindalco TDS / MTC
            </span>
          </div>
          <h3 className="gmh-h4">{notice.heading}</h3>
          {notice.governingStandardMentioned && (
            <p className="gmh-text-xs">
              <strong>Hindalco-Referenced Specification:</strong>{' '}
              <span className="gmh-code-spec">
                {notice.governingStandardMentioned}
              </span>
            </p>
          )}
        </div>

        <FileCheck2
          size={20}
          aria-hidden="true"
          style={{ color: 'var(--brand-gold-hover)', flexShrink: 0 }}
        />
      </div>

      <p className="gmh-text-sm">{notice.explanation}</p>

      <div
        className="gmh-cluster"
        style={{ justifyContent: 'space-between', alignItems: 'center' }}
      >
        <p className="gmh-text-xs" style={{ color: 'var(--color-text-muted)' }}>
          {notice.enquiryAction}
        </p>
        <Link to={quoteHref} className="gmh-btn gmh-btn--secondary gmh-btn--sm">
          <span>Request Verified Hindalco TDS / MTC</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
