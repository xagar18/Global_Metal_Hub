/**
 * Global Metal Hub — Aluminium Material & Grade Profiles (Exclusive Hindalco Reference)
 *
 * All grade profiles, equivalents, and the Aluminium category overview are
 * grounded exclusively in verified official Hindalco documentation
 * (https://www.hindalco.com/ and https://www.hindalcoalmex.com/).
 *
 * Commercial Identity Guard:
 * Global Metal Hub is an independent supplier, stockist, and exporter — NOT
 * Hindalco and NOT an authorised Hindalco distributor.
 */

import type {
  GradeEquivalentEntry,
  GradeTechnicalProfile,
  MaterialCategoryTechnicalProfile,
} from '../../../types/technical.ts'
import { ALUMINIUM_MATERIAL_GOVERNING_STANDARDS } from './technical-standards.ts'

export const ALUMINIUM_MATERIAL_PROFILE: MaterialCategoryTechnicalProfile = {
  materialId: 'aluminium',
  technicalOverview:
    'Technical information across Global Metal Hub’s Aluminium catalogue is compiled exclusively from official Hindalco Industries Limited (hindalco.com) and Hindalco-Almex Aerospace Limited (hindalcoalmex.com) reference documentation—spanning Flat Rolled Products (Hirakud FRP, Belur, Taloja, Mouda, Renukoot), Aluminium Extrusions (Renukoot, Alupuram, Kuppam, Silvassa), Primary Aluminium Wire Rods/Billets, and Aerospace Hard-Alloy Cast Billets & Slabs. Global Metal Hub operates independently as a supplier, stockist, and exporter across 9 catalogued Aluminium grades and 57 grade-specific product forms.',
  metallurgicalFamilies: [
    {
      name: 'Non-Heat-Treatable Flat-Rolled & High-Purity Series (1xxx, 3xxx, 5xxx)',
      grades: ['Aluminium 1100', 'Aluminium 3003', 'Aluminium 5052', 'Aluminium 5083'],
      summary:
        'Documented across Hindalco’s Flat Rolled Products, Battery Foil (AA 1100), Hirakud-FRP EN 15088:2005 Declarations of Performance (57 verified PDFs across AA 3003, AA 5052, and AA 5083), and DNV / IRS marine works approvals for ship-structural 5083 plates, sheets, and coils.',
    },
    {
      name: 'Heat-Treatable Structural & Architectural Extrusion Series (6xxx)',
      grades: ['Aluminium 6061', 'Aluminium 6063', 'Aluminium 6082'],
      summary:
        'Documented under Hindalco Renukoot EU CPR 1922-CPR-1901 (EN 15088:2005 / EN 755-1 & 755-2), Alupuram DNV GL AMMM00002UC (VL 6061 & VL 6082 T4/T5/T6 solids, hollows, profiles), Kuppam BIS IS 733:1983 (IS 63400 & IS 64430), QUALICOAT 2026, and Silvassa/EV extrusion programmes.',
    },
    {
      name: 'Aerospace & Defence Hard-Alloy Series (2xxx & 7xxx)',
      grades: ['Aluminium 2024', 'Aluminium 7075'],
      summary:
        'Documented through Hindalco-Almex Aerospace Limited (HAAL) homogenised UT Class-A cast billets (178–1060 mm dia) and rolling slabs (420/520 mm thick), Renukoot AS9100D & EU CPR 1922-CPR-1901 extrusions, and Hindalco Defence extruded 7075 aerospace rods.',
    },
  ],
  keyCharacteristics: [
    'Verified Hindalco Hirakud-FRP EN 15088:2005 / EN 485-2 mechanical property matrices across 57 official DoP PDFs for AA 3003 (24 DoPs), AA 5052 (25 DoPs), and AA 5083 (8 DoPs)',
    'Verified marine classification approvals: DNV AMMM00002Z2 & IRS 2023WAQC025 (5083 hot-rolled sheets/plates/coils) and DNV GL AMMM00002UC (VL 6061 & VL 6082 extruded solids, hollows, and profiles)',
    'Verified EU Construction Products Regulation conformity (Renukoot 1922-CPR-1901: EN 15088:2005 / EN 755-1 & 755-2) and BIS IS 733:1983 (Kuppam Works)',
    'Lightweight strength-to-weight advantage, corrosion resistance, high electrical/thermal conductivity, and infinite recyclability documented across Hindalco’s official industry solutions',
  ],
  selectionConsiderations: [
    'Always specify BOTH alloy grade and temper (e.g., O, H14, H22, H32, H111, H321, T4, T5, or T6) along with product form and thickness—Hindalco DoP mechanical limits vary materially by temper and gauge.',
    'Do not extrapolate flat-rolled mechanical properties (EN 485-2) to extruded tubes, bars, or sections (EN 755-2); each product form carries distinct governing specifications.',
    'Where Hindalco does not publish public chemical percentage tables, quantitative physical constants, or MPa tables online (e.g., 1100, 2024, 6061, 6063, 6082, 7075), Global Metal Hub marks those fields as requiring verification from official Hindalco TDS/MTC rather than substituting non-Hindalco sources.',
    'Global Metal Hub operates independently as a supplier, stockist, and exporter and is not Hindalco Industries Limited or an authorised Hindalco distributor.',
  ],
  governingStandards: ALUMINIUM_MATERIAL_GOVERNING_STANDARDS,
  typicalSurfaceFinishes: [
    'Standard Mill Rolled & Mill Extruded Finish',
    'Tension-Levelled, Degreased & Blemish-Free Cold-Rolled Sheet Finish (Belur / Taloja / Mouda)',
    'Anodising (including up to 8 m profiles at Silvassa) & QUALICOAT 2026 Architectural Powder Coating (Kuppam)',
    'Patterned / Flooring Anti-Skid Sheets & Corrugated Roofing Profiles (Belur / Everlast)',
  ],
  inspectionAndDocumentation: [
    'EN 15088:2005 CE Declarations of Performance (Hirakud FRP — TÜV NORD 0045; Renukoot — Dedal 1922)',
    'NABL ISO/IEC 17025:2017 accredited laboratory testing competence (Renukoot TC-16637, Hirakud TC-12288, Alupuram TC-11109, Belur TC-5911 & HAAL)',
    'Marine classification survey & H321 metallographic/corrosion testing (DNV AMMM00002Z2, IRS 2023WAQC025, DNV GL AMMM00002UC)',
    'Aerospace Class-A Ultrasonic Testing (UT), AlScan™ hydrogen & Z-Met™ inclusion evaluation (HAAL AS9100)',
  ],
  faqs: [
    {
      id: 'mat-al-hindalco-1',
      question: 'Why does Global Metal Hub cite Hindalco as its exclusive technical reference for Aluminium?',
      answer:
        'To maintain strict single-source technical traceability across our Aluminium catalogue, every verified mechanical property, temper designation, dimensional approval, and standard on our Aluminium pages is sourced exclusively from official Hindalco Industries Limited (hindalco.com) and Hindalco-Almex Aerospace Limited (hindalcoalmex.com) documents. Global Metal Hub operates independently as a supplier, stockist, and exporter and does not claim to be Hindalco or an authorised Hindalco distributor.',
    },
    {
      id: 'mat-al-hindalco-2',
      question: 'Which Aluminium grades have published Hindalco quantitative mechanical tables on this site?',
      answer:
        'Official Hindalco Hirakud-FRP EN 15088:2005 / EN 485-2 Declarations of Performance provide complete verified transverse UTS, 0.2% offset yield strength, and 50 mm gauge-length elongation tables for AA 3003 (24 DoPs: O, H14, H16, H18, H22, H24), AA 5052 (25 DoPs: O, H14, H18, H22, H32, H34, H36, H38), and AA 5083 (8 DoPs: O, H111) flat-rolled products. For alloys and product forms where Hindalco does not publicly post numerical tables online, values are explicitly marked as requiring verification from official Hindalco TDS/MTC.',
    },
    {
      id: 'mat-al-hindalco-3',
      question: 'Why are chemical composition percentage tables marked as requiring verification on Aluminium pages?',
      answer:
        'Official Hindalco web pages and hosted PDFs reference governing chemical composition standards (such as EN 573 / EN 573-1, EN 15088:2005, IS 733:1983, DNV, IRS, and HAAL AS9100 specifications) rather than publishing alloy-by-alloy element percentage tables publicly online. Rather than filling gaps from non-Hindalco third-party websites, Global Metal Hub discloses this transparently and confirms verified chemistry via official Hindalco TDS and accredited Mill Test Certificates on order.',
    },
  ],
}

/**
 * Strictly Hindalco-documented alloy designations only (zero third-party UNS/DIN/JIS guesses).
 */
export const ALUMINIUM_GRADE_EQUIVALENTS: Readonly<
  Record<string, GradeEquivalentEntry>
> = {
  'al-1100': {
    gradeId: 'al-1100',
    enName: 'AA 1100 (Hindalco Designation)',
    notes:
      'Referenced as AA 1100 on Hindalco Batteries & Renewable Energy documentation. Additional international cross-references (UNS/DIN/JIS) are not published on hindalco.com and are confirmed per order standard.',
  },
  'al-2024': {
    gradeId: 'al-2024',
    enName: '2024 (HAAL 2xxx Hard Alloy)',
    notes:
      'Listed as Alloy 2024 in Hindalco-Almex Aerospace Limited (HAAL) cast billet and cast slab specifications. Other international designations are confirmed against official Hindalco/HAAL TDS on enquiry.',
  },
  'al-3003': {
    gradeId: 'al-3003',
    enNumber: 'EN AW-3003',
    enName: 'AA 3003',
    notes:
      'Designations verified in Hindalco Hirakud-FRP EN 15088:2005 DoPs (AA 3003) and Renukoot Dedal Certificate 1922-CPR-1901 (EN AW-3003 per EN 573-1).',
  },
  'al-5052': {
    gradeId: 'al-5052',
    enNumber: 'EN AW-5052',
    enName: 'AA 5052',
    notes:
      'Designations verified in Hindalco Hirakud-FRP EN 15088:2005 DoPs (AA 5052) and Renukoot Dedal Certificate 1922-CPR-1901 (EN AW-5052 per EN 573-1).',
  },
  'al-5083': {
    gradeId: 'al-5083',
    enNumber: 'AA 5083 / NV 5083',
    enName: '5083 (DNV / IRS / HAAL)',
    notes:
      'Designations verified in Hindalco Hirakud-FRP EN 15088:2005 DoPs (AA 5083), DNV AMMM00002Z2 (NV 5083), IRS 2023WAQC025 (5083), and HAAL Cast Billets (5083).',
  },
  'al-6061': {
    gradeId: 'al-6061',
    enNumber: 'EN AW-6061',
    enName: 'VL 6061 / 6061',
    notes:
      'Designations verified in Hindalco Renukoot Certificate 1922-CPR-1901 (EN AW-6061 per EN 573-1), Alupuram DNV GL AMMM00002UC (VL 6061), and HAAL Cast Billets & Slabs (6061).',
  },
  'al-6063': {
    gradeId: 'al-6063',
    enNumber: 'EN AW-6063',
    enName: 'AA 6063 / IS 63400 (IS 733)',
    notes:
      'Designations verified in Hindalco Renukoot Certificate 1922-CPR-1901 (EN AW-6063), Primary Ready Reckoner (AA 6063 billets), and Kuppam BIS IS 733:1983 licence (IS 63400 T4/T5).',
  },
  'al-6082': {
    gradeId: 'al-6082',
    enNumber: 'EN AW-6082',
    enName: 'VL 6082 / IS 64430 (IS 733)',
    notes:
      'Designations verified in Hindalco Renukoot Certificate 1922-CPR-1901 (EN AW-6082), Alupuram DNV GL AMMM00002UC (VL 6082), Kuppam BIS IS 733:1983 (IS 64430 T6), and HAAL Cast Billets (6082).',
  },
  'al-7075': {
    gradeId: 'al-7075',
    enNumber: 'EN AW-7075',
    enName: '7075 (Aerospace Hard Alloy)',
    notes:
      'Designations verified in Hindalco Renukoot Certificate 1922-CPR-1901 (EN AW-7075), Hindalco Defence Extrusions (7075 aircraft rods), and HAAL Cast Billets & Slabs (7075).',
  },
}

export const ALUMINIUM_GRADE_PROFILES: Readonly<
  Record<string, GradeTechnicalProfile>
> = {
  'al-1100': {
    gradeId: 'al-1100',
    overview:
      'Aluminium 1100 (AA 1100) is documented by Hindalco within its battery-grade and flat-rolled aluminium portfolio for high purity, outstanding electrical and thermal conductivity, high elongation, and corrosion resistance. Global Metal Hub supplies AA 1100 across sheets, plates, coils, circles, wire, and round bars with technical specifications confirmed against official Hindalco documentation upon enquiry.',
    keyCharacteristics: [
      'Explicitly listed by Hindalco among its four developed battery-grade alloys (including AA 1100) engineered for high elongation, tensile strength, and electrical conductivity',
      'High-purity flat-rolled and foil-conversion alloy supporting barrier protection, thermal dissipation, and clean forming',
      '100% recyclable aluminium product platform supported by ASI-certified Hindalco rolling facilities (Belur, Mouda, Taloja, Hirakud FRP)',
    ],
    advantages: [
      'Combines high purity with conductivity and ductility suited for battery cathode foil stock, electrical/thermal transfer, and deep-drawn cookware circles',
      'Corrosion-resistant and lightweight for packaging, consumer durables, and clean-energy applications',
    ],
    limitations: [
      'Hindalco does not publicly publish element-by-element chemical limits, MPa mechanical tables, or numerical physical constants for AA 1100 on hindalco.com—verify exact temper and strength via official Hindalco TDS/MTC before design release',
      'Not positioned by Hindalco for heavy structural or aerospace load-bearing duties (where Hindalco specifies 5083, 6xxx, 2024, or 7075 alloys)',
    ],
    heatTreatment:
      'Non-heat-treatable alloy series; specific annealing and cold-rolled temper conditions (such as O or H-series tempers) are confirmed from official Hindalco technical documentation per product form.',
    weldingAndFabrication:
      'Hindalco highlights malleability, deep drawing, roll forming, slitting, and circle punching across its flat-rolled aluminium facilities (Belur, Mouda, Taloja). Confirm exact welding/brazing filler parameters per project procedure.',
    surfaceFinishes: [
      'Standard Mill Rolled Finish',
      'Tension-Levelled & Degreased Finish (Belur)',
      'Clean Battery / Foil-Stock Surface (Mouda)',
    ],
    inspectionAndTesting: [
      'NABL ISO/IEC 17025:2017 accredited testing laboratories (Renukoot, Belur, Hirakud FRP)',
      'Order-specific chemical, mechanical, conductivity, and dimensional certification supplied via Mill Test Certificate',
    ],
    packagingAndSupply:
      'Supplied by Global Metal Hub (independent supplier, stockist, and exporter) in moisture-protected interleaved export pallets, coils, and boxed circles.',
    applicationDetails: [
      {
        sector: 'Batteries & Clean Energy',
        explanation:
          'Hindalco explicitly documents AA 1100 among its battery-grade alloys developed for lithium-ion battery cathode foils, EV energy storage systems, and high-conductivity energy components.',
      },
      {
        sector: 'Consumer Durables & Heat Transfer',
        explanation:
          'Flat-rolled sheets, coils, and Belur-punched circles serving cookware, fin stock, lamp caps, lighting reflectors, and electronic thermal shields.',
      },
      {
        sector: 'Electrical & Packaging',
        explanation:
          'Conductors, cable wraps, and hygienic barrier/packaging conversions referencing Hindalco EN 573 and Mouda rolling capabilities.',
      },
    ],
  },

  'al-2024': {
    gradeId: 'al-2024',
    overview:
      'Aluminium 2024 is a 2xxx-series hard aluminium alloy documented by Hindalco-Almex Aerospace Limited (HAAL — Hindalco’s aerospace subsidiary) in homogenised, UT Class-A cast billets (178–1060 mm dia) and aerospace rolling slabs (420 mm and 520 mm thick × 1620 mm wide) as raw material stock for aerospace, defence, and high-precision forged, flat-rolled, and extruded components.',
    keyCharacteristics: [
      'Explicitly listed by Hindalco-Almex Aerospace Limited (HAAL) for both Cast Billets (178–1060 mm dia) and Cast Slabs (420/520 mm × 1620 mm)',
      'Produced using Almex CASTRIGHT II™ PLC casting and LARS™ liquid aluminium refining for stringent aerospace internal soundness',
      'Supported by HAAL AS9100, ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, and ISO/IEC 17025:2017 laboratory testing',
    ],
    advantages: [
      'High-performance 2xxx hard-alloy platform designed for demanding aerospace, defence, and transport structural applications',
      'Ultrasonic Class-A testing, AlScan™ hydrogen control, and Z-Met™ inclusion measurement ensure high metallurgical integrity on feedstock',
    ],
    limitations: [
      'Hindalco and HAAL do not publicly publish wrought 2024 chemical composition percentages, temper-specific MPa mechanical tables, or numerical physical constants online—all numerical acceptance limits require verification from official Hindalco/HAAL TDS/MTC',
      'Requires aerospace-grade processing, heat-treatment control, and protective finishing confirmed to end-use specification',
    ],
    heatTreatment:
      '2xxx-series hard alloy processed through homogenising at HAAL and supplied in T, O, or F wrought tempers per customer technical specifications (Hindalco Defence). Exact solution heat-treatment and aging parameters are confirmed via official Hindalco/HAAL TDS.',
    weldingAndFabrication:
      'HAAL 2024 billets and slabs serve as feedstock for rolling, forging, ring-rolling, extrusion, and precision CNC machining; exact joining and machining procedures are confirmed against order aerospace standards.',
    surfaceFinishes: [
      'Mill Rolled / Extruded Finish',
      'Scalped or Unscalped Billet Feedstock (HAAL)',
      'Aerospace Protective Surface Treatments (enquiry-based)',
    ],
    inspectionAndTesting: [
      'Class-A Ultrasonic Testing (UT), AlScan™ hydrogen analysis, Z-Met™ inclusion analysis, gas porosity detection, and metallographic image analysis (HAAL)',
      'AS9100 & ISO/IEC 17025:2017 testing competence and order Mill Test Certificates',
    ],
    packagingAndSupply:
      'Moisture-protected wooden export crates with full batch, cast-lot, and ultrasonic test traceability coordinated by Global Metal Hub.',
    applicationDetails: [
      {
        sector: 'Aerospace & Space',
        explanation:
          'HAAL documents 2024 cast billets and rolling slabs as feedstock for civil and military aircraft, launch vehicles, satellites, and CEMILAC airworthy components.',
      },
      {
        sector: 'Defence & Land Systems',
        explanation:
          'Hindalco Defence documents 2xxx hard-alloy solutions for missile systems, land systems, ordnance factories, and forged/machined defence hardware.',
      },
      {
        sector: 'Precision Transport & Semiconductor Equipment',
        explanation:
          'HAAL lists aerospace, defence, transport, and semiconductor sectors among industries served by its hard-alloy billet and slab portfolio.',
      },
    ],
  },

  'al-3003': {
    gradeId: 'al-3003',
    overview:
      'Aluminium 3003 (AA 3003 / EN AW-3003) is one of Hindalco’s most comprehensively documented flat-rolled wrought alloys, backed by 24 official Hindalco Hirakud-FRP Declarations of Performance under EN 15088:2005 / EN 485-1,2,3,4 across 6 tempers (O, H14, H16, H18, H22, H24) from 0.20 mm to 4.0 mm, plus Renukoot EU CPR Certificate 1922-CPR-1901 covering EN AW-3003 structural extruded tubes and sections under EN 755-1 & 755-2.',
    keyCharacteristics: [
      '24 verified Hindalco Hirakud-FRP EN 15088:2005 DoPs declaring exact transverse UTS (95–135 MPa in O up to 190 MPa in H18), 0.2% offset yield (≥ 35 MPa in O up to ≥ 170 MPa in H18), and 50 mm GL elongation (up to ≥ 23% in O)',
      'Certified for both Flat Rolled Products (Hirakud FRP — EN 485-1,2,3,4) and Extruded Tubes/Sections (Renukoot 1922-CPR-1901 — EN 755-1 & 755-2)',
      'AA 3003-H24 (3.0–4.0 mm) DoP additionally declares 2T bendability at 90° and regulated substances < 50 ppm',
    ],
    advantages: [
      'Broad, verified Hirakud-FRP temper matrix (O, H14, H16, H18, H22, H24) allowing engineers to balance formability (≥ 15–23% elongation in O) against higher work-hardened yield strength (≥ 125–170 MPa)',
      'Lightweight, corrosion-resistant, infinitely recyclable flat-rolled platform suited for high-volume roofing, cladding, HVAC fin/tube, and cookware circle conversion',
    ],
    limitations: [
      'Published Hindalco DoP mechanical data applies strictly to flat-rolled gauges 0.20–4.0 mm—plates > 4.0 mm and extruded AA 3003 tubes (EN 755-2) require Hindalco TDS/MTC verification',
      'Hirakud-FRP EN 15088:2005 DoPs mark Weldability, Fatigue Strength, and Durability (against corrosion) as "No Performance Determined" and do not publish chemical % or hardness tables publicly online',
    ],
    heatTreatment:
      'Non-heat-treatable flat-rolled alloy; mechanical properties are controlled via annealing (O), cold-rolled strain hardening (H14, H16, H18), and strain hardening with partial annealing (H22, H24) as verified across Hindalco Hirakud-FRP DoPs.',
    weldingAndFabrication:
      'Demonstrates strong cold formability (up to 23% minimum elongation in O temper and declared 2T at 90° bendability in H24 3.0–4.0 mm DoP); Hindalco flat-rolled facilities support slitting, cut-to-length shearing, tension levelling, roll-forming, and circle punching.',
    surfaceFinishes: [
      'Standard Mill Rolled Finish',
      'Tension-Levelled & Degreased Finish (Belur)',
      'Corrugated / Troughed Architectural Cladding Profiles (Everlast)',
      'Mill Extruded Finish (Renukoot EN AW-3003 Tubes)',
    ],
    inspectionAndTesting: [
      'EN 15088:2005 / EN 485-2 Factory Production Control audited by TÜV NORD (Notified Body 0045) for flat-rolled products',
      'EN 15088:2005 / EN 755-1 & 755-2 Factory Production Control audited by Dedal (Notified Body 1922) for Renukoot extrusions',
      'NABL ISO/IEC 17025:2017 laboratory testing (Hirakud FRP, Belur, Renukoot)',
    ],
    packagingAndSupply:
      'Supplied by Global Metal Hub in waterproof interleaved export pallets, coils, boxed circles, and capped tube bundles with full lot and temper marking.',
    applicationDetails: [
      {
        sector: 'Building, Construction & Structural Cladding',
        explanation:
          'Hindalco Hirakud-FRP DoPs designate AA 3003 flat-rolled stock for internal and external load-bearing structural and constructional work, complementing corrugated roofing and architectural panels.',
      },
      {
        sector: 'HVAC, Heat Transfer & Industrial Machinery',
        explanation:
          'Sheet, coil, and Renukoot-certified EN AW-3003 extruded tubes for fin stock, thermal exchangers, enclosures, and HVAC ducting/equipment.',
      },
      {
        sector: 'Consumer Durables & Packaging',
        explanation:
          'Belur-punched circles and cold-rolled sheets for pressure cookers, cookware, closures, and general formed industrial containers.',
      },
    ],
  },

  'al-5052': {
    gradeId: 'al-5052',
    overview:
      'Aluminium 5052 (AA 5052 / EN AW-5052) is backed by 25 official Hindalco Hirakud-FRP Declarations of Performance under EN 15088:2005 / EN 485-1,2,3,4 across 8 tempers (O, H14, H18, H22, H32, H34, H36, H38) spanning 0.15 mm to 4.80 mm—delivering verified transverse UTS from 170–215 MPa (O) up to ≥ 270 MPa (H18/H38) and 0.2% proof stress up to ≥ 240 MPa.',
    keyCharacteristics: [
      '25 verified Hindalco Hirakud-FRP EN 15088:2005 DoPs spanning 8 tempers (O, H14, H18, H22, H32, H34, H36, H38) and gauges from 0.15 mm to 4.80 mm',
      'Verified H32 / H22 flat-rolled benchmark: 210–260 MPa UTS, ≥ 130 MPa 0.2% offset yield strength, and ≥ 5–10% elongation on 50 mm GL (0.20–4.80 mm)',
      '5xxx series sheet capability also highlighted by Hindalco Personal Mobility for EV battery enclosure top/bottom cover sheets alongside corrosion-resistant flat-rolled applications',
    ],
    advantages: [
      'Higher declared flat-rolled yield and tensile strength than AA 3003 across equivalent H-tempers while maintaining verified forming ductility (≥ 12–18% elongation in O temper; ≥ 5–10% in H32/H22)',
      'Thermally stabilised H3x tempers (H32, H34, H36, H38) provide consistent mechanical properties across industrial sheet, coil, plate, and circle conversions',
    ],
    limitations: [
      'Published Hindalco DoP mechanical data applies up to 4.80 mm (H22/H32), 4.0 mm (H14/H36), 3.20 mm (O), and 3.0 mm (H18/H34/H38); heavier AA 5052 plates require Hindalco TDS/MTC verification',
      'Elemental composition percentages, hardness values, and numerical physical constants are not published in Hindalco online PDFs and must be confirmed via official Hindalco TDS/MTC',
    ],
    heatTreatment:
      'Non-heat-treatable 5xxx series alloy; strength and ductility are controlled via annealing (O), strain hardening (H14, H18), partial annealing (H22), and low-temperature thermal stabilisation (H32, H34, H36, H38) as verified in Hindalco Hirakud-FRP DoPs.',
    weldingAndFabrication:
      'Engineered for cold rolling, slitting, shearing, circle punching, and formed sheet-metal fabrication across Hindalco Hirakud FRP, Belur, and Taloja plants. Welding procedures are qualified to applicable project codes.',
    surfaceFinishes: [
      'Standard Mill Rolled Finish',
      'Tension-Levelled & Degreased Cold-Rolled Surface',
      'Protective Interleaved Export Sheet / Coil Finish',
    ],
    inspectionAndTesting: [
      'EN 15088:2005 / EN 485-2 Factory Production Control audited by TÜV NORD (Notified Body 0045)',
      'IATF 16949:2016 rolled-product automotive QMS (Taloja) & NABL ISO/IEC 17025:2017 lab accreditation',
    ],
    packagingAndSupply:
      'Interleaved flat sheets, plates, coils, and circles packed on moisture-sealed wooden export pallets by Global Metal Hub.',
    applicationDetails: [
      {
        sector: 'EV Mobility & Commercial Transport',
        explanation:
          'Hindalco Personal Mobility documents 5xxx alloy top and bottom cover sheets for automotive/EV battery enclosures alongside transport body and panel sheet stock.',
      },
      {
        sector: 'Construction & Industrial Sheet Fabrication',
        explanation:
          'Hirakud-FRP EN 15088:2005 DoPs certify AA 5052 flat-rolled products for internal and external load-bearing structural and constructional works, industrial cabinets, and formed enclosures.',
      },
      {
        sector: 'Consumer Durables & General Engineering',
        explanation:
          'Sheets, coils, and Belur circles serving durable panels, appliance components, and corrosion-resistant sheet-metal assemblies.',
      },
    ],
  },

  'al-5083': {
    gradeId: 'al-5083',
    overview:
      'Aluminium 5083 (AA 5083 / NV 5083) is Hindalco’s premier marine-approved rolled alloy, holding 8 official Hirakud-FRP EN 15088:2005 DoPs (O & H111 tempers, 0.20–4.0 mm: 275–350 MPa UTS, ≥ 125 MPa yield, ≥ 11–15% elongation), DNV Works Approval AMMM00002Z2 (NV 5083 H321, 2 < t ≤ 8 mm), Indian Register of Shipping Approval 2023WAQC025 (5083 O/H111/H321, 3–8 mm, max width 1550 mm), and HAAL 5083 homogenised aerospace/defence cast billets.',
    keyCharacteristics: [
      '8 verified Hindalco Hirakud-FRP EN 15088:2005 DoPs declaring 275–350 MPa transverse UTS, ≥ 125 MPa 0.2% yield, and ≥ 11–15% elongation (50 mm GL) in O and H111 tempers (0.20–4.0 mm)',
      'Dual Marine Classification Approvals: DNV AMMM00002Z2 (NV 5083 H321, 2 < t ≤ 8 mm, max width 1200 mm) and IRS 2023WAQC025 (5083 O/H111/H321, 3–8 mm, max width 1550 mm; Belur & Taloja shearing/dispatch)',
      'HAAL explicitly produces 5083 homogenised UT Class-A cast billets (178–1060 mm dia) for defence, marine, and heavy industrial forging/extrusion feedstock',
    ],
    advantages: [
      'Delivers the highest declared O/H111 flat-rolled strength (275–350 MPa UTS) among Hindalco’s published EN 15088 DoP alloys while retaining ≥ 11–15% minimum elongation',
      'Marine ship-structural qualification backed by annual classification-society surveillance audits and accredited laboratory testing',
    ],
    limitations: [
      'IRS Certificate 2023WAQC025 Clause 2.10.3 mandates metallographic examination / corrosion resistance testing to surveyor satisfaction whenever 5083 is supplied in H321 marine temper',
      'Published Hindalco MPa tables cover flat-rolled 0.20–4.0 mm (O & H111) only—H321 marine mechanical limits, plates > 4.0 mm, and extruded 5083 bars/pipes/sections require official Hindalco TDS/MTC verification',
    ],
    heatTreatment:
      'Non-heat-treatable 5xxx series alloy; Hindalco marine and flat-rolled approvals verify O (annealed), H111 (annealed & lightly strain-hardened), and H321 (marine stabilised) tempers.',
    weldingAndFabrication:
      'Approved for ship-structural fabrication (hot-rolled coils, plates, sheets sheared at Belur/Taloja) and heavy defence/transport structures; confirm welding filler and marine classification procedures per project code.',
    surfaceFinishes: [
      'Hot-Rolled & Cold-Rolled Mill Finish',
      'Marine Survey Identification & Marking (IRS Pt. 2, Ch. 9, Section 2.17)',
      'Mill Extruded / Cast Billet Surface (bars, sections & HAAL billets)',
    ],
    inspectionAndTesting: [
      'EN 15088:2005 / EN 485-2 TÜV NORD 0045 Factory Production Control (Hirakud FRP)',
      'DNV AMMM00002Z2 & IRS 2023WAQC025 ship-structural works approval with Clause 2.10.3 H321 metallographic/corrosion testing',
      'NABL ISO/IEC 17025:2017 accredited laboratory testing & HAAL Class-A UT on billets',
    ],
    packagingAndSupply:
      'Timber-dunnaged waterproof marine plate packs and strapped bundles with full lot, alloy, temper, and survey marking.',
    applicationDetails: [
      {
        sector: 'Marine & Shipbuilding',
        explanation:
          'Directly approved by DNV (AMMM00002Z2) and Indian Register of Shipping (2023WAQC025) for ship-structural hot-rolled coils, plates, and sheets in O, H111, and H321 tempers.',
      },
      {
        sector: 'Commercial Transport & Rail',
        explanation:
          'Hirakud FRP documents aluminium rolled solutions for railway wagons, buses, bulkers, and trailers requiring lightweight corrosion-resistant structural plates.',
      },
      {
        sector: 'Defence & Heavy Construction',
        explanation:
          'Hindalco Defence and HAAL list 5xxx alloys (including 5083 billets) for naval/land systems, mobile bridges, and load-bearing constructional work under EN 15088:2005.',
      },
    ],
  },

  'al-6061': {
    gradeId: 'al-6061',
    overview:
      'Aluminium 6061 (EN AW-6061 / VL 6061) is one of Hindalco’s core structural 6xxx-series alloys, certified across Renukoot EU CPR 1922-CPR-1901 (EN 15088:2005 / EN 755-1 & 755-2 extruded rods, bars, squares, angles, channels, round/rectangular/square tubes, and profiles), Alupuram DNV GL AMMM00002UC (VL 6061 extruded solids ≤ 120 mm, hollows ≤ 35 mm, profiles ≤ 15 mm in T4, T5, T6), and Hindalco-Almex Aerospace (HAAL) cast billets (178–1060 mm dia) & rolling slabs (420/520 mm thick).',
    keyCharacteristics: [
      'Certified under Renukoot 1922-CPR-1901 (EN 15088:2005 / EN 755-1 & 755-2 / EN 573-1) across solid bars, hollow tubes, angles, channels, and structural profiles',
      'Approved under Alupuram DNV GL AMMM00002UC (VL 6061) for marine extruded solids (round, rectangular, square, hexagon ≤ 120 mm), hollows (≤ 35 mm), and regular profiles (≤ 15 mm) in T4, T5, and T6 tempers',
      'Supplied as HAAL homogenised UT Class-A aerospace cast billets and rolling slabs for forged, ring-rolled, flat-rolled, and extruded aerospace/defence parts',
    ],
    advantages: [
      'Versatile heat-treatable 6xxx structural alloy spanning 11 product forms in the Global Metal Hub catalogue (pipes, tubes, plates, sheets, all bar profiles, structural sections, and enquiry-verified fittings/flanges)',
      'Backed across Hindalco’s AS9100D, IATF 16949:2016, DNV GL, EU CPR, and NABL ISO/IEC 17025:2017 certified manufacturing ecosystem',
    ],
    limitations: [
      'Hindalco does not publicly publish quantitative chemical percentage tables, MPa mechanical tables, or numerical physical constants for 6061 on hindalco.com—verify exact temper- and form-specific values via official Hindalco TDS/MTC',
      'Finished pipe fittings and pressure-class flanges are not published in Hindalco’s online product catalogue; Global Metal Hub confirms fitting/flange dimensional codes per order documentation',
    ],
    heatTreatment:
      'Heat-treatable 6xxx alloy explicitly approved by Hindalco Alupuram (DNV GL AMMM00002UC) in T4, T5, and T6 tempers (Alupuram operates dedicated solutionising furnaces and heat-treatment facilities; Personal Mobility confirms T4, T6, and annealing).',
    weldingAndFabrication:
      'Hindalco Personal Mobility and Commercial Transport document robotic/manual CMT and TIG welding, CNC cutting and 3/4-axis machining, hydroforming, anodising, and powder coating for 6xxx structural extrusions.',
    surfaceFinishes: [
      'Mill Extruded & Mill Rolled Finish',
      'Anodised Finish (including up to 8 m profiles at Silvassa)',
      'Powder-Coated Finish (Silvassa / Kuppam QUALICOAT 2026)',
    ],
    inspectionAndTesting: [
      'EN 15088:2005 / EN 755-1 & 755-2 Factory Production Control (Renukoot 1922-CPR-1901)',
      'DNV GL marine classification approval (Alupuram AMMM00002UC) & AS9100D / IATF 16949:2016 QMS',
      'NABL ISO/IEC 17025:2017 lab testing (Renukoot TC-16637 & Alupuram TC-11109) + HAAL Class-A UT on aerospace feedstock',
    ],
    packagingAndSupply:
      'Moisture-protected wooden export crates, interleaved plates/sheets, and strapped bar/pipe/section bundles supplied independently by Global Metal Hub.',
    applicationDetails: [
      {
        sector: 'Marine & Commercial Transport',
        explanation:
          'DNV GL marine-approved extruded solids, hollows, and profiles (VL 6061), all-aluminium truck bodies (Maxloader™), propeller-shaft tubes, and crash management structures.',
      },
      {
        sector: 'EV Mobility & Renewable Energy',
        explanation:
          'Hindalco Personal Mobility and Batteries & Energy highlight 6xxx extrusions for EV battery enclosures, multi-mandrel battery frames, cycle components, and solar PV mounting structures.',
      },
      {
        sector: 'Aerospace, Defence & Industrial Machinery',
        explanation:
          'HAAL 6061 cast billets/slabs and Renukoot AS9100D/EN 15088 extrusions serving aerospace/defence hardware, automation components, pneumatic systems, and structural frames.',
      },
    ],
  },

  'al-6063': {
    gradeId: 'al-6063',
    overview:
      'Aluminium 6063 (AA 6063 / EN AW-6063 / IS 63400) is Hindalco’s flagship architectural, electrical, and precision extrusion alloy—documented across Primary Aluminium AA 6063 billets (5" to 9" diameters), Renukoot EU CPR 1922-CPR-1901 (EN 15088:2005 / EN 755-1 & 755-2 for rods, flats, squares, angles, channels, round/rectangular/square tubes, and profiles), Kuppam BIS IS 733:1983 (IS 63400 in T4 & T5 tempers) and QUALICOAT 2026 architectural coating, and Silvassa’s automated 6xxx extrusion plant.',
    keyCharacteristics: [
      'Explicitly listed in Hindalco’s Primary Ready Reckoner (23 Dec 2026) as AA 6063 billets (5", 6", 7", 8", 9" diameters)',
      'Certified under Renukoot 1922-CPR-1901 (EN AW-6063 — EN 15088:2005 / EN 755-1 & 755-2) and Kuppam BIS IS 733:1983 (IS 63400 T4 & T5 up to 101 mm width, 8 mm thickness, 60 mm dia)',
      'Paired with Hindalco Kuppam QUALICOAT 2026 (6-stage pretreatment) powder coating and Silvassa’s 8-metre anodising and vertical powder-coating lines',
    ],
    advantages: [
      'Exceptional anodising quality, dimensional precision, and surface finish highlighted across Hindalco Building & Construction and Extrusions documentation',
      'Strong heat-transfer capability and lightweight conductivity for extruded heat sinks, LED profiles, electric motor housings, and electrical busbars',
    ],
    limitations: [
      'Hindalco does not publicly publish element-by-element chemical limits, MPa mechanical tables, or numerical physical constants for AA 6063 on hindalco.com—verify exact T4/T5/T6 values via official Hindalco TDS/MTC',
      'For marine classification structural profiles (DNV GL AMMM00002UC) or heavier structural loads, evaluate Hindalco-certified VL 6061 or VL 6082',
    ],
    heatTreatment:
      'Heat-treatable 6xxx extrusion alloy; Kuppam BIS IS 733:1983 explicitly endorses IS 63400 in T4 and T5 tempers, while Hindalco extrusion plants also operate solutionising and artificial aging furnaces for T6 where specified.',
    weldingAndFabrication:
      'Extrudes into intricate solid, hollow, and architectural profiles across Renukoot, Alupuram, Kuppam, and Silvassa (7"/8"/10" presses), supporting CNC cutting, drilling, machining, anodising, and QUALICOAT powder coating.',
    surfaceFinishes: [
      'Architectural Anodising Quality (up to 8 m profiles at Silvassa)',
      'QUALICOAT 2026 6-Stage Pretreatment Powder Coating (Kuppam)',
      'Mill Extruded Finish',
    ],
    inspectionAndTesting: [
      'EN 15088:2005 / EN 755-1 & 755-2 Factory Production Control (Renukoot 1922-CPR-1901)',
      'BIS Licence CM/L-6600084716 under IS 733:1983 (Kuppam) & QUALICOAT 2026 Licence 5203',
      'IATF 16949:2016 (Kuppam, Silvassa, Renukoot) & NABL ISO/IEC 17025:2017 lab testing',
    ],
    packagingAndSupply:
      'Film/paper-interleaved architectural bundles and strapped wooden export boxes preventing surface blemishes during handling and shipping.',
    applicationDetails: [
      {
        sector: 'Building, Architecture & Fenestration',
        explanation:
          'Hindalco Building & Construction documents extruded profiles for doors and windows, curtain wall systems, facades, skylight profiles, thermal breaks, formwork, ladders, and scaffolding.',
      },
      {
        sector: 'Electrical, Power & Thermal Management',
        explanation:
          'Hindalco Electrical & Power highlights extruded heat-sink profiles, LED light fittings, electric motor housings, and flat/tubular busbars (weighing up to 70% less than copper).',
      },
      {
        sector: 'Solar Mounting & Industrial Machinery',
        explanation:
          'Photovoltaic ground/roof mounting systems, pneumatic enclosures, conveyor systems, and textile/automation framing.',
      },
    ],
  },

  'al-6082': {
    gradeId: 'al-6082',
    overview:
      'Aluminium 6082 (EN AW-6082 / VL 6082 / IS 64430) is a structural 6xxx-series alloy extensively certified across Hindalco’s extrusion and cast-house network: Renukoot EU CPR 1922-CPR-1901 (EN 15088:2005 / EN 755-1 & 755-2), Alupuram DNV GL AMMM00002UC (VL 6082 extruded solids ≤ 120 mm, hollows ≤ 35 mm, regular profiles ≤ 15 mm in T4, T5, T6), Kuppam BIS IS 733:1983 (IS 64430 T6 bars/rods/sections), and HAAL 6082 homogenised cast billets.',
    keyCharacteristics: [
      'Certified under Renukoot 1922-CPR-1901 (EN AW-6082 — EN 15088:2005 / EN 755-1 & 755-2) across rods, flats, squares, angles, channels, round/rectangular/square tubes, and profiles',
      'Approved under Alupuram DNV GL AMMM00002UC (VL 6082) for marine extruded solids (≤ 120 mm), hollows (≤ 35 mm), and regular profiles (≤ 15 mm) in T4, T5, and T6 tempers',
      'Endorsed under Kuppam BIS IS 733:1983 (IS 64430 in T6 temper) and produced as UT Class-A cast billets (178–1060 mm dia) by HAAL',
    ],
    advantages: [
      'Quadruple Hindalco institutional certification footprint (EU CPR EN 15088, DNV GL Marine, BIS IS 733, and HAAL Aerospace Billets)',
      'Well suited for structural load-bearing extrusions, marine classification profiles, transport chassis, and heavy industrial machinery frames',
    ],
    limitations: [
      'Hindalco does not publicly publish quantitative chemical percentage tables, MPa mechanical tables, or numerical physical constants for 6082 online—verify exact temper- and form-specific values via official Hindalco TDS/MTC',
      'Flat-rolled 6082 plates and sheets are not covered in Hindalco’s public Hirakud-FRP EN 15088 DoPs; verify plate/sheet tempers and properties directly via Hindalco TDS on enquiry',
    ],
    heatTreatment:
      'Heat-treatable 6xxx structural alloy explicitly approved in T4, T5, and T6 tempers (Alupuram DNV GL AMMM00002UC) and T6 temper (Kuppam BIS IS 733:1983 for IS 64430).',
    weldingAndFabrication:
      'Supported across Hindalco’s extrusion, solutionising/heat-treatment, CNC cutting/machining, robotic/manual welding, anodising, and powder-coating capabilities (Alupuram, Renukoot, Kuppam, Silvassa).',
    surfaceFinishes: [
      'Mill Extruded & Mill Rolled Finish',
      'Anodised Finish (enquiry-based)',
      'Powder-Coated Finish (Silvassa / Kuppam QUALICOAT 2026)',
    ],
    inspectionAndTesting: [
      'EN 15088:2005 / EN 755-1 & 755-2 Factory Production Control (Renukoot 1922-CPR-1901)',
      'DNV GL marine works approval (Alupuram AMMM00002UC) & BIS IS 733:1983 (Kuppam)',
      'IATF 16949:2016 QMS & NABL ISO/IEC 17025:2017 lab testing',
    ],
    packagingAndSupply:
      'Protected export pallets and timber-reinforced extrusion bundles supplied with full grade, temper, and lot identification.',
    applicationDetails: [
      {
        sector: 'Marine & Structural Construction',
        explanation:
          'DNV GL ship-structural extrusions (VL 6082 solids, hollows, profiles) and Renukoot EN 15088:2005 load-bearing structural sections, angles, channels, and tubes.',
      },
      {
        sector: 'Commercial Transport & Rail',
        explanation:
          'All-aluminium truck body extrusions (Maxloader™ at Alupuram), crash management components, EV battery frames, and transport structural sub-assemblies.',
      },
      {
        sector: 'Heavy Engineering & Industrial Machinery',
        explanation:
          'Structural bars, pipes, tubes, and CNC-machined frames for automation, conveyor systems, and heavy industrial equipment.',
      },
    ],
  },

  'al-7075': {
    gradeId: 'al-7075',
    overview:
      'Aluminium 7075 (EN AW-7075) is Hindalco’s premier 7xxx-series aerospace and defence hard alloy—explicitly documented across Hindalco Defence extruded aircraft rods (AS9100 Rev D), Renukoot EU CPR Certificate 1922-CPR-1901 (EN AW-7075 extruded rods, flats/bars, squares, and profiles under EN 15088:2005 / EN 755-1 & 755-2), and Hindalco-Almex Aerospace Limited (HAAL) UT Class-A cast billets (178–1060 mm dia) and rolling slabs (420/520 mm thick × 1620 mm wide).',
    keyCharacteristics: [
      'Explicitly named on Hindalco Defence Solutions for extruded aerospace aluminium rods used in modern aircraft (AS9100 Rev D certified)',
      'Certified under Renukoot 1922-CPR-1901 (EN AW-7075 — EN 15088:2005 / EN 755-1 & 755-2 / EN 573-1) for structural extruded rods, flats/bars, squares, and profiles',
      'Produced by HAAL as homogenised UT Class-A cast billets (178–1060 mm dia) and cast slabs (420/520 mm × 1620 mm) for aerospace/defence rolling, forging, and extrusion',
    ],
    advantages: [
      'Exceptional strength-to-weight ratio and aerospace metallurgical cleanliness verified via HAAL CASTRIGHT II™ casting, LARS™ refining, UT Class-A testing, AlScan™ hydrogen analysis, and Z-Met™ inclusion evaluation',
      'Backed by AS9100D (Renukoot & HAAL), AS9100:2016 (Alupuram), CEMILAC airworthy experience, and NABL ISO/IEC 17025:2017 laboratory competence',
    ],
    limitations: [
      'Hindalco and HAAL do not publicly publish quantitative chemical element tables, temper-specific MPa mechanical tables, or numerical physical constants for 7075 online—verify all numerical design limits via official Hindalco/HAAL TDS and MTC',
      'Aerospace/defence 7075 procurement requires strict specification of temper, ultrasonic inspection class, and protective surface treatment at quotation stage',
    ],
    heatTreatment:
      'Heat-treatable 7xxx aerospace hard alloy; HAAL homogenises cast billets and slabs prior to downstream rolling/forging/extrusion, and Hindalco Defence supplies hard alloys in T, O, or F tempers per customer specification. Exact aging tempers are verified via Hindalco/HAAL TDS.',
    weldingAndFabrication:
      'Engineered primarily for precision CNC machining, forging, and aerospace mechanical assembly from extruded bars and rolled plates/slabs; confirm joining and surface-protection requirements against project aerospace standards.',
    surfaceFinishes: [
      'Mill Extruded & Mill Rolled Finish',
      'Scalped / Unscalped Cast Billet Feedstock (HAAL)',
      'Aerospace Protective Surface Treatments (enquiry-based)',
    ],
    inspectionAndTesting: [
      'AS9100D / AS9100:2016 Aerospace QMS (Renukoot, Alupuram & HAAL)',
      'Class-A Ultrasonic Testing (UT), AlScan™ hydrogen, Z-Met™ inclusion, and metallographic analysis (HAAL)',
      'EN 15088:2005 / EN 755-1 & 755-2 (Renukoot) & NABL ISO/IEC 17025:2017 accredited lab testing',
    ],
    packagingAndSupply:
      'Interleaved, moisture-sealed wooden export crates with complete cast-lot, UT class, and Mill Test Certificate traceability.',
    applicationDetails: [
      {
        sector: 'Aerospace & Aviation',
        explanation:
          'Hindalco Defence explicitly highlights extruded 7075 rods utilised in modern aircraft alongside HAAL 7075 cast billets and slabs for airworthy (CEMILAC), satellite, and launch-vehicle components.',
      },
      {
        sector: 'Defence Systems',
        explanation:
          'Missile systems, land systems, tank wheel forgings, ordnance components, and Pinaka pods utilizing 7xxx hard-alloy feedstock.',
      },
      {
        sector: 'Precision Machining & High-Load Engineering',
        explanation:
          'High-strength plates, sheets, and solid round, flat, square, and hex bars machined into precision tooling and stressed structural hardware.',
      },
    ],
  },
}
