/**
 * Global Metal Hub — Deterministic Route SEO, AEO & Keyword Metadata Resolver
 *
 * Shared between build-time SSG prerendering (`scripts/prerender.ts`) and
 * client-side SPA navigation (`usePageSeo.ts`) so raw server-rendered HTML
 * and hydrated document head tags remain 100% consistent with zero duplication.
 */

import type { ResolvedPageSeo, RobotsDirective } from '../../types/seo.ts'
import {
  buildCalculatorUrl,
  CALCULATORS_ROOT_PATH,
  getAllCalculators,
  getCalculatorBySlug,
} from '../calculators/registry.ts'
import {
  buildGradeProductUrl,
  buildGradeUrl,
  buildMaterialUrl,
  getAllMaterials,
  getCatalogueBreadcrumbs,
  getGradeBySlugs,
  getGradeProductBySlugs,
  getGradeProducts,
  getMaterialBySlug,
  getMaterialProductRange,
  getSiteConfig,
  PRODUCTS_ROOT_PATH,
} from '../catalog/queries.ts'
import { technicalResourcesData } from '../corporate/index.ts'
import { getComingSoonRoutePath, isComingSoonEnabled } from '../site/comingSoon.ts'
import {
  getGradeTechnicalData,
  getMaterialTechnicalProfile,
  getPrimaryFormStandard,
  getProductFormTechnicalData,
} from '../technical/index.ts'
import {
  COMING_SOON_FAQS,
  CORPORATE_AEO_FAQS,
  getHomeEffectiveFaqs,
} from './aeo.ts'
import {
  getComingSoonKeywords,
  getCorporateKeywords,
  getGradeKeywords,
  getHomeKeywords,
  getMaterialKeywords,
  getProductFormKeywords,
  getProductsIndexKeywords,
} from './keywords.ts'
import {
  buildBreadcrumbListSchema,
  buildCollectionPageSchema,
  buildContactPageSchema,
  buildFaqPageSchema,
  buildGradeProductSchema,
  buildOrganizationSchema,
  buildWebPageSchema,
  buildWebSiteSchema,
} from './jsonld.ts'

const INDEX_ROBOTS: RobotsDirective =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

export function normalizePathname(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0] ?? '/'
  if (clean === '/' || clean === '') return '/'
  return clean.replace(/\/+$/, '')
}

export function buildCanonicalUrl(pathname: string): string {
  const site = getSiteConfig()
  const base = site.siteUrl.replace(/\/+$/, '')
  const normalized = normalizePathname(pathname)
  return normalized === '/' ? `${base}/` : `${base}${normalized}`
}

function getDefaultOgImage(): string {
  const site = getSiteConfig()
  const base = site.siteUrl.replace(/\/+$/, '')
  const imagePath = site.ogImagePath ?? site.schemaLogoPath ?? site.logoPath
  return `${base}${encodeURI(imagePath)}`
}

function buildNotFoundSeo(): ResolvedPageSeo {
  const site = getSiteConfig()
  const title = `Page Not Found | ${site.brandName}`
  const description =
    'The requested material, grade, or product specification page could not be found in the Global Metal Hub catalogue.'

  return {
    title,
    description,
    keywords: ['Global Metal Hub', 'industrial metals catalogue'],
    canonicalUrl: null,
    robots: 'noindex, follow',
    ogType: 'website',
    ogTitle: title,
    ogDescription: description,
    ogUrl: null,
    ogSiteName: site.brandName,
    ogImage: getDefaultOgImage(),
    jsonLd: [buildOrganizationSchema(site)],
    isNotFound: true,
  }
}

const CORPORATE_ROUTES_SEO: Record<
  string,
  {
    label: string
    parentCrumb?: { label: string; href: string }
    title: string
    description: string
    pageType?: 'WebPage' | 'AboutPage'
    aboutName?: string
  }
> = {
  '/about': {
    label: 'About Us',
    title:
      'About Global Metal Hub — Industrial Metals Supplier, Stockist & Exporter Mumbai',
    description:
      'Learn about Global Metal Hub (GSTIN: 27CBYPC3668K1ZW), an independent B2B industrial metal supplier, stockist, and exporter in Mumbai, India across 14 alloy families & 50 grades.',
    pageType: 'AboutPage',
    aboutName: 'Global Metal Hub Industrial Metals Supply & Export',
  },
  '/industries': {
    label: 'Industries',
    title:
      'Industries Served — Oil & Gas, Chemical, Marine, Power & EPC | Global Metal Hub',
    description:
      'Industrial alloys supplied by Global Metal Hub for oil & gas, petrochemical, chemical processing, power generation, marine, desalination, pharmaceutical, and heavy engineering.',
    aboutName: 'Industrial Sectors & Engineering Alloy Applications',
  },
  '/quality': {
    label: 'Quality & Certifications',
    title:
      'Quality, EN 10204 3.1 MTC & Material Traceability | Global Metal Hub',
    description:
      'Heat-number material traceability, Mill Test Certificates (EN 10204 3.1), PMI/NDT inspection coordination, and ASTM/ASME/EN standards alignment from Global Metal Hub.',
    aboutName: 'Industrial Metal Quality Documentation & Traceability',
  },
  '/coating-and-surface-treatments': {
    label: 'Coating & Surface Treatments',
    parentCrumb: { label: 'Quality & Certifications', href: '/quality' },
    title:
      'Metal Surface Finishes, Pickling, Passivation & Pipe Coatings | Global Metal Hub',
    description:
      'Enquiry-based pickling, passivation, 2B/BA/No.4/mirror polishing, hot-dip galvanizing, and 3LPE/FBE epoxy coatings coordinated via Global Metal Hub supply partners.',
    aboutName: 'Industrial Metal Surface Treatments & Protective Coatings',
  },
  '/technical-resources': {
    label: 'Technical Resources',
    title:
      'Metallurgical Guides, Alloy Comparisons & Pipe Schedules | Global Metal Hub',
    description:
      'Engineering guides covering SS 304 vs 316L, Duplex 2205 vs 2507, ASTM/ASME/EN/DIN/JIS standards, ASME B36.10M/B36.19M pipe schedules, weight formulas, and procurement FAQs.',
    aboutName: 'Metallurgical Technical Reference & Standards Guides',
  },
  '/contact': {
    label: 'Contact Us',
    title:
      'Contact Global Metal Hub Mumbai — Sales & Export Trade Desk (+91 7506690181)',
    description:
      'Contact Global Metal Hub in Mumbai, India (GSTIN: 27CBYPC3668K1ZW) via sales@gmhmetal.com, +91 7506690181, or our B2B enquiry form for domestic and export metal supply.',
  },
  '/request-a-quote': {
    label: 'Request a Quote',
    title:
      'Request an Industrial Metal Quote (B2B RFQ & BOQ Desk) | Global Metal Hub',
    description:
      'Submit a structured B2B RFQ for stainless steel, duplex, carbon steel, alloy steel, aluminium, brass, copper, nickel alloys, and titanium pipes, plates, bars, fittings & flanges.',
    aboutName: 'Industrial Metal Request for Quotation (RFQ)',
  },
  '/privacy-policy': {
    label: 'Privacy Policy',
    title: 'Privacy Policy — Commercial & RFQ Data Handling | Global Metal Hub',
    description:
      'Privacy policy detailing how Global Metal Hub handles business contact information and commercial quotation enquiries submitted through our industrial metals portal.',
  },
  '/terms': {
    label: 'Terms & Conditions',
    title: 'Terms & Conditions — Catalogue & Trade Enquiries | Global Metal Hub',
    description:
      'Terms and conditions governing use of the Global Metal Hub industrial metals specification catalogue, reference data notices, and B2B commercial quotations.',
  },
}

export function resolveRouteSeo(
  rawPathname: string,
  options?: { comingSoonActive?: boolean },
): ResolvedPageSeo {
  const site = getSiteConfig()
  const pathname = normalizePathname(rawPathname)
  const ogImage = getDefaultOgImage()

  // 1. Main Production Homepage (adapts cleanly whether Coming Soon or Main Home is active)
  if (pathname === '/') {
    const canonicalUrl = buildCanonicalUrl('/')
    const keywords = getHomeKeywords()
    const comingSoonActive = options?.comingSoonActive ?? isComingSoonEnabled()
    const title = comingSoonActive
      ? 'Global Metal Hub — Industrial Metals Supplier, Stockist & Exporter (Pre-Launch)'
      : 'Global Metal Hub — Industrial Metals Supplier, Stockist & Exporter India'
    const description = comingSoonActive
      ? 'Global Metal Hub (Mumbai, India · GSTIN 27CBYPC3668K1ZW) supplies 14 alloy families & 50 grades across stainless, duplex, carbon steel, aluminium, nickel alloys & titanium. Request B2B quotes now.'
      : 'Global Metal Hub (Mumbai, India) is an international B2B supplier, stockist, and exporter of stainless steel, duplex, carbon steel, alloy steel, aluminium, brass, copper, nickel alloys & titanium.'

    const homeFaqs = getHomeEffectiveFaqs()

    return {
      title,
      description,
      keywords,
      canonicalUrl,
      robots: INDEX_ROBOTS,
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogUrl: canonicalUrl,
      ogSiteName: site.brandName,
      ogImage,
      jsonLd: [
        buildOrganizationSchema(site),
        buildWebSiteSchema(site),
        buildWebPageSchema({
          site,
          name: title,
          description,
          url: canonicalUrl,
          keywords,
          aboutName: 'Industrial Metals Supply, Stocking & Export',
        }),
        buildFaqPageSchema(homeFaqs),
      ],
      isNotFound: false,
    }
  }

  // 1a. Dedicated Coming Soon Route (Always Available on Demand, Noindex)
  if (pathname === getComingSoonRoutePath()) {
    const title = `Coming Soon — Direct Industrial Metals Trade Desk | ${site.brandName}`
    const description = `${site.brandName} pre-launch portal and direct industrial metals trade desk in Mumbai, India. Launching January 1, 2027 — submit structured B2B RFQs or contact sales@gmhmetal.com.`
    const keywords = getComingSoonKeywords()

    return {
      title,
      description,
      keywords,
      canonicalUrl: null,
      robots: 'noindex, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogUrl: null,
      ogSiteName: site.brandName,
      ogImage,
      jsonLd: [
        buildOrganizationSchema(site),
        buildWebPageSchema({
          site,
          name: title,
          description,
          url: buildCanonicalUrl(getComingSoonRoutePath()),
          keywords,
          aboutName: 'Global Metal Hub Pre-Launch Trade Desk',
        }),
        buildFaqPageSchema(COMING_SOON_FAQS),
      ],
      isNotFound: false,
    }
  }

  // 1b. Corporate Navigation Routes
  const corporateSeo = CORPORATE_ROUTES_SEO[pathname]
  if (corporateSeo) {
    const canonicalUrl = buildCanonicalUrl(pathname)
    const keywords = getCorporateKeywords(pathname)
    const breadcrumbs = [
      { label: 'Home', href: '/' },
      ...(corporateSeo.parentCrumb ? [corporateSeo.parentCrumb] : []),
      { label: corporateSeo.label },
    ]
    const jsonLd: Record<string, unknown>[] = [
      buildBreadcrumbListSchema(breadcrumbs, site.siteUrl, pathname),
    ]

    if (pathname === '/contact') {
      jsonLd.push(buildContactPageSchema(site, canonicalUrl, keywords))
    } else {
      jsonLd.push(buildOrganizationSchema(site))
      jsonLd.push(
        buildWebPageSchema({
          site,
          type: corporateSeo.pageType ?? 'WebPage',
          name: corporateSeo.title,
          description: corporateSeo.description,
          url: canonicalUrl,
          keywords,
          aboutName: corporateSeo.aboutName,
        }),
      )
    }

    if (pathname === '/technical-resources') {
      jsonLd.push(buildFaqPageSchema(technicalResourcesData.faqs))
    } else if (CORPORATE_AEO_FAQS[pathname]) {
      jsonLd.push(buildFaqPageSchema(CORPORATE_AEO_FAQS[pathname]))
    }

    return {
      title: corporateSeo.title,
      description: corporateSeo.description,
      keywords,
      canonicalUrl,
      robots: INDEX_ROBOTS,
      ogType: 'website',
      ogTitle: corporateSeo.title,
      ogDescription: corporateSeo.description,
      ogUrl: canonicalUrl,
      ogSiteName: site.brandName,
      ogImage,
      jsonLd,
      isNotFound: false,
    }
  }

  // 1c. Engineering Metal Calculators Hub (/calculators) & Individual Calculators (/calculators/:slug)
  if (pathname === CALCULATORS_ROOT_PATH) {
    const canonicalUrl = buildCanonicalUrl(CALCULATORS_ROOT_PATH)
    const allCalculators = getAllCalculators()
    const keywords = getCorporateKeywords(CALCULATORS_ROOT_PATH)
    const title = `Industrial Metal Weight Calculators — 15 Product Forms | ${site.brandName}`
    const description =
      'Calculate theoretical metal weights using 15 dedicated product-specific calculators: Pipes (ASME B36.10M/B36.19M), Tubes (BWG/Box), Sheets, Plates, Coils, Bars, Wire, Circles, Rings, Structural Sections, Elbows & Flanges.'
    const breadcrumbs = [
      { label: 'Home', href: '/' },
      { label: 'Calculators' },
    ]

    return {
      title,
      description,
      keywords,
      canonicalUrl,
      robots: INDEX_ROBOTS,
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogUrl: canonicalUrl,
      ogSiteName: site.brandName,
      ogImage,
      jsonLd: [
        buildOrganizationSchema(site),
        buildBreadcrumbListSchema(breadcrumbs, site.siteUrl, CALCULATORS_ROOT_PATH),
        buildCollectionPageSchema({
          site,
          name: 'Industrial Metal Weight Calculators',
          description,
          canonicalUrl,
          keywords,
          itemUrls: allCalculators.map((calc) => ({
            name: calc.title,
            url: buildCanonicalUrl(buildCalculatorUrl(calc.slug)),
          })),
        }),
        buildFaqPageSchema(CORPORATE_AEO_FAQS[CALCULATORS_ROOT_PATH] ?? []),
      ],
      isNotFound: false,
    }
  }

  if (pathname.startsWith(`${CALCULATORS_ROOT_PATH}/`)) {
    const segments = pathname
      .slice(CALCULATORS_ROOT_PATH.length + 1)
      .split('/')
      .filter(Boolean)

    if (segments.length !== 1) return buildNotFoundSeo()
    const calculator = getCalculatorBySlug(segments[0])
    if (!calculator) return buildNotFoundSeo()

    const path = buildCalculatorUrl(calculator.slug)
    const canonicalUrl = buildCanonicalUrl(path)
    const breadcrumbs = [
      { label: 'Home', href: '/' },
      { label: 'Calculators', href: CALCULATORS_ROOT_PATH },
      { label: calculator.shortTitle },
    ]

    return {
      title: calculator.seo.title,
      description: calculator.seo.description,
      keywords: [...calculator.seo.keywords],
      canonicalUrl,
      robots: INDEX_ROBOTS,
      ogType: 'website',
      ogTitle: calculator.seo.title,
      ogDescription: calculator.seo.description,
      ogUrl: canonicalUrl,
      ogSiteName: site.brandName,
      ogImage,
      jsonLd: [
        buildOrganizationSchema(site),
        buildBreadcrumbListSchema(breadcrumbs, site.siteUrl, path),
        buildWebPageSchema({
          site,
          name: calculator.seo.title,
          description: calculator.seo.description,
          url: canonicalUrl,
          keywords: calculator.seo.keywords,
          aboutName: calculator.title,
        }),
        buildFaqPageSchema(calculator.faqs),
      ],
      isNotFound: false,
    }
  }

  // 2. Main Products Catalogue Index (/products)
  if (pathname === PRODUCTS_ROOT_PATH) {
    const canonicalUrl = buildCanonicalUrl(PRODUCTS_ROOT_PATH)
    const breadcrumbs = getCatalogueBreadcrumbs({})
    const allMaterials = getAllMaterials()
    const keywords = getProductsIndexKeywords()
    const title = `Industrial Metals & Alloy Catalogue — 14 Families, 50 Grades | ${site.brandName}`
    const description =
      'Browse 14 industrial metal categories, 50 verified alloy grades & 342 product-form specs: Stainless Steel, Duplex, Super Duplex, Carbon & Alloy Steel, Aluminium, Brass, Copper, Inconel, Hastelloy, Monel & Titanium.'

    return {
      title,
      description,
      keywords,
      canonicalUrl,
      robots: INDEX_ROBOTS,
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogUrl: canonicalUrl,
      ogSiteName: site.brandName,
      ogImage,
      jsonLd: [
        buildOrganizationSchema(site),
        buildBreadcrumbListSchema(breadcrumbs, site.siteUrl, PRODUCTS_ROOT_PATH),
        buildCollectionPageSchema({
          site,
          name: 'Industrial Metals & Alloys Catalogue',
          description,
          canonicalUrl,
          keywords,
          itemUrls: allMaterials.map((mat) => ({
            name: mat.name,
            url: buildCanonicalUrl(buildMaterialUrl(mat.slug)),
          })),
        }),
        buildFaqPageSchema(CORPORATE_AEO_FAQS['/products'] ?? []),
      ],
      isNotFound: false,
    }
  }

  // 3. Dynamic Catalogue Routes (/products/:materialSlug[/:gradeSlug[/:productSlug]])
  if (pathname.startsWith(`${PRODUCTS_ROOT_PATH}/`)) {
    const segments = pathname
      .slice(PRODUCTS_ROOT_PATH.length + 1)
      .split('/')
      .filter(Boolean)

    // Level 1: Material Category (/products/:materialSlug)
    if (segments.length === 1) {
      const [materialSlug] = segments
      const material = getMaterialBySlug(materialSlug)
      if (!material) return buildNotFoundSeo()

      const path = buildMaterialUrl(material.slug)
      const canonicalUrl = buildCanonicalUrl(path)
      const breadcrumbs = getCatalogueBreadcrumbs({ materialSlug: material.slug })
      const matProfile = getMaterialTechnicalProfile(material.id)
      const productRange = getMaterialProductRange(material)
      const productFormNames = productRange.map((entry) => entry.productType.name)
      const primaryStandards = (matProfile?.governingStandards ?? []).map(
        (s) => s.code,
      )
      const keywords = getMaterialKeywords({
        material,
        productFormNames,
        primaryStandards,
      })

      const isAl = material.id === 'aluminium'
      const gradeListPreview = material.grades
        .slice(0, 5)
        .map((g) => g.name)
        .join(', ')
      const formPreview = productFormNames.slice(0, 4).join(', ')

      const title = isAl
        ? `Aluminium Products, Grades & Hindalco Technical Specs | ${site.brandName}`
        : `${material.name} Grades, Specs, Pipes, Plates & Bars Supplier | ${site.brandName}`
      const description = isAl
        ? 'Explore Aluminium 1100, 2024, 3003, 5052, 5083, 6061, 6063, 6082 & 7075 across 57 product forms—Hindalco-referenced tempers, EN 15088 DoP mechanicals, grade comparisons & B2B supply.'
        : `${material.name} supplier & exporter in India: ${material.grades.length} grades (${gradeListPreview}) across ${productFormNames.length} forms (${formPreview}) with verified chemical, mechanical & ASTM/EN specs.`

      const jsonLd: Record<string, unknown>[] = [
        buildBreadcrumbListSchema(breadcrumbs, site.siteUrl, path),
        buildCollectionPageSchema({
          site,
          name: `${material.name} Grades & Products`,
          description,
          canonicalUrl,
          keywords,
          itemUrls: material.grades.map((grade) => ({
            name: grade.name,
            url: buildCanonicalUrl(buildGradeUrl(material.slug, grade.slug)),
          })),
        }),
      ]
      if (matProfile && matProfile.faqs.length > 0) {
        jsonLd.push(buildFaqPageSchema(matProfile.faqs))
      }

      return {
        title,
        description,
        keywords,
        canonicalUrl,
        robots: material.seo.noIndex ? 'noindex, follow' : INDEX_ROBOTS,
        ogType: 'website',
        ogTitle: title,
        ogDescription: description,
        ogUrl: canonicalUrl,
        ogSiteName: site.brandName,
        ogImage: material.seo.ogImage ?? ogImage,
        jsonLd,
        isNotFound: false,
      }
    }

    // Level 2: Material Grade (/products/:materialSlug/:gradeSlug)
    if (segments.length === 2) {
      const [materialSlug, gradeSlug] = segments
      const match = getGradeBySlugs(materialSlug, gradeSlug)
      if (!match) return buildNotFoundSeo()

      const { material, grade } = match
      const path = buildGradeUrl(material.slug, grade.slug)
      const canonicalUrl = buildCanonicalUrl(path)
      const breadcrumbs = getCatalogueBreadcrumbs({
        materialSlug: material.slug,
        gradeSlug: grade.slug,
      })
      const gradeTech = getGradeTechnicalData(material, grade)
      const assignedForms = getGradeProducts(material.slug, grade.slug)
      const productFormNames = assignedForms.map((f) => f.productType.name)
      const keywords = getGradeKeywords({
        material,
        grade,
        gradeTech,
        productFormNames,
      })

      const alExt = gradeTech.aluminiumExtension
      const eq = gradeTech.equivalents
      const topStds = gradeTech.standards
        .filter((s) => s.category === 'product' || s.category === 'material')
        .slice(0, 2)
        .map((s) => s.code.split('(')[0].trim())

      let title: string
      let description: string

      if (alExt) {
        const alTag =
          eq?.enNumber ?? eq?.enName ?? grade.commonAliases[0] ?? ''
        const alTagSuffix = alTag ? ` (${alTag.split(' / ')[0]})` : ''
        const temperText = alExt.applicableTempers
          .slice(0, 3)
          .map((t) => t.code)
          .join('/')
        if (alExt.dopMechanicalMatrix) {
          title = `${grade.name}${alTagSuffix} Mechanical Properties, Tempers & Forms | ${site.brandName}`
          description = `${grade.name}${alTagSuffix} (exclusive Hindalco reference): ${alExt.dopMechanicalMatrix.rows.length} Hirakud-FRP EN 15088:2005 DoP datasets, ${temperText || 'documented'} tempers, grade comparisons & ${grade.availableProducts.length} supplied forms.`
        } else {
          const topStd = topStds[0]
          title = `${grade.name}${alTagSuffix} Specifications, Tempers & Forms | ${site.brandName}`
          description = `${grade.name}${alTagSuffix} technical guide (exclusive Hindalco reference): ${temperText ? `${temperText} tempers` : 'documented tempers'}${topStd ? `, ${topStd}` : ''}, grade comparisons, TDS verification & ${grade.availableProducts.length} supplied forms.`
        }
      } else {
        const unsTag = gradeTech.unsNumber ? ` (${gradeTech.unsNumber})` : ''
        const enRef = eq?.enNumber ? ` / EN ${eq.enNumber}` : ''
        const stdText = topStds.length > 0 ? ` per ${topStds.join(', ')}` : ''
        title = `${grade.name}${unsTag} Composition, Mechanical Specs & Forms | ${site.brandName}`
        description = `${grade.name}${unsTag}${enRef} ${material.name.toLowerCase()} specs${stdText}: verified chemical composition, form-specific mechanical & physical properties, equivalents & ${grade.availableProducts.length} forms (${productFormNames.slice(0, 3).join(', ')}).`
      }

      const jsonLd: Record<string, unknown>[] = [
        buildBreadcrumbListSchema(breadcrumbs, site.siteUrl, path),
        buildWebPageSchema({
          site,
          name: title,
          description,
          url: canonicalUrl,
          keywords,
          aboutName: `${grade.name} ${material.name}`,
        }),
        buildGradeProductSchema({
          site,
          material,
          grade,
          canonicalUrl,
          keywords,
        }),
      ]
      if (gradeTech.faqs.length > 0) {
        jsonLd.push(buildFaqPageSchema(gradeTech.faqs))
      }

      return {
        title,
        description,
        keywords,
        canonicalUrl,
        robots: grade.seo.noIndex ? 'noindex, follow' : INDEX_ROBOTS,
        ogType: 'product',
        ogTitle: title,
        ogDescription: description,
        ogUrl: canonicalUrl,
        ogSiteName: site.brandName,
        ogImage: grade.seo.ogImage ?? ogImage,
        jsonLd,
        isNotFound: false,
      }
    }

    // Level 3: Grade × Product Form (/products/:materialSlug/:gradeSlug/:productSlug)
    if (segments.length === 3) {
      const [materialSlug, gradeSlug, productSlug] = segments
      const match = getGradeProductBySlugs(materialSlug, gradeSlug, productSlug)
      if (!match) return buildNotFoundSeo()

      const { material, grade, productType, assignment } = match
      const path = buildGradeProductUrl(
        material.slug,
        grade.slug,
        productType.slug,
      )
      const canonicalUrl = buildCanonicalUrl(path)
      const breadcrumbs = getCatalogueBreadcrumbs({
        materialSlug: material.slug,
        gradeSlug: grade.slug,
        productSlug: productType.slug,
      })

      const formTech = getProductFormTechnicalData(material, grade, productType)
      const alExt = formTech?.aluminiumExtension
      const primaryStd = formTech
        ? getPrimaryFormStandard(formTech.formStandards)
            ?.code.split('(')[0]
            .trim()
        : undefined
      const dimStd = formTech?.formStandards
        .find((s) => s.category === 'dimensional')
        ?.code.split('(')[0]
        .trim()
      const unsCode = formTech?.gradeTechnical.unsNumber
      const enCode = formTech?.gradeTechnical.equivalents?.enNumber
      const supplyConditions =
        assignment.supplyConditions.length > 0
          ? assignment.supplyConditions
          : (formTech?.supplyConditions ?? [])

      const keywords = getProductFormKeywords({
        material,
        grade,
        productType,
        formTech,
        supplyConditions,
      })

      let title: string
      let description: string

      if (alExt) {
        const temperSnippet = alExt.applicableTempers
          .slice(0, 3)
          .map((t) => t.code)
          .join('/')
        title =
          assignment.seo?.title ??
          `${grade.name} ${productType.name}${primaryStd ? ` (${primaryStd})` : ''} — Tempers & Specs | ${site.brandName}`
        description =
          assignment.seo?.description ??
          (alExt.dopMechanicalMatrix
            ? `${grade.name} ${productType.name} (Hindalco Hirakud-FRP EN 15088:2005 reference): ${alExt.dopMechanicalMatrix.rows.length} verified ${temperSnippet || ''} temper × thickness mechanical rows, specs & independent India export supply.`
            : `${grade.name} ${productType.name} (exclusive Hindalco reference): ${temperSnippet ? `${temperSnippet} tempers, ` : ''}${primaryStd ? `${primaryStd}, ` : ''}${productType.singularName.toLowerCase()} specs, TDS verification & independent B2B supply by ${site.brandName}.`)
      } else {
        const desigParts = [unsCode, enCode ? `EN ${enCode}` : null]
          .filter(Boolean)
          .join(' / ')
        const stdParts = [primaryStd, dimStd].filter(Boolean).join(', ')
        const condSnippet =
          supplyConditions.length > 0
            ? `${supplyConditions.slice(0, 2).join(' & ')} `
            : ''

        title =
          assignment.seo?.title ??
          `${grade.name} ${productType.name}${primaryStd ? ` (${primaryStd})` : ''} Supplier & Specs | ${site.brandName}`
        description =
          assignment.seo?.description ??
          assignment.description ??
          `${condSnippet}${grade.name} ${productType.name}${desigParts ? ` (${desigParts})` : ''}${stdParts ? ` per ${stdParts}` : ''}: chemical composition, ${productType.singularName.toLowerCase()} mechanical & physical properties, MTC & export supply by ${site.brandName}.`
      }

      const jsonLd: Record<string, unknown>[] = [
        buildBreadcrumbListSchema(breadcrumbs, site.siteUrl, path),
        buildWebPageSchema({
          site,
          name: title,
          description,
          url: canonicalUrl,
          keywords,
          aboutName: `${grade.name} ${productType.name}`,
        }),
        buildGradeProductSchema({
          site,
          material,
          grade,
          canonicalUrl,
          keywords,
          productForm: match,
        }),
      ]
      if (formTech && formTech.faqs.length > 0) {
        jsonLd.push(buildFaqPageSchema(formTech.faqs))
      }

      return {
        title,
        description,
        keywords,
        canonicalUrl,
        robots: assignment.seo?.noIndex ? 'noindex, follow' : INDEX_ROBOTS,
        ogType: 'product',
        ogTitle: title,
        ogDescription: description,
        ogUrl: canonicalUrl,
        ogSiteName: site.brandName,
        ogImage: assignment.seo?.ogImage ?? grade.seo.ogImage ?? ogImage,
        jsonLd,
        isNotFound: false,
      }
    }
  }

  // Fallback: Unknown Route
  return buildNotFoundSeo()
}

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeHtmlText(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}

export function renderHeadTagsHtml(seo: ResolvedPageSeo): string {
  const lines: string[] = [
    `<title>${escapeHtmlText(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
  ]

  if (seo.keywords.length > 0) {
    lines.push(
      `<meta name="keywords" content="${escapeHtmlAttr(seo.keywords.join(', '))}" />`,
    )
  }

  lines.push(
    `<meta name="author" content="${escapeHtmlAttr(seo.ogSiteName)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`,
    `<link rel="alternate" type="text/plain" href="/llms.txt" title="${escapeHtmlAttr(`${seo.ogSiteName} LLM Context Index`)}" />`,
  )

  if (seo.canonicalUrl) {
    lines.push(
      `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    )
  }

  lines.push(
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" data-gmh-seo="true" />`,
    `<meta property="og:locale" content="en_US" data-gmh-seo="true" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(seo.ogSiteName)}" data-gmh-seo="true" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.ogTitle)}" data-gmh-seo="true" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.ogDescription)}" data-gmh-seo="true" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" data-gmh-seo="true" />`,
    `<meta property="og:image:type" content="image/png" data-gmh-seo="true" />`,
    `<meta property="og:image:width" content="1200" data-gmh-seo="true" />`,
    `<meta property="og:image:height" content="630" data-gmh-seo="true" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(`${seo.ogSiteName} — Industrial Metals Supplier, Stockist & Exporter`)}" data-gmh-seo="true" />`,
  )

  if (seo.ogUrl) {
    lines.push(
      `<meta property="og:url" content="${escapeHtmlAttr(seo.ogUrl)}" data-gmh-seo="true" />`,
    )
  }

  lines.push(
    `<meta name="twitter:card" content="summary_large_image" data-gmh-seo="true" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.ogTitle)}" data-gmh-seo="true" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.ogDescription)}" data-gmh-seo="true" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" data-gmh-seo="true" />`,
  )

  for (const schema of seo.jsonLd) {
    lines.push(
      `<script type="application/ld+json" data-gmh-seo="true">${serializeJsonLd(schema)}</script>`,
    )
  }

  return lines.join('\n    ')
}
