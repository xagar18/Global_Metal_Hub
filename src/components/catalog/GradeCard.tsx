import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { buildGradeUrl } from '../../lib/catalog/queries.ts'
import {
  getGradePrimaryStandards,
  getGradeUnsNumber,
} from '../../lib/technical/index.ts'
import type { MaterialGrade } from '../../types/catalog.ts'

export interface GradeCardProps {
  materialSlug: string
  grade: MaterialGrade
  materialName?: string
}

export function GradeCard({
  materialSlug,
  grade,
  materialName,
}: GradeCardProps) {
  const href = buildGradeUrl(materialSlug, grade.slug)
  const formCount = grade.availableProducts.length
  const unsNumber = getGradeUnsNumber(grade.id)
  const primaryAlias = unsNumber ?? grade.commonAliases[0]
  const displayStandards =
    grade.applicableStandards.length > 0
      ? grade.applicableStandards.slice(0, 2)
      : getGradePrimaryStandards(grade.id, undefined, 1)

  return (
    <Link to={href} className="gmh-grade-card">
      {materialName && (
        <span className="gmh-material-card__group">{materialName}</span>
      )}

      <div className="gmh-grade-card__head">
        <h3 className="gmh-grade-card__name">{grade.name}</h3>
        <span className="gmh-grade-card__code">
          {formCount} {formCount === 1 ? 'Form' : 'Forms'}
        </span>
      </div>

      <div className="gmh-tag-list">
        {primaryAlias && primaryAlias !== grade.name && (
          <span className="gmh-badge gmh-badge--spec">{primaryAlias}</span>
        )}
        {displayStandards.map((std) => (
          <span key={std.code} className="gmh-badge gmh-badge--neutral">
            {std.code.split('(')[0].trim()}
          </span>
        ))}
      </div>

      <p className="gmh-grade-card__summary">{grade.shortDescription}</p>

      <div className="gmh-grade-card__specs">
        <span className="gmh-link--arrow" style={{ width: '100%', justifyContent: 'space-between' }}>
          <span>View Grade Specs</span>
          <ArrowRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
