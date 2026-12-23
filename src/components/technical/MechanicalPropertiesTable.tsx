import type {
  MechanicalPropertyRow,
  MechanicalPropertySet,
} from '../../types/technical.ts'

export interface MechanicalPropertiesTableProps {
  subjectName: string
  sets: readonly MechanicalPropertySet[]
}

function formatMechanicalValue(row: MechanicalPropertyRow): string {
  if (row.displayValue) return row.displayValue
  if (row.min !== null && row.max !== null) return `${row.min} – ${row.max}`
  if (row.min !== null) return `≥ ${row.min}`
  if (row.max !== null) return `≤ ${row.max}`
  if (row.typical !== null && row.typical !== undefined) {
    return `~${row.typical}`
  }
  return '—'
}

export function MechanicalPropertiesTable({
  subjectName,
  sets,
}: MechanicalPropertiesTableProps) {
  const validSets = sets.filter((set) => set.properties.length > 0)
  if (validSets.length === 0) return null

  return (
    <div className="gmh-stack gmh-stack--lg">
      {validSets.map((set) => {
        const hasNotes = set.properties.some((p) => Boolean(p.notes))
        const isMinimum = set.valueType === 'standard_minimum'

        return (
          <div key={set.id} className="gmh-tech-block">
            <div className="gmh-tech-meta-strip">
              <span
                className={`gmh-badge ${isMinimum ? 'gmh-badge--navy' : 'gmh-badge--spec'}`}
              >
                {isMinimum
                  ? 'Standard Minimum / Acceptance Limit'
                  : 'Indicative Typical Reference'}
              </span>
              <span className="gmh-badge gmh-badge--neutral">
                {set.formScopeLabel}
              </span>
              <span className="gmh-code-spec">{set.sourceStandard}</span>
            </div>

            <div className="gmh-table-wrap">
              <table className="gmh-table gmh-table--striped">
                <caption>
                  {subjectName} Mechanical Properties — {set.formScopeLabel} (
                  {set.condition})
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Mechanical Property</th>
                    <th scope="col" className="gmh-table__num">
                      Value
                    </th>
                    <th scope="col">Unit</th>
                    {hasNotes && <th scope="col">Condition / Notes</th>}
                  </tr>
                </thead>
                <tbody>
                  {set.properties.map((row) => (
                    <tr key={row.key}>
                      <th scope="row">{row.label}</th>
                      <td className="gmh-table__num">
                        {formatMechanicalValue(row)}
                      </td>
                      <td className="gmh-code-spec">{row.unit}</td>
                      {hasNotes && (
                        <td className="gmh-text-xs">{row.notes ?? '—'}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="gmh-spec-source gmh-stack gmh-stack--xs">
              <p>
                <strong>Material Condition:</strong> {set.condition} ·{' '}
                <strong>Reference Source:</strong> {set.sourceReference}
              </p>
              {set.notes && <p>{set.notes}</p>}
            </div>
          </div>
        )
      })}
    </div>
  )
}
