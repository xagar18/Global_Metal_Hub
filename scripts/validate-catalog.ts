/**
 * Global Metal Hub — CLI Catalogue Database Validation Script
 *
 * Runs during development (`pnpm run validate:data`) and build (`pnpm run build`)
 * directly via Node's native TypeScript execution (zero extra dependencies).
 */

import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { validateCatalogData } from '../src/lib/catalog/validator.ts'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const DATA_DIR = path.resolve(__dirname, '..', 'src', 'data')

function readJsonFile(filePath: string): unknown {
  const raw = fs.readFileSync(filePath, 'utf8')
  return JSON.parse(raw) as unknown
}

function loadAllMaterials(materialsDir: string): unknown[] {
  const entries = fs
    .readdirSync(materialsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .sort((a, b) => a.name.localeCompare(b.name))

  return entries.map((entry) =>
    readJsonFile(path.join(materialsDir, entry.name)),
  )
}

function main(): void {
  const materials = loadAllMaterials(path.join(DATA_DIR, 'materials'))
  const productTypes = readJsonFile(
    path.join(DATA_DIR, 'product-types', 'product-types.json'),
  )
  const navigation = readJsonFile(
    path.join(DATA_DIR, 'navigation', 'navigation.json'),
  )
  const siteConfig = readJsonFile(
    path.join(DATA_DIR, 'site-config', 'site-config.json'),
  )

  const result = validateCatalogData({
    materials,
    productTypes,
    navigation,
    siteConfig,
  })

  const { stats, errors, warnings } = result

  console.log('\nGlobal Metal Hub — Central Catalogue Validation')
  console.log('------------------------------------------------')
  console.log(`Materials:                   ${stats.materialCount}`)
  console.log(`Grades:                      ${stats.gradeCount}`)
  console.log(`Registered Product Types:    ${stats.productTypeCount}`)
  console.log(`Assigned Grade × Products:   ${stats.gradeProductCount}`)
  console.log(`Total Canonical URLs:        ${stats.totalCatalogueUrls}`)
  console.log(
    `Pending Tech Spec Grades:    ${stats.gradesPendingTechnicalVerification} / ${stats.gradeCount}`,
  )
  console.log(
    `Pending Standards Grades:    ${stats.gradesMissingApplicableStandards} / ${stats.gradeCount}`,
  )

  if (warnings.length > 0) {
    console.log(`\nWarnings (${warnings.length}):`)
    for (const warning of warnings) {
      console.warn(`  [WARN]  ${warning.scope}: ${warning.message}`)
    }
  }

  if (errors.length > 0) {
    console.error(`\nErrors (${errors.length}):`)
    for (const error of errors) {
      console.error(`  [ERROR] ${error.scope}: ${error.message}`)
    }
    console.error('\nCatalogue validation FAILED.\n')
    process.exit(1)
  }

  console.log('\nCatalogue validation PASSED with 0 errors.\n')
}

main()
