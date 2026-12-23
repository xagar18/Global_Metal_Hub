import { Info } from 'lucide-react'
import { Link } from 'react-router'

export interface TechnicalInformationNoticeProps {
  subjectName: string
  quoteHref: string
  /** When true, surfaces the exclusive Hindalco Aluminium reference & independence notice */
  isAluminiumHindalco?: boolean
}

export function TechnicalInformationNotice({
  subjectName,
  quoteHref,
  isAluminiumHindalco = false,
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
            {isAluminiumHindalco ? (
              <p className="gmh-text-xs">
                All Aluminium technical data published on this page is sourced
                exclusively from official Hindalco Industries Limited
                (hindalco.com) and Hindalco-Almex Aerospace Limited
                (hindalcoalmex.com) documentation. Where Hindalco does not
                publicly publish elemental composition percentages, temper- or
                form-specific MPa limits, or numerical physical constants online,
                those items are marked as requiring verification rather than
                filled from third-party websites. Indicative or reference values
                are not guaranteed supply specifications. Global Metal Hub
                operates independently as an industrial metal supplier, stockist,
                and exporter—not Hindalco and not an authorised Hindalco
                distributor. Exact alloy, temper, dimensions, governing standard,
                and Mill Test Certificates are confirmed in writing on your
                quotation and purchase order.
              </p>
            ) : (
              <p className="gmh-text-xs">
                Chemical compositions and standard mechanical minimums published
                on this page reflect referenced ASTM, ASME, API, EN, DIN, or BS
                specifications for engineering guidance. Physical and typical
                properties are indicative reference values—not guaranteed service
                performance or corrosion-life warranties. Global Metal Hub
                operates as an industrial metal supplier, stockist, and exporter
                (not a primary mill manufacturer). Exact dimensions, stock
                availability, governing standard editions, and heat-specific Mill
                Test Certificates (e.g., EN 10204 3.1) are confirmed in writing
                on your quotation and purchase order.
              </p>
            )}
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
