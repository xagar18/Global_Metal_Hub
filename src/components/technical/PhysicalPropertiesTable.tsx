import { Flame, ShieldCheck } from 'lucide-react'
import type { GradePhysicalProperties } from '../../types/technical.ts'

export interface PhysicalPropertiesTableProps {
  gradeName: string
  physical: GradePhysicalProperties | null
}

export function PhysicalPropertiesTable({
  gradeName,
  physical,
}: PhysicalPropertiesTableProps) {
  if (
    !physical ||
    physical.status !== 'verified' ||
    physical.properties.length === 0
  ) {
    return null
  }

  return (
    <div className="gmh-stack gmh-stack--md">
      <div className="gmh-tech-block">
        <div className="gmh-tech-meta-strip">
          <span className="gmh-badge gmh-badge--spec">
            Indicative Engineering Reference
          </span>
          <span className="gmh-text-xs">{physical.sourceReference}</span>
        </div>

        <div className="gmh-table-wrap">
          <table className="gmh-table gmh-table--striped">
            <caption>
              {gradeName} Physical &amp; Thermal Reference Properties
            </caption>
            <thead>
              <tr>
                <th scope="col">Physical Property</th>
                <th scope="col" className="gmh-table__num">
                  Typical Value
                </th>
                <th scope="col">Unit</th>
                <th scope="col">Reference Condition</th>
              </tr>
            </thead>
            <tbody>
              {physical.properties.map((prop) => (
                <tr key={prop.key}>
                  <th scope="row">{prop.label}</th>
                  <td className="gmh-table__num">{prop.value}</td>
                  <td className="gmh-code-spec">{prop.unit}</td>
                  <td className="gmh-text-xs">
                    {prop.condition ?? 'Standard / Annealed'}
                    {prop.notes ? ` · ${prop.notes}` : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="gmh-spec-source">{physical.basisNote}</p>
      </div>

      {(physical.corrosionNotes || physical.temperatureNotes) && (
        <div className="gmh-grid gmh-grid--split">
          {physical.corrosionNotes && (
            <div className="gmh-tech-callout">
              <div className="gmh-tech-callout__head">
                <ShieldCheck size={18} aria-hidden="true" />
                <h3 className="gmh-h4">Corrosion Behaviour Considerations</h3>
              </div>
              <p className="gmh-text-sm">{physical.corrosionNotes}</p>
            </div>
          )}

          {physical.temperatureNotes && (
            <div className="gmh-tech-callout">
              <div className="gmh-tech-callout__head">
                <Flame size={18} aria-hidden="true" />
                <h3 className="gmh-h4">Temperature &amp; Thermal Characteristics</h3>
              </div>
              <p className="gmh-text-sm">{physical.temperatureNotes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
