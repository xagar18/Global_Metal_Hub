import type {
  CategorizedStandardReference,
  StandardCategory,
} from '../../types/technical.ts'

export interface ApplicableStandardsSectionProps {
  subjectName: string
  standards: readonly CategorizedStandardReference[]
}

const CATEGORY_ORDER: readonly {
  key: StandardCategory
  title: string
  description: string
}[] = [
  {
    key: 'material',
    title: 'Material Standards',
    description:
      'Governing alloy chemistry, metallurgical delivery conditions, and international material designations.',
  },
  {
    key: 'product',
    title: 'Product Standards',
    description:
      'Form-specific ASTM, ASME, API, EN, or BS manufacturing, mechanical, and heat-treatment specifications.',
  },
  {
    key: 'dimensional',
    title: 'Dimensional Standards',
    description:
      'Governing pipe schedules, flange pressure-class geometry, fitting centerlines, and mill tolerance frameworks.',
  },
  {
    key: 'testing',
    title: 'Testing & Inspection Standards',
    description:
      'Mechanical test procedures, corrosion qualification, non-destructive testing, and Mill Test Certificate formats.',
  },
]

export function ApplicableStandardsSection({
  subjectName,
  standards,
}: ApplicableStandardsSectionProps) {
  if (standards.length === 0) return null

  const grouped = CATEGORY_ORDER.map((cat) => ({
    ...cat,
    items: standards.filter((s) => s.category === cat.key),
  })).filter((group) => group.items.length > 0)

  if (grouped.length === 0) return null

  return (
    <div className="gmh-stack gmh-stack--lg">
      <div className="gmh-grid gmh-grid--cols-2">
        {grouped.map((group) => (
          <div key={group.key} className="gmh-standards-group">
            <div className="gmh-standards-group__head">
              <div>
                <h3 className="gmh-h4">{group.title}</h3>
                <p className="gmh-text-xs">{group.description}</p>
              </div>
              <span className="gmh-badge gmh-badge--neutral">
                {group.items.length}
              </span>
            </div>

            <div className="gmh-table-wrap">
              <table className="gmh-table gmh-table--specs gmh-table--compact gmh-table--striped">
                <caption>
                  {subjectName} — {group.title}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Standard Code</th>
                    <th scope="col">Body</th>
                    <th scope="col">Scope / Title</th>
                  </tr>
                </thead>
                <tbody>
                  {group.items.map((std) => (
                    <tr key={`${group.key}-${std.code}`}>
                      <th scope="row" className="gmh-code-spec">
                        {std.code}
                      </th>
                      <td className="gmh-text-xs">{std.organization}</td>
                      <td className="gmh-text-xs">
                        {std.title}
                        {std.scope ? ` (${std.scope})` : ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      <p className="gmh-spec-source">
        Only standards confirmed applicable to {subjectName} are listed above.
        Applicable edition year and supplementary order requirements are
        confirmed in writing at quotation stage.
      </p>
    </div>
  )
}
