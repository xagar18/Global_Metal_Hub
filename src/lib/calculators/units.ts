/**
 * Global Metal Hub — Exact SI / NIST Unit Conversions & Engineering Formatters
 *
 * Uses exact international definitions:
 *   1 in    = 25.4 mm
 *   1 ft    = 304.8 mm
 *   1 lb    = 0.45359237 kg
 *   1 lb/in³ = 27.67990471 g/cm³
 *   1 ft²   = 0.09290304 m²
 */

import type {
  DensityUnit,
  DimensionUnit,
  LengthUnit,
  MassUnit,
} from '../../types/calculator.ts'

export const MM_PER_INCH = 25.4
export const MM_PER_FOOT = 304.8
export const KG_PER_LB = 0.45359237
export const G_PER_CM3_PER_LB_IN3 = 27.67990471
export const M2_PER_SQFT = 0.09290304
export const LB_PER_FT2_PER_KG_M2 = M2_PER_SQFT / KG_PER_LB // ~0.204816144
export const LB_PER_FT_PER_KG_M = (MM_PER_FOOT / 1000) / KG_PER_LB // ~0.671968975

export function parsePositiveNumber(raw: string): number | null {
  const trimmed = raw.trim()
  if (!trimmed) return null
  const value = Number(trimmed)
  if (!Number.isFinite(value)) return null
  return value
}

export function parseIntegerCount(raw: string): number | null {
  const trimmed = raw.trim()
  if (!trimmed) return null
  const value = Number(trimmed)
  if (!Number.isFinite(value) || !Number.isInteger(value)) return null
  return value
}

export function dimensionToMm(value: number, unit: DimensionUnit): number {
  switch (unit) {
    case 'mm':
      return value
    case 'cm':
      return value * 10
    case 'in':
      return value * MM_PER_INCH
    case 'um':
      return value * 0.001
  }
}

export function mmToDimension(mm: number, unit: DimensionUnit): number {
  switch (unit) {
    case 'mm':
      return mm
    case 'cm':
      return mm / 10
    case 'in':
      return mm / MM_PER_INCH
    case 'um':
      return mm * 1000
  }
}

export function lengthToMm(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'mm':
      return value
    case 'm':
      return value * 1000
    case 'in':
      return value * MM_PER_INCH
    case 'ft':
      return value * MM_PER_FOOT
    case 'km':
      return value * 1_000_000
  }
}

export function mmToMeters(mm: number): number {
  return mm / 1000
}

export function mmToFeet(mm: number): number {
  return mm / MM_PER_FOOT
}

export function massToKg(value: number, unit: MassUnit): number {
  switch (unit) {
    case 'kg':
      return value
    case 'g':
      return value / 1000
    case 'mt':
      return value * 1000
    case 'lb':
      return value * KG_PER_LB
  }
}

export function kgToLb(kg: number): number {
  return kg / KG_PER_LB
}

export function kgToMt(kg: number): number {
  return kg / 1000
}

export function densityToGPerCm3(value: number, unit: DensityUnit): number {
  switch (unit) {
    case 'g/cm3':
      return value
    case 'kg/m3':
      return value / 1000
    case 'lb/in3':
      return value * G_PER_CM3_PER_LB_IN3
  }
}

/**
 * Formats engineering quantities cleanly without misleading trailing noise
 * or collapsing small positive weights (like thin wire or small circles) to 0.
 */
export function formatEngineeringNumber(
  value: number,
  options?: { minDecimals?: number; maxDecimals?: number },
): string {
  if (!Number.isFinite(value)) return '—'
  const abs = Math.abs(value)

  let maxDecimals = options?.maxDecimals
  let minDecimals = options?.minDecimals

  if (maxDecimals === undefined) {
    if (abs === 0) {
      maxDecimals = 2
    } else if (abs < 0.01) {
      maxDecimals = 5
    } else if (abs < 1) {
      maxDecimals = 4
    } else if (abs < 100) {
      maxDecimals = 2
    } else if (abs < 10000) {
      maxDecimals = 2
    } else {
      maxDecimals = 1
    }
  }

  if (minDecimals === undefined) {
    minDecimals = abs > 0 && abs < 1 ? 0 : Math.min(2, maxDecimals)
  }

  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: Math.min(minDecimals, maxDecimals),
    maximumFractionDigits: maxDecimals,
  }).format(value)
}

export function formatWeightPrimary(kg: number): string {
  if (!Number.isFinite(kg)) return '—'
  if (kg >= 1000) {
    return `${formatEngineeringNumber(kg, { minDecimals: 2, maxDecimals: 2 })} kg`
  }
  if (kg < 0.1 && kg > 0) {
    return `${formatEngineeringNumber(kg * 1000, { minDecimals: 2, maxDecimals: 2 })} g`
  }
  return `${formatEngineeringNumber(kg)} kg`
}

export function formatWeightSecondary(kg: number): string {
  if (!Number.isFinite(kg)) return ''
  const mt = kgToMt(kg)
  const lb = kgToLb(kg)
  const mtStr =
    mt >= 0.01
      ? `${formatEngineeringNumber(mt, { minDecimals: 3, maxDecimals: 3 })} MT`
      : `${formatEngineeringNumber(mt, { minDecimals: 0, maxDecimals: 5 })} MT`
  const lbStr = `${formatEngineeringNumber(lb, { minDecimals: 1, maxDecimals: 2 })} lb`
  if (kg < 0.1 && kg > 0) {
    return `${formatEngineeringNumber(kg, { minDecimals: 4, maxDecimals: 5 })} kg · ${lbStr}`
  }
  return `${mtStr} · ${lbStr}`
}

export function formatLinearWeight(kgPerM: number): {
  primary: string
  secondary: string
} {
  const lbPerFt = kgPerM * LB_PER_FT_PER_KG_M
  if (kgPerM < 0.1 && kgPerM > 0) {
    return {
      primary: `${formatEngineeringNumber(kgPerM * 1000, { minDecimals: 2, maxDecimals: 2 })} g/m`,
      secondary: `${formatEngineeringNumber(kgPerM, { minDecimals: 4, maxDecimals: 5 })} kg/m · ${formatEngineeringNumber(lbPerFt, { minDecimals: 4, maxDecimals: 4 })} lb/ft`,
    }
  }
  return {
    primary: `${formatEngineeringNumber(kgPerM, { minDecimals: 2, maxDecimals: 3 })} kg/m`,
    secondary: `${formatEngineeringNumber(lbPerFt, { minDecimals: 2, maxDecimals: 3 })} lb/ft`,
  }
}

export function formatLengthMetricAndImperial(lengthMm: number): {
  primary: string
  secondary: string
} {
  const m = mmToMeters(lengthMm)
  const ft = mmToFeet(lengthMm)
  if (m >= 1000) {
    return {
      primary: `${formatEngineeringNumber(m, { minDecimals: 1, maxDecimals: 1 })} m`,
      secondary: `${formatEngineeringNumber(m / 1000, { minDecimals: 3, maxDecimals: 3 })} km · ${formatEngineeringNumber(ft, { minDecimals: 1, maxDecimals: 1 })} ft`,
    }
  }
  return {
    primary: `${formatEngineeringNumber(m, { minDecimals: 2, maxDecimals: 2 })} m`,
    secondary: `${formatEngineeringNumber(ft, { minDecimals: 2, maxDecimals: 2 })} ft`,
  }
}

export const DIMENSION_UNIT_LABELS: Record<DimensionUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  in: 'in',
  um: 'µm',
}

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  m: 'm',
  mm: 'mm',
  ft: 'ft',
  in: 'in',
  km: 'km',
}

export const MASS_UNIT_LABELS: Record<MassUnit, string> = {
  kg: 'kg',
  mt: 'MT',
  lb: 'lb',
  g: 'g',
}

export const DENSITY_UNIT_LABELS: Record<DensityUnit, string> = {
  'g/cm3': 'g/cm³',
  'kg/m3': 'kg/m³',
  'lb/in3': 'lb/in³',
}
