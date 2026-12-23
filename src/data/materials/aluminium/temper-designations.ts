/**
 * Global Metal Hub — Aluminium Temper Designations (Exclusive Hindalco Reference)
 *
 * Includes ONLY temper designations explicitly confirmed in official Hindalco
 * Declarations of Performance (EN 15088:2005 / EN 485-2), DNV & IRS marine
 * approvals, BIS IS 733:1983 licence, and Hindalco industry/product pages.
 * Tempers not explicitly documented by Hindalco are NOT invented here.
 */

import type { AluminiumTemperRecord } from './types.ts'

export const ALUMINIUM_TEMPER_DESIGNATIONS: readonly AluminiumTemperRecord[] = [
  {
    code: 'F',
    category: 'F',
    categoryLabel: 'As-Fabricated',
    name: 'As-Fabricated Temper (F)',
    description:
      'Condition produced by shaping processes (extrusion or rolling) without special control over subsequent thermal or strain-hardening conditions.',
    relevanceToProperties:
      'Documented by Hindalco for defence/aerospace forming feedstock extrusions and BIS IS 733:1983 general-engineering extrusions (IS 19500 F); mechanical property limits are confirmed per customer specification or MTC.',
    applicableGrades: ['al-2024', 'al-5083', 'al-6061', 'al-6063', 'al-6082', 'al-7075'],
    applicableForms: ['round-bar', 'flat-bar', 'square-bar', 'hex-bar', 'pipe', 'tube', 'structural-sections'],
    sourceIds: ['hindalco-ind-defence', 'hindalco-bis-is733'],
  },
  {
    code: 'O',
    category: 'O',
    categoryLabel: 'Annealed',
    name: 'Full Annealed Temper (O)',
    description:
      'Thermally annealed wrought condition yielding the softest, most ductile state for severe forming, bending, or deep drawing.',
    relevanceToProperties:
      'Directly declared in Hindalco Hirakud-FRP EN 15088:2005 DoPs for AA 3003 (UTS 95–135 MPa, El ≥ 15–23%), AA 5052 (UTS 170–215 MPa, El ≥ 12–18%), and AA 5083 (UTS 275–350 MPa, El ≥ 11–15%), and in IRS 2023WAQC025 for 5083 marine rolled stock (3–8 mm). Also noted on Hindalco Defence and Personal Mobility pages.',
    applicableGrades: ['al-3003', 'al-5052', 'al-5083', 'al-2024', 'al-7075'],
    applicableForms: ['sheet', 'plate', 'coil', 'circle', 'round-bar', 'flat-bar', 'structural-sections'],
    sourceIds: [
      'hindalco-hirakud-dops-3003',
      'hindalco-hirakud-dops-5052',
      'hindalco-hirakud-dops-5083',
      'hindalco-irs-5083',
      'hindalco-ind-defence',
    ],
  },
  {
    code: 'H14',
    category: 'H',
    categoryLabel: 'Strain-Hardened Only',
    name: 'Strain-Hardened Half-Hard (H14)',
    description:
      'Strain-hardened by cold rolling without supplementary thermal treatment to achieve balanced medium strength and workability.',
    relevanceToProperties:
      'Verified in Hindalco Hirakud-FRP DoPs for AA 3003 (0.20–4.0 mm: UTS 145–185 MPa, 0.2% Yield ≥ 125 MPa, El ≥ 2–4%) and AA 5052 (0.20–4.0 mm: UTS 230–280 MPa, 0.2% Yield ≥ 180 MPa, El ≥ 3–4%).',
    applicableGrades: ['al-3003', 'al-5052'],
    applicableForms: ['sheet', 'plate', 'coil', 'circle'],
    sourceIds: ['hindalco-hirakud-dops-3003', 'hindalco-hirakud-dops-5052'],
  },
  {
    code: 'H16',
    category: 'H',
    categoryLabel: 'Strain-Hardened Only',
    name: 'Strain-Hardened Three-Quarter-Hard (H16)',
    description:
      'Higher cold-work strain-hardened temper without partial annealing, raising tensile and proof strength with reduced elongation.',
    relevanceToProperties:
      'Verified in Hindalco Hirakud-FRP DoPs for AA 3003 (0.20–4.0 mm: UTS 170–210 MPa, 0.2% Yield ≥ 150 MPa, El ≥ 1–2% on 50 mm GL).',
    applicableGrades: ['al-3003'],
    applicableForms: ['sheet', 'plate', 'coil', 'circle'],
    sourceIds: ['hindalco-hirakud-dops-3003'],
  },
  {
    code: 'H18',
    category: 'H',
    categoryLabel: 'Strain-Hardened Only',
    name: 'Strain-Hardened Full-Hard (H18)',
    description:
      'Maximum commercial strain-hardened condition produced by cold rolling without subsequent annealing.',
    relevanceToProperties:
      'Verified in Hindalco Hirakud-FRP DoPs for AA 3003 (0.20–4.0 mm: UTS 190 MPa, 0.2% Yield ≥ 170 MPa) and AA 5052 (0.20–3.0 mm: UTS ≥ 270 MPa, 0.2% Yield ≥ 240 MPa, El ≥ 1–2%).',
    applicableGrades: ['al-3003', 'al-5052'],
    applicableForms: ['sheet', 'plate', 'coil', 'circle'],
    sourceIds: ['hindalco-hirakud-dops-3003', 'hindalco-hirakud-dops-5052'],
  },
  {
    code: 'H22',
    category: 'H',
    categoryLabel: 'Strain-Hardened & Partially Annealed',
    name: 'Strain-Hardened & Partially Annealed Quarter-Hard (H22)',
    description:
      'Cold rolled above final strength target and then partially annealed to restore formability while preserving quarter-hard strength.',
    relevanceToProperties:
      'Verified in Hindalco Hirakud-FRP DoPs for AA 3003 (0.20–4.0 mm: UTS 120–160 MPa, 0.2% Yield ≥ 80 MPa, El ≥ 6–9%) and AA 5052 (0.20–4.80 mm: UTS 210–260 MPa, 0.2% Yield ≥ 130 MPa, El ≥ 5–10%).',
    applicableGrades: ['al-3003', 'al-5052'],
    applicableForms: ['sheet', 'plate', 'coil', 'circle'],
    sourceIds: ['hindalco-hirakud-dops-3003', 'hindalco-hirakud-dops-5052'],
  },
  {
    code: 'H24',
    category: 'H',
    categoryLabel: 'Strain-Hardened & Partially Annealed',
    name: 'Strain-Hardened & Partially Annealed Half-Hard (H24)',
    description:
      'Cold rolled and partially annealed to half-hard strength with controlled bendability.',
    relevanceToProperties:
      'Verified in Hindalco Hirakud-FRP DoPs for AA 3003 (0.20–4.0 mm: UTS 145–185 MPa, 0.2% Yield ≥ 125 MPa, El ≥ 2–4%; 3.0–4.0 mm DoP declares 2T at 90° bendability).',
    applicableGrades: ['al-3003'],
    applicableForms: ['sheet', 'plate', 'coil', 'circle'],
    sourceIds: ['hindalco-hirakud-dops-3003'],
  },
  {
    code: 'H32',
    category: 'H',
    categoryLabel: 'Strain-Hardened & Stabilised',
    name: 'Strain-Hardened & Stabilised Quarter-Hard (H32)',
    description:
      'Strain-hardened magnesium-alloy temper subjected to low-temperature thermal stabilisation so mechanical properties remain stable over time.',
    relevanceToProperties:
      'Verified in Hindalco Hirakud-FRP DoPs for AA 5052 (0.20–4.80 mm: UTS 210–260 MPa, 0.2% Yield ≥ 130 MPa, El ≥ 5–10% on 50 mm GL).',
    applicableGrades: ['al-5052'],
    applicableForms: ['sheet', 'plate', 'coil', 'circle'],
    sourceIds: ['hindalco-hirakud-dops-5052'],
  },
  {
    code: 'H34',
    category: 'H',
    categoryLabel: 'Strain-Hardened & Stabilised',
    name: 'Strain-Hardened & Stabilised Half-Hard (H34)',
    description:
      'Half-hard stabilised magnesium-alloy temper combining higher yield strength with moderate cold formability.',
    relevanceToProperties:
      'Verified in Hindalco Hirakud-FRP DoPs for AA 5052 (0.20–0.50 mm and 1.50–3.0 mm: UTS 230–280 MPa, 0.2% Yield ≥ 150 MPa, El ≥ 4–6%).',
    applicableGrades: ['al-5052'],
    applicableForms: ['sheet', 'plate', 'coil', 'circle'],
    sourceIds: ['hindalco-hirakud-dops-5052'],
  },
  {
    code: 'H36',
    category: 'H',
    categoryLabel: 'Strain-Hardened & Stabilised',
    name: 'Strain-Hardened & Stabilised Three-Quarter-Hard (H36)',
    description:
      'Higher-strength stabilised temper for AA 5052 flat-rolled sheet and coil applications.',
    relevanceToProperties:
      'Verified in Hindalco Hirakud-FRP DoPs for AA 5052 (0.20–4.0 mm: UTS 250–300 MPa, 0.2% Yield ≥ 180 MPa, El ≥ 3–6%).',
    applicableGrades: ['al-5052'],
    applicableForms: ['sheet', 'plate', 'coil', 'circle'],
    sourceIds: ['hindalco-hirakud-dops-5052'],
  },
  {
    code: 'H38',
    category: 'H',
    categoryLabel: 'Strain-Hardened & Stabilised',
    name: 'Strain-Hardened & Stabilised Full-Hard (H38)',
    description:
      'Full-hard thermally stabilised AA 5052 rolled temper maximising tensile strength within the H3x series.',
    relevanceToProperties:
      'Verified in Hindalco Hirakud-FRP DoPs for AA 5052 (0.20–3.0 mm: UTS ≥ 270 MPa, 0.2% Yield ≥ 210 MPa, El ≥ 3–4%).',
    applicableGrades: ['al-5052'],
    applicableForms: ['sheet', 'plate', 'coil', 'circle'],
    sourceIds: ['hindalco-hirakud-dops-5052'],
  },
  {
    code: 'H111',
    category: 'H',
    categoryLabel: 'Annealed & Slightly Strain-Hardened',
    name: 'Annealed with Light Finishing Strain Hardening (H111)',
    description:
      'Annealed wrought product that undergoes minor strain hardening during subsequent levelling or straightening operations.',
    relevanceToProperties:
      'Verified in Hindalco Hirakud-FRP DoPs for AA 5083 (0.20–4.0 mm: UTS 275–350 MPa, 0.2% Yield ≥ 125 MPa, El ≥ 11–15% on 50 mm GL) and approved under IRS 2023WAQC025 for 5083 ship-structural rolled coils, plates, and sheets (3–8 mm).',
    applicableGrades: ['al-5083'],
    applicableForms: ['sheet', 'plate'],
    sourceIds: ['hindalco-hirakud-dops-5083', 'hindalco-irs-5083'],
  },
  {
    code: 'H321',
    category: 'H',
    categoryLabel: 'Marine Strain-Hardened & Stabilised',
    name: 'Marine Stabilised Temper (H321)',
    description:
      'Controlled strain-hardened and thermally stabilised temper specified for ship-structural 5083 rolled coils, plates, and sheets.',
    relevanceToProperties:
      'Explicitly approved for Hindalco Hirakud-FRP NV 5083 hot-rolled coils, plates, and sheets under DNV AMMM00002Z2 (2 < t ≤ 8 mm, max width 1200 mm) and IRS 2023WAQC025 (3–8 mm, max width 1550 mm). Per IRS Clause 2.10.3, H321 supply requires metallographic examination / corrosion resistance testing to surveyor satisfaction.',
    applicableGrades: ['al-5083'],
    applicableForms: ['plate', 'sheet'],
    sourceIds: ['hindalco-dnv-5083', 'hindalco-irs-5083'],
    notes:
      'Exact numerical tensile/yield acceptance values for H321 are not published in Hindalco public PDFs and are confirmed via Hindalco marine Mill Test Certificates.',
  },
  {
    code: 'T4',
    category: 'T',
    categoryLabel: 'Heat-Treated (Solution Treated & Naturally Aged)',
    name: 'Solution Heat-Treated & Naturally Aged (T4)',
    description:
      'Solution heat-treated and naturally aged to a substantially stable condition, preserving better forming ductility than T6 prior to final aging or service.',
    relevanceToProperties:
      'Explicitly approved in Hindalco Alupuram DNV GL Certificate AMMM00002UC for VL 6061 and VL 6082 extrusions, endorsed in Hindalco Kuppam BIS IS 733:1983 licence for IS 63400 (6063 equivalent), and documented on Hindalco Personal Mobility pages for aluminium structural/cycle components.',
    applicableGrades: ['al-6061', 'al-6063', 'al-6082'],
    applicableForms: [
      'pipe',
      'tube',
      'round-bar',
      'flat-bar',
      'square-bar',
      'hex-bar',
      'structural-sections',
    ],
    sourceIds: ['hindalco-dnvgl-6061-6082', 'hindalco-bis-is733', 'hindalco-ind-mobility'],
    notes:
      'Numerical T4 mechanical limits are not published in Hindalco public PDFs and are verified per official Hindalco TDS/MTC.',
  },
  {
    code: 'T5',
    category: 'T',
    categoryLabel: 'Heat-Treated (Cooled from Extrusion & Artificially Aged)',
    name: 'Cooled from Shaping Temperature & Artificially Aged (T5)',
    description:
      'Cooled from an elevated-temperature shaping process (such as extrusion) and then artificially aged to elevate yield and tensile strength.',
    relevanceToProperties:
      'Explicitly approved in Hindalco Alupuram DNV GL Certificate AMMM00002UC for VL 6061 and VL 6082 extrusions and endorsed in Hindalco Kuppam BIS IS 733:1983 licence for IS 63400 (6063 equivalent) architectural and engineering profiles.',
    applicableGrades: ['al-6061', 'al-6063', 'al-6082'],
    applicableForms: [
      'pipe',
      'tube',
      'round-bar',
      'flat-bar',
      'square-bar',
      'hex-bar',
      'structural-sections',
    ],
    sourceIds: ['hindalco-dnvgl-6061-6082', 'hindalco-bis-is733'],
    notes:
      'Numerical T5 mechanical limits are confirmed via official Hindalco TDS/MTC upon enquiry.',
  },
  {
    code: 'T6',
    category: 'T',
    categoryLabel: 'Heat-Treated (Solution Treated & Artificially Aged)',
    name: 'Solution Heat-Treated & Artificially Aged (T6)',
    description:
      'Solution heat-treated, quenched, and artificially aged to achieve peak precipitation-hardened structural strength.',
    relevanceToProperties:
      'Explicitly approved in Hindalco Alupuram DNV GL Certificate AMMM00002UC for VL 6061 and VL 6082 extruded solids, hollows, and profiles; endorsed in Hindalco Kuppam BIS IS 733:1983 licence for IS 64430 (6082 structural equivalent); and referenced across Hindalco Personal Mobility and Defence pages.',
    applicableGrades: ['al-6061', 'al-6063', 'al-6082', 'al-2024', 'al-7075'],
    applicableForms: [
      'pipe',
      'tube',
      'plate',
      'sheet',
      'round-bar',
      'flat-bar',
      'square-bar',
      'hex-bar',
      'structural-sections',
      'fittings',
      'flanges',
    ],
    sourceIds: [
      'hindalco-dnvgl-6061-6082',
      'hindalco-bis-is733',
      'hindalco-ind-mobility',
      'hindalco-ind-defence',
    ],
    notes:
      'Numerical T6 mechanical limits vary by alloy, product form, and section thickness; confirmed via official Hindalco TDS/MTC upon enquiry.',
  },
]

export function getApplicableAluminiumTempers(
  gradeId?: string,
  productTypeId?: string,
): readonly AluminiumTemperRecord[] {
  return ALUMINIUM_TEMPER_DESIGNATIONS.filter((temper) => {
    if (gradeId && !temper.applicableGrades.includes(gradeId)) return false
    if (productTypeId && !temper.applicableForms.includes(productTypeId)) {
      return false
    }
    return true
  })
}
