import { ExternalLink } from 'lucide-react'
import type { HindalcoDoPMechanicalMatrix } from '../../data/materials/aluminium/types.ts'

export interface AluminiumDopMatrixTableProps {
  subjectName: string
  matrix: HindalcoDoPMechanicalMatrix
}

export function AluminiumDopMatrixTable({
  subjectName,
  matrix,
}: AluminiumDopMatrixTableProps) {
  if (matrix.rows.length === 0) return null

  const hasBendability = matrix.rows.some((r) => Boolean(r.bendability))

  return (
    <div className="gmh-tech-block">
      <div className="gmh-tech-meta-strip">
        <span className="gmh-badge gmh-badge--navy">
          Official Hindalco Hirakud-FRP DoP Matrix ({matrix.rows.length} PDFs)
        </span>
        <span className="gmh-code-spec">{matrix.governingStandard}</span>
      </div>

      <p className="gmh-text-sm">{matrix.scopeSummary}</p>

      <div className="gmh-table-wrap">
        <table className="gmh-table gmh-table--compact gmh-table--striped">
          <caption>
            {subjectName} ({matrix.alloyDesignation}) — Complete Hindalco
            Hirakud-FRP EN 15088:2005 Mechanical Matrix by Temper &amp;
            Thickness
          </caption>
          <thead>
            <tr>
              <th scope="col">Temper</th>
              <th scope="col">Thickness (mm)</th>
              <th scope="col" className="gmh-table__num">
                Ultimate Tensile Strength
              </th>
              <th scope="col" className="gmh-table__num">
                0.2% Yield Strength
              </th>
              <th scope="col" className="gmh-table__num">
                Elongation
              </th>
              {hasBendability && <th scope="col">Bendability</th>}
              <th scope="col">Official Hindalco DoP</th>
            </tr>
          </thead>
          <tbody>
            {matrix.rows.map((row) => (
              <tr key={`${row.temper}-${row.thicknessRangeMm}`}>
                <th scope="row" className="gmh-code-spec">
                  {row.temper}
                </th>
                <td className="gmh-code-spec">{row.thicknessRangeMm}</td>
                <td className="gmh-table__num">{row.utsDisplay}</td>
                <td className="gmh-table__num">{row.yieldDisplay}</td>
                <td className="gmh-table__num">{row.elongationDisplay}</td>
                {hasBendability && (
                  <td className="gmh-text-xs">{row.bendability ?? 'NPD'}</td>
                )}
                <td className="gmh-text-xs">
                  <a
                    href={row.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gmh-link"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    <span>{row.dopCode}</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="gmh-spec-source gmh-stack gmh-stack--xs">
        <p>
          <strong>Issuing Facility &amp; Notified Body:</strong> {matrix.plant}{' '}
          · {matrix.notifiedBody} · Test Direction: Transverse.
        </p>
        <p>
          <strong>Thickness &amp; Product-Form Boundary:</strong>{' '}
          {matrix.thicknessBoundaryNote}
        </p>
      </div>
    </div>
  )
}
