import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import type { CorporateFeatureItem } from '../../types/corporate.ts'

export interface FeatureCardGridProps {
  items: readonly CorporateFeatureItem[]
  columns?: 2 | 3
}

export function FeatureCardGrid({
  items,
  columns = 3,
}: FeatureCardGridProps) {
  const gridClass =
    columns === 2
      ? 'gmh-grid gmh-grid--cols-2'
      : 'gmh-grid gmh-grid--cols-3'

  return (
    <div className={gridClass}>
      {items.map((item) => (
        <div key={item.id} className="gmh-pillar-card">
          <div className="gmh-cluster gmh-cluster--between">
            {item.index && (
              <span className="gmh-pillar-card__index">{item.index}</span>
            )}
            {item.badge && (
              <span className="gmh-badge gmh-badge--neutral">{item.badge}</span>
            )}
          </div>

          <h3 className="gmh-pillar-card__title">{item.title}</h3>
          <p className="gmh-pillar-card__desc">{item.description}</p>

          {item.href && (
            <div style={{ marginTop: 'auto', paddingTop: 'var(--space-2)' }}>
              <Link to={item.href} className="gmh-link gmh-link--arrow">
                <span>{item.hrefLabel ?? 'Learn More'}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
