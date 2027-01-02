import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { getProductFormPhoto } from '../../lib/catalog/media.ts'
import { PRODUCTS_ROOT_PATH } from '../../lib/catalog/queries.ts'
import type { ProductType } from '../../types/catalog.ts'

const CATEGORY_LABELS: Record<string, string> = {
  tubular: 'Tubular',
  'flat-rolled': 'Flat Rolled',
  'long-products': 'Long Products',
  'piping-components': 'Piping Components',
  'formed-and-structural': 'Formed & Structural',
}

export interface ProductTypeCardProps {
  productType: ProductType
  gradeCount: number
}

export function ProductTypeCard({
  productType,
  gradeCount,
}: ProductTypeCardProps) {
  const href = `${PRODUCTS_ROOT_PATH}?form=${encodeURIComponent(productType.slug)}`
  const categoryLabel =
    CATEGORY_LABELS[productType.category] ?? productType.category
  const photo = getProductFormPhoto(productType.id)

  return (
    <Link to={href} className="gmh-product-type-card">
      <div className="gmh-product-type-card__media">
        <img
          src={photo.src}
          alt={`${productType.name} — ${photo.alt}`}
          width={photo.width}
          height={photo.height}
          className="gmh-product-type-card__img"
          loading="lazy"
          decoding="async"
        />
        <span className="gmh-product-type-card__cat-tag">{categoryLabel}</span>
      </div>

      <div className="gmh-product-type-card__body">
        <h3 className="gmh-product-type-card__title">{productType.name}</h3>
        <p className="gmh-product-type-card__desc">{productType.description}</p>

        <div className="gmh-product-type-card__foot">
          <span>
            Available in {gradeCount} {gradeCount === 1 ? 'grade' : 'grades'}
          </span>
          <ArrowRight size={14} aria-hidden="true" />
        </div>
      </div>
    </Link>
  )
}
