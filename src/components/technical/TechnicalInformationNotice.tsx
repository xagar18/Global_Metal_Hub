import { Info } from 'lucide-react'
import { Link } from 'react-router'

export interface TechnicalInformationNoticeProps {
  subjectName: string
  quoteHref: string
}

export function TechnicalInformationNotice({
  subjectName,
  quoteHref,
}: TechnicalInformationNoticeProps) {
  return (
    <section
      className="gmh-section gmh-section--sm gmh-section--grey gmh-section--bordered-top"
      aria-label="Technical information notice"
    >
      <div className="gmh-container gmh-container--wide">
        <div className="gmh-tech-notice">
          <Info className="gmh-tech-notice__icon" aria-hidden="true" />
          <div className="gmh-tech-notice__body">
            <h2 className="gmh-h5">
              Technical Information &amp; Supply Notice ({subjectName})
            </h2>
            <p className="gmh-text-xs">
              Chemical compositions and standard mechanical minimums published on
              this page reflect referenced ASTM, ASME, API, EN, DIN, or BS
              specifications for engineering guidance. Physical and typical
              properties are indicative reference values—not guaranteed service
              performance or corrosion-life warranties. Global Metal Hub operates
              as an industrial metal supplier, stockist, and exporter (not a
              primary mill manufacturer). Exact dimensions, stock availability,
              governing standard editions, and heat-specific Mill Test
              Certificates (e.g., EN 10204 3.1) are confirmed in writing on your
              quotation and purchase order.
            </p>
            <div className="gmh-cluster" style={{ marginTop: 'var(--space-2)' }}>
              <Link to={quoteHref} className="gmh-link gmh-text-xs">
                Confirm Order Specifications &amp; MTC
              </Link>
              <span aria-hidden="true" className="gmh-text-xs">
                ·
              </span>
              <Link to="/quality" className="gmh-link gmh-text-xs">
                Quality &amp; Traceability Documentation
              </Link>
              <span aria-hidden="true" className="gmh-text-xs">
                ·
              </span>
              <Link to="/technical-resources" className="gmh-link gmh-text-xs">
                Technical Resources
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
