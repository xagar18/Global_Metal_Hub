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
              homeHtml.includes('Access Main Website'),
            'Root route "/" must serve the Coming Soon page with main site button when Coming Soon is enabled',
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
            csHtml.includes('Access Main Website') &&
            csHtml.includes('href="/"'),
          'Coming Soon route must remain available with main website access button',
        )
      }
    }

    const notFoundRoutes = [
      '/nonexistent-page',
      '/products/unknown-material',
      '/products/aluminium/304',
      '/products/aluminium/7075/coils',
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
  console.log('Live Static HTTP Probes (23 OK + 4 404): PASSED (clean URLs, /coming-soon, sitemap, robots, true 404)')
  console.log('QA Verification PASSED with 0 failures.\n')
}

main().catch((err: unknown) => {
  console.error('\nQA Verification FAILED:', err)
  process.exit(1)
})
