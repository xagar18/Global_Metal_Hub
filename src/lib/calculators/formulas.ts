/**
 * Global Metal Hub — Documented Engineering Formula Engines (15 Product Forms)
 *
 * Pure TypeScript, zero UI dependencies, 100% unit-testable.
 * Every calculator implements the exact geometric and physical rules relevant
 * to its product form, validates physical constraints, and explicitly flags
 * geometric approximations or unconfirmed density assumptions.
 */

import type {
  CalculationOutput,
  CalculatorAssumptionNote,
  CalculatorMetricItem,
  DimensionUnit,
  LengthUnit,
  MassUnit,
  ResolvedDensityInfo,
  ResultConfidenceLevel,
} from '../../types/calculator.ts'
import {
  dimensionToMm,
  formatEngineeringNumber,
  formatLengthMetricAndImperial,
  formatLinearWeight,
  formatWeightPrimary,
  formatWeightSecondary,
  kgToLb,
  kgToMt,
  LB_PER_FT2_PER_KG_M2,
  lengthToMm,
  massToKg,
  MM_PER_INCH,
  mmToMeters,
  parseIntegerCount,
  parsePositiveNumber,
} from './units.ts'

function resolveConfidence(
  density: ResolvedDensityInfo,
  isGeometricApproximation: boolean,
): { level: ResultConfidenceLevel; label: string } {
  if (density.densityGPerCm3 === null) {
    return {
      level: 'density_required',
      label: density.isAluminium
        ? 'Geometry Ready · Aluminium Density Pending TDS'
        : 'Geometry Ready · Material Density Required',
    }
  }
  if (density.status === 'aluminium_indicative_applied') {
    return {
      level: 'unconfirmed_density',
      label: 'Indicative Estimate — Confirm Aluminium TDS Density',
    }
  }
  if (density.status === 'custom_manual') {
    return {
      level: 'unconfirmed_density',
      label: isGeometricApproximation
        ? 'Custom Density · Geometric Estimate'
        : 'Calculated with Custom Density',
    }
  }
  if (isGeometricApproximation) {
    return {
      level: 'geometric_approximation',
      label: 'Nominal Geometric Approximation — Confirm Standard Table',
    }
  }
  return {
    level: 'verified_nominal',
    label: 'Theoretical Nominal Weight (Verified Reference Density)',
  }
}

function materialLabel(density: ResolvedDensityInfo): string {
  if (density.gradeName && density.materialName) {
    return `${density.gradeName} (${density.materialName})`
  }
  if (density.materialName) return density.materialName
  return 'selected alloy'
}

function baseDensityAssumptions(
  density: ResolvedDensityInfo,
): CalculatorAssumptionNote[] {
  const notes: CalculatorAssumptionNote[] = []

  if (density.status === 'aluminium_pending_tds') {
    notes.push({
      severity: 'warning',
      title: 'Aluminium Density Confirmation Required (Hindalco Reference Policy)',
      detail: density.note,
    })
  } else if (density.status === 'aluminium_indicative_applied') {
    notes.push({
      severity: 'warning',
      title: 'Unconfirmed Aluminium Density Applied',
      detail: density.note,
    })
  } else if (density.status === 'custom_manual') {
    notes.push({
      severity: 'info',
      title: 'Custom Material Density',
      detail: density.note,
    })
  } else {
    notes.push({
      severity: 'info',
      title: 'Reference Density & Mill Tolerances',
      detail: `${density.note} Actual dispatched weight varies within standard dimensional and rolling tolerances.`,
    })
  }

  return notes
}

function buildErrorOutput(
  errors: Record<string, string>,
  formulaTitle: string,
  formulaExpression: string,
  assumptions: CalculatorAssumptionNote[],
): CalculationOutput {
  return {
    valid: false,
    errors,
    confidence: 'density_required',
    confidenceLabel: 'Review Highlighted Inputs',
    primaryMetric: null,
    secondaryMetrics: [],
    geometryMetrics: [],
    formulaTitle,
    formulaExpression,
    formulaTrace: null,
    assumptions,
    copySummaryText: null,
    rfqPrefill: null,
  }
}

function validateQuantity(raw: string, field = 'quantity'): {
  qty: number | null
  error?: string
} {
  const qty = parseIntegerCount(raw)
  if (qty === null || qty < 1) {
    return { qty: null, error: 'Enter a whole number of at least 1.' }
  }
  if (qty > 1_000_000) {
    return { qty: null, error: `Quantity exceeds 1,000,000 (${field}).` }
  }
  return { qty }
}

function buildCopySummary(params: {
  calculatorName: string
  density: ResolvedDensityInfo
  dimensionSummary: string
  primaryLabel: string
  primaryValue: string
  secondaryLine: string
  extraLines: string[]
  caveat?: string
}): string {
  const lines = [
    `Global Metal Hub — ${params.calculatorName}`,
    `Material: ${materialLabel(params.density)}`,
    params.density.densityGPerCm3 !== null
      ? `Density Used: ${params.density.densityGPerCm3.toFixed(3)} g/cm³ (${params.density.sourceReference ?? 'reference'})`
      : 'Density Used: Not confirmed',
    `Dimensions: ${params.dimensionSummary}`,
    `${params.primaryLabel}: ${params.primaryValue} (${params.secondaryLine})`,
    ...params.extraLines,
  ]
  if (params.caveat) {
    lines.push(`Note: ${params.caveat}`)
  }
  return lines.join('\n')
}

/* ============================================================================
   1. PIPE CALCULATOR (ASME B36.10M / B36.19M Plain-End Hollow Cylinder)
   ============================================================================ */
export interface PipeCalculatorInputs {
  od: string
  odUnit: DimensionUnit
  wallThickness: string
  wallUnit: DimensionUnit
  length: string
  lengthUnit: LengthUnit
  quantity: string
  scheduleTag?: string
}

export function calculatePipe(
  inputs: PipeCalculatorInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const formulaTitle = 'Plain-End Pipe Theoretical Mass (ASME B36.10M / B36.19M)'
  const formulaExpression = 'm = ρ × π × (OD − WT) × WT × L × N'
  const errors: Record<string, string> = {}

  const odRaw = parsePositiveNumber(inputs.od)
  const wtRaw = parsePositiveNumber(inputs.wallThickness)
  const lenRaw = parsePositiveNumber(inputs.length)
  const { qty, error: qtyErr } = validateQuantity(inputs.quantity)

  if (odRaw === null || odRaw <= 0) errors.od = 'Enter a positive Outside Diameter.'
  if (wtRaw === null || wtRaw <= 0) errors.wallThickness = 'Enter a positive Wall Thickness.'
  if (lenRaw === null || lenRaw <= 0) errors.length = 'Enter a positive Pipe Length.'
  if (qtyErr) errors.quantity = qtyErr

  const odMm = odRaw !== null && odRaw > 0 ? dimensionToMm(odRaw, inputs.odUnit) : 0
  const wtMm = wtRaw !== null && wtRaw > 0 ? dimensionToMm(wtRaw, inputs.wallUnit) : 0
  const lenMm = lenRaw !== null && lenRaw > 0 ? lengthToMm(lenRaw, inputs.lengthUnit) : 0

  if (!errors.od && !errors.wallThickness && wtMm * 2 >= odMm) {
    errors.wallThickness = `Wall thickness (${formatEngineeringNumber(wtMm)} mm × 2) must be less than OD (${formatEngineeringNumber(odMm)} mm). Use Round Bar Calculator for solid stock.`
  }

  const assumptions: CalculatorAssumptionNote[] = [
    ...baseDensityAssumptions(density),
    {
      severity: 'info',
      title: 'Plain-End Nominal Dimensions',
      detail:
        'Calculates theoretical plain-end pipe weight without weld-seam reinforcement, end bevel loss, coatings, or mill wall-thickness under/over tolerances (e.g., ±12.5% seamless wall tolerance under ASTM A106/A312).',
    },
  ]

  if (Object.keys(errors).length > 0 || qty === null) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const idMm = odMm - 2 * wtMm
  const areaMm2 = Math.PI * (odMm - wtMm) * wtMm
  const volPerPieceMm3 = areaMm2 * lenMm
  const totalVolCm3 = (volPerPieceMm3 * qty) / 1000
  const boreCapacityLPerM = (Math.PI * idMm * idMm) / 4000
  const totalBoreCapacityL = boreCapacityLPerM * mmToMeters(lenMm) * qty
  const extSurfaceM2PerM = (Math.PI * odMm) / 1000
  const totalExtSurfaceM2 = extSurfaceM2PerM * mmToMeters(lenMm) * qty

  const geometryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Inside Diameter (ID)',
      value: `${formatEngineeringNumber(idMm)} mm`,
      subValue: `${formatEngineeringNumber(idMm / MM_PER_INCH, { minDecimals: 3, maxDecimals: 3 })} in`,
    },
    {
      label: 'Metal Cross-Section',
      value: `${formatEngineeringNumber(areaMm2)} mm²`,
      subValue: `${formatEngineeringNumber(totalVolCm3)} cm³ total vol.`,
    },
    {
      label: 'Internal Bore Capacity',
      value: `${formatEngineeringNumber(boreCapacityLPerM)} L/m`,
      subValue: `${formatEngineeringNumber(totalBoreCapacityL)} L total`,
    },
    {
      label: 'External Coating Area',
      value: `${formatEngineeringNumber(extSurfaceM2PerM)} m²/m`,
      subValue: `${formatEngineeringNumber(totalExtSurfaceM2)} m² total`,
    },
  ]

  const conf = resolveConfidence(density, false)
  const dimText = `${formatEngineeringNumber(odMm)} mm OD × ${formatEngineeringNumber(wtMm)} mm WT × ${formatEngineeringNumber(mmToMeters(lenMm))} m${inputs.scheduleTag ? ` (${inputs.scheduleTag})` : ''}`

  if (density.densityGPerCm3 === null) {
    return {
      valid: true,
      errors: {},
      confidence: conf.level,
      confidenceLabel: conf.label,
      primaryMetric: null,
      secondaryMetrics: [],
      geometryMetrics,
      formulaTitle,
      formulaExpression,
      formulaTrace: `A = π × (${formatEngineeringNumber(odMm)} − ${formatEngineeringNumber(wtMm)}) × ${formatEngineeringNumber(wtMm)} = ${formatEngineeringNumber(areaMm2)} mm² · Enter density to compute mass.`,
      assumptions,
      copySummaryText: null,
      rfqPrefill: {
        materialSlug: density.materialSlug ?? undefined,
        gradeSlug: density.gradeSlug ?? undefined,
        productSlug: 'pipes',
        dimensions: `${formatEngineeringNumber(odMm)} mm OD × ${formatEngineeringNumber(mmToMeters(lenMm))} m length`,
        thickness: `${formatEngineeringNumber(wtMm)} mm WT${inputs.scheduleTag ? ` (${inputs.scheduleTag})` : ''}`,
        quantity: `${qty} ${qty === 1 ? 'pipe' : 'pipes'} (${formatEngineeringNumber(mmToMeters(lenMm) * qty)} m total)`,
        notes: `Calculated from Pipe Calculator: ${dimText}. Please confirm verified density & tonnage on quotation.`,
      },
    }
  }

  const rho = density.densityGPerCm3
  const kgPerM = (areaMm2 * rho) / 1000
  const kgPerPiece = volPerPieceMm3 * rho * 1e-6
  const totalKg = kgPerPiece * qty
  const linear = formatLinearWeight(kgPerM)

  const secondaryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Linear Weight',
      value: linear.primary,
      subValue: linear.secondary,
      emphasis: true,
    },
    {
      label: 'Weight per Pipe',
      value: formatWeightPrimary(kgPerPiece),
      subValue: `${formatEngineeringNumber(kgToLb(kgPerPiece))} lb / pc`,
    },
    {
      label: 'Total Length',
      value: `${formatEngineeringNumber(mmToMeters(lenMm) * qty)} m`,
      subValue: `${qty} ${qty === 1 ? 'piece' : 'pieces'}`,
    },
    {
      label: 'Total Metric Tonnage',
      value: `${formatEngineeringNumber(kgToMt(totalKg), { minDecimals: 3, maxDecimals: 4 })} MT`,
      subValue: `${formatEngineeringNumber(kgToLb(totalKg))} lb`,
    },
  ]

  const explanation = `Theoretical plain-end weight of ${qty} ${qty === 1 ? 'pipe' : 'pipes'} (${formatEngineeringNumber(mmToMeters(lenMm) * qty)} m total) in ${materialLabel(density)} at ${rho.toFixed(2)} g/cm³.`

  return {
    valid: true,
    errors: {},
    confidence: conf.level,
    confidenceLabel: conf.label,
    primaryMetric: {
      label: qty === 1 ? 'Theoretical Pipe Weight' : `Total Theoretical Weight (${qty} Pipes)`,
      value: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      explanation,
      weightKg: totalKg,
    },
    secondaryMetrics,
    geometryMetrics,
    formulaTitle,
    formulaExpression,
    formulaTrace: `(${rho.toFixed(2)} g/cm³) × π × (${formatEngineeringNumber(odMm)} − ${formatEngineeringNumber(wtMm)}) × ${formatEngineeringNumber(wtMm)} mm² × ${formatEngineeringNumber(mmToMeters(lenMm))} m × ${qty} = ${formatEngineeringNumber(totalKg)} kg`,
    assumptions,
    copySummaryText: buildCopySummary({
      calculatorName: 'Pipe Weight & Capacity Calculator',
      density,
      dimensionSummary: `${dimText} × ${qty} pcs`,
      primaryLabel: 'Total Theoretical Weight',
      primaryValue: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      extraLines: [
        `Linear Weight: ${linear.primary} (${linear.secondary})`,
        `Inside Diameter (ID): ${formatEngineeringNumber(idMm)} mm`,
        `Internal Bore Capacity: ${formatEngineeringNumber(boreCapacityLPerM)} L/m (${formatEngineeringNumber(totalBoreCapacityL)} L total)`,
      ],
    }),
    rfqPrefill: {
      materialSlug: density.materialSlug ?? undefined,
      gradeSlug: density.gradeSlug ?? undefined,
      productSlug: 'pipes',
      dimensions: `${formatEngineeringNumber(odMm)} mm OD × ${formatEngineeringNumber(mmToMeters(lenMm))} m length`,
      thickness: `${formatEngineeringNumber(wtMm)} mm WT${inputs.scheduleTag ? ` (${inputs.scheduleTag})` : ''}`,
      quantity: `${qty} pcs (${formatEngineeringNumber(mmToMeters(lenMm) * qty)} m / ~${formatEngineeringNumber(totalKg)} kg est.)`,
      notes: `Estimated via Pipe Calculator (${dimText}, density ${rho.toFixed(2)} g/cm³, est. ${formatEngineeringNumber(totalKg)} kg).`,
    },
  }
}

/* ============================================================================
   2. TUBE CALCULATOR (Round + BWG / Square Hollow / Rectangular Hollow)
   ============================================================================ */
export type TubeProfile = 'round' | 'square' | 'rectangular'

export interface TubeCalculatorInputs {
  profile: TubeProfile
  od: string
  side: string
  width: string
  height: string
  dimUnit: DimensionUnit
  wallThickness: string
  wallUnit: DimensionUnit
  length: string
  lengthUnit: LengthUnit
  quantity: string
  bwgTag?: string
}

export function calculateTube(
  inputs: TubeCalculatorInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const isRectangularOrSquare = inputs.profile !== 'round'
  const formulaTitle =
    inputs.profile === 'round'
      ? 'Round Tubing Theoretical Mass'
      : inputs.profile === 'square'
        ? 'Square Hollow Tube Nominal Mass (Sharp-Corner)'
        : 'Rectangular Hollow Tube Nominal Mass (Sharp-Corner)'

  const formulaExpression =
    inputs.profile === 'round'
      ? 'm = ρ × π × (OD − WT) × WT × L × N'
      : inputs.profile === 'square'
        ? 'm = ρ × 4 × WT × (A − WT) × L × N'
        : 'm = ρ × 2 × WT × (W + H − 2 × WT) × L × N'

  const errors: Record<string, string> = {}
  const wtRaw = parsePositiveNumber(inputs.wallThickness)
  const lenRaw = parsePositiveNumber(inputs.length)
  const { qty, error: qtyErr } = validateQuantity(inputs.quantity)

  if (wtRaw === null || wtRaw <= 0) errors.wallThickness = 'Enter a positive Wall Thickness.'
  if (lenRaw === null || lenRaw <= 0) errors.length = 'Enter a positive Tube Length.'
  if (qtyErr) errors.quantity = qtyErr

  const wtMm = wtRaw !== null && wtRaw > 0 ? dimensionToMm(wtRaw, inputs.wallUnit) : 0
  const lenMm = lenRaw !== null && lenRaw > 0 ? lengthToMm(lenRaw, inputs.lengthUnit) : 0

  let areaMm2 = 0
  let innerDimLabel = ''
  let innerDimValue = ''
  let extPerimeterMm = 0
  let dimSummary = ''
  let boreCapacityLPerM: number | null = null

  if (inputs.profile === 'round') {
    const odRaw = parsePositiveNumber(inputs.od)
    if (odRaw === null || odRaw <= 0) {
      errors.od = 'Enter a positive Tube Outside Diameter.'
    } else {
      const odMm = dimensionToMm(odRaw, inputs.dimUnit)
      if (!errors.wallThickness && wtMm * 2 >= odMm) {
        errors.wallThickness = `Wall thickness × 2 (${formatEngineeringNumber(wtMm * 2)} mm) must be less than OD (${formatEngineeringNumber(odMm)} mm).`
      } else {
        const idMm = odMm - 2 * wtMm
        areaMm2 = Math.PI * (odMm - wtMm) * wtMm
        innerDimLabel = 'Inside Diameter (ID)'
        innerDimValue = `${formatEngineeringNumber(idMm)} mm`
        extPerimeterMm = Math.PI * odMm
        boreCapacityLPerM = (Math.PI * idMm * idMm) / 4000
        dimSummary = `Round Tube ${formatEngineeringNumber(odMm)} mm OD × ${formatEngineeringNumber(wtMm)} mm WT${inputs.bwgTag ? ` (${inputs.bwgTag})` : ''}`
      }
    }
  } else if (inputs.profile === 'square') {
    const sideRaw = parsePositiveNumber(inputs.side)
    if (sideRaw === null || sideRaw <= 0) {
      errors.side = 'Enter a positive Outer Side Width.'
    } else {
      const sideMm = dimensionToMm(sideRaw, inputs.dimUnit)
      if (!errors.wallThickness && wtMm * 2 >= sideMm) {
        errors.wallThickness = `Wall thickness × 2 must be less than Outer Side (${formatEngineeringNumber(sideMm)} mm).`
      } else {
        const innerSide = sideMm - 2 * wtMm
        areaMm2 = 4 * wtMm * (sideMm - wtMm)
        innerDimLabel = 'Inner Hollow Cavity'
        innerDimValue = `${formatEngineeringNumber(innerSide)} × ${formatEngineeringNumber(innerSide)} mm`
        extPerimeterMm = 4 * sideMm
        dimSummary = `Square Tube ${formatEngineeringNumber(sideMm)} × ${formatEngineeringNumber(sideMm)} mm × ${formatEngineeringNumber(wtMm)} mm WT`
      }
    }
  } else {
    const wRaw = parsePositiveNumber(inputs.width)
    const hRaw = parsePositiveNumber(inputs.height)
    if (wRaw === null || wRaw <= 0) errors.width = 'Enter a positive Outer Width.'
    if (hRaw === null || hRaw <= 0) errors.height = 'Enter a positive Outer Height.'
    if (wRaw !== null && wRaw > 0 && hRaw !== null && hRaw > 0) {
      const wMm = dimensionToMm(wRaw, inputs.dimUnit)
      const hMm = dimensionToMm(hRaw, inputs.dimUnit)
      const minSide = Math.min(wMm, hMm)
      if (!errors.wallThickness && wtMm * 2 >= minSide) {
        errors.wallThickness = `Wall thickness × 2 must be less than smaller side (${formatEngineeringNumber(minSide)} mm).`
      } else {
        areaMm2 = 2 * wtMm * (wMm + hMm - 2 * wtMm)
        innerDimLabel = 'Inner Hollow Cavity'
        innerDimValue = `${formatEngineeringNumber(wMm - 2 * wtMm)} × ${formatEngineeringNumber(hMm - 2 * wtMm)} mm`
        extPerimeterMm = 2 * (wMm + hMm)
        dimSummary = `Rectangular Tube ${formatEngineeringNumber(wMm)} × ${formatEngineeringNumber(hMm)} mm × ${formatEngineeringNumber(wtMm)} mm WT`
      }
    }
  }

  const assumptions: CalculatorAssumptionNote[] = [...baseDensityAssumptions(density)]
  if (isRectangularOrSquare) {
    assumptions.push({
      severity: 'warning',
      title: 'Corner Radius Approximation (Square / Rectangular Tubes)',
      detail:
        'This formula models idealized sharp 90° corners. Real cold-formed or extruded box sections (ASTM A554 / A500 / EN 10219) have rounded exterior and interior corner radii, which typically reduce actual linear weight by ~1–4% relative to this nominal upper bound.',
    })
  } else {
    assumptions.push({
      severity: 'info',
      title: 'Minimum Wall vs. Average Wall Tubing',
      detail:
        'Heat-exchanger and boiler tubes (ASTM A213 / A249 / B111) are often ordered to Minimum Wall (MW) rather than Average Wall (AW); MW tubes run heavier than nominal calculations by ~5–10% depending on specification tolerances.',
    })
  }

  if (Object.keys(errors).length > 0 || qty === null) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const volPerPieceMm3 = areaMm2 * lenMm
  const extSurfaceM2PerM = extPerimeterMm / 1000
  const totalExtSurfaceM2 = extSurfaceM2PerM * mmToMeters(lenMm) * qty

  const geometryMetrics: CalculatorMetricItem[] = [
    { label: innerDimLabel, value: innerDimValue },
    {
      label: 'Metal Cross-Section',
      value: `${formatEngineeringNumber(areaMm2)} mm²`,
      subValue: `${formatEngineeringNumber((volPerPieceMm3 * qty) / 1000)} cm³ total`,
    },
    ...(boreCapacityLPerM !== null
      ? [
          {
            label: 'Internal Bore Volume',
            value: `${formatEngineeringNumber(boreCapacityLPerM)} L/m`,
            subValue: `${formatEngineeringNumber(boreCapacityLPerM * mmToMeters(lenMm) * qty)} L total`,
          },
        ]
      : []),
    {
      label: 'External Surface Area',
      value: `${formatEngineeringNumber(extSurfaceM2PerM)} m²/m`,
      subValue: `${formatEngineeringNumber(totalExtSurfaceM2)} m² total`,
    },
  ]

  const conf = resolveConfidence(density, isRectangularOrSquare)

  if (density.densityGPerCm3 === null) {
    return {
      valid: true,
      errors: {},
      confidence: conf.level,
      confidenceLabel: conf.label,
      primaryMetric: null,
      secondaryMetrics: [],
      geometryMetrics,
      formulaTitle,
      formulaExpression,
      formulaTrace: `Cross-sectional area A = ${formatEngineeringNumber(areaMm2)} mm² · Enter density to calculate weight.`,
      assumptions,
      copySummaryText: null,
      rfqPrefill: {
        materialSlug: density.materialSlug ?? undefined,
        gradeSlug: density.gradeSlug ?? undefined,
        productSlug: 'tubes',
        dimensions: `${dimSummary} × ${formatEngineeringNumber(mmToMeters(lenMm))} m length`,
        thickness: `${formatEngineeringNumber(wtMm)} mm WT${inputs.bwgTag ? ` (${inputs.bwgTag})` : ''}`,
        quantity: `${qty} tubes (${formatEngineeringNumber(mmToMeters(lenMm) * qty)} m total)`,
        notes: `Calculated via Tube Calculator (${dimSummary}). Please confirm verified density & tonnage.`,
      },
    }
  }

  const rho = density.densityGPerCm3
  const kgPerM = (areaMm2 * rho) / 1000
  const kgPerPiece = volPerPieceMm3 * rho * 1e-6
  const totalKg = kgPerPiece * qty
  const linear = formatLinearWeight(kgPerM)

  const secondaryMetrics: CalculatorMetricItem[] = [
    { label: 'Linear Weight', value: linear.primary, subValue: linear.secondary, emphasis: true },
    {
      label: 'Weight per Tube',
      value: formatWeightPrimary(kgPerPiece),
      subValue: `${formatEngineeringNumber(kgToLb(kgPerPiece))} lb / pc`,
    },
    {
      label: 'Total Tube Length',
      value: `${formatEngineeringNumber(mmToMeters(lenMm) * qty)} m`,
      subValue: `${qty} ${qty === 1 ? 'tube' : 'tubes'}`,
    },
    {
      label: 'Total Tonnage',
      value: `${formatEngineeringNumber(kgToMt(totalKg), { minDecimals: 3, maxDecimals: 4 })} MT`,
      subValue: `${formatEngineeringNumber(kgToLb(totalKg))} lb`,
    },
  ]

  return {
    valid: true,
    errors: {},
    confidence: conf.level,
    confidenceLabel: conf.label,
    primaryMetric: {
      label: qty === 1 ? 'Theoretical Tube Weight' : `Total Theoretical Weight (${qty} Tubes)`,
      value: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      explanation: `Theoretical mass of ${qty} × ${formatEngineeringNumber(mmToMeters(lenMm))} m ${inputs.profile} ${qty === 1 ? 'tube' : 'tubes'} in ${materialLabel(density)} at ${rho.toFixed(2)} g/cm³.`,
      weightKg: totalKg,
    },
    secondaryMetrics,
    geometryMetrics,
    formulaTitle,
    formulaExpression,
    formulaTrace: `(${rho.toFixed(2)} g/cm³) × (${formatEngineeringNumber(areaMm2)} mm²) × (${formatEngineeringNumber(mmToMeters(lenMm))} m) × ${qty} = ${formatEngineeringNumber(totalKg)} kg`,
    assumptions,
    copySummaryText: buildCopySummary({
      calculatorName: 'Tube Weight & Gauge Calculator',
      density,
      dimensionSummary: `${dimSummary} × ${formatEngineeringNumber(mmToMeters(lenMm))} m × ${qty} pcs`,
      primaryLabel: 'Total Theoretical Weight',
      primaryValue: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      extraLines: [
        `Linear Weight: ${linear.primary}`,
        `${innerDimLabel}: ${innerDimValue}`,
      ],
      caveat: isRectangularOrSquare
        ? 'Sharp-corner nominal formula; actual tube with corner radii is typically 1–4% lighter.'
        : undefined,
    }),
    rfqPrefill: {
      materialSlug: density.materialSlug ?? undefined,
      gradeSlug: density.gradeSlug ?? undefined,
      productSlug: 'tubes',
      dimensions: `${dimSummary} × ${formatEngineeringNumber(mmToMeters(lenMm))} m`,
      thickness: `${formatEngineeringNumber(wtMm)} mm WT${inputs.bwgTag ? ` (${inputs.bwgTag})` : ''}`,
      quantity: `${qty} pcs (${formatEngineeringNumber(mmToMeters(lenMm) * qty)} m / ~${formatEngineeringNumber(totalKg)} kg est.)`,
      notes: `Estimated via Tube Calculator (${dimSummary}, density ${rho.toFixed(2)} g/cm³, est. ${formatEngineeringNumber(totalKg)} kg).`,
    },
  }
}

/* ============================================================================
   3 & 4. SHEET & PLATE CALCULATORS (Dedicated Flat-Rolled Forms)
   ============================================================================ */
export interface FlatRolledInputs {
  thickness: string
  thicknessUnit: DimensionUnit
  width: string
  widthUnit: LengthUnit
  length: string
  lengthUnit: LengthUnit
  quantity: string
}

export function calculateFlatRolled(
  kind: 'sheet' | 'plate',
  inputs: FlatRolledInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const isPlate = kind === 'plate'
  const singular = isPlate ? 'Plate' : 'Sheet'
  const plural = isPlate ? 'Plates' : 'Sheets'
  const productSlug = isPlate ? 'plates' : 'sheets'
  const formulaTitle = `${singular} Theoretical Mass & Areal Weight`
  const formulaExpression = 'm = ρ × Thickness × Width × Length × N'
  const errors: Record<string, string> = {}

  const tRaw = parsePositiveNumber(inputs.thickness)
  const wRaw = parsePositiveNumber(inputs.width)
  const lRaw = parsePositiveNumber(inputs.length)
  const { qty, error: qtyErr } = validateQuantity(inputs.quantity)

  if (tRaw === null || tRaw <= 0) errors.thickness = `Enter a positive ${singular} Thickness.`
  if (wRaw === null || wRaw <= 0) errors.width = `Enter a positive ${singular} Width.`
  if (lRaw === null || lRaw <= 0) errors.length = `Enter a positive ${singular} Length.`
  if (qtyErr) errors.quantity = qtyErr

  const assumptions: CalculatorAssumptionNote[] = [
    ...baseDensityAssumptions(density),
    isPlate
      ? {
          severity: 'info',
          title: 'Heavy Plate Rolling Overweight Tolerance',
          detail:
            'Hot-rolled plates (ASTM A20 / A480 / EN 10029) are often rolled on the plus side of nominal thickness due to mill crown and permissible overweight tolerances. Confirm actual weighbridge dispatch weight for heavy plate orders.',
        }
      : {
          severity: 'info',
          title: 'Direct Decimal Thickness vs. Sheet Gauge Numbers',
          detail:
            'Sheet gauge numbering systems (US Standard Steel Gauge, Stainless Gauge, SWG, and B&S/AWG for aluminium/copper/brass) define different millimeter thicknesses for the same gauge number. Always specify exact decimal thickness (mm or in).',
        },
  ]

  if (Object.keys(errors).length > 0 || qty === null) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const tMm = dimensionToMm(tRaw!, inputs.thicknessUnit)
  const wMm = lengthToMm(wRaw!, inputs.widthUnit)
  const lMm = lengthToMm(lRaw!, inputs.lengthUnit)

  const areaPerPieceM2 = (wMm * lMm) / 1_000_000
  const totalOneSideAreaM2 = areaPerPieceM2 * qty
  const totalBothSidesAreaM2 = totalOneSideAreaM2 * 2
  const volPerPieceMm3 = tMm * wMm * lMm
  const totalVolCm3 = (volPerPieceMm3 * qty) / 1000

  const geometryMetrics: CalculatorMetricItem[] = [
    {
      label: `Area per ${singular}`,
      value: `${formatEngineeringNumber(areaPerPieceM2)} m²`,
      subValue: `${formatEngineeringNumber(areaPerPieceM2 / 0.09290304)} ft²`,
    },
    {
      label: 'Total Coverage Area (1 Side)',
      value: `${formatEngineeringNumber(totalOneSideAreaM2)} m²`,
      subValue: `${formatEngineeringNumber(totalBothSidesAreaM2)} m² both sides`,
    },
    {
      label: 'Total Metal Volume',
      value: `${formatEngineeringNumber(totalVolCm3)} cm³`,
      subValue: `${formatEngineeringNumber(totalVolCm3 / 1000, { minDecimals: 3, maxDecimals: 4 })} dm³`,
    },
  ]

  const conf = resolveConfidence(density, false)
  const dimText = `${formatEngineeringNumber(tMm)} mm × ${formatEngineeringNumber(wMm)} mm × ${formatEngineeringNumber(lMm)} mm`

  if (density.densityGPerCm3 === null) {
    return {
      valid: true,
      errors: {},
      confidence: conf.level,
      confidenceLabel: conf.label,
      primaryMetric: null,
      secondaryMetrics: [],
      geometryMetrics,
      formulaTitle,
      formulaExpression,
      formulaTrace: `Volume = ${formatEngineeringNumber(tMm)} × ${formatEngineeringNumber(wMm)} × ${formatEngineeringNumber(lMm)} mm³ × ${qty} = ${formatEngineeringNumber(totalVolCm3)} cm³ · Enter density to calculate weight.`,
      assumptions,
      copySummaryText: null,
      rfqPrefill: {
        materialSlug: density.materialSlug ?? undefined,
        gradeSlug: density.gradeSlug ?? undefined,
        productSlug,
        dimensions: `${formatEngineeringNumber(wMm)} mm W × ${formatEngineeringNumber(lMm)} mm L`,
        thickness: `${formatEngineeringNumber(tMm)} mm`,
        quantity: `${qty} ${qty === 1 ? singular.toLowerCase() : plural.toLowerCase()} (${formatEngineeringNumber(totalOneSideAreaM2)} m²)`,
        notes: `Calculated via ${singular} Calculator (${dimText}). Please confirm verified density & tonnage.`,
      },
    }
  }

  const rho = density.densityGPerCm3
  const kgPerM2 = tMm * rho
  const lbPerFt2 = kgPerM2 * LB_PER_FT2_PER_KG_M2
  const kgPerPiece = volPerPieceMm3 * rho * 1e-6
  const totalKg = kgPerPiece * qty

  const secondaryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Areal Weight',
      value: `${formatEngineeringNumber(kgPerM2)} kg/m²`,
      subValue: `${formatEngineeringNumber(lbPerFt2)} lb/ft²`,
      emphasis: true,
    },
    {
      label: `Weight per ${singular}`,
      value: formatWeightPrimary(kgPerPiece),
      subValue: `${formatEngineeringNumber(kgToLb(kgPerPiece))} lb / pc`,
    },
    {
      label: 'Total Metric Tonnage',
      value: `${formatEngineeringNumber(kgToMt(totalKg), { minDecimals: 3, maxDecimals: 4 })} MT`,
      subValue: `${formatEngineeringNumber(kgToLb(totalKg))} lb`,
    },
    {
      label: 'Piece Count',
      value: `${qty} ${qty === 1 ? singular : plural}`,
      subValue: `${formatEngineeringNumber(totalOneSideAreaM2)} m² total`,
    },
  ]

  return {
    valid: true,
    errors: {},
    confidence: conf.level,
    confidenceLabel: conf.label,
    primaryMetric: {
      label:
        qty === 1
          ? `Theoretical ${singular} Weight`
          : `Total Theoretical Weight (${qty} ${plural})`,
      value: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      explanation: `Theoretical flat-rolled mass of ${qty} ${qty === 1 ? singular.toLowerCase() : plural.toLowerCase()} (${dimText}) in ${materialLabel(density)} at ${rho.toFixed(2)} g/cm³.`,
      weightKg: totalKg,
    },
    secondaryMetrics,
    geometryMetrics,
    formulaTitle,
    formulaExpression,
    formulaTrace: `(${rho.toFixed(2)} g/cm³) × ${formatEngineeringNumber(tMm)} mm × ${formatEngineeringNumber(wMm)} mm × ${formatEngineeringNumber(lMm)} mm × ${qty} × 10⁻⁶ = ${formatEngineeringNumber(totalKg)} kg`,
    assumptions,
    copySummaryText: buildCopySummary({
      calculatorName: `${singular} Weight Calculator`,
      density,
      dimensionSummary: `${dimText} × ${qty} ${plural.toLowerCase()}`,
      primaryLabel: 'Total Theoretical Weight',
      primaryValue: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      extraLines: [
        `Weight per ${singular}: ${formatWeightPrimary(kgPerPiece)}`,
        `Areal Weight: ${formatEngineeringNumber(kgPerM2)} kg/m² (${formatEngineeringNumber(lbPerFt2)} lb/ft²)`,
        `Total Area (1 Side): ${formatEngineeringNumber(totalOneSideAreaM2)} m²`,
      ],
    }),
    rfqPrefill: {
      materialSlug: density.materialSlug ?? undefined,
      gradeSlug: density.gradeSlug ?? undefined,
      productSlug,
      dimensions: `${formatEngineeringNumber(wMm)} mm W × ${formatEngineeringNumber(lMm)} mm L`,
      thickness: `${formatEngineeringNumber(tMm)} mm`,
      quantity: `${qty} ${qty === 1 ? singular.toLowerCase() : plural.toLowerCase()} (~${formatEngineeringNumber(totalKg)} kg / ${formatEngineeringNumber(kgToMt(totalKg), { minDecimals: 3, maxDecimals: 3 })} MT est.)`,
      notes: `Estimated via ${singular} Calculator (${dimText}, density ${rho.toFixed(2)} g/cm³, est. ${formatEngineeringNumber(totalKg)} kg).`,
    },
  }
}

/* ============================================================================
   5. COIL CALCULATOR (3 Industrial Modes: Length ↔ Weight ↔ Coil OD/ID)
   ============================================================================ */
export type CoilCalculationMode = 'by-length' | 'by-weight' | 'by-od'

export interface CoilCalculatorInputs {
  mode: CoilCalculationMode
  thickness: string
  thicknessUnit: DimensionUnit
  width: string
  widthUnit: DimensionUnit
  innerDiameter: string
  idUnit: DimensionUnit
  /** Used in mode === 'by-length' */
  stripLength: string
  lengthUnit: LengthUnit
  /** Used in mode === 'by-weight' */
  coilWeight: string
  weightUnit: MassUnit
  /** Used in mode === 'by-od' */
  outerDiameter: string
  odUnit: DimensionUnit
}

export function calculateCoil(
  inputs: CoilCalculatorInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const formulaTitle =
    inputs.mode === 'by-length'
      ? 'Coil Weight & Theoretical OD from Strip Length'
      : inputs.mode === 'by-weight'
        ? 'Coil Strip Length & Theoretical OD from Coil Weight'
        : 'Coil Weight & Strip Length from Coil OD & ID'

  const formulaExpression =
    inputs.mode === 'by-length'
      ? 'M = ρ × t × W × L  |  OD = √(ID² + 4·L·t / π)'
      : inputs.mode === 'by-weight'
        ? 'L = M / (ρ × t × W)  |  OD = √(ID² + 4·L·t / π)'
        : 'L = π(OD² − ID²) / (4·t)  |  M = ρ × W × π(OD² − ID²) / 4'

  const errors: Record<string, string> = {}

  const tRaw = parsePositiveNumber(inputs.thickness)
  const wRaw = parsePositiveNumber(inputs.width)
  const idRaw = parsePositiveNumber(inputs.innerDiameter)

  if (tRaw === null || tRaw <= 0) errors.thickness = 'Enter a positive Strip Thickness.'
  if (wRaw === null || wRaw <= 0) errors.width = 'Enter a positive Coil Width.'
  if (idRaw === null || idRaw <= 0) errors.innerDiameter = 'Enter a positive Coil Inner Diameter (ID).'

  const tMm = tRaw !== null && tRaw > 0 ? dimensionToMm(tRaw, inputs.thicknessUnit) : 0
  const wMm = wRaw !== null && wRaw > 0 ? dimensionToMm(wRaw, inputs.widthUnit) : 0
  const idMm = idRaw !== null && idRaw > 0 ? dimensionToMm(idRaw, inputs.idUnit) : 0

  let modeLenMm = 0
  let modeWeightKg = 0
  let modeOdMm = 0

  if (inputs.mode === 'by-length') {
    const lRaw = parsePositiveNumber(inputs.stripLength)
    if (lRaw === null || lRaw <= 0) {
      errors.stripLength = 'Enter a positive Strip Length.'
    } else {
      modeLenMm = lengthToMm(lRaw, inputs.lengthUnit)
    }
  } else if (inputs.mode === 'by-weight') {
    const mRaw = parsePositiveNumber(inputs.coilWeight)
    if (mRaw === null || mRaw <= 0) {
      errors.coilWeight = 'Enter a positive Coil Weight.'
    } else {
      modeWeightKg = massToKg(mRaw, inputs.weightUnit)
    }
  } else {
    const odRaw = parsePositiveNumber(inputs.outerDiameter)
    if (odRaw === null || odRaw <= 0) {
      errors.outerDiameter = 'Enter a positive Coil Outer Diameter (OD).'
    } else {
      modeOdMm = dimensionToMm(odRaw, inputs.odUnit)
      if (!errors.innerDiameter && modeOdMm <= idMm) {
        errors.outerDiameter = `Coil OD (${formatEngineeringNumber(modeOdMm)} mm) must be greater than Coil ID (${formatEngineeringNumber(idMm)} mm).`
      } else if (!errors.thickness && (modeOdMm - idMm) / 2 < tMm) {
        errors.outerDiameter = 'Radial coil build-up (OD − ID)/2 must be at least one strip thickness.'
      }
    }
  }

  const assumptions: CalculatorAssumptionNote[] = [
    ...baseDensityAssumptions(density),
    {
      severity: 'warning',
      title: 'Tight-Wound Coil Packing Factor Assumed (100%)',
      detail:
        'Coil OD ↔ Strip Length equations assume zero interlayer air gap and no paper/PVC film interleaving (packing factor = 1.00). Real slit or paper-interleaved coils typically exhibit 1–4% larger OD (or slightly lower actual weight for a measured OD).',
    },
  ]

  if (Object.keys(errors).length > 0) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  // Compute geometry & density-dependent quantities per mode
  const rho = density.densityGPerCm3
  const conf = resolveConfidence(density, true)

  if (inputs.mode === 'by-weight' && rho === null) {
    return {
      valid: true,
      errors: {},
      confidence: conf.level,
      confidenceLabel: conf.label,
      primaryMetric: null,
      secondaryMetrics: [],
      geometryMetrics: [
        { label: 'Strip Thickness', value: `${formatEngineeringNumber(tMm)} mm` },
        { label: 'Coil Width', value: `${formatEngineeringNumber(wMm)} mm` },
        { label: 'Coil Core ID', value: `${formatEngineeringNumber(idMm)} mm` },
      ],
      formulaTitle,
      formulaExpression,
      formulaTrace: 'Strip length from coil mass requires material density: L = M / (ρ × t × W).',
      assumptions,
      copySummaryText: null,
      rfqPrefill: {
        materialSlug: density.materialSlug ?? undefined,
        gradeSlug: density.gradeSlug ?? undefined,
        productSlug: 'coils',
        dimensions: `${formatEngineeringNumber(wMm)} mm width · ${formatEngineeringNumber(idMm)} mm core ID`,
        thickness: `${formatEngineeringNumber(tMm)} mm`,
        quantity: `${formatEngineeringNumber(modeWeightKg)} kg coil`,
        notes: 'Calculated via Coil Calculator (Weight → Strip Length mode). Confirm density & coil tolerances.',
      },
    }
  }

  let lengthMm = modeLenMm
  let odMm = modeOdMm
  let totalKg: number | null = null

  if (inputs.mode === 'by-length') {
    odMm = Math.sqrt(idMm * idMm + (4 * lengthMm * tMm) / Math.PI)
    if (rho !== null) {
      totalKg = tMm * wMm * lengthMm * rho * 1e-6
    }
  } else if (inputs.mode === 'by-weight') {
    totalKg = modeWeightKg
    lengthMm = (modeWeightKg * 1e6) / (rho! * tMm * wMm)
    odMm = Math.sqrt(idMm * idMm + (4 * lengthMm * tMm) / Math.PI)
  } else {
    const annulusMm2 = (Math.PI / 4) * (odMm * odMm - idMm * idMm)
    lengthMm = annulusMm2 / tMm
    if (rho !== null) {
      totalKg = annulusMm2 * wMm * rho * 1e-6
    }
  }

  const radialBuildupMm = (odMm - idMm) / 2
  const approxWraps = radialBuildupMm / tMm
  const stripAreaM2 = (wMm * lengthMm) / 1_000_000
  const lengthFormatted = formatLengthMetricAndImperial(lengthMm)

  const geometryMetrics: CalculatorMetricItem[] = [
    {
      label: inputs.mode === 'by-od' ? 'Estimated Strip Length' : 'Theoretical Coil OD',
      value:
        inputs.mode === 'by-od'
          ? lengthFormatted.primary
          : `${formatEngineeringNumber(odMm)} mm`,
      subValue:
        inputs.mode === 'by-od'
          ? lengthFormatted.secondary
          : `${formatEngineeringNumber(odMm / MM_PER_INCH, { minDecimals: 2, maxDecimals: 2 })} in`,
      emphasis: true,
    },
    {
      label: 'Total Strip Area (1 Side)',
      value: `${formatEngineeringNumber(stripAreaM2)} m²`,
      subValue: `${formatEngineeringNumber(stripAreaM2 * 2)} m² both sides`,
    },
    {
      label: 'Radial Coil Build-Up',
      value: `${formatEngineeringNumber(radialBuildupMm)} mm`,
      subValue: `~${formatEngineeringNumber(approxWraps, { minDecimals: 0, maxDecimals: 0 })} wraps (tight)`,
    },
  ]

  if (totalKg === null || rho === null) {
    return {
      valid: true,
      errors: {},
      confidence: conf.level,
      confidenceLabel: conf.label,
      primaryMetric: null,
      secondaryMetrics: [],
      geometryMetrics,
      formulaTitle,
      formulaExpression,
      formulaTrace: `Strip Length = ${lengthFormatted.primary}, Theoretical OD = ${formatEngineeringNumber(odMm)} mm · Enter density to calculate coil weight.`,
      assumptions,
      copySummaryText: null,
      rfqPrefill: {
        materialSlug: density.materialSlug ?? undefined,
        gradeSlug: density.gradeSlug ?? undefined,
        productSlug: 'coils',
        dimensions: `${formatEngineeringNumber(wMm)} mm width · ${formatEngineeringNumber(idMm)} mm ID / ~${formatEngineeringNumber(odMm)} mm OD`,
        thickness: `${formatEngineeringNumber(tMm)} mm`,
        quantity: `${lengthFormatted.primary} strip length`,
        notes: 'Calculated via Coil Calculator. Please confirm verified density & coil mass.',
      },
    }
  }

  const kgPerMmWidth = totalKg / wMm
  const piw = kgToLb(totalKg) / (wMm / MM_PER_INCH)
  const kgPerM = (tMm * wMm * rho) / 1000
  const linear = formatLinearWeight(kgPerM)

  const primaryMetric =
    inputs.mode === 'by-weight'
      ? {
          label: 'Estimated Coil Strip Length',
          value: lengthFormatted.primary,
          secondaryLine: `${lengthFormatted.secondary} · Est. OD ${formatEngineeringNumber(odMm)} mm`,
          explanation: `Theoretical continuous strip length contained in a ${formatWeightPrimary(totalKg)} coil (${formatEngineeringNumber(tMm)} mm × ${formatEngineeringNumber(wMm)} mm) of ${materialLabel(density)} at ${rho.toFixed(2)} g/cm³.`,
        }
      : {
          label: 'Theoretical Coil Weight',
          value: formatWeightPrimary(totalKg),
          secondaryLine: formatWeightSecondary(totalKg),
          explanation: `Theoretical coil mass (${formatEngineeringNumber(tMm)} mm × ${formatEngineeringNumber(wMm)} mm, ${lengthFormatted.primary} strip) in ${materialLabel(density)} at ${rho.toFixed(2)} g/cm³.`,
          weightKg: totalKg,
        }

  const secondaryMetrics: CalculatorMetricItem[] = [
    ...(inputs.mode === 'by-weight'
      ? [
          {
            label: 'Input Coil Weight',
            value: formatWeightPrimary(totalKg),
            subValue: formatWeightSecondary(totalKg),
          },
        ]
      : [
          {
            label: 'Total Strip Length',
            value: lengthFormatted.primary,
            subValue: lengthFormatted.secondary,
            emphasis: true,
          },
        ]),
    {
      label: 'Theoretical Coil OD',
      value: `${formatEngineeringNumber(odMm)} mm`,
      subValue: `${formatEngineeringNumber(odMm / MM_PER_INCH)} in (ID ${formatEngineeringNumber(idMm)} mm)`,
      emphasis: inputs.mode === 'by-weight',
    },
    {
      label: 'Weight per Unit Width (PIW)',
      value: `${formatEngineeringNumber(kgPerMmWidth, { minDecimals: 2, maxDecimals: 3 })} kg/mm`,
      subValue: `${formatEngineeringNumber(piw, { minDecimals: 1, maxDecimals: 1 })} lb/in (PIW)`,
    },
    {
      label: 'Linear Strip Weight',
      value: linear.primary,
      subValue: linear.secondary,
    },
  ]

  return {
    valid: true,
    errors: {},
    confidence: conf.level,
    confidenceLabel: conf.label,
    primaryMetric,
    secondaryMetrics,
    geometryMetrics,
    formulaTitle,
    formulaExpression,
    formulaTrace: `t = ${formatEngineeringNumber(tMm)} mm, W = ${formatEngineeringNumber(wMm)} mm, L = ${lengthFormatted.primary}, ID = ${formatEngineeringNumber(idMm)} mm → OD = ${formatEngineeringNumber(odMm)} mm, Mass = ${formatEngineeringNumber(totalKg)} kg`,
    assumptions,
    copySummaryText: buildCopySummary({
      calculatorName: 'Coil Weight, Length & OD Calculator',
      density,
      dimensionSummary: `${formatEngineeringNumber(tMm)} mm × ${formatEngineeringNumber(wMm)} mm width, Core ID ${formatEngineeringNumber(idMm)} mm`,
      primaryLabel: primaryMetric.label,
      primaryValue: primaryMetric.value,
      secondaryLine: primaryMetric.secondaryLine,
      extraLines: [
        `Strip Length: ${lengthFormatted.primary}`,
        `Theoretical Coil Weight: ${formatWeightPrimary(totalKg)} (${formatWeightSecondary(totalKg)})`,
        `Theoretical Coil OD: ${formatEngineeringNumber(odMm)} mm (tight-wound)`,
        `Weight / Width: ${formatEngineeringNumber(kgPerMmWidth)} kg/mm (${formatEngineeringNumber(piw)} PIW)`,
      ],
      caveat: 'Tight-wound packing factor (1.00) assumed without interleaving.',
    }),
    rfqPrefill: {
      materialSlug: density.materialSlug ?? undefined,
      gradeSlug: density.gradeSlug ?? undefined,
      productSlug: 'coils',
      dimensions: `${formatEngineeringNumber(wMm)} mm width · ${formatEngineeringNumber(idMm)} mm ID / ~${formatEngineeringNumber(odMm)} mm OD`,
      thickness: `${formatEngineeringNumber(tMm)} mm`,
      quantity: `~${formatEngineeringNumber(totalKg)} kg (${formatEngineeringNumber(kgToMt(totalKg), { minDecimals: 3, maxDecimals: 3 })} MT / ~${lengthFormatted.primary})`,
      notes: `Estimated via Coil Calculator (${formatEngineeringNumber(tMm)} mm × ${formatEngineeringNumber(wMm)} mm, ~${formatEngineeringNumber(piw)} PIW, density ${rho.toFixed(2)} g/cm³).`,
    },
  }
}

/* ============================================================================
   6, 7, 8, 9. BAR CALCULATORS (Round, Flat, Square, Hex — Distinct Geometry)
   ============================================================================ */
export interface RoundBarInputs {
  diameter: string
  dimUnit: DimensionUnit
  length: string
  lengthUnit: LengthUnit
  quantity: string
}

export function calculateRoundBar(
  inputs: RoundBarInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const formulaTitle = 'Solid Round Bar Theoretical Mass'
  const formulaExpression = 'm = ρ × (π / 4) × D² × L × N'
  const errors: Record<string, string> = {}

  const dRaw = parsePositiveNumber(inputs.diameter)
  const lRaw = parsePositiveNumber(inputs.length)
  const { qty, error: qtyErr } = validateQuantity(inputs.quantity)

  if (dRaw === null || dRaw <= 0) errors.diameter = 'Enter a positive Bar Diameter.'
  if (lRaw === null || lRaw <= 0) errors.length = 'Enter a positive Bar Length.'
  if (qtyErr) errors.quantity = qtyErr

  const assumptions = [
    ...baseDensityAssumptions(density),
    {
      severity: 'info' as const,
      title: 'Nominal Solid Cylindrical Cross-Section',
      detail:
        'Uses nominal bar diameter without hot-rolled mill ovality, peeled/turned oversize allowance, or chamfer losses.',
    },
  ]

  if (Object.keys(errors).length > 0 || qty === null) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const dMm = dimensionToMm(dRaw!, inputs.dimUnit)
  const lenMm = lengthToMm(lRaw!, inputs.lengthUnit)
  const areaMm2 = (Math.PI * dMm * dMm) / 4
  const surfaceM2PerM = (Math.PI * dMm) / 1000
  const totalVolCm3 = (areaMm2 * lenMm * qty) / 1000

  return finalizeBarOutput({
    calculatorName: 'Round Bar Weight Calculator',
    productSlug: 'round-bars',
    barLabel: 'Round Bar',
    barPlural: 'Round Bars',
    dimSummary: `Ø ${formatEngineeringNumber(dMm)} mm × ${formatEngineeringNumber(mmToMeters(lenMm))} m`,
    rfqDimensions: `Ø ${formatEngineeringNumber(dMm)} mm × ${formatEngineeringNumber(mmToMeters(lenMm))} m length`,
    rfqThickness: `Ø ${formatEngineeringNumber(dMm)} mm diameter`,
    areaMm2,
    lenMm,
    qty,
    density,
    formulaTitle,
    formulaExpression,
    formulaTracePrefix: `(π / 4) × ${formatEngineeringNumber(dMm)}² = ${formatEngineeringNumber(areaMm2)} mm²`,
    assumptions,
    geometryMetrics: [
      { label: 'Cross-Sectional Area', value: `${formatEngineeringNumber(areaMm2)} mm²` },
      { label: 'Total Volume', value: `${formatEngineeringNumber(totalVolCm3)} cm³` },
      {
        label: 'Cylindrical Surface Area',
        value: `${formatEngineeringNumber(surfaceM2PerM)} m²/m`,
        subValue: `${formatEngineeringNumber(surfaceM2PerM * mmToMeters(lenMm) * qty)} m² total`,
      },
    ],
  })
}

export interface FlatBarInputs {
  width: string
  thickness: string
  dimUnit: DimensionUnit
  length: string
  lengthUnit: LengthUnit
  quantity: string
}

export function calculateFlatBar(
  inputs: FlatBarInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const formulaTitle = 'Rectangular Flat Bar Theoretical Mass'
  const formulaExpression = 'm = ρ × Width × Thickness × L × N'
  const errors: Record<string, string> = {}

  const wRaw = parsePositiveNumber(inputs.width)
  const tRaw = parsePositiveNumber(inputs.thickness)
  const lRaw = parsePositiveNumber(inputs.length)
  const { qty, error: qtyErr } = validateQuantity(inputs.quantity)

  if (wRaw === null || wRaw <= 0) errors.width = 'Enter a positive Flat Bar Width.'
  if (tRaw === null || tRaw <= 0) errors.thickness = 'Enter a positive Flat Bar Thickness.'
  if (lRaw === null || lRaw <= 0) errors.length = 'Enter a positive Bar Length.'
  if (qtyErr) errors.quantity = qtyErr

  const assumptions = [
    ...baseDensityAssumptions(density),
    {
      severity: 'info' as const,
      title: 'Sharp-Edge Rectangular Section',
      detail:
        'Calculates exact nominal rectangular cross-section (W × T). Slight edge rounding on rolled-edge flats is negligible for most procurement weight checks.',
    },
  ]

  if (Object.keys(errors).length > 0 || qty === null) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const wMm = dimensionToMm(wRaw!, inputs.dimUnit)
  const tMm = dimensionToMm(tRaw!, inputs.dimUnit)
  const lenMm = lengthToMm(lRaw!, inputs.lengthUnit)
  const areaMm2 = wMm * tMm
  const surfaceM2PerM = (2 * (wMm + tMm)) / 1000
  const totalVolCm3 = (areaMm2 * lenMm * qty) / 1000

  return finalizeBarOutput({
    calculatorName: 'Flat Bar Weight Calculator',
    productSlug: 'flat-bars',
    barLabel: 'Flat Bar',
    barPlural: 'Flat Bars',
    dimSummary: `${formatEngineeringNumber(wMm)} × ${formatEngineeringNumber(tMm)} mm × ${formatEngineeringNumber(mmToMeters(lenMm))} m`,
    rfqDimensions: `${formatEngineeringNumber(wMm)} mm W × ${formatEngineeringNumber(mmToMeters(lenMm))} m length`,
    rfqThickness: `${formatEngineeringNumber(tMm)} mm thickness`,
    areaMm2,
    lenMm,
    qty,
    density,
    formulaTitle,
    formulaExpression,
    formulaTracePrefix: `${formatEngineeringNumber(wMm)} × ${formatEngineeringNumber(tMm)} = ${formatEngineeringNumber(areaMm2)} mm²`,
    assumptions,
    geometryMetrics: [
      { label: 'Cross-Sectional Area', value: `${formatEngineeringNumber(areaMm2)} mm²` },
      { label: 'Total Volume', value: `${formatEngineeringNumber(totalVolCm3)} cm³` },
      {
        label: 'External Surface Area',
        value: `${formatEngineeringNumber(surfaceM2PerM)} m²/m`,
        subValue: `${formatEngineeringNumber(surfaceM2PerM * mmToMeters(lenMm) * qty)} m² total`,
      },
    ],
  })
}

export interface SquareBarInputs {
  side: string
  dimUnit: DimensionUnit
  length: string
  lengthUnit: LengthUnit
  quantity: string
}

export function calculateSquareBar(
  inputs: SquareBarInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const formulaTitle = 'Solid Square Bar Theoretical Mass'
  const formulaExpression = 'm = ρ × S² × L × N'
  const errors: Record<string, string> = {}

  const sRaw = parsePositiveNumber(inputs.side)
  const lRaw = parsePositiveNumber(inputs.length)
  const { qty, error: qtyErr } = validateQuantity(inputs.quantity)

  if (sRaw === null || sRaw <= 0) errors.side = 'Enter a positive Square Side (A/F).'
  if (lRaw === null || lRaw <= 0) errors.length = 'Enter a positive Bar Length.'
  if (qtyErr) errors.quantity = qtyErr

  const assumptions = [
    ...baseDensityAssumptions(density),
    {
      severity: 'info' as const,
      title: 'Nominal Square Cross-Section',
      detail:
        'Uses sharp-corner square area S² and exact diagonal S√2. Minor corner radii on hot-rolled square bars are not deducted.',
    },
  ]

  if (Object.keys(errors).length > 0 || qty === null) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const sMm = dimensionToMm(sRaw!, inputs.dimUnit)
  const lenMm = lengthToMm(lRaw!, inputs.lengthUnit)
  const areaMm2 = sMm * sMm
  const diagonalMm = sMm * Math.SQRT2
  const totalVolCm3 = (areaMm2 * lenMm * qty) / 1000

  return finalizeBarOutput({
    calculatorName: 'Square Bar Weight Calculator',
    productSlug: 'square-bars',
    barLabel: 'Square Bar',
    barPlural: 'Square Bars',
    dimSummary: `${formatEngineeringNumber(sMm)} × ${formatEngineeringNumber(sMm)} mm × ${formatEngineeringNumber(mmToMeters(lenMm))} m`,
    rfqDimensions: `${formatEngineeringNumber(sMm)} × ${formatEngineeringNumber(sMm)} mm × ${formatEngineeringNumber(mmToMeters(lenMm))} m length`,
    rfqThickness: `${formatEngineeringNumber(sMm)} mm square A/F`,
    areaMm2,
    lenMm,
    qty,
    density,
    formulaTitle,
    formulaExpression,
    formulaTracePrefix: `${formatEngineeringNumber(sMm)}² = ${formatEngineeringNumber(areaMm2)} mm²`,
    assumptions,
    geometryMetrics: [
      { label: 'Cross-Sectional Area', value: `${formatEngineeringNumber(areaMm2)} mm²` },
      {
        label: 'Across Corners (Diagonal)',
        value: `${formatEngineeringNumber(diagonalMm)} mm`,
        subValue: `${formatEngineeringNumber(diagonalMm / MM_PER_INCH, { minDecimals: 3, maxDecimals: 3 })} in`,
      },
      { label: 'Total Volume', value: `${formatEngineeringNumber(totalVolCm3)} cm³` },
    ],
  })
}

export interface HexBarInputs {
  acrossFlats: string
  dimUnit: DimensionUnit
  length: string
  lengthUnit: LengthUnit
  quantity: string
}

export function calculateHexBar(
  inputs: HexBarInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const formulaTitle = 'Regular Hexagonal Bar Theoretical Mass (Across Flats)'
  const formulaExpression = 'm = ρ × (√3 / 2) × (A/F)² × L × N   [≈ 0.866025 × (A/F)²]'
  const errors: Record<string, string> = {}

  const afRaw = parsePositiveNumber(inputs.acrossFlats)
  const lRaw = parsePositiveNumber(inputs.length)
  const { qty, error: qtyErr } = validateQuantity(inputs.quantity)

  if (afRaw === null || afRaw <= 0) errors.acrossFlats = 'Enter a positive Across-Flats (A/F) dimension.'
  if (lRaw === null || lRaw <= 0) errors.length = 'Enter a positive Bar Length.'
  if (qtyErr) errors.quantity = qtyErr

  const assumptions = [
    ...baseDensityAssumptions(density),
    {
      severity: 'info' as const,
      title: 'Across-Flats (A/F) Specification Basis',
      detail:
        'Industrial hex bars are specified by Across-Flats (wrench-flat) width F. Area = (√3 / 2) × F² ≈ 0.866025 × F²; Across-Corners diameter for collet/chuck clearance = (2 / √3) × F ≈ 1.1547 × F.',
    },
  ]

  if (Object.keys(errors).length > 0 || qty === null) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const afMm = dimensionToMm(afRaw!, inputs.dimUnit)
  const lenMm = lengthToMm(lRaw!, inputs.lengthUnit)
  const areaMm2 = (Math.sqrt(3) / 2) * afMm * afMm
  const acrossCornersMm = (2 / Math.sqrt(3)) * afMm
  const totalVolCm3 = (areaMm2 * lenMm * qty) / 1000

  return finalizeBarOutput({
    calculatorName: 'Hex Bar Weight Calculator',
    productSlug: 'hex-bars',
    barLabel: 'Hex Bar',
    barPlural: 'Hex Bars',
    dimSummary: `${formatEngineeringNumber(afMm)} mm A/F × ${formatEngineeringNumber(mmToMeters(lenMm))} m`,
    rfqDimensions: `${formatEngineeringNumber(afMm)} mm A/F × ${formatEngineeringNumber(mmToMeters(lenMm))} m length`,
    rfqThickness: `${formatEngineeringNumber(afMm)} mm Across Flats`,
    areaMm2,
    lenMm,
    qty,
    density,
    formulaTitle,
    formulaExpression,
    formulaTracePrefix: `(√3 / 2) × ${formatEngineeringNumber(afMm)}² = ${formatEngineeringNumber(areaMm2)} mm²`,
    assumptions,
    geometryMetrics: [
      { label: 'Cross-Sectional Area', value: `${formatEngineeringNumber(areaMm2)} mm²` },
      {
        label: 'Across Corners (A/C)',
        value: `${formatEngineeringNumber(acrossCornersMm)} mm`,
        subValue: `${formatEngineeringNumber(acrossCornersMm / MM_PER_INCH, { minDecimals: 3, maxDecimals: 3 })} in (chuck clearance)`,
      },
      { label: 'Total Volume', value: `${formatEngineeringNumber(totalVolCm3)} cm³` },
    ],
  })
}

function finalizeBarOutput(params: {
  calculatorName: string
  productSlug: string
  barLabel: string
  barPlural: string
  dimSummary: string
  rfqDimensions: string
  rfqThickness: string
  areaMm2: number
  lenMm: number
  qty: number
  density: ResolvedDensityInfo
  formulaTitle: string
  formulaExpression: string
  formulaTracePrefix: string
  assumptions: CalculatorAssumptionNote[]
  geometryMetrics: CalculatorMetricItem[]
}): CalculationOutput {
  const conf = resolveConfidence(params.density, false)
  const totalLengthM = mmToMeters(params.lenMm) * params.qty

  if (params.density.densityGPerCm3 === null) {
    return {
      valid: true,
      errors: {},
      confidence: conf.level,
      confidenceLabel: conf.label,
      primaryMetric: null,
      secondaryMetrics: [],
      geometryMetrics: params.geometryMetrics,
      formulaTitle: params.formulaTitle,
      formulaExpression: params.formulaExpression,
      formulaTrace: `${params.formulaTracePrefix} · Enter density to calculate weight.`,
      assumptions: params.assumptions,
      copySummaryText: null,
      rfqPrefill: {
        materialSlug: params.density.materialSlug ?? undefined,
        gradeSlug: params.density.gradeSlug ?? undefined,
        productSlug: params.productSlug,
        dimensions: params.rfqDimensions,
        thickness: params.rfqThickness,
        quantity: `${params.qty} ${params.qty === 1 ? 'bar' : 'bars'} (${formatEngineeringNumber(totalLengthM)} m total)`,
        notes: `Calculated via ${params.calculatorName} (${params.dimSummary}). Confirm verified density & tonnage.`,
      },
    }
  }

  const rho = params.density.densityGPerCm3
  const kgPerM = (params.areaMm2 * rho) / 1000
  const kgPerPiece = params.areaMm2 * params.lenMm * rho * 1e-6
  const totalKg = kgPerPiece * params.qty
  const linear = formatLinearWeight(kgPerM)

  const secondaryMetrics: CalculatorMetricItem[] = [
    { label: 'Linear Weight', value: linear.primary, subValue: linear.secondary, emphasis: true },
    {
      label: `Weight per ${params.barLabel}`,
      value: formatWeightPrimary(kgPerPiece),
      subValue: `${formatEngineeringNumber(kgToLb(kgPerPiece))} lb / bar`,
    },
    {
      label: 'Total Length',
      value: `${formatEngineeringNumber(totalLengthM)} m`,
      subValue: `${params.qty} ${params.qty === 1 ? 'bar' : 'bars'}`,
    },
    {
      label: 'Total Metric Tonnage',
      value: `${formatEngineeringNumber(kgToMt(totalKg), { minDecimals: 3, maxDecimals: 4 })} MT`,
      subValue: `${formatEngineeringNumber(kgToLb(totalKg))} lb`,
    },
  ]

  return {
    valid: true,
    errors: {},
    confidence: conf.level,
    confidenceLabel: conf.label,
    primaryMetric: {
      label:
        params.qty === 1
          ? `Theoretical ${params.barLabel} Weight`
          : `Total Theoretical Weight (${params.qty} ${params.barPlural})`,
      value: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      explanation: `Theoretical solid-bar weight of ${params.qty} ${params.qty === 1 ? 'bar' : 'bars'} (${params.dimSummary}) in ${materialLabel(params.density)} at ${rho.toFixed(2)} g/cm³.`,
      weightKg: totalKg,
    },
    secondaryMetrics,
    geometryMetrics: params.geometryMetrics,
    formulaTitle: params.formulaTitle,
    formulaExpression: params.formulaExpression,
    formulaTrace: `(${rho.toFixed(2)} g/cm³) × (${params.formulaTracePrefix}) × ${formatEngineeringNumber(mmToMeters(params.lenMm))} m × ${params.qty} = ${formatEngineeringNumber(totalKg)} kg`,
    assumptions: params.assumptions,
    copySummaryText: buildCopySummary({
      calculatorName: params.calculatorName,
      density: params.density,
      dimensionSummary: `${params.dimSummary} × ${params.qty} pcs`,
      primaryLabel: 'Total Theoretical Weight',
      primaryValue: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      extraLines: [
        `Linear Weight: ${linear.primary} (${linear.secondary})`,
        `Weight per Bar: ${formatWeightPrimary(kgPerPiece)}`,
      ],
    }),
    rfqPrefill: {
      materialSlug: params.density.materialSlug ?? undefined,
      gradeSlug: params.density.gradeSlug ?? undefined,
      productSlug: params.productSlug,
      dimensions: params.rfqDimensions,
      thickness: params.rfqThickness,
      quantity: `${params.qty} pcs (${formatEngineeringNumber(totalLengthM)} m / ~${formatEngineeringNumber(totalKg)} kg est.)`,
      notes: `Estimated via ${params.calculatorName} (${params.dimSummary}, density ${rho.toFixed(2)} g/cm³, est. ${formatEngineeringNumber(totalKg)} kg).`,
    },
  }
}

/* ============================================================================
   10. WIRE CALCULATOR (Bidirectional: Weight from Length OR Length per Spool)
   ============================================================================ */
export type WireCalculationMode = 'by-length' | 'by-weight'

export interface WireCalculatorInputs {
  mode: WireCalculationMode
  diameter: string
  dimUnit: DimensionUnit
  length: string
  lengthUnit: LengthUnit
  spoolWeight: string
  weightUnit: MassUnit
  spools: string
}

export function calculateWire(
  inputs: WireCalculatorInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const formulaTitle =
    inputs.mode === 'by-length'
      ? 'Drawn Wire Weight from Length'
      : 'Wire Length per Spool / Coil Weight'
  const formulaExpression =
    inputs.mode === 'by-length'
      ? 'm = ρ × (π / 4) × d² × L × N'
      : 'L = M / [ρ × (π / 4) × d²]'

  const errors: Record<string, string> = {}
  const dRaw = parsePositiveNumber(inputs.diameter)
  const { qty: spools, error: spoolErr } = validateQuantity(inputs.spools, 'spools')

  if (dRaw === null || dRaw <= 0) errors.diameter = 'Enter a positive Wire Diameter.'
  if (spoolErr) errors.spools = spoolErr

  let inputLenMm = 0
  let inputWeightKg = 0

  if (inputs.mode === 'by-length') {
    const lRaw = parsePositiveNumber(inputs.length)
    if (lRaw === null || lRaw <= 0) errors.length = 'Enter a positive Wire Length.'
    else inputLenMm = lengthToMm(lRaw, inputs.lengthUnit)
  } else {
    const wRaw = parsePositiveNumber(inputs.spoolWeight)
    if (wRaw === null || wRaw <= 0) errors.spoolWeight = 'Enter a positive Spool / Coil Weight.'
    else inputWeightKg = massToKg(wRaw, inputs.weightUnit)
  }

  const assumptions: CalculatorAssumptionNote[] = [
    ...baseDensityAssumptions(density),
    {
      severity: 'info',
      title: 'Exact Decimal Diameter Basis (Not Gauge Numbers)',
      detail:
        'Wire gauge scales (SWG, AWG/B&S, Washburn & Moen) differ across metals and regions. Calculations use exact decimal wire diameter (mm or in) for single-strand solid wire without spool tare weight.',
    },
  ]

  if (Object.keys(errors).length > 0 || spools === null) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const dMm = dimensionToMm(dRaw!, inputs.dimUnit)
  const areaMm2 = (Math.PI * dMm * dMm) / 4
  const conf = resolveConfidence(density, false)

  const geometryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Wire Diameter',
      value: `${formatEngineeringNumber(dMm, { minDecimals: 2, maxDecimals: 3 })} mm`,
      subValue: `${formatEngineeringNumber(dMm / MM_PER_INCH, { minDecimals: 4, maxDecimals: 4 })} in`,
    },
    {
      label: 'Wire Cross-Section',
      value: `${formatEngineeringNumber(areaMm2, { minDecimals: 3, maxDecimals: 4 })} mm²`,
    },
  ]

  if (density.densityGPerCm3 === null) {
    return {
      valid: true,
      errors: {},
      confidence: conf.level,
      confidenceLabel: conf.label,
      primaryMetric: null,
      secondaryMetrics: [],
      geometryMetrics,
      formulaTitle,
      formulaExpression,
      formulaTrace: `Cross-sectional area A = (π / 4) × ${formatEngineeringNumber(dMm, { maxDecimals: 3 })}² = ${formatEngineeringNumber(areaMm2, { maxDecimals: 4 })} mm² · Enter density to compute weight/length.`,
      assumptions,
      copySummaryText: null,
      rfqPrefill: {
        materialSlug: density.materialSlug ?? undefined,
        gradeSlug: density.gradeSlug ?? undefined,
        productSlug: 'wire',
        dimensions: `${spools} ${spools === 1 ? 'spool / coil' : 'spools / coils'}`,
        thickness: `${formatEngineeringNumber(dMm, { maxDecimals: 3 })} mm wire dia`,
        quantity:
          inputs.mode === 'by-weight'
            ? `${formatEngineeringNumber(inputWeightKg * spools)} kg total`
            : `${formatEngineeringNumber(mmToMeters(inputLenMm) * spools)} m total`,
        notes: `Calculated via Wire Calculator (Ø ${formatEngineeringNumber(dMm, { maxDecimals: 3 })} mm). Confirm verified density.`,
      },
    }
  }

  const rho = density.densityGPerCm3
  const gPerM = areaMm2 * rho // equals kg/km!
  const kgPerM = gPerM / 1000

  const perSpoolLenMm =
    inputs.mode === 'by-length'
      ? inputLenMm
      : (inputWeightKg * 1e6) / (areaMm2 * rho)
  const perSpoolKg =
    inputs.mode === 'by-weight'
      ? inputWeightKg
      : areaMm2 * inputLenMm * rho * 1e-6

  const totalLenMm = perSpoolLenMm * spools
  const totalKg = perSpoolKg * spools
  const perSpoolLenFmt = formatLengthMetricAndImperial(perSpoolLenMm)
  const totalLenFmt = formatLengthMetricAndImperial(totalLenMm)

  const primaryMetric =
    inputs.mode === 'by-weight'
      ? {
          label: spools === 1 ? 'Estimated Wire Length per Spool' : `Total Wire Length (${spools} Spools)`,
          value: totalLenFmt.primary,
          secondaryLine: totalLenFmt.secondary,
          explanation: `Theoretical continuous length of Ø ${formatEngineeringNumber(dMm, { maxDecimals: 3 })} mm ${materialLabel(density)} wire in ${formatWeightPrimary(totalKg)} net wire mass at ${rho.toFixed(2)} g/cm³.`,
        }
      : {
          label: spools === 1 ? 'Theoretical Wire Weight' : `Total Wire Weight (${spools} Spools)`,
          value: formatWeightPrimary(totalKg),
          secondaryLine: formatWeightSecondary(totalKg),
          explanation: `Theoretical net mass of ${totalLenFmt.primary} of Ø ${formatEngineeringNumber(dMm, { maxDecimals: 3 })} mm ${materialLabel(density)} wire at ${rho.toFixed(2)} g/cm³.`,
          weightKg: totalKg,
        }

  const secondaryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Linear Wire Mass',
      value: `${formatEngineeringNumber(gPerM, { minDecimals: 2, maxDecimals: 3 })} g/m`,
      subValue: `${formatEngineeringNumber(gPerM, { minDecimals: 2, maxDecimals: 3 })} kg/km`,
      emphasis: true,
    },
    {
      label: 'Per Spool / Coil',
      value: inputs.mode === 'by-weight' ? perSpoolLenFmt.primary : formatWeightPrimary(perSpoolKg),
      subValue: inputs.mode === 'by-weight' ? `${formatWeightPrimary(perSpoolKg)} net` : perSpoolLenFmt.primary,
    },
    {
      label: 'Meters per Kilogram',
      value: `${formatEngineeringNumber(1 / kgPerM, { minDecimals: 1, maxDecimals: 2 })} m/kg`,
      subValue: `${formatEngineeringNumber((1 / kgPerM) * 3.28084 * 0.45359237, { minDecimals: 1, maxDecimals: 1 })} ft/lb`,
    },
    {
      label: 'Total Net Wire Mass',
      value: formatWeightPrimary(totalKg),
      subValue: formatWeightSecondary(totalKg),
    },
  ]

  return {
    valid: true,
    errors: {},
    confidence: conf.level,
    confidenceLabel: conf.label,
    primaryMetric,
    secondaryMetrics,
    geometryMetrics,
    formulaTitle,
    formulaExpression,
    formulaTrace: `A = ${formatEngineeringNumber(areaMm2, { maxDecimals: 4 })} mm² · Linear mass = ${formatEngineeringNumber(gPerM, { maxDecimals: 3 })} g/m · ${totalLenFmt.primary} ↔ ${formatEngineeringNumber(totalKg)} kg`,
    assumptions,
    copySummaryText: buildCopySummary({
      calculatorName: 'Wire Weight & Spool Length Calculator',
      density,
      dimensionSummary: `Ø ${formatEngineeringNumber(dMm, { maxDecimals: 3 })} mm wire × ${spools} ${spools === 1 ? 'spool' : 'spools'}`,
      primaryLabel: primaryMetric.label,
      primaryValue: primaryMetric.value,
      secondaryLine: primaryMetric.secondaryLine,
      extraLines: [
        `Linear Mass: ${formatEngineeringNumber(gPerM, { maxDecimals: 3 })} g/m (${formatEngineeringNumber(gPerM, { maxDecimals: 3 })} kg/km)`,
        `Yield: ${formatEngineeringNumber(1 / kgPerM, { maxDecimals: 2 })} m/kg`,
      ],
    }),
    rfqPrefill: {
      materialSlug: density.materialSlug ?? undefined,
      gradeSlug: density.gradeSlug ?? undefined,
      productSlug: 'wire',
      dimensions: `${spools} ${spools === 1 ? 'spool' : 'spools'} (~${perSpoolLenFmt.primary} / spool)`,
      thickness: `${formatEngineeringNumber(dMm, { maxDecimals: 3 })} mm wire diameter`,
      quantity: `${formatWeightPrimary(totalKg)} net (~${totalLenFmt.primary})`,
      notes: `Estimated via Wire Calculator (Ø ${formatEngineeringNumber(dMm, { maxDecimals: 3 })} mm, ${formatEngineeringNumber(gPerM, { maxDecimals: 2 })} g/m, density ${rho.toFixed(2)} g/cm³).`,
    },
  }
}

/* ============================================================================
   11. CIRCLE / BLANK DISC CALCULATOR
   ============================================================================ */
export interface CircleCalculatorInputs {
  diameter: string
  dimUnit: DimensionUnit
  thickness: string
  thicknessUnit: DimensionUnit
  quantity: string
}

export function calculateCircle(
  inputs: CircleCalculatorInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const formulaTitle = 'Circular Blank / Disc Theoretical Mass'
  const formulaExpression = 'm = ρ × (π / 4) × D² × T × N'
  const errors: Record<string, string> = {}

  const dRaw = parsePositiveNumber(inputs.diameter)
  const tRaw = parsePositiveNumber(inputs.thickness)
  const { qty, error: qtyErr } = validateQuantity(inputs.quantity)

  if (dRaw === null || dRaw <= 0) errors.diameter = 'Enter a positive Circle Diameter.'
  if (tRaw === null || tRaw <= 0) errors.thickness = 'Enter a positive Disc Thickness.'
  if (qtyErr) errors.quantity = qtyErr

  const assumptions: CalculatorAssumptionNote[] = [
    ...baseDensityAssumptions(density),
    {
      severity: 'info',
      title: 'Single-Square Blank Comparison Note',
      detail:
        'The square-stock reference compares one circle of diameter D against a single D × D square blank (theoretical trim loss = 1 − π/4 ≈ 21.46%). Multi-row staggered blanking from coils/sheets reduces actual nesting scrap.',
    },
  ]

  if (Object.keys(errors).length > 0 || qty === null) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const dMm = dimensionToMm(dRaw!, inputs.dimUnit)
  const tMm = dimensionToMm(tRaw!, inputs.thicknessUnit)
  const areaMm2 = (Math.PI * dMm * dMm) / 4
  const discAreaM2 = areaMm2 / 1_000_000
  const volPerPieceMm3 = areaMm2 * tMm
  const totalVolCm3 = (volPerPieceMm3 * qty) / 1000
  const squareBlankVolMm3 = dMm * dMm * tMm
  const trimLossPct = (1 - Math.PI / 4) * 100

  const geometryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Disc Area (1 Side)',
      value: `${formatEngineeringNumber(discAreaM2, { minDecimals: 3, maxDecimals: 4 })} m²`,
      subValue: `${formatEngineeringNumber(discAreaM2 * qty)} m² total`,
    },
    {
      label: 'Total Metal Volume',
      value: `${formatEngineeringNumber(totalVolCm3)} cm³`,
    },
    {
      label: 'Single-Square Trim Ratio',
      value: `${formatEngineeringNumber(trimLossPct, { minDecimals: 2, maxDecimals: 2 })}%`,
      subValue: 'vs. un-nested D × D square',
    },
  ]

  const conf = resolveConfidence(density, false)
  const dimText = `Ø ${formatEngineeringNumber(dMm)} mm × ${formatEngineeringNumber(tMm)} mm thick`

  if (density.densityGPerCm3 === null) {
    return {
      valid: true,
      errors: {},
      confidence: conf.level,
      confidenceLabel: conf.label,
      primaryMetric: null,
      secondaryMetrics: [],
      geometryMetrics,
      formulaTitle,
      formulaExpression,
      formulaTrace: `Disc volume = (π / 4) × ${formatEngineeringNumber(dMm)}² × ${formatEngineeringNumber(tMm)} × ${qty} = ${formatEngineeringNumber(totalVolCm3)} cm³ · Enter density to calculate weight.`,
      assumptions,
      copySummaryText: null,
      rfqPrefill: {
        materialSlug: density.materialSlug ?? undefined,
        gradeSlug: density.gradeSlug ?? undefined,
        productSlug: 'circles',
        dimensions: `Ø ${formatEngineeringNumber(dMm)} mm circle`,
        thickness: `${formatEngineeringNumber(tMm)} mm`,
        quantity: `${qty} circles`,
        notes: `Calculated via Circle Calculator (${dimText}). Confirm verified density & tonnage.`,
      },
    }
  }

  const rho = density.densityGPerCm3
  const kgPerPiece = volPerPieceMm3 * rho * 1e-6
  const totalKg = kgPerPiece * qty
  const squareStockTotalKg = squareBlankVolMm3 * rho * 1e-6 * qty

  const secondaryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Weight per Circle',
      value: formatWeightPrimary(kgPerPiece),
      subValue: `${formatEngineeringNumber(kgToLb(kgPerPiece))} lb / disc`,
      emphasis: true,
    },
    {
      label: 'Ref. D × D Square Stock',
      value: formatWeightPrimary(squareStockTotalKg),
      subValue: `+${formatWeightPrimary(squareStockTotalKg - totalKg)} corner trim`,
    },
    {
      label: 'Total Tonnage',
      value: `${formatEngineeringNumber(kgToMt(totalKg), { minDecimals: 3, maxDecimals: 4 })} MT`,
      subValue: `${formatEngineeringNumber(kgToLb(totalKg))} lb`,
    },
  ]

  return {
    valid: true,
    errors: {},
    confidence: conf.level,
    confidenceLabel: conf.label,
    primaryMetric: {
      label: qty === 1 ? 'Theoretical Circle Weight' : `Total Theoretical Weight (${qty} Circles)`,
      value: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      explanation: `Theoretical blanked disc mass of ${qty} ${qty === 1 ? 'circle' : 'circles'} (${dimText}) in ${materialLabel(density)} at ${rho.toFixed(2)} g/cm³.`,
      weightKg: totalKg,
    },
    secondaryMetrics,
    geometryMetrics,
    formulaTitle,
    formulaExpression,
    formulaTrace: `(${rho.toFixed(2)} g/cm³) × (π / 4) × ${formatEngineeringNumber(dMm)}² × ${formatEngineeringNumber(tMm)} × ${qty} × 10⁻⁶ = ${formatEngineeringNumber(totalKg)} kg`,
    assumptions,
    copySummaryText: buildCopySummary({
      calculatorName: 'Circle / Disc Weight Calculator',
      density,
      dimensionSummary: `${dimText} × ${qty} discs`,
      primaryLabel: 'Total Theoretical Weight',
      primaryValue: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      extraLines: [
        `Weight per Disc: ${formatWeightPrimary(kgPerPiece)}`,
        `Reference D×D Square Stock: ${formatWeightPrimary(squareStockTotalKg)}`,
      ],
    }),
    rfqPrefill: {
      materialSlug: density.materialSlug ?? undefined,
      gradeSlug: density.gradeSlug ?? undefined,
      productSlug: 'circles',
      dimensions: `Ø ${formatEngineeringNumber(dMm)} mm circle`,
      thickness: `${formatEngineeringNumber(tMm)} mm`,
      quantity: `${qty} circles (~${formatEngineeringNumber(totalKg)} kg est.)`,
      notes: `Estimated via Circle Calculator (${dimText}, density ${rho.toFixed(2)} g/cm³, est. ${formatEngineeringNumber(totalKg)} kg).`,
    },
  }
}

/* ============================================================================
   12. RING CALCULATOR (Rolled / Forged / Machined Seamless Rings)
   ============================================================================ */
export interface RingCalculatorInputs {
  od: string
  id: string
  height: string
  dimUnit: DimensionUnit
  quantity: string
}

export function calculateRing(
  inputs: RingCalculatorInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const formulaTitle = 'Seamless Ring / Annular Cylinder Theoretical Mass'
  const formulaExpression = 'm = ρ × (π / 4) × (OD² − ID²) × H × N'
  const errors: Record<string, string> = {}

  const odRaw = parsePositiveNumber(inputs.od)
  const idRaw = parsePositiveNumber(inputs.id)
  const hRaw = parsePositiveNumber(inputs.height)
  const { qty, error: qtyErr } = validateQuantity(inputs.quantity)

  if (odRaw === null || odRaw <= 0) errors.od = 'Enter a positive Outer Diameter (OD).'
  if (idRaw === null || idRaw <= 0) errors.id = 'Enter a positive Inner Diameter (ID).'
  if (hRaw === null || hRaw <= 0) errors.height = 'Enter a positive Axial Height / Thickness.'
  if (qtyErr) errors.quantity = qtyErr

  const odMm = odRaw !== null && odRaw > 0 ? dimensionToMm(odRaw, inputs.dimUnit) : 0
  const idMm = idRaw !== null && idRaw > 0 ? dimensionToMm(idRaw, inputs.dimUnit) : 0
  const hMm = hRaw !== null && hRaw > 0 ? dimensionToMm(hRaw, inputs.dimUnit) : 0

  if (!errors.od && !errors.id && idMm >= odMm) {
    errors.id = `Inner Diameter (${formatEngineeringNumber(idMm)} mm) must be strictly less than Outer Diameter (${formatEngineeringNumber(odMm)} mm).`
  }

  const assumptions: CalculatorAssumptionNote[] = [
    ...baseDensityAssumptions(density),
    {
      severity: 'warning',
      title: 'Finished Machined Geometry vs. Rough-Forged Envelope',
      detail:
        'Calculates exact rectangular-section finished ring weight. When ordering rough-rolled or rough-forged rings, add forging/machining allowances (+OD, −ID, +Height) to your input dimensions to estimate rough shipping weight.',
    },
  ]

  if (Object.keys(errors).length > 0 || qty === null) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const radialWallMm = (odMm - idMm) / 2
  const annularFaceMm2 = (Math.PI / 4) * (odMm * odMm - idMm * idMm)
  const volPerPieceMm3 = annularFaceMm2 * hMm
  const totalVolCm3 = (volPerPieceMm3 * qty) / 1000

  const geometryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Radial Wall Width',
      value: `${formatEngineeringNumber(radialWallMm)} mm`,
      subValue: '(OD − ID) / 2',
    },
    {
      label: 'Annular Face Area',
      value: `${formatEngineeringNumber(annularFaceMm2)} mm²`,
    },
    {
      label: 'Total Ring Volume',
      value: `${formatEngineeringNumber(totalVolCm3)} cm³`,
    },
  ]

  const conf = resolveConfidence(density, false)
  const dimText = `${formatEngineeringNumber(odMm)} mm OD × ${formatEngineeringNumber(idMm)} mm ID × ${formatEngineeringNumber(hMm)} mm H`

  if (density.densityGPerCm3 === null) {
    return {
      valid: true,
      errors: {},
      confidence: conf.level,
      confidenceLabel: conf.label,
      primaryMetric: null,
      secondaryMetrics: [],
      geometryMetrics,
      formulaTitle,
      formulaExpression,
      formulaTrace: `V = (π / 4) × (${formatEngineeringNumber(odMm)}² − ${formatEngineeringNumber(idMm)}²) × ${formatEngineeringNumber(hMm)} × ${qty} = ${formatEngineeringNumber(totalVolCm3)} cm³ · Enter density to calculate weight.`,
      assumptions,
      copySummaryText: null,
      rfqPrefill: {
        materialSlug: density.materialSlug ?? undefined,
        gradeSlug: density.gradeSlug ?? undefined,
        productSlug: 'rings',
        dimensions: `${formatEngineeringNumber(odMm)} mm OD × ${formatEngineeringNumber(idMm)} mm ID`,
        thickness: `${formatEngineeringNumber(hMm)} mm axial height`,
        quantity: `${qty} ${qty === 1 ? 'ring' : 'rings'}`,
        notes: `Calculated via Ring Calculator (${dimText}). Confirm rough vs. finish machined dimensions and verified density.`,
      },
    }
  }

  const rho = density.densityGPerCm3
  const kgPerPiece = volPerPieceMm3 * rho * 1e-6
  const totalKg = kgPerPiece * qty

  const secondaryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Weight per Ring',
      value: formatWeightPrimary(kgPerPiece),
      subValue: `${formatEngineeringNumber(kgToLb(kgPerPiece))} lb / ring`,
      emphasis: true,
    },
    {
      label: 'Total Metric Tonnage',
      value: `${formatEngineeringNumber(kgToMt(totalKg), { minDecimals: 3, maxDecimals: 4 })} MT`,
      subValue: `${formatEngineeringNumber(kgToLb(totalKg))} lb`,
    },
    {
      label: 'Ring Quantity',
      value: `${qty} ${qty === 1 ? 'Ring' : 'Rings'}`,
      subValue: `Wall ${formatEngineeringNumber(radialWallMm)} mm`,
    },
  ]

  return {
    valid: true,
    errors: {},
    confidence: conf.level,
    confidenceLabel: conf.label,
    primaryMetric: {
      label: qty === 1 ? 'Theoretical Ring Weight' : `Total Theoretical Weight (${qty} Rings)`,
      value: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      explanation: `Theoretical machined annular weight of ${qty} ${qty === 1 ? 'ring' : 'rings'} (${dimText}) in ${materialLabel(density)} at ${rho.toFixed(2)} g/cm³.`,
      weightKg: totalKg,
    },
    secondaryMetrics,
    geometryMetrics,
    formulaTitle,
    formulaExpression,
    formulaTrace: `(${rho.toFixed(2)} g/cm³) × (π / 4) × (${formatEngineeringNumber(odMm)}² − ${formatEngineeringNumber(idMm)}²) × ${formatEngineeringNumber(hMm)} × ${qty} × 10⁻⁶ = ${formatEngineeringNumber(totalKg)} kg`,
    assumptions,
    copySummaryText: buildCopySummary({
      calculatorName: 'Ring Weight Calculator',
      density,
      dimensionSummary: `${dimText} × ${qty} pcs`,
      primaryLabel: 'Total Theoretical Weight',
      primaryValue: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      extraLines: [
        `Weight per Ring: ${formatWeightPrimary(kgPerPiece)}`,
        `Radial Wall Width: ${formatEngineeringNumber(radialWallMm)} mm`,
      ],
      caveat: 'Finished rectangular ring dimensions only; add machining allowance for rough forgings.',
    }),
    rfqPrefill: {
      materialSlug: density.materialSlug ?? undefined,
      gradeSlug: density.gradeSlug ?? undefined,
      productSlug: 'rings',
      dimensions: `${formatEngineeringNumber(odMm)} mm OD × ${formatEngineeringNumber(idMm)} mm ID`,
      thickness: `${formatEngineeringNumber(hMm)} mm axial height`,
      quantity: `${qty} rings (~${formatEngineeringNumber(totalKg)} kg est.)`,
      notes: `Estimated via Ring Calculator (${dimText}, density ${rho.toFixed(2)} g/cm³, est. ${formatEngineeringNumber(totalKg)} kg).`,
    },
  }
}

/* ============================================================================
   13. STRUCTURAL SECTIONS CALCULATOR (Angle / C-Channel / I-H Beam / Tee)
   ============================================================================ */
export type StructuralProfile = 'angle' | 'channel' | 'ibeam' | 'tee'

export interface StructuralSectionInputs {
  profile: StructuralProfile
  /** Angle: Leg A, Leg B, Thickness t */
  legA: string
  legB: string
  legThickness: string
  /** Channel / I-Beam / Tee: Overall Depth h, Flange Width b, Web t_w, Flange t_f */
  depth: string
  flangeWidth: string
  webThickness: string
  flangeThickness: string
  dimUnit: DimensionUnit
  length: string
  lengthUnit: LengthUnit
  quantity: string
}

export function calculateStructuralSection(
  inputs: StructuralSectionInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const formulaMap: Record<StructuralProfile, { title: string; expr: string; label: string }> = {
    angle: {
      title: 'Equal / Unequal Angle (L-Section) Nominal Mass',
      expr: 'A = t × (a + b − t)  |  m = ρ × A × L × N',
      label: 'Angle (L-Section)',
    },
    channel: {
      title: 'C-Channel (U-Section) Nominal Mass',
      expr: 'A = h·t_w + 2·(b − t_w)·t_f  |  m = ρ × A × L × N',
      label: 'C-Channel',
    },
    ibeam: {
      title: 'I-Beam / H-Beam Nominal Mass',
      expr: 'A = (h − 2·t_f)·t_w + 2·b·t_f  |  m = ρ × A × L × N',
      label: 'I-Beam / H-Beam',
    },
    tee: {
      title: 'Structural T-Section (Tee) Nominal Mass',
      expr: 'A = b·t_f + (h − t_f)·t_w  |  m = ρ × A × L × N',
      label: 'T-Section',
    },
  }

  const meta = formulaMap[inputs.profile]
  const errors: Record<string, string> = {}

  const lRaw = parsePositiveNumber(inputs.length)
  const { qty, error: qtyErr } = validateQuantity(inputs.quantity)
  if (lRaw === null || lRaw <= 0) errors.length = 'Enter a positive Section Length.'
  if (qtyErr) errors.quantity = qtyErr

  const lenMm = lRaw !== null && lRaw > 0 ? lengthToMm(lRaw, inputs.lengthUnit) : 0
  let areaMm2 = 0
  let dimSummary = ''
  let thicknessSummary = ''
  let tracePart = ''

  if (inputs.profile === 'angle') {
    const aRaw = parsePositiveNumber(inputs.legA)
    const bRaw = parsePositiveNumber(inputs.legB)
    const tRaw = parsePositiveNumber(inputs.legThickness)
    if (aRaw === null || aRaw <= 0) errors.legA = 'Enter a positive Leg A width.'
    if (bRaw === null || bRaw <= 0) errors.legB = 'Enter a positive Leg B width.'
    if (tRaw === null || tRaw <= 0) errors.legThickness = 'Enter a positive Leg Thickness.'

    if (aRaw && bRaw && tRaw && aRaw > 0 && bRaw > 0 && tRaw > 0) {
      const a = dimensionToMm(aRaw, inputs.dimUnit)
      const b = dimensionToMm(bRaw, inputs.dimUnit)
      const t = dimensionToMm(tRaw, inputs.dimUnit)
      if (t >= Math.min(a, b)) {
        errors.legThickness = 'Leg thickness must be less than both Leg A and Leg B.'
      } else {
        areaMm2 = t * (a + b - t)
        dimSummary = `Angle ${formatEngineeringNumber(a)} × ${formatEngineeringNumber(b)} × ${formatEngineeringNumber(t)} mm`
        thicknessSummary = `${formatEngineeringNumber(t)} mm leg thickness`
        tracePart = `${formatEngineeringNumber(t)} × (${formatEngineeringNumber(a)} + ${formatEngineeringNumber(b)} − ${formatEngineeringNumber(t)}) = ${formatEngineeringNumber(areaMm2)} mm²`
      }
    }
  } else {
    const hRaw = parsePositiveNumber(inputs.depth)
    const bRaw = parsePositiveNumber(inputs.flangeWidth)
    const twRaw = parsePositiveNumber(inputs.webThickness)
    const tfRaw = parsePositiveNumber(inputs.flangeThickness)
    if (hRaw === null || hRaw <= 0) errors.depth = 'Enter a positive Overall Depth (h).'
    if (bRaw === null || bRaw <= 0) errors.flangeWidth = 'Enter a positive Flange Width (b).'
    if (twRaw === null || twRaw <= 0) errors.webThickness = 'Enter a positive Web Thickness (t_w).'
    if (tfRaw === null || tfRaw <= 0) errors.flangeThickness = 'Enter a positive Flange Thickness (t_f).'

    if (hRaw && bRaw && twRaw && tfRaw && hRaw > 0 && bRaw > 0 && twRaw > 0 && tfRaw > 0) {
      const h = dimensionToMm(hRaw, inputs.dimUnit)
      const b = dimensionToMm(bRaw, inputs.dimUnit)
      const tw = dimensionToMm(twRaw, inputs.dimUnit)
      const tf = dimensionToMm(tfRaw, inputs.dimUnit)

      if (tw >= b) {
        errors.webThickness = `Web thickness (${formatEngineeringNumber(tw)} mm) must be less than Flange Width (${formatEngineeringNumber(b)} mm).`
      }
      if (inputs.profile === 'tee' && tf >= h) {
        errors.flangeThickness = `Flange thickness (${formatEngineeringNumber(tf)} mm) must be less than Overall Depth (${formatEngineeringNumber(h)} mm).`
      }
      if ((inputs.profile === 'channel' || inputs.profile === 'ibeam') && 2 * tf >= h) {
        errors.flangeThickness = `2 × Flange thickness (${formatEngineeringNumber(2 * tf)} mm) must be less than Overall Depth (${formatEngineeringNumber(h)} mm).`
      }

      if (!errors.webThickness && !errors.flangeThickness) {
        if (inputs.profile === 'channel') {
          areaMm2 = h * tw + 2 * (b - tw) * tf
          tracePart = `${formatEngineeringNumber(h)}×${formatEngineeringNumber(tw)} + 2×(${formatEngineeringNumber(b)}−${formatEngineeringNumber(tw)})×${formatEngineeringNumber(tf)} = ${formatEngineeringNumber(areaMm2)} mm²`
        } else if (inputs.profile === 'ibeam') {
          areaMm2 = (h - 2 * tf) * tw + 2 * b * tf
          tracePart = `(${formatEngineeringNumber(h)}−2×${formatEngineeringNumber(tf)})×${formatEngineeringNumber(tw)} + 2×${formatEngineeringNumber(b)}×${formatEngineeringNumber(tf)} = ${formatEngineeringNumber(areaMm2)} mm²`
        } else {
          areaMm2 = b * tf + (h - tf) * tw
          tracePart = `${formatEngineeringNumber(b)}×${formatEngineeringNumber(tf)} + (${formatEngineeringNumber(h)}−${formatEngineeringNumber(tf)})×${formatEngineeringNumber(tw)} = ${formatEngineeringNumber(areaMm2)} mm²`
        }
        dimSummary = `${meta.label} ${formatEngineeringNumber(h)} × ${formatEngineeringNumber(b)} mm (tw ${formatEngineeringNumber(tw)} / tf ${formatEngineeringNumber(tf)} mm)`
        thicknessSummary = `Web ${formatEngineeringNumber(tw)} mm / Flange ${formatEngineeringNumber(tf)} mm`
      }
    }
  }

  const assumptions: CalculatorAssumptionNote[] = [
    ...baseDensityAssumptions(density),
    {
      severity: 'warning',
      title: 'Idealized Sharp-Corner Section — Confirm Mill Profile Table',
      detail:
        'This formula calculates rectangular web/flange elements with sharp 90° junctions and uniform flange thickness. Standard hot-rolled sections (ASTM A6, EN 10056, EN 10279, IS 808) include internal root fillets, rounded toes, and sometimes tapered inner flanges, typically shifting real kg/m by ~1–5%. Confirm final structural tonnage against the governing section table or extrusion die drawing.',
    },
  ]

  if (Object.keys(errors).length > 0 || qty === null) {
    return buildErrorOutput(errors, meta.title, meta.expr, assumptions)
  }

  const totalLengthM = mmToMeters(lenMm) * qty
  const totalVolCm3 = (areaMm2 * lenMm * qty) / 1000
  const geometryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Nominal Section Area',
      value: `${formatEngineeringNumber(areaMm2)} mm²`,
      subValue: `${formatEngineeringNumber(areaMm2 / 100, { minDecimals: 2, maxDecimals: 2 })} cm²`,
    },
    { label: 'Total Length', value: `${formatEngineeringNumber(totalLengthM)} m`, subValue: `${qty} pcs` },
    { label: 'Nominal Volume', value: `${formatEngineeringNumber(totalVolCm3)} cm³` },
  ]

  const conf = resolveConfidence(density, true)

  if (density.densityGPerCm3 === null) {
    return {
      valid: true,
      errors: {},
      confidence: conf.level,
      confidenceLabel: conf.label,
      primaryMetric: null,
      secondaryMetrics: [],
      geometryMetrics,
      formulaTitle: meta.title,
      formulaExpression: meta.expr,
      formulaTrace: `A = ${tracePart} · Enter density to compute nominal weight.`,
      assumptions,
      copySummaryText: null,
      rfqPrefill: {
        materialSlug: density.materialSlug ?? undefined,
        gradeSlug: density.gradeSlug ?? undefined,
        productSlug: 'structural-sections',
        dimensions: `${dimSummary} × ${formatEngineeringNumber(mmToMeters(lenMm))} m`,
        thickness: thicknessSummary,
        quantity: `${qty} lengths (${formatEngineeringNumber(totalLengthM)} m total)`,
        notes: `Calculated via Structural Sections Calculator (${dimSummary}). Please confirm exact standard profile kg/m and verified density.`,
      },
    }
  }

  const rho = density.densityGPerCm3
  const kgPerM = (areaMm2 * rho) / 1000
  const kgPerPiece = areaMm2 * lenMm * rho * 1e-6
  const totalKg = kgPerPiece * qty
  const linear = formatLinearWeight(kgPerM)

  const secondaryMetrics: CalculatorMetricItem[] = [
    { label: 'Nominal Linear Weight', value: linear.primary, subValue: linear.secondary, emphasis: true },
    {
      label: 'Weight per Piece',
      value: formatWeightPrimary(kgPerPiece),
      subValue: `${formatEngineeringNumber(kgToLb(kgPerPiece))} lb / pc`,
    },
    {
      label: 'Total Tonnage',
      value: `${formatEngineeringNumber(kgToMt(totalKg), { minDecimals: 3, maxDecimals: 4 })} MT`,
      subValue: `${formatEngineeringNumber(kgToLb(totalKg))} lb`,
    },
  ]

  return {
    valid: true,
    errors: {},
    confidence: conf.level,
    confidenceLabel: conf.label,
    primaryMetric: {
      label: qty === 1 ? `Nominal ${meta.label} Weight` : `Total Nominal Weight (${qty} Pieces)`,
      value: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      explanation: `Sharp-corner geometric estimate for ${qty} × ${formatEngineeringNumber(mmToMeters(lenMm))} m ${meta.label} in ${materialLabel(density)} at ${rho.toFixed(2)} g/cm³ (excludes root fillets & flange taper).`,
      weightKg: totalKg,
    },
    secondaryMetrics,
    geometryMetrics,
    formulaTitle: meta.title,
    formulaExpression: meta.expr,
    formulaTrace: `(${rho.toFixed(2)} g/cm³) × (${tracePart}) × ${formatEngineeringNumber(mmToMeters(lenMm))} m × ${qty} = ${formatEngineeringNumber(totalKg)} kg`,
    assumptions,
    copySummaryText: buildCopySummary({
      calculatorName: 'Structural Sections Weight Calculator',
      density,
      dimensionSummary: `${dimSummary} × ${formatEngineeringNumber(mmToMeters(lenMm))} m × ${qty} pcs`,
      primaryLabel: 'Total Nominal Weight',
      primaryValue: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      extraLines: [
        `Nominal Linear Weight: ${linear.primary}`,
        `Nominal Section Area: ${formatEngineeringNumber(areaMm2)} mm²`,
      ],
      caveat: 'Idealized sharp-corner approximation; confirm exact kg/m from ASTM A6 / EN 10056 / IS 808 / die drawing.',
    }),
    rfqPrefill: {
      materialSlug: density.materialSlug ?? undefined,
      gradeSlug: density.gradeSlug ?? undefined,
      productSlug: 'structural-sections',
      dimensions: `${dimSummary} × ${formatEngineeringNumber(mmToMeters(lenMm))} m`,
      thickness: thicknessSummary,
      quantity: `${qty} pcs (${formatEngineeringNumber(totalLengthM)} m / ~${formatEngineeringNumber(totalKg)} kg nom.)`,
      notes: `Estimated via Structural Sections Calculator (${dimSummary}, sharp-corner approximation, density ${rho.toFixed(2)} g/cm³). Confirm standard profile table weight.`,
    },
  }
}

/* ============================================================================
   14. BUTT-WELD ELBOW CALCULATOR (Fittings — Pappus Toroidal Theorem + Honest Scope)
   ============================================================================ */
export interface ElbowFittingInputs {
  od: string
  odUnit: DimensionUnit
  wallThickness: string
  wallUnit: DimensionUnit
  bendRadius: string
  radiusUnit: DimensionUnit
  bendAngleDeg: string
  quantity: string
  presetTag?: string
}

export function calculateElbowFitting(
  inputs: ElbowFittingInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const formulaTitle = 'Butt-Weld Pipe Elbow Theoretical Mass (Pappus Toroidal Arc)'
  const formulaExpression = 'L_arc = π × R × (θ / 180°)  |  m = ρ × π × (OD − WT) × WT × L_arc × N'
  const errors: Record<string, string> = {}

  const odRaw = parsePositiveNumber(inputs.od)
  const wtRaw = parsePositiveNumber(inputs.wallThickness)
  const rRaw = parsePositiveNumber(inputs.bendRadius)
  const angleRaw = parsePositiveNumber(inputs.bendAngleDeg)
  const { qty, error: qtyErr } = validateQuantity(inputs.quantity)

  if (odRaw === null || odRaw <= 0) errors.od = 'Enter a positive Pipe OD.'
  if (wtRaw === null || wtRaw <= 0) errors.wallThickness = 'Enter a positive Wall Thickness.'
  if (rRaw === null || rRaw <= 0) errors.bendRadius = 'Enter a positive Centerline Bend Radius (R).'
  if (angleRaw === null || angleRaw <= 0 || angleRaw > 180) {
    errors.bendAngleDeg = 'Enter a bend angle between 1° and 180° (e.g., 45°, 90°, 180°).'
  }
  if (qtyErr) errors.quantity = qtyErr

  const odMm = odRaw !== null && odRaw > 0 ? dimensionToMm(odRaw, inputs.odUnit) : 0
  const wtMm = wtRaw !== null && wtRaw > 0 ? dimensionToMm(wtRaw, inputs.wallUnit) : 0
  const rMm = rRaw !== null && rRaw > 0 ? dimensionToMm(rRaw, inputs.radiusUnit) : 0

  if (!errors.od && !errors.wallThickness && wtMm * 2 >= odMm) {
    errors.wallThickness = 'Wall thickness × 2 must be less than Pipe OD.'
  }
  if (!errors.od && !errors.bendRadius && rMm <= odMm / 2) {
    errors.bendRadius = `Centerline bend radius (${formatEngineeringNumber(rMm)} mm) must exceed half the Pipe OD (${formatEngineeringNumber(odMm / 2)} mm) to avoid geometric self-intersection.`
  }

  const assumptions: CalculatorAssumptionNote[] = [
    ...baseDensityAssumptions(density),
    {
      severity: 'warning',
      title: 'Uniform-Wall Toroidal Elbow Model (ASME B16.9 Scope)',
      detail:
        'Uses Pappus’s Second Centroid Theorem assuming uniform nominal wall thickness around the bend. Real hot-mandrel or cold-formed ASME B16.9 elbows experience minor intrados thickening / extrados thinning and bevel-end tolerances.',
    },
    {
      severity: 'warning',
      title: 'Tees, Reducers, Caps & Forged Fittings Excluded from Generic Formulas',
      detail:
        'Butt-weld tees, concentric/eccentric reducers, stub ends, end caps (ASME B16.9), and forged socket-weld/threaded fittings (ASME B16.11) have crotch reinforcements, transition knuckles, and forging envelopes that vary by manufacturer — request verified catalogue weights via RFQ instead of estimating with generic pipe formulas.',
    },
  ]

  if (Object.keys(errors).length > 0 || qty === null) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const angleDeg = angleRaw!
  const areaMm2 = Math.PI * (odMm - wtMm) * wtMm
  const arcLenMm = (Math.PI * rMm * angleDeg) / 180
  const volPerPieceMm3 = areaMm2 * arcLenMm
  const totalVolCm3 = (volPerPieceMm3 * qty) / 1000
  const centerToEndMm =
    angleDeg < 180 ? rMm * Math.tan(((angleDeg / 2) * Math.PI) / 180) : null

  const geometryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Centerline Arc Length',
      value: `${formatEngineeringNumber(arcLenMm)} mm`,
      subValue: `${formatEngineeringNumber(arcLenMm / MM_PER_INCH)} in`,
    },
    ...(centerToEndMm !== null
      ? [
          {
            label: 'Center-to-End (Tangent)',
            value: `${formatEngineeringNumber(centerToEndMm)} mm`,
            subValue: angleDeg === 90 ? 'Equals R for 90°' : `R × tan(${angleDeg / 2}°)`,
          },
        ]
      : [
          {
            label: 'Center-to-Center (180° Return)',
            value: `${formatEngineeringNumber(2 * rMm)} mm`,
            subValue: '2 × R',
          },
        ]),
    {
      label: 'Pipe Wall Area',
      value: `${formatEngineeringNumber(areaMm2)} mm²`,
      subValue: `${formatEngineeringNumber(totalVolCm3)} cm³ total`,
    },
  ]

  const conf = resolveConfidence(density, true)
  const dimText = `${angleDeg}° BW Elbow · ${formatEngineeringNumber(odMm)} mm OD × ${formatEngineeringNumber(wtMm)} mm WT · R=${formatEngineeringNumber(rMm)} mm${inputs.presetTag ? ` (${inputs.presetTag})` : ''}`

  if (density.densityGPerCm3 === null) {
    return {
      valid: true,
      errors: {},
      confidence: conf.level,
      confidenceLabel: conf.label,
      primaryMetric: null,
      secondaryMetrics: [],
      geometryMetrics,
      formulaTitle,
      formulaExpression,
      formulaTrace: `L_arc = π × ${formatEngineeringNumber(rMm)} × (${angleDeg}/180) = ${formatEngineeringNumber(arcLenMm)} mm · Enter density to calculate weight.`,
      assumptions,
      copySummaryText: null,
      rfqPrefill: {
        materialSlug: density.materialSlug ?? undefined,
        gradeSlug: density.gradeSlug ?? undefined,
        productSlug: 'fittings',
        dimensions: dimText,
        thickness: `${formatEngineeringNumber(wtMm)} mm WT`,
        quantity: `${qty} ${qty === 1 ? 'elbow' : 'elbows'}`,
        notes: `Calculated via Butt-Weld Elbow Calculator (${dimText}). Confirm ASME B16.9 weight & verified density.`,
      },
    }
  }

  const rho = density.densityGPerCm3
  const kgPerPiece = volPerPieceMm3 * rho * 1e-6
  const totalKg = kgPerPiece * qty

  const secondaryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Weight per Elbow',
      value: formatWeightPrimary(kgPerPiece),
      subValue: `${formatEngineeringNumber(kgToLb(kgPerPiece))} lb / pc`,
      emphasis: true,
    },
    {
      label: 'Total Metric Tonnage',
      value: `${formatEngineeringNumber(kgToMt(totalKg), { minDecimals: 3, maxDecimals: 4 })} MT`,
      subValue: `${formatEngineeringNumber(kgToLb(totalKg))} lb`,
    },
    {
      label: 'Elbow Quantity',
      value: `${qty} ${qty === 1 ? 'Fitting' : 'Fittings'}`,
      subValue: `${angleDeg}° bend`,
    },
  ]

  return {
    valid: true,
    errors: {},
    confidence: conf.level,
    confidenceLabel: conf.label,
    primaryMetric: {
      label: qty === 1 ? 'Theoretical Elbow Weight' : `Total Theoretical Weight (${qty} Elbows)`,
      value: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      explanation: `Uniform-wall toroidal estimate for ${qty} × ${angleDeg}° butt-weld ${qty === 1 ? 'elbow' : 'elbows'} in ${materialLabel(density)} at ${rho.toFixed(2)} g/cm³.`,
      weightKg: totalKg,
    },
    secondaryMetrics,
    geometryMetrics,
    formulaTitle,
    formulaExpression,
    formulaTrace: `(${rho.toFixed(2)} g/cm³) × (${formatEngineeringNumber(areaMm2)} mm²) × (${formatEngineeringNumber(arcLenMm)} mm arc) × ${qty} × 10⁻⁶ = ${formatEngineeringNumber(totalKg)} kg`,
    assumptions,
    copySummaryText: buildCopySummary({
      calculatorName: 'Butt-Weld Elbow Weight Calculator',
      density,
      dimensionSummary: `${dimText} × ${qty} pcs`,
      primaryLabel: 'Total Theoretical Weight',
      primaryValue: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      extraLines: [
        `Weight per Elbow: ${formatWeightPrimary(kgPerPiece)}`,
        `Centerline Arc Length: ${formatEngineeringNumber(arcLenMm)} mm`,
      ],
      caveat: 'Uniform-wall toroidal model (ASME B16.9 elbows only); confirm tees/reducers/forged fittings via manufacturer tables.',
    }),
    rfqPrefill: {
      materialSlug: density.materialSlug ?? undefined,
      gradeSlug: density.gradeSlug ?? undefined,
      productSlug: 'fittings',
      dimensions: dimText,
      thickness: `${formatEngineeringNumber(wtMm)} mm WT`,
      quantity: `${qty} elbows (~${formatEngineeringNumber(totalKg)} kg est.)`,
      notes: `Estimated via Butt-Weld Elbow Calculator (${dimText}, density ${rho.toFixed(2)} g/cm³, est. ${formatEngineeringNumber(totalKg)} kg).`,
    },
  }
}

/* ============================================================================
   15. PLATE & BLIND FLANGE CALCULATOR (Exact Machined Disc/Ring + Bolt Deduction)
   ============================================================================ */
export type FlangeCalcStyle = 'plate-ring' | 'blind'

export interface FlangeCalculatorInputs {
  flangeStyle: FlangeCalcStyle
  od: string
  boreId: string
  thickness: string
  boltCount: string
  boltHoleDia: string
  includeRaisedFace: boolean
  raisedFaceOd: string
  raisedFaceHeight: string
  dimUnit: DimensionUnit
  quantity: string
}

export function calculatePlateBlindFlange(
  inputs: FlangeCalculatorInputs,
  density: ResolvedDensityInfo,
): CalculationOutput {
  const isBlind = inputs.flangeStyle === 'blind'
  const formulaTitle = isBlind
    ? 'Machined Blind Flange Theoretical Mass'
    : 'Machined Flat Plate / Ring Flange Theoretical Mass'
  const formulaExpression = isBlind
    ? 'V = [(π/4)·OD² − n·(π/4)·d_b²]·C + V_RF  |  m = ρ × V × N'
    : 'V = [(π/4)·(OD² − ID²) − n·(π/4)·d_b²]·C + V_RF  |  m = ρ × V × N'

  const errors: Record<string, string> = {}

  const odRaw = parsePositiveNumber(inputs.od)
  const cRaw = parsePositiveNumber(inputs.thickness)
  const { qty, error: qtyErr } = validateQuantity(inputs.quantity)

  if (odRaw === null || odRaw <= 0) errors.od = 'Enter a positive Flange OD.'
  if (cRaw === null || cRaw <= 0) errors.thickness = 'Enter a positive Flange Body Thickness (excluding RF).'
  if (qtyErr) errors.quantity = qtyErr

  const odMm = odRaw !== null && odRaw > 0 ? dimensionToMm(odRaw, inputs.dimUnit) : 0
  const cMm = cRaw !== null && cRaw > 0 ? dimensionToMm(cRaw, inputs.dimUnit) : 0

  let idMm = 0
  if (!isBlind) {
    const idRaw = parsePositiveNumber(inputs.boreId)
    if (idRaw === null || idRaw <= 0) {
      errors.boreId = 'Enter a positive Bore Inside Diameter (ID).'
    } else {
      idMm = dimensionToMm(idRaw, inputs.dimUnit)
      if (!errors.od && idMm >= odMm) {
        errors.boreId = `Bore ID (${formatEngineeringNumber(idMm)} mm) must be less than Flange OD (${formatEngineeringNumber(odMm)} mm).`
      }
    }
  }

  const boltCountParsed = parseIntegerCount(inputs.boltCount)
  let boltCount = 0
  let boltDiaMm = 0
  if (boltCountParsed === null || boltCountParsed < 0 || boltCountParsed > 200) {
    errors.boltCount = 'Enter 0 or a whole number of bolt holes (up to 200).'
  } else {
    boltCount = boltCountParsed
    if (boltCount > 0) {
      const bdRaw = parsePositiveNumber(inputs.boltHoleDia)
      if (bdRaw === null || bdRaw <= 0) {
        errors.boltHoleDia = 'Enter a positive Bolt Hole Diameter when bolt count > 0.'
      } else {
        boltDiaMm = dimensionToMm(bdRaw, inputs.dimUnit)
        if (!errors.od && boltDiaMm >= (odMm - idMm) / 2) {
          errors.boltHoleDia = 'Bolt hole diameter cannot exceed the radial flange face width (OD − ID)/2.'
        }
      }
    }
  }

  let rfOdMm = 0
  let rfHeightMm = 0
  if (inputs.includeRaisedFace) {
    const rfOdRaw = parsePositiveNumber(inputs.raisedFaceOd)
    const rfHRaw = parsePositiveNumber(inputs.raisedFaceHeight)
    if (rfOdRaw === null || rfOdRaw <= 0) {
      errors.raisedFaceOd = 'Enter a positive Raised Face OD.'
    } else {
      rfOdMm = dimensionToMm(rfOdRaw, inputs.dimUnit)
      if (!errors.od && rfOdMm > odMm) {
        errors.raisedFaceOd = 'Raised Face OD cannot exceed Flange OD.'
      }
      if (!isBlind && !errors.boreId && rfOdMm <= idMm) {
        errors.raisedFaceOd = 'Raised Face OD must exceed Flange Bore ID.'
      }
    }
    if (rfHRaw === null || rfHRaw <= 0) {
      errors.raisedFaceHeight = 'Enter a positive Raised Face Height (e.g., 1.6 mm for Class 150/300, 6.4 mm for Class 600+).'
    } else {
      rfHeightMm = dimensionToMm(rfHRaw, inputs.dimUnit)
    }
  }

  const assumptions: CalculatorAssumptionNote[] = [
    ...baseDensityAssumptions(density),
    {
      severity: 'warning',
      title: 'Plate / Blind Flange Geometry Only — Hubbed Forged Flanges Require Standard Tables',
      detail:
        'This exact geometric model covers flat plate ring flanges and blind flanges (including bolt-hole subtraction and optional raised face). Hubbed forged flanges (Weld-Neck, Hubbed Slip-On, Socket-Weld, Threaded, Lap-Joint, and RTJ grooves under ASME B16.5 / B16.47 / EN 1092-1) contain tapered hubs and bevels not represented here — confirm official ASME/EN flange weights via RFQ.',
    },
  ]

  if (Object.keys(errors).length > 0 || qty === null) {
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const discAreaMm2 = isBlind
    ? (Math.PI / 4) * odMm * odMm
    : (Math.PI / 4) * (odMm * odMm - idMm * idMm)
  const holesAreaMm2 = boltCount * (Math.PI / 4) * boltDiaMm * boltDiaMm

  if (holesAreaMm2 >= discAreaMm2) {
    errors.boltHoleDia = 'Combined bolt-hole area exceeds available flange face area. Check dimensions.'
    return buildErrorOutput(errors, formulaTitle, formulaExpression, assumptions)
  }

  const bodyVolMm3 = (discAreaMm2 - holesAreaMm2) * cMm
  const rfVolMm3 = inputs.includeRaisedFace
    ? (Math.PI / 4) * (rfOdMm * rfOdMm - idMm * idMm) * rfHeightMm
    : 0
  const volPerPieceMm3 = bodyVolMm3 + rfVolMm3
  const totalVolCm3 = (volPerPieceMm3 * qty) / 1000
  const boltDeductPct = (holesAreaMm2 / discAreaMm2) * 100

  const geometryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Net Flange Body Volume',
      value: `${formatEngineeringNumber(volPerPieceMm3 / 1000)} cm³ / pc`,
      subValue: `${formatEngineeringNumber(totalVolCm3)} cm³ total`,
    },
    {
      label: 'Bolt-Hole Deduction',
      value: `${boltCount} × Ø ${formatEngineeringNumber(boltDiaMm)} mm`,
      subValue: `−${formatEngineeringNumber(boltDeductPct, { minDecimals: 1, maxDecimals: 2 })}% of disc area`,
    },
    {
      label: 'Overall Height',
      value: `${formatEngineeringNumber(cMm + rfHeightMm)} mm`,
      subValue: inputs.includeRaisedFace
        ? `Body ${formatEngineeringNumber(cMm)} + RF ${formatEngineeringNumber(rfHeightMm)} mm`
        : 'Flat Face (FF)',
    },
  ]

  const conf = resolveConfidence(density, false)
  const styleLabel = isBlind ? 'Blind Flange' : 'Plate Ring Flange'
  const dimText = isBlind
    ? `${styleLabel} ${formatEngineeringNumber(odMm)} mm OD × ${formatEngineeringNumber(cMm)} mm thk (${boltCount}×Ø${formatEngineeringNumber(boltDiaMm)} mm holes${inputs.includeRaisedFace ? `, RF ${formatEngineeringNumber(rfOdMm)}×${formatEngineeringNumber(rfHeightMm)} mm` : ''})`
    : `${styleLabel} ${formatEngineeringNumber(odMm)} mm OD × ${formatEngineeringNumber(idMm)} mm ID × ${formatEngineeringNumber(cMm)} mm thk (${boltCount}×Ø${formatEngineeringNumber(boltDiaMm)} mm holes${inputs.includeRaisedFace ? `, RF ${formatEngineeringNumber(rfOdMm)}×${formatEngineeringNumber(rfHeightMm)} mm` : ''})`

  if (density.densityGPerCm3 === null) {
    return {
      valid: true,
      errors: {},
      confidence: conf.level,
      confidenceLabel: conf.label,
      primaryMetric: null,
      secondaryMetrics: [],
      geometryMetrics,
      formulaTitle,
      formulaExpression,
      formulaTrace: `Net volume = ${formatEngineeringNumber(volPerPieceMm3 / 1000)} cm³ per flange × ${qty} = ${formatEngineeringNumber(totalVolCm3)} cm³ · Enter density to calculate weight.`,
      assumptions,
      copySummaryText: null,
      rfqPrefill: {
        materialSlug: density.materialSlug ?? undefined,
        gradeSlug: density.gradeSlug ?? undefined,
        productSlug: 'flanges',
        dimensions: dimText,
        thickness: `${formatEngineeringNumber(cMm)} mm body${inputs.includeRaisedFace ? ` + ${formatEngineeringNumber(rfHeightMm)} mm RF` : ''}`,
        quantity: `${qty} ${qty === 1 ? 'flange' : 'flanges'}`,
        notes: `Calculated via Plate & Blind Flange Calculator (${dimText}). Confirm ASME B16.5 / EN 1092-1 standard details and verified density.`,
      },
    }
  }

  const rho = density.densityGPerCm3
  const kgPerPiece = volPerPieceMm3 * rho * 1e-6
  const totalKg = kgPerPiece * qty
  const blankNoHolesKg = ((discAreaMm2 * cMm + rfVolMm3) * rho * 1e-6) * qty

  const secondaryMetrics: CalculatorMetricItem[] = [
    {
      label: 'Weight per Flange',
      value: formatWeightPrimary(kgPerPiece),
      subValue: `${formatEngineeringNumber(kgToLb(kgPerPiece))} lb / pc`,
      emphasis: true,
    },
    {
      label: 'Undrilled Blank Mass',
      value: formatWeightPrimary(blankNoHolesKg),
      subValue: `−${formatWeightPrimary(blankNoHolesKg - totalKg)} drilled out`,
    },
    {
      label: 'Total Metric Tonnage',
      value: `${formatEngineeringNumber(kgToMt(totalKg), { minDecimals: 3, maxDecimals: 4 })} MT`,
      subValue: `${formatEngineeringNumber(kgToLb(totalKg))} lb`,
    },
  ]

  return {
    valid: true,
    errors: {},
    confidence: conf.level,
    confidenceLabel: conf.label,
    primaryMetric: {
      label: qty === 1 ? `Theoretical ${styleLabel} Weight` : `Total Theoretical Weight (${qty} Flanges)`,
      value: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      explanation: `Machined geometric weight of ${qty} ${styleLabel.toLowerCase()}${qty === 1 ? '' : 's'} with bolt holes deducted in ${materialLabel(density)} at ${rho.toFixed(2)} g/cm³.`,
      weightKg: totalKg,
    },
    secondaryMetrics,
    geometryMetrics,
    formulaTitle,
    formulaExpression,
    formulaTrace: `(${rho.toFixed(2)} g/cm³) × (${formatEngineeringNumber(volPerPieceMm3 / 1000)} cm³/pc) × ${qty} × 10⁻³ = ${formatEngineeringNumber(totalKg)} kg`,
    assumptions,
    copySummaryText: buildCopySummary({
      calculatorName: 'Plate & Blind Flange Weight Calculator',
      density,
      dimensionSummary: `${dimText} × ${qty} pcs`,
      primaryLabel: 'Total Theoretical Weight',
      primaryValue: formatWeightPrimary(totalKg),
      secondaryLine: formatWeightSecondary(totalKg),
      extraLines: [
        `Weight per Flange: ${formatWeightPrimary(kgPerPiece)}`,
        `Undrilled Blank Mass: ${formatWeightPrimary(blankNoHolesKg)}`,
      ],
      caveat: 'Machined flat plate/blind flange geometry only; forged hubbed WN/SO/SW flanges require ASME B16.5/B16.47 weight tables.',
    }),
    rfqPrefill: {
      materialSlug: density.materialSlug ?? undefined,
      gradeSlug: density.gradeSlug ?? undefined,
      productSlug: 'flanges',
      dimensions: dimText,
      thickness: `${formatEngineeringNumber(cMm)} mm body${inputs.includeRaisedFace ? ` + ${formatEngineeringNumber(rfHeightMm)} mm RF` : ''}`,
      quantity: `${qty} flanges (~${formatEngineeringNumber(totalKg)} kg est.)`,
      notes: `Estimated via Plate & Blind Flange Calculator (${dimText}, density ${rho.toFixed(2)} g/cm³, est. ${formatEngineeringNumber(totalKg)} kg).`,
    },
  }
}
