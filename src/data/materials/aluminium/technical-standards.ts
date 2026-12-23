/**
 * Global Metal Hub — Aluminium Technical Standards (Exclusive Hindalco Reference)
 *
 * Includes ONLY international, European, Indian, classification-society, and
 * quality/testing standards explicitly documented on official Hindalco web pages
 * and official Hindalco PDFs (hindalco.com & hindalcoalmex.com), mapped strictly
 * to the grades and product forms to which Hindalco applies them.
 */

import type {
  CategorizedStandardReference,
  GradeStandardsSpec,
} from '../../../types/technical.ts'

const STD_EN_573_1: CategorizedStandardReference = {
  code: 'EN 573-1',
  organization: 'CEN (EN) — Cited in Hindalco Renukoot 1922-CPR-1901',
  category: 'material',
  title: 'Aluminium and Aluminium Alloys — Numerical Designation System (Art. 3)',
  scope: 'Material numerical designation referenced for Hindalco certified wrought alloys',
}

const STD_EN_573: CategorizedStandardReference = {
  code: 'EN 573',
  organization: 'CEN (EN) — Cited on Hindalco Packaging & Flat-Rolled Programme',
  category: 'material',
  title: 'Aluminium and Aluminium Alloys — Chemical Composition Framework',
  scope: 'Chemical composition standard cited in Hindalco flat-rolled and foil documentation',
}

const STD_EN_15088_FRP: CategorizedStandardReference = {
  code: 'EN 15088:2005 (Annex ZA — Hirakud FRP)',
  organization: 'CEN (EU CPR) — TÜV NORD Notified Body 0045',
  category: 'product',
  title: 'Aluminium and Aluminium Alloys — Structural Products for Construction Works (Flat Rolled)',
  scope: 'Declared in Hindalco Hirakud-FRP Declarations of Performance (System 2+)',
  appliesToForms: ['sheet', 'plate', 'coil', 'circle'],
}

const STD_EN_485_1_2: CategorizedStandardReference = {
  code: 'EN 485-1 & EN 485-2',
  organization: 'CEN (EN) — Cited in Hindalco Hirakud-FRP DoPs',
  category: 'product',
  title: 'Aluminium Sheet, Strip and Plate — Inspection/Delivery Conditions (485-1) & Mechanical Properties (485-2)',
  scope: 'Flat-rolled mechanical & delivery compliance on Hirakud-FRP CE DoP certificates',
  appliesToForms: ['sheet', 'plate', 'coil', 'circle'],
}

const STD_EN_485_3_4: CategorizedStandardReference = {
  code: 'EN 485-3 & EN 485-4',
  organization: 'CEN (EN) — Cited in Hindalco Hirakud-FRP DoPs',
  category: 'dimensional',
  title: 'Tolerances on Dimensions and Form for Hot-Rolled (485-3) and Cold-Rolled (485-4) Flat Products',
  scope: 'Dimensional and shape tolerances declared on Hirakud-FRP DoPs',
  appliesToForms: ['sheet', 'plate', 'coil', 'circle'],
}

const STD_EN_15088_EXT: CategorizedStandardReference = {
  code: 'EN 15088:2005 (Art. 4.3 — Renukoot 1922-CPR-1901)',
  organization: 'CEN (EU CPR) — Dedal Notified Body 1922',
  category: 'product',
  title: 'Structural Extruded Aluminium Products for Construction Works (System 2+)',
  scope: 'Rods, Flats/Bars, Squares, Angles, Channels, Round/Rectangular/Square Tubes & Profiles',
  appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'hex-bar', 'pipe', 'tube', 'structural-sections'],
}

const STD_EN_755_1_2: CategorizedStandardReference = {
  code: 'EN 755-1 & EN 755-2',
  organization: 'CEN (EN) — Cited in Hindalco Renukoot 1922-CPR-1901',
  category: 'product',
  title: 'Aluminium Extruded Rod/Bar, Tube and Profiles — General Provisions (755-1) & Mechanical Properties (755-2)',
  scope: 'Referenced on Renukoot Factory Production Control Certificate 1922-CPR-1901',
  appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'hex-bar', 'pipe', 'tube', 'structural-sections'],
}

const STD_IS_733: CategorizedStandardReference = {
  code: 'IS 733:1983 (BIS CM/L-6600084716)',
  organization: 'BIS — Hindalco Kuppam Works Endorsement (Feb 2025)',
  category: 'product',
  title: 'Wrought Aluminium and Aluminium Alloy Bars, Rods and Sections for General Engineering Purposes',
  scope: 'Endorsed for width up to 101 mm, thickness up to 8 mm, dia up to 60 mm (IS 63400 T4/T5, 64430 T6, 19500 F)',
  appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'structural-sections'],
}

const STD_DNV_5083: CategorizedStandardReference = {
  code: 'DNV Rules for Classification – Ships (AMMM00002Z2)',
  organization: 'DNV — Hindalco Hirakud FRP Plant',
  category: 'product',
  title: 'Approval of Manufacturer — NV 5083 Hot-Rolled Coils, Plates & Sheets (H321, 2 < t ≤ 8 mm, max width 1200 mm)',
  scope: 'Marine classification approval for ship structural hot-rolled 5083 stock',
  appliesToForms: ['plate', 'sheet'],
}

const STD_IRS_5083: CategorizedStandardReference = {
  code: 'IRS Rules Pt. 2, Ch. 9 (2023WAQC025)',
  organization: 'Indian Register of Shipping — Hindalco Hirakud FRP / Belur / Taloja',
  category: 'product',
  title: 'Hot-Rolled Coils, Plates & Sheets for Ship Structural Applications (5083 O, H111, H321; 3–8 mm; max width 1550 mm)',
  scope: 'Includes mandatory H321 metallographic / corrosion resistance testing per Clause 2.10.3 & marking per Section 2.17',
  appliesToForms: ['plate', 'sheet'],
}

const STD_DNVGL_6061_6082: CategorizedStandardReference = {
  code: 'DNV GL Rules for Classification – Ships (AMMM00002UC)',
  organization: 'DNV GL — Hindalco Alupuram Works',
  category: 'product',
  title: 'Approval of Manufacturer — VL 6061 & VL 6082 Extruded Solids (≤ 120 mm), Hollows (≤ 35 mm) & Profiles (≤ 15 mm) in T4/T5/T6',
  scope: 'Marine classification approval for extruded bars, hollow sections, and structural profiles',
  appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'hex-bar', 'pipe', 'tube', 'structural-sections'],
}

const STD_AS9100D: CategorizedStandardReference = {
  code: 'AS9100D / AS9100:2016 (EN 9100:2018 eq.)',
  organization: 'IAQG / DNV / DQS — Hindalco Renukoot, Alupuram & HAAL',
  category: 'testing',
  title: 'Quality Management Systems — Requirements for Aviation, Space and Defense Organisations',
  scope: 'Covers aerospace/defence hard-alloy billets, slabs, and extruded products',
}

const STD_IATF_16949: CategorizedStandardReference = {
  code: 'IATF 16949:2016',
  organization: 'IATF / DNV / IRQS — Hindalco Taloja, Renukoot, Kuppam & Silvassa',
  category: 'testing',
  title: 'Automotive Quality Management System Standard (Rolled & Extruded Aluminium Products)',
  scope: 'Automotive/EV rolled sheet and extrusion production quality assurance',
}

const STD_NABL_17025: CategorizedStandardReference = {
  code: 'ISO/IEC 17025:2017 (NABL Accredited Labs)',
  organization: 'NABL — Hindalco Renukoot (TC-16637), Hirakud (TC-12288), Alupuram (TC-11109), Belur (TC-5911) & HAAL',
  category: 'testing',
  title: 'General Requirements for the Competence of Testing and Calibration Laboratories',
  scope: 'Accredited chemical, mechanical, ultrasonic, and metallurgical testing competence',
}

const STD_QUALICOAT: CategorizedStandardReference = {
  code: 'QUALICOAT 2026 (Licence No. 5203)',
  organization: 'QUALICOAT — Hindalco Kuppam Works',
  category: 'testing',
  title: 'Quality Label Specifications for Architectural Coatings on Aluminium Extrusions (6-Stage Pretreatment)',
  scope: 'Architectural powder-coating qualification for 6xxx extrusions',
  appliesToForms: ['structural-sections', 'flat-bar', 'square-bar', 'round-bar', 'tube', 'pipe'],
}

const STD_IS_5484: CategorizedStandardReference = {
  code: 'IS 5484',
  organization: 'BIS — Cited on Hindalco Primary Aluminium Page',
  category: 'product',
  title: 'EC Grade Aluminium Rod Produced by Continuous Casting and Rolling',
  scope: 'Hindalco primary EC wire rod benchmark (9.5 mm dia, 61% IACS min); drawn AA 1100 fine wire confirmed per enquiry',
  appliesToForms: ['wire'],
}

export const ALUMINIUM_MATERIAL_GOVERNING_STANDARDS: readonly CategorizedStandardReference[] = [
  STD_EN_573_1,
  STD_EN_15088_FRP,
  STD_EN_485_1_2,
  STD_EN_485_3_4,
  STD_EN_15088_EXT,
  STD_EN_755_1_2,
  STD_IS_733,
  STD_DNV_5083,
  STD_IRS_5083,
  STD_DNVGL_6061_6082,
  STD_AS9100D,
  STD_IATF_16949,
  STD_NABL_17025,
  STD_QUALICOAT,
]

export const ALUMINIUM_TECHNICAL_STANDARDS: Readonly<
  Record<string, GradeStandardsSpec>
> = {
  'al-1100': {
    gradeId: 'al-1100',
    standards: [
      STD_EN_573,
      STD_IS_5484,
      STD_IATF_16949,
      STD_NABL_17025,
    ],
  },
  'al-2024': {
    gradeId: 'al-2024',
    standards: [
      {
        code: 'HAAL Aerospace Hard-Alloy Specification (UT Class-A)',
        organization: 'Hindalco-Almex Aerospace Limited (HAAL)',
        category: 'material',
        title: 'Homogenised Cast Billets (178–1060 mm dia) & Rolling Slabs (420/520 mm thick) in Alloy 2024',
        scope: 'Aerospace & defence rolling, forging, and extrusion feedstock',
      },
      STD_AS9100D,
      STD_NABL_17025,
    ],
  },
  'al-3003': {
    gradeId: 'al-3003',
    standards: [
      STD_EN_573_1,
      STD_EN_15088_FRP,
      STD_EN_485_1_2,
      STD_EN_485_3_4,
      {
        ...STD_EN_15088_EXT,
        appliesToForms: ['tube'],
      },
      {
        ...STD_EN_755_1_2,
        appliesToForms: ['tube'],
      },
      STD_IATF_16949,
      STD_NABL_17025,
    ],
  },
  'al-5052': {
    gradeId: 'al-5052',
    standards: [
      STD_EN_573_1,
      STD_EN_15088_FRP,
      STD_EN_485_1_2,
      STD_EN_485_3_4,
      STD_IATF_16949,
      STD_NABL_17025,
    ],
  },
  'al-5083': {
    gradeId: 'al-5083',
    standards: [
      STD_EN_573_1,
      {
        ...STD_EN_15088_FRP,
        appliesToForms: ['plate', 'sheet'],
      },
      {
        ...STD_EN_485_1_2,
        appliesToForms: ['plate', 'sheet'],
      },
      {
        ...STD_EN_485_3_4,
        appliesToForms: ['plate', 'sheet'],
      },
      STD_DNV_5083,
      STD_IRS_5083,
      {
        code: 'HAAL Cast Billet Specification (Alloy 5083)',
        organization: 'Hindalco-Almex Aerospace Limited (HAAL)',
        category: 'material',
        title: 'Homogenised UT Class-A Cast Billets (178–1060 mm dia) in Alloy 5083',
        scope: 'Feedstock for forging and heavy extrusion processing',
        appliesToForms: ['round-bar', 'flat-bar', 'pipe', 'structural-sections'],
      },
      STD_NABL_17025,
    ],
  },
  'al-6061': {
    gradeId: 'al-6061',
    standards: [
      STD_EN_573_1,
      STD_EN_15088_EXT,
      STD_EN_755_1_2,
      STD_DNVGL_6061_6082,
      {
        code: 'HAAL Cast Billets & Rolling Slabs (Alloy 6061)',
        organization: 'Hindalco-Almex Aerospace Limited (HAAL)',
        category: 'material',
        title: 'Aerospace Hard-Alloy Cast Billets (178–1060 mm dia) & Slabs (420/520 mm thick) in Alloy 6061',
        scope: 'Feedstock for aerospace/defence flat-rolled plates, forgings, and extrusions',
        appliesToForms: ['plate', 'sheet', 'round-bar', 'flat-bar', 'square-bar', 'hex-bar', 'fittings', 'flanges'],
      },
      STD_AS9100D,
      STD_IATF_16949,
      STD_NABL_17025,
    ],
  },
  'al-6063': {
    gradeId: 'al-6063',
    standards: [
      STD_EN_573_1,
      STD_EN_15088_EXT,
      STD_EN_755_1_2,
      STD_IS_733,
      STD_QUALICOAT,
      STD_IATF_16949,
      STD_NABL_17025,
    ],
  },
  'al-6082': {
    gradeId: 'al-6082',
    standards: [
      STD_EN_573_1,
      STD_EN_15088_EXT,
      STD_EN_755_1_2,
      STD_DNVGL_6061_6082,
      STD_IS_733,
      {
        code: 'HAAL Cast Billet Specification (Alloy 6082)',
        organization: 'Hindalco-Almex Aerospace Limited (HAAL)',
        category: 'material',
        title: 'Homogenised UT Class-A Cast Billets (178–1060 mm dia) in Alloy 6082',
        scope: 'Extrusion and forging billet feedstock',
        appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'pipe', 'tube', 'structural-sections'],
      },
      STD_IATF_16949,
      STD_NABL_17025,
    ],
  },
  'al-7075': {
    gradeId: 'al-7075',
    standards: [
      STD_EN_573_1,
      {
        ...STD_EN_15088_EXT,
        appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'hex-bar'],
      },
      {
        ...STD_EN_755_1_2,
        appliesToForms: ['round-bar', 'flat-bar', 'square-bar', 'hex-bar'],
      },
      {
        code: 'HAAL Aerospace Cast Billets & Slabs (Alloy 7075)',
        organization: 'Hindalco-Almex Aerospace Limited (HAAL)',
        category: 'material',
        title: 'Homogenised UT Class-A Cast Billets (178–1060 mm dia) & Slabs (420/520 mm thick) in Alloy 7075',
        scope: 'Aerospace and defence plate, sheet, extrusion, and forging feedstock',
      },
      STD_AS9100D,
      STD_NABL_17025,
    ],
  },
}
