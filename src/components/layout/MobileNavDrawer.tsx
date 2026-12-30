import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Phone,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import type {
  MegaMenuData,
  NavLinkItem,
} from '../../types/navigation.ts'
import type { SiteConfig } from '../../types/site.ts'

export interface MobileNavDrawerProps {
  id: string
  isOpen: boolean
  currentPathname: string
  site: SiteConfig
  primaryLinks: readonly NavLinkItem[]
  primaryCta: { label: string; href: string }
  megaMenuData: MegaMenuData
  onClose: () => void
}

export function MobileNavDrawer({
  id,
  isOpen,
  currentPathname,
  site,
  primaryLinks,
  primaryCta,
  megaMenuData,
  onClose,
}: MobileNavDrawerProps) {
  const [view, setView] = useState<'root' | 'products'>('root')
  const [expandedMaterialId, setExpandedMaterialId] = useState<string | null>(
    null,
  )

  const handleClose = () => {
    setView('root')
    setExpandedMaterialId(null)
    onClose()
  }

  return (
    <>
      <div
        className="gmh-mobile-backdrop"
        data-open={isOpen ? 'true' : 'false'}
        aria-hidden="true"
        onClick={handleClose}
      />

      <aside
        id={id}
        className="gmh-mobile-drawer"
        data-open={isOpen ? 'true' : 'false'}
        role="dialog"
        aria-modal={isOpen ? 'true' : undefined}
        aria-hidden={!isOpen}
        inert={!isOpen}
        aria-label="Mobile navigation"
      >
        <div className="gmh-mobile-drawer__head">
          {view === 'products' ? (
            <button
              type="button"
              className="gmh-mobile-drawer__back"
              onClick={() => setView('root')}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Menu</span>
            </button>
          ) : (
            <span className="gmh-mobile-drawer__title">{site.brandName}</span>
          )}

          <button
            type="button"
            className="gmh-mobile-toggle"
            aria-label="Close mobile menu"
            onClick={handleClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="gmh-mobile-drawer__body">
          {view === 'root' ? (
            <nav aria-label="Mobile primary navigation">
              <ul className="gmh-mobile-nav__list">
                <li className="gmh-mobile-nav__item">
                  <Link
                    to="/"
                    className="gmh-mobile-nav__link"
                    aria-current={currentPathname === '/' ? 'page' : undefined}
                    onClick={handleClose}
                  >
                    <span>Home</span>
                  </Link>
                </li>
                {primaryLinks.map((item) => {
                  const isActive =
                    item.href === '/'
                      ? currentPathname === '/'
                      : currentPathname === item.href ||
                        currentPathname.startsWith(`${item.href}/`)

                  if (item.hasMegaMenu) {
                    return (
                      <li key={item.id} className="gmh-mobile-nav__item">
                        <button
                          type="button"
                          className="gmh-mobile-accordion__trigger"
                          aria-expanded="false"
                          onClick={() => setView('products')}
                        >
                          <span>{item.label}</span>
                          <span className="gmh-mobile-nav__meta">
                            <span>{megaMenuData.totalMaterialCount} Categories</span>
                            <ChevronRight size={17} aria-hidden="true" />
                          </span>
                        </button>
                      </li>
                    )
                  }

                  return (
                    <li key={item.id} className="gmh-mobile-nav__item">
                      <Link
                        to={item.href}
                        className="gmh-mobile-nav__link"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={handleClose}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          ) : (
            <nav aria-label="Mobile products directory">
              <div style={{ marginBottom: 'var(--space-3)' }}>
                <Link
                  to={megaMenuData.allProductsHref}
                  className="gmh-mobile-accordion__sublink gmh-mobile-accordion__sublink--all"
                  onClick={handleClose}
                >
                  <span>
                    {megaMenuData.allProductsLabel} (
                    {megaMenuData.totalMaterialCount})
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              {megaMenuData.columns.map((column) => (
                <div key={column.id}>
                  <p className="gmh-mobile-group-label">{column.title}</p>
                  <ul className="gmh-mobile-nav__list">
                    {column.materials.map((material) => {
                      const isExpanded = expandedMaterialId === material.id

                      return (
                        <li key={material.id} className="gmh-mobile-nav__item">
                          <button
                            type="button"
                            className="gmh-mobile-accordion__trigger"
                            aria-expanded={isExpanded}
                            aria-controls={`mobile-mat-panel-${material.id}`}
                            onClick={() =>
                              setExpandedMaterialId(
                                isExpanded ? null : material.id,
                              )
                            }
                          >
                            <span>{material.name}</span>
                            <span className="gmh-mobile-nav__meta">
                              <span>
                                {material.gradeCount}{' '}
                                {material.gradeCount === 1 ? 'grade' : 'grades'}
                              </span>
                              <ChevronDown
                                className="gmh-mobile-accordion__chevron"
                                aria-hidden="true"
                              />
                            </span>
                          </button>

                          <div
                            id={`mobile-mat-panel-${material.id}`}
                            className="gmh-mobile-accordion__panel"
                            data-open={isExpanded ? 'true' : 'false'}
                            hidden={!isExpanded}
                          >
                            <Link
                              to={material.href}
                              className="gmh-mobile-accordion__sublink gmh-mobile-accordion__sublink--all"
                              onClick={handleClose}
                            >
                              <span>View All {material.name} Grades</span>
                              <ArrowRight size={14} aria-hidden="true" />
                            </Link>

                            {material.grades.map((grade) => (
                              <Link
                                key={grade.id}
                                to={grade.href}
                                className="gmh-mobile-accordion__sublink"
                                onClick={handleClose}
                              >
                                <span>{grade.name}</span>
                                <span className="gmh-text-xs">
                                  {grade.availableProductCount}{' '}
                                  {grade.availableProductCount === 1
                                    ? 'form'
                                    : 'forms'}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          )}
        </div>

        <div className="gmh-mobile-drawer__footer">
          <Link
            to={primaryCta.href}
            className="gmh-btn gmh-btn--primary gmh-btn--block"
            onClick={handleClose}
          >
            {primaryCta.label}
          </Link>
          <a
            href={site.contact.phoneHref}
            className="gmh-btn gmh-btn--secondary gmh-btn--block"
          >
            <Phone size={15} aria-hidden="true" />
            <span>{site.contact.phoneDisplay}</span>
          </a>
        </div>
      </aside>
    </>
  )
}
