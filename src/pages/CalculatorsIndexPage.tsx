import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Scale,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { EnquiryCTA } from '../components/catalog/EnquiryCTA.tsx'
import { CorporatePageHero } from '../components/corporate/CorporatePageHero.tsx'
import { AeoQuickAnswer } from '../components/technical/AeoQuickAnswer.tsx'
import { TechnicalFaqSection } from '../components/technical/TechnicalFaqSection.tsx'
import {
  buildCalculatorUrl,
  CALCULATOR_CATEGORY_LABELS,
  getAllCalculators,
} from '../lib/calculators/registry.ts'
import {
  EDITORIAL_PHOTOS,
  getProductFormPhoto,
} from '../lib/catalog/media.ts'
import {
  getAllMaterials,
  getProductTypeGradeCounts,
  PRODUCTS_ROOT_PATH,
} from '../lib/catalog/queries.ts'
import { CORPORATE_AEO_FAQS, getCorporateAeoBrief } from '../lib/seo/aeo.ts'
import { PRODUCT_TYPE_CATEGORIES } from '../types/catalog.ts'
import type { ProductTypeCategory } from '../types/catalog.ts'

export function CalculatorsIndexPage() {
  const calculators = getAllCalculators()
  const materials = getAllMaterials()
  const productCounts = getProductTypeGradeCounts()
  const aeoBrief = getCorporateAeoBrief('/calculators')
  const pageFaqs = CORPORATE_AEO_FAQS['/calculators'] ?? []

  const [selectedCategory, setSelectedCategory] = useState<
    ProductTypeCategory | 'all'
  >('all')

  const visibleCalculators =
    selectedCategory === 'all'
      ? calculators
      : calculators.filter((c) => c.category === selectedCategory)

  return (
    <article>
      <CorporatePageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Calculators' },
        ]}
        eyebrow="Engineering Weight & Sizing Tools"
        title="Industrial Metal Weight Calculators"
        lead="Choose a product-specific calculator built around the exact inputs, units, and documented formulas for pipes, tubes, sheets, plates, coils, bars, wire, circles, rings, structural sections, elbows, and flanges."
        primaryCta={{
          label: 'Open Pipe Calculator',
          to: buildCalculatorUrl('pipe'),
        }}
        secondaryCta={{
          label: 'Open Sheet Calculator',
          to: buildCalculatorUrl('sheet'),
        }}
        visual={{
          src: EDITORIAL_PHOTOS.qualityInspection.src,
          alt: EDITORIAL_PHOTOS.qualityInspection.alt,
          captionLeft: 'Verified Alloy Densities & Documented Formulas',
          captionRight: `${calculators.length} CALCULATORS`,
          width: EDITORIAL_PHOTOS.qualityInspection.width,
          height: EDITORIAL_PHOTOS.qualityInspection.height,
        }}
        facts={[
          { label: 'Product Calculators', value: `${calculators.length} Dedicated Forms` },
          { label: 'Supported Materials', value: `${materials.length} Alloy Families` },
          { label: 'Verified Densities', value: '41 Grades + Custom' },
          { label: 'Aluminium Policy', value: 'Hindalco TDS Flagged' },
        ]}
      />

      {aeoBrief && <AeoQuickAnswer brief={aeoBrief} />}

      {/* 1. UNCLUTTERED CALCULATOR DIRECTORY */}
      <section
        id="calculator-directory"
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-labelledby="calc-directory-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">Select a Product Calculator</span>
              <h2 id="calc-directory-heading" className="gmh-section-head__title">
                Dedicated Calculators for Every Supplied Product Form
              </h2>
              <p className="gmh-section-head__lead">
                Each calculator opens its own focused form tailored to that
                product&apos;s geometry—never forcing pipes, coils, hex bars,
                and flanges into one generic layout.
              </p>
            </div>
            <Link to={PRODUCTS_ROOT_PATH} className="gmh-link gmh-link--arrow">
              <span>Browse Full Metal Catalogue</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div
            className="gmh-filter-bar"
            role="group"
            aria-label="Filter calculators by product form category"
          >
            <button
              type="button"
              className={`gmh-filter-btn${selectedCategory === 'all' ? ' is-active' : ''}`}
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
            >
              All Calculators ({calculators.length})
            </button>
            {PRODUCT_TYPE_CATEGORIES.map((category) => {
              const count = calculators.filter(
                (c) => c.category === category,
              ).length
              if (count === 0) return null
              const isSelected = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  className={`gmh-filter-btn${isSelected ? ' is-active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                >
                  {CALCULATOR_CATEGORY_LABELS[category]} ({count})
                </button>
              )
            })}
          </div>

          <div className="gmh-grid gmh-grid--cols-3">
            {visibleCalculators.map((calc) => {
              const gradeCount = productCounts.get(calc.productTypeId) ?? 0
              const photo = getProductFormPhoto(calc.productTypeId)

              return (
                <Link
                  key={calc.id}
                  to={buildCalculatorUrl(calc.slug)}
                  className="gmh-calc-dir-card"
                >
                  <div className="gmh-calc-dir-card__media">
                    <img
                      src={photo.src}
                      alt={`${calc.title} — ${photo.alt}`}
                      width={photo.width}
                      height={photo.height}
                      className="gmh-calc-dir-card__img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="gmh-calc-dir-card__body">
                    <div className="gmh-calc-dir-card__top">
                      <span className="gmh-badge gmh-badge--gold">
                        {calc.categoryLabel}
                      </span>
                      <span className="gmh-badge gmh-badge--spec">
                        {calc.formulaBadge}
                      </span>
                    </div>

                    <div>
                      <h3 className="gmh-calc-dir-card__title">{calc.title}</h3>
                      <p
                        className="gmh-calc-dir-card__desc"
                        style={{ marginTop: 'var(--space-2)' }}
                      >
                        {calc.cardDescription}
                      </p>
                    </div>

                    <div
                      className="gmh-calc-dir-card__inputs"
                      aria-label="Calculator inputs"
                    >
                      {calc.keyInputs.map((input) => (
                        <span key={input} className="gmh-calc-dir-card__pill">
                          {input}
                        </span>
                      ))}
                    </div>

                    {calc.hasApproximationNote &&
                      calc.approximationShortNote && (
                        <div className="gmh-calc-dir-card__note">
                          <AlertTriangle size={14} aria-hidden="true" />
                          <span>{calc.approximationShortNote}</span>
                        </div>
                      )}

                    <div className="gmh-calc-dir-card__footer">
                      <span>
                        Open {calc.shortTitle} · {gradeCount} grades
                      </span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 2. VERIFIED DENSITIES, FORMULAS & TRANSPARENT CONFIRMATION SCOPE */}
      <section
        id="methodology"
        className="gmh-section"
        aria-labelledby="calc-methodology-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-section-head" style={{ marginBottom: 0 }}>
            <span className="gmh-eyebrow">Formula Accuracy &amp; Transparency</span>
            <h2 id="calc-methodology-heading" className="gmh-section-head__title">
              How Densities, Tolerances &amp; Assumptions Are Handled
            </h2>
            <p className="gmh-section-head__lead">
              Every calculator shows its exact formula, live calculation trace,
              and any simplifying geometric assumptions so you always know what
              is verified versus what should be confirmed against a mill table
              or datasheet.
            </p>
          </div>

          <div className="gmh-grid gmh-grid--cols-3">
            <div className="gmh-mat-tech-card">
              <div className="gmh-mat-tech-card__head">
                <h3 className="gmh-h4">41 Verified Reference Densities</h3>
                <CheckCircle2
                  className="gmh-mat-tech-card__icon"
                  aria-hidden="true"
                />
              </div>
              <p className="gmh-text-sm">
                Stainless steel, duplex, super duplex, carbon steel, alloy
                steel, brass, copper, nickel alloys, Inconel, Hastelloy, Monel,
                Incoloy, and titanium grades automatically load verified room-temperature
                densities directly from Global Metal Hub&apos;s central
                technical database.
              </p>
            </div>

            <div className="gmh-mat-tech-card">
              <div className="gmh-mat-tech-card__head">
                <h3 className="gmh-h4">Aluminium (Hindalco TDS Policy)</h3>
                <AlertTriangle
                  className="gmh-mat-tech-card__icon"
                  aria-hidden="true"
                />
              </div>
              <p className="gmh-text-sm">
                Global Metal Hub uses official Hindalco documentation
                exclusively for Aluminium. Because Hindalco does not publish
                alloy-specific numerical density tables online, selecting any
                Aluminium grade displays geometry immediately and prompts for
                your Hindalco TDS density (or an explicitly flagged 2.70 g/cm³
                indicative estimate).
              </p>
            </div>

            <div className="gmh-mat-tech-card">
              <div className="gmh-mat-tech-card__head">
                <h3 className="gmh-h4">Flagged Standard-Table Exceptions</h3>
                <Scale
                  className="gmh-mat-tech-card__icon"
                  aria-hidden="true"
                />
              </div>
              <p className="gmh-text-sm">
                Where real products diverge from pure nominal geometry—such as
                structural section root fillets, square/rectangular tube corner
                radii, tight-wound coil packing factors, hubbed forged ASME
                B16.5 flanges, or ASME B16.9 tees/reducers—the calculator flags
                the assumption explicitly instead of presenting guesses as
                authoritative.
              </p>
            </div>
          </div>
        </div>
      </section>

      <TechnicalFaqSection
        headingId="calculators-index-faqs-heading"
        subjectName="Global Metal Hub Metal Weight Calculators"
        faqs={pageFaqs}
      />

      <EnquiryCTA
        subjectContext="BOQ Weight Estimation & Industrial Metal Quotation"
        title="Need Confirmed Tonnage for a Multi-Line BOQ or Forged Piping Package?"
        description="Send your schedule, grade, and dimensional bill of materials directly to our Mumbai sales and export desk for verified dispatch weights and pricing."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo="/request-a-quote"
        variant="navy"
      />
    </article>
  )
}
