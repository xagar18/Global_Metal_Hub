import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { buildEnquiryUrl } from '../../lib/catalog/queries.ts'
import { getGradePrimaryStandards } from '../../lib/technical/index.ts'
import type { ResolvedGradeProduct } from '../../types/catalog.ts'
import { ProductFormIcon } from './ProductFormIcon.tsx'

const CATEGORY_LABELS: Record<string, string> = {
  tubular: 'Tubular',
  'flat-rolled': 'Flat Rolled',
  'long-products': 'Long Products',
  'piping-components': 'Piping Components',
  'formed-and-structural': 'Formed & Structural',
}

export interface ProductFormCardProps {
  item: ResolvedGradeProduct
  showQuoteAction?: boolean
}

export function ProductFormCard({
  item,
  showQuoteAction = true,
}: ProductFormCardProps) {
  const { material, grade, productType, assignment, href } = item
  const description = assignment.description ?? productType.description
  const categoryLabel =
    CATEGORY_LABELS[productType.category] ?? productType.category

  const primaryFormStandard =
    assignment.applicableStandards[0]?.code ??
    getGradePrimaryStandards(grade.id, productType.id, 1)[0]?.code
      .split('(')[0]
      .trim()

  const quoteHref = buildEnquiryUrl({
    materialSlug: material.slug,
    gradeSlug: grade.slug,
    productSlug: productType.slug,
  })

  return (
    <article className="gmh-product-card">
      <div className="gmh-product-card__band">
        <div className="gmh-cluster">
          <span className="gmh-product-type-card__icon-wrap">
            <ProductFormIcon
              productTypeId={productType.id}
              className="gmh-product-type-card__icon"
            />
          </span>
          <div>
            <span className="gmh-product-card__cat">{categoryLabel}</span>
            <span
              className="gmh-text-xs"
              style={{ display: 'block', color: 'var(--color-text-secondary)' }}
            >
              {material.name}
            </span>
          </div>
        </div>

        {primaryFormStandard ? (
          <span className="gmh-badge gmh-badge--spec">
            {primaryFormStandard}
          </span>
        ) : (
          <span className="gmh-badge gmh-badge--neutral">{grade.name}</span>
        )}
      </div>

      <div className="gmh-product-card__content">
        <h3 className="gmh-product-card__title">
          <Link to={href} className="gmh-product-card__title-link">
            {grade.name} {productType.name}
          </Link>
        </h3>

        <p className="gmh-product-card__desc">{description}</p>

        <div className="gmh-product-card__actions">
          <Link to={href} className="gmh-link gmh-link--arrow">
            <span>Explore Product</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>

          {showQuoteAction && (
            <Link to={quoteHref} className="gmh-btn gmh-btn--ghost gmh-btn--sm">
              Request a Quote
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
