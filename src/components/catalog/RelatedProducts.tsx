import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

export interface RelatedProductLinkItem {
  id: string
  title: string
  subtitle?: string
  description: string
  badge?: string
  href: string
}

export interface RelatedProductsProps {
  eyebrow: string
  title: string
  lead?: string
  items: readonly RelatedProductLinkItem[]
  actionLink?: {
    label: string
    href: string
  }
  surface?: 'white' | 'grey'
}

export function RelatedProducts({
  eyebrow,
  title,
  lead,
  items,
  actionLink,
  surface = 'grey',
}: RelatedProductsProps) {
  if (items.length === 0) return null

  const sectionClass =
    surface === 'grey'
      ? 'gmh-section gmh-section--grey gmh-section--bordered-top'
      : 'gmh-section gmh-section--bordered-top'

  return (
    <section className={sectionClass} aria-labelledby="gmh-related-heading">
      <div className="gmh-container">
        <div
          className={`gmh-section-head${actionLink ? ' gmh-section-head--split' : ''}`}
        >
          <div className="gmh-section-head__body">
            <span className="gmh-eyebrow">{eyebrow}</span>
            <h2 id="gmh-related-heading" className="gmh-section-head__title">
              {title}
            </h2>
            {lead && <p className="gmh-section-head__lead">{lead}</p>}
          </div>

          {actionLink && (
            <Link to={actionLink.href} className="gmh-link gmh-link--arrow">
              <span>{actionLink.label}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="gmh-grid gmh-grid--cols-3">
          {items.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              className="gmh-card gmh-card--interactive gmh-card--compact"
            >
              <div className="gmh-card__header">
                <div>
                  {item.subtitle && (
                    <span className="gmh-product-card__kicker">
                      {item.subtitle}
                    </span>
                  )}
                  <h3 className="gmh-card__title">{item.title}</h3>
                </div>
                {item.badge && (
                  <span className="gmh-badge gmh-badge--neutral">
                    {item.badge}
                  </span>
                )}
              </div>

              <p className="gmh-card__body">{item.description}</p>

              <div className="gmh-card__footer">
                <span className="gmh-link gmh-link--arrow">
                  <span>View Details</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
