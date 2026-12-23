/**
 * Global Metal Hub — Centralised Chemical Composition Database
 *
 * Verified chemical composition requirements (% by weight) indexed by `gradeId`
 * and reused across every Level 2 Grade page and Level 3 Product Form page.
 * Values follow the governing ASTM / ASME / API / EN / UNS specification cited
 * per grade; unverified figures are never invented.
 */

import type { GradeChemicalComposition } from '../../types/technical.ts'

export const CHEMICAL_COMPOSITIONS: Readonly<
  Record<string, GradeChemicalComposition>
> = {
  /* ========================================================================
     1. STAINLESS STEEL (10 Grades)
     ======================================================================== */
  'ss-304': {
    gradeId: 'ss-304',
    status: 'verified',
    unsNumber: 'UNS S30400',
    sourceStandard: 'ASTM A240/A240M & ASTM A312/A312M (UNS S30400)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference:
      'ASTM A240/A240M (plate/sheet, C ≤ 0.07% in post-2016 editions) and ASTM A312/A312M / A276 (pipe/bar, C ≤ 0.08%) for UNS S30400.',
    notes:
      'ASTM A240/A240M lists C ≤ 0.07% (post-2016 editions), while ASTM A312/A312M and ASTM A276 specify C ≤ 0.08%. Iron (Fe) forms the balance.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.08, unit: '%', notes: '0.07% max in current ASTM A240; 0.08% max in ASTM A312/A276' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 2.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.75, unit: '%', notes: '1.00% max in ASTM A276/A312' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.045, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.03, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 17.5, max: 19.5, unit: '%', notes: '18.0–20.0% in ASTM A312/A276' },
      { symbol: 'Ni', name: 'Nickel', min: 8.0, max: 10.5, unit: '%', notes: '8.0–11.0% in ASTM A312' },
      { symbol: 'N', name: 'Nitrogen', min: null, max: 0.1, unit: '%', notes: 'Specified in ASTM A240' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'ss-304l': {
    gradeId: 'ss-304l',
    status: 'verified',
    unsNumber: 'UNS S30403',
    sourceStandard: 'ASTM A240/A240M (UNS S30403)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M and ASTM A312/A312M chemical composition table for UNS S30403.',
    notes:
      'Low-carbon (≤ 0.030% C) limit reduces chromium carbide precipitation during welding. Iron (Fe) forms the balance.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.03, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 2.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.75, unit: '%', notes: '1.00% max in ASTM A312/A276' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.045, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.03, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 17.5, max: 19.5, unit: '%', notes: '18.0–20.0% in ASTM A312/A276' },
      { symbol: 'Ni', name: 'Nickel', min: 8.0, max: 12.0, unit: '%', notes: '8.0–13.0% in ASTM A312' },
      { symbol: 'N', name: 'Nitrogen', min: null, max: 0.1, unit: '%', notes: 'Specified in ASTM A240' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'ss-316': {
    gradeId: 'ss-316',
    status: 'verified',
    unsNumber: 'UNS S31600',
    sourceStandard: 'ASTM A240/A240M (UNS S31600)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M and ASTM A312/A312M chemical composition table for UNS S31600.',
    notes:
      'Molybdenum addition (2.00–3.00%) enhances resistance to chloride-induced pitting compared with 304-series austenitic grades.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.08, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 2.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.75, unit: '%', notes: '1.00% max in ASTM A312/A276' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.045, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.03, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 16.0, max: 18.0, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: 10.0, max: 14.0, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 2.0, max: 3.0, unit: '%' },
      { symbol: 'N', name: 'Nitrogen', min: null, max: 0.1, unit: '%', notes: 'Specified in ASTM A240' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'ss-316l': {
    gradeId: 'ss-316l',
    status: 'verified',
    unsNumber: 'UNS S31603',
    sourceStandard: 'ASTM A240/A240M (UNS S31603)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M and ASTM A312/A312M chemical composition table for UNS S31603.',
    notes:
      'Combines 2.00–3.00% molybdenum with 0.030% maximum carbon for improved resistance to weld-zone sensitization.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.03, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 2.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.75, unit: '%', notes: '1.00% max in ASTM A312/A276' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.045, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.03, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 16.0, max: 18.0, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: 10.0, max: 14.0, unit: '%', notes: '10.0–15.0% in ASTM A312' },
      { symbol: 'Mo', name: 'Molybdenum', min: 2.0, max: 3.0, unit: '%' },
      { symbol: 'N', name: 'Nitrogen', min: null, max: 0.1, unit: '%', notes: 'Specified in ASTM A240' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'ss-321': {
    gradeId: 'ss-321',
    status: 'verified',
    unsNumber: 'UNS S32100',
    sourceStandard: 'ASTM A240/A240M (UNS S32100)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M chemical composition table for UNS S32100.',
    notes:
      'Titanium stabilization ties up carbon to mitigate chromium carbide precipitation during welding or elevated-temperature service.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.08, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 2.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.75, unit: '%', notes: '1.00% max in ASTM A312/A276' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.045, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.03, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 17.0, max: 19.0, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: 9.0, max: 12.0, unit: '%', notes: '9.0–13.0% in ASTM A312' },
      { symbol: 'N', name: 'Nitrogen', min: null, max: 0.1, unit: '%' },
      { symbol: 'Ti', name: 'Titanium', min: null, max: 0.7, displayValue: '5×(C+N) – 0.70', unit: '%', notes: 'Minimum 5×(C+N) per ASTM A240; 5×C min in some legacy tubular editions' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'ss-347': {
    gradeId: 'ss-347',
    status: 'verified',
    unsNumber: 'UNS S34700',
    sourceStandard: 'ASTM A240/A240M (UNS S34700)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M chemical composition table for UNS S34700.',
    notes:
      'Niobium (columbium) stabilization inhibits intergranular chromium carbide precipitation across sensitizing temperature ranges.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.08, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 2.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.75, unit: '%', notes: '1.00% max in ASTM A312/A276' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.045, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.03, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 17.0, max: 19.0, unit: '%', notes: '17.0–20.0% in ASTM A312' },
      { symbol: 'Ni', name: 'Nickel', min: 9.0, max: 13.0, unit: '%' },
      { symbol: 'Nb', name: 'Niobium (Columbium)', min: null, max: 1.0, displayValue: '10×C – 1.00', unit: '%', notes: 'Minimum 10×C, maximum 1.00% (Nb + Ta)' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'ss-310s': {
    gradeId: 'ss-310s',
    status: 'verified',
    unsNumber: 'UNS S31008',
    sourceStandard: 'ASTM A240/A240M (UNS S31008)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M and ASTM A312/A312M chemical composition table for UNS S31008.',
    notes:
      'High chromium (24–26%) and nickel (19–22%) content supports elevated-temperature oxidation resistance; lower carbon than Type 310.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.08, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 2.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 1.5, unit: '%', notes: '0.75% max in ASTM A312 TP310S' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.045, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.03, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 24.0, max: 26.0, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: 19.0, max: 22.0, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'ss-317l': {
    gradeId: 'ss-317l',
    status: 'verified',
    unsNumber: 'UNS S31703',
    sourceStandard: 'ASTM A240/A240M (UNS S31703)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M and ASTM A312/A312M chemical composition table for UNS S31703.',
    notes:
      'Elevated molybdenum (3.00–4.00%) and chromium (18.0–20.0%) provide higher pitting resistance than 316L.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.03, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 2.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.75, unit: '%', notes: '1.00% max in ASTM A312/A276' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.045, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.03, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 18.0, max: 20.0, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: 11.0, max: 15.0, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 3.0, max: 4.0, unit: '%' },
      { symbol: 'N', name: 'Nitrogen', min: null, max: 0.1, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'ss-904l': {
    gradeId: 'ss-904l',
    status: 'verified',
    unsNumber: 'UNS N08904',
    sourceStandard: 'ASTM A240/A240M & ASTM B625 (UNS N08904)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M and ASTM B625 chemical composition requirements for UNS N08904.',
    notes:
      'Super-austenitic stainless steel featuring high nickel (23–28%), molybdenum (4–5%), and copper (1–2%) with very low carbon (≤ 0.020%).',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.02, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 2.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 1.0, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.045, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.035, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 19.0, max: 23.0, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: 23.0, max: 28.0, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 4.0, max: 5.0, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: 1.0, max: 2.0, unit: '%' },
      { symbol: 'N', name: 'Nitrogen', min: null, max: 0.1, unit: '%', notes: 'Specified in ASTM A240' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'ss-254-smo': {
    gradeId: 'ss-254-smo',
    status: 'verified',
    unsNumber: 'UNS S31254',
    sourceStandard: 'ASTM A240/A240M & ASTM A312/A312M (UNS S31254)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M and ASTM A312/A312M chemical composition requirements for UNS S31254.',
    notes:
      '6% molybdenum super-austenitic stainless steel alloyed with nitrogen (0.18–0.22%) and copper (0.50–1.00%) for high pitting resistance (PREN ≥ 42 typical).',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.02, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 1.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.8, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.03, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.01, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 19.5, max: 20.5, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: 17.5, max: 18.5, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 6.0, max: 6.5, unit: '%' },
      { symbol: 'N', name: 'Nitrogen', min: 0.18, max: 0.22, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: 0.5, max: 1.0, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  /* ========================================================================
     2. DUPLEX STEEL (2 Grades)
     ======================================================================== */
  'duplex-s31803': {
    gradeId: 'duplex-s31803',
    status: 'verified',
    unsNumber: 'UNS S31803',
    sourceStandard: 'ASTM A240/A240M & ASTM A790/A790M (UNS S31803)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M and ASTM A790/A790M chemical composition table for UNS S31803.',
    notes:
      'Standard 22% Cr austenitic-ferritic duplex stainless steel. S32205 defines a tighter sub-range within S31803.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.03, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 2.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 1.0, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.03, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.02, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 21.0, max: 23.0, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: 4.5, max: 6.5, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 2.5, max: 3.5, unit: '%' },
      { symbol: 'N', name: 'Nitrogen', min: 0.08, max: 0.2, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'duplex-s32205': {
    gradeId: 'duplex-s32205',
    status: 'verified',
    unsNumber: 'UNS S32205',
    sourceStandard: 'ASTM A240/A240M & ASTM A790/A790M (UNS S32205)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M and ASTM A790/A790M chemical composition table for UNS S32205.',
    notes:
      'Tighter minimum chromium (22.0%), molybdenum (3.0%), and nitrogen (0.14%) ranges compared to S31803 for consistent phase balance and pitting resistance.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.03, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 2.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 1.0, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.03, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.02, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 22.0, max: 23.0, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: 4.5, max: 6.5, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 3.0, max: 3.5, unit: '%' },
      { symbol: 'N', name: 'Nitrogen', min: 0.14, max: 0.2, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  /* ========================================================================
     3. SUPER DUPLEX STEEL (2 Grades)
     ======================================================================== */
  'super-duplex-s32750': {
    gradeId: 'super-duplex-s32750',
    status: 'verified',
    unsNumber: 'UNS S32750',
    sourceStandard: 'ASTM A240/A240M & ASTM A790/A790M (UNS S32750)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M and ASTM A790/A790M chemical composition table for UNS S32750.',
    notes:
      '25% Cr super duplex stainless steel formulated for PREN ≥ 40 (%Cr + 3.3×%Mo + 16×%N).',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.03, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 1.2, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.8, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.035, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.02, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 24.0, max: 26.0, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: 6.0, max: 8.0, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 3.0, max: 5.0, unit: '%' },
      { symbol: 'N', name: 'Nitrogen', min: 0.24, max: 0.32, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: null, max: 0.5, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'super-duplex-s32760': {
    gradeId: 'super-duplex-s32760',
    status: 'verified',
    unsNumber: 'UNS S32760',
    sourceStandard: 'ASTM A240/A240M & ASTM A790/A790M (UNS S32760)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A240/A240M and ASTM A790/A790M chemical composition table for UNS S32760.',
    notes:
      '25% Cr super duplex stainless steel with deliberate copper (0.50–1.00%) and tungsten (0.50–1.00%) additions; mandatory PREN ≥ 40 under ASTM specifications.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.03, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 1.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 1.0, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.03, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.01, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 24.0, max: 26.0, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: 6.0, max: 8.0, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 3.0, max: 4.0, unit: '%' },
      { symbol: 'N', name: 'Nitrogen', min: 0.2, max: 0.3, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: 0.5, max: 1.0, unit: '%' },
      { symbol: 'W', name: 'Tungsten', min: 0.5, max: 1.0, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  /* ========================================================================
     4. CARBON STEEL (4 Grades)
     ======================================================================== */
  'cs-a106-b': {
    gradeId: 'cs-a106-b',
    status: 'verified',
    unsNumber: 'UNS K03006',
    sourceStandard: 'ASTM A106/A106M Grade B (UNS K03006)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A106/A106M Table 1 — Chemical Requirements for Grade B seamless carbon steel pipe.',
    notes:
      'For each reduction of 0.01% below the specified carbon maximum (0.30%), an increase of 0.06% manganese above 1.06% is permitted up to a maximum of 1.35%. Combined Cr+Cu+Mo+Ni+V shall not exceed 1.00%. Mating forged flanges (ASTM A105) and butt-weld fittings (ASTM A234 WPB) follow their respective ASTM chemical tables.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.3, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: 0.29, max: 1.06, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.035, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.035, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: 0.1, max: null, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: null, max: 0.4, unit: '%', notes: 'Residual limit; Cr+Cu+Mo+Ni+V ≤ 1.00%' },
      { symbol: 'Cu', name: 'Copper', min: null, max: 0.4, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: null, max: 0.15, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: null, max: 0.4, unit: '%' },
      { symbol: 'V', name: 'Vanadium', min: null, max: 0.08, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'cs-api-5l-b': {
    gradeId: 'cs-api-5l-b',
    status: 'verified',
    sourceStandard: 'API 5L / ISO 3183 Grade B (PSL1 & PSL2)',
    basis: 'Heat Analysis (% by weight, maximum limits)',
    sourceReference: 'API Specification 5L (46th Edition) Tables 4 & 5 for Grade B / L245 seamless and welded line pipe.',
    notes:
      'Values shown reflect API 5L Grade B PSL1 seamless/welded limits with PSL2 stricter ceilings noted. Under PSL2, maximum Carbon Equivalent (CE IIW ≤ 0.43% or CE Pcm ≤ 0.25%) also applies.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.28, unit: '%', notes: '0.28% max PSL1 seamless (0.26% welded); 0.24% max PSL2 seamless (0.22% welded)' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 1.2, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.45, unit: '%', notes: '0.45% max specified for PSL2' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.03, unit: '%', notes: '0.025% max for PSL2' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.03, unit: '%', notes: '0.015% max for PSL2' },
      { symbol: 'Nb+V+Ti', name: 'Niobium + Vanadium + Titanium', min: null, max: 0.15, unit: '%', notes: 'Combined sum ≤ 0.15% per API 5L' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'cs-a516-70': {
    gradeId: 'cs-a516-70',
    status: 'verified',
    unsNumber: 'UNS K02700',
    sourceStandard: 'ASTM A516/A516M Grade 70 (UNS K02700)',
    basis: 'Heat Analysis (% by weight, thickness ≤ 12.5 mm baseline)',
    sourceReference: 'ASTM A516/A516M Table 1 — Chemical Requirements for Grade 70 pressure vessel plate.',
    notes:
      'Maximum carbon limit increases slightly by plate thickness: 0.27% (≤ 12.5 mm), 0.28% (> 12.5 to 50 mm), 0.30% (> 50 to 100 mm), and 0.31% (> 100 mm). Killed fine-grain steel practice applies.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.27, unit: '%', notes: 'Up to 0.31% max for plates > 100 mm per ASTM A516 Table 1' },
      { symbol: 'Mn', name: 'Manganese', min: 0.85, max: 1.2, unit: '%', notes: '0.79–1.30% on product analysis' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.025, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.025, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: 0.15, max: 0.4, unit: '%', notes: '0.13–0.45% on product analysis' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'cs-a36': {
    gradeId: 'cs-a36',
    status: 'verified',
    unsNumber: 'UNS K02600',
    sourceStandard: 'ASTM A36/A36M (UNS K02600)',
    basis: 'Heat Analysis (% by weight, plates ≤ 20 mm / shapes baseline)',
    sourceReference: 'ASTM A36/A36M Table 2 — Chemical Requirements for Carbon Structural Steel.',
    notes:
      'Carbon and manganese limits vary by product form and thickness per ASTM A36 Table 2 (plates ≤ 20 mm: C ≤ 0.25%; plates > 20 to 40 mm: C ≤ 0.25%, Mn 0.80–1.20%; bars ≤ 20 mm: C ≤ 0.26%). Copper ≥ 0.20% applies only when copper-bearing steel is specified.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: null, max: 0.26, unit: '%', notes: '0.25% max for plates ≤ 40 mm; 0.26% max for shapes and bars ≤ 20 mm; up to 0.29% for thicker sections' },
      { symbol: 'Mn', name: 'Manganese', min: 0.8, max: 1.2, unit: '%', notes: 'Applies to plates > 20 mm (heat analysis); not mandated for plates ≤ 20 mm' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.04, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.05, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.4, unit: '%', notes: '0.15–0.40% for plates > 40 mm' },
      { symbol: 'Cu', name: 'Copper', min: 0.2, max: null, unit: '%', notes: 'Minimum when copper-bearing steel is explicitly specified' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  /* ========================================================================
     5. ALLOY STEEL (4 Grades)
     ======================================================================== */
  'as-p11': {
    gradeId: 'as-p11',
    status: 'verified',
    unsNumber: 'UNS K11597',
    sourceStandard: 'ASTM A335/A335M Grade P11 & ASTM A213/A213M Grade T11',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A335/A335M Table 1 (Grade P11) and ASTM A213/A213M Table 1 (Grade T11).',
    notes:
      '1¼Cr–½Mo ferritic chromium-molybdenum steel. Mating forged flanges (ASTM A182 F11) and butt-weld fittings (ASTM A234 WP11) follow aligned 1.25Cr–0.5Mo chemistries in their respective ASTM tables.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: 0.05, max: 0.15, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: 0.3, max: 0.6, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.025, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.025, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: 0.5, max: 1.0, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 1.0, max: 1.5, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 0.44, max: 0.65, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'as-p22': {
    gradeId: 'as-p22',
    status: 'verified',
    unsNumber: 'UNS K21590',
    sourceStandard: 'ASTM A335/A335M Grade P22 & ASTM A213/A213M Grade T22',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A335/A335M Table 1 (Grade P22) and ASTM A213/A213M Table 1 (Grade T22).',
    notes:
      '2¼Cr–1Mo ferritic chromium-molybdenum steel. Note silicon maximum is 0.50% (distinct from P11). Mating fittings (ASTM A234 WP22) and forged flanges (ASTM A182 F22) follow their respective ASTM tables.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: 0.05, max: 0.15, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: 0.3, max: 0.6, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.025, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.025, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.5, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 1.9, max: 2.6, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 0.87, max: 1.13, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'as-4140': {
    gradeId: 'as-4140',
    status: 'verified',
    unsNumber: 'UNS G41400',
    sourceStandard: 'ASTM A29/A29M Grade 4140 (UNS G41400)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A29/A29M Table 2 — Grade Designations and Chemical Compositions of Alloy Steel Bars (Grade 4140).',
    notes:
      'Chromium-molybdenum medium-carbon engineering alloy steel suitable for through-hardening via quenching and tempering.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: 0.38, max: 0.43, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: 0.75, max: 1.0, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.035, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.04, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: 0.15, max: 0.35, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 0.8, max: 1.1, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 0.15, max: 0.25, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'as-4340': {
    gradeId: 'as-4340',
    status: 'verified',
    unsNumber: 'UNS G43400',
    sourceStandard: 'ASTM A29/A29M Grade 4340 (UNS G43400)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM A29/A29M Table 2 — Grade Designations and Chemical Compositions of Alloy Steel Bars (Grade 4340).',
    notes:
      'Nickel-chromium-molybdenum alloy steel providing high hardenability and toughness in large cross-sections after quenching and tempering.',
    elements: [
      { symbol: 'C', name: 'Carbon', min: 0.38, max: 0.43, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: 0.6, max: 0.8, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.035, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.04, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: 0.15, max: 0.35, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: 1.65, max: 2.0, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 0.7, max: 0.9, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 0.2, max: 0.3, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  /* ========================================================================
     6. ALUMINIUM (9 Grades)
     ======================================================================== */
  'al-1100': {
    gradeId: 'al-1100',
    status: 'verified',
    unsNumber: 'UNS A91100',
    sourceStandard: 'ASTM B209/B209M & EN 573-3 (AA 1100 / UNS A91100)',
    basis: 'Composition Limits (% by weight, max unless range shown)',
    sourceReference: 'Aluminum Association Teal Sheets / ASTM B209 Table 1 for Alloy 1100.',
    notes: 'Commercially pure wrought aluminium (≥ 99.00% Al). Non-heat-treatable.',
    elements: [
      { symbol: 'Al', name: 'Aluminium', min: 99.0, max: null, unit: '%' },
      { symbol: 'Si+Fe', name: 'Silicon + Iron', min: null, max: 0.95, unit: '%', notes: 'Combined Si + Fe maximum' },
      { symbol: 'Cu', name: 'Copper', min: 0.05, max: 0.2, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 0.05, unit: '%' },
      { symbol: 'Zn', name: 'Zinc', min: null, max: 0.1, unit: '%' },
      { symbol: 'Others', name: 'Other Elements', min: null, max: 0.15, displayValue: '0.05 each / 0.15 total max', unit: '%' },
    ],
  },

  'al-2024': {
    gradeId: 'al-2024',
    status: 'verified',
    unsNumber: 'UNS A92024',
    sourceStandard: 'ASTM B209/B209M & ASTM B211 (AA 2024 / UNS A92024)',
    basis: 'Composition Limits (% by weight, max unless range shown)',
    sourceReference: 'Aluminum Association Teal Sheets / ASTM B209 Table 1 for Alloy 2024.',
    notes: 'Copper-alloyed heat-treatable 2xxx series wrought aluminium alloy.',
    elements: [
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.5, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.5, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: 3.8, max: 4.9, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: 0.3, max: 0.9, unit: '%' },
      { symbol: 'Mg', name: 'Magnesium', min: 1.2, max: 1.8, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: null, max: 0.1, unit: '%' },
      { symbol: 'Zn', name: 'Zinc', min: null, max: 0.25, unit: '%' },
      { symbol: 'Ti', name: 'Titanium', min: null, max: 0.15, unit: '%' },
      { symbol: 'Others', name: 'Other Elements', min: null, max: 0.15, displayValue: '0.05 each / 0.15 total max', unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'al-3003': {
    gradeId: 'al-3003',
    status: 'verified',
    unsNumber: 'UNS A93003',
    sourceStandard: 'ASTM B209/B209M & EN 573-3 (AA 3003 / UNS A93003)',
    basis: 'Composition Limits (% by weight, max unless range shown)',
    sourceReference: 'Aluminum Association Teal Sheets / ASTM B209 Table 1 for Alloy 3003.',
    notes: 'Manganese-alloyed non-heat-treatable 3xxx series aluminium alloy.',
    elements: [
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.6, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.7, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: 0.05, max: 0.2, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: 1.0, max: 1.5, unit: '%' },
      { symbol: 'Zn', name: 'Zinc', min: null, max: 0.1, unit: '%' },
      { symbol: 'Others', name: 'Other Elements', min: null, max: 0.15, displayValue: '0.05 each / 0.15 total max', unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'al-5052': {
    gradeId: 'al-5052',
    status: 'verified',
    unsNumber: 'UNS A95052',
    sourceStandard: 'ASTM B209/B209M & EN 573-3 (AA 5052 / UNS A95052)',
    basis: 'Composition Limits (% by weight, max unless range shown)',
    sourceReference: 'Aluminum Association Teal Sheets / ASTM B209 Table 1 for Alloy 5052.',
    notes: 'Magnesium-chromium non-heat-treatable 5xxx series alloy.',
    elements: [
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.25, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.4, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: null, max: 0.1, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 0.1, unit: '%' },
      { symbol: 'Mg', name: 'Magnesium', min: 2.2, max: 2.8, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 0.15, max: 0.35, unit: '%' },
      { symbol: 'Zn', name: 'Zinc', min: null, max: 0.1, unit: '%' },
      { symbol: 'Others', name: 'Other Elements', min: null, max: 0.15, displayValue: '0.05 each / 0.15 total max', unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'al-5083': {
    gradeId: 'al-5083',
    status: 'verified',
    unsNumber: 'UNS A95083',
    sourceStandard: 'ASTM B209/B209M & ASTM B928/B928M (AA 5083 / UNS A95083)',
    basis: 'Composition Limits (% by weight, max unless range shown)',
    sourceReference: 'Aluminum Association Teal Sheets / ASTM B209 & B928 Table 1 for Alloy 5083.',
    notes: 'High-magnesium non-heat-treatable marine-grade 5xxx series aluminium alloy.',
    elements: [
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.4, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.4, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: null, max: 0.1, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: 0.4, max: 1.0, unit: '%' },
      { symbol: 'Mg', name: 'Magnesium', min: 4.0, max: 4.9, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 0.05, max: 0.25, unit: '%' },
      { symbol: 'Zn', name: 'Zinc', min: null, max: 0.25, unit: '%' },
      { symbol: 'Ti', name: 'Titanium', min: null, max: 0.15, unit: '%' },
      { symbol: 'Others', name: 'Other Elements', min: null, max: 0.15, displayValue: '0.05 each / 0.15 total max', unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'al-6061': {
    gradeId: 'al-6061',
    status: 'verified',
    unsNumber: 'UNS A96061',
    sourceStandard: 'ASTM B209/B209M & ASTM B221 (AA 6061 / UNS A96061)',
    basis: 'Composition Limits (% by weight, max unless range shown)',
    sourceReference: 'Aluminum Association Teal Sheets / ASTM B209 & B221 Table 1 for Alloy 6061.',
    notes: 'Precipitation-hardenable Al-Mg-Si structural alloy with balanced mechanical properties and corrosion resistance.',
    elements: [
      { symbol: 'Si', name: 'Silicon', min: 0.4, max: 0.8, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.7, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: 0.15, max: 0.4, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 0.15, unit: '%' },
      { symbol: 'Mg', name: 'Magnesium', min: 0.8, max: 1.2, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 0.04, max: 0.35, unit: '%' },
      { symbol: 'Zn', name: 'Zinc', min: null, max: 0.25, unit: '%' },
      { symbol: 'Ti', name: 'Titanium', min: null, max: 0.15, unit: '%' },
      { symbol: 'Others', name: 'Other Elements', min: null, max: 0.15, displayValue: '0.05 each / 0.15 total max', unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'al-6063': {
    gradeId: 'al-6063',
    status: 'verified',
    unsNumber: 'UNS A96063',
    sourceStandard: 'ASTM B221 & ASTM B241 (AA 6063 / UNS A96063)',
    basis: 'Composition Limits (% by weight, max unless range shown)',
    sourceReference: 'Aluminum Association Teal Sheets / ASTM B221 Table 1 for Alloy 6063.',
    notes: 'Heat-treatable Al-Mg-Si architectural and extrusion alloy with low iron ceiling for smooth anodizing response.',
    elements: [
      { symbol: 'Si', name: 'Silicon', min: 0.2, max: 0.6, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.35, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: null, max: 0.1, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 0.1, unit: '%' },
      { symbol: 'Mg', name: 'Magnesium', min: 0.45, max: 0.9, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: null, max: 0.1, unit: '%' },
      { symbol: 'Zn', name: 'Zinc', min: null, max: 0.1, unit: '%' },
      { symbol: 'Ti', name: 'Titanium', min: null, max: 0.1, unit: '%' },
      { symbol: 'Others', name: 'Other Elements', min: null, max: 0.15, displayValue: '0.05 each / 0.15 total max', unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'al-6082': {
    gradeId: 'al-6082',
    status: 'verified',
    unsNumber: 'UNS A96082',
    sourceStandard: 'EN 573-3 (EN AW-6082 / AlSi1MgMn)',
    basis: 'Composition Limits (% by weight, max unless range shown)',
    sourceReference: 'EN 573-3 Chemical Composition Limits for EN AW-6082 (AlSi1MgMn).',
    notes: 'European medium-to-high strength structural 6xxx series alloy featuring manganese for grain-structure control.',
    elements: [
      { symbol: 'Si', name: 'Silicon', min: 0.7, max: 1.3, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.5, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: null, max: 0.1, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: 0.4, max: 1.0, unit: '%' },
      { symbol: 'Mg', name: 'Magnesium', min: 0.6, max: 1.2, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: null, max: 0.25, unit: '%' },
      { symbol: 'Zn', name: 'Zinc', min: null, max: 0.2, unit: '%' },
      { symbol: 'Ti', name: 'Titanium', min: null, max: 0.1, unit: '%' },
      { symbol: 'Others', name: 'Other Elements', min: null, max: 0.15, displayValue: '0.05 each / 0.15 total max', unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'al-7075': {
    gradeId: 'al-7075',
    status: 'verified',
    unsNumber: 'UNS A97075',
    sourceStandard: 'ASTM B209/B209M & ASTM B211 (AA 7075 / UNS A97075)',
    basis: 'Composition Limits (% by weight, max unless range shown)',
    sourceReference: 'Aluminum Association Teal Sheets / ASTM B209 Table 1 for Alloy 7075.',
    notes: 'High-strength Al-Zn-Mg-Cu precipitation-hardening 7xxx series alloy.',
    elements: [
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.4, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.5, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: 1.2, max: 2.0, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 0.3, unit: '%' },
      { symbol: 'Mg', name: 'Magnesium', min: 2.1, max: 2.9, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 0.18, max: 0.28, unit: '%' },
      { symbol: 'Zn', name: 'Zinc', min: 5.1, max: 6.1, unit: '%' },
      { symbol: 'Ti', name: 'Titanium', min: null, max: 0.2, unit: '%' },
      { symbol: 'Others', name: 'Other Elements', min: null, max: 0.15, displayValue: '0.05 each / 0.15 total max', unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  /* ========================================================================
     7. BRASS (3 Grades)
     ======================================================================== */
  'brass-c26000': {
    gradeId: 'brass-c26000',
    status: 'verified',
    unsNumber: 'UNS C26000',
    sourceStandard: 'ASTM B36/B36M (UNS C26000 — Cartridge Brass 70%)',
    basis: 'Composition Limits (% by weight, max unless range shown)',
    sourceReference: 'ASTM B36/B36M and Copper Development Association (CDA) specification for UNS C26000.',
    notes: 'Single-phase alpha brass (70% Cu / 30% Zn nominal) optimized for cold working and deep drawing.',
    elements: [
      { symbol: 'Cu', name: 'Copper', min: 68.5, max: 71.5, unit: '%' },
      { symbol: 'Pb', name: 'Lead', min: null, max: 0.07, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.05, unit: '%' },
      { symbol: 'Zn', name: 'Zinc', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'brass-c36000': {
    gradeId: 'brass-c36000',
    status: 'verified',
    unsNumber: 'UNS C36000',
    sourceStandard: 'ASTM B16/B16M (UNS C36000 — Free-Cutting Brass)',
    basis: 'Composition Limits (% by weight, max unless range shown)',
    sourceReference: 'ASTM B16/B16M and CDA specification for UNS C36000 free-cutting brass rod and bar.',
    notes: 'Lead addition (2.5–3.7% per ASTM B16; commonly 2.5–3.0% commercial target) acts as a chip breaker for high-speed turning.',
    elements: [
      { symbol: 'Cu', name: 'Copper', min: 60.0, max: 63.0, unit: '%' },
      { symbol: 'Pb', name: 'Lead', min: 2.5, max: 3.7, unit: '%', notes: 'ASTM B16 allows 2.5–3.7% Pb' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.35, unit: '%' },
      { symbol: 'Zn', name: 'Zinc', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'brass-c46400': {
    gradeId: 'brass-c46400',
    status: 'verified',
    unsNumber: 'UNS C46400',
    sourceStandard: 'ASTM B21/B21M & ASTM B171/B171M (UNS C46400 — Naval Brass)',
    basis: 'Composition Limits (% by weight, max unless range shown)',
    sourceReference: 'ASTM B21/B21M, ASTM B171/B171M, and CDA specification for UNS C46400.',
    notes: 'Tin addition (0.50–1.00%) inhibits dezincification in marine and brackish water environments.',
    elements: [
      { symbol: 'Cu', name: 'Copper', min: 59.0, max: 62.0, unit: '%' },
      { symbol: 'Sn', name: 'Tin', min: 0.5, max: 1.0, unit: '%' },
      { symbol: 'Pb', name: 'Lead', min: null, max: 0.2, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.1, unit: '%' },
      { symbol: 'Zn', name: 'Zinc', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  /* ========================================================================
     8. COPPER (3 Grades)
     ======================================================================== */
  'copper-c11000': {
    gradeId: 'copper-c11000',
    status: 'verified',
    unsNumber: 'UNS C11000',
    sourceStandard: 'ASTM B152/B152M & ASTM B187/B187M (UNS C11000 — ETP Copper)',
    basis: 'Composition Requirements (% by weight)',
    sourceReference: 'ASTM B152/B152M, ASTM B187/B187M, and CDA specification for UNS C11000.',
    notes: 'Electrolytic Tough Pitch copper containing approx. 0.04% nominal oxygen; minimum 100% IACS conductivity in annealed state.',
    elements: [
      { symbol: 'Cu (+Ag)', name: 'Copper (incl. Silver)', min: 99.9, max: null, unit: '%' },
      { symbol: 'O', name: 'Oxygen', min: null, max: null, nominal: 0.04, displayValue: '~0.04 (nominal)', unit: '%', notes: 'Indicative tough-pitch oxygen level; avoid heating > 370 °C in reducing atmospheres' },
    ],
  },

  'copper-c12200': {
    gradeId: 'copper-c12200',
    status: 'verified',
    unsNumber: 'UNS C12200',
    sourceStandard: 'ASTM B75/B75M & ASTM B88 (UNS C12200 — DHP Copper)',
    basis: 'Composition Requirements (% by weight)',
    sourceReference: 'ASTM B75/B75M, ASTM B88, ASTM B152, and CDA specification for UNS C12200.',
    notes: 'Phosphorus-deoxidized copper with high residual phosphorus (0.015–0.040%), resisting hydrogen embrittlement during brazing and welding.',
    elements: [
      { symbol: 'Cu (+Ag)', name: 'Copper (incl. Silver)', min: 99.9, max: null, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: 0.015, max: 0.04, unit: '%' },
    ],
  },

  'copper-c10100': {
    gradeId: 'copper-c10100',
    status: 'verified',
    unsNumber: 'UNS C10100',
    sourceStandard: 'ASTM B170 Grade 1 & ASTM B152/B187 (UNS C10100 — OFE Copper)',
    basis: 'Composition Requirements (% by weight, max unless min shown)',
    sourceReference: 'ASTM B170 (Grade 1) and CDA specification for Oxygen-Free Electronic Copper UNS C10100.',
    notes: 'Ultra-high-purity copper (≥ 99.99% Cu excluding Ag) with strict trace-element ceilings and minimum 101% IACS conductivity.',
    elements: [
      { symbol: 'Cu', name: 'Copper (excl. Ag)', min: 99.99, max: null, unit: '%' },
      { symbol: 'O', name: 'Oxygen', min: null, max: 0.0005, unit: '%', notes: '5 ppm max' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.0003, unit: '%', notes: '3 ppm max' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.0015, unit: '%', notes: '15 ppm max' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.001, unit: '%', notes: '10 ppm max' },
      { symbol: 'Pb', name: 'Lead', min: null, max: 0.0005, unit: '%', notes: '5 ppm max' },
      { symbol: 'Ag', name: 'Silver', min: null, max: 0.0025, unit: '%', notes: '25 ppm max' },
    ],
  },

  /* ========================================================================
     9. NICKEL ALLOYS (2 Grades)
     ======================================================================== */
  'nickel-200': {
    gradeId: 'nickel-200',
    status: 'verified',
    unsNumber: 'UNS N02200',
    sourceStandard: 'ASTM B160 / B161 / B162 (UNS N02200)',
    basis: 'Heat Analysis (% by weight, max unless min shown)',
    sourceReference: 'ASTM B160, ASTM B161, and ASTM B162 chemical composition table for UNS N02200.',
    notes: 'Commercially pure wrought nickel (≥ 99.0% Ni). Carbon limit of 0.15% max makes continuous service above ~315 °C unsuitable due to graphitization risk (use Nickel 201 above 315 °C).',
    elements: [
      { symbol: 'Ni (+Co)', name: 'Nickel (incl. Cobalt)', min: 99.0, max: null, unit: '%' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.15, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 0.35, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.4, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.01, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.35, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: null, max: 0.25, unit: '%' },
    ],
  },

  'nickel-201': {
    gradeId: 'nickel-201',
    status: 'verified',
    unsNumber: 'UNS N02201',
    sourceStandard: 'ASTM B160 / B161 / B162 (UNS N02201)',
    basis: 'Heat Analysis (% by weight, max unless min shown)',
    sourceReference: 'ASTM B160, ASTM B161, and ASTM B162 chemical composition table for UNS N02201.',
    notes: 'Low-carbon wrought nickel (C ≤ 0.02%) designed to prevent intergranular graphitization in elevated-temperature service above 315 °C.',
    elements: [
      { symbol: 'Ni (+Co)', name: 'Nickel (incl. Cobalt)', min: 99.0, max: null, unit: '%' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.02, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 0.35, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.4, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.01, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.35, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: null, max: 0.25, unit: '%' },
    ],
  },

  /* ========================================================================
     10. INCONEL (3 Grades)
     ======================================================================== */
  'inconel-600': {
    gradeId: 'inconel-600',
    status: 'verified',
    unsNumber: 'UNS N06600',
    sourceStandard: 'ASTM B166 / B167 / B168 (UNS N06600)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM B166, ASTM B167, and ASTM B168 chemical requirements for UNS N06600.',
    notes: 'Solid-solution nickel-chromium-iron alloy with high nickel content (≥ 72.0%) providing resistance to chloride stress-corrosion cracking and elevated-temperature oxidation.',
    elements: [
      { symbol: 'Ni (+Co)', name: 'Nickel (incl. Cobalt)', min: 72.0, max: null, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 14.0, max: 17.0, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: 6.0, max: 10.0, unit: '%' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.15, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 1.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.5, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: null, max: 0.5, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.015, unit: '%' },
    ],
  },

  'inconel-625': {
    gradeId: 'inconel-625',
    status: 'verified',
    unsNumber: 'UNS N06625',
    sourceStandard: 'ASTM B443 / B444 / B446 (UNS N06625)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM B443, ASTM B444, and ASTM B446 chemical requirements for UNS N06625.',
    notes: 'Solid-solution strengthened nickel-chromium-molybdenum-niobium superalloy delivering high strength without age-hardening heat treatments.',
    elements: [
      { symbol: 'Ni', name: 'Nickel', min: 58.0, max: null, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 20.0, max: 23.0, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 8.0, max: 10.0, unit: '%' },
      { symbol: 'Nb (+Ta)', name: 'Niobium (incl. Tantalum)', min: 3.15, max: 4.15, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 5.0, unit: '%' },
      { symbol: 'Co', name: 'Cobalt', min: null, max: 1.0, unit: '%', notes: 'If determined' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 0.5, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.5, unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: null, max: 0.4, unit: '%' },
      { symbol: 'Ti', name: 'Titanium', min: null, max: 0.4, unit: '%' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.1, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.015, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.015, unit: '%' },
    ],
  },

  'inconel-718': {
    gradeId: 'inconel-718',
    status: 'verified',
    unsNumber: 'UNS N07718',
    sourceStandard: 'ASTM B637 & ASTM B670 (UNS N07718)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM B637 and ASTM B670 chemical composition requirements for UNS N07718.',
    notes: 'Precipitation-hardenable nickel-chromium-iron alloy strengthened by gamma-double-prime (Ni₃Nb) precipitates.',
    elements: [
      { symbol: 'Ni (+Co)', name: 'Nickel (incl. Cobalt)', min: 50.0, max: 55.0, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 17.0, max: 21.0, unit: '%' },
      { symbol: 'Nb (+Ta)', name: 'Niobium (incl. Tantalum)', min: 4.75, max: 5.5, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 2.8, max: 3.3, unit: '%' },
      { symbol: 'Ti', name: 'Titanium', min: 0.65, max: 1.15, unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: 0.2, max: 0.8, unit: '%' },
      { symbol: 'Co', name: 'Cobalt', min: null, max: 1.0, unit: '%', notes: 'If determined' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.08, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 0.35, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.35, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: null, max: 0.3, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.015, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.015, unit: '%' },
      { symbol: 'B', name: 'Boron', min: null, max: 0.006, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  /* ========================================================================
     11. HASTELLOY (2 Grades)
     ======================================================================== */
  'hastelloy-c276': {
    gradeId: 'hastelloy-c276',
    status: 'verified',
    unsNumber: 'UNS N10276',
    sourceStandard: 'ASTM B575 / B574 / B622 (UNS N10276)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM B575, ASTM B574, and ASTM B622 chemical composition table for UNS N10276.',
    notes: 'Low-carbon, low-silicon nickel-molybdenum-chromium-tungsten alloy resisting grain-boundary precipitate formation in the weld heat-affected zone.',
    elements: [
      { symbol: 'Mo', name: 'Molybdenum', min: 15.0, max: 17.0, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 14.5, max: 16.5, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: 4.0, max: 7.0, unit: '%' },
      { symbol: 'W', name: 'Tungsten', min: 3.0, max: 4.5, unit: '%' },
      { symbol: 'Co', name: 'Cobalt', min: null, max: 2.5, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 1.0, unit: '%' },
      { symbol: 'V', name: 'Vanadium', min: null, max: 0.35, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.08, unit: '%' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.01, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.04, unit: '%', notes: '0.025% max in some bar/pipe product revisions' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.03, unit: '%', notes: '0.010% max in stricter purchaser/product specs' },
      { symbol: 'Ni', name: 'Nickel', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'hastelloy-c22': {
    gradeId: 'hastelloy-c22',
    status: 'verified',
    unsNumber: 'UNS N06022',
    sourceStandard: 'ASTM B575 / B574 / B622 (UNS N06022)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM B575, ASTM B574, and ASTM B622 chemical composition table for UNS N06022.',
    notes: 'Higher chromium (20.0–22.5%) than C-276 enhances resistance to oxidizing aqueous media while retaining Mo and W for reducing and localized corrosion.',
    elements: [
      { symbol: 'Cr', name: 'Chromium', min: 20.0, max: 22.5, unit: '%' },
      { symbol: 'Mo', name: 'Molybdenum', min: 12.5, max: 14.5, unit: '%' },
      { symbol: 'W', name: 'Tungsten', min: 2.5, max: 3.5, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: 2.0, max: 6.0, unit: '%' },
      { symbol: 'Co', name: 'Cobalt', min: null, max: 2.5, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 0.5, unit: '%' },
      { symbol: 'V', name: 'Vanadium', min: null, max: 0.35, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.08, unit: '%' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.015, unit: '%' },
      { symbol: 'P', name: 'Phosphorus', min: null, max: 0.02, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.02, unit: '%' },
      { symbol: 'Ni', name: 'Nickel', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  /* ========================================================================
     12. MONEL (2 Grades)
     ======================================================================== */
  'monel-400': {
    gradeId: 'monel-400',
    status: 'verified',
    unsNumber: 'UNS N04400',
    sourceStandard: 'ASTM B127 / B164 / B165 (UNS N04400)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM B127, ASTM B164, and ASTM B165 chemical composition table for UNS N04400.',
    notes: 'Solid-solution nickel-copper alloy strengthened only by cold working.',
    elements: [
      { symbol: 'Ni (+Co)', name: 'Nickel (incl. Cobalt)', min: 63.0, max: null, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: 28.0, max: 34.0, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 2.5, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 2.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.5, unit: '%' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.3, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.024, unit: '%' },
    ],
  },

  'monel-k500': {
    gradeId: 'monel-k500',
    status: 'verified',
    unsNumber: 'UNS N05500',
    sourceStandard: 'ASTM B865 (UNS N05500)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM B865 chemical composition requirements for precipitation-hardening UNS N05500.',
    notes: 'Aluminium (2.30–3.15%) and titanium (0.35–0.85%) additions enable precipitation hardening to roughly double the tensile and triple the yield strength of Monel 400.',
    elements: [
      { symbol: 'Ni (+Co)', name: 'Nickel (incl. Cobalt)', min: 63.0, max: null, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: 27.0, max: 33.0, unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: 2.3, max: 3.15, unit: '%' },
      { symbol: 'Ti', name: 'Titanium', min: 0.35, max: 0.85, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 2.0, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 1.5, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.5, unit: '%' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.25, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.01, unit: '%' },
    ],
  },

  /* ========================================================================
     13. INCOLOY (2 Grades)
     ======================================================================== */
  'incoloy-800': {
    gradeId: 'incoloy-800',
    status: 'verified',
    unsNumber: 'UNS N08800',
    sourceStandard: 'ASTM B407 / B408 / B409 (UNS N08800)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM B407, ASTM B408, and ASTM B409 chemical composition requirements for UNS N08800.',
    notes: 'Nickel-iron-chromium alloy engineered to maintain a stable austenitic structure during prolonged high-temperature exposure.',
    elements: [
      { symbol: 'Ni', name: 'Nickel', min: 30.0, max: 35.0, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 19.0, max: 23.0, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: 39.5, max: null, unit: '%', notes: 'Minimum 39.5% (balance)' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 1.5, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 1.0, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: null, max: 0.75, unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: 0.15, max: 0.6, unit: '%' },
      { symbol: 'Ti', name: 'Titanium', min: 0.15, max: 0.6, unit: '%' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.1, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.015, unit: '%' },
    ],
  },

  'incoloy-825': {
    gradeId: 'incoloy-825',
    status: 'verified',
    unsNumber: 'UNS N08825',
    sourceStandard: 'ASTM B423 / B424 / B425 (UNS N08825)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM B423, ASTM B424, and ASTM B425 chemical composition requirements for UNS N08825.',
    notes: 'Titanium-stabilized Ni-Fe-Cr-Mo-Cu alloy engineered for resistance to reducing acids (sulfuric, phosphoric) and chloride stress-corrosion cracking.',
    elements: [
      { symbol: 'Ni', name: 'Nickel', min: 38.0, max: 46.0, unit: '%' },
      { symbol: 'Cr', name: 'Chromium', min: 19.5, max: 23.5, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: 22.0, max: null, unit: '%', notes: 'Minimum 22.0% (balance)' },
      { symbol: 'Mo', name: 'Molybdenum', min: 2.5, max: 3.5, unit: '%' },
      { symbol: 'Cu', name: 'Copper', min: 1.5, max: 3.0, unit: '%' },
      { symbol: 'Ti', name: 'Titanium', min: 0.6, max: 1.2, unit: '%' },
      { symbol: 'Mn', name: 'Manganese', min: null, max: 1.0, unit: '%' },
      { symbol: 'Si', name: 'Silicon', min: null, max: 0.5, unit: '%' },
      { symbol: 'Al', name: 'Aluminium', min: null, max: 0.2, unit: '%' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.05, unit: '%' },
      { symbol: 'S', name: 'Sulfur', min: null, max: 0.03, unit: '%' },
    ],
  },

  /* ========================================================================
     14. TITANIUM (2 Grades)
     ======================================================================== */
  'ti-grade-2': {
    gradeId: 'ti-grade-2',
    status: 'verified',
    unsNumber: 'UNS R50400',
    sourceStandard: 'ASTM B265 / B338 / B348 / B861 Grade 2 (UNS R50400)',
    basis: 'Heat Analysis (% by weight, maximum limits)',
    sourceReference: 'ASTM B265, ASTM B338, ASTM B348, and ASTM B861 chemical requirements for Unalloyed Titanium Grade 2.',
    notes: 'Commercially pure (CP) alpha titanium with tightly controlled interstitial elements (O, N, C, H). Residual limits: 0.10% max each, 0.40% max total.',
    elements: [
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.3, unit: '%' },
      { symbol: 'O', name: 'Oxygen', min: null, max: 0.25, unit: '%' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.08, unit: '%' },
      { symbol: 'N', name: 'Nitrogen', min: null, max: 0.03, unit: '%' },
      { symbol: 'H', name: 'Hydrogen', min: null, max: 0.015, unit: '%', notes: 'Product-form specific max (0.015% sheet/plate/tube/pipe; 0.0125% bar)' },
      { symbol: 'Ti', name: 'Titanium', min: null, max: null, unit: '%', isBalance: true },
    ],
  },

  'ti-grade-5': {
    gradeId: 'ti-grade-5',
    status: 'verified',
    unsNumber: 'UNS R56400',
    sourceStandard: 'ASTM B265 / B348 / B381 / B861 Grade 5 (UNS R56400)',
    basis: 'Heat Analysis (% by weight, max unless range shown)',
    sourceReference: 'ASTM B265, ASTM B348, ASTM B381, and ASTM B861 chemical requirements for Titanium Grade 5 (Ti-6Al-4V).',
    notes: 'Alpha-beta titanium alloy (Ti-6Al-4V) combining high strength-to-weight ratio with corrosion resistance. Residual limits: 0.10% max each, 0.40% max total.',
    elements: [
      { symbol: 'Al', name: 'Aluminium', min: 5.5, max: 6.75, unit: '%' },
      { symbol: 'V', name: 'Vanadium', min: 3.5, max: 4.5, unit: '%' },
      { symbol: 'Fe', name: 'Iron', min: null, max: 0.4, unit: '%' },
      { symbol: 'O', name: 'Oxygen', min: null, max: 0.2, unit: '%' },
      { symbol: 'C', name: 'Carbon', min: null, max: 0.08, unit: '%' },
      { symbol: 'N', name: 'Nitrogen', min: null, max: 0.05, unit: '%' },
      { symbol: 'H', name: 'Hydrogen', min: null, max: 0.015, unit: '%', notes: '0.015% max sheet/plate; 0.0125% max bar/billet per ASTM B348' },
      { symbol: 'Ti', name: 'Titanium', min: null, max: null, unit: '%', isBalance: true },
    ],
  },
}
