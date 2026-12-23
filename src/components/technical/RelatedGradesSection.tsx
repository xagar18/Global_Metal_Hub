import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import type {
  MaterialCategory,
  MaterialGrade,
  ResolvedGradeProduct,
} from '../../types/catalog.ts'
import { GradeCard } from '../catalog/GradeCard.tsx'
import { ProductFormCard } from '../catalog/ProductFormCard.tsx'

export interface RelatedGradesSectionProps {
  headingId: string
  eyebrow: string
  title: string
  lead: string
  viewAllHref: string
  viewAllLabel: string
  relatedGrades?: readonly {
    material: MaterialCategory
    grade: MaterialGrade
    href: string
  }[]
  sameGradeOtherForms?: readonly ResolvedGradeProduct[]
  relatedGradesSameForm?: readonly ResolvedGradeProduct[]
  gradeName?: string
  productTypeName?: string
}

export function RelatedGradesSection({
  headingId,
  eyebrow,
  title,
  lead,
  viewAllHref,
  viewAllLabel,
  relatedGrades = [],
  sameGradeOtherForms = [],
  relatedGradesSameForm = [],
  gradeName,
  productTypeName,
}: RelatedGradesSectionProps) {
  const hasAny =
    relatedGrades.length > 0 ||
    sameGradeOtherForms.length > 0 ||
    relatedGradesSameForm.length > 0

  if (!hasAny) return null

  return (
    <section
      id="related-grades"
      className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
      aria-labelledby={headingId}
    >
      <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
        <div
          className="gmh-section-head gmh-section-head--split"
          style={{ marginBottom: 0 }}
        >
          <div className="gmh-section-head__body">
            <span className="gmh-eyebrow">{eyebrow}</span>
            <h2 id={headingId} className="gmh-section-head__title">
              {title}
            </h2>
            <p className="gmh-section-head__lead">{lead}</p>
          </div>
          <Link to={viewAllHref} className="gmh-link gmh-link--arrow">
            <span>{viewAllLabel}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {relatedGrades.length > 0 && (
          <div className="gmh-grid gmh-grid--cols-3">
            {relatedGrades.map((rel) => (
              <GradeCard
                key={rel.grade.id}
                materialSlug={rel.material.slug}
                materialName={rel.material.name}
                grade={rel.grade}
              />
            ))}
          </div>
        )}

        {sameGradeOtherForms.length > 0 && (
          <div className="gmh-stack">
            <h3 className="gmh-h3">
              Other Product Forms in {gradeName ?? 'This Grade'}
            </h3>
            <div className="gmh-grid gmh-grid--cols-3">
              {sameGradeOtherForms.map((sibling) => (
                <ProductFormCard
                  key={sibling.href}
                  item={sibling}
                  showQuoteAction={false}
                />
              ))}
            </div>
          </div>
        )}

        {relatedGradesSameForm.length > 0 && (
          <div className="gmh-stack">
            <h3 className="gmh-h3">
              {productTypeName ?? 'Products'} in Related Grades
            </h3>
            <div className="gmh-grid gmh-grid--cols-3">
              {relatedGradesSameForm.map((relProduct) => (
                <ProductFormCard
                  key={relProduct.href}
                  item={relProduct}
                  showQuoteAction={false}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
