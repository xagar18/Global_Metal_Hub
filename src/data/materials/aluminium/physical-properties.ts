/**
 * Global Metal Hub — Aluminium Physical Properties (Exclusive Hindalco Reference)
 *
 * STRICT SOURCE DISCIPLINE:
 * Hindalco does not publicly publish alloy-by-alloy numerical physical constants
 * (density in g/cm³, melting range °C, thermal conductivity W/m·K, CTE, elastic
 * modulus GPa, specific heat capacity) on hindalco.com or hindalcoalmex.com.
 * Hindalco DOES explicitly publish:
 *   - 61% IACS minimum electrical conductivity for EC Grade Wire Rod (9.5 mm) in
 *     Primary Ready Reckoner (23 Dec 2026).
 *   - Qualitative alloy/material characteristics across its official industry and
 *     product pages (lightweight — ~1/3 weight of galvanised steel roofing sheets,
 *     up to 70% lighter than copper extrusions; high strength-to-weight ratio;
 *     high electrical and thermal conductivity; corrosion resistance; infinite
 *     recyclability; non-pyrophobic/barrier properties).
 *
 * Accordingly, all 9 wrought grades carry `status: 'pending_verification'` with
 * `properties: []` (zero third-party ASM/MatWeb numerical tables!) while exposing
 * verified Hindalco qualitative physical & corrosion characteristics and an
 * explicit verification notice.
 */

import type { GradePhysicalProperties } from '../../../types/technical.ts'
import type { AluminiumPhysicalQualitativeProfile } from './types.ts'

function buildHindalcoPhysicalRecord(params: {
  gradeId: string
  sourceReference: string
  corrosionNotes: string
  temperatureNotes: string
}): GradePhysicalProperties {
  return {
    gradeId: params.gradeId,
    status: 'pending_verification',
    sourceReference: params.sourceReference,
    basisNote:
      'Quantitative alloy physical constants (density, melting range, thermal/electrical conductivity, modulus, thermal expansion, specific heat) are not publicly published by Hindalco online and require verification from official Hindalco technical documentation.',
    corrosionNotes: params.corrosionNotes,
    temperatureNotes: params.temperatureNotes,
    properties: [],
  }
}

export const ALUMINIUM_PHYSICAL_PROPERTIES: Readonly<
  Record<string, GradePhysicalProperties>
> = {
  'al-1100': buildHindalcoPhysicalRecord({
    gradeId: 'al-1100',
    sourceReference:
      'Hindalco Industries Limited — Batteries & Renewable Energy, Electrical & Power, and Flat Rolled Products pages.',
    corrosionNotes:
      'Hindalco highlights corrosion resistance and high purity for AA 1100 in battery cathode foil, clean-energy, and packaging/flat-rolled applications.',
    temperatureNotes:
      'Hindalco documents high electrical conductivity, thermal conductivity, and high elongation/workability for AA 1100 battery and thermal-transfer applications; numerical thermal constants require Hindalco TDS verification.',
  }),
  'al-2024': buildHindalcoPhysicalRecord({
    gradeId: 'al-2024',
    sourceReference:
      'Hindalco Industries Limited — Defence Solutions & Hindalco-Almex Aerospace Limited (Cast Billets & Cast Slabs).',
    corrosionNotes:
      'Hindalco positions 2xxx series hard alloys for aerospace and defence structural feedstock requiring stringent UT Class-A soundness and protective finishing per aerospace specifications; specific corrosion-rate data is confirmed via Hindalco/HAAL TDS.',
    temperatureNotes:
      'Engineered as a heat-treatable hard-alloy feedstock (homogenised billets and rolling slabs); numerical melting range, density, and conductivity values are not published on hindalco.com and are confirmed via Hindalco/HAAL documentation.',
  }),
  'al-3003': buildHindalcoPhysicalRecord({
    gradeId: 'al-3003',
    sourceReference:
      'Hindalco Industries Limited — Flat Rolled Products, Hirakud-FRP EN 15088:2005 DoPs, and Consumer Durables / Industrial pages.',
    corrosionNotes:
      'Hindalco flat-rolled aluminium solutions provide atmospheric corrosion resistance and barrier protection; note that Hirakud-FRP EN 15088:2005 DoPs record Durability (against corrosion) as "No Performance Determined" for general construction sheet supply.',
    temperatureNotes:
      'Hindalco highlights superior heat dissipation, thermal conductivity, lightweight formability, and infinite recyclability across flat-rolled sheets, coils, and circles; exact numerical physical constants require Hindalco TDS verification.',
  }),
  'al-5052': buildHindalcoPhysicalRecord({
    gradeId: 'al-5052',
    sourceReference:
      'Hindalco Industries Limited — Flat Rolled Products, Personal Mobility (5xxx cover sheets), and Hirakud-FRP DoPs.',
    corrosionNotes:
      'Hindalco documents corrosion-resistant 5xxx series flat-rolled sheets and coils for transport, EV battery enclosure cover sheets, and structural construction work (Hirakud-FRP DoPs mark EN 15088 Durability as NPD; confirm service corrosion suitability per order).',
    temperatureNotes:
      'Lightweight, non-heat-treatable 5xxx flat-rolled alloy; quantitative density, melting range, thermal conductivity, and CTE are not published on hindalco.com and are verified via official Hindalco TDS.',
  }),
  'al-5083': buildHindalcoPhysicalRecord({
    gradeId: 'al-5083',
    sourceReference:
      'Hindalco Industries Limited — Hirakud-FRP DNV Certificate AMMM00002Z2, IRS Certificate 2023WAQC025, and Hirakud-FRP DoPs.',
    corrosionNotes:
      'Approved by both DNV (NV 5083 H321) and Indian Register of Shipping (5083 O, H111, H321) for ship structural applications; IRS Certificate 2023WAQC025 specifically mandates metallographic examination / corrosion resistance testing per Pt. 2, Ch. 9, Clause 2.10.3 when supplied in H321 temper.',
    temperatureNotes:
      'Marine-approved hot-rolled and structural 5xxx series alloy; numerical physical constants (density, melting range, conductivity, thermal expansion) are not published on hindalco.com and require Hindalco TDS verification.',
  }),
  'al-6061': buildHindalcoPhysicalRecord({
    gradeId: 'al-6061',
    sourceReference:
      'Hindalco Industries Limited — Alupuram DNV GL AMMM00002UC, Renukoot CPR 1922-CPR-1901, Personal Mobility, and Electrical & Power pages.',
    corrosionNotes:
      'Approved under DNV GL Rules for Classification – Ships (VL 6061 extruded solids, hollows, and profiles) and documented by Hindalco for corrosion-resistant marine, transport, structural, and renewable-energy environments.',
    temperatureNotes:
      'Hindalco notes 6xxx extrusions provide lightweight strength-to-weight efficiency, good thermal conductivity/heat dissipation (e.g., EV battery enclosures), and weight savings up to 70% versus copper in electrical/busbar designs; numerical constants require Hindalco TDS verification.',
  }),
  'al-6063': buildHindalcoPhysicalRecord({
    gradeId: 'al-6063',
    sourceReference:
      'Hindalco Industries Limited — Extrusions, Building & Construction, Electrical & Power, Kuppam BIS IS 733, and Renukoot CPR 1922-CPR-1901.',
    corrosionNotes:
      'Hindalco documents corrosion resistance, superior anodising quality, and QUALICOAT 2026 architectural coating compatibility for 6xxx architectural and industrial extrusions exposed to outdoor weathering.',
    temperatureNotes:
      'Hindalco notes high heat-transfer capability for extruded heat sinks, LED profiles, electric motor housings, and flat/tubular electrical busbars; numerical physical constants require Hindalco TDS verification.',
  }),
  'al-6082': buildHindalcoPhysicalRecord({
    gradeId: 'al-6082',
    sourceReference:
      'Hindalco Industries Limited — Alupuram DNV GL AMMM00002UC, Renukoot CPR 1922-CPR-1901, Kuppam BIS IS 733, and Commercial Transport pages.',
    corrosionNotes:
      'Approved under DNV GL Rules for Classification – Ships (VL 6082 extruded solids, hollows, and profiles) and Renukoot EN 15088:2005 structural certification for demanding marine, transport, and structural environments.',
    temperatureNotes:
      'Heat-treatable 6xxx structural alloy supplied in T4, T5, and T6 tempers; numerical density, melting range, modulus, and conductivity values are not publicly tabulated on hindalco.com and require Hindalco TDS verification.',
  }),
  'al-7075': buildHindalcoPhysicalRecord({
    gradeId: 'al-7075',
    sourceReference:
      'Hindalco Industries Limited — Defence Solutions, Renukoot CPR 1922-CPR-1901, and Hindalco-Almex Aerospace Limited (HAAL).',
    corrosionNotes:
      'Hindalco highlights strength-to-weight efficiency and corrosion-resistant advanced 7xxx aerospace/defence alloys produced under AS9100D and HAAL UT Class-A quality systems; environment-specific corrosion protection requirements are verified per order specification.',
    temperatureNotes:
      'High-strength heat-treatable 7xxx aerospace alloy available as HAAL cast billets/slabs and Renukoot structural/aerospace extrusions; numerical physical constants are not publicly published by Hindalco online and require Hindalco/HAAL TDS verification.',
  }),
}

function makeQualitativeProfile(
  gradeId: string,
  extraAttributes: readonly { attribute: string; hindalcoBasis: string; sourceId: string }[],
  sourceIds: readonly string[],
): AluminiumPhysicalQualitativeProfile {
  const rec = ALUMINIUM_PHYSICAL_PROPERTIES[gradeId]
  return {
    gradeId,
    documentedAttributes: [
      ...extraAttributes,
      {
        attribute: 'Recyclability & Sustainability',
        hindalcoBasis:
          'Hindalco documents aluminium as infinitely / 100% recyclable without loss of inherent material properties (supported by ASI Performance Standard & Chain of Custody certifications across Hindalco plants).',
        sourceId: 'hindalco-ind-mobility',
      },
    ],
    corrosionNotes: rec.corrosionNotes ?? '',
    thermalAndElectricalNotes: rec.temperatureNotes ?? '',
    verificationNotice: {
      domain: 'physical',
      heading: 'Quantitative Physical Properties — Verification Required from Hindalco TDS',
      explanation:
        'Hindalco does not publicly publish alloy-specific numerical physical property tables (density in g/cm³, melting range in °C, thermal conductivity in W/m·K, electrical conductivity % IACS for wrought alloys, modulus of elasticity in GPa, coefficient of thermal expansion, or specific heat capacity) on hindalco.com or hindalcoalmex.com. Only Hindalco-verified qualitative physical attributes are displayed above; third-party handbook numbers are not substituted.',
      enquiryAction:
        'Request verified physical property values for your target alloy and temper from official Hindalco technical documentation when submitting your quotation enquiry.',
      sourceIds,
    },
  }
}

export const ALUMINIUM_PHYSICAL_QUALITATIVE: Readonly<
  Record<string, AluminiumPhysicalQualitativeProfile>
> = {
  'al-1100': makeQualitativeProfile(
    'al-1100',
    [
      {
        attribute: 'Purity & Electrical / Thermal Conductivity',
        hindalcoBasis:
          'Documented by Hindalco as a battery-grade alloy (AA 1100) valued for high purity, outstanding electrical conductivity, high elongation, and heat dissipation. (Note: Hindalco publishes 61% IACS min specifically for EC Grade 9.5 mm Wire Rod in its Primary Ready Reckoner; alloy-specific AA 1100 % IACS is confirmed via TDS.)',
        sourceId: 'hindalco-ind-batteries',
      },
      {
        attribute: 'Lightweight & Formability',
        hindalcoBasis:
          'Documented across Hindalco Flat Rolled Products and Consumer Durables as lightweight, malleable, and suited to deep drawing, forming, and barrier applications.',
        sourceId: 'hindalco-frp',
      },
    ],
    ['hindalco-ind-batteries', 'hindalco-ready-reckoner', 'hindalco-frp'],
  ),
  'al-2024': makeQualitativeProfile(
    'al-2024',
    [
      {
        attribute: 'Strength-to-Weight Ratio (Aerospace Hard Alloy)',
        hindalcoBasis:
          'Documented by Hindalco Defence and HAAL as a 2xxx series hard aluminium alloy engineered for lightweight, high-strength aerospace and defence feedstock (billets and rolling slabs).',
        sourceId: 'haal-cast-billets',
      },
      {
        attribute: 'Internal Soundness & Metallurgical Quality',
        hindalcoBasis:
          'HAAL tests aerospace hard alloys with Ultrasonic Testing (UT Class-A), AlScan™ hydrogen analysis, Z-Met™ inclusion analysis, gas porosity detection, and metallographic image analysis.',
        sourceId: 'haal-technology',
      },
    ],
    ['haal-cast-billets', 'haal-cast-slabs', 'haal-technology', 'hindalco-ind-defence'],
  ),
  'al-3003': makeQualitativeProfile(
    'al-3003',
    [
      {
        attribute: 'Lightweight Structural & Roofing Mass Advantage',
        hindalcoBasis:
          'Hindalco Building & Construction documentation notes aluminium roofing sheets weigh one-third as much as corrugated galvanised steel sheets while offering anti-rust and thermal properties.',
        sourceId: 'hindalco-ind-construction',
      },
      {
        attribute: 'Formability & Bendability',
        hindalcoBasis:
          'Hindalco Hirakud-FRP DoP for AA 3003-H24 (3.0–4.0 mm) declares 2T bendability at 90°, alongside verified 15–23% elongation in O temper across 0.20–4.0 mm.',
        sourceId: 'hindalco-hirakud-dops-3003',
      },
    ],
    ['hindalco-hirakud-dops-3003', 'hindalco-ind-construction', 'hindalco-frp'],
  ),
  'al-5052': makeQualitativeProfile(
    'al-5052',
    [
      {
        attribute: 'Lightweight Corrosion-Resistant Sheet Performance',
        hindalcoBasis:
          'Documented by Hindalco across Flat Rolled Products and EV battery cover sheets (5xxx series) for lightweight durability, corrosion resistance, and controlled cold-rolled surface quality.',
        sourceId: 'hindalco-ind-mobility',
      },
      {
        attribute: 'Temper-Controlled Ductility vs. Strength',
        hindalcoBasis:
          'Hindalco Hirakud-FRP DoPs verify continuous mechanical progression from ductile O temper (≥ 12–18% elongation) through stabilised H32/H34/H36/H38 tempers.',
        sourceId: 'hindalco-hirakud-dops-5052',
      },
    ],
    ['hindalco-hirakud-dops-5052', 'hindalco-ind-mobility', 'hindalco-frp'],
  ),
  'al-5083': makeQualitativeProfile(
    'al-5083',
    [
      {
        attribute: 'Marine Structural & Seawater Qualification',
        hindalcoBasis:
          'Hindalco Hirakud-FRP holds DNV (AMMM00002Z2) and IRS (2023WAQC025) marine works approvals for 5083 ship-structural rolled coils, plates, and sheets, including H321 metallographic/corrosion testing requirements.',
        sourceId: 'hindalco-irs-5083',
      },
      {
        attribute: 'High As-Rolled / Annealed Strength-to-Weight',
        hindalcoBasis:
          'Hindalco Hirakud-FRP DoPs verify 275–350 MPa UTS and ≥ 11–15% elongation even in soft O and H111 tempers (0.20–4.0 mm).',
        sourceId: 'hindalco-hirakud-dops-5083',
      },
    ],
    ['hindalco-dnv-5083', 'hindalco-irs-5083', 'hindalco-hirakud-dops-5083'],
  ),
  'al-6061': makeQualitativeProfile(
    'al-6061',
    [
      {
        attribute: 'Weight Reduction vs. Ferrous & Copper Alternatives',
        hindalcoBasis:
          'Hindalco documents aluminium extrusion solutions weighing up to 70% less than copper in electrical distribution and providing high strength-to-weight efficiency in transport, marine, and EV structures.',
        sourceId: 'hindalco-ind-electrical',
      },
      {
        attribute: 'Thermal Conductivity & Structural Stiffness',
        hindalcoBasis:
          'Hindalco Personal Mobility documentation highlights 6xxx extrusions engineered for thermal conductivity, heat dissipation, stiffness, yield strength, and crash resistance.',
        sourceId: 'hindalco-ind-mobility',
      },
    ],
    ['hindalco-dnvgl-6061-6082', 'hindalco-ind-mobility', 'hindalco-ind-electrical'],
  ),
  'al-6063': makeQualitativeProfile(
    'al-6063',
    [
      {
        attribute: 'Heat Transfer & Electrical Distribution Efficiency',
        hindalcoBasis:
          'Hindalco Electrical & Power documentation highlights aluminium extrusions for heat-sink profiles, LED profiles, electric motor housings, and flat/tubular busbars (up to 70% lighter than copper).',
        sourceId: 'hindalco-ind-electrical',
      },
      {
        attribute: 'Surface Finish & Anodising Quality',
        hindalcoBasis:
          'Hindalco Building & Construction and Kuppam/Silvassa plant profiles emphasise exceptional anodising quality, dimensional precision, and QUALICOAT 2026 architectural powder-coating durability.',
        sourceId: 'hindalco-ind-construction',
      },
    ],
    ['hindalco-ind-electrical', 'hindalco-ind-construction', 'hindalco-qualicoat-kuppam'],
  ),
  'al-6082': makeQualitativeProfile(
    'al-6082',
    [
      {
        attribute: 'Structural Strength-to-Weight & Impact Absorption',
        hindalcoBasis:
          'Approved by DNV GL (VL 6082 solids, hollows, profiles) and Hindalco Commercial Transport / Renukoot EN 15088:2005 for load-bearing structural, marine, and transport assemblies.',
        sourceId: 'hindalco-dnvgl-6061-6082',
      },
      {
        attribute: 'Corrosion Resistance & Heat-Treatable Versatility',
        hindalcoBasis:
          'Supplied across T4, T5, and T6 heat-treated tempers with corrosion resistance suited to marine classification and heavy industrial machinery frames.',
        sourceId: 'hindalco-dedal-cpr-extrusions',
      },
    ],
    ['hindalco-dnvgl-6061-6082', 'hindalco-dedal-cpr-extrusions', 'hindalco-ind-transport'],
  ),
  'al-7075': makeQualitativeProfile(
    'al-7075',
    [
      {
        attribute: 'Aerospace Strength-to-Weight Ratio',
        hindalcoBasis:
          'Hindalco Defence & Aerospace documentation highlights 7075 extruded aerospace rods and HAAL 7075 hard-alloy billets/slabs for exceptional strength-to-weight ratio and corrosion resistance in modern aircraft and defence systems.',
        sourceId: 'hindalco-ind-defence',
      },
      {
        attribute: 'Class-A Ultrasonic Integrity & Metallurgical Purity',
        hindalcoBasis:
          'HAAL aerospace 7075 feedstock undergoes in-line LARS™ refining, homogenising, Class-A ultrasonic testing, AlScan™ hydrogen analysis, and Z-Met™ inclusion control.',
        sourceId: 'haal-technology',
      },
    ],
    ['hindalco-ind-defence', 'haal-cast-billets', 'haal-cast-slabs', 'haal-technology'],
  ),
}
