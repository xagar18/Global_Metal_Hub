import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Globe2,
  Layers,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { GradeCard } from '../components/catalog/GradeCard.tsx'
import { MaterialCard } from '../components/catalog/MaterialCard.tsx'
import { ProductTypeCard } from '../components/catalog/ProductTypeCard.tsx'
import { TechnicalFaqSection } from '../components/technical/TechnicalFaqSection.tsx'
import { getNavigationConfig } from '../lib/catalog/navigation.ts'
import {
  getAllMaterials,
  getAllProductTypes,
  getHomepageFeaturedGrades,
  getIndustrySummary,
  getProductTypeGradeCounts,
  getSiteConfig,
  PRODUCTS_ROOT_PATH,
} from '../lib/catalog/queries.ts'
import { HOME_AEO_FAQS } from '../lib/seo/aeo.ts'
import { MATERIAL_CATEGORIES } from '../types/catalog.ts'
import type { MaterialCategoryGroup } from '../types/catalog.ts'

const COMPANY_SUPPLY_FOCUS = [
  'Diverse multi-alloy material sourcing across ferrous and non-ferrous families',
  'Structured coverage spanning multiple grades and dimensional specifications',
  'Broad industrial product availability in tubular, flat-rolled, bar, and piping forms',
  'Coordinated domestic and international export supply',
  'Responsive, specification-focused B2B enquiry handling',
] as const

const VALUE_PILLARS = [
  {
    index: '01',
    title: 'Broad Material Portfolio',
    description:
      'Access stainless steels, duplex and super duplex alloys, carbon and alloy steels, aluminium, brass, copper, nickel superalloys, and titanium through one unified supply desk.',
  },
  {
    index: '02',
    title: 'Multiple Grades & Product Forms',
    description:
      'Grades are organized cleanly with their assigned pipes, tubes, plates, sheets, coils, bars, wire, fittings, flanges, circles, rings, and structural sections.',
  },
  {
    index: '03',
    title: 'Sourcing Flexibility',
    description:
      'As an industrial metal supplier, stockist, and exporter, we coordinate stock and mill-sourced supply aligned to project bills of materials and schedule priorities.',
  },
  {
    index: '04',
    title: 'Technical Product Understanding',
    description:
      'Our team works directly with grade designations, international standard references, and dimensional requirements to keep quotations accurate from the first review.',
  },
  {
    index: '05',
    title: 'Domestic & International Supply',
    description:
      'Structured commercial handling supports both domestic industrial deliveries and export consignments with export-ready packing coordination.',
  },
  {
    index: '06',
    title: 'Enquiry-Focused Support',
    description:
      'Dedicated sales desk attention for single-grade orders or multi-line EPC material packages with transparent commercial communication.',
  },
] as const

const QUALITY_DOCUMENTATION_ITEMS = [
  {
    icon: FileCheck2,
    title: 'Material Test Certificates (MTC)',
    description:
      'Mill test documentation coordinated per heat and lot against project specification requirements.',
  },
  {
    icon: ClipboardCheck,
    title: 'Chemical & Mechanical Test Documentation',
    description:
      'Verified chemical analysis and mechanical property test records provided where applicable to the ordered grade.',
  },
  {
    icon: Layers,
    title: 'Applicable International Standards',
    description:
      'Supply aligned to specified ASTM, ASME, EN, DIN, or project-defined material standards upon order confirmation.',
  },
  {
    icon: ShieldCheck,
    title: 'Inspection & Testing Coordination',
    description:
      'Support for buyer-nominated or third-party inspection schedules and supplementary testing where required.',
  },
  {
    icon: Globe2,
    title: 'Product Traceability',
    description:
      'Heat-number marking and lot traceability maintained across dispatch documentation where applicable.',
  },
] as const

const GLOBAL_SUPPLY_CAPABILITIES = [
  {
    title: 'Consolidated Export Packages',
    description:
      'Multi-grade and multi-form industrial orders coordinated into cohesive export consignments.',
  },
  {
    title: 'Export-Grade Packing Coordination',
    description:
      'Seaworthy wooden crates, steel-strapped bundles, and end-capped tubular protection per transit requirements.',
  },
  {
    title: 'International Trade Documentation',
    description:
      'Commercial invoices, packing lists, certificates of origin, and mill test documentation prepared cleanly.',
  },
  {
    title: 'Domestic & Maritime Dispatch',
    description:
      'Flexible logistics coordination supporting regional industrial buyers and international port destinations.',
  },
] as const

export function HomePage() {
  const site = getSiteConfig()
  const navConfig = getNavigationConfig()
  const materials = getAllMaterials()
  const featuredGrades = getHomepageFeaturedGrades(8)
  const productTypes = getAllProductTypes()
  const productTypeCounts = getProductTypeGradeCounts()
  const industries = getIndustrySummary().slice(0, 12)

  const [selectedMaterialGroup, setSelectedMaterialGroup] = useState<
    MaterialCategoryGroup | 'all'
  >('all')

  const totalGrades = materials.reduce((sum, mat) => sum + mat.grades.length, 0)
  const totalOfferings = materials.reduce(
    (sum, mat) =>
      sum +
      mat.grades.reduce((gSum, g) => gSum + g.availableProducts.length, 0),
    0,
  )

  const visibleMaterials =
    selectedMaterialGroup === 'all'
      ? materials
      : materials.filter((mat) => mat.category === selectedMaterialGroup)

  return (
    <>
      {/* 1. FULL-WIDTH INDUSTRIAL HERO SECTION */}
      <section className="gmh-hero" aria-labelledby="gmh-home-hero-title">
        <div className="gmh-hero__bg" aria-hidden="true">
          <img
            src="/images/hero-industrial-metals.svg"
            alt=""
            className="gmh-hero__img"
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
          />
          <div className="gmh-hero__overlay" />
        </div>

        <div className="gmh-container gmh-container--wide gmh-hero__content">
          <div className="gmh-hero__body">
            <span className="gmh-hero__eyebrow">
              International Industrial Metals Supplier &amp; Exporter
            </span>
            <h1 id="gmh-home-hero-title" className="gmh-hero__title">
              Your Global Partner for Industrial Metals &amp; Engineering
              Materials
            </h1>
            <p className="gmh-hero__lead">
              Connecting industries worldwide with a comprehensive range of
              stainless steel, carbon steel, alloy steel, non-ferrous metals and
              specialised industrial materials.
            </p>
            <div className="gmh-hero__actions">
              <Link
                to={PRODUCTS_ROOT_PATH}
                className="gmh-btn gmh-btn--primary gmh-btn--lg"
              >
                <span>Explore Products</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link
                to="/request-a-quote"
                className="gmh-btn gmh-btn--inverse gmh-btn--lg"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Live Data-Driven Catalogue Scope Bar */}
        <div className="gmh-hero__metrics" aria-label="Catalogue coverage">
          <div className="gmh-container gmh-container--wide">
            <div className="gmh-hero__metrics-grid">
              <div className="gmh-hero__metric">
                <span className="gmh-hero__metric-val">{materials.length}</span>
                <span className="gmh-hero__metric-label">
                  Material Categories
                </span>
              </div>
              <div className="gmh-hero__metric">
                <span className="gmh-hero__metric-val">{totalGrades}</span>
                <span className="gmh-hero__metric-label">
                  Industrial Alloy Grades
                </span>
              </div>
              <div className="gmh-hero__metric">
                <span className="gmh-hero__metric-val">
                  {productTypes.length}
                </span>
                <span className="gmh-hero__metric-label">
                  Industrial Product Forms
                </span>
              </div>
              <div className="gmh-hero__metric">
                <span className="gmh-hero__metric-val">{totalOfferings}</span>
                <span className="gmh-hero__metric-label">
                  Grade × Form Configurations
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION SECTION */}
      <section className="gmh-section" aria-labelledby="gmh-intro-heading">
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-intro-grid">
            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">About Global Metal Hub</span>
              <h2 id="gmh-intro-heading" className="gmh-h2">
                Comprehensive Industrial Metal Supply Solutions
              </h2>
              <div className="gmh-prose">
                <p>
                  <strong>Global Metal Hub</strong> operates as a dedicated B2B
                  industrial metal supplier, stockist, and exporter serving
                  engineering, fabrication, EPC, and industrial procurement
                  requirements across ferrous and non-ferrous alloys.
                </p>
                <p>
                  Rather than limiting buyers to a single mill line, our
                  structured supply programme brings together multiple alloy
                  families, grade designations, and industrial product forms
                  under one coordinated commercial desk.
                </p>
              </div>

              <ul className="gmh-bullet-list">
                {COMPANY_SUPPLY_FOCUS.map((point) => (
                  <li key={point} className="gmh-bullet-list__item">
                    <CheckCircle2
                      className="gmh-bullet-list__icon"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="gmh-cluster">
                <Link to="/about" className="gmh-btn gmh-btn--primary">
                  <span>About Global Metal Hub</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="gmh-btn gmh-btn--secondary">
                  Contact Sales Desk
                </Link>
              </div>
            </div>

            <div className="gmh-intro-media">
              <img
                src="/images/metal-supply-stockyard.svg"
                alt="Organized industrial metal stockyard showing stacked steel pipes, alloy plates, coils, bars, and forged flanges"
                className="gmh-intro-media__img"
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
              />
              <div className="gmh-intro-media__caption">
                <span>
                  Sales Desk: <strong>{site.contact.salesEmail}</strong>
                </span>
                <span>
                  GSTIN: <strong>{site.contact.gstin}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MATERIAL CATEGORY DISCOVERY (100% Data-Driven) */}
      <section
        id="materials"
        className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
        aria-labelledby="gmh-materials-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">Level 1 — Material Categories</span>
              <h2 id="gmh-materials-heading" className="gmh-section-head__title">
                Explore Our Material Range
              </h2>
              <p className="gmh-section-head__lead">
                Select any industrial material category to review available
                grades, applicable product forms, and technical references.
              </p>
            </div>

            <Link to={PRODUCTS_ROOT_PATH} className="gmh-link gmh-link--arrow">
              <span>View Full Catalogue ({materials.length} Categories)</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div
            className="gmh-filter-bar"
            role="group"
            aria-label="Filter homepage material categories"
          >
            <button
              type="button"
              className={`gmh-filter-btn${selectedMaterialGroup === 'all' ? ' is-active' : ''}`}
              aria-pressed={selectedMaterialGroup === 'all'}
              onClick={() => setSelectedMaterialGroup('all')}
            >
              All Materials ({materials.length})
            </button>
            {MATERIAL_CATEGORIES.map((group) => {
              const count = materials.filter((m) => m.category === group).length
              const isActive = selectedMaterialGroup === group
              return (
                <button
                  key={group}
                  type="button"
                  className={`gmh-filter-btn${isActive ? ' is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setSelectedMaterialGroup(group)}
                >
                  {navConfig.productsMenu.materialGroupLabels[group]} ({count})
                </button>
              )
            })}
          </div>

          <div className="gmh-grid gmh-grid--cols-4">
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

      {/* 4. FEATURED GRADES SECTION (100% Data-Driven) */}
      <section
        id="featured-grades"
        className="gmh-section"
        aria-labelledby="gmh-grades-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">Level 2 — Material Grades</span>
              <h2 id="gmh-grades-heading" className="gmh-section-head__title">
                Explore Popular Material Grades
              </h2>
              <p className="gmh-section-head__lead">
                Frequently specified industrial alloys across stainless steel,
                duplex, carbon, alloy steel, aluminium, nickel superalloys, and
                titanium.
              </p>
            </div>

            <Link to={PRODUCTS_ROOT_PATH} className="gmh-link gmh-link--arrow">
              <span>Browse All {totalGrades} Grades</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="gmh-grid gmh-grid--cols-4">
            {featuredGrades.map(({ material, grade }) => (
              <GradeCard
                key={grade.id}
                materialSlug={material.slug}
                materialName={material.name}
                grade={grade}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRODUCT FORMS SECTION (100% Data-Driven — Warm Gold Highlight Band) */}
      <section
        id="product-forms"
        className="gmh-section gmh-section--gold-soft"
        aria-labelledby="gmh-forms-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">Level 3 — Product Forms</span>
              <h2 id="gmh-forms-heading" className="gmh-section-head__title">
                Industrial Metal Products
              </h2>
              <p className="gmh-section-head__lead">
                Supplied across tubular, flat-rolled, bar, wire, piping
                component, and structural profiles. Availability is mapped
                precisely to each individual alloy grade.
              </p>
            </div>

            <Link to={PRODUCTS_ROOT_PATH} className="gmh-link gmh-link--arrow">
              <span>Explore by Material &amp; Grade</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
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

      {/* 6. INDUSTRIES WE SERVE (Derived Dynamically from Central Catalogue) */}
      <section
        id="industries"
        className="gmh-section"
        aria-labelledby="gmh-industries-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head gmh-section-head--split">
            <div className="gmh-section-head__body">
              <span className="gmh-eyebrow">Industrial Applications</span>
              <h2
                id="gmh-industries-heading"
                className="gmh-section-head__title"
              >
                Industries We Serve
              </h2>
              <p className="gmh-section-head__lead">
                Our material categories and grades support industrial operations
                across energy, chemical, marine, infrastructure, and precision
                engineering sectors.
              </p>
            </div>

            <Link to="/industries" className="gmh-link gmh-link--arrow">
              <span>Explore Industries Matrix</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="gmh-grid gmh-grid--cols-4">
            {industries.map((industry) => (
              <Link
                key={industry.name}
                to="/industries"
                className="gmh-industry-card"
              >
                <h3 className="gmh-industry-card__title">{industry.name}</h3>
                <p className="gmh-industry-card__meta">
                  Supported across {industry.materialCount}{' '}
                  {industry.materialCount === 1 ? 'material' : 'materials'} and{' '}
                  {industry.gradeCount}{' '}
                  {industry.gradeCount === 1 ? 'grade' : 'grades'} in our
                  catalogue.
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY GLOBAL METAL HUB */}
      <section
        className="gmh-section gmh-section--grey gmh-section--bordered-top gmh-section--bordered-bottom"
        aria-labelledby="gmh-why-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-section-head">
            <span className="gmh-eyebrow">Our Approach</span>
            <h2 id="gmh-why-heading" className="gmh-section-head__title">
              Why Partner with Global Metal Hub
            </h2>
            <p className="gmh-section-head__lead">
              Built around technical clarity, responsive trade execution, and
              dependable multi-alloy supply coordination.
            </p>
          </div>

          <div className="gmh-grid gmh-grid--cols-3">
            {VALUE_PILLARS.map((pillar) => (
              <div key={pillar.index} className="gmh-pillar-card">
                <span className="gmh-pillar-card__index">{pillar.index}</span>
                <h3 className="gmh-pillar-card__title">{pillar.title}</h3>
                <p className="gmh-pillar-card__desc">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. QUALITY AND DOCUMENTATION SECTION */}
      <section className="gmh-section" aria-labelledby="gmh-quality-heading">
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-quality-panel">
            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">Quality &amp; Traceability</span>
              <h2 id="gmh-quality-heading" className="gmh-h2">
                Quality Focus &amp; Technical Documentation
              </h2>
              <p className="gmh-text-body">
                Industrial procurement depends on verifiable paperwork as much
                as physical metal quality. Global Metal Hub prioritizes accurate
                grade identification, standard alignment, and structured
                documentation coordination across every order.
              </p>
              <p className="gmh-text-sm">
                Specific test reports, inspection protocols, and documentation
                packages are confirmed against your purchase specification prior
                to dispatch.
              </p>
              <div>
                <Link to="/quality" className="gmh-btn gmh-btn--primary">
                  <span>Explore Quality &amp; Certifications</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="gmh-doc-grid">
              {QUALITY_DOCUMENTATION_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="gmh-doc-item">
                    <Icon className="gmh-doc-item__icon" aria-hidden="true" />
                    <div>
                      <h3 className="gmh-doc-item__title">{item.title}</h3>
                      <p className="gmh-doc-item__desc">{item.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. GLOBAL SUPPLY SECTION (Primary Navy Authority Band) */}
      <section
        className="gmh-section gmh-section--navy"
        aria-labelledby="gmh-global-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-global-grid">
            <div className="gmh-stack gmh-stack--md">
              <span className="gmh-eyebrow">International Trade &amp; Export</span>
              <h2 id="gmh-global-heading" className="gmh-h2">
                Connecting Industrial Requirements Across Global Markets
              </h2>
              <p className="gmh-text-lead">
                Global Metal Hub coordinates domestic and cross-border supply of
                industrial metals for contractors, fabricators, and international
                procurement teams.
              </p>

              <div className="gmh-global-list">
                {GLOBAL_SUPPLY_CAPABILITIES.map((cap) => (
                  <div key={cap.title} className="gmh-global-list__item">
                    <h3 className="gmh-global-list__title">{cap.title}</h3>
                    <p className="gmh-global-list__desc">{cap.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="gmh-global-visual">
              <img
                src="/images/global-export-map.svg"
                alt="Global industrial trade and maritime supply network map"
                className="gmh-global-visual__img"
                width={1200}
                height={720}
                loading="lazy"
                decoding="async"
              />
              <div className="gmh-global-visual__caption">
                <span>International Export &amp; Domestic Dispatch Support</span>
                <span className="gmh-code-spec">{site.shortName} TRADE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9b. FREQUENTLY ASKED PROCUREMENT & SUPPLY QUESTIONS (AEO) */}
      <TechnicalFaqSection
        headingId="home-faqs-heading"
        subjectName="Global Metal Hub Industrial Metals Supply"
        faqs={HOME_AEO_FAQS}
      />

      {/* 10. ENQUIRY CTA SECTION */}
      <section
        className="gmh-section gmh-section--sm"
        aria-labelledby="gmh-enquiry-cta-heading"
      >
        <div className="gmh-container gmh-container--wide">
          <div className="gmh-cta gmh-cta--light">
            <div className="gmh-cta__inner">
              <div className="gmh-cta__content">
                <span className="gmh-eyebrow">Direct Project Quotation</span>
                <h2 id="gmh-enquiry-cta-heading" className="gmh-h2">
                  Looking for the Right Material for Your Project?
                </h2>
                <p className="gmh-text-lead">
                  Share your material specification, grade, dimensions and
                  quantity. Our team will review your requirement and assist
                  with a suitable quotation.
                </p>
                <p className="gmh-text-xs">
                  Direct Desk:{' '}
                  <span className="gmh-code-spec">
                    {site.contact.salesEmail}
                  </span>{' '}
                  · GSTIN:{' '}
                  <span className="gmh-code-spec">{site.contact.gstin}</span>
                </p>
              </div>

              <div className="gmh-cta__actions">
                <Link
                  to="/request-a-quote"
                  className="gmh-btn gmh-btn--primary gmh-btn--lg"
                >
                  <span>Submit Your Enquiry</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href={site.contact.phoneHref}
                  className="gmh-btn gmh-btn--secondary gmh-btn--lg"
                >
                  <Phone size={16} aria-hidden="true" />
                  <span>{site.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
