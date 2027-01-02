import { X } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { Breadcrumbs } from '../components/catalog/Breadcrumbs.tsx'
import { EnquiryCTA } from '../components/catalog/EnquiryCTA.tsx'
import { MaterialCard } from '../components/catalog/MaterialCard.tsx'
import { ProductTypeCard } from '../components/catalog/ProductTypeCard.tsx'
import { AeoQuickAnswer } from '../components/technical/AeoQuickAnswer.tsx'
import { TechnicalFaqSection } from '../components/technical/TechnicalFaqSection.tsx'
import { getNavigationConfig } from '../lib/catalog/navigation.ts'
import {
  getAllMaterials,
  getAllProductTypes,
  getCatalogueBreadcrumbs,
  getMaterialsOfferingProductType,
  getProductTypeBySlug,
  getProductTypeGradeCounts,
} from '../lib/catalog/queries.ts'
import { CORPORATE_AEO_FAQS, getCorporateAeoBrief } from '../lib/seo/aeo.ts'
import { MATERIAL_CATEGORIES } from '../types/catalog.ts'
import type { MaterialCategoryGroup } from '../types/catalog.ts'

export function ProductsIndexPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const materials = getAllMaterials()
  const productTypes = getAllProductTypes()
  const productTypeCounts = getProductTypeGradeCounts()
  const navConfig = getNavigationConfig()
  const breadcrumbs = getCatalogueBreadcrumbs({})
  const aeoBrief = getCorporateAeoBrief('/products')
  const pageFaqs = CORPORATE_AEO_FAQS['/products'] ?? []

  const activeFormSlug = searchParams.get('form') ?? ''
  const activeProductType = activeFormSlug
    ? getProductTypeBySlug(activeFormSlug)
    : undefined

  const [selectedGroup, setSelectedGroup] = useState<
    MaterialCategoryGroup | 'all'
  >('all')

  const totalGrades = materials.reduce((sum, mat) => sum + mat.grades.length, 0)
  const totalOfferings = materials.reduce(
    (sum, mat) =>
      sum +
      mat.grades.reduce((gSum, g) => gSum + g.availableProducts.length, 0),
    0,
  )

  const formFilteredMaterials = activeProductType
    ? getMaterialsOfferingProductType(activeProductType.slug)
    : materials

  const visibleMaterials =
    selectedGroup === 'all'
      ? formFilteredMaterials
      : formFilteredMaterials.filter((mat) => mat.category === selectedGroup)

  const clearFormFilter = () => {
    const next = new URLSearchParams(searchParams)
    next.delete('form')
    setSearchParams(next)
  }

  return (
    <article>
      <Breadcrumbs items={breadcrumbs} />

      <header className="gmh-page-hero">
        <div className="gmh-container gmh-container--wide gmh-page-hero__inner">
          <div className="gmh-page-hero__top">
            <span className="gmh-eyebrow">Global Metal Hub Catalogue</span>
            <h1 className="gmh-h1">Industrial Metals &amp; Alloy Categories</h1>
            <p className="gmh-text-lead">
              Browse our structured 3-level industrial supply catalogue by
              material category, alloy grade, and assigned product form.
            </p>
          </div>

          <div className="gmh-facts-bar" aria-label="Catalogue overview">
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Material Categories</span>
              <span className="gmh-facts-bar__value">{materials.length}</span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Registered Grades</span>
              <span className="gmh-facts-bar__value">{totalGrades}</span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Product Form Types</span>
              <span className="gmh-facts-bar__value">{productTypes.length}</span>
            </div>
            <div className="gmh-facts-bar__item">
              <span className="gmh-facts-bar__label">Grade × Form Offerings</span>
              <span className="gmh-facts-bar__value">{totalOfferings}</span>
            </div>
          </div>
        </div>
      </header>

      {aeoBrief && <AeoQuickAnswer brief={aeoBrief} />}

      <section className="gmh-section" aria-labelledby="materials-grid-heading">
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head">
            <span className="gmh-eyebrow">Level 1 — Material Categories</span>
            <h2 id="materials-grid-heading" className="gmh-section-head__title">
              {activeProductType
                ? `Materials Supplying ${activeProductType.name}`
                : 'Select a Material Category'}
            </h2>
            <p className="gmh-section-head__lead">
              {activeProductType
                ? `Showing ${formFilteredMaterials.length} material categories that include grades available in ${activeProductType.name.toLowerCase()}. Open a material and grade to view form specifications.`
                : 'Filter by alloy family or open any category to explore available grades and product forms.'}
            </p>
          </div>

          {activeProductType && (
            <div
              className="gmh-cluster"
              style={{ marginBottom: 'var(--space-5)' }}
            >
              <span className="gmh-badge gmh-badge--gold">
                Product Form Filter: {activeProductType.name}
              </span>
              <button
                type="button"
                className="gmh-btn gmh-btn--ghost gmh-btn--sm"
                onClick={clearFormFilter}
              >
                <X size={14} aria-hidden="true" />
                <span>Clear Form Filter</span>
              </button>
            </div>
          )}

          <div
            className="gmh-filter-bar"
            role="group"
            aria-label="Filter material categories by alloy family"
          >
            <button
              type="button"
              className={`gmh-filter-btn${selectedGroup === 'all' ? ' is-active' : ''}`}
              aria-pressed={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
            >
              All Categories ({formFilteredMaterials.length})
            </button>
            {MATERIAL_CATEGORIES.map((group) => {
              const count = formFilteredMaterials.filter(
                (m) => m.category === group,
              ).length
              if (count === 0) return null
              const isSelected = selectedGroup === group
              return (
                <button
                  key={group}
                  type="button"
                  className={`gmh-filter-btn${isSelected ? ' is-active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedGroup(group)}
                >
                  {navConfig.productsMenu.materialGroupLabels[group]} ({count})
                </button>
              )
            })}
          </div>

          <div className="gmh-grid gmh-grid--cols-3">
            {visibleMaterials.map((material) => (
              <MaterialCard
                key={material.id}
                material={material}
                groupLabel={
                  navConfig.productsMenu.materialGroupLabels[material.category]
                }
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="product-forms-index"
        className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
        aria-labelledby="products-forms-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head">
            <span className="gmh-eyebrow">Browse by Product Form</span>
            <h2 id="products-forms-heading" className="gmh-section-head__title">
              All {productTypes.length} Industrial Product Forms
            </h2>
            <p className="gmh-section-head__lead">
              Select any tubular, flat-rolled, bar, wire, piping component, or
              structural form to filter the material categories supplying it.
            </p>
          </div>

          <div className="gmh-grid gmh-grid--cols-3">
            {productTypes.map((productType) => (
              <ProductTypeCard
                key={productType.id}
                productType={productType}
                gradeCount={productTypeCounts.get(productType.id) ?? 0}
              />
            ))}
          </div>
        </div>
      </section>

      <TechnicalFaqSection
        headingId="products-index-faqs-heading"
        subjectName="Global Metal Hub Product Catalogue"
        faqs={pageFaqs}
      />

      <EnquiryCTA
        subjectContext="Industrial Metals & Alloys Supply"
        title="Need a Specific Grade, Size, or Export Quotation?"
      />
    </article>
  )
}
