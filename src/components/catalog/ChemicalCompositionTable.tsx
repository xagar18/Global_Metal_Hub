import { FileCheck2 } from 'lucide-react'
import type { ChemicalCompositionSpec } from '../../types/catalog.ts'

export interface ChemicalCompositionTableProps {
  gradeName: string
  composition: ChemicalCompositionSpec
}

function formatBound(value: number | null, isBalance?: boolean): string {
  if (isBalance) return 'Balance'
  if (value === null) return '—'
  return String(value)
}

export function ChemicalCompositionTable({
  gradeName,
  composition,
}: ChemicalCompositionTableProps) {
  const isVerified =
    composition.status === 'verified' && composition.elements.length > 0

  if (!isVerified) {
    return (
      <div className="gmh-spec-notice" role="status">
        <FileCheck2 className="gmh-spec-notice__icon" aria-hidden="true" />
        <div className="gmh-spec-notice__body">
          <p className="gmh-spec-notice__title">
            Chemical Composition — Pending Verification
          </p>
          <p className="gmh-spec-notice__text">
            Verified chemical composition limits for {gradeName} will be
            published once linked to audited standard specifications. Request an
            official Mill Test Certificate (MTC) from our sales desk for
            project-specific heat analysis.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="gmh-table-wrap">
        <table className="gmh-table gmh-table--striped">
          <caption>{gradeName} Verified Chemical Composition (% by weight)</caption>
          <thead>
            <tr>
              <th scope="col">Element</th>
              <th scope="col">Symbol</th>
              <th scope="col" className="gmh-table__num">
                Min (%)
              </th>
              <th scope="col" className="gmh-table__num">
                Max (%)
              </th>
              <th scope="col" className="gmh-table__num">
                Nominal (%)
              </th>
            </tr>
          </thead>
          <tbody>
            {composition.elements.map((el) => (
              <tr key={el.symbol}>
                <th scope="row">{el.name}</th>
                <td className="gmh-code-spec">{el.symbol}</td>
                <td className="gmh-table__num">
                  {formatBound(el.min, el.isBalance)}
                </td>
                <td className="gmh-table__num">
                  {el.isBalance ? '—' : formatBound(el.max)}
                </td>
                <td className="gmh-table__num">
                  {el.isBalance ? '—' : formatBound(el.nominal)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(composition.sourceStandard || composition.notes) && (
        <p className="gmh-spec-source">
          {composition.sourceStandard && (
            <>
              Source standard:{' '}
              <span className="gmh-code-spec">{composition.sourceStandard}</span>
            </>
          )}
          {composition.sourceStandard && composition.notes ? ' · ' : ''}
          {composition.notes}
        </p>
      )}
    </div>
  )
}
