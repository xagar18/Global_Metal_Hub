import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { getProductFormPhoto } from '../../lib/catalog/media.ts'
import { buildEnquiryUrl } from '../../lib/catalog/queries.ts'
import { getGradePrimaryStandards } from '../../lib/technical/index.ts'
import type { ResolvedGradeProduct } from '../../types/catalog.ts'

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
  const photo = getProductFormPhoto(productType.id)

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
      <Link to={href} className="gmh-product-card__media" tabIndex={-1} aria-hidden="true">
        <img
          src={assignment.image ?? photo.src}
          alt={`${grade.name} ${productType.name} — ${photo.alt}`}
          width={photo.width}
          height={photo.height}
          className="gmh-product-card__img"
          loading="lazy"
          decoding="async"
        />
        {primaryFormStandard && (
          <span className="gmh-product-card__std-pill">
            {primaryFormStandard}
          </span>
        )}
      </Link>

      <div className="gmh-product-card__content">
        <div className="gmh-product-card__kicker">
          <span>{categoryLabel}</span>
          <span>{material.name}</span>
        </div>

        <h3 className="gmh-product-card__title">
          <Link to={href} className="gmh-product-card__title-link">
            {grade.name} {productType.name}
          </Link>
        </h3>

        <p className="gmh-product-card__desc">{description}</p>

        <div className="gmh-product-card__actions">
          <Link to={href} className="gmh-link gmh-link--arrow">
            <span>View Specifications</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>

          {showQuoteAction && (
            <Link to={quoteHref} className="gmh-btn gmh-btn--ghost gmh-btn--sm">
              Request Quote
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
