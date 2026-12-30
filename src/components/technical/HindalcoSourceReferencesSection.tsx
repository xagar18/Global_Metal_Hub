import { BookOpenCheck, ExternalLink } from 'lucide-react'
import type { HindalcoSourceReference } from '../../data/materials/aluminium/types.ts'

export interface HindalcoSourceReferencesSectionProps {
  subjectName: string
  sources: readonly HindalcoSourceReference[]
}

export function HindalcoSourceReferencesSection({
  subjectName,
  sources,
}: HindalcoSourceReferencesSectionProps) {
  if (sources.length === 0) return null

  return (
    <section
      id="hindalco-sources"
      className="gmh-section gmh-section--bordered-top"
      aria-labelledby="hindalco-sources-heading"
    >
      <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--md">
        <div className="gmh-section-head" style={{ marginBottom: 0 }}>
          <span className="gmh-eyebrow">Exclusive Aluminium Technical Source</span>
          <h2 id="hindalco-sources-heading" className="gmh-section-head__title">
            Official Hindalco Reference Documentation ({subjectName})
          </h2>
          <p className="gmh-section-head__lead">
            All Aluminium technical specifications on this page are tracked
            exclusively to the official Hindalco Industries Limited
            (hindalco.com) and Hindalco-Almex Aerospace Limited
            (hindalcoalmex.com) documents listed below.
          </p>
        </div>

        <div className="gmh-tech-block">
          <div className="gmh-table-wrap">
            <table className="gmh-table gmh-table--compact gmh-table--striped">
              <caption>
                {subjectName} — Verified Official Hindalco Source References
              </caption>
              <thead>
                <tr>
                  <th scope="col">Document / Page Title</th>
                  <th scope="col">Document Type &amp; Unit</th>
                  <th scope="col">Issue / Revision Date</th>
                  <th scope="col">Official Source URL</th>
                </tr>
              </thead>
              <tbody>
                {sources.map((src) => (
                  <tr key={src.id}>
                    <th scope="row" className="gmh-text-xs">
                      <strong>{src.title}</strong>
                      <div
                        style={{
                          fontWeight: 400,
                          color: 'var(--color-text-muted)',
                          marginTop: '2px',
                        }}
                      >
                        {src.summary}
                      </div>
                    </th>
                    <td className="gmh-text-xs">
                      <span className="gmh-badge gmh-badge--neutral">
                        {src.documentType}
                      </span>
                      <div style={{ marginTop: '4px' }}>{src.issuingUnit}</div>
                    </td>
                    <td className="gmh-text-xs gmh-code-spec">
                      {src.publicationOrIssueDate}
                      {src.validUntil
                        ? ` (Cited PDF valid to: ${src.validUntil})`
                        : ''}
                    </td>
                    <td className="gmh-text-xs">
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gmh-link"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <span>View Hindalco Source</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="gmh-tech-notice">
            <BookOpenCheck className="gmh-tech-notice__icon" aria-hidden="true" />
            <div className="gmh-tech-notice__body">
              <h3 className="gmh-h5">
                Commercial Independence &amp; Technical Reference Disclosure
              </h3>
              <p className="gmh-text-xs">
                Global Metal Hub operates strictly as an independent industrial
                metal supplier, stockist, and exporter. Global Metal Hub is{' '}
                <strong>not</strong> Hindalco Industries Limited and does{' '}
                <strong>not</strong> represent or claim to be an authorised
                Hindalco distributor. Official Hindalco publications are cited
                exclusively as technical reference sources for Aluminium;
                indicative values are never presented as guaranteed supply
                specifications, and final order compliance is confirmed via
                Mill Test Certificates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
