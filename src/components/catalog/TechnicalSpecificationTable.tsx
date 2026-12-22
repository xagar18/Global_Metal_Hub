import { FileCheck2 } from 'lucide-react'

export interface TechnicalSpecRow {
  label: string
  value: string
  unit?: string
  notes?: string
}

export interface TechnicalSpecificationTableProps {
  caption: string
  rows: readonly TechnicalSpecRow[]
  sourceStandard?: string | null
  emptyTitle?: string
  emptyMessage?: string
  compact?: boolean
}

export function TechnicalSpecificationTable({
  caption,
  rows,
  sourceStandard,
  emptyTitle = 'Verified Specifications Available on Request',
  emptyMessage = 'Technical specification data for this item is currently pending verification. Contact our sales desk for official mill test certificates (MTC) and verified dimensional datasheets.',
  compact = false,
}: TechnicalSpecificationTableProps) {
  if (rows.length === 0) {
    return (
      <div className="gmh-spec-notice" role="status">
        <FileCheck2 className="gmh-spec-notice__icon" aria-hidden="true" />
        <div className="gmh-spec-notice__body">
          <p className="gmh-spec-notice__title">{emptyTitle}</p>
          <p className="gmh-spec-notice__text">{emptyMessage}</p>
        </div>
      </div>
    )
  }

  const hasUnit = rows.some((row) => Boolean(row.unit))
  const hasNotes = rows.some((row) => Boolean(row.notes))

  return (
    <div>
      <div className="gmh-table-wrap">
        <table
          className={`gmh-table gmh-table--specs gmh-table--striped${compact ? ' gmh-table--compact' : ''}`}
        >
          <caption>{caption}</caption>
          <thead>
            <tr>
              <th scope="col">Parameter</th>
              <th scope="col">Specification</th>
              {hasUnit && <th scope="col">Unit</th>}
              {hasNotes && <th scope="col">Notes</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td className="gmh-tabular">{row.value}</td>
                {hasUnit && <td className="gmh-code-spec">{row.unit ?? '—'}</td>}
                {hasNotes && <td>{row.notes ?? '—'}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sourceStandard && (
        <p className="gmh-spec-source">
          Reference standard:{' '}
          <span className="gmh-code-spec">{sourceStandard}</span>
        </p>
      )}
    </div>
  )
}
