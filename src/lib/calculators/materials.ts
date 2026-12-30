/**
 * Global Metal Hub — Centralised Calculator Material & Density Resolver
 *
 * Reads directly from the site's central catalogue (`src/lib/catalog/queries.ts`)
 * and verified physical properties database (`src/lib/technical/index.ts`) —
 * zero duplicated density tables.
 *
 * STRICT SOURCE DISCIPLINE:
 * - All 41 non-Aluminium grades use verified room-temperature (~20 °C) reference
 *   densities directly from `PHYSICAL_PROPERTIES`.
 * - All 9 Aluminium grades follow Global Metal Hub's Exclusive Hindalco Reference
 *   Policy: Hindalco does not publish alloy-specific numerical densities online,
 *   so numerical Aluminium densities are explicitly marked pending Hindalco TDS
 *   verification rather than silently substituted with third-party tables.
 */

import type {
  DensitySelectionState,
  ResolvedDensityInfo,
} from '../../types/calculator.ts'
import type { MaterialCategory, MaterialGrade } from '../../types/catalog.ts'
import { ALUMINIUM_PHYSICAL_PROPERTIES } from '../../data/materials/aluminium/physical-properties.ts'
import { PHYSICAL_PROPERTIES as BASE_PHYSICAL_PROPERTIES } from '../../data/technical/physical-properties.ts'
import {
  getAllMaterials,
  getMaterialBySlug,
} from '../catalog/queries.ts'
import { densityToGPerCm3, parsePositiveNumber } from './units.ts'

export const ALUMINIUM_INDICATIVE_NOMINAL_DENSITY = 2.7

export interface CalculatorMaterialOption {
  material: MaterialCategory
  matchingGrades: MaterialGrade[]
  allGrades: MaterialGrade[]
  hasAssignedForm: boolean
}

/**
 * Returns verified room-temperature density in g/cm³ directly from
 * `src/data/technical/physical-properties.ts`, or null when pending verification
 * (all 9 Aluminium grades under Hindalco policy).
 */
export function getVerifiedGradeDensity(gradeId: string): {
  densityGPerCm3: number | null
  sourceReference: string | null
  isPendingVerification: boolean
} {
  const phys =
    BASE_PHYSICAL_PROPERTIES[gradeId] ?? ALUMINIUM_PHYSICAL_PROPERTIES[gradeId]
  if (!phys) {
    return {
      densityGPerCm3: null,
      sourceReference: null,
      isPendingVerification: true,
    }
  }

  if (phys.status !== 'verified') {
    return {
      densityGPerCm3: null,
      sourceReference: phys.sourceReference ?? null,
      isPendingVerification: true,
    }
  }

  const densityProp = phys.properties.find((prop) => prop.key === 'density')
  if (!densityProp) {
    return {
      densityGPerCm3: null,
      sourceReference: phys.sourceReference ?? null,
      isPendingVerification: true,
    }
  }

  const parsed = Number(densityProp.value)
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return {
      densityGPerCm3: null,
      sourceReference: phys.sourceReference ?? null,
      isPendingVerification: true,
    }
  }

  return {
    densityGPerCm3: parsed,
    sourceReference: phys.sourceReference ?? null,
    isPendingVerification: false,
  }
}

/**
 * Lists materials for a given product form, highlighting which materials and
 * grades officially carry that product form in Global Metal Hub's catalogue.
 */
export function getMaterialsForCalculator(
  productTypeId: string,
  includeAllMaterials = false,
): CalculatorMaterialOption[] {
  const allMaterials = getAllMaterials()

  const mapped: CalculatorMaterialOption[] = allMaterials.map((material) => {
    const matchingGrades = material.grades.filter((grade) =>
      grade.availableProducts.some(
        (assigned) => assigned.productTypeId === productTypeId,
      ),
    )
    return {
      material,
      matchingGrades,
      allGrades: material.grades,
      hasAssignedForm: matchingGrades.length > 0,
    }
  })

  if (includeAllMaterials) {
    return mapped
  }
  return mapped.filter((opt) => opt.hasAssignedForm)
}

/**
 * Resolves the effective density and provenance status from the calculator's
 * material/density control state.
 */
export function resolveCalculatorDensity(
  selection: DensitySelectionState,
  productTypeId: string,
): ResolvedDensityInfo {
  if (selection.mode === 'custom') {
    const rawVal = parsePositiveNumber(selection.manualDensityInput)
    if (rawVal === null || rawVal <= 0) {
      return {
        status: 'custom_manual',
        densityGPerCm3: null,
        materialName: 'Custom Material',
        materialSlug: null,
        gradeName: null,
        gradeSlug: null,
        isAluminium: false,
        isAssignedInCatalogue: false,
        sourceReference: null,
        note: 'Enter a positive alloy density from your material datasheet or Mill Test Certificate.',
        error:
          selection.manualDensityInput.trim().length > 0
            ? 'Enter a valid density greater than 0.'
            : 'Material density is required to calculate mass.',
      }
    }

    const densityGPerCm3 = densityToGPerCm3(rawVal, selection.manualDensityUnit)
    if (densityGPerCm3 < 0.5 || densityGPerCm3 > 25) {
      return {
        status: 'custom_manual',
        densityGPerCm3: null,
        materialName: 'Custom Material',
        materialSlug: null,
        gradeName: null,
        gradeSlug: null,
        isAluminium: false,
        isAssignedInCatalogue: false,
        sourceReference: null,
        note: 'Industrial metal densities typically fall between 1.7 g/cm³ (magnesium) and 22.6 g/cm³ (osmium).',
        error:
          'Density looks outside realistic metal range (0.5 – 25.0 g/cm³). Check value and unit.',
      }
    }

    return {
      status: 'custom_manual',
      densityGPerCm3,
      materialName: 'Custom Material',
      materialSlug: null,
      gradeName: null,
      gradeSlug: null,
      isAluminium: false,
      isAssignedInCatalogue: false,
      sourceReference: 'User-entered custom density',
      note: `Calculated with user-entered density (${densityGPerCm3.toFixed(3)} g/cm³). Confirm against your Mill Test Certificate or alloy datasheet.`,
    }
  }

  const material = getMaterialBySlug(selection.materialSlug)
  const grade = material?.grades.find((g) => g.slug === selection.gradeSlug)

  if (!material || !grade) {
    return {
      status: 'custom_manual',
      densityGPerCm3: null,
      materialName: material?.name ?? null,
      materialSlug: material?.slug ?? null,
      gradeName: null,
      gradeSlug: null,
      isAluminium: material?.id === 'aluminium',
      isAssignedInCatalogue: false,
      sourceReference: null,
      note: 'Select a material category and alloy grade to load its density.',
      error: 'Please select a material category and grade.',
    }
  }

  const isAluminium = material.id === 'aluminium'
  const isAssignedInCatalogue = grade.availableProducts.some(
    (item) => item.productTypeId === productTypeId,
  )
  const verified = getVerifiedGradeDensity(grade.id)

  if (verified.densityGPerCm3 !== null) {
    return {
      status: 'verified_catalogue',
      densityGPerCm3: verified.densityGPerCm3,
      materialName: material.name,
      materialSlug: material.slug,
      gradeName: grade.name,
      gradeSlug: grade.slug,
      isAluminium: false,
      isAssignedInCatalogue,
      sourceReference: verified.sourceReference,
      note: `Typical room-temperature (~20 °C) reference density from Global Metal Hub technical database (${verified.sourceReference ?? 'engineering reference'}). Indicative reference only — confirm final weight tolerances on order.`,
    }
  }

  // Aluminium (or any grade whose numerical density is pending TDS verification)
  const manualRaw = parsePositiveNumber(selection.manualDensityInput)
  if (manualRaw !== null && manualRaw > 0) {
    const densityGPerCm3 = densityToGPerCm3(
      manualRaw,
      selection.manualDensityUnit,
    )
    if (densityGPerCm3 < 1.5 || densityGPerCm3 > 5.0) {
      return {
        status: 'aluminium_pending_tds',
        densityGPerCm3: null,
        materialName: material.name,
        materialSlug: material.slug,
        gradeName: grade.name,
        gradeSlug: grade.slug,
        isAluminium,
        isAssignedInCatalogue,
        sourceReference: verified.sourceReference,
        note: 'Wrought aluminium alloy densities typically fall around 2.65 – 2.85 g/cm³. Verify your entered value and unit.',
        error:
          'Entered aluminium density is outside expected wrought aluminium range (1.5 – 5.0 g/cm³). Check value and unit.',
      }
    }

    return {
      status: 'aluminium_indicative_applied',
      densityGPerCm3,
      materialName: material.name,
      materialSlug: material.slug,
      gradeName: grade.name,
      gradeSlug: grade.slug,
      isAluminium,
      isAssignedInCatalogue,
      sourceReference: selection.usedAluminiumIndicative
        ? 'Unconfirmed indicative nominal aluminium reference (2.70 g/cm³) — pending Hindalco TDS verification'
        : 'User-entered Aluminium density — confirm against official Hindalco TDS / MTC',
      note: selection.usedAluminiumIndicative
        ? `Using indicative nominal wrought aluminium reference (${densityGPerCm3.toFixed(2)} g/cm³). Because Hindalco does not publish alloy-by-alloy numerical density tables online, confirm exact ${grade.name} density from official Hindalco TDS or Mill Test Certificate before finalizing dispatch weights.`
        : `Using user-entered density (${densityGPerCm3.toFixed(3)} g/cm³) for ${grade.name}. Confirm exact value against official Hindalco TDS / Mill Test Certificate.`,
    }
  }

  return {
    status: 'aluminium_pending_tds',
    densityGPerCm3: null,
    materialName: material.name,
    materialSlug: material.slug,
    gradeName: grade.name,
    gradeSlug: grade.slug,
    isAluminium,
    isAssignedInCatalogue,
    sourceReference: verified.sourceReference,
    note: `Global Metal Hub follows an exclusive Hindalco technical reference policy for Aluminium and does not store unverified third-party numerical densities for ${grade.name}. Enter your verified density from official Hindalco TDS / MTC (or apply the clearly flagged 2.70 g/cm³ indicative reference) to calculate mass. Geometric area and volume are computed immediately below.`,
    error:
      selection.manualDensityInput.trim().length > 0
        ? 'Enter a valid positive density value.'
        : undefined,
  }
}

export function createInitialDensitySelection(params: {
  productTypeId: string
  defaultMaterialSlug: string
  defaultGradeSlug: string
  prefillMaterialSlug?: string | null
  prefillGradeSlug?: string | null
}): DensitySelectionState {
  const {
    productTypeId,
    defaultMaterialSlug,
    defaultGradeSlug,
    prefillMaterialSlug,
    prefillGradeSlug,
  } = params

  const candidateMat = prefillMaterialSlug
    ? getMaterialBySlug(prefillMaterialSlug)
    : undefined

  if (candidateMat) {
    const matchingGrades = candidateMat.grades.filter((g) =>
      g.availableProducts.some((p) => p.productTypeId === productTypeId),
    )
    const exactPrefillGrade = prefillGradeSlug
      ? candidateMat.grades.find((g) => g.slug === prefillGradeSlug)
      : undefined

    const chosenGrade =
      exactPrefillGrade ?? matchingGrades[0] ?? candidateMat.grades[0]

    const isAssigned = Boolean(
      chosenGrade?.availableProducts.some(
        (p) => p.productTypeId === productTypeId,
      ),
    )

    if (chosenGrade) {
      return {
        mode: 'catalogue',
        materialSlug: candidateMat.slug,
        gradeSlug: chosenGrade.slug,
        manualDensityInput: '',
        manualDensityUnit: 'g/cm3',
        usedAluminiumIndicative: false,
        showAllCatalogueMaterials: !isAssigned,
      }
    }
  }

  return {
    mode: 'catalogue',
    materialSlug: defaultMaterialSlug,
    gradeSlug: defaultGradeSlug,
    manualDensityInput: '',
    manualDensityUnit: 'g/cm3',
    usedAluminiumIndicative: false,
    showAllCatalogueMaterials: false,
  }
}
