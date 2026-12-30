/**
 * Global Metal Hub — Automated Functional, Hierarchy & Live HTTP QA Suite
 *
 * Pure Node + TypeScript verification script (zero Vite-only imports).
 * Verifies:
 * 1. Complete 3-level product hierarchy integrity across src/data/ & dist/
 * 2. Strict isolation of assigned product forms (unassigned forms NEVER emitted)
 * 3. Frontend enquiry validation & attachment guards
 * 4. Live HTTP static server probe across 22 OK routes + 4 true HTTP 404 probes
 */

import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import {
  validateAttachmentFile,
  validateEnquiryForm,
} from '../src/lib/enquiry/validation.ts'
import type { MaterialCategory, ProductType } from '../src/types/catalog.ts'
import type { ContactPageData } from '../src/types/corporate.ts'
import type { EnquiryFormValues } from '../src/types/enquiry.ts'
import type { SiteConfig } from '../src/types/site.ts'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '..')
const DATA_DIR = path.join(ROOT_DIR, 'src', 'data')
const DIST_DIR = path.join(ROOT_DIR, 'dist')

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

function readJson<T>(filePath: string): T {
  return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T
}

function testProductHierarchyAndBuildIsolation(): void {
  const materialsDir = path.join(DATA_DIR, 'materials')
  const materialFiles = fs
    .readdirSync(materialsDir)
    .filter((f) => f.endsWith('.json'))
  const materials = materialFiles.map((f) =>
    readJson<MaterialCategory>(path.join(materialsDir, f)),
  )
  const productTypes = readJson<ProductType[]>(
    path.join(DATA_DIR, 'product-types', 'product-types.json'),
  )
  const productTypeById = new Map(productTypes.map((pt) => [pt.id, pt]))

  assert.equal(materials.length, 14, 'Expected 14 material categories')
  assert.equal(productTypes.length, 15, 'Expected 15 registered product types')

  let totalGrades = 0
  let totalOfferings = 0
  let unassignedVerifiedAbsent = 0

  for (const material of materials) {
    const matHtml = path.join(
      DIST_DIR,
      'products',
      material.slug,
      'index.html',
    )
    assert.ok(fs.existsSync(matHtml), `Missing built material page: ${matHtml}`)

    for (const grade of material.grades) {
      totalGrades += 1
      assert.equal(grade.materialId, material.id)

      const gradeHtmlPath = path.join(
        DIST_DIR,
        'products',
        material.slug,
        grade.slug,
        'index.html',
      )
      assert.ok(
        fs.existsSync(gradeHtmlPath),
        `Missing built grade page: ${gradeHtmlPath}`,
      )

      const assignedSlugs = new Set<string>()
      for (const assignment of grade.availableProducts) {
        const pt = productTypeById.get(assignment.productTypeId)
        assert.ok(pt, `Unknown productTypeId ${assignment.productTypeId}`)
        assignedSlugs.add(pt.slug)
        totalOfferings += 1

        const formHtmlPath = path.join(
          DIST_DIR,
          'products',
          material.slug,
          grade.slug,
          pt.slug,
          'index.html',
        )
        assert.ok(
          fs.existsSync(formHtmlPath),
          `Missing built product form page: ${formHtmlPath}`,
        )
      }

      // Verify ZERO unassigned product forms were emitted for this grade
      for (const pt of productTypes) {
        if (!assignedSlugs.has(pt.slug)) {
          const forbiddenPath = path.join(
            DIST_DIR,
            'products',
            material.slug,
            grade.slug,
            pt.slug,
            'index.html',
          )
          assert.equal(
            fs.existsSync(forbiddenPath),
            false,
            `Unassigned product form emitted in dist: ${forbiddenPath}`,
          )
          unassignedVerifiedAbsent += 1
        }
      }
    }
  }

  assert.equal(totalGrades, 50, 'Expected 50 material grades')
  assert.equal(totalOfferings, 342, 'Expected 342 assigned grade×product offerings')
  assert.equal(
    unassignedVerifiedAbsent,
    50 * 15 - 342,
    'Expected all 408 unassigned grade×form combinations absent from dist/',
  )

  // Verify every single built Grade and Product Form HTML page contains populated technical tables & zero empty tbody
  let verifiedTechPages = 0
  for (const material of materials) {
    const matHtml = fs.readFileSync(
      path.join(DIST_DIR, 'products', material.slug, 'index.html'),
      'utf8',
    )
    assert.ok(
      matHtml.includes('id="standards"') && matHtml.includes('id="technical-faqs"'),
      `Material page ${material.slug} missing expanded technical sections`,
    )
    verifiedTechPages += 1

    for (const grade of material.grades) {
      const gradeHtml = fs.readFileSync(
        path.join(DIST_DIR, 'products', material.slug, grade.slug, 'index.html'),
        'utf8',
      )
      assert.ok(
        gradeHtml.includes('id="chemical-composition"') &&
          gradeHtml.includes('id="mechanical-properties"') &&
          gradeHtml.includes('id="physical-properties"') &&
          gradeHtml.includes('id="applicable-standards"') &&
          gradeHtml.includes('id="grade-equivalents"') &&
          gradeHtml.includes('id="technical-faqs"'),
        `Grade page ${material.slug}/${grade.slug} missing technical tables/sections`,
      )
      assert.equal(
        /<tbody>\s*<\/tbody>/.test(gradeHtml),
        false,
        `Grade page ${material.slug}/${grade.slug} rendered an empty table`,
      )
      verifiedTechPages += 1

      for (const assignment of grade.availableProducts) {
        const pt = productTypeById.get(assignment.productTypeId)!
        const formHtml = fs.readFileSync(
          path.join(
            DIST_DIR,
            'products',
            material.slug,
            grade.slug,
            pt.slug,
            'index.html',
          ),
          'utf8',
        )
        assert.ok(
          formHtml.includes('id="product-specifications"') &&
            formHtml.includes('id="chemical-composition"') &&
            formHtml.includes('id="mechanical-properties"') &&
            formHtml.includes('id="physical-properties"') &&
            formHtml.includes('id="product-standards"') &&
            formHtml.includes('id="technical-faqs"'),
          `Product form page ${material.slug}/${grade.slug}/${pt.slug} missing expanded technical sections`,
        )
        assert.equal(
          /<tbody>\s*<\/tbody>/.test(formHtml),
          false,
          `Product form page ${material.slug}/${grade.slug}/${pt.slug} rendered an empty table`,
        )
        verifiedTechPages += 1
      }
    }
  }
  assert.equal(verifiedTechPages, 406, 'Expected all 406 product pages expanded & verified')

  // Spot-check form-specific standards & mechanical accuracy across distinct forms
  const ss304PipeHtml = fs.readFileSync(
    path.join(DIST_DIR, 'products', 'stainless-steel', '304', 'pipes', 'index.html'),
    'utf8',
  )
  assert.ok(
    ss304PipeHtml.includes('ASTM A312/A312M') && ss304PipeHtml.includes('ASME B36.19M') && ss304PipeHtml.includes('≥ 35'),
    'SS 304 Pipes must show ASTM A312, ASME B36.19M, and pipe 35% elongation',
  )

  const ss304PlateHtml = fs.readFileSync(
    path.join(DIST_DIR, 'products', 'stainless-steel', '304', 'plates', 'index.html'),
    'utf8',
  )
  assert.ok(
    ss304PlateHtml.includes('ASTM A240/A240M') && ss304PlateHtml.includes('≥ 40') && !ss304PlateHtml.includes('ASME B36.19M'),
    'SS 304 Plates must show ASTM A240 plate 40% elongation and NEVER pipe ASME B36.19M',
  )

  const a106FlangeHtml = fs.readFileSync(
    path.join(DIST_DIR, 'products', 'carbon-steel', 'a106-grade-b', 'flanges', 'index.html'),
    'utf8',
  )
  assert.ok(
    a106FlangeHtml.includes('ASTM A105/A105M') && a106FlangeHtml.includes('ASME B16.5'),
    'A106 Grade B Flanges must correctly reference mating ASTM A105 and ASME B16.5',
  )

  const monelK500PipeHtml = fs.readFileSync(
    path.join(DIST_DIR, 'products', 'monel', 'k500', 'pipes', 'index.html'),
    'utf8',
  )
  assert.ok(
    monelK500PipeHtml.includes('BS 3074 NA18'),
    'Monel K500 Pipes must reference BS 3074 NA18 (not Monel 400 ASTM B165)',
  )

  // Verify ALL 67 Aluminium pages adhere STRICTLY to the Exclusive Hindalco Reference Policy
  const aluminiumMaterial = materials.find((m) => m.id === 'aluminium')
  assert.ok(aluminiumMaterial, 'Aluminium material category missing')
  const FORBIDDEN_ALUMINIUM_TOKENS = [
    'Aluminum Association Teal Sheets',
    'ASM Handbook',
    'ASTM B209',
    'ASTM B210',
    'ASTM B211',
    'ASTM B221',
    'ASTM B241',
    'ASTM B247',
    'ASTM B308',
    'ASTM B361',
    'ASTM B557',
    'ASTM B928',
    'ANSI H35.2',
    'UNS A9',
  ]

  const alPagePaths: string[] = [
    path.join(DIST_DIR, 'products', 'aluminium', 'index.html'),
  ]
  for (const grade of aluminiumMaterial.grades) {
    alPagePaths.push(
      path.join(DIST_DIR, 'products', 'aluminium', grade.slug, 'index.html'),
    )
    for (const assignment of grade.availableProducts) {
      const pt = productTypeById.get(assignment.productTypeId)!
      alPagePaths.push(
        path.join(
          DIST_DIR,
          'products',
          'aluminium',
          grade.slug,
          pt.slug,
          'index.html',
        ),
      )
    }
  }
  assert.equal(alPagePaths.length, 67, 'Expected exactly 67 Aluminium pages (1 + 9 + 57)')

  for (const alPath of alPagePaths) {
    const html = fs.readFileSync(alPath, 'utf8')
    const rel = path.relative(DIST_DIR, alPath)
    assert.ok(
      html.includes('id="hindalco-sources"') &&
        html.includes('https://www.hindalco.com/'),
      `Aluminium page ${rel} missing official Hindalco source references section`,
    )
    assert.ok(
      html.includes('not Hindalco') ||
        html.includes('<strong>not</strong> Hindalco'),
      `Aluminium page ${rel} missing commercial independence disclosure`,
    )
    for (const token of FORBIDDEN_ALUMINIUM_TOKENS) {
      assert.equal(
        html.includes(token),
        false,
        `Aluminium page ${rel} leaked forbidden non-Hindalco token: "${token}"`,
      )
    }
  }

  // Spot-check Aluminium form-specific separation & exact Hindalco Hirakud DoP / DNV / IRS / Dedal / HAAL data
  const al3003Sheet = fs.readFileSync(
    path.join(DIST_DIR, 'products', 'aluminium', '3003', 'sheets', 'index.html'),
    'utf8',
  )
  assert.ok(
    al3003Sheet.includes('145 – 185 MPa') &&
      al3003Sheet.includes('2T at 90°') &&
      al3003Sheet.includes('AA3003-H14-(1.5 to 3.0)'),
    'Aluminium 3003 Sheets must include verified Hindalco Hirakud-FRP DoP mechanical matrix',
  )

  const al3003Tube = fs.readFileSync(
    path.join(DIST_DIR, 'products', 'aluminium', '3003', 'tubes', 'index.html'),
    'utf8',
  )
  assert.ok(
    al3003Tube.includes('EN 755-2') &&
      al3003Tube.includes('1922-CPR-1901') &&
      !al3003Tube.includes('AA3003-H14-(1.5 to 3.0)'),
    'Aluminium 3003 Tubes must cite Renukoot EN 755-2 CPR and NEVER copy flat-rolled DoP sheet values',
  )

  const al5052Sheet = fs.readFileSync(
    path.join(DIST_DIR, 'products', 'aluminium', '5052', 'sheets', 'index.html'),
    'utf8',
  )
  assert.ok(
    al5052Sheet.includes('210 – 260 MPa') &&
      al5052Sheet.includes('AA5052-H32-(3.0 to 4.80)') &&
      al5052Sheet.includes('0.15 – 0.20'),
    'Aluminium 5052 Sheets must include all verified Hindalco Hirakud-FRP DoP tempers & thicknesses',
  )

  const al5083Plate = fs.readFileSync(
    path.join(DIST_DIR, 'products', 'aluminium', '5083', 'plates', 'index.html'),
    'utf8',
  )
  assert.ok(
    al5083Plate.includes('275 – 350 MPa') &&
      al5083Plate.includes('AMMM00002Z2') &&
      al5083Plate.includes('2023WAQC025') &&
      al5083Plate.includes('H321'),
    'Aluminium 5083 Plates must show Hirakud DoPs plus DNV AMMM00002Z2 & IRS 2023WAQC025 marine approvals',
  )

  const al5083Pipe = fs.readFileSync(
    path.join(DIST_DIR, 'products', 'aluminium', '5083', 'pipes', 'index.html'),
    'utf8',
  )
  assert.ok(
    !al5083Pipe.includes('AA5083-O-(1.50 to 3.0)'),
    'Aluminium 5083 Pipes must NEVER inherit flat-rolled sheet/plate DoP rows',
  )

  const al6061Plate = fs.readFileSync(
    path.join(DIST_DIR, 'products', 'aluminium', '6061', 'plates', 'index.html'),
    'utf8',
  )
  assert.ok(
    al6061Plate.includes('hindalcoalmex.com') &&
      al6061Plate.includes('Verification Required from Hindalco TDS / MTC'),
    'Aluminium 6061 Plates must cite HAAL slab/billet documentation and honest Hindalco TDS verification notice',
  )

  // Verify the Aluminium section inside dist/llms-full.txt also strictly obeys the Hindalco-only policy
  const llmsFull = fs.readFileSync(path.join(DIST_DIR, 'llms-full.txt'), 'utf8')
  const alSectionMatch = llmsFull.match(/## Aluminium [\s\S]*?(?=\n## [A-Z]|$)/)
  assert.ok(alSectionMatch, 'dist/llms-full.txt missing Aluminium section')
  for (const token of FORBIDDEN_ALUMINIUM_TOKENS) {
    assert.equal(
      alSectionMatch[0].includes(token),
      false,
      `dist/llms-full.txt Aluminium section leaked forbidden non-Hindalco token: "${token}"`,
    )
  }
}

function testFrontendEnquiryValidation(): void {
  const invalidValues: EnquiryFormValues = {
    fullName: '',
    companyName: '',
    email: 'invalid-email',
    phone: '123',
    materialSlug: 'stainless-steel',
    gradeSlug: '304',
    productSlug: 'pipes',
    productRequirement: '',
    quantity: '0 MT',
    dimensions: '',
    thickness: '',
    standard: '',
    deliveryLocation: '',
    requiredDeliveryDate: '',
    additionalRequirements: '',
    attachment: null,
  }

  const invalidErrors = validateEnquiryForm(invalidValues)
  assert.equal(
    Object.keys(invalidErrors).length,
    7,
    'Expected all 7 required/format validation errors (including 0 MT rejection)',
  )

  const validValues: EnquiryFormValues = {
    ...invalidValues,
    fullName: 'QA Engineer',
    companyName: 'Industrial Procurement Corp',
    email: 'buyer@example.com',
    phone: '+91 98765 43210',
    productRequirement: 'SS 304 Pipes (Stainless Steel)',
    quantity: '10 MT',
    deliveryLocation: 'Mumbai Port, India',
  }

  assert.deepEqual(validateEnquiryForm(validValues), {})

  // File attachment guard checks
  assert.ok(validateAttachmentFile({ name: 'script.exe', size: 1024 }))
  assert.ok(
    validateAttachmentFile({ name: 'oversize.pdf', size: 15 * 1024 * 1024 }),
  )
  assert.equal(
    validateAttachmentFile({ name: 'boq.xlsx', size: 250 * 1024 }),
    null,
  )

  // Verify confirmed GST business details & unverified WhatsApp guard
  const contactData = readJson<ContactPageData>(
    path.join(DATA_DIR, 'contact', 'contact.json'),
  )
  const siteConfig = readJson<SiteConfig>(
    path.join(DATA_DIR, 'site-config', 'site-config.json'),
  )
  assert.equal(siteConfig.tradeName, 'GLOBAL METAL HUB')
  assert.equal(siteConfig.contact.gstin, '27CBYPC3668K1ZW')
  assert.equal(typeof siteConfig.comingSoon?.enabled, 'boolean')
  assert.equal(contactData.businessAddress.verified, true)
  assert.equal(contactData.businessAddress.city, 'Mumbai')
  assert.equal(contactData.businessAddress.state, 'Maharashtra')
  assert.equal(contactData.businessAddress.postalCode, '400004')
  if (!contactData.whatsapp.verified) {
    assert.equal(contactData.whatsapp.number, null)
  }
}

async function testLiveStaticHttpServing(): Promise<void> {
  const server = http.createServer((req, res) => {
    const urlObj = new URL(req.url ?? '/', 'http://127.0.0.1')
    const pathname = decodeURIComponent(urlObj.pathname)
    let targetFile = path.join(DIST_DIR, pathname.replace(/^\/+/, ''))

    if (pathname === '/' || pathname === '') {
      targetFile = path.join(DIST_DIR, 'index.html')
    } else if (
      fs.existsSync(targetFile) &&
      fs.statSync(targetFile).isDirectory()
    ) {
      targetFile = path.join(targetFile, 'index.html')
    } else if (!fs.existsSync(targetFile)) {
      const cleanIndex = path.join(
        DIST_DIR,
        pathname.replace(/^\/+/, ''),
        'index.html',
      )
      if (fs.existsSync(cleanIndex)) {
        targetFile = cleanIndex
      } else {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(fs.readFileSync(path.join(DIST_DIR, '404.html')))
        return
      }
    }

    const ext = path.extname(targetFile).toLowerCase()
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] ?? 'application/octet-stream',
    })
    res.end(fs.readFileSync(targetFile))
  })

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  const address = server.address()
  if (!address || typeof address === 'string') {
    server.close()
    throw new Error('Failed to bind local test port')
  }
  const baseUrl = `http://127.0.0.1:${address.port}`

  try {
    const okRoutes = [
      '/',
      '/about',
      '/industries',
      '/quality',
      '/coating-and-surface-treatments',
      '/technical-resources',
      '/calculators',
      '/calculators/pipe',
      '/calculators/sheet',
      '/calculators/coil',
      '/calculators/flanges',
      '/contact',
      '/request-a-quote',
      '/privacy-policy',
      '/terms',
      '/coming-soon',
      '/products',
      '/products/stainless-steel',
      '/products/stainless-steel/304',
      '/products/stainless-steel/304/pipes',
      '/products/aluminium/6061/plates',
      '/products/inconel/625/pipes',
      '/sitemap.xml',
      '/robots.txt',
      '/llms.txt',
      '/llms-full.txt',
      '/brand/gmh-logo-96.png',
      '/brand/gmh-favicon-64.png',
      '/brand/gmh-og-card.png',
      '/images/hero-industrial-metals.svg',
    ]

    const siteConfig = readJson<SiteConfig>(
      path.join(DATA_DIR, 'site-config', 'site-config.json'),
    )
    const comingSoonEnabled = siteConfig.comingSoon?.enabled === true

    for (const route of okRoutes) {
      const resp = await fetch(`${baseUrl}${route}`)
      assert.equal(
        resp.status,
        200,
        `Expected HTTP 200 on ${route}, got ${resp.status}`,
      )
      if (route === '/') {
        const homeHtml = await resp.text()
        if (comingSoonEnabled) {
          assert.ok(
            homeHtml.includes('Our Website is Coming Soon') &&
              !homeHtml.includes('Access Main Website') &&
              homeHtml.includes('sales@gmhmetal.com') &&
              homeHtml.includes('id="supply-programme"') &&
              homeHtml.includes('id="trade-enquiry"') &&
              homeHtml.includes('Chaurasia Bhavan') &&
              homeHtml.includes('00:00 IST'),
            'Root route "/" must serve the upgraded Coming Soon page with Supply Programme, Quick RFQ, verified Mumbai address, IST target, and zero Access Main Website button',
          )
        } else {
          assert.ok(
            !homeHtml.includes('Our Website is Coming Soon'),
            'Root route "/" must serve the main website when Coming Soon is disabled',
          )
        }
      }
      if (route === '/coming-soon') {
        const csHtml = await resp.text()
        assert.ok(
          csHtml.includes('Our Website is Coming Soon') &&
            !csHtml.includes('Access Main Website') &&
            csHtml.includes('sales@gmhmetal.com') &&
            csHtml.includes('27CBYPC3668K1ZW') &&
            csHtml.includes('id="supply-programme"') &&
            csHtml.includes('id="trade-enquiry"') &&
            csHtml.includes('Chaurasia Bhavan'),
          'Coming Soon route must display the upgraded pre-launch portal with Supply Programme, Quick RFQ, verified Mumbai address, and zero Access Main Website button',
        )
      }
    }

    const notFoundRoutes = [
      '/nonexistent-page',
      '/products/unknown-material',
      '/products/aluminium/304',
      '/products/aluminium/7075/coils',
      '/calculators/unknown-calculator',
    ]

    for (const route of notFoundRoutes) {
      const resp = await fetch(`${baseUrl}${route}`)
      assert.equal(
        resp.status,
        404,
        `Expected HTTP 404 on ${route}, got ${resp.status}`,
      )
      const body = await resp.text()
      assert.ok(
        body.includes('noindex, follow'),
        `404 response missing noindex on ${route}`,
      )
    }
  } finally {
    server.close()
  }
}

async function main(): Promise<void> {
  testProductHierarchyAndBuildIsolation()
  testFrontendEnquiryValidation()
  await testLiveStaticHttpServing()

  console.log('\nGlobal Metal Hub — Automated QA Verification Suite')
  console.log('--------------------------------------------------')
  console.log('Product Hierarchy (14 -> 50 -> 342):     PASSED (408 unassigned combos strictly absent)')
  console.log('Enquiry Validation & Attachment Guards:  PASSED (7 required checks + zero-qty rejection)')
  console.log('Live Static HTTP Probes (30 OK + 5 404): PASSED (clean URLs, /calculators/*, /coming-soon, sitemap, robots, llms.txt, true 404)')
  console.log('QA Verification PASSED with 0 failures.\n')
}

main().catch((err: unknown) => {
  console.error('\nQA Verification FAILED:', err)
  process.exit(1)
})
