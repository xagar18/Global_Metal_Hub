/**
 * Global Metal Hub — Aluminium Mechanical Properties (Exclusive Hindalco Reference)
 *
 * STRICT SOURCE DISCIPLINE:
 * 1. Verified quantitative mechanical properties are published ONLY where
 *    directly declared in official Hindalco Hirakud-FRP Declarations of
 *    Performance (57 official PDFs under EN 15088:2005 / EN 485-1,2,3,4;
 *    Notified Body TÜV NORD 0045):
 *      - AA 3003 Flat Rolled Products (24 DoPs: O, H14, H16, H18, H22, H24; 0.20–4.0 mm)
 *      - AA 5052 Flat Rolled Products (25 DoPs: O, H14, H18, H22, H32, H34, H36, H38; 0.15–4.80 mm)
 *      - AA 5083 Flat Rolled Products (8 DoPs: O, H111; 0.20–4.0 mm)
 * 2. Strict Product-Form Separation:
 *      - Flat-rolled DoP values apply ONLY to Flat Rolled Product forms
 *        (sheet, coil, plate within declared gauge, circle punched from FRP).
 *      - Extruded forms (e.g., AA 3003 tubes, AA 5083 pipes/bars/sections) NEVER
 *        inherit FRP sheet/coil DoP values.
 * 3. Grades & Forms Without Public Hindalco MPa Tables (1100, 2024, 6061, 6063,
 *    6082, 7075, and non-FRP forms of 3003/5083):
 *      - Marked `status: 'pending_verification'` with ZERO invented or third-party
 *        ASTM/ASM values, accompanied by exact Hindalco certificate references.
 */

import type { GradeMechanicalProperties } from '../../../types/technical.ts'
import type {
  HindalcoDoPMechanicalMatrix,
  HindalcoVerificationNotice,
} from './types.ts'

export const HINDALCO_DOP_MECHANICAL_MATRICES: Readonly<
  Record<string, HindalcoDoPMechanicalMatrix>
> = {
  'al-3003': {
    gradeId: 'al-3003',
    alloyDesignation: 'AA 3003',
    governingStandard: 'EN 15088:2005 (Annex ZA) · EN 485-1, EN 485-2, EN 485-3, EN 485-4',
    notifiedBody: 'TÜV NORD Systems GmbH & Co. KG (Reg. No. 0045)',
    plant: 'Hindalco Industries Limited — Hirakud FRP Plant, Odisha',
    appliesToForms: ['sheet', 'coil', 'plate', 'circle'],
    scopeSummary:
      'All 24 official Hindalco Hirakud-FRP Declarations of Performance for AA 3003 Flat Rolled Products (transverse test direction, 50 mm gauge length).',
    thicknessBoundaryNote:
      'Published Hindalco Hirakud-FRP DoP data covers flat-rolled thicknesses from 0.20 mm to 4.0 mm. Heavier AA 3003 plates (> 4.0 mm) and extruded AA 3003 tubes require verification via official Hindalco TDS/MTC.',
    sourceId: 'hindalco-hirakud-dops-3003',
    rows: [
      { alloy: 'AA 3003', temper: 'O', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '95 – 135 MPa', yieldDisplay: '≥ 35 MPa', elongationDisplay: '≥ 15% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-O-(0.2 to 0.5)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-O-(0.2-to-0.5).pdf' },
      { alloy: 'AA 3003', temper: 'O', thicknessRangeMm: '0.50 – 1.50', utsDisplay: '95 – 135 MPa', yieldDisplay: '≥ 35 MPa', elongationDisplay: '≥ 17% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-O-(0.5 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-O-(0.5-to-1.50).pdf' },
      { alloy: 'AA 3003', temper: 'O', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '95 – 135 MPa', yieldDisplay: '≥ 35 MPa', elongationDisplay: '≥ 20% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-O-(1.50 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-O-(1.50-to-3.0).pdf' },
      { alloy: 'AA 3003', temper: 'O', thicknessRangeMm: '3.00 – 4.00', utsDisplay: '95 – 135 MPa', yieldDisplay: '≥ 35 MPa', elongationDisplay: '≥ 23% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-O-(3.0 to 4.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-O-(3.0-TO-4.0).pdf' },

      { alloy: 'AA 3003', temper: 'H14', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '145 – 185 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 2% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H14-(0.20 to 0.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H14-(0.20-to-0.50).pdf' },
      { alloy: 'AA 3003', temper: 'H14', thicknessRangeMm: '0.50 – 1.50', utsDisplay: '145 – 185 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 2% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H14-(0.50 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H14-(-0.50-to-1.50).pdf' },
      { alloy: 'AA 3003', temper: 'H14', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '145 – 185 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 3% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H14-(1.5 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H14-(1.50-to-3.0).pdf' },
      { alloy: 'AA 3003', temper: 'H14', thicknessRangeMm: '3.00 – 4.00', utsDisplay: '145 – 185 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 4% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H14-(3.0 to 4.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H14-(3.0-to-4.0).pdf' },

      { alloy: 'AA 3003', temper: 'H16', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '170 – 210 MPa', yieldDisplay: '≥ 150 MPa', elongationDisplay: '≥ 1% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H16-(0.2 to 0.5)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H16-(0.20-to-0.50).pdf' },
      { alloy: 'AA 3003', temper: 'H16', thicknessRangeMm: '0.50 – 1.50', utsDisplay: '170 – 210 MPa', yieldDisplay: '≥ 150 MPa', elongationDisplay: '≥ 2% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H16-(0.5 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H16-(-0.50-to-1.50).pdf' },
      { alloy: 'AA 3003', temper: 'H16', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '170 – 210 MPa', yieldDisplay: '≥ 150 MPa', elongationDisplay: '≥ 2% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H16-(1.5 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H16-(1.5-to-3.0).pdf' },
      { alloy: 'AA 3003', temper: 'H16', thicknessRangeMm: '3.00 – 4.00', utsDisplay: '170 – 210 MPa', yieldDisplay: '≥ 150 MPa', elongationDisplay: '≥ 2% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H16-(3.0 to 4.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H16-(3.0-to-4.0).pdf' },

      { alloy: 'AA 3003', temper: 'H18', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '190 MPa (declared)', yieldDisplay: '≥ 170 MPa', elongationDisplay: '≥ 1% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H18-(0.2 to 0.5)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H18-(0.2-to-0.5).pdf' },
      { alloy: 'AA 3003', temper: 'H18', thicknessRangeMm: '0.50 – 1.50', utsDisplay: '190 MPa (declared)', yieldDisplay: '≥ 170 MPa', elongationDisplay: '≥ 2% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H18-(0.5 to 1.5)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H18-(0.5-TO-1.50).pdf' },
      { alloy: 'AA 3003', temper: 'H18', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '190 MPa (declared)', yieldDisplay: '≥ 170 MPa', elongationDisplay: '≥ 2% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H18-(1.5 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H18-(1.5-TO-3.0).pdf' },
      { alloy: 'AA 3003', temper: 'H18', thicknessRangeMm: '3.00 – 4.00', utsDisplay: '190 MPa (declared)', yieldDisplay: '≥ 170 MPa', elongationDisplay: 'Not stated in DoP (—)', testDirection: 'Transverse', dopCode: 'AA3003-H18-(3.0 to 4.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H18-(3.0-to-4.0).pdf' },

      { alloy: 'AA 3003', temper: 'H22', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '120 – 160 MPa', yieldDisplay: '≥ 80 MPa', elongationDisplay: '≥ 6% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H22-(0.2 to 0.5)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H22-(0.2-to-0.5).pdf' },
      { alloy: 'AA 3003', temper: 'H22', thicknessRangeMm: '0.50 – 1.50', utsDisplay: '120 – 160 MPa', yieldDisplay: '≥ 80 MPa', elongationDisplay: '≥ 7% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H22-(0.5 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H22-(0.5-to-1.5).pdf' },
      { alloy: 'AA 3003', temper: 'H22', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '120 – 160 MPa', yieldDisplay: '≥ 80 MPa', elongationDisplay: '≥ 8% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H22-(1.5 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H22-(1.5-to-3.0).pdf' },
      { alloy: 'AA 3003', temper: 'H22', thicknessRangeMm: '3.00 – 4.00', utsDisplay: '120 – 160 MPa', yieldDisplay: '≥ 80 MPa', elongationDisplay: '≥ 9% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H22-(3.0 to 4.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H22-(3.0-to-4.0).pdf' },

      { alloy: 'AA 3003', temper: 'H24', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '145 – 185 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 2% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H24-(0.2 to 0.5)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H24-(0.2-to-0.5).pdf' },
      { alloy: 'AA 3003', temper: 'H24', thicknessRangeMm: '0.50 – 1.50', utsDisplay: '145 – 185 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 2% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H24-(0.5 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H24-(0.5-to-1.50).pdf' },
      { alloy: 'AA 3003', temper: 'H24', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '145 – 185 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 3% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA3003-H24-(1.50 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H24-(1.50-to-3.0).pdf' },
      { alloy: 'AA 3003', temper: 'H24', thicknessRangeMm: '3.00 – 4.00', utsDisplay: '145 – 185 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 4% (50 mm GL)', testDirection: 'Transverse', bendability: '2T at 90°', dopCode: 'AA3003-H24-(3.0 to 4.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA3003-H24-(3.0-to-4.0).pdf' },
    ],
  },

  'al-5052': {
    gradeId: 'al-5052',
    alloyDesignation: 'AA 5052',
    governingStandard: 'EN 15088:2005 (Annex ZA) · EN 485-1, EN 485-2, EN 485-3, EN 485-4',
    notifiedBody: 'TÜV NORD Systems GmbH & Co. KG (Reg. No. 0045)',
    plant: 'Hindalco Industries Limited — Hirakud FRP Plant, Odisha',
    appliesToForms: ['sheet', 'coil', 'plate', 'circle'],
    scopeSummary:
      'All 25 official Hindalco Hirakud-FRP Declarations of Performance for AA 5052 Flat Rolled Products across 8 tempers (transverse test direction, 50 mm gauge length).',
    thicknessBoundaryNote:
      'Published Hindalco Hirakud-FRP DoP data covers flat-rolled thicknesses from 0.15 mm to 4.80 mm (varies by temper). Heavier AA 5052 plates (> 4.80 mm) require verification via official Hindalco TDS/MTC.',
    sourceId: 'hindalco-hirakud-dops-5052',
    rows: [
      { alloy: 'AA 5052', temper: 'O', thicknessRangeMm: '0.15 – 0.20', utsDisplay: '170 – 215 MPa', yieldDisplay: 'Not stated in DoP (—)', elongationDisplay: 'Not stated in DoP (—)', testDirection: 'Transverse', dopCode: 'AA5052-O-(0.15 to 0.20)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-O-(0.15-to-0.20).pdf' },
      { alloy: 'AA 5052', temper: 'O', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '170 – 215 MPa', yieldDisplay: '≥ 65 MPa', elongationDisplay: '≥ 12% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-O-(0.20 to 0.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-O-(0.20-to-.50).pdf' },
      { alloy: 'AA 5052', temper: 'O', thicknessRangeMm: '0.50 – 1.50', utsDisplay: '170 – 215 MPa', yieldDisplay: '≥ 65 MPa', elongationDisplay: '≥ 14% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-O-(0.50 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-O-(0.50-to-1.50).pdf' },
      { alloy: 'AA 5052', temper: 'O', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '170 – 215 MPa', yieldDisplay: '≥ 65 MPa', elongationDisplay: '≥ 16% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-O-(1.50 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-O-(1.50-to-3.0).pdf' },
      { alloy: 'AA 5052', temper: 'O', thicknessRangeMm: '3.00 – 3.20', utsDisplay: '170 – 215 MPa', yieldDisplay: '≥ 65 MPa', elongationDisplay: '≥ 18% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-O-(3.0 to 3.20)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-O-(3.0-to-3.20).pdf' },

      { alloy: 'AA 5052', temper: 'H14', thicknessRangeMm: '0.20 – 1.50', utsDisplay: '230 – 280 MPa', yieldDisplay: '≥ 180 MPa', elongationDisplay: '≥ 3% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H14-(0.2 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H14-(0.2-to-1.50).pdf' },
      { alloy: 'AA 5052', temper: 'H14', thicknessRangeMm: '1.50 – 4.00', utsDisplay: '230 – 280 MPa', yieldDisplay: '≥ 180 MPa', elongationDisplay: '≥ 4% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H14-(1.50 to 4.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H14-(1.50-to-4.0).pdf' },

      { alloy: 'AA 5052', temper: 'H18', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '≥ 270 MPa', yieldDisplay: '≥ 240 MPa', elongationDisplay: '≥ 1% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H18-(0.2 to 0.5)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H18-(0.20-to-0.5).pdf' },
      { alloy: 'AA 5052', temper: 'H18', thicknessRangeMm: '0.50 – 3.00', utsDisplay: '≥ 270 MPa', yieldDisplay: '≥ 240 MPa', elongationDisplay: '≥ 2% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H18-(0.5 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H18-(0.50-to-3.0).pdf' },

      { alloy: 'AA 5052', temper: 'H22', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '210 – 260 MPa', yieldDisplay: '≥ 130 MPa', elongationDisplay: '≥ 5% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H22-(0.20 to 0.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H22-(-0.20-to-0.50).pdf' },
      { alloy: 'AA 5052', temper: 'H22', thicknessRangeMm: '0.50 – 1.50', utsDisplay: '210 – 260 MPa', yieldDisplay: '≥ 130 MPa', elongationDisplay: '≥ 6% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H22-(0.50 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H22-(-0.50-to-1.50).pdf' },
      { alloy: 'AA 5052', temper: 'H22', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '210 – 260 MPa', yieldDisplay: '≥ 130 MPa', elongationDisplay: '≥ 7% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H22-(1.50 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H22-(-1.50-to-3.0).pdf' },
      { alloy: 'AA 5052', temper: 'H22', thicknessRangeMm: '3.00 – 4.80', utsDisplay: '210 – 260 MPa', yieldDisplay: '≥ 130 MPa', elongationDisplay: '≥ 10% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H22-(3.0 to 4.80)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H22-(-3.0-to-4.80).pdf' },

      { alloy: 'AA 5052', temper: 'H32', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '210 – 260 MPa', yieldDisplay: '≥ 130 MPa', elongationDisplay: '≥ 5% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H32-(0.20 to 0.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H32-(-0.20-to-0.50).pdf' },
      { alloy: 'AA 5052', temper: 'H32', thicknessRangeMm: '0.50 – 1.50', utsDisplay: '210 – 260 MPa', yieldDisplay: '≥ 130 MPa', elongationDisplay: '≥ 6% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H32-(0.50 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H32-(-0.50-to-1.50).pdf' },
      { alloy: 'AA 5052', temper: 'H32', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '210 – 260 MPa', yieldDisplay: '≥ 130 MPa', elongationDisplay: '≥ 7% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H32-(1.50 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H32-(-1.50-to-3.0).pdf' },
      { alloy: 'AA 5052', temper: 'H32', thicknessRangeMm: '3.00 – 4.80', utsDisplay: '210 – 260 MPa', yieldDisplay: '≥ 130 MPa', elongationDisplay: '≥ 10% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H32-(3.0 to 4.80)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H32-(-3.0-to-4.80).pdf' },

      { alloy: 'AA 5052', temper: 'H34', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '230 – 280 MPa', yieldDisplay: '≥ 150 MPa', elongationDisplay: '≥ 4% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H34-(0.2 to 0.5)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H34-(-0.2-to-0.5).pdf' },
      { alloy: 'AA 5052', temper: 'H34', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '230 – 280 MPa', yieldDisplay: '≥ 150 MPa', elongationDisplay: '≥ 6% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H34-(1.50 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H34-(-1.50-to-3.0).pdf' },

      { alloy: 'AA 5052', temper: 'H36', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '250 – 300 MPa', yieldDisplay: '≥ 180 MPa', elongationDisplay: '≥ 3% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H36-(0.2 to 0.5)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H36-(-0.2-to-0.5).pdf' },
      { alloy: 'AA 5052', temper: 'H36', thicknessRangeMm: '0.50 – 1.50', utsDisplay: '250 – 300 MPa', yieldDisplay: '≥ 180 MPa', elongationDisplay: '≥ 4% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H36-(0.5 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H36-(-0.5-to-1.50).pdf' },
      { alloy: 'AA 5052', temper: 'H36', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '250 – 300 MPa', yieldDisplay: '≥ 180 MPa', elongationDisplay: '≥ 5% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H36-(1.50 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H36-(-1.50-to-3.0).pdf' },
      { alloy: 'AA 5052', temper: 'H36', thicknessRangeMm: '3.00 – 4.00', utsDisplay: '250 – 300 MPa', yieldDisplay: '≥ 180 MPa', elongationDisplay: '≥ 6% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H36-(3.0 to 4.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H36-(-3.0-to-4.0).pdf' },

      { alloy: 'AA 5052', temper: 'H38', thicknessRangeMm: '0.20 – 1.50', utsDisplay: '≥ 270 MPa', yieldDisplay: '≥ 210 MPa', elongationDisplay: '≥ 3% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H38-(0.2 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H38-(-0.2-to-1.5).pdf' },
      { alloy: 'AA 5052', temper: 'H38', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '≥ 270 MPa', yieldDisplay: '≥ 210 MPa', elongationDisplay: '≥ 4% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5052-H38-(1.50 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5052-H38-(-1.50-to-3.0).pdf' },
    ],
  },

  'al-5083': {
    gradeId: 'al-5083',
    alloyDesignation: 'AA 5083',
    governingStandard: 'EN 15088:2005 (Annex ZA) · EN 485-1, EN 485-2, EN 485-3, EN 485-4',
    notifiedBody: 'TÜV NORD Systems GmbH & Co. KG (Reg. No. 0045)',
    plant: 'Hindalco Industries Limited — Hirakud FRP Plant, Odisha',
    appliesToForms: ['sheet', 'plate'],
    scopeSummary:
      'All 8 official Hindalco Hirakud-FRP Declarations of Performance for AA 5083 Flat Rolled Products in tempers O and H111 (transverse test direction, 50 mm gauge length).',
    thicknessBoundaryNote:
      'Published Hindalco Hirakud-FRP DoP data covers flat-rolled thicknesses 0.20–4.0 mm (O & H111). Hindalco also holds DNV (AMMM00002Z2, 2 < t ≤ 8 mm, H321) and IRS (2023WAQC025, 3–8 mm, O/H111/H321) marine approvals for hot-rolled 5083 plates/sheets/coils; exact H321 and > 4.0 mm plate mechanical limits—as well as extruded 5083 bars, pipes, and sections—require verification via official Hindalco TDS/MTC.',
    sourceId: 'hindalco-hirakud-dops-5083',
    rows: [
      { alloy: 'AA 5083', temper: 'O', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '275 – 350 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 11% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5083-O-(0.2 to 0.5)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5083-O-(0.2-to-0.5).pdf' },
      { alloy: 'AA 5083', temper: 'O', thicknessRangeMm: '0.50 – 1.50', utsDisplay: '275 – 350 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 12% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5083-O-(0.5 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5083-O-(0.5-to-1.50).pdf' },
      { alloy: 'AA 5083', temper: 'O', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '275 – 350 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 13% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5083-O-(1.50 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5083-O-(1.5-to-3.0).pdf' },
      { alloy: 'AA 5083', temper: 'O', thicknessRangeMm: '3.00 – 4.00', utsDisplay: '275 – 350 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 15% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5083-O-(3.0 to 4.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5083-O-(3.0-to-4.0).pdf' },

      { alloy: 'AA 5083', temper: 'H111', thicknessRangeMm: '0.20 – 0.50', utsDisplay: '275 – 350 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 11% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5083-111-(0.2 to 0.5)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5083-111-(0.2-to-0.5).pdf' },
      { alloy: 'AA 5083', temper: 'H111', thicknessRangeMm: '0.50 – 1.50', utsDisplay: '275 – 350 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 12% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5083-111-(0.5 to 1.50)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5083-111-(0.5-to-1.50).pdf' },
      { alloy: 'AA 5083', temper: 'H111', thicknessRangeMm: '1.50 – 3.00', utsDisplay: '275 – 350 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 13% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5083-111-(1.50 to 3.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5083-111-(1.5-to-3.0).pdf' },
      { alloy: 'AA 5083', temper: 'H111', thicknessRangeMm: '3.00 – 4.00', utsDisplay: '275 – 350 MPa', yieldDisplay: '≥ 125 MPa', elongationDisplay: '≥ 15% (50 mm GL)', testDirection: 'Transverse', dopCode: 'AA5083-111-(3.0 to 4.0)', sourceUrl: 'https://www.hindalco.com/Upload/PDF/AA5083-111-(3.0-to-4.0).pdf' },
    ],
  },
}

/**
 * Summary GradeMechanicalProperties mapped into the shared GMH resolver.
 * Only AA 3003, AA 5052, and AA 5083 carry verified Hindalco Flat Rolled DoP
 * benchmark sets (strictly scoped via `appliesToForms` so extruded forms never
 * inherit flat-rolled data). All other Aluminium grades carry `pending_verification`.
 */
export const ALUMINIUM_MECHANICAL_PROPERTIES: Readonly<
  Record<string, GradeMechanicalProperties>
> = {
  'al-1100': {
    gradeId: 'al-1100',
    status: 'pending_verification',
    sets: [],
  },
  'al-2024': {
    gradeId: 'al-2024',
    status: 'pending_verification',
    sets: [],
  },
  'al-3003': {
    gradeId: 'al-3003',
    status: 'verified',
    sets: [
      {
        id: 'hindalco-3003-frp-h14',
        appliesToForms: ['sheet', 'coil', 'plate', 'circle'],
        formScopeLabel: 'Flat Rolled Products — Sheet, Coil, Circle & Rolled Plate ≤ 4.0 mm (Temper H14)',
        sourceStandard: 'EN 15088:2005 / EN 485-2 (Hindalco Hirakud-FRP DoP — AA 3003-H14)',
        condition: 'H14 Strain-Hardened (0.20 – 4.0 mm, Transverse Direction)',
        valueType: 'standard_minimum',
        sourceReference:
          'Hindalco Industries Limited, Hirakud-FRP Declarations of Performance AA3003-H14 (0.20–4.0 mm), Notified Body TÜV NORD 0045.',
        notes:
          'Representative benchmark temper from 24 official Hindalco AA 3003 DoPs (see complete Temper × Thickness matrix below covering O, H14, H16, H18, H22, H24). Hardness is not stated in Hindalco DoPs. Plates > 4.0 mm and extruded tubes require Hindalco TDS/MTC verification.',
        properties: [
          { key: 'tensile', label: 'Ultimate Tensile Strength', min: 145, max: 185, unit: 'MPa', notes: 'Transverse direction (0.20–4.0 mm)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 125, max: null, unit: 'MPa', notes: 'Minimum, transverse direction' },
          { key: 'elongation', label: 'Elongation (50 mm GL)', min: 2, max: null, displayValue: '≥ 2% (0.20–1.50 mm) · ≥ 3% (1.50–3.0 mm) · ≥ 4% (3.0–4.0 mm)', unit: '%', notes: 'Gauge-dependent per Hindalco DoP' },
        ],
      },
      {
        id: 'hindalco-3003-frp-o',
        appliesToForms: ['sheet', 'coil', 'plate', 'circle'],
        formScopeLabel: 'Flat Rolled Products — Deep-Drawing & Forming Stock ≤ 4.0 mm (Temper O)',
        sourceStandard: 'EN 15088:2005 / EN 485-2 (Hindalco Hirakud-FRP DoP — AA 3003-O)',
        condition: 'O Annealed (0.20 – 4.0 mm, Transverse Direction)',
        valueType: 'standard_minimum',
        sourceReference:
          'Hindalco Industries Limited, Hirakud-FRP Declarations of Performance AA3003-O (0.20–4.0 mm), Notified Body TÜV NORD 0045.',
        notes: 'Hardness is not published in Hindalco Hirakud-FRP DoPs.',
        properties: [
          { key: 'tensile', label: 'Ultimate Tensile Strength', min: 95, max: 135, unit: 'MPa', notes: 'Transverse direction (0.20–4.0 mm)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 35, max: null, unit: 'MPa', notes: 'Minimum, transverse direction' },
          { key: 'elongation', label: 'Elongation (50 mm GL)', min: 15, max: null, displayValue: '≥ 15% (0.20–0.50) · ≥ 17% (0.50–1.50) · ≥ 20% (1.50–3.0) · ≥ 23% (3.0–4.0 mm)', unit: '%', notes: 'Gauge-dependent per Hindalco DoP' },
        ],
      },
    ],
  },
  'al-5052': {
    gradeId: 'al-5052',
    status: 'verified',
    sets: [
      {
        id: 'hindalco-5052-frp-h32',
        appliesToForms: ['sheet', 'coil', 'plate', 'circle'],
        formScopeLabel: 'Flat Rolled Products — Sheet, Coil, Circle & Rolled Plate ≤ 4.80 mm (Temper H32 / H22)',
        sourceStandard: 'EN 15088:2005 / EN 485-2 (Hindalco Hirakud-FRP DoP — AA 5052-H32)',
        condition: 'H32 Stabilised (0.20 – 4.80 mm, Transverse Direction)',
        valueType: 'standard_minimum',
        sourceReference:
          'Hindalco Industries Limited, Hirakud-FRP Declarations of Performance AA5052-H32 & H22 (0.20–4.80 mm), Notified Body TÜV NORD 0045.',
        notes:
          'Representative benchmark temper from 25 official Hindalco AA 5052 DoPs (see full Temper × Thickness matrix below covering O, H14, H18, H22, H32, H34, H36, H38). Hardness is not stated in Hindalco DoPs. Plates > 4.80 mm require Hindalco TDS/MTC verification.',
        properties: [
          { key: 'tensile', label: 'Ultimate Tensile Strength', min: 210, max: 260, unit: 'MPa', notes: 'Transverse direction (0.20–4.80 mm)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 130, max: null, unit: 'MPa', notes: 'Minimum, transverse direction' },
          { key: 'elongation', label: 'Elongation (50 mm GL)', min: 5, max: null, displayValue: '≥ 5% (0.20–0.50) · ≥ 6% (0.50–1.50) · ≥ 7% (1.50–3.0) · ≥ 10% (3.0–4.80 mm)', unit: '%', notes: 'Gauge-dependent per Hindalco DoP' },
        ],
      },
      {
        id: 'hindalco-5052-frp-o',
        appliesToForms: ['sheet', 'coil', 'plate', 'circle'],
        formScopeLabel: 'Flat Rolled Products — Annealed Forming Stock ≤ 3.20 mm (Temper O)',
        sourceStandard: 'EN 15088:2005 / EN 485-2 (Hindalco Hirakud-FRP DoP — AA 5052-O)',
        condition: 'O Annealed (0.20 – 3.20 mm; 0.15–0.20 mm UTS only, Transverse Direction)',
        valueType: 'standard_minimum',
        sourceReference:
          'Hindalco Industries Limited, Hirakud-FRP Declarations of Performance AA5052-O (0.15–3.20 mm), Notified Body TÜV NORD 0045.',
        notes: 'For 0.15–0.20 mm thin gauge, Hindalco DoP declares UTS 170–215 MPa only (yield and elongation not stated).',
        properties: [
          { key: 'tensile', label: 'Ultimate Tensile Strength', min: 170, max: 215, unit: 'MPa', notes: 'Transverse direction (0.15–3.20 mm)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 65, max: null, unit: 'MPa', notes: 'Minimum for 0.20–3.20 mm (not stated for 0.15–0.20 mm)' },
          { key: 'elongation', label: 'Elongation (50 mm GL)', min: 12, max: null, displayValue: '≥ 12% (0.20–0.50) · ≥ 14% (0.50–1.50) · ≥ 16% (1.50–3.0) · ≥ 18% (3.0–3.20 mm)', unit: '%', notes: 'Gauge-dependent per Hindalco DoP' },
        ],
      },
    ],
  },
  'al-5083': {
    gradeId: 'al-5083',
    status: 'verified',
    sets: [
      {
        id: 'hindalco-5083-frp-o-h111',
        appliesToForms: ['sheet', 'plate'],
        formScopeLabel: 'Flat Rolled Products — Sheet & Rolled Plate ≤ 4.0 mm (Tempers O & H111)',
        sourceStandard: 'EN 15088:2005 / EN 485-2 (Hindalco Hirakud-FRP DoP — AA 5083-O & H111)',
        condition: 'O Annealed / H111 (0.20 – 4.0 mm, Transverse Direction)',
        valueType: 'standard_minimum',
        sourceReference:
          'Hindalco Industries Limited, Hirakud-FRP Declarations of Performance AA5083-O & AA5083-111 (0.20–4.0 mm), Notified Body TÜV NORD 0045.',
        notes:
          'Hindalco also holds DNV (AMMM00002Z2: NV 5083 H321, 2 < t ≤ 8 mm) and IRS (2023WAQC025: 5083 O/H111/H321, 3–8 mm) ship-structural approvals; exact H321 and > 4.0 mm plate MPa limits—and extruded 5083 pipe/bar/section mechanical values—are not published in Hindalco public PDFs and are confirmed via Hindalco TDS/MTC.',
        properties: [
          { key: 'tensile', label: 'Ultimate Tensile Strength', min: 275, max: 350, unit: 'MPa', notes: 'Transverse direction (0.20–4.0 mm, O & H111)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 125, max: null, unit: 'MPa', notes: 'Minimum, transverse direction' },
          { key: 'elongation', label: 'Elongation (50 mm GL)', min: 11, max: null, displayValue: '≥ 11% (0.20–0.50) · ≥ 12% (0.50–1.50) · ≥ 13% (1.50–3.0) · ≥ 15% (3.0–4.0 mm)', unit: '%', notes: 'Gauge-dependent per Hindalco DoP' },
        ],
      },
    ],
  },
  'al-6061': {
    gradeId: 'al-6061',
    status: 'pending_verification',
    sets: [],
  },
  'al-6063': {
    gradeId: 'al-6063',
    status: 'pending_verification',
    sets: [],
  },
  'al-6082': {
    gradeId: 'al-6082',
    status: 'pending_verification',
    sets: [],
  },
  'al-7075': {
    gradeId: 'al-7075',
    status: 'pending_verification',
    sets: [],
  },
}

export function getAluminiumMechanicalVerificationNotice(
  gradeId: string,
  productTypeId?: string,
): HindalcoVerificationNotice | null {
  // Check if a verified Hirakud-FRP DoP matrix applies to this exact grade + form
  const matrix = HINDALCO_DOP_MECHANICAL_MATRICES[gradeId]
  if (matrix) {
    if (!productTypeId || matrix.appliesToForms.includes(productTypeId)) {
      return null
    }
    // Form-specific exclusion! E.g. AA 3003 Tube, or AA 5083 Pipe / Bar / Structural Section
    if (gradeId === 'al-3003' && productTypeId === 'tube') {
      return {
        domain: 'mechanical',
        heading: 'Extruded Tube Mechanical Properties — Verification Required from Hindalco TDS / MTC',
        governingStandardMentioned: 'EN 15088:2005 / EN 755-2 (Hindalco Renukoot Certificate 1922-CPR-1901)',
        explanation:
          'Hindalco publishes EN 15088:2005 / EN 485-2 mechanical tables exclusively for AA 3003 Flat Rolled Products (0.20–4.0 mm sheet/coil) and certifies EN AW-3003 extruded round, rectangular, and square tubes under EN 755-2 (Renukoot CPR 1922-CPR-1901) without posting extruded tube MPa tables online. Flat-rolled sheet values are intentionally NOT copied onto this tube page.',
        enquiryAction:
          'Confirm verified AA 3003 extruded tube UTS, 0.2% proof strength, and elongation from official Hindalco Renukoot TDS/MTC on enquiry.',
        sourceIds: ['hindalco-dedal-cpr-extrusions', 'hindalco-extrusions'],
      }
    }
    if (gradeId === 'al-5083') {
      return {
        domain: 'mechanical',
        heading: 'Extruded Bar, Pipe & Section Mechanical Properties — Verification Required from Hindalco TDS / MTC',
        governingStandardMentioned: 'Hindalco Extrusions & HAAL 5083 Cast Billet Feedstock',
        explanation:
          'Hindalco’s published EN 15088:2005 DoPs, DNV AMMM00002Z2, and IRS 2023WAQC025 certificates apply specifically to 5083 flat-rolled coils, plates, and sheets—not extruded bars, pipes, or structural sections. Flat-rolled sheet values are intentionally excluded from this product-form page.',
        enquiryAction:
          'Request official Hindalco mechanical test documentation / MTC for 5083 bars, pipes, or structural sections by temper and cross-section upon enquiry.',
        sourceIds: ['haal-cast-billets', 'hindalco-extrusions', 'hindalco-ind-defence'],
      }
    }
  }

  const notices: Record<string, HindalcoVerificationNotice> = {
    'al-1100': {
      domain: 'mechanical',
      heading: 'Mechanical Properties — Verification Required from Hindalco TDS / MTC',
      governingStandardMentioned: 'Hindalco AA 1100 Battery-Grade & Flat-Rolled Programme',
      explanation:
        'Official Hindalco documentation confirms AA 1100 for high-elongation, high-conductivity battery foils and rolled products, but does not publicly host EN 485-2 or temper-specific MPa mechanical tables for AA 1100 on hindalco.com. No non-Hindalco mechanical values are substituted.',
      enquiryAction:
        'Confirm exact UTS, yield strength, and elongation for your target AA 1100 product form, temper, and thickness directly from official Hindalco TDS/MTC upon enquiry.',
      sourceIds: ['hindalco-ind-batteries', 'hindalco-frp', 'hindalco-primary'],
    },
    'al-2024': {
      domain: 'mechanical',
      heading: 'Mechanical Properties — Verification Required from Hindalco / HAAL TDS / MTC',
      governingStandardMentioned: 'HAAL 2024 Aerospace Hard Alloy (AS9100 / NABL ISO/IEC 17025)',
      explanation:
        'Hindalco-Almex Aerospace Limited (HAAL) documents 2024 hard-alloy cast billets (178–1060 mm dia) and cast slabs (420/520 mm thick) as aerospace/defence feedstock, while Hindalco Defence confirms 2xxx alloys in T, O, and F tempers. However, numerical MPa mechanical tables for wrought 2024 plates, sheets, bars, or tubes are not published on hindalco.com or hindalcoalmex.com.',
      enquiryAction:
        'Confirm verified UTS, 0.2% proof strength, elongation, and hardness by temper and product form via official Hindalco / HAAL technical documentation and MTC on enquiry.',
      sourceIds: ['haal-cast-billets', 'haal-cast-slabs', 'hindalco-ind-defence'],
    },
    'al-6061': {
      domain: 'mechanical',
      heading: 'Mechanical Properties — Verification Required from Hindalco TDS / MTC',
      governingStandardMentioned: 'EN 15088:2005 / EN 755-2 (Renukoot CPR 1922-CPR-1901) & DNV GL AMMM00002UC (VL 6061 T4/T5/T6)',
      explanation:
        'Hindalco holds formal EU CPR certification (Renukoot 1922-CPR-1901 referencing EN 755-2) and DNV GL marine approval (Alupuram AMMM00002UC for VL 6061 solids ≤ 120 mm, hollows ≤ 35 mm, profiles ≤ 15 mm in T4, T5, and T6 tempers) plus HAAL 6061 billets/slabs, but does not publish numerical MPa tables on hindalco.com. No non-Hindalco third-party values are substituted.',
      enquiryAction:
        'Request form-, temper-, and thickness-specific 6061 mechanical acceptance limits directly from official Hindalco technical datasheets and NABL-accredited Mill Test Certificates.',
      sourceIds: [
        'hindalco-dedal-cpr-extrusions',
        'hindalco-dnvgl-6061-6082',
        'haal-cast-billets',
        'haal-cast-slabs',
      ],
    },
    'al-6063': {
      domain: 'mechanical',
      heading: 'Mechanical Properties — Verification Required from Hindalco TDS / MTC',
      governingStandardMentioned: 'EN 15088:2005 / EN 755-2 (Renukoot CPR 1922-CPR-1901) & BIS IS 733:1983 (Kuppam IS 63400 T4/T5)',
      explanation:
        'Hindalco certifies EN AW-6063 extrusions under EN 15088:2005 / EN 755-2 (Renukoot), IS 63400 T4/T5 bars/rods/sections under BIS IS 733:1983 (Kuppam), and AA 6063 extrusion billets (5"–9"), without publishing public MPa mechanical tables on hindalco.com. No third-party mechanical tables are substituted.',
      enquiryAction:
        'Confirm verified 6063 mechanical properties (UTS, yield, elongation, hardness) for your exact profile thickness and temper (T4/T5/T6) via official Hindalco TDS/MTC upon enquiry.',
      sourceIds: ['hindalco-dedal-cpr-extrusions', 'hindalco-bis-is733', 'hindalco-ready-reckoner'],
    },
    'al-6082': {
      domain: 'mechanical',
      heading: 'Mechanical Properties — Verification Required from Hindalco TDS / MTC',
      governingStandardMentioned: 'EN 15088:2005 / EN 755-2 (Renukoot CPR 1922-CPR-1901), DNV GL AMMM00002UC (VL 6082 T4/T5/T6) & BIS IS 733:1983 (IS 64430 T6)',
      explanation:
        'Hindalco certifies EN AW-6082 / VL 6082 structural extrusions across Renukoot (EN 755-2), Alupuram (DNV GL T4/T5/T6), Kuppam (BIS IS 733 IS 64430 T6), and HAAL billets, without publicly hosting alloy MPa tables on hindalco.com. No non-Hindalco data is substituted.',
      enquiryAction:
        'Confirm exact 6082 mechanical limits for your required form (plate, sheet, bar, pipe, tube, or structural section) and temper directly from official Hindalco TDS/MTC upon enquiry.',
      sourceIds: [
        'hindalco-dedal-cpr-extrusions',
        'hindalco-dnvgl-6061-6082',
        'hindalco-bis-is733',
        'haal-cast-billets',
      ],
    },
    'al-7075': {
      domain: 'mechanical',
      heading: 'Mechanical Properties — Verification Required from Hindalco / HAAL TDS / MTC',
      governingStandardMentioned: 'EN 15088:2005 / EN 755-2 (Renukoot CPR 1922-CPR-1901) & AS9100D Aerospace Extrusions / HAAL',
      explanation:
        'Hindalco documents EN AW-7075 structural extrusions (Renukoot 1922-CPR-1901), extruded aerospace rods in 7075 (AS9100 Rev D), and HAAL 7075 hard-alloy billets and slabs, but does not publish numerical MPa tensile/yield/hardness tables on hindalco.com or hindalcoalmex.com. Third-party data is omitted.',
      enquiryAction:
        'Confirm verified 7075 mechanical properties by temper and product form (plate, sheet, or solid bar) directly against official Hindalco / HAAL technical datasheets and MTC upon enquiry.',
      sourceIds: [
        'hindalco-dedal-cpr-extrusions',
        'hindalco-renukoot-as9100d',
        'hindalco-ind-defence',
        'haal-cast-billets',
        'haal-cast-slabs',
      ],
    },
  }

  return notices[gradeId] ?? null
}
