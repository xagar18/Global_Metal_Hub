import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { PRODUCTS_ROOT_PATH } from '../../lib/catalog/queries.ts'
import type { ProductType } from '../../types/catalog.ts'
import { ProductFormIcon } from './ProductFormIcon.tsx'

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

  return (
    <Link to={href} className="gmh-product-type-card">
      <div className="gmh-product-type-card__head">
        <span className="gmh-product-type-card__icon-wrap">
          <ProductFormIcon
            productTypeId={productType.id}
            className="gmh-product-type-card__icon"
          />
        </span>
        <span className="gmh-badge gmh-badge--neutral">{categoryLabel}</span>
      </div>

      <h3 className="gmh-product-type-card__title">{productType.name}</h3>
      <p className="gmh-product-type-card__desc">{productType.description}</p>

      <div className="gmh-product-type-card__foot">
        <span>
          Available in {gradeCount} {gradeCount === 1 ? 'grade' : 'grades'}
        </span>
        <ArrowRight size={14} aria-hidden="true" />
      </div>
    </Link>
  )
}
