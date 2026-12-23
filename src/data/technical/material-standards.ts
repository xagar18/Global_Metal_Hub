/**
 * Global Metal Hub — Centralised Applicable Standards Database
 *
 * Clearly distinguishes Material, Product, Dimensional, and Testing/Inspection
 * standards for all 50 catalogued grades, with explicit `appliesToForms` scoping
 * so Level 3 product-form pages display ONLY verified standards applicable to
 * that exact grade × product form combination.
 */

import type {
  CategorizedStandardReference,
  GradeStandardsSpec,
} from '../../types/technical.ts'

/* Shared verified testing & dimensional standards reused by reference */
const STD_EN_10204: CategorizedStandardReference = {
  code: 'EN 10204 (3.1 / 3.2)',
  organization: 'CEN (EN)',
  category: 'testing',
  title: 'Metallic products — Types of inspection documents (Mill Test Certificates)',
}

const STD_ASTM_A262: CategorizedStandardReference = {
  code: 'ASTM A262',
  organization: 'ASTM',
  category: 'testing',
  title: 'Detecting Susceptibility to Intergranular Attack in Austenitic Stainless Steels',
}

const STD_ASTM_G48: CategorizedStandardReference = {
  code: 'ASTM G48',
  organization: 'ASTM',
  category: 'testing',
  title: 'Pitting and Crevice Corrosion Resistance of Stainless Steels and Related Alloys (Ferric Chloride)',
}

const STD_ASTM_E562: CategorizedStandardReference = {
  code: 'ASTM E562 / A923',
  organization: 'ASTM',
  category: 'testing',
  title: 'Ferrite-Austenite Phase Balance & Detecting Detrimental Intermetallic Phases in Duplex Steels',
}

const STD_ASTM_A370: CategorizedStandardReference = {
  code: 'ASTM A370',
  organization: 'ASTM',
  category: 'testing',
  title: 'Mechanical Testing of Steel Products (Tensile, Bend, Hardness & Impact)',
}

const STD_ASTM_E8: CategorizedStandardReference = {
  code: 'ASTM E8/E8M',
  organization: 'ASTM',
  category: 'testing',
  title: 'Tension Testing of Metallic Materials',
}

const STD_ASTM_B557: CategorizedStandardReference = {
  code: 'ASTM B557',
  organization: 'ASTM',
  category: 'testing',
  title: 'Tension Testing Wrought and Cast Aluminum- and Magnesium-Alloy Products',
}

const STD_ASME_B36_19M: CategorizedStandardReference = {
  code: 'ASME B36.19M',
  organization: 'ASME',
  category: 'dimensional',
  title: 'Stainless Steel Pipe Dimensions & Schedules (5S, 10S, 40S, 80S)',
  appliesToForms: ['pipe'],
}

const STD_ASME_B36_10M: CategorizedStandardReference = {
  code: 'ASME B36.10M',
  organization: 'ASME',
  category: 'dimensional',
  title: 'Welded and Seamless Wrought Steel Pipe Dimensions & Schedules',
  appliesToForms: ['pipe'],
}

const STD_ASME_B16_9: CategorizedStandardReference = {
  code: 'ASME B16.9 / B16.11',
  organization: 'ASME',
  category: 'dimensional',
  title: 'Factory-Made Wrought Buttwelding Fittings (B16.9) & Forged Socket-Weld/Threaded Fittings (B16.11)',
  appliesToForms: ['fittings'],
}

const STD_ASME_B16_5: CategorizedStandardReference = {
  code: 'ASME B16.5 / B16.47',
  organization: 'ASME',
  category: 'dimensional',
  title: 'Pipe Flanges and Flanged Fittings (NPS 1/2–24 under B16.5; NPS 26–60 under B16.47)',
  appliesToForms: ['flanges'],
}

const STD_ASTM_A480: CategorizedStandardReference = {
  code: 'ASTM A480/A480M',
  organization: 'ASTM',
  category: 'dimensional',
  title: 'General Requirements for Flat-Rolled Stainless and Heat-Resisting Steel Plate, Sheet, and Strip',
  appliesToForms: ['plate', 'sheet', 'coil', 'circle'],
}

const STD_ASTM_A484: CategorizedStandardReference = {
  code: 'ASTM A484/A484M',
  organization: 'ASTM',
  category: 'dimensional',
  title: 'General Requirements for Stainless Steel Bars, Billets, and Forgings',
  appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'hex-bar', 'ring', 'structural-sections'],
}

const STD_ASTM_A999: CategorizedStandardReference = {
  code: 'ASTM A999/A999M',
  organization: 'ASTM',
  category: 'dimensional',
  title: 'General Requirements for Alloy and Stainless Steel Pipe',
  appliesToForms: ['pipe'],
}

const STD_ASTM_A1016: CategorizedStandardReference = {
  code: 'ASTM A1016/A1016M',
  organization: 'ASTM',
  category: 'dimensional',
  title: 'General Requirements for Ferritic Alloy Steel, Austenitic Alloy Steel, and Stainless Steel Tubes',
  appliesToForms: ['tube'],
}

function buildAusteniticStandards(opts: {
  uns: string
  enNumber: string
  jisCode?: string
  fGrade: string
  wpGrade: string
  includeG48?: boolean
  includeStructural?: boolean
  includeWire?: boolean
  includeCircle?: boolean
  includeRing?: boolean
}): readonly CategorizedStandardReference[] {
  const list: CategorizedStandardReference[] = [
    {
      code: `ASTM A240/A240M (${opts.uns})`,
      organization: 'ASTM / ASME SA-240',
      category: 'material',
      title: 'Chromium and Chromium-Nickel Stainless Steel Plate, Sheet, and Strip for Pressure Vessels and General Applications',
      appliesToForms: ['plate', 'sheet', 'coil', ...(opts.includeCircle ? ['circle'] : [])],
    },
    {
      code: `EN 10088-2 / EN 10088-3 (${opts.enNumber})`,
      organization: 'CEN (EN)',
      category: 'material',
      title: 'Stainless steels — Technical delivery conditions for sheet/plate/strip and semi-finished products/bars',
    },
    ...(opts.jisCode
      ? [
          {
            code: `JIS G4304 / G4305 (${opts.jisCode})`,
            organization: 'JIS',
            category: 'material' as const,
            title: 'Hot-rolled and cold-rolled stainless steel plate, sheet, and strip',
            appliesToForms: ['plate', 'sheet', 'coil'],
          },
        ]
      : []),
    {
      code: `ASTM A312/A312M (${opts.uns})`,
      organization: 'ASTM / ASME SA-312',
      category: 'product',
      title: 'Seamless, Welded, and Heavily Cold Worked Austenitic Stainless Steel Pipes',
      appliesToForms: ['pipe'],
    },
    {
      code: `ASTM A213 / A269 / A249 (${opts.uns})`,
      organization: 'ASTM / ASME',
      category: 'product',
      title: 'Seamless Boiler/Heat-Exchanger (A213), General Service (A269), and Welded Heat-Exchanger (A249) Austenitic Stainless Steel Tubing',
      appliesToForms: ['tube'],
    },
    {
      code: `ASTM A276 / A479 (${opts.uns})`,
      organization: 'ASTM / ASME SA-479',
      category: 'product',
      title: 'Stainless Steel Bars and Shapes for General (A276) and Boiler/Pressure Vessel (A479) Service',
      appliesToForms: [
        'round-bar',
        'flat-bar',
        'square-bar',
        'hex-bar',
        ...(opts.includeStructural ? ['structural-sections'] : []),
      ],
    },
    ...(opts.includeWire
      ? [
          {
            code: `ASTM A580/A580M (${opts.uns})`,
            organization: 'ASTM',
            category: 'product' as const,
            title: 'Stainless Steel Wire',
            appliesToForms: ['wire'],
          },
        ]
      : []),
    {
      code: `ASTM A403/A403M (${opts.wpGrade})`,
      organization: 'ASTM / ASME SA-403',
      category: 'product',
      title: 'Wrought Austenitic Stainless Steel Piping Fittings (Butt-Weld)',
      appliesToForms: ['fittings'],
    },
    {
      code: `ASTM A182/A182M (${opts.fGrade})`,
      organization: 'ASTM / ASME SA-182',
      category: 'product',
      title: 'Forged or Rolled Alloy and Stainless Steel Pipe Flanges, Forged Fittings, and Valves',
      appliesToForms: ['flanges', 'fittings', ...(opts.includeRing ? ['ring'] : [])],
    },
    STD_ASME_B36_19M,
    STD_ASTM_A999,
    STD_ASTM_A1016,
    STD_ASTM_A480,
    STD_ASTM_A484,
    STD_ASME_B16_9,
    STD_ASME_B16_5,
    STD_ASTM_A370,
    STD_ASTM_A262,
    ...(opts.includeG48 ? [STD_ASTM_G48] : []),
    STD_EN_10204,
  ]

  return list
}

export const MATERIAL_STANDARDS: Readonly<Record<string, GradeStandardsSpec>> = {
  /* ========================================================================
     1. STAINLESS STEEL (10 Grades)
     ======================================================================== */
  'ss-304': {
    gradeId: 'ss-304',
    unsNumber: 'UNS S30400',
    standards: [
      ...buildAusteniticStandards({
        uns: 'UNS S30400',
        enNumber: '1.4301',
        jisCode: 'SUS 304',
        fGrade: 'Grade F304',
        wpGrade: 'Grade WP304',
        includeStructural: true,
        includeWire: true,
        includeCircle: true,
        includeRing: true,
      }),
      {
        code: 'ASTM A554',
        organization: 'ASTM',
        category: 'product',
        title: 'Welded Stainless Steel Mechanical Tubing (Round, Square & Rectangular)',
        appliesToForms: ['tube'],
      },
    ],
  },

  'ss-304l': {
    gradeId: 'ss-304l',
    unsNumber: 'UNS S30403',
    standards: buildAusteniticStandards({
      uns: 'UNS S30403',
      enNumber: '1.4307',
      jisCode: 'SUS 304L',
      fGrade: 'Grade F304L',
      wpGrade: 'Grade WP304L',
    }),
  },

  'ss-316': {
    gradeId: 'ss-316',
    unsNumber: 'UNS S31600',
    standards: buildAusteniticStandards({
      uns: 'UNS S31600',
      enNumber: '1.4401',
      jisCode: 'SUS 316',
      fGrade: 'Grade F316',
      wpGrade: 'Grade WP316',
      includeWire: true,
      includeRing: true,
    }),
  },

  'ss-316l': {
    gradeId: 'ss-316l',
    unsNumber: 'UNS S31603',
    standards: [
      ...buildAusteniticStandards({
        uns: 'UNS S31603',
        enNumber: '1.4404',
        jisCode: 'SUS 316L',
        fGrade: 'Grade F316L',
        wpGrade: 'Grade WP316L',
        includeWire: true,
        includeCircle: true,
        includeRing: true,
      }),
      {
        code: 'ASTM A270',
        organization: 'ASTM',
        category: 'product',
        title: 'Seamless and Welded Austenitic Stainless Steel Sanitary Tubing (on enquiry)',
        appliesToForms: ['tube'],
      },
    ],
  },

  'ss-321': {
    gradeId: 'ss-321',
    unsNumber: 'UNS S32100',
    standards: buildAusteniticStandards({
      uns: 'UNS S32100',
      enNumber: '1.4541',
      jisCode: 'SUS 321',
      fGrade: 'Grade F321',
      wpGrade: 'Grade WP321',
    }),
  },

  'ss-347': {
    gradeId: 'ss-347',
    unsNumber: 'UNS S34700',
    standards: buildAusteniticStandards({
      uns: 'UNS S34700',
      enNumber: '1.4550',
      jisCode: 'SUS 347',
      fGrade: 'Grade F347',
      wpGrade: 'Grade WP347',
    }),
  },

  'ss-310s': {
    gradeId: 'ss-310s',
    unsNumber: 'UNS S31008',
    standards: buildAusteniticStandards({
      uns: 'UNS S31008',
      enNumber: '1.4845',
      jisCode: 'SUS 310S',
      fGrade: 'Grade F310',
      wpGrade: 'Grade WP310S',
    }),
  },

  'ss-317l': {
    gradeId: 'ss-317l',
    unsNumber: 'UNS S31703',
    standards: buildAusteniticStandards({
      uns: 'UNS S31703',
      enNumber: '1.4438',
      jisCode: 'SUS 317L',
      fGrade: 'Grade F317L',
      wpGrade: 'Grade WP317L',
      includeG48: true,
    }),
  },

  'ss-904l': {
    gradeId: 'ss-904l',
    unsNumber: 'UNS N08904',
    standards: [
      {
        code: 'ASTM A240/A240M & ASTM B625 (UNS N08904)',
        organization: 'ASTM / ASME',
        category: 'material',
        title: 'Plate, Sheet, and Strip in Super-Austenitic UNS N08904',
        appliesToForms: ['plate', 'sheet'],
      },
      {
        code: 'EN 10088-2 / EN 10088-3 (1.4539)',
        organization: 'CEN (EN)',
        category: 'material',
        title: 'European Technical Delivery Conditions for X1NiCrMoCu25-20-5 (1.4539)',
      },
      {
        code: 'ASTM B677 / B673 (UNS N08904)',
        organization: 'ASTM / ASME SB-677',
        category: 'product',
        title: 'Seamless (B677) and Welded (B673) UNS N08904 Pipe and Tube',
        appliesToForms: ['pipe'],
      },
      {
        code: 'ASTM B677 / B674 (UNS N08904)',
        organization: 'ASTM / ASME',
        category: 'product',
        title: 'Seamless (B677) and Welded (B674) UNS N08904 Heat-Exchanger and Process Tube',
        appliesToForms: ['tube'],
      },
      {
        code: 'ASTM B649 / A479 (UNS N08904)',
        organization: 'ASTM',
        category: 'product',
        title: 'Ni-Fe-Cr-Mo-Cu Low-Carbon Alloy (UNS N08904) Bar and Wire',
        appliesToForms: ['round-bar'],
      },
      {
        code: 'ASTM B366 (WPN08904)',
        organization: 'ASTM / ASME SB-366',
        category: 'product',
        title: 'Factory-Made Wrought Nickel Alloy Fittings (UNS N08904)',
        appliesToForms: ['fittings'],
      },
      {
        code: 'ASTM A182 (F904L) / ASTM B564',
        organization: 'ASTM / ASME',
        category: 'product',
        title: 'Forged Pipe Flanges and Fittings in UNS N08904',
        appliesToForms: ['flanges', 'fittings'],
      },
      STD_ASME_B36_19M,
      STD_ASTM_A480,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_G48,
      STD_ASTM_A262,
      STD_EN_10204,
    ],
  },

  'ss-254-smo': {
    gradeId: 'ss-254-smo',
    unsNumber: 'UNS S31254',
    standards: buildAusteniticStandards({
      uns: 'UNS S31254',
      enNumber: '1.4547',
      fGrade: 'Grade F44',
      wpGrade: 'Grade WPS31254',
      includeG48: true,
    }),
  },

  /* ========================================================================
     2. DUPLEX & 3. SUPER DUPLEX STEEL (4 Grades)
     ======================================================================== */
  'duplex-s31803': {
    gradeId: 'duplex-s31803',
    unsNumber: 'UNS S31803',
    standards: [
      {
        code: 'ASTM A240/A240M (UNS S31803)',
        organization: 'ASTM / ASME SA-240',
        category: 'material',
        title: 'Duplex Stainless Steel Plate, Sheet, and Strip for Pressure Vessels',
        appliesToForms: ['plate', 'sheet'],
      },
      {
        code: 'EN 10088-2 / EN 10088-3 (1.4462)',
        organization: 'CEN (EN)',
        category: 'material',
        title: 'Ferritic-Austenitic Stainless Steel X2CrNiMoN22-5-3 (1.4462)',
      },
      {
        code: 'ASTM A790/A790M (UNS S31803)',
        organization: 'ASTM / ASME SA-790',
        category: 'product',
        title: 'Seamless and Welded Ferritic/Austenitic Stainless Steel Pipe',
        appliesToForms: ['pipe'],
      },
      {
        code: 'ASTM A789/A789M (UNS S31803)',
        organization: 'ASTM / ASME SA-789',
        category: 'product',
        title: 'Seamless and Welded Ferritic/Austenitic Stainless Steel Tubing for General Service',
        appliesToForms: ['tube'],
      },
      {
        code: 'ASTM A276 / A479 (UNS S31803)',
        organization: 'ASTM / ASME SA-479',
        category: 'product',
        title: 'Duplex Stainless Steel Bars and Shapes',
        appliesToForms: ['round-bar'],
      },
      {
        code: 'ASTM A815/A815M (UNS S31803)',
        organization: 'ASTM / ASME SA-815',
        category: 'product',
        title: 'Wrought Ferritic/Austenitic Stainless Steel Piping Fittings',
        appliesToForms: ['fittings'],
      },
      {
        code: 'ASTM A182/A182M (Grade F51)',
        organization: 'ASTM / ASME SA-182',
        category: 'product',
        title: 'Forged or Rolled Duplex Stainless Steel Pipe Flanges and Forged Fittings',
        appliesToForms: ['flanges', 'fittings'],
      },
      STD_ASME_B36_19M,
      STD_ASTM_A480,
      STD_ASTM_A484,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_E562,
      STD_ASTM_G48,
      STD_EN_10204,
    ],
  },

  'duplex-s32205': {
    gradeId: 'duplex-s32205',
    unsNumber: 'UNS S32205',
    standards: [
      {
        code: 'ASTM A240/A240M (UNS S32205)',
        organization: 'ASTM / ASME SA-240',
        category: 'material',
        title: 'Duplex Stainless Steel Plate, Sheet, and Strip (Tightened 2205 Chemistry)',
        appliesToForms: ['plate', 'sheet'],
      },
      {
        code: 'EN 10088-2 / EN 10088-3 (1.4462)',
        organization: 'CEN (EN)',
        category: 'material',
        title: 'Ferritic-Austenitic Stainless Steel X2CrNiMoN22-5-3 (1.4462)',
      },
      {
        code: 'ASTM A790/A790M (UNS S32205)',
        organization: 'ASTM / ASME SA-790',
        category: 'product',
        title: 'Seamless and Welded Ferritic/Austenitic Stainless Steel Pipe',
        appliesToForms: ['pipe'],
      },
      {
        code: 'ASTM A789/A789M (UNS S32205)',
        organization: 'ASTM / ASME SA-789',
        category: 'product',
        title: 'Seamless and Welded Ferritic/Austenitic Stainless Steel Tubing',
        appliesToForms: ['tube'],
      },
      {
        code: 'ASTM A276 / A479 (UNS S32205)',
        organization: 'ASTM / ASME SA-479',
        category: 'product',
        title: 'Duplex Stainless Steel Bars and Shapes',
        appliesToForms: ['round-bar', 'flat-bar'],
      },
      {
        code: 'ASTM A815/A815M (UNS S32205)',
        organization: 'ASTM / ASME SA-815',
        category: 'product',
        title: 'Wrought Ferritic/Austenitic Stainless Steel Piping Fittings',
        appliesToForms: ['fittings'],
      },
      {
        code: 'ASTM A182/A182M (Grade F60)',
        organization: 'ASTM / ASME SA-182',
        category: 'product',
        title: 'Forged or Rolled Duplex Stainless Steel Flanges, Rings, and Forged Fittings',
        appliesToForms: ['flanges', 'fittings', 'ring'],
      },
      STD_ASME_B36_19M,
      STD_ASTM_A480,
      STD_ASTM_A484,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_E562,
      STD_ASTM_G48,
      {
        code: 'NACE MR0175 / ISO 15156',
        organization: 'AMPP / ISO',
        category: 'testing',
        title: 'Sour-Service Qualification Framework (when explicitly ordered for H₂S service)',
      },
      STD_EN_10204,
    ],
  },

  'super-duplex-s32750': {
    gradeId: 'super-duplex-s32750',
    unsNumber: 'UNS S32750',
    standards: [
      {
        code: 'ASTM A240/A240M (UNS S32750)',
        organization: 'ASTM / ASME SA-240',
        category: 'material',
        title: 'Super Duplex Stainless Steel Plate for Pressure Vessels and Corrosive Service',
        appliesToForms: ['plate'],
      },
      {
        code: 'EN 10088-2 / EN 10088-3 (1.4410)',
        organization: 'CEN (EN)',
        category: 'material',
        title: 'Super Duplex Stainless Steel X2CrNiMoN25-7-4 (1.4410)',
      },
      {
        code: 'ASTM A790/A790M (UNS S32750)',
        organization: 'ASTM / ASME SA-790',
        category: 'product',
        title: 'Seamless and Welded Super Duplex Stainless Steel Pipe',
        appliesToForms: ['pipe'],
      },
      {
        code: 'ASTM A789/A789M (UNS S32750)',
        organization: 'ASTM / ASME SA-789',
        category: 'product',
        title: 'Seamless and Welded Super Duplex Heat-Exchanger and Process Tubing',
        appliesToForms: ['tube'],
      },
      {
        code: 'ASTM A479/A479M (UNS S32750)',
        organization: 'ASTM / ASME SA-479',
        category: 'product',
        title: 'Super Duplex Stainless Steel Bars for Boilers and Pressure Vessels',
        appliesToForms: ['round-bar'],
      },
      {
        code: 'ASTM A815/A815M (UNS S32750)',
        organization: 'ASTM / ASME SA-815',
        category: 'product',
        title: 'Wrought Super Duplex Stainless Steel Butt-Weld Fittings',
        appliesToForms: ['fittings'],
      },
      {
        code: 'ASTM A182/A182M (Grade F53)',
        organization: 'ASTM / ASME SA-182',
        category: 'product',
        title: 'Forged Super Duplex Pipe Flanges, Rings, and Forged Fittings',
        appliesToForms: ['flanges', 'fittings', 'ring'],
      },
      STD_ASME_B36_19M,
      STD_ASTM_A480,
      STD_ASTM_A484,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_G48,
      STD_ASTM_E562,
      {
        code: 'NORSOK M-630 / NACE MR0175',
        organization: 'Standards Norway / AMPP',
        category: 'testing',
        title: 'Offshore Material Datasheet & Sour-Service Qualification (when specified on PO)',
      },
      STD_EN_10204,
    ],
  },

  'super-duplex-s32760': {
    gradeId: 'super-duplex-s32760',
    unsNumber: 'UNS S32760',
    standards: [
      {
        code: 'ASTM A240/A240M (UNS S32760)',
        organization: 'ASTM / ASME SA-240',
        category: 'material',
        title: 'Super Duplex Stainless Steel Plate (Cu & W Alloyed, PREN ≥ 40)',
        appliesToForms: ['plate'],
      },
      {
        code: 'EN 10088-2 / EN 10088-3 (1.4501)',
        organization: 'CEN (EN)',
        category: 'material',
        title: 'Super Duplex Stainless Steel X2CrNiMoCuWN25-7-4 (1.4501)',
      },
      {
        code: 'ASTM A790/A790M (UNS S32760)',
        organization: 'ASTM / ASME SA-790',
        category: 'product',
        title: 'Seamless and Welded Super Duplex Stainless Steel Pipe',
        appliesToForms: ['pipe'],
      },
      {
        code: 'ASTM A789/A789M (UNS S32760)',
        organization: 'ASTM / ASME SA-789',
        category: 'product',
        title: 'Seamless and Welded Super Duplex Stainless Steel Tubing',
        appliesToForms: ['tube'],
      },
      {
        code: 'ASTM A479/A479M (UNS S32760)',
        organization: 'ASTM / ASME SA-479',
        category: 'product',
        title: 'Super Duplex Stainless Steel Bars and Shapes',
        appliesToForms: ['round-bar'],
      },
      {
        code: 'ASTM A815/A815M (UNS S32760)',
        organization: 'ASTM / ASME SA-815',
        category: 'product',
        title: 'Wrought Super Duplex Piping Fittings',
        appliesToForms: ['fittings'],
      },
      {
        code: 'ASTM A182/A182M (Grade F55)',
        organization: 'ASTM / ASME SA-182',
        category: 'product',
        title: 'Forged Super Duplex Pipe Flanges and Forged Fittings',
        appliesToForms: ['flanges', 'fittings'],
      },
      STD_ASME_B36_19M,
      STD_ASTM_A480,
      STD_ASTM_A484,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_G48,
      STD_ASTM_E562,
      STD_EN_10204,
    ],
  },

  /* ========================================================================
     4. CARBON STEEL (4 Grades)
     ======================================================================== */
  'cs-a106-b': {
    gradeId: 'cs-a106-b',
    unsNumber: 'UNS K03006',
    standards: [
      {
        code: 'ASTM A106/A106M Grade B (ASME SA-106 Gr. B)',
        organization: 'ASTM / ASME',
        category: 'product',
        title: 'Seamless Carbon Steel Pipe for High-Temperature Service',
        appliesToForms: ['pipe'],
      },
      {
        code: 'ASTM A179 / A192 / A210 Gr. A-1',
        organization: 'ASTM / ASME',
        category: 'product',
        title: 'Companion Seamless Carbon Steel Boiler & Heat-Exchanger Tube Specifications (confirmed per order)',
        appliesToForms: ['tube'],
      },
      {
        code: 'ASTM A234/A234M Grade WPB',
        organization: 'ASTM / ASME SA-234',
        category: 'product',
        title: 'Mating Wrought Carbon Steel Butt-Weld Fittings for A106 Gr. B Piping Systems',
        appliesToForms: ['fittings'],
      },
      {
        code: 'ASTM A105/A105M',
        organization: 'ASTM / ASME SA-105',
        category: 'product',
        title: 'Mating Carbon Steel Forgings for Pipe Flanges and Socket-Weld/Threaded Fittings',
        appliesToForms: ['flanges', 'fittings'],
      },
      {
        code: 'ASTM A530/A530M',
        organization: 'ASTM',
        category: 'dimensional',
        title: 'General Requirements for Specialized Carbon and Alloy Steel Pipe',
        appliesToForms: ['pipe'],
      },
      STD_ASME_B36_10M,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_A370,
      STD_EN_10204,
    ],
  },

  'cs-api-5l-b': {
    gradeId: 'cs-api-5l-b',
    standards: [
      {
        code: 'API 5L / ISO 3183 Grade B (L245) — PSL1 & PSL2',
        organization: 'API / ISO',
        category: 'product',
        title: 'Specification for Line Pipe (Seamless & Welded Hydrocarbon Transmission)',
        appliesToForms: ['pipe'],
      },
      {
        code: 'ASTM A234/A234M Grade WPB',
        organization: 'ASTM / ASME SA-234',
        category: 'product',
        title: 'Mating Wrought Carbon Steel Butt-Weld Fittings for Grade B Line Pipe Systems',
        appliesToForms: ['fittings'],
      },
      {
        code: 'ASTM A105/A105M',
        organization: 'ASTM / ASME SA-105',
        category: 'product',
        title: 'Mating Forged Carbon Steel Pipe Flanges for Line Pipe Assemblies',
        appliesToForms: ['flanges'],
      },
      STD_ASME_B36_10M,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      {
        code: 'API 5L Hydrostatic, NDT & PSL2 CVN Requirements',
        organization: 'API',
        category: 'testing',
        title: 'Hydrostatic Pressure Test, Ultrasonic/Radiographic NDT, and PSL2 Charpy V-Notch Impact Testing',
        appliesToForms: ['pipe'],
      },
      STD_EN_10204,
    ],
  },

  'cs-a516-70': {
    gradeId: 'cs-a516-70',
    unsNumber: 'UNS K02700',
    standards: [
      {
        code: 'ASTM A516/A516M Grade 70 (ASME SA-516 Gr. 70)',
        organization: 'ASTM / ASME',
        category: 'material',
        title: 'Pressure Vessel Plates, Carbon Steel, for Moderate- and Lower-Temperature Service',
        appliesToForms: ['plate', 'circle', 'ring'],
      },
      {
        code: 'ASTM A20/A20M',
        organization: 'ASTM / ASME SA-20',
        category: 'dimensional',
        title: 'General Requirements for Steel Plates for Pressure Vessels (Tolerances, Normalization & Testing)',
        appliesToForms: ['plate', 'circle', 'ring'],
      },
      {
        code: 'ASTM A578/A578M / A435',
        organization: 'ASTM',
        category: 'testing',
        title: 'Straight-Beam Ultrasonic Examination of Rolled Steel Plates for Special Applications (on enquiry)',
        appliesToForms: ['plate', 'circle', 'ring'],
      },
      {
        code: 'NACE TM0284 (HIC Testing)',
        organization: 'AMPP / NACE',
        category: 'testing',
        title: 'Evaluation of Pipeline and Pressure Vessel Steels for Resistance to Hydrogen-Induced Cracking (when ordered)',
        appliesToForms: ['plate'],
      },
      STD_ASTM_A370,
      STD_EN_10204,
    ],
  },

  'cs-a36': {
    gradeId: 'cs-a36',
    unsNumber: 'UNS K02600',
    standards: [
      {
        code: 'ASTM A36/A36M',
        organization: 'ASTM',
        category: 'material',
        title: 'Standard Specification for Carbon Structural Steel (Plates, Shapes, and Bars)',
        appliesToForms: ['plate', 'sheet', 'round-bar', 'flat-bar', 'square-bar', 'structural-sections'],
      },
      {
        code: 'ASTM A6/A6M',
        organization: 'ASTM',
        category: 'dimensional',
        title: 'General Requirements for Rolled Structural Steel Bars, Plates, Shapes, and Sheet Piling',
        appliesToForms: ['plate', 'round-bar', 'flat-bar', 'square-bar', 'structural-sections'],
      },
      {
        code: 'ASTM A568/A568M',
        organization: 'ASTM',
        category: 'dimensional',
        title: 'General Requirements for Steel, Sheet, Carbon, Structural, and High-Strength, Low-Alloy',
        appliesToForms: ['sheet'],
      },
      STD_ASTM_A370,
      STD_EN_10204,
    ],
  },

  /* ========================================================================
     5. ALLOY STEEL (4 Grades)
     ======================================================================== */
  'as-p11': {
    gradeId: 'as-p11',
    unsNumber: 'UNS K11597',
    standards: [
      {
        code: 'ASTM A335/A335M Grade P11 (ASME SA-335 P11)',
        organization: 'ASTM / ASME',
        category: 'product',
        title: 'Seamless Ferritic Alloy-Steel Pipe for High-Temperature Service (1¼Cr–½Mo)',
        appliesToForms: ['pipe'],
      },
      {
        code: 'ASTM A213/A213M Grade T11 (ASME SA-213 T11)',
        organization: 'ASTM / ASME',
        category: 'product',
        title: 'Seamless Ferritic Alloy-Steel Boiler, Superheater, and Heat-Exchanger Tubes',
        appliesToForms: ['tube'],
      },
      {
        code: 'ASTM A234/A234M Grade WP11',
        organization: 'ASTM / ASME SA-234',
        category: 'product',
        title: 'Wrought Alloy Steel Butt-Weld Fittings (1¼Cr–½Mo)',
        appliesToForms: ['fittings'],
      },
      {
        code: 'ASTM A182/A182M Grade F11 (Class 1 / 2 / 3)',
        organization: 'ASTM / ASME SA-182',
        category: 'product',
        title: 'Forged Alloy Steel Pipe Flanges and Forged Fittings for High-Temperature Service',
        appliesToForms: ['flanges', 'fittings'],
      },
      STD_ASME_B36_10M,
      STD_ASTM_A999,
      STD_ASTM_A1016,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_A370,
      STD_EN_10204,
    ],
  },

  'as-p22': {
    gradeId: 'as-p22',
    unsNumber: 'UNS K21590',
    standards: [
      {
        code: 'ASTM A335/A335M Grade P22 (ASME SA-335 P22)',
        organization: 'ASTM / ASME',
        category: 'product',
        title: 'Seamless Ferritic Alloy-Steel Pipe for High-Temperature Service (2¼Cr–1Mo)',
        appliesToForms: ['pipe'],
      },
      {
        code: 'ASTM A213/A213M Grade T22 (ASME SA-213 T22)',
        organization: 'ASTM / ASME',
        category: 'product',
        title: 'Seamless Ferritic Alloy-Steel Boiler, Superheater, and Heat-Exchanger Tubes',
        appliesToForms: ['tube'],
      },
      {
        code: 'ASTM A234/A234M Grade WP22',
        organization: 'ASTM / ASME SA-234',
        category: 'product',
        title: 'Wrought Alloy Steel Butt-Weld Fittings (2¼Cr–1Mo)',
        appliesToForms: ['fittings'],
      },
      {
        code: 'ASTM A182/A182M Grade F22 (Class 1 / 3)',
        organization: 'ASTM / ASME SA-182',
        category: 'product',
        title: 'Forged Alloy Steel Pipe Flanges and Forged Fittings for High-Temperature Service',
        appliesToForms: ['flanges', 'fittings'],
      },
      STD_ASME_B36_10M,
      STD_ASTM_A999,
      STD_ASTM_A1016,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_A370,
      STD_EN_10204,
    ],
  },

  'as-4140': {
    gradeId: 'as-4140',
    unsNumber: 'UNS G41400',
    standards: [
      {
        code: 'ASTM A29/A29M (Grade 4140)',
        organization: 'ASTM',
        category: 'material',
        title: 'General Requirements for Steel Bars, Carbon and Alloy, Hot-Wrought',
        appliesToForms: ['round-bar', 'flat-bar', 'hex-bar'],
      },
      {
        code: 'EN 10083-3 (42CrMo4 / 1.7225)',
        organization: 'CEN (EN)',
        category: 'material',
        title: 'Steels for Quenching and Tempering — Technical Delivery Conditions for Alloy Steels',
      },
      {
        code: 'ASTM A322 / A331 / A434 (Grade 4140)',
        organization: 'ASTM',
        category: 'product',
        title: 'Hot-Wrought (A322), Cold-Finished (A331), and Quenched & Tempered (A434) Alloy Steel Bars',
        appliesToForms: ['round-bar', 'flat-bar', 'hex-bar'],
      },
      {
        code: 'ASTM A829/A829M (Grade 4140)',
        organization: 'ASTM',
        category: 'product',
        title: 'Alloy Structural Steel Plates (4140 Chemistry)',
        appliesToForms: ['plate'],
      },
      {
        code: 'ASTM A668/A668M (Alloy Forgings)',
        organization: 'ASTM',
        category: 'product',
        title: 'Steel Forgings, Carbon and Alloy, for General Industrial Use (Forged Rings)',
        appliesToForms: ['ring'],
      },
      STD_ASTM_A370,
      {
        code: 'ASTM A388/A388M',
        organization: 'ASTM',
        category: 'testing',
        title: 'Ultrasonic Examination of Steel Forgings and Large-Diameter Bars (on enquiry)',
        appliesToForms: ['round-bar', 'ring'],
      },
      STD_EN_10204,
    ],
  },

  'as-4340': {
    gradeId: 'as-4340',
    unsNumber: 'UNS G43400',
    standards: [
      {
        code: 'ASTM A29/A29M (Grade 4340)',
        organization: 'ASTM',
        category: 'material',
        title: 'General Requirements for Steel Bars, Carbon and Alloy, Hot-Wrought',
        appliesToForms: ['round-bar', 'flat-bar'],
      },
      {
        code: 'EN 10083-3 (34CrNiMo6 / 1.6582 — Closest EN)',
        organization: 'CEN (EN)',
        category: 'material',
        title: 'Steels for Quenching and Tempering — Ni-Cr-Mo Alloy Steels',
      },
      {
        code: 'ASTM A322 / A331 / A434 (Grade 4340)',
        organization: 'ASTM',
        category: 'product',
        title: 'Hot-Wrought, Cold-Finished, and Quenched & Tempered Alloy Steel Bars',
        appliesToForms: ['round-bar', 'flat-bar'],
      },
      {
        code: 'ASTM A829/A829M (Grade 4340)',
        organization: 'ASTM',
        category: 'product',
        title: 'Alloy Structural Steel Plates (4340 Chemistry)',
        appliesToForms: ['plate'],
      },
      {
        code: 'ASTM A668/A668M (Alloy Forgings)',
        organization: 'ASTM',
        category: 'product',
        title: 'Steel Forgings, Carbon and Alloy, for General Industrial Use (Forged Rings)',
        appliesToForms: ['ring'],
      },
      STD_ASTM_A370,
      {
        code: 'ASTM A388/A388M',
        organization: 'ASTM',
        category: 'testing',
        title: 'Ultrasonic Examination of Steel Forgings and Heavy Bars (on enquiry)',
        appliesToForms: ['round-bar', 'ring'],
      },
      STD_EN_10204,
    ],
  },

  /* ========================================================================
     6. ALUMINIUM (9 Grades)
     ======================================================================== */
  'al-1100': {
    gradeId: 'al-1100',
    unsNumber: 'UNS A91100',
    standards: [
      { code: 'ASTM B209/B209M (Alloy 1100)', organization: 'ASTM', category: 'product', title: 'Aluminum and Aluminum-Alloy Sheet and Plate', appliesToForms: ['sheet', 'plate', 'coil', 'circle'] },
      { code: 'ASTM B211/B211M (Alloy 1100)', organization: 'ASTM', category: 'product', title: 'Aluminum and Aluminum-Alloy Rolled or Cold-Finished Bar, Rod, and Wire', appliesToForms: ['round-bar', 'wire'] },
      { code: 'EN 573-3 & EN 485-2 (EN AW-1100)', organization: 'CEN (EN)', category: 'material', title: 'Chemical Composition (EN 573-3) and Mechanical Properties of Sheet/Plate (EN 485-2)' },
      { code: 'ANSI H35.2 / EN 485-4', organization: 'ANSI / CEN', category: 'dimensional', title: 'Dimensional Tolerances for Aluminum Mill Products', appliesToForms: ['sheet', 'plate', 'coil', 'circle', 'round-bar'] },
      STD_ASTM_B557,
      STD_EN_10204,
    ],
  },

  'al-2024': {
    gradeId: 'al-2024',
    unsNumber: 'UNS A92024',
    standards: [
      { code: 'ASTM B209/B209M (Alloy 2024)', organization: 'ASTM', category: 'product', title: 'Aluminum-Alloy Sheet and Plate (Bare & Alclad)', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B211/B211M & ASTM B221 (Alloy 2024)', organization: 'ASTM', category: 'product', title: 'Rolled/Cold-Finished (B211) and Extruded (B221) Aluminum-Alloy Bars', appliesToForms: ['round-bar', 'flat-bar'] },
      { code: 'ASTM B210/B210M (Alloy 2024)', organization: 'ASTM', category: 'product', title: 'Aluminum-Alloy Drawn Seamless Tubes', appliesToForms: ['tube'] },
      { code: 'AMS 4037 / AMS-QQ-A-250/4 (Aerospace Reference)', organization: 'SAE AMS', category: 'material', title: 'Aerospace Sheet & Plate Specification (confirmed per order)', appliesToForms: ['plate', 'sheet'] },
      { code: 'EN 573-3 & EN 485-2 (EN AW-2024)', organization: 'CEN (EN)', category: 'material', title: 'European Wrought Aluminium Alloy Composition & Mechanical Delivery Standard' },
      { code: 'ANSI H35.2', organization: 'ANSI', category: 'dimensional', title: 'Dimensional Tolerances for Aluminum Mill Products' },
      STD_ASTM_B557,
      STD_EN_10204,
    ],
  },

  'al-3003': {
    gradeId: 'al-3003',
    unsNumber: 'UNS A93003',
    standards: [
      { code: 'ASTM B209/B209M (Alloy 3003)', organization: 'ASTM', category: 'product', title: 'Aluminum and Aluminum-Alloy Sheet and Plate', appliesToForms: ['sheet', 'plate', 'coil', 'circle'] },
      { code: 'ASTM B210/B210M & ASTM B234 (Alloy 3003)', organization: 'ASTM', category: 'product', title: 'Drawn Seamless Aluminum-Alloy Tubes for General & Heat-Exchanger Service', appliesToForms: ['tube'] },
      { code: 'EN 573-3 & EN 485-2 (EN AW-3003)', organization: 'CEN (EN)', category: 'material', title: 'European Wrought Aluminium Composition & Sheet/Plate Requirements' },
      { code: 'ANSI H35.2 / EN 485-4', organization: 'ANSI / CEN', category: 'dimensional', title: 'Dimensional Tolerances for Aluminum Mill Products' },
      STD_ASTM_B557,
      STD_EN_10204,
    ],
  },

  'al-5052': {
    gradeId: 'al-5052',
    unsNumber: 'UNS A95052',
    standards: [
      { code: 'ASTM B209/B209M (Alloy 5052)', organization: 'ASTM', category: 'product', title: 'Aluminum and Aluminum-Alloy Sheet and Plate', appliesToForms: ['sheet', 'plate', 'coil', 'circle'] },
      { code: 'EN 573-3 & EN 485-2 (EN AW-5052)', organization: 'CEN (EN)', category: 'material', title: 'European Wrought Aluminium Composition & Sheet/Plate Requirements' },
      { code: 'ANSI H35.2 / EN 485-4', organization: 'ANSI / CEN', category: 'dimensional', title: 'Dimensional Tolerances for Aluminum Sheet, Plate, and Strip' },
      STD_ASTM_B557,
      STD_EN_10204,
    ],
  },

  'al-5083': {
    gradeId: 'al-5083',
    unsNumber: 'UNS A95083',
    standards: [
      { code: 'ASTM B928/B928M & ASTM B209 (Alloy 5083)', organization: 'ASTM', category: 'product', title: 'High Magnesium Aluminum-Alloy Sheet and Plate for Marine Service (H116 / H321)', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B221/B221M (Alloy 5083)', organization: 'ASTM', category: 'product', title: 'Aluminum-Alloy Extruded Bars, Rods, Profiles, and Structural Sections', appliesToForms: ['round-bar', 'flat-bar', 'structural-sections'] },
      { code: 'ASTM B241/B241M (Alloy 5083)', organization: 'ASTM', category: 'product', title: 'Aluminum and Aluminum-Alloy Seamless Pipe and Seamless Extruded Tube', appliesToForms: ['pipe'] },
      { code: 'EN 573-3 & EN 485-2 (EN AW-5083)', organization: 'CEN (EN)', category: 'material', title: 'European Marine-Grade Aluminium Plate & Sheet Standard' },
      { code: 'ANSI H35.2 / ASME B36.10M (Pipe)', organization: 'ANSI / ASME', category: 'dimensional', title: 'Dimensional Tolerances for Aluminum Mill Products & Pipe Schedules' },
      { code: 'ASTM G66 / G67 (Marine Corrosion)', organization: 'ASTM', category: 'testing', title: 'Exfoliation (ASSET) and Intergranular (NAMLT) Corrosion Susceptibility Tests for 5xxx Marine Tempers', appliesToForms: ['plate', 'sheet'] },
      STD_ASTM_B557,
      STD_EN_10204,
    ],
  },

  'al-6061': {
    gradeId: 'al-6061',
    unsNumber: 'UNS A96061',
    standards: [
      { code: 'ASTM B209/B209M (Alloy 6061)', organization: 'ASTM', category: 'product', title: 'Aluminum and Aluminum-Alloy Sheet and Plate', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B241/B241M (Alloy 6061)', organization: 'ASTM / ASME SB-241', category: 'product', title: 'Aluminum-Alloy Seamless Pipe and Seamless Extruded Tube', appliesToForms: ['pipe', 'tube'] },
      { code: 'ASTM B210/B210M (Alloy 6061)', organization: 'ASTM', category: 'product', title: 'Aluminum-Alloy Drawn Seamless Tubes', appliesToForms: ['tube'] },
      { code: 'ASTM B211/B211M & ASTM B221 (Alloy 6061)', organization: 'ASTM', category: 'product', title: 'Rolled/Cold-Finished (B211) and Extruded (B221) Bars, Rods, and Structural Profiles', appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'hex-bar', 'structural-sections'] },
      { code: 'ASTM B308/B308M (Alloy 6061-T6)', organization: 'ASTM', category: 'product', title: 'Aluminum-Alloy 6061-T6 Standard Structural Profiles', appliesToForms: ['structural-sections'] },
      { code: 'ASTM B361 (WP6061)', organization: 'ASTM / ASME SB-361', category: 'product', title: 'Factory-Made Wrought Aluminum and Aluminum-Alloy Welding Fittings', appliesToForms: ['fittings'] },
      { code: 'ASTM B247/B247M (Alloy 6061)', organization: 'ASTM / ASME SB-247', category: 'product', title: 'Aluminum and Aluminum-Alloy Die Forgings, Hand Forgings, and Rolled Ring Forgings (Flanges)', appliesToForms: ['flanges'] },
      { code: 'EN 573-3 / EN 485-2 / EN 755-2 (EN AW-6061)', organization: 'CEN (EN)', category: 'material', title: 'European Wrought Aluminium Alloy 6061 Standards' },
      { code: 'ANSI H35.2 / ASME B36.10M / ASME B16.5', organization: 'ANSI / ASME', category: 'dimensional', title: 'Aluminum Mill Product Tolerances, Pipe Schedules, and Flange Dimensions' },
      STD_ASTM_B557,
      STD_EN_10204,
    ],
  },

  'al-6063': {
    gradeId: 'al-6063',
    unsNumber: 'UNS A96063',
    standards: [
      { code: 'ASTM B221/B221M (Alloy 6063)', organization: 'ASTM', category: 'product', title: 'Aluminum-Alloy Extruded Bars, Rods, Profiles, and Tubes', appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'tube', 'structural-sections'] },
      { code: 'ASTM B241/B241M (Alloy 6063)', organization: 'ASTM', category: 'product', title: 'Aluminum-Alloy Seamless Pipe and Seamless Extruded Tube', appliesToForms: ['pipe', 'tube'] },
      { code: 'EN 573-3 & EN 755-2 (EN AW-6063)', organization: 'CEN (EN)', category: 'material', title: 'European Extruded Aluminium Alloy 6063 Composition & Mechanical Standards' },
      { code: 'ANSI H35.2 / EN 755-9', organization: 'ANSI / CEN', category: 'dimensional', title: 'Dimensional Tolerances for Extruded Aluminum Profiles, Bars, and Tubes' },
      STD_ASTM_B557,
      STD_EN_10204,
    ],
  },

  'al-6082': {
    gradeId: 'al-6082',
    unsNumber: 'UNS A96082',
    standards: [
      { code: 'EN 573-3 (EN AW-6082 / AlSi1MgMn)', organization: 'CEN (EN)', category: 'material', title: 'European Chemical Composition Standard for EN AW-6082' },
      { code: 'EN 485-2 (EN AW-6082)', organization: 'CEN (EN)', category: 'product', title: 'Aluminium and Aluminium Alloys — Sheet, Strip and Plate Mechanical Properties', appliesToForms: ['plate', 'sheet'] },
      { code: 'EN 755-2 (EN AW-6082)', organization: 'CEN (EN)', category: 'product', title: 'Aluminium and Aluminium Alloys — Extruded Rod/Bar, Tube and Profiles', appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'pipe', 'tube', 'structural-sections'] },
      { code: 'EN 485-4 / EN 755-9', organization: 'CEN (EN)', category: 'dimensional', title: 'Dimensional Tolerances for Rolled Sheet/Plate (EN 485-4) and Extrusions (EN 755-9)' },
      { code: 'ISO 6892-1 / ASTM B557', organization: 'ISO / ASTM', category: 'testing', title: 'Metallic Materials — Tensile Testing at Ambient Temperature' },
      STD_EN_10204,
    ],
  },

  'al-7075': {
    gradeId: 'al-7075',
    unsNumber: 'UNS A97075',
    standards: [
      { code: 'ASTM B209/B209M (Alloy 7075)', organization: 'ASTM', category: 'product', title: 'Aluminum-Alloy Sheet and Plate', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B211/B211M & ASTM B221 (Alloy 7075)', organization: 'ASTM', category: 'product', title: 'Rolled/Cold-Finished (B211) and Extruded (B221) Aluminum-Alloy Bars and Rods', appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'hex-bar'] },
      { code: 'EN 573-3 / EN 485-2 / EN 755-2 (EN AW-7075)', organization: 'CEN (EN)', category: 'material', title: 'European High-Strength Wrought Aluminium Alloy 7075 Standards' },
      { code: 'AMS 4045 / AMS 4123 (Aerospace Reference)', organization: 'SAE AMS', category: 'material', title: 'Aerospace Plate & Bar Reference Specifications (confirmed per order)' },
      { code: 'ANSI H35.2', organization: 'ANSI', category: 'dimensional', title: 'Dimensional Tolerances for Aluminum Mill Products' },
      STD_ASTM_B557,
      STD_EN_10204,
    ],
  },

  /* ========================================================================
     7. BRASS (3 Grades)
     ======================================================================== */
  'brass-c26000': {
    gradeId: 'brass-c26000',
    unsNumber: 'UNS C26000',
    standards: [
      { code: 'ASTM B36/B36M (UNS C26000)', organization: 'ASTM', category: 'product', title: 'Brass Plate, Sheet, Strip, and Rolled Bar (Cartridge Brass 70%)', appliesToForms: ['sheet', 'plate', 'coil', 'circle'] },
      { code: 'ASTM B135/B135M (UNS C26000)', organization: 'ASTM', category: 'product', title: 'Seamless Brass Tube', appliesToForms: ['tube'] },
      { code: 'ASTM B134/B134M (UNS C26000)', organization: 'ASTM', category: 'product', title: 'Brass Wire', appliesToForms: ['wire'] },
      { code: 'EN 1652 / EN 12449 (CW505L / CuZn30)', organization: 'CEN (EN)', category: 'material', title: 'European Copper and Copper Alloy Plate/Sheet/Strip and Seamless Tube' },
      { code: 'ASTM B248 / B251', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Copper-Alloy Flat Products (B248) and Seamless Tube (B251)' },
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  'brass-c36000': {
    gradeId: 'brass-c36000',
    unsNumber: 'UNS C36000',
    standards: [
      { code: 'ASTM B16/B16M (UNS C36000)', organization: 'ASTM', category: 'product', title: 'Free-Cutting Brass Rod, Bar, and Shapes for Use in Screw Machines', appliesToForms: ['round-bar', 'hex-bar', 'square-bar', 'flat-bar', 'fittings'] },
      { code: 'EN 12164 (CW603N / CuZn36Pb3)', organization: 'CEN (EN)', category: 'material', title: 'Copper and Copper Alloys — Rod for Free Machining Purposes' },
      { code: 'ASTM B249/B249M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Copper and Copper-Alloy Rod, Bar, Shapes, and Forgings', appliesToForms: ['round-bar', 'hex-bar', 'square-bar', 'flat-bar'] },
      { code: 'ASME B1.20.1 / ISO 228', organization: 'ASME / ISO', category: 'dimensional', title: 'Pipe Thread Standards for Machined Brass Fittings (NPT / BSP)', appliesToForms: ['fittings'] },
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  'brass-c46400': {
    gradeId: 'brass-c46400',
    unsNumber: 'UNS C46400',
    standards: [
      { code: 'ASTM B21/B21M (UNS C46400)', organization: 'ASTM', category: 'product', title: 'Naval Brass Rod, Bar, and Shapes', appliesToForms: ['round-bar', 'flat-bar', 'hex-bar'] },
      { code: 'ASTM B171/B171M (UNS C46400)', organization: 'ASTM / ASME SB-171', category: 'product', title: 'Copper-Alloy Plate and Sheet for Pressure Vessels, Condensers, and Heat Exchangers', appliesToForms: ['plate'] },
      { code: 'ASTM B124/B124M & ASTM B283 (UNS C46400)', organization: 'ASTM', category: 'product', title: 'Copper and Copper-Alloy Forging Rod and Die Forgings (Rings)', appliesToForms: ['ring'] },
      { code: 'ASTM B249 / B248', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Copper-Alloy Bars and Plates' },
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  /* ========================================================================
     8. COPPER (3 Grades)
     ======================================================================== */
  'copper-c11000': {
    gradeId: 'copper-c11000',
    unsNumber: 'UNS C11000',
    standards: [
      { code: 'ASTM B187/B187M (UNS C11000)', organization: 'ASTM', category: 'product', title: 'Copper, Bus Bar, Rod, and Shapes and General Purpose Rod, Bar, and Shapes', appliesToForms: ['flat-bar', 'round-bar'] },
      { code: 'ASTM B152/B152M (UNS C11000)', organization: 'ASTM', category: 'product', title: 'Copper Sheet, Strip, Plate, and Rolled Bar', appliesToForms: ['plate', 'sheet', 'coil'] },
      { code: 'ASTM B1 / B2 / B3 (UNS C11000)', organization: 'ASTM', category: 'product', title: 'Hard-Drawn, Medium-Hard-Drawn, and Soft/Annealed Copper Wire', appliesToForms: ['wire'] },
      { code: 'EN 13601 / EN 1652 (CW004A / Cu-ETP)', organization: 'CEN (EN)', category: 'material', title: 'European Copper Rod, Bar, Wire, and Sheet for Electrical Purposes' },
      { code: 'ASTM B248 / B249', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Copper Flat Products and Bars' },
      { code: 'ASTM B193', organization: 'ASTM', category: 'testing', title: 'Resistivity / Electrical Conductivity (% IACS) of Electrical Conductor Materials' },
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  'copper-c12200': {
    gradeId: 'copper-c12200',
    unsNumber: 'UNS C12200',
    standards: [
      { code: 'ASTM B75/B75M & ASTM B42 (UNS C12200)', organization: 'ASTM / ASME', category: 'product', title: 'Seamless Copper Tube (B75) and Seamless Copper Pipe, Standard Sizes (B42)', appliesToForms: ['pipe', 'tube'] },
      { code: 'ASTM B88 & ASTM B280 (UNS C12200)', organization: 'ASTM', category: 'product', title: 'Seamless Copper Water Tube (B88) and ACR Air Conditioning/Refrigeration Tube (B280)', appliesToForms: ['tube'] },
      { code: 'ASTM B152/B152M (UNS C12200)', organization: 'ASTM', category: 'product', title: 'Copper Sheet, Strip, Plate, and Rolled Bar', appliesToForms: ['sheet', 'plate', 'coil'] },
      { code: 'ASME B16.22', organization: 'ASME', category: 'product', title: 'Wrought Copper and Copper Alloy Solder-Joint Pressure Fittings', appliesToForms: ['fittings'] },
      { code: 'EN 1057 / EN 12449 (CW024A / Cu-DHP)', organization: 'CEN (EN)', category: 'material', title: 'European Seamless Round Copper Tubes for Water, Gas, and Industrial Applications' },
      { code: 'ASTM B251 / B248', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Seamless Copper Tube and Flat Products' },
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  'copper-c10100': {
    gradeId: 'copper-c10100',
    unsNumber: 'UNS C10100',
    standards: [
      { code: 'ASTM B170 Grade 1 (UNS C10100)', organization: 'ASTM', category: 'material', title: 'Oxygen-Free Electrolytic Copper — Refinery Shapes (Grade 1 OFE Chemistry)' },
      { code: 'ASTM B152/B152M (UNS C10100)', organization: 'ASTM', category: 'product', title: 'Copper Sheet, Strip, Plate, and Rolled Bar', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B187/B187M (UNS C10100)', organization: 'ASTM', category: 'product', title: 'Copper Bus Bar, Rod, and Shapes', appliesToForms: ['round-bar', 'flat-bar'] },
      { code: 'ASTM B75/B75M & ASTM B68 (UNS C10100)', organization: 'ASTM', category: 'product', title: 'Seamless Copper Tube and Bright Annealed Seamless Copper Tube', appliesToForms: ['tube'] },
      { code: 'ASTM F68 (UNS C10100)', organization: 'ASTM', category: 'product', title: 'Oxygen-Free Copper in Wrought Forms for Electron Devices (Wire/Bar/Sheet)', appliesToForms: ['wire', 'round-bar', 'sheet'] },
      { code: 'EN 13601 / EN 1652 (CW009A / Cu-OFE)', organization: 'CEN (EN)', category: 'material', title: 'European Oxygen-Free Electronic Copper Standards' },
      { code: 'ASTM B577 & ASTM B193', organization: 'ASTM', category: 'testing', title: 'Detection of Cuprous Oxide (Hydrogen Embrittlement Susceptibility) and Electrical Conductivity (% IACS)' },
      STD_EN_10204,
    ],
  },

  /* ========================================================================
     9. NICKEL ALLOYS (2 Grades)
     ======================================================================== */
  'nickel-200': {
    gradeId: 'nickel-200',
    unsNumber: 'UNS N02200',
    standards: [
      { code: 'ASTM B162 (UNS N02200)', organization: 'ASTM / ASME SB-162', category: 'product', title: 'Nickel Plate, Sheet, and Strip', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B161 / B725 (UNS N02200)', organization: 'ASTM / ASME SB-161', category: 'product', title: 'Nickel Seamless Pipe and Tube (B161) and Welded Nickel Pipe (B725)', appliesToForms: ['pipe'] },
      { code: 'ASTM B161 / B163 / B730 (UNS N02200)', organization: 'ASTM / ASME', category: 'product', title: 'Seamless Pipe/Tube (B161), Condenser/Heat-Exchanger Tube (B163), and Welded Tube (B730)', appliesToForms: ['tube'] },
      { code: 'ASTM B160 (UNS N02200)', organization: 'ASTM / ASME SB-160', category: 'product', title: 'Nickel Rod and Bar (and Drawn Wire)', appliesToForms: ['round-bar', 'wire'] },
      { code: 'ASTM B366 (WPN / WPNW)', organization: 'ASTM / ASME SB-366', category: 'product', title: 'Factory-Made Wrought Nickel and Nickel Alloy Fittings', appliesToForms: ['fittings'] },
      { code: 'ASTM B564 (UNS N02200)', organization: 'ASTM / ASME SB-564', category: 'product', title: 'Nickel Alloy Forgings (Flanges & Forged Fittings)', appliesToForms: ['flanges', 'fittings'] },
      { code: 'DIN 17740 / 17750–17754 (2.4066)', organization: 'DIN', category: 'material', title: 'Wrought Nickel 99.2 (2.4066) Material and Semi-Finished Product Norms' },
      STD_ASME_B36_19M,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  'nickel-201': {
    gradeId: 'nickel-201',
    unsNumber: 'UNS N02201',
    standards: [
      { code: 'ASTM B162 (UNS N02201)', organization: 'ASTM / ASME SB-162', category: 'product', title: 'Low-Carbon Nickel Plate, Sheet, and Strip', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B161 / B725 (UNS N02201)', organization: 'ASTM / ASME SB-161', category: 'product', title: 'Nickel Seamless Pipe (B161) and Welded Nickel Pipe (B725)', appliesToForms: ['pipe'] },
      { code: 'ASTM B161 / B163 / B730 (UNS N02201)', organization: 'ASTM / ASME', category: 'product', title: 'Seamless Process/Condenser Tube (B161/B163) and Welded Tube (B730)', appliesToForms: ['tube'] },
      { code: 'ASTM B160 (UNS N02201)', organization: 'ASTM / ASME SB-160', category: 'product', title: 'Low-Carbon Nickel Rod and Bar', appliesToForms: ['round-bar'] },
      { code: 'ASTM B366 (WPNL / WPNLW)', organization: 'ASTM / ASME SB-366', category: 'product', title: 'Factory-Made Wrought Nickel Alloy Fittings', appliesToForms: ['fittings'] },
      { code: 'ASTM B564 (UNS N02201)', organization: 'ASTM / ASME SB-564', category: 'product', title: 'Nickel Alloy Forgings (Flanges & Forged Fittings)', appliesToForms: ['flanges', 'fittings'] },
      { code: 'DIN 17740 (2.4068 / LC-Ni99)', organization: 'DIN', category: 'material', title: 'Low-Carbon Wrought Nickel (2.4068) Material Specification' },
      STD_ASME_B36_19M,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  /* ========================================================================
     10. INCONEL (3 Grades)
     ======================================================================== */
  'inconel-600': {
    gradeId: 'inconel-600',
    unsNumber: 'UNS N06600',
    standards: [
      { code: 'ASTM B168 (UNS N06600)', organization: 'ASTM / ASME SB-168', category: 'product', title: 'Nickel-Chromium-Iron Alloys Plate, Sheet, and Strip', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B167 / B517 (UNS N06600)', organization: 'ASTM / ASME SB-167', category: 'product', title: 'Seamless (B167) and Welded (B517) Nickel-Chromium-Iron Alloy Pipe', appliesToForms: ['pipe'] },
      { code: 'ASTM B163 / B167 / B516 (UNS N06600)', organization: 'ASTM / ASME', category: 'product', title: 'Seamless Condenser/Heat-Exchanger (B163/B167) and Welded (B516) Tube', appliesToForms: ['tube'] },
      { code: 'ASTM B166 (UNS N06600)', organization: 'ASTM / ASME SB-166', category: 'product', title: 'Nickel-Chromium-Iron Alloy Rod, Bar, and Wire', appliesToForms: ['round-bar'] },
      { code: 'ASTM B366 (WPNCI)', organization: 'ASTM / ASME SB-366', category: 'product', title: 'Factory-Made Wrought Nickel Alloy Fittings', appliesToForms: ['fittings'] },
      { code: 'ASTM B564 (UNS N06600)', organization: 'ASTM / ASME SB-564', category: 'product', title: 'Nickel Alloy Forgings (Flanges & Forged Fittings)', appliesToForms: ['flanges', 'fittings'] },
      { code: 'DIN 17742 (2.4816 / NiCr15Fe)', organization: 'DIN / VdTÜV', category: 'material', title: 'European Wrought NiCr15Fe (2.4816) Alloy Designation' },
      STD_ASME_B36_19M,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  'inconel-625': {
    gradeId: 'inconel-625',
    unsNumber: 'UNS N06625',
    standards: [
      { code: 'ASTM B443 (UNS N06625)', organization: 'ASTM / ASME SB-443', category: 'product', title: 'Nickel-Chromium-Molybdenum-Columbium Alloy Plate, Sheet, and Strip', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B444 / B705 (UNS N06625)', organization: 'ASTM / ASME SB-444', category: 'product', title: 'Seamless (B444) and Welded (B705) UNS N06625 Pipe', appliesToForms: ['pipe'] },
      { code: 'ASTM B444 / B704 (UNS N06625)', organization: 'ASTM / ASME', category: 'product', title: 'Seamless (B444) and Welded (B704) UNS N06625 Tube', appliesToForms: ['tube'] },
      { code: 'ASTM B446 (UNS N06625)', organization: 'ASTM / ASME SB-446', category: 'product', title: 'Nickel-Chromium-Molybdenum-Columbium Alloy Rod and Bar', appliesToForms: ['round-bar'] },
      { code: 'AMS 5837 / AWS A5.14 ERNiCrMo-3 (Wire Reference)', organization: 'SAE AMS / AWS', category: 'product', title: 'Alloy 625 Drawn & Welding Wire Specifications', appliesToForms: ['wire'] },
      { code: 'ASTM B366 (WPNCMC)', organization: 'ASTM / ASME SB-366', category: 'product', title: 'Factory-Made Wrought Nickel Alloy Pipe Fittings', appliesToForms: ['fittings'] },
      { code: 'ASTM B564 (UNS N06625)', organization: 'ASTM / ASME SB-564', category: 'product', title: 'Nickel Alloy Forgings (Flanges, Rings & Forged Fittings)', appliesToForms: ['flanges', 'fittings', 'ring'] },
      { code: 'DIN 17744 / VdTÜV 499 (2.4856)', organization: 'DIN / VdTÜV', category: 'material', title: 'European NiCr22Mo9Nb (2.4856) Pressure Equipment Reference' },
      STD_ASME_B36_19M,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_G48,
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  'inconel-718': {
    gradeId: 'inconel-718',
    unsNumber: 'UNS N07718',
    standards: [
      { code: 'ASTM B637 (UNS N07718)', organization: 'ASTM / ASME SB-637', category: 'product', title: 'Precipitation-Hardening Nickel Alloy Bars, Forgings, and Forging Stock (Flanges & Rings)', appliesToForms: ['round-bar', 'flanges', 'ring'] },
      { code: 'ASTM B670 (UNS N07718)', organization: 'ASTM / ASME SB-670', category: 'product', title: 'Precipitation-Hardening Nickel Alloy Plate, Sheet, and Strip for High-Temperature Service', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B983 (UNS N07718)', organization: 'ASTM', category: 'product', title: 'Precipitation Hardened or Cold Worked Seamless Nickel Alloy Pipe and Tube', appliesToForms: ['pipe', 'tube'] },
      { code: 'AMS 5662 / 5663 & API 6A718', organization: 'SAE AMS / API', category: 'material', title: 'Aerospace (AMS) and Oilfield Sour-Service (API 6A718) UNS N07718 Material Standards' },
      { code: 'DIN 2.4668 (NiCr19NbMo)', organization: 'DIN / EN', category: 'material', title: 'European Material Designation for Alloy 718' },
      STD_ASME_B36_19M,
      STD_ASME_B16_5,
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  /* ========================================================================
     11. HASTELLOY (2 Grades)
     ======================================================================== */
  'hastelloy-c276': {
    gradeId: 'hastelloy-c276',
    unsNumber: 'UNS N10276',
    standards: [
      { code: 'ASTM B575 (UNS N10276)', organization: 'ASTM / ASME SB-575', category: 'product', title: 'Low-Carbon Nickel-Chromium-Molybdenum Alloy Plate, Sheet, and Strip', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B622 / B619 (UNS N10276)', organization: 'ASTM / ASME SB-622', category: 'product', title: 'Seamless (B622) and Welded (B619) Nickel-Alloy Pipe', appliesToForms: ['pipe'] },
      { code: 'ASTM B622 / B626 (UNS N10276)', organization: 'ASTM / ASME', category: 'product', title: 'Seamless (B622) and Welded (B626) Nickel-Alloy Tubing', appliesToForms: ['tube'] },
      { code: 'ASTM B574 (UNS N10276)', organization: 'ASTM / ASME SB-574', category: 'product', title: 'Low-Carbon Nickel-Chromium-Molybdenum Alloy Rod', appliesToForms: ['round-bar'] },
      { code: 'ASTM B366 (WPHC276)', organization: 'ASTM / ASME SB-366', category: 'product', title: 'Factory-Made Wrought Nickel Alloy Fittings', appliesToForms: ['fittings'] },
      { code: 'ASTM B564 (UNS N10276)', organization: 'ASTM / ASME SB-564', category: 'product', title: 'Nickel Alloy Forgings (Flanges & Forged Fittings)', appliesToForms: ['flanges', 'fittings'] },
      { code: 'DIN 17744 / VdTÜV 400 (2.4819)', organization: 'DIN / VdTÜV', category: 'material', title: 'European NiMo16Cr15W (2.4819) Pressure Equipment Standard' },
      STD_ASME_B36_19M,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      { code: 'ASTM G28 (Method A/B)', organization: 'ASTM', category: 'testing', title: 'Detecting Susceptibility to Intergranular Corrosion in Wrought Nickel-Rich Chromium-Bearing Alloys' },
      STD_ASTM_G48,
      STD_EN_10204,
    ],
  },

  'hastelloy-c22': {
    gradeId: 'hastelloy-c22',
    unsNumber: 'UNS N06022',
    standards: [
      { code: 'ASTM B575 (UNS N06022)', organization: 'ASTM / ASME SB-575', category: 'product', title: 'Low-Carbon Ni-Cr-Mo-W Alloy Plate, Sheet, and Strip', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B622 / B619 (UNS N06022)', organization: 'ASTM / ASME SB-622', category: 'product', title: 'Seamless (B622) and Welded (B619) Nickel-Alloy Pipe', appliesToForms: ['pipe'] },
      { code: 'ASTM B622 / B626 (UNS N06022)', organization: 'ASTM / ASME', category: 'product', title: 'Seamless (B622) and Welded (B626) Nickel-Alloy Tubing', appliesToForms: ['tube'] },
      { code: 'ASTM B574 (UNS N06022)', organization: 'ASTM / ASME SB-574', category: 'product', title: 'Low-Carbon Ni-Cr-Mo-W Alloy Rod and Bar', appliesToForms: ['round-bar'] },
      { code: 'ASTM B366 (WPHC22)', organization: 'ASTM / ASME SB-366', category: 'product', title: 'Factory-Made Wrought Nickel Alloy Fittings', appliesToForms: ['fittings'] },
      { code: 'ASTM B564 (UNS N06022)', organization: 'ASTM / ASME SB-564', category: 'product', title: 'Nickel Alloy Forgings (Flanges & Forged Fittings)', appliesToForms: ['flanges', 'fittings'] },
      { code: 'DIN 17744 / VdTÜV 479 (2.4602)', organization: 'DIN / VdTÜV', category: 'material', title: 'European NiCr21Mo14W (2.4602) Material Standard' },
      STD_ASME_B36_19M,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      { code: 'ASTM G28 (Method A/B)', organization: 'ASTM', category: 'testing', title: 'Intergranular Corrosion Susceptibility Testing for Nickel-Rich Cr-Bearing Alloys' },
      STD_ASTM_G48,
      STD_EN_10204,
    ],
  },

  /* ========================================================================
     12. MONEL (2 Grades)
     ======================================================================== */
  'monel-400': {
    gradeId: 'monel-400',
    unsNumber: 'UNS N04400',
    standards: [
      { code: 'ASTM B127 (UNS N04400)', organization: 'ASTM / ASME SB-127', category: 'product', title: 'Nickel-Copper Alloy Plate, Sheet, and Strip', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B165 / B725 (UNS N04400)', organization: 'ASTM / ASME SB-165', category: 'product', title: 'Seamless (B165) and Welded (B725) Nickel-Copper Alloy Pipe', appliesToForms: ['pipe'] },
      { code: 'ASTM B163 / B165 / B730 (UNS N04400)', organization: 'ASTM / ASME', category: 'product', title: 'Seamless Condenser/Heat-Exchanger (B163/B165) and Welded (B730) Tube', appliesToForms: ['tube'] },
      { code: 'ASTM B164 (UNS N04400)', organization: 'ASTM / ASME SB-164', category: 'product', title: 'Nickel-Copper Alloy Rod, Bar, and Wire', appliesToForms: ['round-bar', 'wire'] },
      { code: 'ASTM B366 (WPNC)', organization: 'ASTM / ASME SB-366', category: 'product', title: 'Factory-Made Wrought Nickel-Copper Alloy Fittings', appliesToForms: ['fittings'] },
      { code: 'ASTM B564 (UNS N04400)', organization: 'ASTM / ASME SB-564', category: 'product', title: 'Nickel Alloy Forgings (Flanges & Forged Fittings)', appliesToForms: ['flanges', 'fittings'] },
      { code: 'DIN 17743 / VdTÜV 263 (2.4360)', organization: 'DIN / VdTÜV', category: 'material', title: 'European NiCu30Fe (2.4360) Material Standard' },
      STD_ASME_B36_19M,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  'monel-k500': {
    gradeId: 'monel-k500',
    unsNumber: 'UNS N05500',
    standards: [
      { code: 'ASTM B865 (UNS N05500)', organization: 'ASTM', category: 'product', title: 'Precipitation Hardening Nickel-Copper-Aluminum Alloy Bar, Rod, Wire, Forgings, and Forging Stock', appliesToForms: ['round-bar', 'flat-bar', 'hex-bar', 'flanges'] },
      { code: 'BS 3072 NA18 / QQ-N-286 (UNS N05500)', organization: 'BSI / Federal Ref.', category: 'product', title: 'Nickel-Copper-Aluminum Alloy Sheet and Plate (Note: ASTM B865 covers bar/forgings; plate is ordered to BS 3072 NA18 or QQ-N-286)', appliesToForms: ['plate'] },
      { code: 'BS 3074 NA18 / DIN 17751 (2.4375)', organization: 'BSI / DIN', category: 'product', title: 'Seamless Nickel-Copper-Aluminum Alloy Pipe and Tube (confirmed per mill capability)', appliesToForms: ['pipe'] },
      { code: 'DIN 17743 (2.4375 / NiCu30Al)', organization: 'DIN', category: 'material', title: 'European Material Designation for Precipitation-Hardening NiCu30Al' },
      { code: 'NACE MR0175 / ISO 15156', organization: 'AMPP / ISO', category: 'testing', title: 'Sour-Service Hardness & Aging Qualification (≤ 35 HRC when ordered for oilfield service)' },
      STD_ASME_B36_19M,
      STD_ASME_B16_5,
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  /* ========================================================================
     13. INCOLOY (2 Grades)
     ======================================================================== */
  'incoloy-800': {
    gradeId: 'incoloy-800',
    unsNumber: 'UNS N08800',
    standards: [
      { code: 'ASTM B409 (UNS N08800)', organization: 'ASTM / ASME SB-409', category: 'product', title: 'Nickel-Iron-Chromium Alloy Plate, Sheet, and Strip', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B407 / B514 (UNS N08800)', organization: 'ASTM / ASME SB-407', category: 'product', title: 'Seamless (B407) and Welded (B514) Nickel-Iron-Chromium Alloy Pipe', appliesToForms: ['pipe'] },
      { code: 'ASTM B163 / B407 / B515 (UNS N08800)', organization: 'ASTM / ASME', category: 'product', title: 'Seamless Condenser/Process Tube (B163/B407) and Welded Tube (B515)', appliesToForms: ['tube'] },
      { code: 'ASTM B408 (UNS N08800)', organization: 'ASTM / ASME SB-408', category: 'product', title: 'Nickel-Iron-Chromium Alloy Rod and Bar', appliesToForms: ['round-bar'] },
      { code: 'ASTM B366 (WPNIC)', organization: 'ASTM / ASME SB-366', category: 'product', title: 'Factory-Made Wrought Nickel-Iron-Chromium Alloy Fittings', appliesToForms: ['fittings'] },
      { code: 'ASTM B564 (UNS N08800)', organization: 'ASTM / ASME SB-564', category: 'product', title: 'Nickel Alloy Forgings (Flanges & Forged Fittings)', appliesToForms: ['flanges', 'fittings'] },
      { code: 'EN 10095 / DIN 1.4876 (X10NiCrAlTi32-21)', organization: 'CEN / DIN', category: 'material', title: 'Heat-Resisting Steels and Nickel Alloys — 1.4876' },
      STD_ASME_B36_19M,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  'incoloy-825': {
    gradeId: 'incoloy-825',
    unsNumber: 'UNS N08825',
    standards: [
      { code: 'ASTM B424 (UNS N08825)', organization: 'ASTM / ASME SB-424', category: 'product', title: 'Ni-Fe-Cr-Mo-Cu Alloy Plate, Sheet, and Strip', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B423 / B705 (UNS N08825)', organization: 'ASTM / ASME SB-423', category: 'product', title: 'Seamless (B423) and Welded (B705) UNS N08825 Pipe', appliesToForms: ['pipe'] },
      { code: 'ASTM B163 / B423 / B704 (UNS N08825)', organization: 'ASTM / ASME', category: 'product', title: 'Seamless (B163/B423) and Welded (B704) UNS N08825 Tube', appliesToForms: ['tube'] },
      { code: 'ASTM B425 (UNS N08825)', organization: 'ASTM / ASME SB-425', category: 'product', title: 'Ni-Fe-Cr-Mo-Cu Alloy Rod and Bar', appliesToForms: ['round-bar'] },
      { code: 'ASTM B366 (WPNICMC)', organization: 'ASTM / ASME SB-366', category: 'product', title: 'Factory-Made Wrought Nickel Alloy Fittings', appliesToForms: ['fittings'] },
      { code: 'ASTM B564 (UNS N08825)', organization: 'ASTM / ASME SB-564', category: 'product', title: 'Nickel Alloy Forgings (Flanges & Forged Fittings)', appliesToForms: ['flanges', 'fittings'] },
      { code: 'DIN 17744 / VdTÜV 432 (2.4858)', organization: 'DIN / VdTÜV', category: 'material', title: 'European NiCr21Mo (2.4858) Chemical Process Material Standard' },
      STD_ASME_B36_19M,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      { code: 'ASTM A262 Practice C / ASTM G28', organization: 'ASTM', category: 'testing', title: 'Intergranular Corrosion Testing (when specified for acid process service)' },
      STD_EN_10204,
    ],
  },

  /* ========================================================================
     14. TITANIUM (2 Grades)
     ======================================================================== */
  'ti-grade-2': {
    gradeId: 'ti-grade-2',
    unsNumber: 'UNS R50400',
    standards: [
      { code: 'ASTM B265 Grade 2 (UNS R50400)', organization: 'ASTM / ASME SB-265', category: 'product', title: 'Titanium and Titanium Alloy Strip, Sheet, and Plate', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B861 / B862 Grade 2 (UNS R50400)', organization: 'ASTM / ASME SB-861', category: 'product', title: 'Seamless (B861) and Welded (B862) Titanium Pipe', appliesToForms: ['pipe'] },
      { code: 'ASTM B338 Grade 2 (UNS R50400)', organization: 'ASTM / ASME SB-338', category: 'product', title: 'Seamless and Welded Titanium and Titanium Alloy Tubes for Condensers and Heat Exchangers', appliesToForms: ['tube'] },
      { code: 'ASTM B348 Grade 2 (UNS R50400)', organization: 'ASTM / ASME SB-348', category: 'product', title: 'Titanium and Titanium Alloy Bars and Billets', appliesToForms: ['round-bar'] },
      { code: 'ASTM B863 Grade 2 (UNS R50400)', organization: 'ASTM', category: 'product', title: 'Titanium and Titanium Alloy Wire', appliesToForms: ['wire'] },
      { code: 'ASTM B363 Grade WPT2', organization: 'ASTM / ASME SB-363', category: 'product', title: 'Seamless and Welded Unalloyed Titanium and Titanium Alloy Welding Fittings', appliesToForms: ['fittings'] },
      { code: 'ASTM B381 Grade F-2 (UNS R50400)', organization: 'ASTM / ASME SB-381', category: 'product', title: 'Titanium and Titanium Alloy Forgings (Flanges & Forged Components)', appliesToForms: ['flanges'] },
      { code: 'DIN 17850 / 17860–17864 (3.7035)', organization: 'DIN', category: 'material', title: 'European Unalloyed Titanium Grade 2 (3.7035) Standards' },
      STD_ASME_B36_19M,
      STD_ASME_B16_9,
      STD_ASME_B16_5,
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },

  'ti-grade-5': {
    gradeId: 'ti-grade-5',
    unsNumber: 'UNS R56400',
    standards: [
      { code: 'ASTM B265 Grade 5 (UNS R56400)', organization: 'ASTM / ASME SB-265', category: 'product', title: 'Titanium Alloy (Ti-6Al-4V) Strip, Sheet, and Plate', appliesToForms: ['plate', 'sheet'] },
      { code: 'ASTM B348 Grade 5 (UNS R56400)', organization: 'ASTM / ASME SB-348', category: 'product', title: 'Titanium Alloy (Ti-6Al-4V) Bars and Billets', appliesToForms: ['round-bar', 'flat-bar'] },
      { code: 'ASTM B861 Grade 5 (UNS R56400)', organization: 'ASTM', category: 'product', title: 'Titanium and Titanium Alloy Seamless Pipe', appliesToForms: ['pipe'] },
      { code: 'ASTM B381 Grade F-5 (UNS R56400)', organization: 'ASTM / ASME SB-381', category: 'product', title: 'Titanium Alloy Forgings (Flanges & Forged Seamless Rings)', appliesToForms: ['flanges', 'ring'] },
      { code: 'AMS 4911 (Plate/Sheet) & AMS 4928 (Bar/Forging)', organization: 'SAE AMS', category: 'material', title: 'Aerospace Ti-6Al-4V Reference Specifications (confirmed per order)' },
      { code: 'DIN 17851 (3.7165 / TiAl6V4)', organization: 'DIN', category: 'material', title: 'European Material Designation for Ti-6Al-4V (3.7165)' },
      STD_ASME_B36_19M,
      STD_ASME_B16_5,
      STD_ASTM_E8,
      STD_EN_10204,
    ],
  },
}
