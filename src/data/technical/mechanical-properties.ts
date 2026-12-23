/**
 * Global Metal Hub — Centralised Mechanical Properties Database
 *
 * Supports product-form-specific mechanical requirements so pipe, plate, sheet,
 * bar, forged flange, and fitting pages never mix incompatible standard tables.
 * Explicitly distinguishes `standard_minimum` specification requirements from
 * `indicative_typical` engineering references.
 */

import type {
  GradeMechanicalProperties,
  MechanicalPropertySet,
} from '../../types/technical.ts'

/** Helper for standard austenitic stainless steel grades with form-differentiated ASTM limits */
function buildAusteniticSets(opts: {
  gradeLabel: string
  uns: string
  tsMpa: number
  tsKsi: number
  ysMpa: number
  ysKsi: number
  plateElong: number
  pipeElong: number
  barElong: number
  forgingElong: number
  maxHbw: number
  maxHrb: number
  plateStd?: string
  pipeStd?: string
  barStd?: string
  forgingStd?: string
  fittingStd?: string
  forgingGrade?: string
  extraNote?: string
}): readonly MechanicalPropertySet[] {
  const plateStd = opts.plateStd ?? `ASTM A240/A240M (${opts.uns})`
  const pipeStd = opts.pipeStd ?? `ASTM A312/A312M (${opts.uns})`
  const barStd = opts.barStd ?? `ASTM A276/A276M & ASTM A479/A479M (${opts.uns})`
  const forgingStd =
    opts.forgingStd ??
    `ASTM A182/A182M (${opts.forgingGrade ?? opts.uns})`

  return [
    {
      id: 'flat-rolled',
      appliesToForms: ['plate', 'sheet', 'coil', 'circle'],
      formScopeLabel: 'Plate, Sheet, Strip & Coil',
      sourceStandard: plateStd,
      condition: 'Solution Annealed (Room Temperature)',
      valueType: 'standard_minimum',
      sourceReference: `${plateStd} Table 2 — Mechanical Test Requirements.`,
      notes: opts.extraNote,
      properties: [
        { key: 'tensile', label: 'Tensile Strength', min: opts.tsMpa, max: null, unit: 'MPa', notes: `≥ ${opts.tsKsi} ksi` },
        { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: opts.ysMpa, max: null, unit: 'MPa', notes: `≥ ${opts.ysKsi} ksi` },
        { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: opts.plateElong, max: null, unit: '%' },
        { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: opts.maxHbw, unit: 'HBW', notes: `≤ ${opts.maxHrb} HRB` },
      ],
    },
    {
      id: 'tubular',
      appliesToForms: ['pipe', 'tube'],
      formScopeLabel: 'Seamless & Welded Pipe / Tube',
      sourceStandard: pipeStd,
      condition: 'Solution Annealed (Room Temperature)',
      valueType: 'standard_minimum',
      sourceReference: `${pipeStd} Tensile Requirements (longitudinal strip specimen).`,
      notes:
        'Transverse elongation limits may differ per wall thickness and tube standard (ASTM A213 / A269 / A249).',
      properties: [
        { key: 'tensile', label: 'Tensile Strength', min: opts.tsMpa, max: null, unit: 'MPa', notes: `≥ ${opts.tsKsi} ksi` },
        { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: opts.ysMpa, max: null, unit: 'MPa', notes: `≥ ${opts.ysKsi} ksi` },
        { key: 'elongation', label: 'Elongation (Longitudinal, 50 mm)', min: opts.pipeElong, max: null, unit: '%' },
      ],
    },
    {
      id: 'bars-shapes',
      appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'hex-bar', 'structural-sections', 'wire'],
      formScopeLabel: 'Bars, Shapes & Wire (Condition A)',
      sourceStandard: barStd,
      condition: 'Annealed (Condition A, Hot Finished)',
      valueType: 'standard_minimum',
      sourceReference: `${barStd} Mechanical Requirements for Condition A annealed bars.`,
      notes:
        'Cold-finished bars ≤ 12.7 mm (1/2 in.) and drawn wire exhibit higher strength and lower elongation per ASTM A276 / A580.',
      properties: [
        { key: 'tensile', label: 'Tensile Strength', min: opts.tsMpa, max: null, unit: 'MPa', notes: `≥ ${opts.tsKsi} ksi` },
        { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: opts.ysMpa, max: null, unit: 'MPa', notes: `≥ ${opts.ysKsi} ksi` },
        { key: 'elongation', label: 'Elongation (in 50 mm / 4D)', min: opts.barElong, max: null, unit: '%', notes: '30% min for cold-finished bars per ASTM A276' },
        { key: 'reduction_area', label: 'Reduction of Area', min: 50, max: null, unit: '%', notes: '40% min for cold-finished bars' },
      ],
    },
    {
      id: 'forgings-fittings',
      appliesToForms: ['flanges', 'ring', 'fittings'],
      formScopeLabel: 'Forged Flanges, Rings & Wrought Fittings',
      sourceStandard: opts.fittingStd
        ? `${forgingStd} / ${opts.fittingStd}`
        : `${forgingStd} / ASTM A403/A403M`,
      condition: 'Solution Annealed (Room Temperature)',
      valueType: 'standard_minimum',
      sourceReference: `${forgingStd} Table 3 — Mechanical Property Requirements for Forgings.`,
      notes:
        'Heavy forged sections over 130 mm (5 in.) thickness in ASTM A182 have adjusted minimum tensile requirements (485 MPa standard / 450 MPa L-grade).',
      properties: [
        { key: 'tensile', label: 'Tensile Strength', min: opts.tsMpa, max: null, unit: 'MPa', notes: `≥ ${opts.tsKsi} ksi` },
        { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: opts.ysMpa, max: null, unit: 'MPa', notes: `≥ ${opts.ysKsi} ksi` },
        { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: opts.forgingElong, max: null, unit: '%' },
        { key: 'reduction_area', label: 'Reduction of Area', min: 50, max: null, unit: '%', notes: 'Applies to ASTM A182 forgings' },
      ],
    },
  ]
}

export const MECHANICAL_PROPERTIES: Readonly<
  Record<string, GradeMechanicalProperties>
> = {
  /* ========================================================================
     1. STAINLESS STEEL (10 Grades)
     ======================================================================== */
  'ss-304': {
    gradeId: 'ss-304',
    status: 'verified',
    sets: buildAusteniticSets({
      gradeLabel: 'SS 304',
      uns: 'UNS S30400',
      tsMpa: 515,
      tsKsi: 75,
      ysMpa: 205,
      ysKsi: 30,
      plateElong: 40,
      pipeElong: 35,
      barElong: 40,
      forgingElong: 30,
      maxHbw: 201,
      maxHrb: 92,
      forgingGrade: 'F304',
    }),
  },

  'ss-304l': {
    gradeId: 'ss-304l',
    status: 'verified',
    sets: buildAusteniticSets({
      gradeLabel: 'SS 304L',
      uns: 'UNS S30403',
      tsMpa: 485,
      tsKsi: 70,
      ysMpa: 170,
      ysKsi: 25,
      plateElong: 40,
      pipeElong: 35,
      barElong: 40,
      forgingElong: 30,
      maxHbw: 201,
      maxHrb: 92,
      forgingGrade: 'F304L',
      extraNote:
        'Dual-certified 304/304L material satisfies the chemistry of 304L and the higher strength minimums of 304 when specified on order.',
    }),
  },

  'ss-316': {
    gradeId: 'ss-316',
    status: 'verified',
    sets: buildAusteniticSets({
      gradeLabel: 'SS 316',
      uns: 'UNS S31600',
      tsMpa: 515,
      tsKsi: 75,
      ysMpa: 205,
      ysKsi: 30,
      plateElong: 40,
      pipeElong: 35,
      barElong: 40,
      forgingElong: 30,
      maxHbw: 217,
      maxHrb: 95,
      forgingGrade: 'F316',
    }),
  },

  'ss-316l': {
    gradeId: 'ss-316l',
    status: 'verified',
    sets: buildAusteniticSets({
      gradeLabel: 'SS 316L',
      uns: 'UNS S31603',
      tsMpa: 485,
      tsKsi: 70,
      ysMpa: 170,
      ysKsi: 25,
      plateElong: 40,
      pipeElong: 35,
      barElong: 40,
      forgingElong: 30,
      maxHbw: 217,
      maxHrb: 95,
      forgingGrade: 'F316L',
      extraNote:
        'Dual-certified 316/316L material combines 316L carbon limits with 316 minimum strength where requested.',
    }),
  },

  'ss-321': {
    gradeId: 'ss-321',
    status: 'verified',
    sets: buildAusteniticSets({
      gradeLabel: 'SS 321',
      uns: 'UNS S32100',
      tsMpa: 515,
      tsKsi: 75,
      ysMpa: 205,
      ysKsi: 30,
      plateElong: 40,
      pipeElong: 35,
      barElong: 40,
      forgingElong: 30,
      maxHbw: 217,
      maxHrb: 95,
      forgingGrade: 'F321',
      extraNote:
        'In ASTM A312 seamless TP321 pipe with wall thickness > 9.5 mm (3/8 in.), minimum tensile is 485 MPa and minimum yield is 170 MPa.',
    }),
  },

  'ss-347': {
    gradeId: 'ss-347',
    status: 'verified',
    sets: buildAusteniticSets({
      gradeLabel: 'SS 347',
      uns: 'UNS S34700',
      tsMpa: 515,
      tsKsi: 75,
      ysMpa: 205,
      ysKsi: 30,
      plateElong: 40,
      pipeElong: 35,
      barElong: 40,
      forgingElong: 30,
      maxHbw: 201,
      maxHrb: 92,
      forgingGrade: 'F347',
    }),
  },

  'ss-310s': {
    gradeId: 'ss-310s',
    status: 'verified',
    sets: buildAusteniticSets({
      gradeLabel: 'SS 310S',
      uns: 'UNS S31008',
      tsMpa: 515,
      tsKsi: 75,
      ysMpa: 205,
      ysKsi: 30,
      plateElong: 40,
      pipeElong: 35,
      barElong: 40,
      forgingElong: 30,
      maxHbw: 217,
      maxHrb: 95,
      forgingGrade: 'F310 (ASTM A182)',
    }),
  },

  'ss-317l': {
    gradeId: 'ss-317l',
    status: 'verified',
    sets: buildAusteniticSets({
      gradeLabel: 'SS 317L',
      uns: 'UNS S31703',
      tsMpa: 515,
      tsKsi: 75,
      ysMpa: 205,
      ysKsi: 30,
      plateElong: 40,
      pipeElong: 35,
      barElong: 35,
      forgingElong: 30,
      maxHbw: 217,
      maxHrb: 95,
      forgingGrade: 'F317L',
    }),
  },

  'ss-904l': {
    gradeId: 'ss-904l',
    status: 'verified',
    sets: [
      {
        id: 'flat-rolled',
        appliesToForms: ['plate', 'sheet'],
        formScopeLabel: 'Plate, Sheet & Strip',
        sourceStandard: 'ASTM A240/A240M & ASTM B625 (UNS N08904)',
        condition: 'Solution Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A240/A240M and ASTM B625 mechanical property tables for UNS N08904.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 490, max: null, unit: 'MPa', notes: '≥ 71 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 215, max: null, unit: 'MPa', notes: '≥ 31 ksi (220 MPa in ASTM B625)' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 35, max: null, unit: '%' },
          { key: 'hardness_hrb', label: 'Rockwell B Hardness', min: null, max: 90, unit: 'HRB', notes: 'ASTM A240 max' },
        ],
      },
      {
        id: 'pipe-tube-bar',
        appliesToForms: ['pipe', 'tube', 'round-bar', 'fittings', 'flanges'],
        formScopeLabel: 'Seamless/Welded Pipe, Tube, Bar & Piping Components',
        sourceStandard: 'ASTM B677 / B673 / B649 / A182 F904L (UNS N08904)',
        condition: 'Solution Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B677 (seamless pipe/tube), ASTM B649 (bar), and ASTM A182 F904L (forgings).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 490, max: null, unit: 'MPa', notes: '≥ 71 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 220, max: null, unit: 'MPa', notes: '≥ 31 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 35, max: null, unit: '%' },
        ],
      },
    ],
  },

  'ss-254-smo': {
    gradeId: 'ss-254-smo',
    status: 'verified',
    sets: [
      {
        id: 'flat-rolled',
        appliesToForms: ['plate', 'sheet'],
        formScopeLabel: 'Plate & Sheet',
        sourceStandard: 'ASTM A240/A240M (UNS S31254)',
        condition: 'Solution Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A240/A240M Table 2 for UNS S31254 (plate > 4.76 mm: 655 MPa TS / 310 MPa YS; sheet ≤ 4.76 mm: 690 MPa TS / 310 MPa YS).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 655, max: null, unit: 'MPa', notes: '≥ 95 ksi plate; ≥ 690 MPa (100 ksi) sheet ≤ 4.76 mm' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 310, max: null, unit: 'MPa', notes: '≥ 45 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 35, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 223, unit: 'HBW', notes: '≤ 96 HRB per ASTM A240' },
        ],
      },
      {
        id: 'pipe-tube-bar-flange',
        appliesToForms: ['pipe', 'tube', 'round-bar', 'fittings', 'flanges'],
        formScopeLabel: 'Pipe, Tube, Bar, Fittings & Forged Flanges (F44)',
        sourceStandard: 'ASTM A312 / A269 / A479 / A182 F44 (UNS S31254)',
        condition: 'Solution Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A312, ASTM A479, and ASTM A182 Grade F44 mechanical property tables for UNS S31254.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 650, max: null, unit: 'MPa', notes: '≥ 94 ksi (655 MPa / 95 ksi for light-wall pipe ≤ 4.76 mm and A182 F44)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 300, max: null, unit: 'MPa', notes: '≥ 44 ksi (310 MPa / 45 ksi for light-wall pipe)' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 35, max: null, unit: '%' },
        ],
      },
    ],
  },

  /* ========================================================================
     2. DUPLEX STEEL (2 Grades)
     ======================================================================== */
  'duplex-s31803': {
    gradeId: 'duplex-s31803',
    status: 'verified',
    sets: [
      {
        id: 'flat-rolled',
        appliesToForms: ['plate', 'sheet'],
        formScopeLabel: 'Plate & Sheet',
        sourceStandard: 'ASTM A240/A240M (UNS S31803)',
        condition: 'Solution Annealed & Rapidly Cooled',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A240/A240M Table 2 for UNS S31803.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 620, max: null, unit: 'MPa', notes: '≥ 90 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 450, max: null, unit: 'MPa', notes: '≥ 65 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 25, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 293, unit: 'HBW', notes: '≤ 31 HRC' },
        ],
      },
      {
        id: 'tubular-bar-forging',
        appliesToForms: ['pipe', 'tube', 'round-bar', 'fittings', 'flanges'],
        formScopeLabel: 'Pipe, Tube, Bar, Fittings & Forged Flanges (F51)',
        sourceStandard: 'ASTM A790 / A789 / A479 / A815 / A182 F51 (UNS S31803)',
        condition: 'Solution Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A790, ASTM A789, ASTM A479, ASTM A815, and ASTM A182 Grade F51.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 620, max: null, unit: 'MPa', notes: '≥ 90 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 450, max: null, unit: 'MPa', notes: '≥ 65 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 25, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 290, unit: 'HBW', notes: '≤ 30.5 HRC (ASTM A790 / A479)' },
        ],
      },
    ],
  },

  'duplex-s32205': {
    gradeId: 'duplex-s32205',
    status: 'verified',
    sets: [
      {
        id: 'flat-rolled',
        appliesToForms: ['plate', 'sheet'],
        formScopeLabel: 'Plate & Sheet',
        sourceStandard: 'ASTM A240/A240M (UNS S32205)',
        condition: 'Solution Annealed & Rapidly Cooled',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A240/A240M Table 2 for UNS S32205.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 655, max: null, unit: 'MPa', notes: '≥ 95 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 450, max: null, unit: 'MPa', notes: '≥ 65 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 25, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 293, unit: 'HBW', notes: '≤ 31 HRC' },
        ],
      },
      {
        id: 'tubular-bar-forging',
        appliesToForms: ['pipe', 'tube', 'round-bar', 'flat-bar', 'fittings', 'flanges', 'ring'],
        formScopeLabel: 'Pipe, Tube, Bar, Fittings, Flanges (F60) & Rings',
        sourceStandard: 'ASTM A790 / A789 / A479 / A815 / A182 F60 (UNS S32205)',
        condition: 'Solution Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A790, ASTM A789, ASTM A479, and ASTM A182 Grade F60.',
        notes: 'NACE MR0175 / ISO 15156 sour-service applications typically impose a stricter maximum hardness ceiling (28 HRC) when specified.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 655, max: null, unit: 'MPa', notes: '≥ 95 ksi (620 MPa in ASTM A815 fittings)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 450, max: null, unit: 'MPa', notes: '≥ 65 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 25, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 290, unit: 'HBW', notes: '≤ 30.5 HRC' },
        ],
      },
    ],
  },

  /* ========================================================================
     3. SUPER DUPLEX STEEL (2 Grades)
     ======================================================================== */
  'super-duplex-s32750': {
    gradeId: 'super-duplex-s32750',
    status: 'verified',
    sets: [
      {
        id: 'flat-rolled',
        appliesToForms: ['plate'],
        formScopeLabel: 'Plate',
        sourceStandard: 'ASTM A240/A240M (UNS S32750)',
        condition: 'Solution Annealed & Water Quenched',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A240/A240M Table 2 for UNS S32750.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 795, max: null, unit: 'MPa', notes: '≥ 116 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 550, max: null, unit: 'MPa', notes: '≥ 80 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 15, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 310, unit: 'HBW', notes: '≤ 32 HRC' },
        ],
      },
      {
        id: 'tubular-bar-forging',
        appliesToForms: ['pipe', 'tube', 'round-bar', 'fittings', 'flanges', 'ring'],
        formScopeLabel: 'Pipe, Tube, Bar, Fittings, Flanges (F53) & Rings',
        sourceStandard: 'ASTM A790 / A789 / A479 / A815 / A182 F53 (UNS S32750)',
        condition: 'Solution Annealed & Quenched',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A790, ASTM A789, ASTM A479, ASTM A815, and ASTM A182 Grade F53.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 795, max: null, unit: 'MPa', notes: '≥ 116 ksi (800 MPa in ASTM A790 / A479)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 550, max: null, unit: 'MPa', notes: '≥ 80 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 15, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 310, unit: 'HBW', notes: '≤ 32 HRC' },
        ],
      },
    ],
  },

  'super-duplex-s32760': {
    gradeId: 'super-duplex-s32760',
    status: 'verified',
    sets: [
      {
        id: 'flat-rolled',
        appliesToForms: ['plate'],
        formScopeLabel: 'Plate',
        sourceStandard: 'ASTM A240/A240M (UNS S32760)',
        condition: 'Solution Annealed & Rapidly Quenched',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A240/A240M Table 2 for UNS S32760.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 750, max: null, unit: 'MPa', notes: '≥ 108 ksi (750–895 MPa in some project specs)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 550, max: null, unit: 'MPa', notes: '≥ 80 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 25, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 310, unit: 'HBW', notes: '≤ 32 HRC' },
        ],
      },
      {
        id: 'tubular-bar-forging',
        appliesToForms: ['pipe', 'tube', 'round-bar', 'fittings', 'flanges'],
        formScopeLabel: 'Pipe, Tube, Bar, Fittings & Forged Flanges (F55)',
        sourceStandard: 'ASTM A790 / A789 / A479 / A815 / A182 F55 (UNS S32760)',
        condition: 'Solution Annealed & Quenched',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A790, ASTM A789, ASTM A479, ASTM A815, and ASTM A182 Grade F55.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 750, max: null, unit: 'MPa', notes: '≥ 109 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 550, max: null, unit: 'MPa', notes: '≥ 80 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 25, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 270, unit: 'HBW', notes: 'ASTM A790 max 270 HBW; ASTM A182 F55 / A479 max 310 HBW' },
        ],
      },
    ],
  },

  /* ========================================================================
     4. CARBON STEEL (4 Grades)
     ======================================================================== */
  'cs-a106-b': {
    gradeId: 'cs-a106-b',
    status: 'verified',
    sets: [
      {
        id: 'pipe-tube',
        appliesToForms: ['pipe', 'tube'],
        formScopeLabel: 'Seamless Pipe (ASTM A106 Gr. B)',
        sourceStandard: 'ASTM A106/A106M Grade B (UNS K03006)',
        condition: 'Hot-Finished or Cold-Drawn (Heat Treated per Standard)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A106/A106M Table 2 — Tensile Requirements for Grade B.',
        notes:
          'Longitudinal elongation depends on wall thickness per ASTM A106 formula (30% min for ≥ 8 mm wall). Note: Seamless heat-exchanger carbon tubes typically follow companion specs such as ASTM A179 / A192 / A210 Gr. A-1.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 415, max: null, unit: 'MPa', notes: '≥ 60 ksi' },
          { key: 'yield', label: 'Yield Strength', min: 240, max: null, unit: 'MPa', notes: '≥ 35 ksi' },
          { key: 'elongation', label: 'Elongation (Longitudinal, 50 mm)', min: 30, max: null, unit: '%', notes: 'Wall thickness ≥ 8 mm; transverse min 16.5%' },
        ],
      },
      {
        id: 'mating-fittings',
        appliesToForms: ['fittings'],
        formScopeLabel: 'Mating Carbon Steel Butt-Weld Fittings (ASTM A234 WPB)',
        sourceStandard: 'ASTM A234/A234M Grade WPB',
        condition: 'As-Formed / Normalized / Stress-Relieved per Thickness',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A234/A234M Table 2 — Tensile Requirements for Grade WPB fittings paired with A106 Gr. B pipe.',
        notes: 'ASTM A106 covers seamless pipe only; mating butt-weld fittings are specified to ASTM A234 Grade WPB.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 415, max: 585, unit: 'MPa', notes: '60 – 85 ksi' },
          { key: 'yield', label: 'Yield Strength', min: 240, max: null, unit: 'MPa', notes: '≥ 35 ksi' },
          { key: 'elongation', label: 'Elongation (Longitudinal, 50 mm)', min: 30, max: null, unit: '%', notes: 'Wall ≥ 8 mm; standard round 22% min' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 197, unit: 'HBW' },
        ],
      },
      {
        id: 'mating-flanges',
        appliesToForms: ['flanges'],
        formScopeLabel: 'Mating Forged Carbon Steel Flanges (ASTM A105)',
        sourceStandard: 'ASTM A105/A105M',
        condition: 'As-Forged / Normalized / Normalized & Tempered',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A105/A105M Table 2 — Mechanical Requirements for Forged Flanges paired with A106 Gr. B pipe.',
        notes: 'ASTM A106 covers seamless pipe only; mating forged carbon steel flanges are specified to ASTM A105.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 485, max: null, unit: 'MPa', notes: '≥ 70 ksi' },
          { key: 'yield', label: 'Yield Strength', min: 250, max: null, unit: 'MPa', notes: '≥ 36 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 22, max: null, unit: '%', notes: '30% min for strip specimens' },
          { key: 'reduction_area', label: 'Reduction of Area', min: 30, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 187, unit: 'HBW' },
        ],
      },
    ],
  },

  'cs-api-5l-b': {
    gradeId: 'cs-api-5l-b',
    status: 'verified',
    sets: [
      {
        id: 'line-pipe',
        appliesToForms: ['pipe'],
        formScopeLabel: 'Seamless & Welded Line Pipe (PSL1 & PSL2)',
        sourceStandard: 'API 5L / ISO 3183 Grade B (L245)',
        condition: 'As-Rolled, Normalized, or Thermomechanical Rolled',
        valueType: 'standard_minimum',
        sourceReference: 'API Specification 5L Tables 6 & 7 — Tensile Requirements for Grade B (L245) PSL1 and PSL2.',
        notes:
          'PSL2 adds upper limits on yield strength (450 MPa max), tensile strength (655 MPa max), yield-to-tensile ratio (≤ 0.93), and mandatory Charpy V-notch impact testing.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 415, max: null, unit: 'MPa', notes: '≥ 60.2 ksi (PSL2: 415–655 MPa)' },
          { key: 'yield', label: 'Yield Strength (Rt0.5)', min: 245, max: null, unit: 'MPa', notes: '≥ 35.5 ksi (PSL2: 245–450 MPa)' },
          { key: 'elongation', label: 'Elongation', min: null, max: null, displayValue: 'Per API 5L formula', unit: '%', notes: 'Calculated from specimen cross-section and specified minimum tensile strength' },
        ],
      },
      {
        id: 'mating-fittings',
        appliesToForms: ['fittings'],
        formScopeLabel: 'Mating Butt-Weld Line Pipe Fittings (ASTM A234 WPB)',
        sourceStandard: 'ASTM A234/A234M Grade WPB',
        condition: 'Wrought Carbon Steel',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A234/A234M Table 2 for Grade WPB fittings paired with API 5L Grade B pipe.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 415, max: 585, unit: 'MPa', notes: '60 – 85 ksi' },
          { key: 'yield', label: 'Yield Strength', min: 240, max: null, unit: 'MPa', notes: '≥ 35 ksi' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 197, unit: 'HBW' },
        ],
      },
      {
        id: 'mating-flanges',
        appliesToForms: ['flanges'],
        formScopeLabel: 'Mating Forged Flanges (ASTM A105)',
        sourceStandard: 'ASTM A105/A105M',
        condition: 'Forged Carbon Steel',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A105/A105M Table 2 for forged flanges paired with API 5L Grade B line pipe.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 485, max: null, unit: 'MPa', notes: '≥ 70 ksi' },
          { key: 'yield', label: 'Yield Strength', min: 250, max: null, unit: 'MPa', notes: '≥ 36 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 22, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 187, unit: 'HBW' },
        ],
      },
    ],
  },

  'cs-a516-70': {
    gradeId: 'cs-a516-70',
    status: 'verified',
    sets: [
      {
        id: 'plate',
        appliesToForms: ['plate', 'circle', 'ring'],
        formScopeLabel: 'Pressure Vessel Plate & Cut Discs / Rings',
        sourceStandard: 'ASTM A516/A516M Grade 70 (UNS K02700)',
        condition: 'As-Rolled (≤ 40 mm) or Normalized (> 40 mm / when impact tested)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A516/A516M Table 2 — Tensile Requirements for Grade 70.',
        notes: 'Plates > 40 mm (1.5 in.) thickness must be supplied in the normalized condition per ASTM A516.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 485, max: 620, unit: 'MPa', notes: '70 – 90 ksi' },
          { key: 'yield', label: 'Yield Strength', min: 260, max: null, unit: 'MPa', notes: '≥ 38 ksi' },
          { key: 'elongation_50', label: 'Elongation (in 50 mm / 2 in.)', min: 21, max: null, unit: '%', notes: '17% min in 200 mm (8 in.) gauge length' },
        ],
      },
    ],
  },

  'cs-a36': {
    gradeId: 'cs-a36',
    status: 'verified',
    sets: [
      {
        id: 'structural',
        appliesToForms: ['plate', 'sheet', 'round-bar', 'flat-bar', 'square-bar', 'structural-sections'],
        formScopeLabel: 'Structural Plates, Bars & Shapes',
        sourceStandard: 'ASTM A36/A36M (UNS K02600)',
        condition: 'Hot-Rolled (Thickness ≤ 200 mm / 8 in.)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A36/A36M Table 3 — Tensile Requirements.',
        notes: 'For plates and bars over 200 mm (8 in.) thickness, minimum yield strength is 220 MPa (32 ksi).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 400, max: 550, unit: 'MPa', notes: '58 – 80 ksi' },
          { key: 'yield', label: 'Yield Strength', min: 250, max: null, unit: 'MPa', notes: '≥ 36 ksi (thickness ≤ 200 mm)' },
          { key: 'elongation_50', label: 'Elongation (in 50 mm / 2 in.)', min: 23, max: null, unit: '%', notes: 'Plates & bars; 21% min for structural shapes (20% in 200 mm)' },
        ],
      },
    ],
  },

  /* ========================================================================
     5. ALLOY STEEL (4 Grades)
     ======================================================================== */
  'as-p11': {
    gradeId: 'as-p11',
    status: 'verified',
    sets: [
      {
        id: 'pipe-tube',
        appliesToForms: ['pipe', 'tube'],
        formScopeLabel: 'Seamless Pipe (A335 P11) & Boiler/Heat Exchanger Tube (A213 T11)',
        sourceStandard: 'ASTM A335/A335M P11 & ASTM A213/A213M T11',
        condition: 'Full/Isothermal Annealed or Normalized & Tempered',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A335/A335M Table 2 (P11) and ASTM A213/A213M Table 4 (T11).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 415, max: null, unit: 'MPa', notes: '≥ 60 ksi' },
          { key: 'yield', label: 'Yield Strength', min: 205, max: null, unit: 'MPa', notes: '≥ 30 ksi' },
          { key: 'elongation', label: 'Elongation (Longitudinal, 50 mm)', min: 30, max: null, unit: '%', notes: 'Transverse min 20% for A335 pipe' },
          { key: 'hardness_hbw', label: 'Brinell Hardness (A213 T11 Tube)', min: null, max: 163, unit: 'HBW', notes: '≤ 85 HRB (specified in ASTM A213)' },
        ],
      },
      {
        id: 'fittings',
        appliesToForms: ['fittings'],
        formScopeLabel: 'Butt-Weld Alloy Fittings (ASTM A234 WP11 Class 1 / Class 2)',
        sourceStandard: 'ASTM A234/A234M Grade WP11',
        condition: 'Annealed or Normalized & Tempered',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A234/A234M Table 2 for WP11 Class 1 (Class 2 requires ≥ 485 MPa TS / ≥ 275 MPa YS).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (Class 1)', min: 415, max: 585, unit: 'MPa', notes: '60 – 85 ksi (Class 2: 485–655 MPa)' },
          { key: 'yield', label: 'Yield Strength (Class 1)', min: 205, max: null, unit: 'MPa', notes: '≥ 30 ksi (Class 2: ≥ 275 MPa)' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 197, unit: 'HBW' },
        ],
      },
      {
        id: 'flanges',
        appliesToForms: ['flanges'],
        formScopeLabel: 'Forged Alloy Flanges (ASTM A182 F11 Class 2)',
        sourceStandard: 'ASTM A182/A182M Grade F11 Class 2',
        condition: 'Normalized & Tempered',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A182/A182M Table 3 for Grade F11 Class 2 (Class 1 is 415 MPa TS / 205 MPa YS).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 485, max: null, unit: 'MPa', notes: '≥ 70 ksi' },
          { key: 'yield', label: 'Yield Strength', min: 275, max: null, unit: 'MPa', notes: '≥ 40 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 20, max: null, unit: '%' },
          { key: 'reduction_area', label: 'Reduction of Area', min: 30, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: 143, max: 207, unit: 'HBW' },
        ],
      },
    ],
  },

  'as-p22': {
    gradeId: 'as-p22',
    status: 'verified',
    sets: [
      {
        id: 'pipe-tube',
        appliesToForms: ['pipe', 'tube'],
        formScopeLabel: 'Seamless Pipe (A335 P22) & Boiler/Heat Exchanger Tube (A213 T22)',
        sourceStandard: 'ASTM A335/A335M P22 & ASTM A213/A213M T22',
        condition: 'Full/Isothermal Annealed or Normalized & Tempered',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A335/A335M Table 2 (P22) and ASTM A213/A213M Table 4 (T22).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 415, max: null, unit: 'MPa', notes: '≥ 60 ksi' },
          { key: 'yield', label: 'Yield Strength', min: 205, max: null, unit: 'MPa', notes: '≥ 30 ksi' },
          { key: 'elongation', label: 'Elongation (Longitudinal, 50 mm)', min: 30, max: null, unit: '%', notes: 'Transverse min 20% for A335 pipe' },
          { key: 'hardness_hbw', label: 'Brinell Hardness (A213 T22 Tube)', min: null, max: 163, unit: 'HBW', notes: '≤ 85 HRB (specified in ASTM A213)' },
        ],
      },
      {
        id: 'fittings',
        appliesToForms: ['fittings'],
        formScopeLabel: 'Butt-Weld Alloy Fittings (ASTM A234 WP22 Class 1)',
        sourceStandard: 'ASTM A234/A234M Grade WP22 Class 1',
        condition: 'Annealed or Normalized & Tempered',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A234/A234M Table 2 for WP22 Class 1 (Class 3 requires 515–690 MPa TS / ≥ 310 MPa YS).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (Class 1)', min: 415, max: 585, unit: 'MPa', notes: '60 – 85 ksi' },
          { key: 'yield', label: 'Yield Strength (Class 1)', min: 205, max: null, unit: 'MPa', notes: '≥ 30 ksi' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: null, max: 197, unit: 'HBW' },
        ],
      },
      {
        id: 'flanges',
        appliesToForms: ['flanges'],
        formScopeLabel: 'Forged Alloy Flanges (ASTM A182 F22 Class 3)',
        sourceStandard: 'ASTM A182/A182M Grade F22 Class 3',
        condition: 'Normalized & Tempered',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A182/A182M Table 3 for Grade F22 Class 3 (Class 1 is 415 MPa TS / 205 MPa YS).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 515, max: null, unit: 'MPa', notes: '≥ 75 ksi' },
          { key: 'yield', label: 'Yield Strength', min: 310, max: null, unit: 'MPa', notes: '≥ 45 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 20, max: null, unit: '%' },
          { key: 'reduction_area', label: 'Reduction of Area', min: 30, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: 156, max: 207, unit: 'HBW' },
        ],
      },
    ],
  },

  'as-4140': {
    gradeId: 'as-4140',
    status: 'verified',
    sets: [
      {
        id: 'annealed-bar',
        appliesToForms: ['round-bar', 'flat-bar', 'hex-bar', 'plate', 'ring'],
        formScopeLabel: 'Annealed Baseline (ASTM A29 / ASM Reference)',
        sourceStandard: 'ASTM A29/A29M Grade 4140 (Annealed Reference)',
        condition: 'Annealed (25 mm round reference bar)',
        valueType: 'indicative_typical',
        sourceReference: 'ASM Handbook Vol. 1 & AISI/SAE 4140 reference data. ASTM A29 specifies chemistry; final strength depends on heat treatment.',
        notes: 'Quenched & Tempered (e.g., ASTM A193 B7 or ASTM A434 Class BC/BD) achieves 860–1000+ MPa tensile strength depending on section size and tempering temperature.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (Annealed, Typical)', min: null, max: null, typical: 655, unit: 'MPa', notes: '~95 ksi' },
          { key: 'yield', label: 'Yield Strength (Annealed, Typical)', min: null, max: null, typical: 415, unit: 'MPa', notes: '~60 ksi' },
          { key: 'elongation', label: 'Elongation (Annealed, Typical)', min: null, max: null, typical: 25.7, unit: '%', notes: 'In 50 mm' },
          { key: 'hardness_hbw', label: 'Brinell Hardness (Annealed, Typical)', min: null, max: null, typical: 197, unit: 'HBW' },
        ],
      },
      {
        id: 'qt-bar',
        appliesToForms: ['round-bar', 'flat-bar', 'hex-bar', 'ring'],
        formScopeLabel: 'Quenched & Tempered Condition (ASTM A434 Class BC Reference)',
        sourceStandard: 'ASTM A434 Class BC (≤ 63.5 mm / 2.5 in. dia.)',
        condition: 'Quenched & Tempered (Oil Quenched, Tempered)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A434/A434M Table 1 — Mechanical Properties for Class BC Alloy Steel Bars.',
        notes: 'Minimum strength decreases with increasing bar diameter (> 63.5 mm) per ASTM A434 Table 1.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 860, max: null, unit: 'MPa', notes: '≥ 125 ksi (≤ 63.5 mm dia.)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 725, max: null, unit: 'MPa', notes: '≥ 105 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 16, max: null, unit: '%' },
          { key: 'reduction_area', label: 'Reduction of Area', min: 50, max: null, unit: '%' },
        ],
      },
    ],
  },

  'as-4340': {
    gradeId: 'as-4340',
    status: 'verified',
    sets: [
      {
        id: 'annealed-bar',
        appliesToForms: ['round-bar', 'flat-bar', 'plate', 'ring'],
        formScopeLabel: 'Annealed Baseline (ASTM A29 / ASM Reference)',
        sourceStandard: 'ASTM A29/A29M Grade 4340 (Annealed Reference)',
        condition: 'Annealed (25 mm round reference bar)',
        valueType: 'indicative_typical',
        sourceReference: 'ASM Handbook Vol. 1 & AISI/SAE 4340 reference data.',
        notes: 'Usually supplied annealed for machinability or quenched & tempered for high-stress rotating shafts and rings.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (Annealed, Typical)', min: null, max: null, typical: 745, unit: 'MPa', notes: '~108 ksi' },
          { key: 'yield', label: 'Yield Strength (Annealed, Typical)', min: null, max: null, typical: 470, unit: 'MPa', notes: '~68 ksi' },
          { key: 'elongation', label: 'Elongation (Annealed, Typical)', min: null, max: null, typical: 22, unit: '%', notes: 'In 50 mm' },
          { key: 'hardness_hbw', label: 'Brinell Hardness (Annealed, Typical)', min: null, max: null, typical: 217, unit: 'HBW' },
        ],
      },
      {
        id: 'qt-bar',
        appliesToForms: ['round-bar', 'flat-bar', 'ring'],
        formScopeLabel: 'Quenched & Tempered Condition (ASTM A434 Class BD Reference)',
        sourceStandard: 'ASTM A434 Class BD (≤ 63.5 mm / 2.5 in. dia.)',
        condition: 'Quenched & Tempered',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM A434/A434M Table 1 — Mechanical Properties for Class BD Alloy Steel Bars.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 1035, max: null, unit: 'MPa', notes: '≥ 150 ksi (≤ 63.5 mm dia.)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 895, max: null, unit: 'MPa', notes: '≥ 130 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 14, max: null, unit: '%' },
          { key: 'reduction_area', label: 'Reduction of Area', min: 40, max: null, unit: '%' },
        ],
      },
    ],
  },

  /* ========================================================================
     6. ALUMINIUM (9 Grades)
     ======================================================================== */
  'al-1100': {
    gradeId: 'al-1100',
    status: 'verified',
    sets: [
      {
        id: 'sheet-plate-h14',
        appliesToForms: ['sheet', 'plate', 'coil', 'circle'],
        formScopeLabel: 'Sheet, Plate, Coil & Circles (H14 Half-Hard Temper)',
        sourceStandard: 'ASTM B209/B209M Alloy 1100-H14',
        condition: 'H14 Temper (Strain Hardened Half-Hard)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B209/B209M Table 2 for Alloy 1100-H14 (typical gauge range 1.3–6.3 mm).',
        notes: 'In soft annealed 1100-O temper, ASTM B209 specifies 75–105 MPa tensile strength and ≥ 28% elongation (gauge-dependent).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 110, max: 145, unit: 'MPa', notes: '16 – 21 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 95, max: null, unit: 'MPa', notes: '≥ 14 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 5, max: null, unit: '%', notes: '5–10% min depending on sheet thickness' },
        ],
      },
      {
        id: 'bar-wire',
        appliesToForms: ['round-bar', 'wire'],
        formScopeLabel: 'Rolled/Cold-Finished Bar & Wire (H14 Reference)',
        sourceStandard: 'ASTM B211/B211M Alloy 1100-H14',
        condition: 'H14 Temper',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B211/B211M mechanical limits for 1100-H14 rod, bar, and wire.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 110, max: 145, unit: 'MPa', notes: '16 – 21 ksi' },
          { key: 'yield', label: 'Yield Strength (Typical)', min: null, max: null, typical: 95, unit: 'MPa', notes: 'Indicative reference (~14 ksi)' },
        ],
      },
    ],
  },

  'al-2024': {
    gradeId: 'al-2024',
    status: 'verified',
    sets: [
      {
        id: 'sheet-plate',
        appliesToForms: ['plate', 'sheet'],
        formScopeLabel: 'Sheet & Plate (T3 / T351 Temper)',
        sourceStandard: 'ASTM B209/B209M Alloy 2024-T3 / T351',
        condition: 'T3 (Sheet) / T351 (Plate, Solution Heat-Treated, Stress-Relieved & Naturally Aged)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B209/B209M Table 3 for Alloy 2024-T3 sheet (1.6–6.3 mm) & 2024-T351 plate.',
        notes: 'Plate minimum strengths step down slightly for heavy gauges (> 25 mm) per ASTM B209 Table 3.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 440, max: null, unit: 'MPa', notes: '≥ 64 ksi (sheet T3); ≥ 425–440 MPa (plate T351)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 290, max: null, unit: 'MPa', notes: '≥ 42 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 12, max: null, unit: '%', notes: '12–15% min depending on thickness' },
        ],
      },
      {
        id: 'bar-tube',
        appliesToForms: ['round-bar', 'flat-bar', 'tube'],
        formScopeLabel: 'Cold-Finished Bar & Seamless Tube (T351 / T3)',
        sourceStandard: 'ASTM B211/B211M & ASTM B210/B210M Alloy 2024-T351 / T3',
        condition: 'T351 (Bar) / T3 (Drawn Tube)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B211/B211M (bar T351) and ASTM B210/B210M (drawn seamless tube T3).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 425, max: null, unit: 'MPa', notes: '≥ 62 ksi (B211 bar ≤ 100 mm); ≥ 440 MPa (B210 tube)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 310, max: null, unit: 'MPa', notes: '≥ 45 ksi (B211 bar); ≥ 290 MPa (B210 tube)' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 4D)', min: 10, max: null, unit: '%' },
        ],
      },
    ],
  },

  'al-3003': {
    gradeId: 'al-3003',
    status: 'verified',
    sets: [
      {
        id: 'sheet-plate',
        appliesToForms: ['sheet', 'plate', 'coil', 'circle'],
        formScopeLabel: 'Sheet, Plate, Coil & Circles (H14 Half-Hard Temper)',
        sourceStandard: 'ASTM B209/B209M Alloy 3003-H14',
        condition: 'H14 Temper (Strain Hardened Half-Hard)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B209/B209M Table 2 for Alloy 3003-H14.',
        notes: 'In annealed 3003-O temper, ASTM B209 specifies 95–130 MPa tensile strength and ≥ 23–25% elongation.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 140, max: 180, unit: 'MPa', notes: '20 – 26 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 115, max: null, unit: 'MPa', notes: '≥ 17 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 5, max: null, unit: '%', notes: '5–10% min depending on sheet thickness' },
        ],
      },
      {
        id: 'tube',
        appliesToForms: ['tube'],
        formScopeLabel: 'Drawn Seamless Tube (H14 Temper)',
        sourceStandard: 'ASTM B210/B210M Alloy 3003-H14',
        condition: 'H14 Drawn Temper',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B210/B210M Table 2 for Alloy 3003-H14 drawn seamless tube.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 140, max: null, unit: 'MPa', notes: '≥ 20 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 115, max: null, unit: 'MPa', notes: '≥ 17 ksi' },
        ],
      },
    ],
  },

  'al-5052': {
    gradeId: 'al-5052',
    status: 'verified',
    sets: [
      {
        id: 'sheet-plate',
        appliesToForms: ['sheet', 'plate', 'coil', 'circle'],
        formScopeLabel: 'Sheet, Plate, Coil & Circles (H32 Quarter-Hard Stabilized)',
        sourceStandard: 'ASTM B209/B209M Alloy 5052-H32',
        condition: 'H32 Temper (Strain Hardened & Stabilized)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B209/B209M Table 2 for Alloy 5052-H32.',
        notes: 'In annealed 5052-O temper, ASTM B209 specifies 170–215 MPa tensile strength and ≥ 65 MPa yield strength.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 215, max: 265, unit: 'MPa', notes: '31 – 38 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 160, max: null, unit: 'MPa', notes: '≥ 23 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 7, max: null, unit: '%', notes: '7–12% min depending on sheet/plate gauge' },
        ],
      },
    ],
  },

  'al-5083': {
    gradeId: 'al-5083',
    status: 'verified',
    sets: [
      {
        id: 'marine-plate',
        appliesToForms: ['plate', 'sheet'],
        formScopeLabel: 'Marine Plate & Sheet (H116 / H321 Temper)',
        sourceStandard: 'ASTM B928/B928M & ASTM B209/B209M Alloy 5083-H116',
        condition: 'H116 Marine Temper (Exfoliation & Intergranular Corrosion Tested)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B928/B928M Table 2 for Alloy 5083-H116 (4.0–38.0 mm thickness).',
        notes: 'In annealed 5083-O temper, ASTM B209 specifies 275–350 MPa tensile strength and 125–200 MPa yield strength.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 305, max: null, unit: 'MPa', notes: '≥ 44 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 215, max: null, unit: 'MPa', notes: '≥ 31 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 10, max: null, unit: '%', notes: '10–12% min depending on thickness' },
        ],
      },
      {
        id: 'extrusions-pipe',
        appliesToForms: ['round-bar', 'flat-bar', 'pipe', 'structural-sections'],
        formScopeLabel: 'Extruded Bars, Pipe & Structural Shapes (H111 / H112)',
        sourceStandard: 'ASTM B221/B221M & ASTM B241/B241M Alloy 5083-H111',
        condition: 'H111 Extruded Temper',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B221/B221M Table 2 for Alloy 5083-H111 extruded bars and profiles.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 275, max: null, unit: 'MPa', notes: '≥ 40 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 165, max: null, unit: 'MPa', notes: '≥ 24 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 12, max: null, unit: '%' },
        ],
      },
    ],
  },

  'al-6061': {
    gradeId: 'al-6061',
    status: 'verified',
    sets: [
      {
        id: 'sheet-plate',
        appliesToForms: ['plate', 'sheet'],
        formScopeLabel: 'Plate & Sheet (T6 / T651 Temper)',
        sourceStandard: 'ASTM B209/B209M Alloy 6061-T6 / T651',
        condition: 'T6 (Sheet) / T651 (Plate, Solution Heat-Treated, Stretched & Artificially Aged)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B209/B209M Table 3 for Alloy 6061-T6 / T651 (up to 100 mm plate).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 290, max: null, unit: 'MPa', notes: '≥ 42 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 240, max: null, unit: 'MPa', notes: '≥ 35 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 9, max: null, unit: '%', notes: '9–10% min for 1.6–25 mm plate; typical ~12%' },
          { key: 'hardness_hb', label: 'Brinell Hardness (Typical)', min: null, max: null, typical: 95, unit: 'HB', notes: 'Indicative reference (500 kg / 10 mm ball)' },
        ],
      },
      {
        id: 'extrusions-pipe-bars',
        appliesToForms: ['pipe', 'tube', 'round-bar', 'flat-bar', 'square-bar', 'hex-bar', 'structural-sections'],
        formScopeLabel: 'Extruded Bars, Structural Shapes, Seamless Pipe & Tube (T6)',
        sourceStandard: 'ASTM B221/B221M & ASTM B241/B241M Alloy 6061-T6',
        condition: 'T6 / T6511 Temper',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B221/B221M (extrusions) and ASTM B241/B241M (seamless pipe/tube) for Alloy 6061-T6.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 260, max: null, unit: 'MPa', notes: '≥ 38 ksi (B221/B241 extruded T6); ≥ 290 MPa (42 ksi) for ASTM B211 cold-finished bar' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 240, max: null, unit: 'MPa', notes: '≥ 35 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 8, max: null, unit: '%', notes: '8% min (< 6.3 mm wall) / 10% min (≥ 6.3 mm)' },
        ],
      },
      {
        id: 'forgings-fittings',
        appliesToForms: ['flanges', 'fittings'],
        formScopeLabel: 'Forged Flanges & Wrought Fittings (T6)',
        sourceStandard: 'ASTM B247/B247M & ASTM B361 Alloy 6061-T6',
        condition: 'T6 Solution Heat-Treated & Artificially Aged',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B247/B247M (die/hand forgings) and ASTM B361 (wrought aluminium butt-weld fittings) for 6061-T6.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 260, max: null, unit: 'MPa', notes: '≥ 38 ksi (ASTM B247 die forging ≤ 100 mm)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 240, max: null, unit: 'MPa', notes: '≥ 35 ksi' },
          { key: 'elongation', label: 'Elongation (in 4D)', min: 7, max: null, unit: '%', notes: 'Parallel to grain flow' },
        ],
      },
    ],
  },

  'al-6063': {
    gradeId: 'al-6063',
    status: 'verified',
    sets: [
      {
        id: 'extrusions-pipe',
        appliesToForms: ['pipe', 'tube', 'round-bar', 'flat-bar', 'square-bar', 'structural-sections'],
        formScopeLabel: 'Extruded Profiles, Bars, Seamless Pipe & Tube (T6 Temper)',
        sourceStandard: 'ASTM B221/B221M & ASTM B241/B241M Alloy 6063-T6',
        condition: 'T6 Temper (T5 also common for architectural extrusions)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B221/B221M Table 2 and ASTM B241/B241M Table 2 for Alloy 6063-T6.',
        notes: 'In 6063-T5 temper, ASTM B221 specifies ≥ 150 MPa tensile strength and ≥ 110 MPa yield strength (≤ 12.5 mm wall).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 205, max: null, unit: 'MPa', notes: '≥ 30 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 170, max: null, unit: 'MPa', notes: '≥ 25 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 8, max: null, unit: '%', notes: '8% min (< 3.2 mm wall) / 10% min (≥ 3.2 mm)' },
        ],
      },
    ],
  },

  'al-6082': {
    gradeId: 'al-6082',
    status: 'verified',
    sets: [
      {
        id: 'plate-sheet',
        appliesToForms: ['plate', 'sheet'],
        formScopeLabel: 'Plate & Sheet (T6 / T651 Temper)',
        sourceStandard: 'EN 485-2 (EN AW-6082 T6 / T651)',
        condition: 'T6 / T651 Temper (Thickness 6 – 12.5 mm baseline)',
        valueType: 'standard_minimum',
        sourceReference: 'EN 485-2 Mechanical Properties for EN AW-6082 sheet and plate.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 300, max: null, unit: 'MPa', notes: '≥ 310 MPa for sheets ≤ 6 mm; ≥ 295 MPa for plates 12.5–100 mm' },
          { key: 'yield', label: 'Yield Strength (Rp0.2)', min: 255, max: null, unit: 'MPa', notes: '≥ 260 MPa for sheets ≤ 6 mm; ≥ 240 MPa for heavy plates' },
          { key: 'elongation', label: 'Elongation (A50 mm)', min: 9, max: null, unit: '%', notes: '6–10% min depending on thickness' },
          { key: 'hardness_hbw', label: 'Brinell Hardness (Typical)', min: null, max: null, typical: 91, unit: 'HBW', notes: 'EN 485-2 indicative value' },
        ],
      },
      {
        id: 'extrusions-pipe-bars',
        appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'pipe', 'tube', 'structural-sections'],
        formScopeLabel: 'Extruded Bars, Tubes, Pipes & Structural Sections (T6)',
        sourceStandard: 'EN 755-2 (EN AW-6082 T6)',
        condition: 'T6 Extruded Temper (Section 5 – 25 mm)',
        valueType: 'standard_minimum',
        sourceReference: 'EN 755-2 Mechanical Properties for EN AW-6082 extruded rod, bar, tube, and profiles.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 310, max: null, unit: 'MPa', notes: '≥ 295 MPa for thin walls ≤ 5 mm' },
          { key: 'yield', label: 'Yield Strength (Rp0.2)', min: 260, max: null, unit: 'MPa', notes: '≥ 250 MPa for thin walls ≤ 5 mm' },
          { key: 'elongation', label: 'Elongation (A50 mm)', min: 8, max: null, unit: '%', notes: '≥ 8% (A5 ≥ 10%)' },
        ],
      },
    ],
  },

  'al-7075': {
    gradeId: 'al-7075',
    status: 'verified',
    sets: [
      {
        id: 'plate-sheet',
        appliesToForms: ['plate', 'sheet'],
        formScopeLabel: 'Plate & Sheet (T6 / T651 Temper)',
        sourceStandard: 'ASTM B209/B209M Alloy 7075-T6 / T651',
        condition: 'T6 (Sheet) / T651 (Plate, 6.3 – 25 mm baseline)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B209/B209M Table 3 for Alloy 7075-T6 / T651.',
        notes: 'Heavy plates (> 50 mm) have stepped-down minimums per ASTM B209 Table 3. Over-aged T73 / T7351 tempers offer improved stress-corrosion cracking resistance at slightly lower strength.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 540, max: null, unit: 'MPa', notes: '≥ 78 ksi (sheet/plate ≤ 25 mm); ≥ 530 MPa (25–50 mm)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 460, max: null, unit: 'MPa', notes: '≥ 67 ksi (sheet/plate ≤ 25 mm)' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 7, max: null, unit: '%', notes: '7–9% min depending on thickness' },
        ],
      },
      {
        id: 'bars',
        appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'hex-bar'],
        formScopeLabel: 'Cold-Finished & Extruded Bars (T6 / T651)',
        sourceStandard: 'ASTM B211/B211M & ASTM B221/B221M Alloy 7075-T6 / T651',
        condition: 'T6 / T651 / T6511 Temper',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B211/B211M (rolled/cold-finished bar ≤ 100 mm) and ASTM B221/B221M (extruded bar).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 530, max: null, unit: 'MPa', notes: '≥ 77 ksi (B211 bar ≤ 100 mm); ≥ 540–560 MPa (B221 extrusions)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 455, max: null, unit: 'MPa', notes: '≥ 66 ksi (B211 bar); ≥ 485–500 MPa (B221 extrusions)' },
          { key: 'elongation', label: 'Elongation (in 4D / 50 mm)', min: 7, max: null, unit: '%' },
        ],
      },
    ],
  },

  /* ========================================================================
     7. BRASS (3 Grades)
     ======================================================================== */
  'brass-c26000': {
    gradeId: 'brass-c26000',
    status: 'verified',
    sets: [
      {
        id: 'flat-rolled',
        appliesToForms: ['sheet', 'plate', 'coil', 'circle'],
        formScopeLabel: 'Sheet, Plate, Coil & Circles (H02 Half-Hard Temper)',
        sourceStandard: 'ASTM B36/B36M UNS C26000 (H02)',
        condition: 'H02 (Half-Hard Cold-Rolled)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B36/B36M Table 2 — Tensile Strength & Hardness Requirements for C26000 H02.',
        notes: 'Annealed (OS) deep-drawing tempers exhibit ~300–350 MPa tensile strength and 50–65% elongation; hard (H04) tempers reach 490–560 MPa.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (H02)', min: 395, max: 465, unit: 'MPa', notes: '57 – 67 ksi per ASTM B36' },
          { key: 'yield', label: 'Yield Strength (0.5% EUL, Typical)', min: null, max: null, typical: 360, unit: 'MPa', notes: 'Indicative CDA reference (~52 ksi)' },
          { key: 'elongation', label: 'Elongation (Typical, 50 mm)', min: null, max: null, typical: 23, unit: '%', notes: 'Indicative CDA reference for H02' },
          { key: 'hardness_hrb', label: 'Rockwell B Hardness (H02)', min: 60, max: 77, unit: 'HRB', notes: 'Approximate ASTM B36 guideline (≥ 0.5 mm thick)' },
        ],
      },
      {
        id: 'tube-wire',
        appliesToForms: ['tube', 'wire'],
        formScopeLabel: 'Seamless Tube & Drawn Wire (Annealed / Drawn Reference)',
        sourceStandard: 'ASTM B135/B135M (Tube) & ASTM B134/B134M (Wire) — UNS C26000',
        condition: 'Drawn General Purpose (H58) / Half-Hard (H02)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B135/B135M (C26000 seamless brass tube) and ASTM B134/B134M (brass wire).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (H58 Tube)', min: 370, max: null, unit: 'MPa', notes: '≥ 54 ksi (ASTM B135 H58); ≥ 455 MPa for H80 hard drawn' },
          { key: 'hardness_hrb', label: 'Rockwell B Hardness (H58 Tube)', min: 55, max: null, unit: 'HRB', notes: 'Indicative minimum for drawn tube' },
        ],
      },
    ],
  },

  'brass-c36000': {
    gradeId: 'brass-c36000',
    status: 'verified',
    sets: [
      {
        id: 'bar-rod',
        appliesToForms: ['round-bar', 'hex-bar', 'square-bar', 'flat-bar', 'fittings'],
        formScopeLabel: 'Rod, Bar & Machined Fittings (H02 Half-Hard Temper)',
        sourceStandard: 'ASTM B16/B16M UNS C36000 (H02)',
        condition: 'H02 Half-Hard (12.7 – 25.4 mm diameter/A/F baseline)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B16/B16M Table 2 — Tensile Requirements for C36000 H02 Rod and Bar.',
        notes: 'Minimum tensile strength varies by section size: ≥ 395 MPa (≤ 12.7 mm), ≥ 380 MPa (12.7–25.4 mm), ≥ 345 MPa (25.4–50.8 mm), ≥ 310 MPa (> 50.8 mm).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 380, max: null, unit: 'MPa', notes: '≥ 55 ksi (12.7 – 25.4 mm rod)' },
          { key: 'yield', label: 'Yield Strength (0.5% EUL)', min: 170, max: null, unit: 'MPa', notes: '≥ 25 ksi' },
          { key: 'elongation', label: 'Elongation (in 4×Dia.)', min: 10, max: null, unit: '%', notes: '7% min ≤ 12.7 mm; 10% min 12.7–25.4 mm' },
          { key: 'hardness_hrb', label: 'Rockwell B Hardness (Typical)', min: 60, max: 80, unit: 'HRB', notes: 'Indicative CDA reference' },
        ],
      },
    ],
  },

  'brass-c46400': {
    gradeId: 'brass-c46400',
    status: 'verified',
    sets: [
      {
        id: 'bar-rod-ring',
        appliesToForms: ['round-bar', 'flat-bar', 'hex-bar', 'ring'],
        formScopeLabel: 'Rod, Bar & Forged Rings (H02 Half-Hard Temper)',
        sourceStandard: 'ASTM B21/B21M UNS C46400 (H02)',
        condition: 'H02 Half-Hard (12.7 – 25.4 mm baseline)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B21/B21M Table 2 — Tensile Requirements for C46400 Rod and Bar.',
        notes: 'In soft annealed (O60) temper, ASTM B21 specifies ≥ 370 MPa tensile, ≥ 140 MPa yield, and ≥ 30% elongation.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 415, max: null, unit: 'MPa', notes: '≥ 60 ksi (≤ 25.4 mm); ≥ 400 MPa (25.4–50.8 mm)' },
          { key: 'yield', label: 'Yield Strength (0.5% EUL)', min: 185, max: null, unit: 'MPa', notes: '≥ 27 ksi' },
          { key: 'elongation', label: 'Elongation (in 4×Dia.)', min: 25, max: null, unit: '%' },
          { key: 'hardness_hrb', label: 'Rockwell B Hardness (Typical)', min: 55, max: 80, unit: 'HRB', notes: 'Indicative CDA reference' },
        ],
      },
      {
        id: 'plate',
        appliesToForms: ['plate'],
        formScopeLabel: 'Condenser & Heat Exchanger Plate (As-Hot-Rolled M20)',
        sourceStandard: 'ASTM B171/B171M UNS C46400',
        condition: 'M20 As-Hot-Rolled (≤ 75 mm thick)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B171/B171M Table 2 — Tensile Requirements for C46400 Plate.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 345, max: null, unit: 'MPa', notes: '≥ 50 ksi' },
          { key: 'yield', label: 'Yield Strength (0.5% EUL)', min: 140, max: null, unit: 'MPa', notes: '≥ 20 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 35, max: null, unit: '%' },
        ],
      },
    ],
  },

  /* ========================================================================
     8. COPPER (3 Grades)
     ======================================================================== */
  'copper-c11000': {
    gradeId: 'copper-c11000',
    status: 'verified',
    sets: [
      {
        id: 'bus-bar',
        appliesToForms: ['flat-bar', 'round-bar'],
        formScopeLabel: 'Copper Bus Bar & Rod (H04 Hard / H02 Half-Hard)',
        sourceStandard: 'ASTM B187/B187M UNS C11000',
        condition: 'H04 Hard Temper (Bus Bar ≤ 9.5 mm thick)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B187/B187M Table 2 — Mechanical & Electrical Requirements for C11000 Bus Bar.',
        notes: 'Soft annealed (O60) bus bar specifies 255 MPa max tensile strength and ≥ 25% elongation with ≥ 100% IACS conductivity.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (H04)', min: 260, max: null, unit: 'MPa', notes: '≥ 37.5 ksi (≤ 9.5 mm thick); ≥ 225 MPa for heavier bar' },
          { key: 'elongation', label: 'Elongation (H04, in 4×Dia./50 mm)', min: 10, max: null, unit: '%', notes: '≥ 25% in soft O60 condition' },
          { key: 'conductivity', label: 'Electrical Conductivity (Annealed)', min: 100, max: null, unit: '% IACS', notes: '97.4–98.4% IACS min in hard-drawn tempers' },
        ],
      },
      {
        id: 'sheet-plate-coil',
        appliesToForms: ['plate', 'sheet', 'coil', 'wire'],
        formScopeLabel: 'Sheet, Plate, Strip & Wire (H02 Half-Hard)',
        sourceStandard: 'ASTM B152/B152M UNS C11000 (H02)',
        condition: 'H02 Half-Hard Temper',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B152/B152M Table 2 — Tensile & Hardness Requirements for C11000 H02.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (H02)', min: 255, max: 315, unit: 'MPa', notes: '37 – 46 ksi (205–260 MPa for O60 soft annealed)' },
          { key: 'hardness_hrf', label: 'Rockwell F Hardness (H02)', min: 77, max: 89, unit: 'HRF' },
          { key: 'conductivity', label: 'Electrical Conductivity (Annealed)', min: 100, max: null, unit: '% IACS' },
        ],
      },
    ],
  },

  'copper-c12200': {
    gradeId: 'copper-c12200',
    status: 'verified',
    sets: [
      {
        id: 'pipe-tube',
        appliesToForms: ['pipe', 'tube', 'fittings'],
        formScopeLabel: 'Seamless Copper Pipe & Tube (Annealed O60 vs Drawn H58)',
        sourceStandard: 'ASTM B75/B75M & ASTM B88 UNS C12200',
        condition: 'O60 Annealed / H58 Drawn General Purpose',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B75/B75M Table 2 and ASTM B88 Table 4 for C12200 seamless tube.',
        properties: [
          { key: 'tensile_annealed', label: 'Tensile Strength (O60 Annealed)', min: 205, max: null, unit: 'MPa', notes: '≥ 30 ksi' },
          { key: 'tensile_drawn', label: 'Tensile Strength (H58 Drawn)', min: 250, max: null, unit: 'MPa', notes: '≥ 36 ksi (≥ 310 MPa / 45 ksi for H80 hard drawn)' },
          { key: 'hardness_hrf', label: 'Rockwell F Hardness (O60 Annealed)', min: null, max: 50, unit: 'HRF', notes: 'H58 drawn: ≥ 30 HR30T' },
          { key: 'conductivity', label: 'Electrical Conductivity (Typical)', min: null, max: null, typical: 85, unit: '% IACS', notes: 'Reduced vs ETP due to residual phosphorus' },
        ],
      },
      {
        id: 'sheet-plate-coil',
        appliesToForms: ['sheet', 'plate', 'coil'],
        formScopeLabel: 'Sheet, Plate & Coil (H02 Half-Hard)',
        sourceStandard: 'ASTM B152/B152M UNS C12200 (H02)',
        condition: 'H02 Half-Hard Temper',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B152/B152M Table 2 for C12200.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (H02)', min: 255, max: 315, unit: 'MPa', notes: '37 – 46 ksi' },
          { key: 'hardness_hrf', label: 'Rockwell F Hardness (H02)', min: 77, max: 89, unit: 'HRF' },
        ],
      },
    ],
  },

  'copper-c10100': {
    gradeId: 'copper-c10100',
    status: 'verified',
    sets: [
      {
        id: 'bar-plate-tube',
        appliesToForms: ['round-bar', 'flat-bar', 'plate', 'sheet', 'tube', 'wire'],
        formScopeLabel: 'Plate, Sheet, Bar, Tube & Wire (O60 Soft / H02 Half-Hard)',
        sourceStandard: 'ASTM B152 / B187 / B75 (UNS C10100 — OFE Copper)',
        condition: 'H02 Half-Hard (O60 Annealed noted)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B152/B152M, ASTM B187/B187M, and CDA specification for UNS C10100.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (H02)', min: 255, max: 315, unit: 'MPa', notes: '37 – 46 ksi (205–260 MPa in O60 soft annealed)' },
          { key: 'elongation', label: 'Elongation (O60 Annealed, Typical)', min: null, max: null, typical: 45, unit: '%', notes: 'Indicative CDA reference' },
          { key: 'conductivity', label: 'Electrical Conductivity (Annealed)', min: 101, max: null, unit: '% IACS', notes: 'Minimum per ASTM B170 / B187' },
        ],
      },
    ],
  },

  /* ========================================================================
     9. NICKEL ALLOYS (2 Grades)
     ======================================================================== */
  'nickel-200': {
    gradeId: 'nickel-200',
    status: 'verified',
    sets: [
      {
        id: 'plate-sheet',
        appliesToForms: ['plate', 'sheet'],
        formScopeLabel: 'Plate & Sheet',
        sourceStandard: 'ASTM B162 (UNS N02200)',
        condition: 'Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B162 Table 3 — Mechanical Properties for UNS N02200 Annealed Plate & Sheet.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 380, max: null, unit: 'MPa', notes: '≥ 55 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 105, max: null, unit: 'MPa', notes: '≥ 15 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 40, max: null, unit: '%' },
        ],
      },
      {
        id: 'pipe-tube-bar',
        appliesToForms: ['pipe', 'tube', 'round-bar', 'wire', 'fittings', 'flanges'],
        formScopeLabel: 'Seamless Pipe, Tube, Bar & Piping Components',
        sourceStandard: 'ASTM B161 / B160 / B366 / B564 (UNS N02200)',
        condition: 'Annealed (≤ 127 mm OD pipe/tube)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B161 (pipe/tube) and ASTM B160 (rod/bar) for UNS N02200 annealed condition.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 380, max: null, unit: 'MPa', notes: '≥ 55 ksi (hot-worked bar ≥ 415 MPa / 60 ksi)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 105, max: null, unit: 'MPa', notes: '≥ 15 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 40, max: null, unit: '%', notes: '35% min for > 127 mm OD or hot-worked bar' },
        ],
      },
    ],
  },

  'nickel-201': {
    gradeId: 'nickel-201',
    status: 'verified',
    sets: [
      {
        id: 'plate-sheet-pipe-bar',
        appliesToForms: ['plate', 'sheet', 'pipe', 'tube', 'round-bar', 'fittings', 'flanges'],
        formScopeLabel: 'Plate, Sheet, Pipe, Tube, Bar & Piping Components',
        sourceStandard: 'ASTM B162 / B161 / B160 (UNS N02201)',
        condition: 'Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B162 (plate/sheet), ASTM B161 (pipe/tube), and ASTM B160 (bar) for UNS N02201.',
        notes: 'Slightly lower minimum tensile and yield ceilings than Nickel 200 reflect the 0.02% max carbon limit.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 345, max: null, unit: 'MPa', notes: '≥ 50 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 80, max: null, unit: 'MPa', notes: '≥ 12 ksi (≥ 70 MPa / 10 ksi in B160 bar)' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 40, max: null, unit: '%' },
        ],
      },
    ],
  },

  /* ========================================================================
     10. INCONEL (3 Grades)
     ======================================================================== */
  'inconel-600': {
    gradeId: 'inconel-600',
    status: 'verified',
    sets: [
      {
        id: 'plate-sheet-bar',
        appliesToForms: ['plate', 'sheet', 'round-bar', 'fittings', 'flanges'],
        formScopeLabel: 'Plate, Sheet, Bar, Fittings & Forged Flanges',
        sourceStandard: 'ASTM B168 / B166 / B564 (UNS N06600)',
        condition: 'Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B168 (plate/sheet), ASTM B166 (rod/bar), and ASTM B564 (forgings) for UNS N06600.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 550, max: null, unit: 'MPa', notes: '≥ 80 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 240, max: null, unit: 'MPa', notes: '≥ 35 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 30, max: null, unit: '%' },
        ],
      },
      {
        id: 'pipe-tube',
        appliesToForms: ['pipe', 'tube'],
        formScopeLabel: 'Seamless Pipe & Tube',
        sourceStandard: 'ASTM B167 / B163 (UNS N06600)',
        condition: 'Cold-Worked Annealed (≤ 127 mm OD)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B167 Table 2 for UNS N06600 seamless pipe and tube.',
        notes: 'Hot-worked annealed seamless pipe > 127 mm OD specifies ≥ 515 MPa (75 ksi) tensile and ≥ 170 MPa (25 ksi) yield.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 550, max: null, unit: 'MPa', notes: '≥ 80 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 240, max: null, unit: 'MPa', notes: '≥ 35 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 30, max: null, unit: '%' },
        ],
      },
    ],
  },

  'inconel-625': {
    gradeId: 'inconel-625',
    status: 'verified',
    sets: [
      {
        id: 'plate-sheet',
        appliesToForms: ['plate', 'sheet'],
        formScopeLabel: 'Plate & Sheet (Grade 1 Annealed)',
        sourceStandard: 'ASTM B443 Grade 1 (UNS N06625)',
        condition: 'Grade 1 Annealed (up to 70 mm plate)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B443 Table 3 for UNS N06625 Grade 1 (Annealed); Grade 2 (Solution Annealed) specifies ≥ 690 MPa TS / ≥ 276 MPa YS.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 827, max: null, unit: 'MPa', notes: '≥ 120 ksi (758 MPa / 110 ksi for heavy plate > 70 mm)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 414, max: null, unit: 'MPa', notes: '≥ 60 ksi (379 MPa / 55 ksi for heavy plate > 70 mm)' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 30, max: null, unit: '%' },
        ],
      },
      {
        id: 'pipe-tube',
        appliesToForms: ['pipe', 'tube'],
        formScopeLabel: 'Seamless & Welded Pipe / Tube (Grade 1 Annealed)',
        sourceStandard: 'ASTM B444 / B705 / B704 Grade 1 (UNS N06625)',
        condition: 'Grade 1 Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B444 Table 2 (seamless pipe/tube) for UNS N06625 Grade 1; Grade 2 (Solution Annealed for > 593 °C creep service) is ≥ 690 MPa TS / ≥ 276 MPa YS.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 827, max: null, unit: 'MPa', notes: '≥ 120 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 414, max: null, unit: 'MPa', notes: '≥ 60 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 30, max: null, unit: '%' },
        ],
      },
      {
        id: 'bar-forging',
        appliesToForms: ['round-bar', 'wire', 'fittings', 'flanges', 'ring'],
        formScopeLabel: 'Bar, Forged Flanges, Rings & Fittings (Grade 1)',
        sourceStandard: 'ASTM B446 / B564 / B366 (UNS N06625)',
        condition: 'Grade 1 Annealed (≤ 102 mm dia./section)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B446 (rod/bar) and ASTM B564 (forgings) for UNS N06625 Grade 1.',
        notes: 'For sections > 102 mm up to 254 mm in ASTM B446/B564, minimums step to ≥ 758 MPa (110 ksi) tensile and ≥ 345 MPa (50 ksi) yield.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 827, max: null, unit: 'MPa', notes: '≥ 120 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 414, max: null, unit: 'MPa', notes: '≥ 60 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 4D)', min: 30, max: null, unit: '%' },
        ],
      },
    ],
  },

  'inconel-718': {
    gradeId: 'inconel-718',
    status: 'verified',
    sets: [
      {
        id: 'bar-forging-ring',
        appliesToForms: ['round-bar', 'flanges', 'ring'],
        formScopeLabel: 'Bars, Forged Flanges & Rings (Precipitation Hardened)',
        sourceStandard: 'ASTM B637 (UNS N07718)',
        condition: 'Solution Treated & Precipitation Hardened (Double Aged)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B637 Table 3 — Mechanical Property Requirements for UNS N07718 (aged).',
        notes: 'Oilfield sour-service specifications (API 6A718 / NACE MR0175) specify controlled hardness (typically ≤ 40 HRC) and modified aging cycles.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 1275, max: null, unit: 'MPa', notes: '≥ 185 ksi (1240 MPa / 180 ksi for > 127 mm forgings)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 1034, max: null, unit: 'MPa', notes: '≥ 150 ksi' },
          { key: 'elongation', label: 'Elongation (in 4D)', min: 12, max: null, unit: '%', notes: '10% min for heavy sections > 127 mm' },
          { key: 'reduction_area', label: 'Reduction of Area', min: 15, max: null, unit: '%' },
          { key: 'hardness_hbw', label: 'Brinell Hardness', min: 331, max: null, unit: 'HBW', notes: 'Minimum per ASTM B637 (aged)' },
        ],
      },
      {
        id: 'plate-sheet',
        appliesToForms: ['plate', 'sheet'],
        formScopeLabel: 'Plate & Sheet (Precipitation Hardened)',
        sourceStandard: 'ASTM B670 (UNS N07718)',
        condition: 'Solution Annealed + Aged (Test Capability)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B670 Table 3 for UNS N07718 precipitation-hardened plate and sheet.',
        notes: 'Frequently supplied in the solution-annealed condition (≤ 965 MPa max TS) for forming prior to customer age-hardening.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (Aged)', min: 1240, max: null, unit: 'MPa', notes: '≥ 180 ksi' },
          { key: 'yield', label: 'Yield Strength (Aged, 0.2%)', min: 1034, max: null, unit: 'MPa', notes: '≥ 150 ksi' },
          { key: 'elongation', label: 'Elongation (Aged, 50 mm)', min: 12, max: null, unit: '%' },
        ],
      },
      {
        id: 'pipe-tube',
        appliesToForms: ['pipe', 'tube'],
        formScopeLabel: 'Seamless Pipe & Tube (Precipitation Hardened)',
        sourceStandard: 'ASTM B983 (UNS N07718)',
        condition: 'Precipitation Hardened (Class 120 / 150 per order)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B983 Standard Specification for Precipitation Hardened or Cold Worked Seamless Nickel Alloy Pipe and Tube (UNS N07718).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (Class 120)', min: 1034, max: null, unit: 'MPa', notes: '≥ 150 ksi (higher grades up to ≥ 1240 MPa per class)' },
          { key: 'yield', label: 'Yield Strength (Class 120)', min: 827, max: null, unit: 'MPa', notes: '≥ 120 ksi (oilfield sour-service class; Class 150 ≥ 1034 MPa)' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 20, max: null, unit: '%', notes: 'Per ASTM B983 class' },
        ],
      },
    ],
  },

  /* ========================================================================
     11. HASTELLOY (2 Grades)
     ======================================================================== */
  'hastelloy-c276': {
    gradeId: 'hastelloy-c276',
    status: 'verified',
    sets: [
      {
        id: 'all-forms',
        appliesToForms: ['plate', 'sheet', 'pipe', 'tube', 'round-bar', 'fittings', 'flanges'],
        formScopeLabel: 'Plate, Sheet, Pipe, Tube, Bar, Fittings & Flanges',
        sourceStandard: 'ASTM B575 / B622 / B574 / B564 (UNS N10276)',
        condition: 'Solution Annealed & Rapidly Quenched',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B575 (plate/sheet), ASTM B622 (seamless pipe/tube), ASTM B574 (bar), and ASTM B564 (forgings) for UNS N10276.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 690, max: null, unit: 'MPa', notes: '≥ 100 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 283, max: null, unit: 'MPa', notes: '≥ 41 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 40, max: null, unit: '%' },
          { key: 'hardness_hrb', label: 'Rockwell B Hardness (Typical)', min: null, max: 100, unit: 'HRB', notes: 'ASTM B575 reference ≤ 100 HRB' },
        ],
      },
    ],
  },

  'hastelloy-c22': {
    gradeId: 'hastelloy-c22',
    status: 'verified',
    sets: [
      {
        id: 'all-forms',
        appliesToForms: ['plate', 'sheet', 'pipe', 'tube', 'round-bar', 'fittings', 'flanges'],
        formScopeLabel: 'Plate, Sheet, Pipe, Tube, Bar, Fittings & Flanges',
        sourceStandard: 'ASTM B575 / B622 / B574 / B564 (UNS N06022)',
        condition: 'Solution Annealed & Rapidly Quenched',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B575 (plate/sheet), ASTM B622 (seamless pipe/tube), ASTM B574 (bar), and ASTM B564 (forgings) for UNS N06022.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 690, max: null, unit: 'MPa', notes: '≥ 100 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 310, max: null, unit: 'MPa', notes: '≥ 45 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 45, max: null, unit: '%' },
        ],
      },
    ],
  },

  /* ========================================================================
     12. MONEL (2 Grades)
     ======================================================================== */
  'monel-400': {
    gradeId: 'monel-400',
    status: 'verified',
    sets: [
      {
        id: 'plate-sheet-pipe-tube',
        appliesToForms: ['plate', 'sheet', 'pipe', 'tube', 'fittings'],
        formScopeLabel: 'Plate, Sheet, Pipe, Tube & Wrought Fittings',
        sourceStandard: 'ASTM B127 / B165 / B163 (UNS N04400)',
        condition: 'Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B127 (plate/sheet) and ASTM B165 (seamless pipe/tube ≤ 127 mm OD) for UNS N04400.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 485, max: null, unit: 'MPa', notes: '≥ 70 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 195, max: null, unit: 'MPa', notes: '≥ 28 ksi (≥ 170 MPa / 25 ksi for B165 pipe > 127 mm OD)' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 35, max: null, unit: '%' },
        ],
      },
      {
        id: 'bar-flange',
        appliesToForms: ['round-bar', 'wire', 'flanges'],
        formScopeLabel: 'Bar, Wire & Forged Flanges',
        sourceStandard: 'ASTM B164 / B564 (UNS N04400)',
        condition: 'Annealed (B164 Bar) / As-Forged or Annealed (B564)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B164 (rod/bar annealed) and ASTM B564 (forgings) for UNS N04400.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 485, max: null, unit: 'MPa', notes: '≥ 70 ksi (B164 annealed bar & B564 forging)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 170, max: null, unit: 'MPa', notes: '≥ 25 ksi (B164 annealed bar / B564 forging)' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 35, max: null, unit: '%' },
        ],
      },
    ],
  },

  'monel-k500': {
    gradeId: 'monel-k500',
    status: 'verified',
    sets: [
      {
        id: 'bar-forging',
        appliesToForms: ['round-bar', 'flat-bar', 'hex-bar', 'flanges'],
        formScopeLabel: 'Bar, Rod & Forgings (Age-Hardened)',
        sourceStandard: 'ASTM B865 (UNS N05500)',
        condition: 'Annealed & Age-Hardened (Precipitation Hardened)',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B865 Table 2 — Mechanical Properties for Age-Hardened UNS N05500 Bars & Forgings.',
        notes: 'Hot-finished and age-hardened bars/forgings specify ≥ 965 MPa (140 ksi) tensile and ≥ 690 MPa (100 ksi) yield strength; cold-drawn & aged bars reach ≥ 1000 MPa.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 965, max: null, unit: 'MPa', notes: '≥ 140 ksi (900 MPa / 130 ksi for annealed + aged)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 690, max: null, unit: 'MPa', notes: '≥ 100 ksi (620 MPa / 90 ksi for annealed + aged)' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 4D)', min: 20, max: null, unit: '%' },
          { key: 'hardness_hrc', label: 'Rockwell C Hardness (Aged)', min: 27, max: null, unit: 'HRC', notes: 'Typical 27–35 HRC (NACE MR0175 caps at ≤ 35 HRC)' },
        ],
      },
      {
        id: 'plate-pipe',
        appliesToForms: ['plate', 'pipe'],
        formScopeLabel: 'Plate & Seamless Pipe (BS 3072 / BS 3074 NA18 Age-Hardened)',
        sourceStandard: 'BS 3072 NA18 (Plate) & BS 3074 NA18 (Pipe) / QQ-N-286',
        condition: 'Solution Annealed & Age-Hardened',
        valueType: 'standard_minimum',
        sourceReference: 'BS 3072 NA18, BS 3074 NA18, and Special Metals Alloy K-500 engineering datasheet.',
        notes: 'ASTM B865 covers bars, wire, and forgings; Monel K-500 plates and pipes are commonly ordered against BS 3072/3074 NA18, DIN 17750/17751, or QQ-N-286.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength (Age-Hardened)', min: 895, max: null, unit: 'MPa', notes: '≥ 130 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 620, max: null, unit: 'MPa', notes: '≥ 90 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 20, max: null, unit: '%' },
        ],
      },
    ],
  },

  /* ========================================================================
     13. INCOLOY (2 Grades)
     ======================================================================== */
  'incoloy-800': {
    gradeId: 'incoloy-800',
    status: 'verified',
    sets: [
      {
        id: 'all-forms',
        appliesToForms: ['plate', 'sheet', 'pipe', 'tube', 'round-bar', 'fittings', 'flanges'],
        formScopeLabel: 'Plate, Sheet, Pipe, Tube, Bar & Forgings',
        sourceStandard: 'ASTM B409 / B407 / B408 / B564 (UNS N08800)',
        condition: 'Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B409 (plate/sheet), ASTM B407 (seamless pipe/tube), ASTM B408 (rod/bar), and ASTM B564 (forgings) for UNS N08800.',
        notes: 'High-temperature creep-rupture variants (Incoloy 800H / 800HT, UNS N08810 / N08811) are solution annealed with slightly lower room-temperature yield minimums (170 MPa).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 520, max: null, unit: 'MPa', notes: '≥ 75 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 205, max: null, unit: 'MPa', notes: '≥ 30 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 30, max: null, unit: '%' },
        ],
      },
    ],
  },

  'incoloy-825': {
    gradeId: 'incoloy-825',
    status: 'verified',
    sets: [
      {
        id: 'all-forms',
        appliesToForms: ['plate', 'sheet', 'pipe', 'tube', 'round-bar', 'fittings', 'flanges'],
        formScopeLabel: 'Plate, Sheet, Pipe, Tube, Bar & Forgings',
        sourceStandard: 'ASTM B424 / B423 / B425 / B564 (UNS N08825)',
        condition: 'Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B424 (plate/sheet), ASTM B423 (seamless pipe/tube), ASTM B425 (rod/bar), and ASTM B564 (forgings) for UNS N08825.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 586, max: null, unit: 'MPa', notes: '≥ 85 ksi (517 MPa / 75 ksi for hot-finished seamless pipe per B423)' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 241, max: null, unit: 'MPa', notes: '≥ 35 ksi (172 MPa / 25 ksi for hot-finished pipe)' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 30, max: null, unit: '%' },
        ],
      },
    ],
  },

  /* ========================================================================
     14. TITANIUM (2 Grades)
     ======================================================================== */
  'ti-grade-2': {
    gradeId: 'ti-grade-2',
    status: 'verified',
    sets: [
      {
        id: 'flat-tubular',
        appliesToForms: ['plate', 'sheet', 'pipe', 'tube', 'fittings'],
        formScopeLabel: 'Plate, Sheet, Pipe, Tube & Fittings',
        sourceStandard: 'ASTM B265 / B338 / B861 / B363 Grade 2 (UNS R50400)',
        condition: 'Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B265, ASTM B338, and ASTM B861 tensile requirements for Titanium Grade 2.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 345, max: null, unit: 'MPa', notes: '≥ 50 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 275, max: 450, unit: 'MPa', notes: '40 – 65 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 20, max: null, unit: '%' },
        ],
      },
      {
        id: 'bar-forging-wire',
        appliesToForms: ['round-bar', 'wire', 'flanges'],
        formScopeLabel: 'Bars, Forged Flanges & Wire',
        sourceStandard: 'ASTM B348 / B381 / B863 Grade 2 (UNS R50400)',
        condition: 'Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B348 (bar/billet) and ASTM B381 (forgings) for Titanium Grade 2.',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 345, max: null, unit: 'MPa', notes: '≥ 50 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 275, max: 450, unit: 'MPa', notes: '40 – 65 ksi' },
          { key: 'elongation', label: 'Elongation (in 4D)', min: 20, max: null, unit: '%' },
          { key: 'reduction_area', label: 'Reduction of Area', min: 30, max: null, unit: '%' },
        ],
      },
    ],
  },

  'ti-grade-5': {
    gradeId: 'ti-grade-5',
    status: 'verified',
    sets: [
      {
        id: 'flat-pipe',
        appliesToForms: ['plate', 'sheet', 'pipe'],
        formScopeLabel: 'Plate, Sheet & Seamless Pipe',
        sourceStandard: 'ASTM B265 / B861 Grade 5 (UNS R56400)',
        condition: 'Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B265 (plate/sheet) and ASTM B861 (seamless pipe) for Titanium Grade 5 (Ti-6Al-4V).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 895, max: null, unit: 'MPa', notes: '≥ 130 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 828, max: null, unit: 'MPa', notes: '≥ 120 ksi' },
          { key: 'elongation', label: 'Elongation (in 50 mm / 2 in.)', min: 10, max: null, unit: '%', notes: '8% min for thin sheet < 0.635 mm per ASTM B265' },
        ],
      },
      {
        id: 'bar-forging-ring',
        appliesToForms: ['round-bar', 'flat-bar', 'ring', 'flanges'],
        formScopeLabel: 'Bars, Forged Flanges & Seamless Rings',
        sourceStandard: 'ASTM B348 / B381 Grade 5 (UNS R56400)',
        condition: 'Annealed',
        valueType: 'standard_minimum',
        sourceReference: 'ASTM B348 (bar/billet) and ASTM B381 (forgings) for Titanium Grade 5 (Ti-6Al-4V).',
        properties: [
          { key: 'tensile', label: 'Tensile Strength', min: 895, max: null, unit: 'MPa', notes: '≥ 130 ksi' },
          { key: 'yield', label: 'Yield Strength (0.2% Offset)', min: 828, max: null, unit: 'MPa', notes: '≥ 120 ksi' },
          { key: 'elongation', label: 'Elongation (in 4D)', min: 10, max: null, unit: '%' },
          { key: 'reduction_area', label: 'Reduction of Area', min: 25, max: null, unit: '%', notes: '15% min for heavy sections > 150 mm per ASTM B381' },
        ],
      },
    ],
  },
}
