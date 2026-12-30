/**
 * Global Metal Hub — Documented Industrial Dimensional Presets
 *
 * All standard presets populate editable numeric inputs transparently so users
 * always see the exact OD, Wall Thickness, Width, or Length used in every
 * calculation and can adjust values to match project specifications.
 *
 * Sources:
 * - Pipe NPS & Schedules: ASME B36.10M (Carbon/Alloy Steel) and ASME B36.19M
 *   (Stainless Steel "S" Schedules). Explicitly distinguishes 10" and 12"
 *   schedules where ASME B36.19M (40S/80S) diverges from ASME B36.10M (40/80).
 * - Heat-Exchanger Tube Wall Gauges: Birmingham Wire Gauge (BWG 10–24).
 * - Standard Flat-Rolled Mill Sizes & Coil Core IDs (508 mm / 610 mm).
 */

export type PipeScheduleStandard = 'asme-b36-19m' | 'asme-b36-10m'

export interface PipeSchedulePreset {
  nps: string
  dn: number
  odMm: number
  npsInches: number
  /** Wall thicknesses in mm by schedule code */
  schedules: Readonly<Record<string, number>>
}

/**
 * ASME B36.19M — Stainless Steel & Corrosion-Resistant Alloy Pipe Schedules
 * Note: At NPS 10", Sch 80S = 12.70 mm (XS); at NPS 12", Sch 40S = 9.53 mm (STD)
 * and Sch 80S = 12.70 mm (XS).
 */
export const ASME_B36_19M_PRESETS: readonly PipeSchedulePreset[] = [
  { nps: '1/2"', dn: 15, odMm: 21.3, npsInches: 0.5, schedules: { '5S': 1.65, '10S': 2.11, '40S': 2.77, '80S': 3.73 } },
  { nps: '3/4"', dn: 20, odMm: 26.7, npsInches: 0.75, schedules: { '5S': 1.65, '10S': 2.11, '40S': 2.87, '80S': 3.91 } },
  { nps: '1"', dn: 25, odMm: 33.4, npsInches: 1, schedules: { '5S': 1.65, '10S': 2.77, '40S': 3.38, '80S': 4.55 } },
  { nps: '1-1/4"', dn: 32, odMm: 42.2, npsInches: 1.25, schedules: { '5S': 1.65, '10S': 2.77, '40S': 3.56, '80S': 4.85 } },
  { nps: '1-1/2"', dn: 40, odMm: 48.3, npsInches: 1.5, schedules: { '5S': 1.65, '10S': 2.77, '40S': 3.68, '80S': 5.08 } },
  { nps: '2"', dn: 50, odMm: 60.3, npsInches: 2, schedules: { '5S': 1.65, '10S': 2.77, '40S': 3.91, '80S': 5.54 } },
  { nps: '2-1/2"', dn: 65, odMm: 73.0, npsInches: 2.5, schedules: { '5S': 2.11, '10S': 3.05, '40S': 5.16, '80S': 7.01 } },
  { nps: '3"', dn: 80, odMm: 88.9, npsInches: 3, schedules: { '5S': 2.11, '10S': 3.05, '40S': 5.49, '80S': 7.62 } },
  { nps: '4"', dn: 100, odMm: 114.3, npsInches: 4, schedules: { '5S': 2.11, '10S': 3.05, '40S': 6.02, '80S': 8.56 } },
  { nps: '6"', dn: 150, odMm: 168.3, npsInches: 6, schedules: { '5S': 2.77, '10S': 3.40, '40S': 7.11, '80S': 10.97 } },
  { nps: '8"', dn: 200, odMm: 219.1, npsInches: 8, schedules: { '5S': 2.77, '10S': 3.76, '40S': 8.18, '80S': 12.70 } },
  { nps: '10"', dn: 250, odMm: 273.1, npsInches: 10, schedules: { '5S': 3.40, '10S': 4.19, '40S': 9.27, '80S': 12.70 } },
  { nps: '12"', dn: 300, odMm: 323.9, npsInches: 12, schedules: { '5S': 3.96, '10S': 4.57, '40S': 9.53, '80S': 12.70 } },
]

/**
 * ASME B36.10M — Carbon & Alloy Steel Wrought Pipe Schedules
 * Note: At NPS 10", Sch 80 = 15.09 mm vs XS = 12.70 mm.
 * At NPS 12", Sch 40 = 10.31 mm vs STD = 9.53 mm, and Sch 80 = 17.48 mm vs XS = 12.70 mm.
 */
export const ASME_B36_10M_PRESETS: readonly PipeSchedulePreset[] = [
  { nps: '1/2"', dn: 15, odMm: 21.3, npsInches: 0.5, schedules: { STD: 2.77, '40': 2.77, XS: 3.73, '80': 3.73 } },
  { nps: '3/4"', dn: 20, odMm: 26.7, npsInches: 0.75, schedules: { STD: 2.87, '40': 2.87, XS: 3.91, '80': 3.91 } },
  { nps: '1"', dn: 25, odMm: 33.4, npsInches: 1, schedules: { STD: 3.38, '40': 3.38, XS: 4.55, '80': 4.55 } },
  { nps: '1-1/4"', dn: 32, odMm: 42.2, npsInches: 1.25, schedules: { STD: 3.56, '40': 3.56, XS: 4.85, '80': 4.85 } },
  { nps: '1-1/2"', dn: 40, odMm: 48.3, npsInches: 1.5, schedules: { STD: 3.68, '40': 3.68, XS: 5.08, '80': 5.08 } },
  { nps: '2"', dn: 50, odMm: 60.3, npsInches: 2, schedules: { STD: 3.91, '40': 3.91, XS: 5.54, '80': 5.54 } },
  { nps: '2-1/2"', dn: 65, odMm: 73.0, npsInches: 2.5, schedules: { STD: 5.16, '40': 5.16, XS: 7.01, '80': 7.01 } },
  { nps: '3"', dn: 80, odMm: 88.9, npsInches: 3, schedules: { STD: 5.49, '40': 5.49, XS: 7.62, '80': 7.62 } },
  { nps: '4"', dn: 100, odMm: 114.3, npsInches: 4, schedules: { STD: 6.02, '40': 6.02, XS: 8.56, '80': 8.56 } },
  { nps: '6"', dn: 150, odMm: 168.3, npsInches: 6, schedules: { STD: 7.11, '40': 7.11, XS: 10.97, '80': 10.97 } },
  { nps: '8"', dn: 200, odMm: 219.1, npsInches: 8, schedules: { STD: 8.18, '40': 8.18, XS: 12.70, '80': 12.70 } },
  { nps: '10"', dn: 250, odMm: 273.1, npsInches: 10, schedules: { STD: 9.27, '40': 9.27, XS: 12.70, '80': 15.09 } },
  { nps: '12"', dn: 300, odMm: 323.9, npsInches: 12, schedules: { STD: 9.53, '40': 10.31, XS: 12.70, '80': 17.48 } },
]

export interface BwgTubeGaugePreset {
  bwg: number
  inches: number
  mm: number
}

/**
 * Birmingham Wire Gauge (BWG) standard tube wall thicknesses commonly used
 * for heat-exchanger, condenser, and instrumentation tubing (ASTM A213/A249/A269/B111).
 */
export const BWG_TUBE_GAUGES: readonly BwgTubeGaugePreset[] = [
  { bwg: 10, inches: 0.134, mm: 3.404 },
  { bwg: 11, inches: 0.120, mm: 3.048 },
  { bwg: 12, inches: 0.109, mm: 2.769 },
  { bwg: 13, inches: 0.095, mm: 2.413 },
  { bwg: 14, inches: 0.083, mm: 2.108 },
  { bwg: 15, inches: 0.072, mm: 1.829 },
  { bwg: 16, inches: 0.065, mm: 1.651 },
  { bwg: 17, inches: 0.058, mm: 1.473 },
  { bwg: 18, inches: 0.049, mm: 1.245 },
  { bwg: 19, inches: 0.042, mm: 1.067 },
  { bwg: 20, inches: 0.035, mm: 0.889 },
  { bwg: 22, inches: 0.028, mm: 0.711 },
  { bwg: 24, inches: 0.022, mm: 0.559 },
]

export interface FlatSizePreset {
  id: string
  label: string
  widthMm: number
  lengthMm: number
}

export const STANDARD_SHEET_SIZES: readonly FlatSizePreset[] = [
  { id: '1000x2000', label: '1000 × 2000 mm', widthMm: 1000, lengthMm: 2000 },
  { id: '1220x2440', label: '1220 × 2440 mm (4 × 8 ft)', widthMm: 1220, lengthMm: 2440 },
  { id: '1250x2500', label: '1250 × 2500 mm', widthMm: 1250, lengthMm: 2500 },
  { id: '1500x3000', label: '1500 × 3000 mm', widthMm: 1500, lengthMm: 3000 },
]

export const STANDARD_PLATE_SIZES: readonly FlatSizePreset[] = [
  { id: '1500x3000', label: '1500 × 3000 mm', widthMm: 1500, lengthMm: 3000 },
  { id: '1500x6000', label: '1500 × 6000 mm', widthMm: 1500, lengthMm: 6000 },
  { id: '2000x6000', label: '2000 × 6000 mm', widthMm: 2000, lengthMm: 6000 },
  { id: '2500x6000', label: '2500 × 6000 mm', widthMm: 2500, lengthMm: 6000 },
  { id: '2500x12000', label: '2500 × 12000 mm', widthMm: 2500, lengthMm: 12000 },
]

export const STANDARD_COIL_CORE_IDS = [
  { id: '508', label: '508 mm (20 in)', idMm: 508 },
  { id: '610', label: '610 mm (24 in)', idMm: 610 },
  { id: '406', label: '406 mm (16 in)', idMm: 406 },
] as const
