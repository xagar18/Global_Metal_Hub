import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { getMaterialPhoto } from '../../lib/catalog/media.ts'
import { buildMaterialUrl } from '../../lib/catalog/queries.ts'
import type { MaterialCategory } from '../../types/catalog.ts'

export interface MaterialCardProps {
  material: MaterialCategory
  groupLabel?: string
}

export function MaterialCard({ material, groupLabel }: MaterialCardProps) {
  const href = buildMaterialUrl(material.slug)
  const gradeCount = material.grades.length
  const photo = getMaterialPhoto(material.id)

  return (
    <Link to={href} className="gmh-material-card">
      <div className="gmh-material-card__media">
        <img
          src={photo.src}
          alt={`${material.name} — ${photo.alt}`}
          width={photo.width}
          height={photo.height}
          className="gmh-material-card__img"
          loading="lazy"
          decoding="async"
        />
        <span className="gmh-material-card__count-pill">
          {gradeCount} {gradeCount === 1 ? 'Grade' : 'Grades'}
        </span>
      </div>

      <div className="gmh-material-card__body">
        {groupLabel && (
          <span className="gmh-material-card__group">{groupLabel}</span>
        )}
        <h3 className="gmh-material-card__title">{material.name}</h3>
        <p className="gmh-material-card__desc">{material.shortDescription}</p>

        <div className="gmh-material-card__footer">
          <span>Explore {material.name}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </div>
      </div>
    </Link>
  )
}
