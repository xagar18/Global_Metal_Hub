import { Link } from 'react-router'
import type { BreadcrumbItem } from '../../types/navigation.ts'

export interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[]
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (items.length === 0) return null

  return (
    <nav className="gmh-breadcrumbs" aria-label="Breadcrumb">
      <div className="gmh-container gmh-container--wide">
        <ol className="gmh-breadcrumbs__list">
          {items.map((item, index) => {
            const isLast = index === items.length - 1
            return (
              <li key={`${item.label}-${index}`} className="gmh-breadcrumbs__item">
                {!isLast && item.href ? (
                  <Link to={item.href} className="gmh-breadcrumbs__link">
                    {item.label}
                  </Link>
                ) : (
                  <span className="gmh-breadcrumbs__current" aria-current="page">
                    {item.label}
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
