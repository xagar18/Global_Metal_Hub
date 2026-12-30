import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import type { MegaMenuData } from '../../types/navigation.ts'

export interface ProductsMegaMenuProps {
  id: string
  data: MegaMenuData
  isOpen: boolean
  onClose: () => void
  onMouseEnter: () => void
  onMouseLeave: () => void
}

export function ProductsMegaMenu({
  id,
  data,
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: ProductsMegaMenuProps) {
  return (
    <div
      id={id}
      className="gmh-megamenu"
      data-open={isOpen ? 'true' : 'false'}
      aria-hidden={!isOpen}
      inert={!isOpen}
      role="region"
      aria-label="Products material and grade directory"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="gmh-megamenu__container">
        <div className="gmh-megamenu__grid">
          {data.columns.map((column) => (
            <div key={column.id} className="gmh-megamenu__col">
              <p className="gmh-megamenu__col-title">{column.title}</p>

              {column.layout === 'detailed' ? (
                column.materials.map((material) => {
                  const visibleGrades = material.grades.slice(
                    0,
                    column.maxGradesPerMaterial,
                  )

                  return (
                    <div key={material.id} className="gmh-megamenu__material">
                      <Link
                        to={material.href}
                        className="gmh-megamenu__material-link"
                        tabIndex={isOpen ? 0 : -1}
                        onClick={onClose}
                      >
                        <span>{material.name}</span>
                        <span className="gmh-megamenu__count">
                          {material.gradeCount}
                        </span>
                      </Link>

                      <ul className="gmh-megamenu__grade-list">
                        {visibleGrades.map((grade) => (
                          <li key={grade.id}>
                            <Link
                              to={grade.href}
                              className="gmh-megamenu__grade-link"
                              tabIndex={isOpen ? 0 : -1}
                              onClick={onClose}
                            >
                              <span>{grade.name}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>

                      <Link
                        to={material.href}
                        className="gmh-megamenu__view-all"
                        tabIndex={isOpen ? 0 : -1}
                        onClick={onClose}
                      >
                        <span>View All Grades</span>
                        <ArrowRight size={12} aria-hidden="true" />
                      </Link>
                    </div>
                  )
                })
              ) : (
                <ul className="gmh-megamenu__compact-list">
                  {column.materials.map((material) => {
                    const topGrades = material.grades.slice(
                      0,
                      column.maxGradesPerMaterial,
                    )

                    return (
                      <li
                        key={material.id}
                        className="gmh-megamenu__compact-item"
                      >
                        <Link
                          to={material.href}
                          className="gmh-megamenu__material-link"
                          tabIndex={isOpen ? 0 : -1}
                          onClick={onClose}
                        >
                          <span>{material.name}</span>
                          <span className="gmh-megamenu__count">
                            {material.gradeCount}{' '}
                            {material.gradeCount === 1 ? 'grade' : 'grades'}
                          </span>
                        </Link>

                        {topGrades.length > 0 && (
                          <div className="gmh-megamenu__compact-grades">
                            {topGrades.map((grade, index) => (
                              <span key={grade.id}>
                                <Link
                                  to={grade.href}
                                  className="gmh-megamenu__compact-grade"
                                  tabIndex={isOpen ? 0 : -1}
                                  onClick={onClose}
                                >
                                  {grade.name}
                                </Link>
                                {index < topGrades.length - 1 && (
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      color: 'var(--color-border-strong)',
                                      marginLeft: '0.35rem',
                                    }}
                                  >
                                    ·
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="gmh-megamenu__bar">
        <div className="gmh-megamenu__container gmh-megamenu__bar-inner">
          <p className="gmh-megamenu__bar-meta">
            Central Industrial Catalogue:{' '}
            <strong>{data.totalMaterialCount} Material Categories</strong> ·{' '}
            <strong>{data.totalGradeCount} Grades</strong>
          </p>

          <div className="gmh-megamenu__bar-actions">
            <Link
              to="/calculators"
              className="gmh-link gmh-link--arrow"
              tabIndex={isOpen ? 0 : -1}
              onClick={onClose}
            >
              <span>Weight Calculators</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>

            <Link
              to={data.allProductsHref}
              className="gmh-link gmh-link--arrow"
              tabIndex={isOpen ? 0 : -1}
              onClick={onClose}
            >
              <span>{data.allProductsLabel}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>

            <Link
              to={data.rfqHref}
              className="gmh-btn gmh-btn--primary gmh-btn--sm"
              tabIndex={isOpen ? 0 : -1}
              onClick={onClose}
            >
              {data.rfqLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
