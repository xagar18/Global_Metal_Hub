import { CheckCircle2, ClipboardCheck, Layers, Package } from 'lucide-react'
import type {
  ProductClassificationItem,
  ProductSpecParameterRow,
} from '../../types/technical.ts'

export interface ProductSpecificationsTableProps {
  pageTitle: string
  productTypeName: string
  technicalOverview: string
  parameters: readonly ProductSpecParameterRow[]
  classifications: readonly ProductClassificationItem[]
  supplyConditions: readonly string[]
  surfaceFinishes: readonly string[]
  testingAndInspection: readonly string[]
  packagingAndSupply: string
}

export function ProductSpecificationsTable({
  pageTitle,
  productTypeName,
  technicalOverview,
  parameters,
  classifications,
  supplyConditions,
  surfaceFinishes,
  testingAndInspection,
  packagingAndSupply,
}: ProductSpecificationsTableProps) {
  if (parameters.length === 0 && classifications.length === 0) return null

  const hasStandardBasis = parameters.some((p) => Boolean(p.standardBasis))
  const hasNotes = parameters.some((p) => Boolean(p.notes))

  return (
    <div className="gmh-stack gmh-stack--lg">
      <p className="gmh-text-sm" style={{ maxWidth: '68ch' }}>
        {technicalOverview}
      </p>

      {/* Main Product-Form Technical Specification Matrix */}
      {parameters.length > 0 && (
        <div className="gmh-tech-block">
          <div className="gmh-table-wrap">
            <table className="gmh-table gmh-table--specs gmh-table--striped">
              <caption>
                {pageTitle} — Technical Specification Framework
              </caption>
              <thead>
                <tr>
                  <th scope="col">Specification Parameter</th>
                  <th scope="col">Standard Technical Classification</th>
                  {hasStandardBasis && <th scope="col">Reference Standard</th>}
                  {hasNotes && <th scope="col">Supply / Verification Notes</th>}
                </tr>
              </thead>
              <tbody>
                {parameters.map((row) => (
                  <tr key={row.parameter}>
                    <th scope="row">{row.parameter}</th>
                    <td>{row.specification}</td>
                    {hasStandardBasis && (
                      <td className="gmh-code-spec">
                        {row.standardBasis ?? '—'}
                      </td>
                    )}
                    {hasNotes && (
                      <td className="gmh-text-xs">{row.notes ?? '—'}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="gmh-spec-source">
            Standard technical classifications shown for engineering reference.
            Exact available stock sizes, schedules, cut lengths, and mill supply
            lead times for {pageTitle} are confirmed per enquiry.
          </p>
        </div>
      )}

      {/* Product-Form Types / Configurations (e.g., Seamless/Welded, Flange Types, Fitting Types) */}
      {classifications.length > 0 && (
        <div className="gmh-stack gmh-stack--md">
          <div className="gmh-cluster" style={{ justifyContent: 'space-between' }}>
            <h3 className="gmh-h3">
              {productTypeName} Types &amp; Technical Classifications
            </h3>
            <span className="gmh-badge gmh-badge--neutral">
              Sourced &amp; Supplied — Not Manufactured by GMH
            </span>
          </div>

          <div className="gmh-grid gmh-grid--cols-3">
            {classifications.map((cls) => (
              <div key={cls.name} className="gmh-tech-mini-card">
                <h4 className="gmh-h4">{cls.name}</h4>
                <p className="gmh-text-sm">{cls.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Supply Conditions & Surface Finishes */}
      {(supplyConditions.length > 0 || surfaceFinishes.length > 0) && (
        <div className="gmh-grid gmh-grid--split">
          {supplyConditions.length > 0 && (
            <div className="gmh-tech-callout">
              <div className="gmh-tech-callout__head">
                <Layers size={18} aria-hidden="true" />
                <h3 className="gmh-h4">Typical Supply Conditions</h3>
              </div>
              <div className="gmh-tag-list">
                {supplyConditions.map((cond) => (
                  <span key={cond} className="gmh-badge gmh-badge--navy">
                    {cond}
                  </span>
                ))}
              </div>
            </div>
          )}

          {surfaceFinishes.length > 0 && (
            <div className="gmh-tech-callout">
              <div className="gmh-tech-callout__head">
                <Layers size={18} aria-hidden="true" />
                <h3 className="gmh-h4">Applicable Surface Finishes</h3>
              </div>
              <div className="gmh-tag-list">
                {surfaceFinishes.map((finish) => (
                  <span key={finish} className="gmh-badge gmh-badge--spec">
                    {finish}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Inspection/Testing & Packaging/Supply */}
      {(testingAndInspection.length > 0 || packagingAndSupply) && (
        <div className="gmh-grid gmh-grid--split">
          {testingAndInspection.length > 0 && (
            <div className="gmh-tech-callout">
              <div className="gmh-tech-callout__head">
                <ClipboardCheck size={18} aria-hidden="true" />
                <h3 className="gmh-h4">
                  Inspection &amp; Testing Coordination
                </h3>
              </div>
              <ul className="gmh-compact-list">
                {testingAndInspection.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {packagingAndSupply && (
            <div className="gmh-tech-callout">
              <div className="gmh-tech-callout__head">
                <Package size={18} aria-hidden="true" />
                <h3 className="gmh-h4">Packaging &amp; Dispatch Preparation</h3>
              </div>
              <p className="gmh-text-sm">{packagingAndSupply}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
