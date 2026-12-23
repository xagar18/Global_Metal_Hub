import type {
  ChemicalElementLimit,
  GradeChemicalComposition,
} from '../../types/technical.ts'

export interface ChemicalCompositionTableProps {
  gradeName: string
  composition: GradeChemicalComposition | null
}

function formatChemicalValue(el: ChemicalElementLimit): {
  valueText: string
  limitType: string
} {
  if (el.isBalance) {
    return { valueText: 'Balance', limitType: 'Remainder' }
  }
  if (el.displayValue) {
    return { valueText: el.displayValue, limitType: 'Specified' }
  }
  if (el.min !== null && el.max !== null) {
    return { valueText: `${el.min} – ${el.max}`, limitType: 'Range' }
  }
  if (el.max !== null) {
    return { valueText: `≤ ${el.max}`, limitType: 'Max' }
  }
  if (el.min !== null) {
    return { valueText: `≥ ${el.min}`, limitType: 'Min' }
  }
  if (el.nominal !== null && el.nominal !== undefined) {
    return { valueText: `~${el.nominal}`, limitType: 'Nominal' }
  }
  return { valueText: '—', limitType: '—' }
}

export function ChemicalCompositionTable({
  gradeName,
  composition,
}: ChemicalCompositionTableProps) {
  if (
    !composition ||
    composition.status !== 'verified' ||
    composition.elements.length === 0
  ) {
    return null
  }

  const hasNotes = composition.elements.some((el) => Boolean(el.notes))

  return (
    <div className="gmh-tech-block">
      <div className="gmh-tech-meta-strip">
        <span className="gmh-badge gmh-badge--navy">Verified Standard Data</span>
        <span className="gmh-code-spec">{composition.sourceStandard}</span>
        {composition.unsNumber && (
          <span className="gmh-badge gmh-badge--spec">
            {composition.unsNumber}
          </span>
        )}
      </div>

      <div className="gmh-table-wrap">
        <table className="gmh-table gmh-table--striped">
          <caption>
            {gradeName} Chemical Composition — {composition.basis}
          </caption>
          <thead>
            <tr>
              <th scope="col">Element</th>
              <th scope="col">Symbol</th>
              <th scope="col" className="gmh-table__num">
                Composition (%)
              </th>
              <th scope="col">Limit Type</th>
              {hasNotes && <th scope="col">Standard Notes</th>}
            </tr>
          </thead>
          <tbody>
            {composition.elements.map((el) => {
              const { valueText, limitType } = formatChemicalValue(el)
              return (
                <tr key={el.symbol}>
                  <th scope="row">{el.name}</th>
                  <td className="gmh-code-spec">{el.symbol}</td>
                  <td className="gmh-table__num">{valueText}</td>
                  <td>
                    <span className="gmh-badge gmh-badge--neutral">
                      {limitType}
                    </span>
                  </td>
                  {hasNotes && (
                    <td className="gmh-text-xs">{el.notes ?? '—'}</td>
                  )}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="gmh-spec-source gmh-stack gmh-stack--xs">
        <p>
          <strong>Reference Source:</strong> {composition.sourceReference}
        </p>
        {composition.notes && <p>{composition.notes}</p>}
      </div>
    </div>
  )
}
