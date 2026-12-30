/**
 * Global Metal Hub — Answer Engine Optimization (AEO) Content Engine
 *
 * Supplies concise, high-accuracy direct-answer summaries ("Speakable Answer
 * Capsules"), structured key facts, and verified visible FAQs for every page
 * type across the website so Google AI Overviews, ChatGPT Search, Perplexity,
 * Claude, and Bing Copilot extract exact, grounded answers without hallucination.
 *
 * Strictly enforces:
 * - Zero fabricated certifications, stock counts, pricing, or ratings
 * - Exclusive Hindalco reference across all 67 Aluminium pages
 * - 100% parity between visible on-page FAQs and FAQPage JSON-LD
 */

import type { CalculatorDefinition } from '../../types/calculator.ts'
import type {
  MaterialCategory,
  MaterialGrade,
  ProductType,
} from '../../types/catalog.ts'
import type { TechnicalFaqItem } from '../../types/corporate.ts'
import type {
  ResolvedGradeTechnicalData,
  ResolvedProductFormTechnicalData,
} from '../../types/technical.ts'
import { isComingSoonEnabled } from '../site/comingSoon.ts'

export interface AeoKeyFact {
  label: string
  value: string
}

export interface AeoQuickAnswerBrief {
  eyebrow: string
  question: string
  answer: string
  facts: readonly AeoKeyFact[]
}

/* --------------------------------------------------------------------------
   1. CORPORATE, HOME, COMING SOON & CATALOGUE INDEX AEO BRIEFS + VISIBLE FAQS
   -------------------------------------------------------------------------- */

export const COMING_SOON_FAQS: readonly TechnicalFaqItem[] = [
  {
    id: 'cs-faq-what-is-gmh',
    question: 'What is Global Metal Hub and what industrial metals do you supply?',
    answer:
      'Global Metal Hub (GSTIN: 27CBYPC3668K1ZW), based in Mumbai, Maharashtra, India, is an independent B2B industrial metal supplier, stockist, and exporter covering 14 alloy families, 50 grades, and 15 product forms—including stainless steel, duplex and super duplex steel, carbon and alloy steel, aluminium, copper, brass, nickel alloys (Inconel, Hastelloy, Monel, Incoloy), and titanium.',
  },
  {
    id: 'cs-faq-order-before-launch',
    question: 'Can industrial buyers request quotations before the January 1, 2027 website launch?',
    answer:
      'Yes. Our Mumbai sales and export desk is fully operational today for domestic and international quotations. You can submit a structured RFQ directly on this page, email sales@gmhmetal.com, or call +91 7506690181.',
  },
  {
    id: 'cs-faq-manufacturer-or-supplier',
    question: 'Is Global Metal Hub a primary mill manufacturer or an industrial stockist and exporter?',
    answer:
      'Global Metal Hub operates strictly as an industrial metal supplier, stockist, and export trading house—not an OEM steel mill. This enables multi-alloy order consolidation across pipes, tubes, plates, sheets, coils, bars, wire, fittings, flanges, circles, rings, and structural sections.',
  },
  {
    id: 'cs-faq-mtc-documentation',
    question: 'Does Global Metal Hub coordinate Mill Test Certificates (MTC) and export packing?',
    answer:
      'Yes. Mill Test Certificates (such as EN 10204 3.1 where applicable), heat traceability records, buyer-nominated inspection support, and seaworthy export packing are coordinated in alignment with confirmed purchase order specifications.',
  },
]

export const HOME_AEO_FAQS: readonly TechnicalFaqItem[] = [
  {
    id: 'home-faq-portfolio',
    question: 'What industrial metals and product forms does Global Metal Hub supply?',
    answer:
      'Global Metal Hub supplies 14 alloy families across 50 verified grades and 15 product forms—including Stainless Steel, Duplex & Super Duplex Steel, Carbon & Alloy Steel, Aluminium, Brass, Copper, Nickel Alloys, Inconel, Hastelloy, Monel, Incoloy, and Titanium in pipes, tubes, plates, sheets, coils, round/flat/square/hex bars, rods, wires, fittings, flanges, circles, rings, and structural sections.',
  },
  {
    id: 'home-faq-business-model',
    question: 'Does Global Metal Hub manufacture metals or operate as a supplier, stockist, and exporter?',
    answer:
      'Global Metal Hub operates strictly as an industrial metal supplier, stockist, and international exporter headquartered in Mumbai, India (GSTIN: 27CBYPC3668K1ZW). We coordinate both ready-stock and mill-sourced supply across multiple alloy families without limiting buyers to a single mill.',
  },
  {
    id: 'home-faq-standards',
    question: 'Which international engineering standards are covered across Global Metal Hub specifications?',
    answer:
      'Catalogue specifications reference applicable international material, product, and dimensional standards including ASTM, ASME, EN, DIN, JIS, and API for ferrous, copper, nickel, and titanium alloys, and official Hindalco documentation (EN 15088, EN 485-2, EN 755-2, IS 733 / IS 5484, DNV/IRS marine approvals) exclusively for Aluminium.',
  },
  {
    id: 'home-faq-rfq',
    question: 'How do I request a B2B quotation or Mill Test Certificate (MTC) from Global Metal Hub?',
    answer:
      'Share your material category, alloy grade, product form, dimensions or pipe schedule, required quantity, governing standard, testing/MTC level, and delivery port via our Request a Quote page, email sales@gmhmetal.com, or call +91 7506690181.',
  },
]

export const CORPORATE_AEO_FAQS: Readonly<Record<string, readonly TechnicalFaqItem[]>> = {
  '/products': [
    {
      id: 'products-faq-hierarchy',
      question: 'How is the Global Metal Hub industrial metals catalogue organized?',
      answer:
        'Our catalogue follows a strict 3-level engineering hierarchy: 14 Material Categories (Level 1), 50 Alloy Grades (Level 2), and 342 assigned Grade × Product Form specifications across 15 product form types (Level 3), ensuring only technically assigned combinations are displayed.',
    },
    {
      id: 'products-faq-technical-data',
      question: 'What technical specification tables are available on Global Metal Hub product pages?',
      answer:
        'Each grade and product-form page provides verified chemical composition limits, form-specific mechanical properties, physical properties, international equivalent designations (UNS, EN, DIN, JIS), categorized ASTM/ASME/EN standards, and supply scope notices.',
    },
    {
      id: 'products-faq-aluminium-source',
      question: 'What technical reference is used for Aluminium grades in the catalogue?',
      answer:
        'All 9 Aluminium grades (1100, 2024, 3003, 5052, 5083, 6061, 6063, 6082, 7075) and 57 product-form pages use official Hindalco documentation exclusively, including 57 Hirakud-FRP EN 15088 Declarations of Performance and Renukoot EN 755-2 / DNV / IRS certificates, while disclosing that Global Metal Hub is an independent supplier and not Hindalco.',
    },
  ],
  '/about': [
    {
      id: 'about-faq-role',
      question: 'What is Global Metal Hub’s commercial role in the industrial metals supply chain?',
      answer:
        'Global Metal Hub operates as an independent industrial metal supplier, stockist, and export trading house based in Mumbai, Maharashtra, India (GSTIN: 27CBYPC3668K1ZW). We do not operate primary steel mills; instead, we consolidate multi-alloy stock and mill-sourced orders for domestic and global industrial buyers.',
    },
    {
      id: 'about-faq-office',
      question: 'Where is Global Metal Hub’s registered office located?',
      answer:
        'Global Metal Hub’s GST-registered office is at Floor No. 1, First Floor, Room No. 13, Plot No. 44, Chaurasia Bhavan, Durgadevi Street, Girgaon, 2nd Kumbharwada, Mumbai, Maharashtra – 400004, India.',
    },
    {
      id: 'about-faq-consolidate',
      question: 'Can Global Metal Hub consolidate multi-grade EPC bills of materials into one shipment?',
      answer:
        'Yes. Buyers can consolidate stainless steel, duplex, carbon steel, alloy steel, aluminium, copper, brass, nickel superalloys, and titanium across pipes, plates, bars, fittings, and flanges through a single coordinated export desk.',
    },
  ],
  '/industries': [
    {
      id: 'industries-faq-sectors',
      question: 'Which industrial sectors does Global Metal Hub supply?',
      answer:
        'Global Metal Hub supplies metals tailored to Oil & Gas, Petrochemical, Chemical Processing, Power Generation, Marine & Offshore, Desalination & Water Treatment, Pharmaceutical, Food & Beverage Processing, Aerospace & Defense engineering, and Heavy Fabrication.',
    },
    {
      id: 'industries-faq-marine-offshore',
      question: 'Which alloys are commonly requested for marine, seawater, and offshore environments?',
      answer:
        'Procurement teams commonly specify Duplex 2205 (UNS S32205), Super Duplex 2507 (UNS S32750), Stainless Steel 316L / 904L / 254 SMO, Copper & Brass alloys, Monel 400, Inconel 625, Titanium Grade 2, and Marine-Grade Aluminium 5083 (O / H111 / H321) / 5052 depending on temperature, chloride exposure, and code requirements.',
    },
    {
      id: 'industries-faq-high-temp',
      question: 'Which materials are catalogued for high-temperature boiler, furnace, and chemical service?',
      answer:
        'Our catalogue includes ASTM A106 Gr B and A335 P11/P22 chrome-moly alloy steels, SS 310S, SS 321, SS 347, Inconel 600/625/718, Incoloy 800/825, and Hastelloy C276/C22, matched to their form-specific ASTM/ASME standards.',
    },
  ],
  '/quality': [
    {
      id: 'quality-faq-mtc',
      question: 'Are Mill Test Certificates (MTC) supplied with industrial metal orders?',
      answer:
        'Yes. Mill Test Certificates—including EN 10204 3.1 where applicable—along with heat-number traceability, chemical analysis, and mechanical property records are coordinated with dispatches when specified on the purchase order.',
    },
    {
      id: 'quality-faq-tpi',
      question: 'Can Global Metal Hub accommodate buyer-nominated or third-party inspection (TPI)?',
      answer:
        'Yes. Witness testing, Positive Material Identification (PMI), visual/dimensional verification, and non-destructive testing (UT, RT, hydrotest, IGSCC) are arranged through approved supply partners and buyer-nominated inspection agencies per order requirements.',
    },
    {
      id: 'quality-faq-traceability',
      question: 'How is material traceability maintained between documentation and delivered metal?',
      answer:
        'Supplied pipes, plates, bars, fittings, and flanges carry stencilled or stamped heat/lot numbers, grade designations, sizes, and governing standard markings correlated directly to the accompanying Mill Test Certificate.',
    },
  ],
  '/coating-and-surface-treatments': [
    {
      id: 'coatings-faq-inhouse',
      question: 'Does Global Metal Hub perform coatings in-house or through approved supply partners?',
      answer:
        'Global Metal Hub operates as a supplier, stockist, and exporter. Pickling, passivation, mechanical polishing, electropolishing, hot-dip galvanizing, and protective pipe coatings (FBE, 3LPE, epoxy) are coordinated on an enquiry basis through qualified mills and approved processing partners.',
    },
    {
      id: 'coatings-faq-finishes',
      question: 'Which stainless steel and aluminium surface finishes can be requested?',
      answer:
        'Depending on grade and product form, buyers may specify stainless finishes such as No.1 (hot-rolled annealed & pickled), 2B, BA (Bright Annealed), No.4 satin, Hairline, or No.8 mirror, and aluminium mill finish or coil-coated / anodized options confirmed per enquiry.',
    },
  ],
  '/contact': [
    {
      id: 'contact-faq-direct',
      question: 'How can I contact the Global Metal Hub sales and export desk directly?',
      answer:
        'Reach our Mumbai trade desk directly by email at sales@gmhmetal.com or by telephone at +91 7506690181, or submit a structured enquiry using the form on this page.',
    },
    {
      id: 'contact-faq-gstin',
      question: 'What are Global Metal Hub’s registered trade name, GSTIN, and office address?',
      answer:
        'Trade Name: GLOBAL METAL HUB | GSTIN: 27CBYPC3668K1ZW | Registered Office: Floor No. 1, First Floor, Room No. 13, Plot No. 44, Chaurasia Bhavan, Durgadevi Street, Girgaon, 2nd Kumbharwada, Mumbai, Maharashtra – 400004, India.',
    },
  ],
  '/request-a-quote': [
    {
      id: 'rfq-faq-required',
      question: 'What details should I include for the fastest industrial metal quotation?',
      answer:
        'Provide your material category, alloy grade (e.g., SS 316L, Duplex 2205, Al 5083-H321, Inconel 625), product form, exact dimensions or pipe schedule, applicable standard, required quantity, MTC/testing scope, and delivery city or destination port.',
    },
    {
      id: 'rfq-faq-boq',
      question: 'Can I attach a multi-line Bill of Materials (BOQ) or technical drawing?',
      answer:
        'Yes. Our quotation form validates PDF, Excel (.xlsx/.xls), CSV, and Word BOQ attachments and also generates a structured summary you can dispatch immediately via email to sales@gmhmetal.com.',
    },
  ],
  '/calculators': [
    {
      id: 'calc-index-faq-separate',
      question: 'Why does Global Metal Hub provide separate calculators for each metal product form?',
      answer:
        'Pipes, tubes, sheets, plates, coils, bars, wire, circles, rings, structural sections, butt-weld elbows, and flanges all require distinct dimensional inputs and engineering formulas. Separating each calculator avoids forcing incompatible parameters—such as pipe schedules, coil OD/PIW, hex across-flats, or flange bolt-hole deductions—into one generic form.',
    },
    {
      id: 'calc-index-faq-densities',
      question: 'Where do the alloy densities in Global Metal Hub calculators come from?',
      answer:
        'All 41 non-Aluminium grades pull verified room-temperature (~20 °C) reference densities directly from Global Metal Hub’s central technical database (sourced from ASM Handbooks, ASME BPVC, CDA, Outokumpu/Alleima, Special Metals, Haynes, and TIMET). For Aluminium, Global Metal Hub follows an exclusive Hindalco reference policy and flags numerical density as pending Hindalco TDS confirmation so unverified third-party constants are never silently assumed.',
    },
    {
      id: 'calc-index-faq-tolerances',
      question: 'Are calculated weights exact dispatch weights or theoretical engineering estimates?',
      answer:
        'All calculator outputs represent theoretical nominal weights based on ideal geometry and room-temperature reference density. Actual mill dispatch weight can vary within standard dimensional and rolling tolerances (such as ASTM A312/A106 wall tolerances or ASTM A480/A20 plate crown), and complex forged components like ASME B16.5 hubbed flanges or B16.9 tees require standard dimensional weight tables.',
    },
  ],
}

export function getHomeEffectiveFaqs(): readonly TechnicalFaqItem[] {
  return isComingSoonEnabled() ? COMING_SOON_FAQS : HOME_AEO_FAQS
}

export function getCorporateAeoBrief(pathname: string): AeoQuickAnswerBrief | null {
  switch (pathname) {
    case '/products':
      return {
        eyebrow: 'Quick Catalogue Summary',
        question: 'What is included in the Global Metal Hub industrial metals catalogue?',
        answer:
          'Global Metal Hub catalogues 14 ferrous, non-ferrous, nickel-superalloy, and specialty metal families spanning 50 grades and 342 strictly assigned grade-by-product-form specifications across pipes, tubes, plates, sheets, coils, bars, rods, wires, fittings, flanges, circles, rings, and structural sections.',
        facts: [
          { label: 'Alloy Families', value: '14 Material Categories' },
          { label: 'Catalogued Grades', value: '50 Industrial Grades' },
          { label: 'Product Forms', value: '15 Master Forms (342 Specs)' },
          { label: 'Supply Model', value: 'Supplier · Stockist · Exporter' },
        ],
      }
    case '/about':
      return {
        eyebrow: 'Company Quick Answer',
        question: 'Who is Global Metal Hub?',
        answer:
          'Global Metal Hub (GSTIN: 27CBYPC3668K1ZW) is a Mumbai, India-based B2B industrial metal supplier, stockist, and international exporter consolidating multi-alloy orders across stainless steel, duplex, carbon and alloy steel, aluminium, copper, brass, nickel alloys, and titanium with coordinated Mill Test Certificates.',
        facts: [
          { label: 'Trade Name', value: 'GLOBAL METAL HUB' },
          { label: 'GSTIN', value: '27CBYPC3668K1ZW' },
          { label: 'Headquarters', value: 'Mumbai, Maharashtra, India' },
          { label: 'Role', value: 'Supplier · Stockist · Exporter' },
        ],
      }
    case '/industries':
      return {
        eyebrow: 'Sector Supply Summary',
        question: 'Which industries does Global Metal Hub supply industrial alloys to?',
        answer:
          'Global Metal Hub supplies corrosion-resistant, high-temperature, and structural metals to Oil & Gas, Petrochemical, Chemical Processing, Power Generation, Marine & Offshore, Desalination, Pharmaceutical, Food Processing, and Heavy Engineering contractors worldwide.',
        facts: [
          { label: 'Core Sectors', value: 'Energy, Chemical, Marine, EPC' },
          { label: 'Alloy Coverage', value: '14 Families / 50 Grades' },
          { label: 'Documentation', value: 'EN 10204 3.1 MTC on Request' },
          { label: 'Dispatch Scope', value: 'Domestic India & Global Export' },
        ],
      }
    case '/quality':
      return {
        eyebrow: 'Quality & Traceability Summary',
        question: 'How does Global Metal Hub support material quality and traceability?',
        answer:
          'Global Metal Hub coordinates heat-traceable supply aligned to specified ASTM, ASME, EN, DIN, JIS, or API standards, supporting Mill Test Certificates (EN 10204 3.1 where applicable), Positive Material Identification (PMI), NDT, and buyer-nominated third-party inspection per purchase order.',
        facts: [
          { label: 'Certification Support', value: 'Mill Test Certificates (MTC)' },
          { label: 'Traceability', value: 'Heat / Lot Stamping & Marking' },
          { label: 'Inspection', value: 'Buyer & Third-Party (TPI) Support' },
          { label: 'Standards Scope', value: 'ASTM · ASME · EN · DIN · JIS · API' },
        ],
      }
    case '/coating-and-surface-treatments':
      return {
        eyebrow: 'Surface Finish Quick Answer',
        question: 'Which surface finishes and protective coatings can Global Metal Hub coordinate?',
        answer:
          'Through qualified mills and approved processing partners, Global Metal Hub coordinates pickling and passivation, mechanical and mirror polishing (2B, BA, No.4, Hairline, No.8), hot-dip galvanizing, and protective epoxy/FBE/3LPE coatings on an enquiry basis matched to alloy and form.',
        facts: [
          { label: 'Execution Model', value: 'Mill & Approved Supply Network' },
          { label: 'Flat Finishes', value: 'No.1, 2B, BA, No.4, Mirror, Mill' },
          { label: 'Pipe Protection', value: 'Pickling, Galvanizing, Epoxy/3LPE' },
          { label: 'Confirmation', value: 'Per Grade, Form & Order Volume' },
        ],
      }
    case '/technical-resources':
      return {
        eyebrow: 'Technical Reference Summary',
        question: 'What engineering guides are included in Global Metal Hub Technical Resources?',
        answer:
          'Our Technical Resources library provides metallurgical comparisons (such as SS 304 vs 316L, Duplex 2205 vs 2507, and Aluminium alloys), international standards matrices (ASTM, ASME, EN, DIN, JIS), ASME B36.10M/B36.19M pipe schedule guidance, and theoretical weight inputs.',
        facts: [
          { label: 'Coverage', value: 'Standards, Grades & Pipe Schedules' },
          { label: 'Verified Grades', value: '50 Industrial Alloy Profiles' },
          { label: 'Aluminium Reference', value: 'Exclusive Hindalco Documentation' },
          { label: 'Use Case', value: 'Procurement & Engineering Screening' },
        ],
      }
    case '/contact':
      return {
        eyebrow: 'Direct Trade Desk Summary',
        question: 'How do you contact Global Metal Hub in Mumbai, India?',
        answer:
          'Contact Global Metal Hub’s industrial sales and export desk at sales@gmhmetal.com or +91 7506690181. Our GST-registered office (GSTIN: 27CBYPC3668K1ZW) is located at Chaurasia Bhavan, Durgadevi Street, Girgaon, 2nd Kumbharwada, Mumbai – 400004, India.',
        facts: [
          { label: 'Sales Email', value: 'sales@gmhmetal.com' },
          { label: 'Direct Phone', value: '+91 7506690181' },
          { label: 'GSTIN', value: '27CBYPC3668K1ZW' },
          { label: 'Location', value: '2nd Kumbharwada, Mumbai 400004' },
        ],
      }
    case '/request-a-quote':
      return {
        eyebrow: 'Quotation Process Summary',
        question: 'How does the Global Metal Hub B2B Request a Quote process work?',
        answer:
          'Select your material category, alloy grade, and product form—or enter custom BOQ details with dimensions, quantity, governing standard, and delivery port—to validate and dispatch a structured RFQ directly to our Mumbai sales and export desk.',
        facts: [
          { label: 'Direct Sales Desk', value: 'sales@gmhmetal.com' },
          { label: 'Catalogue Auto-Fill', value: '14 Materials · 50 Grades · 15 Forms' },
          { label: 'BOQ Formats', value: 'PDF, XLSX, XLS, CSV, DOCX' },
          { label: 'Scope', value: 'Domestic India & Worldwide Export' },
        ],
      }
    case '/calculators':
      return {
        eyebrow: 'Engineering Calculators Summary',
        question: 'Which metal weight calculators are available on Global Metal Hub?',
        answer:
          'Global Metal Hub provides 15 dedicated product-specific calculators covering Pipes, Tubes (Round/BWG, Square, Rectangular), Sheets, Plates, Coils (3-way Weight/Length/OD), Round/Flat/Square/Hex Bars, Wire, Circles, Seamless Rings, Structural Sections, Butt-Weld Elbows, and Plate/Blind Flanges—linked directly to verified alloy densities and transparent assumption flags.',
        facts: [
          { label: 'Dedicated Tools', value: '15 Product Calculators' },
          { label: 'Alloy Coverage', value: '41 Verified Densities + Custom' },
          { label: 'Aluminium Policy', value: 'Hindalco TDS Flagged Explicitly' },
          { label: 'RFQ Handoff', value: 'One-Click Spec Prefill' },
        ],
      }
    default:
      return null
  }
}

export function buildCalculatorAeoBrief(
  calculator: CalculatorDefinition,
): AeoQuickAnswerBrief {
  return {
    eyebrow: 'Documented Formula Summary',
    question: calculator.aeoQuestion,
    answer: calculator.aeoAnswer,
    facts: [
      { label: 'Product Scope', value: calculator.shortTitle },
      { label: 'Formula Basis', value: calculator.formulaBadge },
      {
        label: 'Density Source',
        value: '41 Verified Grades + Custom',
      },
      {
        label: 'Calculation Status',
        value: calculator.hasApproximationNote
          ? 'Geometric Model (Assumptions Flagged)'
          : 'Exact Nominal Geometry',
      },
    ],
  }
}

/* --------------------------------------------------------------------------
   2. DYNAMIC AEO DIRECT-ANSWER BRIEFS FOR ALL 406 PRODUCT PAGES
   -------------------------------------------------------------------------- */

function formatMetricRange(
  min: number | null,
  max: number | null,
  typical: number | null | undefined,
  unit: string,
  displayValue?: string,
): string {
  if (displayValue) return `${displayValue} ${unit}`.trim()
  if (min !== null && max !== null) return `${min}–${max} ${unit}`.trim()
  if (min !== null) return `≥ ${min} ${unit}`.trim()
  if (max !== null) return `≤ ${max} ${unit}`.trim()
  if (typical !== null && typical !== undefined) return `~${typical} ${unit}`.trim()
  return ''
}

export function buildMaterialAeoBrief(params: {
  material: MaterialCategory
  productFormNames: readonly string[]
  primaryStandards: readonly string[]
  isAluminiumHindalco: boolean
}): AeoQuickAnswerBrief {
  const { material, productFormNames, primaryStandards, isAluminiumHindalco } = params
  const gradePreview = material.grades
    .slice(0, 6)
    .map((g) => g.name)
    .join(', ')
  const formPreview = productFormNames.slice(0, 6).join(', ')
  const totalOfferings = material.grades.reduce(
    (sum, g) => sum + g.availableProducts.length,
    0,
  )

  if (isAluminiumHindalco) {
    return {
      eyebrow: 'Quick Technical Answer',
      question: `What Aluminium grades and product forms does Global Metal Hub supply?`,
      answer: `Global Metal Hub independently supplies ${material.grades.length} industrial Aluminium alloys (${gradePreview}${material.grades.length > 6 ? ', and more' : ''}) across ${productFormNames.length} product forms (${formPreview}) covering ${totalOfferings} grade-form specifications. All Aluminium technical parameters exclusively cite official Hindalco documentation (including 57 Hirakud-FRP EN 15088 DoPs and Renukoot EN 755-2 / DNV / IRS certificates).`,
      facts: [
        { label: 'Catalogued Grades', value: `${material.grades.length} Alloys (1xxx–7xxx)` },
        { label: 'Product Forms', value: `${productFormNames.length} Forms (${totalOfferings} Specs)` },
        { label: 'Exclusive Reference', value: 'Hindalco (34 Official Sources)' },
        { label: 'Commercial Role', value: 'Independent Supplier & Exporter' },
      ],
    }
  }

  return {
    eyebrow: 'Quick Technical Answer',
    question: `What ${material.name} grades, standards, and product forms are available?`,
    answer: `Global Metal Hub supplies ${material.grades.length} industrial ${material.name.toLowerCase()} grades (${gradePreview}${material.grades.length > 6 ? ', and more' : ''}) across ${productFormNames.length} product forms (${formPreview}), totaling ${totalOfferings} assigned grade-form configurations${primaryStandards.length > 0 ? ` aligned to governing standards such as ${primaryStandards.slice(0, 3).join(', ')}` : ''}.`,
    facts: [
      { label: 'Available Grades', value: `${material.grades.length} Verified Grades` },
      { label: 'Product Forms', value: `${productFormNames.length} Forms (${totalOfferings} Specs)` },
      {
        label: 'Key Standards',
        value:
          primaryStandards.length > 0
            ? primaryStandards.slice(0, 2).join(' · ')
            : 'Per Grade Specification',
      },
      { label: 'Supply Model', value: 'Supplier · Stockist · Exporter' },
    ],
  }
}

export function buildGradeAeoBrief(params: {
  material: MaterialCategory
  grade: MaterialGrade
  gradeTech: ResolvedGradeTechnicalData
  productFormNames: readonly string[]
}): AeoQuickAnswerBrief {
  const { material, grade, gradeTech, productFormNames } = params
  const alExt = gradeTech.aluminiumExtension
  const eq = gradeTech.equivalents
  const stdCodes = gradeTech.standards
    .filter((s) => s.category === 'product' || s.category === 'material')
    .slice(0, 3)
    .map((s) => s.code.split('(')[0].trim())

  if (alExt) {
    const tempers = alExt.applicableTempers.map((t) => t.code)
    const enLabel = eq?.enNumber ?? eq?.enName ?? grade.commonAliases[0] ?? grade.name
    const dopSummary = alExt.dopMechanicalMatrix
      ? `Hindalco Hirakud-FRP publishes ${alExt.dopMechanicalMatrix.rows.length} official EN 15088:2005 Declarations of Performance for flat-rolled stock.`
      : `Numerical chemical and mechanical limits are confirmed from official Hindalco Technical Datasheets and Mill Test Certificates per order.`

    return {
      eyebrow: 'Quick Technical Answer',
      question: `What is ${grade.name} and what specifications apply?`,
      answer: `${grade.name} (${enLabel}) is a wrought aluminium alloy catalogued by Global Metal Hub across ${productFormNames.length} product forms (${productFormNames.slice(0, 5).join(', ')})${tempers.length > 0 ? ` with Hindalco-documented tempers including ${tempers.slice(0, 5).join(', ')}` : ''}. ${dopSummary}`,
      facts: [
        { label: 'Alloy Designation', value: enLabel },
        {
          label: 'Documented Tempers',
          value: tempers.length > 0 ? tempers.slice(0, 4).join(', ') : 'Per Hindalco TDS',
        },
        {
          label: 'Hindalco Standards',
          value: stdCodes.length > 0 ? stdCodes.slice(0, 2).join(' · ') : 'Hindalco TDS / MTC',
        },
        { label: 'Supplied Forms', value: `${productFormNames.length} Forms (Independent Supply)` },
      ],
    }
  }

  const designationParts: string[] = []
  if (gradeTech.unsNumber) designationParts.push(gradeTech.unsNumber)
  if (eq?.enNumber) designationParts.push(`EN ${eq.enNumber}`)
  if (eq?.enName) designationParts.push(eq.enName)
  const designationSummary =
    designationParts.length > 0 ? designationParts.join(' / ') : material.name

  const chemHighlights =
    gradeTech.chemicalComposition?.status === 'verified'
      ? [
          ...gradeTech.chemicalComposition.elements.filter(
            (el) =>
              !el.isBalance &&
              el.symbol !== 'P' &&
              el.symbol !== 'S' &&
              el.symbol !== 'Si',
          ),
          ...gradeTech.chemicalComposition.elements.filter(
            (el) => el.symbol === 'Si',
          ),
        ]
          .slice(0, 5)
          .map((el) => {
            const limit =
              el.displayValue ??
              (el.min !== null && el.max !== null
                ? `${el.min}–${el.max}%`
                : el.max !== null
                  ? `≤${el.max}%`
                  : el.min !== null
                    ? `≥${el.min}%`
                    : '')
            return `${el.symbol} ${limit}`
          })
          .join(', ')
      : ''

  const firstMechSet =
    gradeTech.mechanicalProperties?.status === 'verified'
      ? gradeTech.mechanicalProperties.sets[0]
      : undefined
  const uts = firstMechSet?.properties.find((p) =>
    p.label.toLowerCase().includes('tensile'),
  )
  const ys = firstMechSet?.properties.find((p) =>
    p.label.toLowerCase().includes('yield'),
  )
  const mechSnippet = [
    uts
      ? `Tensile ${formatMetricRange(uts.min, uts.max, uts.typical, uts.unit, uts.displayValue)}`
      : '',
    ys
      ? `Yield ${formatMetricRange(ys.min, ys.max, ys.typical, ys.unit, ys.displayValue)}`
      : '',
  ]
    .filter(Boolean)
    .join(', ')

  const densityProp =
    gradeTech.physicalProperties?.status === 'verified'
      ? gradeTech.physicalProperties.properties.find((p) =>
          p.label.toLowerCase().includes('density'),
        )
      : undefined
  const densityText = densityProp
    ? `${densityProp.value} ${densityProp.unit}`.trim()
    : ''

  return {
    eyebrow: 'Quick Technical Answer',
    question: `What is ${grade.name}${gradeTech.unsNumber ? ` (${gradeTech.unsNumber})` : ''} and what are its verified properties?`,
    answer: `${grade.name} (${designationSummary}) is an industrial ${material.name.toLowerCase()} grade supplied by Global Metal Hub in ${productFormNames.length} forms (${productFormNames.slice(0, 5).join(', ')}).${chemHighlights ? ` Key verified chemistry (${gradeTech.chemicalComposition?.sourceStandard}): ${chemHighlights}.` : ''}${mechSnippet && firstMechSet ? ` Reference mechanical benchmarks (${firstMechSet.sourceStandard}): ${mechSnippet}.` : ''}`,
    facts: [
      { label: 'Designations', value: designationSummary },
      {
        label: 'Primary Standards',
        value: stdCodes.length > 0 ? stdCodes.slice(0, 2).join(' · ') : 'Per Order Standard',
      },
      {
        label: mechSnippet ? 'Mechanical Benchmark' : 'Physical Density',
        value: mechSnippet || densityText || 'Form-Specific Table Below',
      },
      { label: 'Supplied Forms', value: `${productFormNames.length} Assigned Product Forms` },
    ],
  }
}

export function buildProductFormAeoBrief(params: {
  material: MaterialCategory
  grade: MaterialGrade
  productType: ProductType
  formTech: ResolvedProductFormTechnicalData | null
  supplyConditions: readonly string[]
}): AeoQuickAnswerBrief {
  const { material, grade, productType, formTech, supplyConditions } = params
  const pageTitle = `${grade.name} ${productType.name}`
  const gradeTech = formTech?.gradeTechnical
  const alExt = formTech?.aluminiumExtension
  const eq = gradeTech?.equivalents

  const prodStds = (formTech?.formStandards ?? [])
    .filter((s) => s.category === 'product' || s.category === 'material')
    .slice(0, 2)
    .map((s) => s.code.split('(')[0].trim())

  const dimStds = (formTech?.formStandards ?? [])
    .filter((s) => s.category === 'dimensional')
    .slice(0, 2)
    .map((s) => s.code.split('(')[0].trim())

  if (alExt) {
    const tempers = alExt.applicableTempers.map((t) => t.code)
    const enLabel = eq?.enNumber ?? eq?.enName ?? grade.name
    const dopSentence = alExt.dopMechanicalMatrix
      ? `Verified against ${alExt.dopMechanicalMatrix.rows.length} Hindalco Hirakud-FRP EN 15088:2005 Declarations of Performance across thickness-specific temper ranges.`
      : `Governing mechanical and chemical values are verified against official Hindalco Technical Datasheets and Mill Test Certificates per enquiry.`

    return {
      eyebrow: 'Quick Product Answer',
      question: `What standards and tempers apply to ${pageTitle}?`,
      answer: `${pageTitle} (${enLabel}) are independently supplied by Global Metal Hub as an industrial stockist and exporter${prodStds.length > 0 ? ` referencing Hindalco-documented specifications including ${prodStds.join(', ')}` : ''}${tempers.length > 0 ? ` in documented tempers such as ${tempers.slice(0, 5).join(', ')}` : ''}. ${dopSentence}`,
      facts: [
        { label: 'Alloy & Form', value: `${enLabel} · ${productType.name}` },
        {
          label: 'Hindalco Standards',
          value: prodStds.length > 0 ? prodStds.join(' · ') : 'Hindalco TDS / MTC',
        },
        {
          label: 'Documented Tempers',
          value: tempers.length > 0 ? tempers.slice(0, 4).join(', ') : 'Confirm on RFQ',
        },
        { label: 'Supply Basis', value: 'Independent Stockist & Exporter' },
      ],
    }
  }

  const designation = [
    gradeTech?.unsNumber,
    eq?.enNumber ? `EN ${eq.enNumber}` : null,
  ]
    .filter(Boolean)
    .join(' / ')

  const primaryMech = formTech?.applicableMechanicalSets[0]
  const uts = primaryMech?.properties.find((p) =>
    p.label.toLowerCase().includes('tensile'),
  )
  const ys = primaryMech?.properties.find((p) =>
    p.label.toLowerCase().includes('yield'),
  )
  const elong = primaryMech?.properties.find((p) =>
    p.label.toLowerCase().includes('elongation'),
  )
  const mechSummary = [
    uts
      ? `UTS ${formatMetricRange(uts.min, uts.max, uts.typical, uts.unit, uts.displayValue)}`
      : '',
    ys
      ? `Yield ${formatMetricRange(ys.min, ys.max, ys.typical, ys.unit, ys.displayValue)}`
      : '',
    elong
      ? `Elongation ${formatMetricRange(elong.min, elong.max, elong.typical, elong.unit, elong.displayValue)}`
      : '',
  ]
    .filter(Boolean)
    .join(', ')

  const conditionText =
    supplyConditions.length > 0
      ? supplyConditions.slice(0, 3).join(', ')
      : primaryMech?.condition ?? 'Per governing standard'

  return {
    eyebrow: 'Quick Product Answer',
    question: `What standards and mechanical properties apply to ${pageTitle}?`,
    answer: `${pageTitle}${designation ? ` (${designation})` : ''} are ${material.name.toLowerCase()} ${productType.name.toLowerCase()} supplied by Global Metal Hub${prodStds.length > 0 ? ` to ${prodStds.join(' / ')}` : ''}${dimStds.length > 0 ? ` with dimensional tolerances per ${dimStds.join(' / ')}` : ''}.${mechSummary && primaryMech ? ` ${primaryMech.sourceStandard} (${primaryMech.condition}) specifies ${mechSummary}.` : ''} Available on enquiry with EN 10204 3.1 Mill Test Certificates.`,
    facts: [
      {
        label: 'Grade Designation',
        value: designation || grade.name,
      },
      {
        label: 'Governing Standards',
        value:
          [...prodStds.slice(0, 1), ...dimStds.slice(0, 1)].join(' · ') ||
          'Per Order Standard',
      },
      {
        label: mechSummary ? 'Mechanical Benchmark' : 'Supply Conditions',
        value: mechSummary || conditionText,
      },
      {
        label: 'Supply Model',
        value: 'Stockist & Exporter · MTC on Request',
      },
    ],
  }
}
