import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import type { AluminiumGradeComparison } from '../../data/materials/aluminium/types.ts'
import { buildGradeUrl } from '../../lib/catalog/queries.ts'

export interface AluminiumGradeComparisonSectionProps {
  comparisons: readonly AluminiumGradeComparison[]
  headingId?: string
  eyebrow?: string
  title?: string
  lead?: string
}

function gradeIdToSlug(gradeId: string): string {
  return gradeId.replace(/^al-/, '')
}

export function AluminiumGradeComparisonSection({
  comparisons,
  headingId = 'aluminium-grade-comparisons',
  eyebrow = 'Technical Alloy Comparisons',
  title = 'Aluminium Grade Comparison (Hindalco Reference)',
  lead = 'Side-by-side comparison of Hindalco-documented designations, tempers, published mechanical ranges, approvals, and applications. Neither grade is declared universally superior; select strictly by service requirements.',
}: AluminiumGradeComparisonSectionProps) {
  if (comparisons.length === 0) return null

  return (
    <section
      id="grade-comparisons"
      className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
      aria-labelledby={headingId}
    >
      <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
        <div className="gmh-section-head" style={{ marginBottom: 0 }}>
          <span className="gmh-eyebrow">{eyebrow}</span>
          <h2 id={headingId} className="gmh-section-head__title">
            {title}
          </h2>
          <p className="gmh-section-head__lead">{lead}</p>
        </div>

        <div className="gmh-stack gmh-stack--lg">
          {comparisons.map((cmp) => (
            <div key={cmp.id} className="gmh-compare-card">
              <div
                className="gmh-cluster"
                style={{ justifyContent: 'space-between', alignItems: 'baseline' }}
              >
                <div className="gmh-stack gmh-stack--xs">
                  <h3 className="gmh-h3">{cmp.title}</h3>
                  <p className="gmh-text-sm">{cmp.summary}</p>
                </div>

                <div className="gmh-cluster">
                  <Link
                    to={buildGradeUrl('aluminium', gradeIdToSlug(cmp.gradeAId))}
                    className="gmh-link gmh-link--arrow gmh-text-xs"
                  >
                    <span>{cmp.gradeAName.split(' (')[0]}</span>
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                  <span aria-hidden="true" className="gmh-text-xs">
                    ·
                  </span>
                  <Link
                    to={buildGradeUrl('aluminium', gradeIdToSlug(cmp.gradeBId))}
                    className="gmh-link gmh-link--arrow gmh-text-xs"
                  >
                    <span>{cmp.gradeBName.split(' (')[0]}</span>
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="gmh-table-wrap">
                <table className="gmh-table gmh-table--specs gmh-table--striped">
                  <caption>
                    {cmp.title} — Technical Comparison (Hindalco Reference)
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Characteristic</th>
                      <th scope="col">{cmp.gradeAName}</th>
                      <th scope="col">{cmp.gradeBName}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cmp.rows.map((row) => (
                      <tr key={`${cmp.id}-${row.characteristic}`}>
                        <th scope="row">{row.characteristic}</th>
                        <td className="gmh-text-xs">{row.gradeAValue}</td>
                        <td className="gmh-text-xs">{row.gradeBValue}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="gmh-spec-source">
                <strong>Selection Guidance:</strong> {cmp.selectionGuidance}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
