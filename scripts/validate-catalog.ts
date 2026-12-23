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
import {
  getMaterialTechnicalProfile,
  getProductFormTechnicalData,
  getGradeTechnicalData,
} from '../src/lib/technical/index.ts'
import {
  HINDALCO_DOP_MECHANICAL_MATRICES,
  HINDALCO_SOURCE_REFERENCES,
} from '../src/data/materials/aluminium/index.ts'
import type { MaterialCategory, ProductType } from '../src/types/catalog.ts'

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

  // Validate Centralised Technical Database coverage & referential integrity
  const typedMaterials = materials as MaterialCategory[]
  const typedProductTypes = productTypes as ProductType[]
  const productTypesById = new Map(typedProductTypes.map((pt) => [pt.id, pt]))

  let verifiedChemicalGrades = 0
  let verifiedMechanicalGrades = 0
  let verifiedPhysicalGrades = 0
  let verifiedStandardsGrades = 0
  let verifiedEquivalentsGrades = 0
  let verifiedFormPages = 0
  let formMechanicalMatches = 0

  for (const material of typedMaterials) {
    const matProfile = getMaterialTechnicalProfile(material.id)
    if (!matProfile) {
      result.errors.push({
        severity: 'error',
        scope: `technical:material:${material.id}`,
        message: 'Missing centralised material category technical profile.',
      })
    }

    for (const grade of material.grades) {
      const tech = getGradeTechnicalData(material, grade)
      if (tech.chemicalComposition?.status === 'verified' && tech.chemicalComposition.elements.length > 0) {
        verifiedChemicalGrades += 1
      }
      if (tech.mechanicalProperties?.status === 'verified' && tech.mechanicalProperties.sets.length > 0) {
        verifiedMechanicalGrades += 1
      }
      if (tech.physicalProperties?.status === 'verified' && tech.physicalProperties.properties.length > 0) {
        verifiedPhysicalGrades += 1
      }
      if (tech.standards.length > 0) {
        verifiedStandardsGrades += 1
      }
      if (tech.equivalents) {
        verifiedEquivalentsGrades += 1
      }

      for (const assignment of grade.availableProducts) {
        const pt = productTypesById.get(assignment.productTypeId)
        if (!pt) continue
        const formTech = getProductFormTechnicalData(material, grade, pt)
        if (!formTech) {
          result.errors.push({
            severity: 'error',
            scope: `technical:form:${grade.id}/${pt.id}`,
            message: 'Missing centralised product-form technical specification.',
          })
          continue
        }
        verifiedFormPages += 1
        if (formTech.isFormSpecificMechanicalMatch && formTech.applicableMechanicalSets.length > 0) {
          formMechanicalMatches += 1
        }
        if (formTech.formStandards.length === 0) {
          result.warnings.push({
            severity: 'warning',
            scope: `technical:form:${grade.id}/${pt.id}`,
            message: 'No verified product-form standards mapped.',
          })
        }
      }
    }
  }

  // Validate Exclusive Hindalco Source Discipline for Aluminium
  let hindalcoSourceCount = 0
  let hindalcoDopRowCount = 0
  for (const src of Object.values(HINDALCO_SOURCE_REFERENCES)) {
    hindalcoSourceCount += 1
    if (
      !src.url.startsWith('https://www.hindalco.com/') &&
      !src.url.startsWith('https://www.hindalcoalmex.com/')
    ) {
      result.errors.push({
        severity: 'error',
        scope: `aluminium:source:${src.id}`,
        message: `Non-Hindalco source URL detected in Aluminium database: ${src.url}`,
      })
    }
  }
  for (const matrix of Object.values(HINDALCO_DOP_MECHANICAL_MATRICES)) {
    for (const row of matrix.rows) {
      hindalcoDopRowCount += 1
      if (!row.sourceUrl.startsWith('https://www.hindalco.com/Upload/PDF/')) {
        result.errors.push({
          severity: 'error',
          scope: `aluminium:dop:${matrix.gradeId}:${row.dopCode}`,
          message: `Non-Hindalco DoP PDF URL detected: ${row.sourceUrl}`,
        })
      }
    }
  }

  const { stats, errors, warnings } = result

  console.log('\nGlobal Metal Hub — Central Catalogue Validation')
  console.log('------------------------------------------------')
  console.log(`Materials:                   ${stats.materialCount}`)
  console.log(`Grades:                      ${stats.gradeCount}`)
  console.log(`Registered Product Types:    ${stats.productTypeCount}`)
  console.log(`Assigned Grade × Products:   ${stats.gradeProductCount}`)
  console.log(`Total Canonical URLs:        ${stats.totalCatalogueUrls}`)
  console.log(
    `Verified Chemical Grades:    ${verifiedChemicalGrades} / ${stats.gradeCount}`,
  )
  console.log(
    `Verified Mechanical Grades:  ${verifiedMechanicalGrades} / ${stats.gradeCount}`,
  )
  console.log(
    `Verified Physical Grades:    ${verifiedPhysicalGrades} / ${stats.gradeCount}`,
  )
  console.log(
    `Verified Standards Grades:   ${verifiedStandardsGrades} / ${stats.gradeCount}`,
  )
  console.log(
    `Verified Equivalents Grades: ${verifiedEquivalentsGrades} / ${stats.gradeCount}`,
  )
  console.log(
    `Form-Matched Mechanicals:    ${formMechanicalMatches} / ${verifiedFormPages}`,
  )
  console.log(
    `Hindalco Al Sources / DoPs:  ${hindalcoSourceCount} sources / ${hindalcoDopRowCount} verified DoP rows`,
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
