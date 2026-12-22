import { FileCheck2 } from 'lucide-react'
import type { MechanicalPropertiesSpec } from '../../types/catalog.ts'

export interface MechanicalPropertiesTableProps {
  gradeName: string
  properties: MechanicalPropertiesSpec
}

function formatMetricRange(
  min: number | null,
  max: number | null,
  typical: number | null,
): string {
  if (min !== null && max !== null) return `${min} – ${max}`
  if (min !== null) return `≥ ${min}`
  if (max !== null) return `≤ ${max}`
  if (typical !== null) return String(typical)
  return '—'
}

export function MechanicalPropertiesTable({
  gradeName,
  properties,
}: MechanicalPropertiesTableProps) {
  const isVerified =
    properties.status === 'verified' && properties.properties.length > 0

  if (!isVerified) {
    return (
      <div className="gmh-spec-notice" role="status">
        <FileCheck2 className="gmh-spec-notice__icon" aria-hidden="true" />
        <div className="gmh-spec-notice__body">
          <p className="gmh-spec-notice__title">
            Mechanical Properties — Pending Verification
          </p>
          <p className="gmh-spec-notice__text">
            Verified mechanical property values (tensile strength, yield
            strength, elongation, hardness) for {gradeName} are published only
            against audited standard tables. Contact our team for certified
            condition-specific datasheets.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="gmh-table-wrap">
        <table className="gmh-table gmh-table--striped">
          <caption>
            {gradeName} Verified Mechanical Properties
            {properties.condition ? ` (${properties.condition})` : ''}
          </caption>
          <thead>
            <tr>
              <th scope="col">Property</th>
              <th scope="col" className="gmh-table__num">
                Value
              </th>
              <th scope="col">Unit</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            {properties.properties.map((metric) => (
              <tr key={metric.key}>
                <th scope="row">{metric.label}</th>
                <td className="gmh-table__num">
                  {formatMetricRange(metric.min, metric.max, metric.typical)}
                </td>
                <td className="gmh-code-spec">{metric.unit}</td>
                <td>{metric.notes ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(properties.sourceStandard || properties.notes) && (
        <p className="gmh-spec-source">
          {properties.sourceStandard && (
            <>
              Source standard:{' '}
              <span className="gmh-code-spec">{properties.sourceStandard}</span>
            </>
          )}
          {properties.sourceStandard && properties.notes ? ' · ' : ''}
          {properties.notes}
        </p>
      )}
    </div>
  )
}
