import { ArrowRight, BookOpen, Calculator, CheckCircle2, Scale } from 'lucide-react'
import { Link } from 'react-router'
import { EnquiryCTA } from '../components/catalog/EnquiryCTA.tsx'
import { CorporatePageHero } from '../components/corporate/CorporatePageHero.tsx'
import { FaqAccordion } from '../components/corporate/FaqAccordion.tsx'
import { AeoQuickAnswer } from '../components/technical/AeoQuickAnswer.tsx'
import {
  buildMaterialUrl,
  getAllMaterials,
  getGradeById,
  PRODUCTS_ROOT_PATH,
} from '../lib/catalog/queries.ts'
import { technicalResourcesData } from '../lib/corporate/index.ts'
import { getCorporateAeoBrief } from '../lib/seo/aeo.ts'

export function TechnicalResourcesPage() {
  const materials = getAllMaterials()
  const aeoBrief = getCorporateAeoBrief('/technical-resources')

  const resolvedComparisons = technicalResourcesData.gradeComparisons
    .map((group) => ({
      ...group,
      grades: group.gradeIds
        .map((id) => getGradeById(id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    }))
    .filter((group) => group.grades.length > 0)

  const publishedArticles = technicalResourcesData.articles.items

  return (
    <article>
      <CorporatePageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Technical Resources' },
        ]}
        eyebrow={technicalResourcesData.eyebrow}
        title={technicalResourcesData.heading}
        lead={technicalResourcesData.lead}
        primaryCta={{
          label: 'Explore Full Product Catalogue',
          to: PRODUCTS_ROOT_PATH,
          variant: 'primary',
        }}
        secondaryCta={{
          label: 'Quality & Certifications',
          to: '/quality',
        }}
        visual={{
          src: '/images/products/tubular.svg',
          alt: 'Technical industrial piping, heat-exchanger tube, and alloy specification reference',
          captionLeft: 'Material References, Standards & FAQs',
          captionRight: 'ENGINEERING HUB',
        }}
      />

      {aeoBrief && <AeoQuickAnswer brief={aeoBrief} />}

      {/* 1. MATERIAL INFORMATION DIRECTORY */}
      <section
        id="material-information"
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-labelledby="tech-materials-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">01 · Material Information</span>
              <h2
                id="tech-materials-heading"
                className="gmh-section-head__title"
              >
                Material Family Reference Directory
              </h2>
              <p className="gmh-section-head__lead">
                Open any material category to inspect its grades, assigned
                product forms, applications, and documentation notes.
              </p>
            </div>
            <Link to={PRODUCTS_ROOT_PATH} className="gmh-link gmh-link--arrow">
              <span>Browse All {materials.length} Categories</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="gmh-grid gmh-grid--cols-4 gmh-grid--tight">
            {materials.map((mat) => (
              <Link
                key={mat.id}
                to={buildMaterialUrl(mat.slug)}
                className="gmh-card gmh-card--interactive gmh-card--compact"
              >
                <div className="gmh-card__header">
                  <h3 className="gmh-h4">{mat.name}</h3>
                  <span className="gmh-badge gmh-badge--spec">
                    {mat.grades.length}
                  </span>
                </div>
                <p className="gmh-text-xs">{mat.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. GRADE COMPARISONS (Strictly Data-Driven from Central Database) */}
      <section
        id="grade-comparisons"
        className="gmh-section"
        aria-labelledby="tech-compare-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head">
            <span className="gmh-eyebrow">02 · Grade Comparisons</span>
            <h2 id="tech-compare-heading" className="gmh-section-head__title">
              Common Industrial Grade Selection Pathways
            </h2>
            <p className="gmh-section-head__lead">
              Compare closely related alloy grades side by side using their
              verified catalogue profiles and assigned product forms.
            </p>
          </div>

          <div className="gmh-grid gmh-grid--cols-2">
            {resolvedComparisons.map((group) => (
              <div key={group.id} className="gmh-compare-card">
                <div>
                  <h3 className="gmh-h3">{group.title}</h3>
                  <p
                    className="gmh-text-sm"
                    style={{ marginTop: 'var(--space-2)' }}
                  >
                    {group.summary}
                  </p>
                </div>

                <div className="gmh-compare-grades">
                  {group.grades.map(({ material, grade, href }) => (
                    <Link
                      key={grade.id}
                      to={href}
                      className="gmh-compare-grade-tile"
                    >
                      <span className="gmh-text-xs">{material.name}</span>
                      <strong
                        style={{
                          fontFamily: 'var(--font-display)',
                          color: 'var(--color-text-heading)',
                        }}
                      >
                        {grade.name}
                      </strong>
                      <span className="gmh-text-xs">
                        {grade.availableProducts.length}{' '}
                        {grade.availableProducts.length === 1
                          ? 'assigned product form'
                          : 'assigned product forms'}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERNATIONAL MATERIAL STANDARDS */}
      <section
        id="international-standards"
        className="gmh-section gmh-section--gold-soft"
        aria-labelledby="tech-standards-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">
                03 · International Material Standards
              </span>
              <h2
                id="tech-standards-heading"
                className="gmh-section-head__title"
              >
                Global Industrial Specification Systems
              </h2>
              <p className="gmh-section-head__lead">
                Standard designations vary by material grade and product form.
                Individual grade and product pages publish only audited standard
                tables.
              </p>
            </div>
            <Link to="/quality" className="gmh-link gmh-link--arrow">
              <span>Quality &amp; Documentation</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="gmh-grid gmh-grid--cols-4">
            {technicalResourcesData.standardsOverview.map((std) => (
              <div key={std.code} className="gmh-card gmh-card--compact">
                <h3
                  className="gmh-h4"
                  style={{ marginBottom: 'var(--space-2)' }}
                >
                  {std.code}
                </h3>
                <p className="gmh-text-sm">{std.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 & 5. PIPE SCHEDULES/DIMENSIONS & WEIGHT CALCULATION REFERENCES */}
      <section
        id="dimensions-and-weight"
        className="gmh-section"
        aria-labelledby="tech-dim-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-grid gmh-grid--split">
            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">
                04 · Pipe Schedules &amp; Dimensions
              </span>
              <h2 id="tech-dim-heading" className="gmh-h2">
                {technicalResourcesData.pipeDimensionsGuidance.heading}
              </h2>
              <p className="gmh-text-sm">
                {technicalResourcesData.pipeDimensionsGuidance.summary}
              </p>
              <ul className="gmh-bullet-list">
                {technicalResourcesData.pipeDimensionsGuidance.keyParameters.map(
                  (param) => (
                    <li key={param} className="gmh-bullet-list__item">
                      <CheckCircle2
                        className="gmh-bullet-list__icon"
                        aria-hidden="true"
                      />
                      <span>{param}</span>
                    </li>
                  ),
                )}
              </ul>
              <div className="gmh-cluster">
                <Link
                  to={`${PRODUCTS_ROOT_PATH}?form=pipes`}
                  className="gmh-btn gmh-btn--secondary gmh-btn--sm"
                >
                  Browse Materials Supplying Pipes
                </Link>
                <Link
                  to={`${PRODUCTS_ROOT_PATH}?form=tubes`}
                  className="gmh-btn gmh-btn--ghost gmh-btn--sm"
                >
                  Browse Materials Supplying Tubes
                </Link>
              </div>
            </div>

            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">
                05 · Weight Calculation References
              </span>
              <h2 className="gmh-h2">
                {technicalResourcesData.weightCalculationGuidance.heading}
              </h2>
              <p className="gmh-text-sm">
                {technicalResourcesData.weightCalculationGuidance.summary}
              </p>

              <div className="gmh-table-wrap">
                <table className="gmh-table gmh-table--specs gmh-table--striped">
                  <caption>
                    Required Inputs for Theoretical Dispatch Weight Estimation
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Product Form Family</th>
                      <th scope="col">Required Dimensional Inputs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {technicalResourcesData.weightCalculationGuidance.formInputs.map(
                      (row) => (
                        <tr key={row.form}>
                          <th scope="row">{row.form}</th>
                          <td>{row.inputs}</td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>

              <div className="gmh-cluster">
                <Link
                  to="/calculators"
                  className="gmh-btn gmh-btn--primary gmh-btn--sm"
                >
                  <Calculator size={14} aria-hidden="true" />
                  <span>Open Metal Weight Calculators</span>
                </Link>
                <Link
                  to="/request-a-quote?topic=Weight%20%26%20Tonnage%20Estimate"
                  className="gmh-btn gmh-btn--secondary gmh-btn--sm"
                >
                  <Scale size={14} aria-hidden="true" />
                  <span>Request Calculated BOQ Weight</span>
                </Link>
                <Link
                  to="/coating-and-surface-treatments"
                  className="gmh-btn gmh-btn--ghost gmh-btn--sm"
                >
                  Coating &amp; Surface Treatments
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TECHNICAL ARTICLES & GUIDES (BLOG HUB) */}
      <section
        id="technical-articles"
        className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
        aria-labelledby="tech-blog-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack">
          <div className="gmh-section-head" style={{ marginBottom: 0 }}>
            <span className="gmh-eyebrow">
              06 · Technical Articles &amp; Guides
            </span>
            <h2 id="tech-blog-heading" className="gmh-section-head__title">
              Engineering Articles &amp; Metallurgy Guides
            </h2>
          </div>

          {publishedArticles.length > 0 ? (
            <div className="gmh-grid gmh-grid--cols-3">
              {publishedArticles.map((article) => (
                <article
                  key={article.id}
                  className="gmh-card gmh-card--compact"
                >
                  <span className="gmh-badge gmh-badge--neutral">
                    {article.category}
                  </span>
                  <h3
                    className="gmh-card__title"
                    style={{ marginTop: 'var(--space-3)' }}
                  >
                    {article.title}
                  </h3>
                  <p className="gmh-card__body">{article.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="gmh-spec-notice" role="status">
              <BookOpen className="gmh-spec-notice__icon" aria-hidden="true" />
              <div className="gmh-spec-notice__body">
                <p className="gmh-spec-notice__title">
                  Verified Technical Articles &amp; Guides — Editorial Hub Ready
                </p>
                <p className="gmh-spec-notice__text">
                  Global Metal Hub publishes only reviewed technical articles
                  backed by verified metallurgical data. Use the material
                  directory and grade comparison pathways above to explore
                  active specifications, or request a grade-specific technical
                  datasheet directly from our team.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED TECHNICAL QUESTIONS */}
      <section
        id="technical-faq"
        className="gmh-section"
        aria-labelledby="tech-faq-heading"
      >
        <div className="gmh-container gmh-container--narrow">
          <div className="gmh-section-head">
            <span className="gmh-eyebrow">
              07 · Frequently Asked Questions
            </span>
            <h2 id="tech-faq-heading" className="gmh-section-head__title">
              Technical &amp; Procurement FAQs
            </h2>
          </div>

          <FaqAccordion items={technicalResourcesData.faqs} />
        </div>
      </section>

      <EnquiryCTA
        subjectContext="Technical Datasheet or Material Selection Enquiry"
        title="Need Help Selecting the Right Alloy Grade or Standard?"
        description="Send your service environment, target standard, and product form details to our commercial desk."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo="/request-a-quote"
        variant="navy"
      />
    </article>
  )
}
