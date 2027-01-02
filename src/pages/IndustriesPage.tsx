import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { EnquiryCTA } from '../components/catalog/EnquiryCTA.tsx'
import { CorporatePageHero } from '../components/corporate/CorporatePageHero.tsx'
import { AeoQuickAnswer } from '../components/technical/AeoQuickAnswer.tsx'
import { TechnicalFaqSection } from '../components/technical/TechnicalFaqSection.tsx'
import { EDITORIAL_PHOTOS } from '../lib/catalog/media.ts'
import {
  buildGradeUrl,
  buildMaterialUrl,
  getAllMaterials,
  PRODUCTS_ROOT_PATH,
} from '../lib/catalog/queries.ts'
import { industriesPageData } from '../lib/corporate/index.ts'
import { CORPORATE_AEO_FAQS, getCorporateAeoBrief } from '../lib/seo/aeo.ts'
import type { MaterialCategory, MaterialGrade } from '../types/catalog.ts'

export function IndustriesPage() {
  const materials = getAllMaterials()
  const aeoBrief = getCorporateAeoBrief('/industries')
  const pageFaqs = CORPORATE_AEO_FAQS['/industries'] ?? []

  const resolvedSectors = industriesPageData.sectors.map((sector) => {
    const keySet = new Set(sector.catalogIndustryKeys)
    const matchedMaterials = new Map<string, MaterialCategory>()
    const matchedGrades: {
      material: MaterialCategory
      grade: MaterialGrade
    }[] = []

    for (const mat of materials) {
      for (const grade of mat.grades) {
        if (grade.industries.some((ind) => keySet.has(ind))) {
          matchedMaterials.set(mat.id, mat)
          matchedGrades.push({ material: mat, grade })
        }
      }
    }

    return {
      ...sector,
      materials: [...matchedMaterials.values()],
      grades: matchedGrades,
    }
  })

  return (
    <article>
      <CorporatePageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Industries' },
        ]}
        eyebrow={industriesPageData.eyebrow}
        title={industriesPageData.heading}
        lead={industriesPageData.lead}
        primaryCta={{
          label: 'Explore Product Catalogue',
          to: PRODUCTS_ROOT_PATH,
          variant: 'primary',
        }}
        secondaryCta={{
          label: 'Request a Quote',
          to: '/request-a-quote',
        }}
        visual={{
          src: EDITORIAL_PHOTOS.industriesPetrochemical.src,
          alt: EDITORIAL_PHOTOS.industriesPetrochemical.alt,
          captionLeft: 'Multi-Sector Industrial Alloy Coverage',
          captionRight: `${resolvedSectors.length} SECTORS`,
          width: EDITORIAL_PHOTOS.industriesPetrochemical.width,
          height: EDITORIAL_PHOTOS.industriesPetrochemical.height,
        }}
      />

      {aeoBrief && <AeoQuickAnswer brief={aeoBrief} />}

      <section
        className="gmh-section gmh-section--grey gmh-section--bordered-bottom"
        aria-labelledby="industries-list-heading"
      >
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className="gmh-section-head" style={{ marginBottom: 0 }}>
            <span className="gmh-eyebrow">Catalogue-Backed Sector Mapping</span>
            <h2
              id="industries-list-heading"
              className="gmh-section-head__title"
            >
              Industrial Sectors &amp; Supported Materials
            </h2>
            <p className="gmh-section-head__lead">
              {industriesPageData.introNote}
            </p>
          </div>

          <div className="gmh-grid gmh-grid--cols-2">
            {resolvedSectors.map((sector) => (
              <section
                key={sector.id}
                id={sector.id}
                className="gmh-industry-sector"
                aria-labelledby={`sector-${sector.id}`}
              >
                <div className="gmh-industry-sector__head">
                  <h3 id={`sector-${sector.id}`} className="gmh-h3">
                    {sector.name}
                  </h3>
                  <span className="gmh-badge gmh-badge--neutral">
                    {sector.materials.length}{' '}
                    {sector.materials.length === 1 ? 'Material' : 'Materials'} ·{' '}
                    {sector.grades.length}{' '}
                    {sector.grades.length === 1 ? 'Grade' : 'Grades'}
                  </span>
                </div>

                <p className="gmh-text-sm">{sector.summary}</p>
                <p className="gmh-text-xs">{sector.materialRequirementsNote}</p>

                {sector.materials.length > 0 && (
                  <div className="gmh-industry-sector__meta">
                    <div>
                      <span className="gmh-industry-sector__label">
                        Relevant Material Categories
                      </span>
                      <div className="gmh-tag-list">
                        {sector.materials.map((mat) => (
                          <Link
                            key={`${sector.id}-${mat.id}`}
                            to={buildMaterialUrl(mat.slug)}
                            className="gmh-mat-grade-chip"
                          >
                            {mat.name}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="gmh-industry-sector__label">
                        Representative Grades in Catalogue
                      </span>
                      <div className="gmh-tag-list">
                        {sector.grades.slice(0, 6).map(({ material, grade }) => (
                          <Link
                            key={`${sector.id}-${grade.id}`}
                            to={buildGradeUrl(material.slug, grade.slug)}
                            className="gmh-badge gmh-badge--spec"
                            style={{ textDecoration: 'none' }}
                          >
                            {grade.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ marginTop: 'auto', paddingTop: 'var(--space-2)' }}>
                  <Link
                    to={`/request-a-quote?topic=${encodeURIComponent(sector.name)}`}
                    className="gmh-link gmh-link--arrow"
                  >
                    <span>Enquire for {sector.name} Materials</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <TechnicalFaqSection
        headingId="industries-faqs-heading"
        subjectName="Industrial Sectors & Alloy Selection"
        faqs={pageFaqs}
      />

      <EnquiryCTA
        subjectContext="Sector-Specific Industrial Metal Supply"
        title="Sourcing Alloys for Your Industrial Sector?"
        description="Send us your project bill of materials, required grades, and applicable standards for a tailored quotation."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo="/request-a-quote"
        variant="navy"
      />
    </article>
  )
}
