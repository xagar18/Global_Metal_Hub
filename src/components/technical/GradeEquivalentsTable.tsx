import type { GradeEquivalentEntry } from '../../types/technical.ts'

export interface GradeEquivalentsTableProps {
  gradeName: string
  equivalents: GradeEquivalentEntry | null
}

export function GradeEquivalentsTable({
  gradeName,
  equivalents,
}: GradeEquivalentsTableProps) {
  if (!equivalents) return null

  const rows: { system: string; designation: string }[] = []
  if (equivalents.uns) rows.push({ system: 'UNS (Unified Numbering System)', designation: equivalents.uns })
  if (equivalents.enNumber) rows.push({ system: 'EN Werkstoff / Alloy Number', designation: equivalents.enNumber })
  if (equivalents.enName) rows.push({ system: 'EN Symbolic Designation', designation: equivalents.enName })
  if (equivalents.din) rows.push({ system: 'DIN Designation', designation: equivalents.din })
  if (equivalents.jis) rows.push({ system: 'JIS (Japan)', designation: equivalents.jis })
  if (equivalents.iso) rows.push({ system: 'ISO Designation', designation: equivalents.iso })
  if (equivalents.bs) rows.push({ system: 'BS (British Standard)', designation: equivalents.bs })

  if (rows.length === 0) return null

  return (
    <div className="gmh-tech-block">
      <div className="gmh-table-wrap">
        <table className="gmh-table gmh-table--specs gmh-table--striped">
          <caption>
            {gradeName} — International Grade Cross-References &amp; Equivalents
          </caption>
          <thead>
            <tr>
              <th scope="col">Designation System</th>
              <th scope="col">Reference Equivalent</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.system}>
                <th scope="row">{row.system}</th>
                <td className="gmh-code-spec">{row.designation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="gmh-spec-source">
        {equivalents.notes ? `${equivalents.notes} ` : ''}
        International cross-references indicate close metallurgical equivalents
        and may differ in minor chemical or mechanical tolerances; confirm exact
        code acceptability before substituting grades.
      </p>
    </div>
  )
}
