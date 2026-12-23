import type { AluminiumTemperRecord } from '../../data/materials/aluminium/types.ts'

export interface AluminiumTemperSectionProps {
  subjectName: string
  tempers: readonly AluminiumTemperRecord[]
}

export function AluminiumTemperSection({
  subjectName,
  tempers,
}: AluminiumTemperSectionProps) {
  if (tempers.length === 0) return null

  return (
    <div className="gmh-tech-block">
      <div className="gmh-tech-meta-strip">
        <span className="gmh-badge gmh-badge--navy">
          Hindalco-Documented Tempers
        </span>
        <span className="gmh-text-xs">
          Showing only temper designations verified in official Hindalco
          documentation for {subjectName}
        </span>
      </div>

      <div className="gmh-table-wrap">
        <table className="gmh-table gmh-table--specs gmh-table--striped">
          <caption>
            {subjectName} — Applicable Aluminium Temper Designations (Hindalco
            Reference)
          </caption>
          <thead>
            <tr>
              <th scope="col">Temper</th>
              <th scope="col">Classification</th>
              <th scope="col">Meaning &amp; Processing</th>
              <th scope="col">Hindalco Property Relevance</th>
            </tr>
          </thead>
          <tbody>
            {tempers.map((t) => (
              <tr key={t.code}>
                <th scope="row" className="gmh-code-spec">
                  {t.code}
                </th>
                <td>
                  <span className="gmh-badge gmh-badge--neutral">
                    {t.categoryLabel}
                  </span>
                </td>
                <td className="gmh-text-xs">
                  <strong>{t.name}:</strong> {t.description}
                </td>
                <td className="gmh-text-xs">
                  {t.relevanceToProperties}
                  {t.notes ? ` Note: ${t.notes}` : ''}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="gmh-spec-source">
        Only temper designations explicitly confirmed in Hindalco Hirakud-FRP
        DoPs, DNV/IRS marine approvals, BIS IS 733:1983 licence, or official
        Hindalco industry pages are listed above. Additional alloy-specific
        tempers are confirmed via official Hindalco Technical Datasheets upon
        enquiry.
      </p>
    </div>
  )
}
