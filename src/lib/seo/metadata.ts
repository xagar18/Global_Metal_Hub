/**
 * Global Metal Hub — Deterministic Route SEO Metadata Resolver
 *
 * Shared between build-time SSG prerendering (`scripts/prerender.ts`) and
 * client-side SPA navigation (`usePageSeo.ts`) so raw server-rendered HTML
 * and hydrated document head tags remain 100% consistent with zero duplication.
 */

import type { ResolvedPageSeo } from '../../types/seo.ts'
import {
  buildGradeProductUrl,
  buildGradeUrl,
  buildMaterialUrl,
  getAllMaterials,
  getCatalogueBreadcrumbs,
  getGradeBySlugs,
  getGradeProductBySlugs,
  getMaterialBySlug,
  getSiteConfig,
  PRODUCTS_ROOT_PATH,
} from '../catalog/queries.ts'
import { technicalResourcesData } from '../corporate/index.ts'
import { getComingSoonRoutePath } from '../site/comingSoon.ts'
import {
  getGradeTechnicalData,
  getMaterialTechnicalProfile,
  getPrimaryFormStandard,
  getProductFormTechnicalData,
} from '../technical/index.ts'
import {
  buildBreadcrumbListSchema,
  buildCollectionPageSchema,
  buildContactPageSchema,
  buildFaqPageSchema,
  buildGradeProductSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from './jsonld.ts'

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
  }
> = {
  '/about': {
    label: 'About Us',
    title: 'About Global Metal Hub — Industrial Metals Supplier, Stockist & Exporter',
    description:
      'Global Metal Hub operates as an industrial metal supplier, stockist, and exporter across ferrous, non-ferrous, nickel-alloy, and titanium grades.',
  },
  '/industries': {
    label: 'Industries',
    title: 'Industries Served — Oil & Gas, Chemical, Marine & Engineering | Global Metal Hub',
    description:
      'Explore industrial sectors supplied by Global Metal Hub including oil and gas, petrochemical, chemical processing, power generation, desalination, marine, pharmaceutical, and engineering.',
  },
  '/quality': {
    label: 'Quality & Certifications',
    title: 'Quality & Certifications — Traceability & MTC Documentation | Global Metal Hub',
    description:
      'Material traceability, Mill Test Certificates (MTC), applicable international standards alignment, and inspection documentation support from Global Metal Hub.',
  },
  '/coating-and-surface-treatments': {
    label: 'Coating & Surface Treatments',
    parentCrumb: { label: 'Quality & Certifications', href: '/quality' },
    title: 'Coating & Surface Treatments — Pickling, Polishing & Finishes | Global Metal Hub',
    description:
      'Enquiry-based pickling and passivation, mechanical polishing, mill surface finishes, and industrial protective coatings coordinated through Global Metal Hub supply partners.',
  },
  '/technical-resources': {
    label: 'Technical Resources',
    title: 'Technical Resources, Material Guides & Procurement FAQs | Global Metal Hub',
    description:
      'Access Global Metal Hub material information, alloy grade comparisons, international standards overview, pipe schedule guidance, weight inputs, and technical FAQs.',
  },
  '/contact': {
    label: 'Contact Us',
    title: 'Contact Global Metal Hub — Sales Desk & Trade Enquiries',
    description:
      'Connect with the Global Metal Hub sales and export desk via email, phone, or structured quotation enquiry form for domestic and international industrial metal supply.',
  },
  '/request-a-quote': {
    label: 'Request a Quote',
    title: 'Request a Quote — Industrial Metals RFQ | Global Metal Hub',
    description:
      'Submit a structured quotation enquiry for stainless steel, duplex, carbon steel, alloy steel, aluminium, brass, copper, nickel alloys, and titanium products.',
  },
  '/privacy-policy': {
    label: 'Privacy Policy',
    title: 'Privacy Policy | Global Metal Hub',
    description:
      'Privacy policy governing business contact details and commercial quotation enquiries submitted to Global Metal Hub.',
  },
  '/terms': {
    label: 'Terms & Conditions',
    title: 'Terms & Conditions | Global Metal Hub',
    description:
      'Terms and conditions governing use of the Global Metal Hub industrial metals product catalogue and commercial quotation enquiries.',
  },
}

export function resolveRouteSeo(rawPathname: string): ResolvedPageSeo {
  const site = getSiteConfig()
  const pathname = normalizePathname(rawPathname)
  const ogImage = getDefaultOgImage()

  // 1. Main Production Homepage
  if (pathname === '/') {
    const canonicalUrl = buildCanonicalUrl('/')
    const title =
      'Global Metal Hub — Industrial Metals Supplier, Stockist & Exporter'
    const description =
      'Global Metal Hub is an international B2B supplier, stockist, and exporter of stainless steel, duplex steel, carbon steel, alloy steel, aluminium, brass, copper, nickel alloys, and titanium in industrial pipes, tubes, plates, sheets, bars, fittings, and flanges.'

    return {
      title,
      description,
      canonicalUrl,
      robots: 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogUrl: canonicalUrl,
      ogSiteName: site.brandName,
      ogImage,
      jsonLd: [buildOrganizationSchema(site), buildWebSiteSchema(site)],
      isNotFound: false,
    }
  }

  // 1a. Dedicated Coming Soon Route (Always Available on Demand, Noindex)
  if (pathname === getComingSoonRoutePath()) {
    const title = `Coming Soon | ${site.brandName}`
    const description = `${site.brandName} pre-launch portal and direct industrial metals trade desk. Launching January 1, 2027 — connect directly via sales@gmhmetal.com or +91 7506690181 for quotations.`

    return {
      title,
      description,
      canonicalUrl: null,
      robots: 'noindex, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogUrl: null,
      ogSiteName: site.brandName,
      ogImage,
      jsonLd: [buildOrganizationSchema(site)],
      isNotFound: false,
    }
  }

  // 1b. Corporate Navigation Routes
  const corporateSeo = CORPORATE_ROUTES_SEO[pathname]
  if (corporateSeo) {
    const canonicalUrl = buildCanonicalUrl(pathname)
    const breadcrumbs = [
      { label: 'Home', href: '/' },
      ...(corporateSeo.parentCrumb ? [corporateSeo.parentCrumb] : []),
      { label: corporateSeo.label },
    ]
    const jsonLd: Record<string, unknown>[] = [
      buildBreadcrumbListSchema(breadcrumbs, site.siteUrl, pathname),
    ]

    if (pathname === '/contact') {
      jsonLd.push(buildContactPageSchema(site, canonicalUrl))
    } else if (pathname === '/technical-resources') {
      jsonLd.push(buildFaqPageSchema(technicalResourcesData.faqs))
    } else {
      jsonLd.push(buildOrganizationSchema(site))
    }

    return {
      title: corporateSeo.title,
      description: corporateSeo.description,
      canonicalUrl,
      robots: 'index, follow',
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

  // 2. Main Products Catalogue Index (/products)
  if (pathname === PRODUCTS_ROOT_PATH) {
    const canonicalUrl = buildCanonicalUrl(PRODUCTS_ROOT_PATH)
    const breadcrumbs = getCatalogueBreadcrumbs({})
    const allMaterials = getAllMaterials()
    const title = `Industrial Metals & Alloys Catalogue | ${site.brandName}`
    const description =
      'Browse Global Metal Hub industrial material categories including Stainless Steel, Duplex Steel, Super Duplex, Carbon Steel, Alloy Steel, Aluminium, Brass, Copper, Nickel Alloys, Inconel, Hastelloy, Monel, Incoloy, and Titanium.'

    return {
      title,
      description,
      canonicalUrl,
      robots: 'index, follow',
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
          name: 'Industrial Metals & Alloys Catalogue',
          description,
          canonicalUrl,
          itemUrls: allMaterials.map((mat) => ({
            name: mat.name,
            url: buildCanonicalUrl(buildMaterialUrl(mat.slug)),
          })),
        }),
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
      const isAl = material.id === 'aluminium'
      const title = isAl
        ? `Aluminium Products, Grades & Hindalco Technical Specs | ${site.brandName}`
        : material.seo.title
      const description = isAl
        ? 'Explore Aluminium 1100, 2024, 3003, 5052, 5083, 6061, 6063, 6082 & 7075 across 57 product forms—Hindalco-referenced tempers, EN 15088 DoP mechanicals, grade comparisons & B2B supply.'
        : material.seo.description
      const jsonLd: Record<string, unknown>[] = [
        buildBreadcrumbListSchema(breadcrumbs, site.siteUrl, path),
        buildCollectionPageSchema({
          name: `${material.name} Grades & Products`,
          description,
          canonicalUrl,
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
        canonicalUrl,
        robots: material.seo.noIndex ? 'noindex, follow' : 'index, follow',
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
      const alExt = gradeTech.aluminiumExtension
      let title: string
      let description: string

      if (alExt) {
        const alTag =
          gradeTech.equivalents?.enNumber ??
          gradeTech.equivalents?.enName ??
          grade.commonAliases[0] ??
          ''
        const alTagSuffix = alTag ? ` (${alTag.split(' / ')[0]})` : ''
        if (alExt.dopMechanicalMatrix) {
          title = `${grade.name}${alTagSuffix} Mechanical Properties, Tempers & Forms | ${site.brandName}`
          description = `${grade.name} technical catalogue (exclusive Hindalco reference): ${alExt.dopMechanicalMatrix.rows.length} official Hirakud-FRP EN 15088:2005 DoP mechanical datasets, documented tempers, standards, grade comparisons & ${grade.availableProducts.length} supplied forms.`
        } else {
          const topStd = gradeTech.standards[0]?.code.split('(')[0].trim()
          title = `${grade.name}${alTagSuffix} Specifications, Tempers & Product Forms | ${site.brandName}`
          description = `${grade.name} technical guide (exclusive Hindalco reference): documented tempers${topStd ? `, ${topStd}` : ''}, applications, grade comparisons, TDS verification status & ${grade.availableProducts.length} supplied product forms by ${site.brandName}.`
        }
      } else {
        const unsTag = gradeTech.unsNumber ? ` (${gradeTech.unsNumber})` : ''
        title = `${grade.name}${unsTag} Composition, Mechanical Properties & Products | ${site.brandName}`
        description = `${grade.name}${unsTag} ${material.name.toLowerCase()} technical catalogue: verified chemical composition, product-form mechanical & physical properties, ASTM/EN standards, equivalents, and ${grade.availableProducts.length} supplied forms.`
      }

      const jsonLd: Record<string, unknown>[] = [
        buildBreadcrumbListSchema(breadcrumbs, site.siteUrl, path),
        buildGradeProductSchema({
          site,
          material,
          grade,
          canonicalUrl,
        }),
      ]
      if (gradeTech.faqs.length > 0) {
        jsonLd.push(buildFaqPageSchema(gradeTech.faqs))
      }

      return {
        title,
        description,
        canonicalUrl,
        robots: grade.seo.noIndex ? 'noindex, follow' : 'index, follow',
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
      const unsCode = formTech?.gradeTechnical.unsNumber

      let title: string
      let description: string

      if (alExt) {
        title =
          assignment.seo?.title ??
          `${grade.name} ${productType.name}${primaryStd ? ` (${primaryStd})` : ''} — Tempers & Specs | ${site.brandName}`
        description =
          assignment.seo?.description ??
          (alExt.dopMechanicalMatrix
            ? `${grade.name} ${productType.name} (Hindalco Hirakud-FRP EN 15088:2005 reference): ${alExt.dopMechanicalMatrix.rows.length} verified temper × thickness mechanical rows, specifications, standards & independent B2B supply by ${site.brandName}.`
            : `${grade.name} ${productType.name} (exclusive Hindalco reference): ${productType.singularName.toLowerCase()} specifications, documented tempers${primaryStd ? ` (${primaryStd})` : ''}, applications, TDS verification status & B2B supply by ${site.brandName}.`)
      } else {
        title =
          assignment.seo?.title ??
          `${grade.name} ${productType.name}${primaryStd ? ` (${primaryStd})` : ''} — Specs & Properties | ${site.brandName}`
        description =
          assignment.seo?.description ??
          assignment.description ??
          `${grade.name} ${productType.name}${unsCode ? ` (${unsCode})` : ''}${primaryStd ? ` per ${primaryStd}` : ''}: chemical composition, ${productType.singularName.toLowerCase()} mechanical properties, physical data, international standards, and industrial supply by ${site.brandName}.`
      }

      const jsonLd: Record<string, unknown>[] = [
        buildBreadcrumbListSchema(breadcrumbs, site.siteUrl, path),
        buildGradeProductSchema({
          site,
          material,
          grade,
          canonicalUrl,
          productForm: match,
        }),
      ]
      if (formTech && formTech.faqs.length > 0) {
        jsonLd.push(buildFaqPageSchema(formTech.faqs))
      }

      return {
        title,
        description,
        canonicalUrl,
        robots: assignment.seo?.noIndex ? 'noindex, follow' : 'index, follow',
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
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`,
  ]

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
