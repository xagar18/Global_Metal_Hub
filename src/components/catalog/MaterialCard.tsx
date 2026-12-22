import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { buildMaterialUrl } from '../../lib/catalog/queries.ts'
import type { MaterialCategory } from '../../types/catalog.ts'

export interface MaterialCardProps {
  material: MaterialCategory
  groupLabel?: string
}

export function MaterialCard({ material, groupLabel }: MaterialCardProps) {
  const href = buildMaterialUrl(material.slug)
  const gradeCount = material.grades.length

  return (
    <Link to={href} className="gmh-material-card">
      <div className="gmh-material-card__meta">
        {groupLabel && <span className="gmh-badge gmh-badge--neutral">{groupLabel}</span>}
        <span className="gmh-badge gmh-badge--spec">
          {gradeCount} {gradeCount === 1 ? 'Grade' : 'Grades'}
        </span>
      </div>

      <h3 className="gmh-material-card__title">{material.name}</h3>
      <p className="gmh-material-card__desc">{material.shortDescription}</p>

      <div className="gmh-material-card__footer">
        <span>Explore {material.name}</span>
        <ArrowRight size={15} aria-hidden="true" />
      </div>
    </Link>
  )
}
