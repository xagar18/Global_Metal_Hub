import { ArrowLeft, ArrowRight, Layers } from 'lucide-react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { CalculatorWorkspace } from '../components/calculators/CalculatorWorkspace.tsx'
import { Breadcrumbs } from '../components/catalog/Breadcrumbs.tsx'
import { EnquiryCTA } from '../components/catalog/EnquiryCTA.tsx'
import { AeoQuickAnswer } from '../components/technical/AeoQuickAnswer.tsx'
import { TechnicalFaqSection } from '../components/technical/TechnicalFaqSection.tsx'
import {
  buildCalculatorUrl,
  CALCULATORS_ROOT_PATH,
  getAllCalculators,
  getCalculatorBySlug,
  getRelatedCalculators,
} from '../lib/calculators/registry.ts'
import { getProductFormPhoto } from '../lib/catalog/media.ts'
import {
  getProductTypeById,
  PRODUCTS_ROOT_PATH,
} from '../lib/catalog/queries.ts'
import { buildCalculatorAeoBrief } from '../lib/seo/aeo.ts'
import { NotFoundPage } from './NotFoundPage.tsx'

export function CalculatorDetailPage() {
  const { calculatorSlug } = useParams<{ calculatorSlug: string }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const calculator = calculatorSlug
    ? getCalculatorBySlug(calculatorSlug)
    : undefined

  if (!calculator) {
    return <NotFoundPage />
  }

  const allCalculators = getAllCalculators()
  const relatedCalculators = getRelatedCalculators(calculator.slug, 4)
  const productType = getProductTypeById(calculator.productTypeId)
  const prefillMaterial = searchParams.get('material')
  const prefillGrade = searchParams.get('grade')
  const aeoBrief = buildCalculatorAeoBrief(calculator)

  return (
    <article>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Calculators', href: CALCULATORS_ROOT_PATH },
          { label: calculator.shortTitle },
        ]}
      />

      {/* COMPACT FOCUSED CALCULATOR HERO (Keeps calculator immediately above the fold) */}
      <header className="gmh-page-hero gmh-calc-hero--compact">
        <div className="gmh-container gmh-container--wide gmh-calc-hero--compact__inner">
          <div className="gmh-calc-hero--compact__copy">
            <div className="gmh-cluster">
              <span className="gmh-eyebrow">
                {calculator.categoryLabel} Calculator
              </span>
              <span className="gmh-badge gmh-badge--spec">
                {calculator.formulaBadge}
              </span>
            </div>
            <h1 className="gmh-h2" style={{ color: 'var(--color-text-inverse)' }}>
              {calculator.title}
            </h1>
            <p className="gmh-text-sm gmh-calc-hero--compact__lead">
              {calculator.tagline}
            </p>
          </div>
        </div>
      </header>

      {/* FOCUSED CALCULATOR WORKSPACE SECTION */}
      <section
        className="gmh-section gmh-section--sm gmh-section--grey gmh-section--bordered-bottom gmh-calc-workspace-band"
        aria-label={`${calculator.title} interactive workspace`}
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--md">
          {/* Compact Switcher Toolbar */}
          <div className="gmh-calc-toolbar">
            <Link
              to={CALCULATORS_ROOT_PATH}
              className="gmh-btn gmh-btn--ghost gmh-btn--sm"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>All {allCalculators.length} Calculators</span>
            </Link>

            <div className="gmh-calc-toolbar__switcher">
              <label
                htmlFor="gmh-calc-quick-switch"
                className="gmh-text-xs"
                style={{ fontWeight: 600, color: 'var(--color-text-heading)' }}
              >
                Switch Calculator:
              </label>
              <select
                id="gmh-calc-quick-switch"
                className="gmh-select gmh-calc-toolbar__select"
                value={calculator.slug}
                onChange={(e) => {
                  const nextSlug = e.target.value
                  if (nextSlug && nextSlug !== calculator.slug) {
                    navigate(buildCalculatorUrl(nextSlug))
                  }
                }}
              >
                {allCalculators.map((item) => (
                  <option key={item.id} value={item.slug}>
                    {`${item.categoryLabel} — ${item.shortTitle}`}
                  </option>
                ))}
              </select>

              {productType && (
                <Link
                  to={`${PRODUCTS_ROOT_PATH}?form=${encodeURIComponent(productType.slug)}`}
                  className="gmh-btn gmh-btn--outline gmh-btn--sm"
                >
                  <Layers size={14} aria-hidden="true" />
                  <span>Browse Supplied {productType.name}</span>
                </Link>
              )}
            </div>
          </div>

          {/* Live Product-Specific Calculator Form + Result Panel */}
          <CalculatorWorkspace
            key={`${calculator.id}|${prefillMaterial ?? ''}|${prefillGrade ?? ''}`}
            calculator={calculator}
            prefillMaterialSlug={prefillMaterial}
            prefillGradeSlug={prefillGrade}
          />
        </div>
      </section>

      {/* AEO DIRECT FORMULA SUMMARY */}
      <AeoQuickAnswer brief={aeoBrief} />

      {/* RELATED CALCULATORS */}
      <section
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-labelledby="related-calcs-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">More Engineering Calculators</span>
              <h2 id="related-calcs-heading" className="gmh-section-head__title">
                Switch to Another Product Calculator
              </h2>
            </div>
            <Link
              to={CALCULATORS_ROOT_PATH}
              className="gmh-link gmh-link--arrow"
            >
              <span>View All {allCalculators.length} Calculators</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="gmh-grid gmh-grid--cols-4 gmh-grid--tight">
            {relatedCalculators.map((rel) => {
              const photo = getProductFormPhoto(rel.productTypeId)
              return (
                <Link
                  key={rel.id}
                  to={buildCalculatorUrl(rel.slug)}
                  className="gmh-calc-dir-card"
                >
                  <div className="gmh-calc-dir-card__media">
                    <img
                      src={photo.src}
                      alt={`${rel.shortTitle} — ${photo.alt}`}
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
                        {rel.categoryLabel}
                      </span>
                    </div>
                    <h3 className="gmh-calc-dir-card__title">
                      {rel.shortTitle}
                    </h3>
                    <p className="gmh-calc-dir-card__desc">
                      {rel.cardDescription}
                    </p>
                    <div className="gmh-calc-dir-card__footer">
                      <span>Open Calculator</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <TechnicalFaqSection
        headingId="calculator-detail-faqs-heading"
        subjectName={calculator.title}
        faqs={calculator.faqs}
      />

      <EnquiryCTA
        subjectContext={`${productType?.name ?? calculator.shortTitle} Quotation`}
        title={`Ready to Source ${productType?.name ?? 'Industrial Metals'}?`}
        description="Send your alloy grade, dimensions, schedule, and quantity directly to our Mumbai trade desk for competitive domestic or export pricing."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo={`/request-a-quote?form=${encodeURIComponent(calculator.productTypeSlug)}`}
        variant="navy"
      />
    </article>
  )
}
