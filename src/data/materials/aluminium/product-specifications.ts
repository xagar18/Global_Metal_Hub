/**
 * Global Metal Hub — Aluminium Product-Form Specifications (Exclusive Hindalco Reference)
 *
 * Separate technical specification datasets for every Aluminium product form
 * currently registered in `src/data/materials/aluminium.json` (14 forms),
 * derived strictly from official Hindalco documentation (hindalco.com &
 * hindalcoalmex.com).
 *
 * Where Hindalco does not publicly publish a dimension or product form
 * (e.g., standard pipe schedules, finished pipe fittings, or forged flanges),
 * that boundary is transparently stated as requiring verification rather than
 * inventing or borrowing third-party ASTM/ASME tables.
 */

import type {
  ProductClassificationItem,
  ProductFormTechnicalSpec,
  ProductSpecParameterRow,
} from '../../../types/technical.ts'

export interface AluminiumFormSpecBundle {
  productTypeId: string
  technicalOverview: string
  productClassifications: readonly ProductClassificationItem[]
  specificationParameters: readonly ProductSpecParameterRow[]
  supplyConditions: readonly string[]
  surfaceFinishes: readonly string[]
  testingAndInspection: readonly string[]
  packagingAndSupply: string
  formApplicationGuidance: string
  sourceIds: readonly string[]
}

export const ALUMINIUM_PRODUCT_FORM_SPECS: Readonly<
  Record<string, AluminiumFormSpecBundle>
> = {
  sheet: {
    productTypeId: 'sheet',
    technicalOverview:
      'Hindalco Flat Rolled Products (Hirakud FRP, Belur, Taloja, Renukoot, and Mouda Works) document rolled aluminium sheets spanning thin cold-rolled gauges (0.15–4.80 mm in published Hirakud EN 15088:2005 DoPs; 0.15–3.00 mm at Mouda) and hot-rolled marine sheets up to 8 mm (DNV/IRS approved for 5083). Global Metal Hub supplies aluminium sheets against confirmed order specifications.',
    productClassifications: [
      {
        name: 'Cold-Rolled Flat Sheets',
        description:
          'Precision gauge-controlled flat sheets with tension levelling and degreasing (Belur, Mouda, Hirakud FRP, Taloja) documented under EN 485-4 tolerances.',
      },
      {
        name: 'Hot-Rolled Marine & Structural Sheets',
        description:
          'Hot-rolled ship-structural sheets documented under Hindalco DNV (AMMM00002Z2: 2 < t ≤ 8 mm) and IRS (2023WAQC025: 3–8 mm) works approvals for 5083.',
      },
      {
        name: 'Flooring, Patterned & Corrugated Sheets',
        description:
          'Anti-skid tread/flooring sheets (Belur) and corrugated/troughed roofing profiles (Hindalco Everlast) for industrial and architectural cladding.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Documented Thickness Range',
        specification:
          '0.15 – 4.80 mm across published Hirakud-FRP DoPs (AA 3003: 0.20–4.0 mm; AA 5052: 0.15–4.80 mm; AA 5083: 0.20–4.0 mm); 0.15–3.00 mm at Mouda; 2 < t ≤ 8 mm (DNV) & 3–8 mm (IRS) for hot-rolled 5083',
        standardBasis: 'EN 15088:2005 / EN 485-3 & 485-4 / DNV & IRS',
        notes: 'Exact stock gauge for 1100, 2024, 6061, 6082, 7075 sheets confirmed per Hindalco TDS on enquiry',
      },
      {
        parameter: 'Documented Sheet Width',
        specification:
          'Up to 1700 mm (Mouda cold-rolled coils/sheets); up to 1550 mm (IRS 2023WAQC025 hot-rolled 5083 plates/sheets); up to 1200 mm (DNV AMMM00002Z2)',
        standardBasis: 'Hindalco Mouda, IRS & DNV Documentation',
        notes: 'Standard cut widths confirmed per enquiry',
      },
      {
        parameter: 'Sheet Length',
        specification: 'Cut-to-length sheets processed on mill CTL & shearing lines (Belur & Taloja)',
        standardBasis: 'EN 485-3 / EN 485-4',
        notes: 'Exact cut lengths not tabulated online; confirmed per order',
      },
      {
        parameter: 'Documented Tempers',
        specification:
          'O, H14, H16, H18, H22, H24 (AA 3003); O, H14, H18, H22, H32, H34, H36, H38 (AA 5052); O, H111, H321 (AA 5083); heat-treated T tempers per alloy TDS',
        standardBasis: 'Hindalco Hirakud-FRP DoPs & DNV/IRS Certificates',
      },
      {
        parameter: 'Surface Finish',
        specification:
          'Mill finish, cold-rolled blemish-free / printable surface, tension-levelled & degreased, anti-skid patterned/flooring, or protective interleaved finish',
        standardBasis: 'Hindalco FRP / Belur / Taloja Documentation',
      },
    ],
    supplyConditions: [
      'O (Annealed)',
      'H14 / H16 / H18 / H22 / H24 (AA 3003)',
      'H14 / H18 / H22 / H32 / H34 / H36 / H38 (AA 5052)',
      'O / H111 / H321 (AA 5083)',
    ],
    surfaceFinishes: [
      'Standard Mill Finish',
      'Tension-Levelled & Degreased Cold-Rolled Surface',
      'Patterned / Flooring Anti-Skid Finish (enquiry-based)',
      'Blemish-Free / Printable & Coating-Ready Finish',
    ],
    testingAndInspection: [
      'EN 15088:2005 / EN 485-2 transverse tensile, 0.2% proof stress, and 50 mm GL elongation testing (published for 3003, 5052, 5083)',
      'NABL ISO/IEC 17025:2017 accredited laboratory testing (Hirakud FRP, Belur, Renukoot)',
      'IRS Pt. 2 Ch. 9 Clause 2.10.3 metallographic / corrosion resistance testing for marine 5083-H321 where ordered',
    ],
    packagingAndSupply:
      'Supplied by Global Metal Hub as an independent supplier, stockist, and exporter in moisture-protected, interleaved wooden export skids/crates with lot, alloy, and temper identification.',
    formApplicationGuidance:
      'Hindalco flat-rolled aluminium sheets serve transport bodies, EV battery enclosure cover sheets (5xxx), marine superstructures (5083), roofing/cladding, electronic panels, consumer durables, and general industrial fabrication.',
    sourceIds: [
      'hindalco-frp',
      'hindalco-hirakud-dops-3003',
      'hindalco-hirakud-dops-5052',
      'hindalco-hirakud-dops-5083',
      'hindalco-dnv-5083',
      'hindalco-irs-5083',
      'hindalco-mfg-belur',
      'hindalco-mfg-mouda',
    ],
  },

  plate: {
    productTypeId: 'plate',
    technicalOverview:
      'Hindalco documents rolled aluminium plates through Hirakud FRP, Belur, and Taloja rolling/shearing facilities—including DNV (AMMM00002Z2) and IRS (2023WAQC025) marine-approved hot-rolled 5083 plates (2–8 mm, widths up to 1550 mm)—alongside Hindalco-Almex Aerospace (HAAL) cast rolling slabs (420 mm and 520 mm thick × 1620 mm wide) in 2024, 6061, and 7075.',
    productClassifications: [
      {
        name: 'Hot-Rolled Marine & Structural Plates',
        description:
          'Marine-approved 5083 hot-rolled plates (DNV 2 < t ≤ 8 mm; IRS 3–8 mm, max width 1550 mm) sheared and dispatched via Hindalco Hirakud, Belur, and Taloja Works.',
      },
      {
        name: 'General Engineering Rolled Plates',
        description:
          'Flat-rolled plates in 3003, 5052, 5083, 1100, and 6xxx/2xxx/7xxx alloys (note: published Hindalco EN 15088 DoP mechanical tables cover up to 4.0–4.80 mm; heavier plate gauges are verified per Hindalco TDS/MTC).',
      },
      {
        name: 'Aerospace Hard-Alloy Rolling Slab Feedstock (HAAL)',
        description:
          'Ultrasonic Class-A homogenised cast slabs (420 mm & 520 mm thick × 1620 mm wide) in 2024, 6061, and 7075 produced by Hindalco-Almex Aerospace as input stock for rolled aerospace plates.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Documented Plate Thickness',
        specification:
          '3.0 – 4.80 mm in published Hirakud EN 15088 DoPs (3003/5083 up to 4.0 mm; 5052 up to 4.80 mm); 2 < t ≤ 8 mm (DNV) & 3 – 8 mm (IRS) for hot-rolled 5083 marine plate',
        standardBasis: 'EN 15088:2005 / DNV AMMM00002Z2 / IRS 2023WAQC025',
        notes: 'Heavier structural or aerospace plate thicknesses (> 8 mm) not tabulated on hindalco.com; confirmed via Hindalco TDS/MTC on enquiry',
      },
      {
        parameter: 'Documented Plate Width',
        specification: 'Up to 1550 mm (IRS 2023WAQC025) / up to 1200 mm (DNV AMMM00002Z2); HAAL rolling slab width 1620 mm',
        standardBasis: 'Hindalco IRS / DNV / HAAL Documentation',
      },
      {
        parameter: 'Plate Length',
        specification: 'Mill sheared & cut-to-length plate dimensions confirmed per order',
        standardBasis: 'EN 485-3 / IRS Pt. 2 Ch. 9',
        notes: 'Standard length schedules not publicly tabulated on hindalco.com',
      },
      {
        parameter: 'Documented Tempers',
        specification: 'O, H111, H321 (5083 marine); O, H14, H16, H18, H22, H24 (3003); O, H14, H22, H32, H36 (5052); T tempers per alloy TDS for 2024/6061/6082/7075',
        standardBasis: 'Hindalco DoPs, DNV & IRS Certificates',
      },
      {
        parameter: 'Surface Finish & Marking',
        specification: 'Hot-rolled / cold-rolled mill finish; marine plates marked per IRS Pt. 2, Ch. 9, Section 2.17',
        standardBasis: 'IRS 2023WAQC025 / EN 485-1',
      },
    ],
    supplyConditions: [
      'Hot-Rolled Plate (O, H111, H321 — 5083 Marine)',
      'Rolled Plate (O, H-Tempers — 3003 / 5052)',
      'Heat-Treated Aerospace / Structural Plate (confirmed per Hindalco TDS)',
    ],
    surfaceFinishes: [
      'Hot-Rolled / Cold-Rolled Mill Finish',
      'Flooring / Tread Patterned Plate (Belur, enquiry-based)',
      'Protective Interleaving / Export Packing',
    ],
    testingAndInspection: [
      'Transverse tensile, 0.2% offset yield, and 50 mm GL elongation testing (EN 485-2)',
      'IRS Clause 2.10.3 metallographic examination & corrosion resistance test for 5083-H321 marine plate',
      'NABL ISO/IEC 17025:2017 laboratory certification & HAAL Class-A UT testing for aerospace feedstock',
    ],
    packagingAndSupply:
      'Packed on reinforced wooden pallets/skids with moisture-barrier wrapping and full heat/alloy/temper traceability for domestic and export dispatch.',
    formApplicationGuidance:
      'Hindalco rolled aluminium plates serve ship hulls and decks (5083 DNV/IRS), rail wagons and commercial transport bodies, defence land/air structural components (2024/7075 feedstock), and industrial machinery baseplates.',
    sourceIds: [
      'hindalco-frp',
      'hindalco-dnv-5083',
      'hindalco-irs-5083',
      'hindalco-hirakud-dops-3003',
      'hindalco-hirakud-dops-5052',
      'hindalco-hirakud-dops-5083',
      'haal-cast-slabs',
      'hindalco-mfg-belur',
    ],
  },

  coil: {
    productTypeId: 'coil',
    technicalOverview:
      'Hindalco produces continuous-cast and hot/cold-rolled aluminium coils across Hirakud FRP, Mouda, Belur, Taloja, and Renukoot plants—with documented Mouda sheet coils in 0.15–3.00 mm up to 1700 mm width (6 kg/mm coil density) and Hirakud EN 15088:2005 DoPs spanning 0.15–4.80 mm for AA 3003 and AA 5052.',
    productClassifications: [
      {
        name: 'Cold-Rolled Sheet Coils',
        description:
          'High-precision cold-rolled coils with automatic thickness and flatness control (Hirakud FRP, Mouda, Taloja) for roll-forming, stamping, fin stock, closure stock, and cladding.',
      },
      {
        name: 'Continuous-Cast Coils',
        description:
          'Continuous-cast coils produced at Mouda (0.15–3.00 mm sheet gauge, widths up to 1700 mm) engineered for hygiene, uniform gauge, and converting efficiency.',
      },
      {
        name: 'Hot-Rolled Coils (Re-Rolling / Structural)',
        description:
          'Hot-rolled coils including DNV/IRS approved marine coils (5083) and industrial conversion coils.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Documented Coil Thickness',
        specification:
          '0.20 – 4.0 mm (AA 3003 DoPs); 0.15 – 4.80 mm (AA 5052 DoPs); 0.15 – 3.00 mm (Mouda continuous-cast sheet coils)',
        standardBasis: 'EN 15088:2005 / EN 485-4 / Hindalco Mouda Profile',
        notes: 'Exact AA 1100 coil gauges confirmed via Hindalco TDS on enquiry',
      },
      {
        parameter: 'Documented Coil Width',
        specification: 'Up to 1700 mm (Mouda cold mill); slit-to-width strips available via Belur / Hirakud slitting lines',
        standardBasis: 'Hindalco Mouda & Belur Facility Profiles',
      },
      {
        parameter: 'Coil Weight / Density & ID/OD',
        specification: 'Mouda processes coils up to 6 kg/mm coil density; coil ID, OD, and max unit weight confirmed per order',
        standardBasis: 'Hindalco Mouda Facility Profile',
        notes: 'Specific arbor ID / OD tolerances confirmed on quotation',
      },
      {
        parameter: 'Documented Tempers',
        specification: 'O, H14, H16, H18, H22, H24 (AA 3003); O, H14, H18, H22, H32, H34, H36, H38 (AA 5052)',
        standardBasis: 'Hindalco Hirakud-FRP EN 15088:2005 DoPs',
      },
      {
        parameter: 'Surface Finish',
        specification: 'Mill finish, degreased / tension-levelled finish, fin-stock / closure-stock / printable cold-rolled quality',
        standardBasis: 'Hindalco FRP / Taloja / Belur Documentation',
      },
    ],
    supplyConditions: [
      'O (Annealed Coil)',
      'H14 / H16 / H18 / H22 / H24 (AA 3003)',
      'H14 / H18 / H22 / H32 / H34 / H36 / H38 (AA 5052)',
    ],
    surfaceFinishes: [
      'Standard Mill Rolled Finish',
      'Degreased / Clean Cold-Rolled Finish',
      'Slit-Edge Strip / Coil Finish',
    ],
    testingAndInspection: [
      'Automatic gauge and flatness control during rolling (Mouda & Hirakud FRP)',
      'Transverse tensile, 0.2% offset yield, and elongation verification per EN 485-2 (AA 3003 & AA 5052 DoPs)',
      'NABL ISO/IEC 17025:2017 laboratory verification and mill test certificate coordination',
    ],
    packagingAndSupply:
      'Eye-to-sky or eye-to-wall export coil packing with waterproof barrier wrap, edge protectors, and steel strapping on wooden skids.',
    formApplicationGuidance:
      'Hindalco aluminium coils are converted into HVAC fin stock, beverage/closure stock, battery cathode & casing stock (AA 1100), roofing roll-forming profiles, insulation jacketing, and stamped sheet-metal components.',
    sourceIds: [
      'hindalco-frp',
      'hindalco-mfg-mouda',
      'hindalco-mfg-belur',
      'hindalco-hirakud-dops-3003',
      'hindalco-hirakud-dops-5052',
    ],
  },

  circle: {
    productTypeId: 'circle',
    technicalOverview:
      'Hindalco Belur Works operates dedicated circle punching lines converting flat-rolled aluminium coils and sheets into precision aluminium circles (discs) for pressure cookers, non-stick cookware, utensils, and spun industrial parts. Mechanical reference values for AA 3003 and AA 5052 circles reflect Hindalco Hirakud-FRP flat-rolled stock (≤ 4.0–4.80 mm).',
    productClassifications: [
      {
        name: 'Deep-Drawing Annealed Circles (O Temper)',
        description:
          'High-elongation annealed circles (AA 3003-O ≥ 15–23% El; AA 5052-O ≥ 12–18% El per Hirakud DoPs) suited for deep drawing and metal spinning.',
      },
      {
        name: 'Strain-Hardened Circles (H14 / H22 / H32)',
        description:
          'Work-hardened punched discs offering increased rigidity for flat bases, closures, lamp caps, and industrial baffles.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Feedstock Thickness Reference',
        specification: '0.20 – 4.0 mm (AA 3003 DoP FRP basis); 0.15 – 4.80 mm (AA 5052 DoP FRP basis); exact circle thickness confirmed per enquiry',
        standardBasis: 'EN 15088:2005 / EN 485-4 (Flat-Rolled Feedstock)',
        notes: 'Belur Works punches circles from hot/cold-rolled stock; exact circle diameter & gauge range confirmed per Hindalco TDS',
      },
      {
        parameter: 'Circle Diameter',
        specification: 'Not publicly tabulated on hindalco.com — confirmed against Belur Works / order specifications on enquiry',
        standardBasis: 'Hindalco Belur Works Profile',
      },
      {
        parameter: 'Documented Tempers',
        specification: 'O (Annealed for deep drawing), H14 / H22 / H24 (AA 3003), H14 / H22 / H32 (AA 5052); AA 1100 tempers verified per TDS',
        standardBasis: 'Hindalco Hirakud-FRP DoPs & Belur Profile',
      },
      {
        parameter: 'Surface Finish',
        specification: 'Mill finish, degreased / blemish-free cookware & deep-drawing quality',
        standardBasis: 'Hindalco Belur Works & Consumer Durables Profile',
      },
    ],
    supplyConditions: [
      'O (Annealed Deep-Drawing Condition)',
      'H14 / H22 / H32 (Strain-Hardened per Alloy)',
    ],
    surfaceFinishes: [
      'Clean Mill Finish (Cookware & Spinning Grade)',
      'Tension-Levelled & Degreased Surface',
    ],
    testingAndInspection: [
      'Flat-rolled feedstock mechanical verification per EN 485-2 (AA 3003 & AA 5052 DoPs)',
      'Visual surface, edge burr, thickness, and diameter verification prior to dispatch',
    ],
    packagingAndSupply:
      'Paper-interleaved stacked circles wrapped in moisture-barrier film inside strapped export wooden boxes.',
    formApplicationGuidance:
      'Hindalco Belur circles are explicitly documented for pressure cookers, non-stick cookware, kitchen utensils, lighting reflectors, and spun consumer-durable housings.',
    sourceIds: ['hindalco-mfg-belur', 'hindalco-frp', 'hindalco-hirakud-dops-3003', 'hindalco-hirakud-dops-5052'],
  },

  wire: {
    productTypeId: 'wire',
    technicalOverview:
      'Hindalco Primary Aluminium produces continuously cast and rolled EC Grade aluminium wire rods (9.5 mm diameter, minimum 61% IACS conductivity per IS 5484) and 6201 alloy wire rods (9.5 mm). Fine drawn AA 1100 wire gauges and tempers are not separately tabulated on hindalco.com and are confirmed against official Hindalco TDS/MTC upon enquiry.',
    productClassifications: [
      {
        name: 'EC Grade Continuous-Cast Wire Rod (IS 5484)',
        description:
          '9.5 mm diameter electrical-conductor aluminium redraw rod documented in Hindalco’s Primary Aluminium Ready Reckoner (61% IACS minimum conductivity) for drawing into conductors and wires.',
      },
      {
        name: 'Drawn Commercial Aluminium Wire (Enquiry-Verified)',
        description:
          'Fine drawn AA 1100 wires in specific gauges and tempers confirmed against official Hindalco technical documentation upon enquiry.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Documented Wire Rod Diameter (Hindalco Primary)',
        specification: '9.5 mm nominal diameter (EC Grade Wire Rod & 6201 Alloy Wire Rod in Hindalco Ready Reckoner)',
        standardBasis: 'IS 5484 / Hindalco Primary Ready Reckoner (23 Dec 2026)',
        notes: 'Fine drawn AA 1100 wire diameters are not published on hindalco.com and require verification on enquiry',
      },
      {
        parameter: 'Documented Electrical Conductivity (EC Rod)',
        specification: '61% IACS minimum (specifically for Hindalco EC Grade Wire Rod)',
        standardBasis: 'Hindalco Primary Ready Reckoner (23 Dec 2026)',
        notes: 'AA 1100-specific % IACS and tensile limits confirmed via Hindalco TDS/MTC',
      },
      {
        parameter: 'Supply Form',
        specification: 'Wire rod coils / drawn wire spools (confirmed per order)',
        standardBasis: 'Hindalco Primary Aluminium Documentation',
      },
    ],
    supplyConditions: [
      'Continuous-Cast & Rolled Redraw Rod (9.5 mm EC Reference)',
      'Drawn Wire Temper Confirmed via Hindalco TDS on Enquiry',
    ],
    surfaceFinishes: ['Clean Drawn / Mill Rolled Conductor Surface'],
    testingAndInspection: [
      'Electrical conductivity (% IACS) and tensile verification per applicable IS 5484 / order standard',
      'NABL ISO/IEC 17025:2017 laboratory test reporting and MTC coordination',
    ],
    packagingAndSupply:
      'Strapped coils or protected reels wrapped against moisture and mechanical abrasion during export transit.',
    formApplicationGuidance:
      'Hindalco Electrical & Power and Primary Aluminium documentation highlights aluminium wire rods and conductors for overhead transmission/distribution cables, power systems, transformers, and electrical windings.',
    sourceIds: ['hindalco-primary', 'hindalco-ready-reckoner', 'hindalco-ind-electrical'],
  },

  pipe: {
    productTypeId: 'pipe',
    technicalOverview:
      'Hindalco extrudes round and shaped aluminium hollow sections and tubular products at Renukoot, Alupuram, Kuppam, and Silvassa—certified under Renukoot EU CPR 1922-CPR-1901 (EN 15088:2005 / EN 755-1 & 755-2 for EN AW-6061, 6063, 6082) and Alupuram DNV GL AMMM00002UC (VL 6061 & VL 6082 extruded hollows up to 35 mm in T4/T5/T6). Standard nominal pipe schedule charts are not published on hindalco.com.',
    productClassifications: [
      {
        name: 'Extruded Hollow Round Sections & Pipes',
        description:
          'Extruded round hollow profiles certified at Hindalco Renukoot (EN 15088:2005 / EN 755-1 & 755-2) and Alupuram (DNV GL AMMM00002UC for VL 6061 & VL 6082 up to 35 mm, T4/T5/T6).',
      },
      {
        name: 'Tubular Electrical Busbars',
        description:
          'Hindalco Electrical & Power documents extruded tubular busbars engineered for high conductivity, bending quality, and up to 70% weight reduction versus copper.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Documented Hollow Size Capability',
        specification:
          'Alupuram DNV GL AMMM00002UC approves extruded hollows (round, square, rectangular, hexagon) up to 35 mm for VL 6061 & VL 6082; broader press capabilities (7"/8"/10" presses at Silvassa, Renukoot & Kuppam) confirmed per die/enquiry',
        standardBasis: 'DNV GL AMMM00002UC / Renukoot 1922-CPR-1901',
        notes: 'Outside diameter, wall thickness, and NPS schedule tables are not published on hindalco.com; confirmed via Hindalco TDS on enquiry',
      },
      {
        parameter: 'Documented Extrusion Length',
        specification: 'Up to 8 metres for anodising/coating lines (Silvassa profile); cut-to-length CNC cutting available across extrusion units',
        standardBasis: 'Hindalco Silvassa & Commercial Transport Profiles',
      },
      {
        parameter: 'Documented Tempers',
        specification: 'T4, T5, T6 (VL 6061 & VL 6082 per DNV GL); T, O, F (Defence/industrial extrusions)',
        standardBasis: 'DNV GL AMMM00002UC / Hindalco Defence',
      },
      {
        parameter: 'Applicable Hindalco Standards',
        specification: 'EN 15088:2005, EN 755-1, EN 755-2, EN 573-1 (Renukoot CPR); DNV GL Rules for Ships (Alupuram); AS9100D / IATF 16949',
        standardBasis: 'Hindalco Official Certificates',
      },
      {
        parameter: 'Surface Finish',
        specification: 'Mill extruded finish, anodised finish (up to 8 m at Silvassa), or QUALICOAT 2026 architectural powder coating (Kuppam)',
        standardBasis: 'Hindalco Silvassa & Kuppam Documentation',
      },
    ],
    supplyConditions: [
      'T4 / T5 / T6 Extruded (6061, 6063, 6082)',
      'As-Extruded F / Annealed O (confirmed per alloy TDS)',
    ],
    surfaceFinishes: [
      'Mill Extruded Finish',
      'Anodised Finish (enquiry-based)',
      'QUALICOAT 2026 Powder-Coated Finish (enquiry-based)',
    ],
    testingAndInspection: [
      'Mechanical and dimensional assessment under EN 755-1 / EN 755-2 (Renukoot 1922-CPR-1901)',
      'NABL ISO/IEC 17025:2017 testing competence (Renukoot TC-16637 & Alupuram TC-11109)',
      'Heat/lot traceability and Mill Test Certificate coordination per order',
    ],
    packagingAndSupply:
      'Protective end caps, interleaved bundles, and strapped wooden export crates preventing transit dents or surface scratches.',
    formApplicationGuidance:
      'Hindalco extruded hollow sections and pipes serve marine structures (DNV GL 6061/6082), tubular electrical busbars, pneumatic/industrial machinery frames, and architectural/structural engineering.',
    sourceIds: [
      'hindalco-extrusions',
      'hindalco-dedal-cpr-extrusions',
      'hindalco-dnvgl-6061-6082',
      'hindalco-ind-electrical',
      'hindalco-mfg-silvassa',
    ],
  },

  tube: {
    productTypeId: 'tube',
    technicalOverview:
      'Hindalco Renukoot Certificate 1922-CPR-1901 explicitly certifies extruded Round Tubes, Rectangular Tubes, and Square Tubes under EN 15088:2005 / EN 755-1 & 755-2 across EN AW-3003, 6061, 6063, and 6082 (alongside Alupuram DNV GL AMMM00002UC for VL 6061/6082 hollows up to 35 mm and Hindalco Commercial Transport propeller-shaft tubes).',
    productClassifications: [
      {
        name: 'Extruded Round Tubes',
        description:
          'Certified under Renukoot 1922-CPR-1901 (EN 15088:2005 / EN 755-1 & 755-2) and used in propeller shafts, tubular busbars, pneumatic systems, and structural frames.',
      },
      {
        name: 'Extruded Square & Rectangular Tubes',
        description:
          'Certified under Renukoot 1922-CPR-1901 (EN AW-3003, 6061, 6063, 6082) and Alupuram DNV GL AMMM00002UC (VL 6061 & VL 6082 hollows up to 35 mm in T4/T5/T6).',
      },
      {
        name: 'Multi-Mandrel & Precision Extruded Tubes',
        description:
          'Hindalco Personal Mobility and Commercial Transport document multi-mandrel EV battery-frame extrusions, hydroformed/butted cycle tubes, and CNC-cut automotive tubes.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Documented Tube Geometries',
        specification: 'Round Tubes, Square Tubes, Rectangular Tubes, and Hexagonal Hollows',
        standardBasis: 'Renukoot 1922-CPR-1901 & Alupuram DNV GL AMMM00002UC',
      },
      {
        parameter: 'Documented Outside Dimension & Wall Thickness',
        specification:
          'Alupuram DNV GL approves hollows up to 35 mm for VL 6061/6082; exact OD and wall-thickness tables are not published on hindalco.com and are confirmed per Hindalco die catalogue / TDS on enquiry',
        standardBasis: 'DNV GL AMMM00002UC / EN 755-1',
      },
      {
        parameter: 'Documented Length',
        specification: 'Standard extrusion lengths (anodising/coating up to 8 m at Silvassa) and precision CNC cut lengths',
        standardBasis: 'Hindalco Silvassa & Commercial Transport Profiles',
      },
      {
        parameter: 'Documented Tempers',
        specification: 'T4, T5, T6 (6061, 6063, 6082); annealing, T4, and T6 documented for precision mobility tubing; 2024/3003 tube tempers verified per Hindalco TDS',
        standardBasis: 'DNV GL AMMM00002UC / Hindalco Personal Mobility',
      },
      {
        parameter: 'Applicable Hindalco Standards',
        specification: 'EN 15088:2005, EN 755-1, EN 755-2, EN 573-1 (3003, 6061, 6063, 6082); DNV GL (6061/6082); IATF 16949 / AS9100D',
        standardBasis: 'Hindalco Official Certificates',
      },
    ],
    supplyConditions: [
      'Extruded Round / Square / Rectangular Tube',
      'T4 / T5 / T6 Heat-Treated (6xxx Series)',
      'Alloy-Specific Temper Verified per Hindalco TDS (2024 / 3003)',
    ],
    surfaceFinishes: [
      'Mill Extruded Finish',
      'Anodised Finish (architectural / industrial)',
      'QUALICOAT 2026 Powder Coating (enquiry-based)',
    ],
    testingAndInspection: [
      'EN 755-1 / EN 755-2 mechanical & dimensional verification (Renukoot 1922-CPR-1901)',
      'NABL ISO/IEC 17025:2017 lab testing (Renukoot, Alupuram); hardness and salt-spray testing documented for mobility tubing',
    ],
    packagingAndSupply:
      'Interleaved protective bundles in rigid timber export cases with end protection and lot/temper marking.',
    formApplicationGuidance:
      'Hindalco extruded aluminium tubes serve commercial transport propeller shafts, EV battery frames and cooling structures, HVAC/industrial machinery, pneumatic systems, and architectural/marine frameworks.',
    sourceIds: [
      'hindalco-extrusions',
      'hindalco-dedal-cpr-extrusions',
      'hindalco-dnvgl-6061-6082',
      'hindalco-ind-transport',
      'hindalco-ind-mobility',
    ],
  },

  'round-bar': {
    productTypeId: 'round-bar',
    technicalOverview:
      'Hindalco documents extruded aluminium round bars and rods across Renukoot (EU CPR 1922-CPR-1901 under EN 15088:2005 / EN 755-1 & 755-2 for EN AW-6061, 6063, 6082, 7075, plus AS9100D aerospace extruded 7075 rods), Alupuram (DNV GL AMMM00002UC solids up to 120 mm for VL 6061/6082 in T4/T5/T6), Kuppam (BIS IS 733:1983 up to 60 mm dia), and HAAL aerospace cast billets (178–1060 mm dia for 2024, 5083, 6061, 6082, 7075).',
    productClassifications: [
      {
        name: 'Structural & Marine Extruded Round Bars',
        description:
          'Alupuram DNV GL AMMM00002UC (VL 6061 & VL 6082 up to 120 mm, T4/T5/T6), Renukoot EN 15088:2005 / EN 755-2 rods (6061, 6063, 6082, 7075), and Kuppam BIS IS 733:1983 rods (up to 60 mm dia).',
      },
      {
        name: 'Aerospace & Defence Extruded Rods',
        description:
          'Hindalco Defence explicitly documents AS9100 Rev D certified extruded aluminium rods in 7075 (and 2014) for aircraft and defence hardware.',
      },
      {
        name: 'Aerospace Cast Billet Feedstock (HAAL)',
        description:
          'Homogenised, scalped/unscalped UT Class-A cast billets from 178 mm (7") to 1060 mm (41.7") diameter in 2024, 5083, 6061, 6082, and 7075.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Documented Diameter Capability',
        specification:
          'Up to 120 mm extruded round solids (Alupuram DNV GL VL 6061/6082); up to 60 mm dia (Kuppam BIS IS 733:1983); 178 – 1060 mm aerospace cast billets (HAAL)',
        standardBasis: 'DNV GL AMMM00002UC / BIS IS 733:1983 / HAAL',
        notes: 'Exact stock diameter increments confirmed per Hindalco TDS on enquiry',
      },
      {
        parameter: 'Documented Length',
        specification: 'Standard extrusion mill lengths and CNC cut-to-length billets/bars confirmed per order',
        standardBasis: 'EN 755-1 / IS 733:1983',
      },
      {
        parameter: 'Documented Tempers',
        specification: 'T4, T5, T6 (VL 6061/6082 DNV GL & Kuppam IS 733); T, O, F (Hindalco Defence extrusions)',
        standardBasis: 'DNV GL / BIS IS 733 / Hindalco Defence',
      },
      {
        parameter: 'Surface Finish',
        specification: 'Mill extruded finish, scalped/unscalped (HAAL billets), CNC machined, or anodised on enquiry',
        standardBasis: 'Hindalco Extrusions & HAAL Documentation',
      },
    ],
    supplyConditions: [
      'Extruded Round Bar (T4 / T5 / T6 — 6061, 6063, 6082)',
      'Aerospace Extruded Rod (7075 — AS9100D)',
      'Homogenised Cast Billet Feedstock (HAAL — 2024, 5083, 6061, 6082, 7075)',
    ],
    surfaceFinishes: [
      'Mill Extruded Finish',
      'Scalped / Unscalped Billet Surface (HAAL)',
      'CNC Cut / Machined / Anodised (enquiry-based)',
    ],
    testingAndInspection: [
      'EN 755-1 & EN 755-2 / IS 733:1983 / DNV GL mechanical & dimensional testing',
      'Class-A Ultrasonic Testing (UT), AlScan™ hydrogen, Z-Met™ inclusion & metallography for HAAL aerospace feedstock',
      'NABL ISO/IEC 17025:2017 laboratory reporting & MTC coordination',
    ],
    packagingAndSupply:
      'Bundled with surface protection and dispatched in reinforced wooden export cases with alloy, temper, and heat-lot identification.',
    formApplicationGuidance:
      'Hindalco round bars and rods serve aircraft/defence machined components (7075, 2024), marine shafts and fasteners (6061, 6082), automotive/EV forging & CNC components, and general industrial engineering.',
    sourceIds: [
      'hindalco-extrusions',
      'hindalco-dedal-cpr-extrusions',
      'hindalco-dnvgl-6061-6082',
      'hindalco-bis-is733',
      'hindalco-ind-defence',
      'haal-cast-billets',
    ],
  },

  'flat-bar': {
    productTypeId: 'flat-bar',
    technicalOverview:
      'Hindalco extrudes rectangular flat bars and electrical busbars certified under Renukoot EU CPR 1922-CPR-1901 (EN 15088:2005 / EN 755-1 & 755-2 for EN AW-6061, 6063, 6082, 7075), Alupuram DNV GL AMMM00002UC (VL 6061 & VL 6082 rectangular solids up to 120 mm in T4/T5/T6), and Kuppam BIS IS 733:1983 (width up to 101 mm, thickness up to 8 mm).',
    productClassifications: [
      {
        name: 'Structural & General-Engineering Flat Bars',
        description:
          'Extruded rectangular/flat bars certified under Renukoot 1922-CPR-1901 (EN 755-2), Alupuram DNV GL (≤ 120 mm, VL 6061/6082), and Kuppam BIS IS 733:1983 (≤ 101 mm × 8 mm).',
      },
      {
        name: 'Flat Aluminium Electrical Busbars',
        description:
          'Hindalco Electrical & Power and Belur/Extrusion facilities document flat aluminium busbars engineered for conductivity, bending quality, and up to 70% weight reduction versus copper.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Documented Cross-Section Limits',
        specification:
          'Rectangular solids up to 120 mm (Alupuram DNV GL VL 6061/6082); width up to 101 mm & thickness up to 8 mm (Kuppam BIS IS 733:1983)',
        standardBasis: 'DNV GL AMMM00002UC / BIS IS 733:1983',
        notes: 'Exact width × thickness combinations confirmed per Hindalco die list / TDS on enquiry',
      },
      {
        parameter: 'Documented Length',
        specification: 'Standard extrusion lengths (up to 8 m anodised/coated at Silvassa) or CNC cut lengths',
        standardBasis: 'Hindalco Silvassa & Extrusions Documentation',
      },
      {
        parameter: 'Documented Tempers',
        specification: 'T4, T5, T6 (6061, 6063, 6082); T, O, F (Defence/industrial extrusions)',
        standardBasis: 'DNV GL / BIS IS 733 / Hindalco Defence',
      },
      {
        parameter: 'Surface Finish',
        specification: 'Mill extruded finish, anodised finish, or QUALICOAT 2026 powder coating',
        standardBasis: 'Hindalco Kuppam & Silvassa Profiles',
      },
    ],
    supplyConditions: [
      'Extruded Flat / Rectangular Bar (T4 / T5 / T6 — 6xxx Series)',
      'Hard-Alloy Extruded / Feedstock Flat Bar (2024, 5083, 7075 — confirmed per TDS)',
    ],
    surfaceFinishes: ['Mill Extruded Finish', 'Anodised Finish', 'QUALICOAT 2026 Powder Coating (enquiry-based)'],
    testingAndInspection: [
      'EN 755-1 & EN 755-2 / IS 733:1983 / DNV GL mechanical & dimensional testing',
      'Electrical bending and material tests documented by Hindalco for flat busbars',
      'NABL ISO/IEC 17025:2017 laboratory reporting',
    ],
    packagingAndSupply:
      'Interleaved bundles packed in moisture-protected wooden export boxes with alloy, temper, and dimension markings.',
    formApplicationGuidance:
      'Hindalco extruded flat bars serve electrical power distribution busbars, structural brackets, commercial vehicle & rail sub-frames, marine fabrication, and CNC-machined aerospace/industrial parts.',
    sourceIds: [
      'hindalco-extrusions',
      'hindalco-dedal-cpr-extrusions',
      'hindalco-dnvgl-6061-6082',
      'hindalco-bis-is733',
      'hindalco-ind-electrical',
    ],
  },

  'square-bar': {
    productTypeId: 'square-bar',
    technicalOverview:
      'Hindalco explicitly certifies extruded square bars under Renukoot EU CPR 1922-CPR-1901 (EN 15088:2005 / EN 755-1 & 755-2 for EN AW-6061, 6063, 6082, 7075) and Alupuram DNV GL AMMM00002UC (VL 6061 & VL 6082 square solids up to 120 mm in T4, T5, and T6 tempers).',
    productClassifications: [
      {
        name: 'Structural & Marine Extruded Square Bars',
        description:
          'Alupuram DNV GL AMMM00002UC (VL 6061 & VL 6082 up to 120 mm, T4/T5/T6) and Renukoot EN 15088:2005 / EN 755-2 square bars (6061, 6063, 6082, 7075).',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Documented Section Size',
        specification: 'Square extruded solids up to 120 mm (Alupuram DNV GL VL 6061/6082); Kuppam BIS IS 733 up to 101 mm width',
        standardBasis: 'DNV GL AMMM00002UC / BIS IS 733:1983 / Renukoot 1922-CPR-1901',
        notes: 'Exact across-flats stock sizes confirmed via Hindalco TDS on enquiry',
      },
      {
        parameter: 'Documented Tempers',
        specification: 'T4, T5, T6 (6061, 6063, 6082); 7075 temper confirmed per Hindalco TDS',
        standardBasis: 'DNV GL AMMM00002UC / BIS IS 733',
      },
      {
        parameter: 'Surface Finish',
        specification: 'Mill extruded finish, anodised finish, or QUALICOAT 2026 powder coating',
        standardBasis: 'Hindalco Extrusions Documentation',
      },
    ],
    supplyConditions: ['Extruded Square Bar (T4 / T5 / T6 — 6061, 6063, 6082)', 'High-Strength Extruded Square Bar (7075 — confirmed per TDS)'],
    surfaceFinishes: ['Mill Extruded Finish', 'Anodised / Powder-Coated (enquiry-based)'],
    testingAndInspection: [
      'EN 755-1 & EN 755-2 / DNV GL / IS 733:1983 verification',
      'NABL ISO/IEC 17025:2017 laboratory verification & MTC coordination',
    ],
    packagingAndSupply: 'Strapped bundles in wooden export boxes with moisture protection and traceability tags.',
    formApplicationGuidance:
      'Used across industrial machinery frames, marine structural supports, architectural hardware, and CNC-machined blocks and fixtures.',
    sourceIds: ['hindalco-extrusions', 'hindalco-dedal-cpr-extrusions', 'hindalco-dnvgl-6061-6082', 'hindalco-bis-is733'],
  },

  'hex-bar': {
    productTypeId: 'hex-bar',
    technicalOverview:
      'Hindalco Alupuram DNV GL Certificate AMMM00002UC explicitly approves extruded hexagonal solid bars up to 120 mm in VL 6061 (tempers T4, T5, T6). For Aluminium 7075 hex bars, Hindalco Renukoot certifies EN AW-7075 extruded rods/bars under 1922-CPR-1901 and AS9100D, with exact hex across-flats sizes confirmed via Hindalco TDS on enquiry.',
    productClassifications: [
      {
        name: 'Extruded Hexagonal Solid Bars',
        description:
          'Documented under Hindalco Alupuram DNV GL AMMM00002UC for VL 6061 hexagonal solids up to 120 mm in T4, T5, and T6 tempers.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Documented Across-Flats Capability',
        specification: 'Extruded hexagonal solids up to 120 mm (Alupuram DNV GL AMMM00002UC for VL 6061); 7075 hex sizes confirmed per Hindalco TDS',
        standardBasis: 'DNV GL AMMM00002UC / Renukoot 1922-CPR-1901',
      },
      {
        parameter: 'Documented Tempers',
        specification: 'T4, T5, T6 (VL 6061 per DNV GL); 7075 temper verified per Hindalco TDS/MTC',
        standardBasis: 'DNV GL AMMM00002UC / AS9100D',
      },
      {
        parameter: 'Surface Finish',
        specification: 'Mill extruded finish or precision CNC-ready finish',
        standardBasis: 'Hindalco Extrusions Documentation',
      },
    ],
    supplyConditions: ['Extruded Hexagonal Solid Bar (T4 / T5 / T6 — 6061)', 'Aerospace / High-Strength Hex Bar (7075 — confirmed per TDS)'],
    surfaceFinishes: ['Mill Extruded Finish', 'Anodised (enquiry-based)'],
    testingAndInspection: [
      'DNV GL / EN 755-1 & 755-2 / AS9100D verification as applicable',
      'NABL ISO/IEC 17025:2017 accredited laboratory test reporting',
    ],
    packagingAndSupply: 'Protected bundles in rigid wooden export crates preserving hexagonal corner geometry.',
    formApplicationGuidance:
      'Selected for CNC-turned fasteners, nuts, hydraulic/pneumatic connectors, marine hardware (6061), and high-strength aerospace/defence fittings (7075).',
    sourceIds: ['hindalco-dnvgl-6061-6082', 'hindalco-dedal-cpr-extrusions', 'hindalco-renukoot-as9100d'],
  },

  'structural-sections': {
    productTypeId: 'structural-sections',
    technicalOverview:
      'Hindalco operates major extrusion plants at Renukoot, Alupuram, Kuppam, and Silvassa (7", 8", and 10" presses), certified under EU CPR 1922-CPR-1901 (EN 15088:2005 / EN 755-1 & 755-2 for equal-leg angles, channels, and structural profiles in EN AW-6061, 6063, 6082), Alupuram DNV GL AMMM00002UC (VL 6061 & VL 6082 regular profiles ≤ 15 mm in T4/T5/T6), and Kuppam BIS IS 733:1983.',
    productClassifications: [
      {
        name: 'Equal-Leg Angles, Channels & Standard Profiles',
        description:
          'Explicitly certified on Hindalco Renukoot Certificate 1922-CPR-1901 under EN 15088:2005 / EN 755-1 & 755-2.',
      },
      {
        name: 'Marine Structural Profiles (DNV GL Approved)',
        description:
          'Alupuram DNV GL AMMM00002UC covers regular extruded profiles up to 15 mm in VL 6061 and VL 6082 (T4, T5, T6).',
      },
      {
        name: 'Architectural, Solar & Transport Custom Sections',
        description:
          'Curtain walls, facades, formwork, ladders, scaffolding, photovoltaic mounting systems, all-aluminium truck bodies (Maxloader™), EV battery frames, and industrial conveyor profiles.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Documented Profile Shapes',
        specification: 'Equal-leg Angles, Channels, Regular Profiles, Architectural/Curtain-Wall Profiles, Heat-Sink Profiles, and Multi-Mandrel Extrusions',
        standardBasis: 'Renukoot 1922-CPR-1901 / Hindalco Extrusions Pages',
      },
      {
        parameter: 'Documented Dimensional Approvals',
        specification:
          'Alupuram DNV GL: regular profiles up to 15 mm (VL 6061/6082); Kuppam BIS IS 733: width ≤ 101 mm, thickness ≤ 8 mm; Silvassa: 7" (20 MN), 8" (26 MN), 10" (40 MN) presses with up to 8 m anodising/coating line',
        standardBasis: 'DNV GL AMMM00002UC / BIS IS 733:1983 / Silvassa Profile',
        notes: 'Full section-modulus and custom die dimensions confirmed per Hindalco die catalogue / enquiry',
      },
      {
        parameter: 'Documented Tempers',
        specification: 'T4, T5, T6 (6061, 6063, 6082); F / O / T tempers per alloy & order specification',
        standardBasis: 'DNV GL / BIS IS 733 / Hindalco Defence',
      },
      {
        parameter: 'Surface Finishes & Coatings',
        specification: 'Mill finish, architectural/industrial anodising (up to 8 m at Silvassa), vertical powder coating, and QUALICOAT 2026 6-stage pretreatment coating (Kuppam)',
        standardBasis: 'QUALICOAT Licence 5203 / Silvassa Profile',
      },
    ],
    supplyConditions: [
      'Extruded Structural Profile (T4 / T5 / T6 — 6061, 6063, 6082)',
      'Marine & Transport Extruded Sections (confirmed per Hindalco TDS for 5083)',
    ],
    surfaceFinishes: [
      'Mill Extruded Finish',
      'Anodised Finish (up to 8 m profiles at Silvassa)',
      'QUALICOAT 2026 Powder-Coated Finish (Kuppam)',
    ],
    testingAndInspection: [
      'EN 15088:2005 / EN 755-1 & 755-2 Factory Production Control (Renukoot 1922-CPR-1901)',
      'IS 733:1983 BIS compliance (Kuppam) & DNV GL marine inspection (Alupuram)',
      'NABL ISO/IEC 17025:2017 lab testing & QUALICOAT coating adherence verification',
    ],
    packagingAndSupply:
      'Interleaved with protective film/paper in timber-reinforced export bundles preventing distortion and finish scuffing.',
    formApplicationGuidance:
      'Hindalco structural extrusions serve architectural facades, curtain walls and formwork, solar PV mounting systems, commercial truck bodies and EV battery enclosures, marine deck structures, and industrial automation frames.',
    sourceIds: [
      'hindalco-extrusions',
      'hindalco-dedal-cpr-extrusions',
      'hindalco-dnvgl-6061-6082',
      'hindalco-bis-is733',
      'hindalco-qualicoat-kuppam',
      'hindalco-mfg-silvassa',
      'hindalco-ind-construction',
      'hindalco-ind-batteries',
    ],
  },

  fittings: {
    productTypeId: 'fittings',
    technicalOverview:
      'Hindalco’s published online product portfolio covers primary aluminium, flat-rolled products, extrusions (including EN AW-6061 / VL 6061 solid/hollow bars and profiles), and HAAL 6061 forging/machining billets—rather than a standardised pipe-fittings catalogue. Global Metal Hub supplies Aluminium 6061 piping fittings on enquiry, with fitting dimensions, schedules, and governing standards verified via official mill/order technical documentation.',
    productClassifications: [
      {
        name: 'Feedstock Basis (Hindalco-Verified)',
        description:
          'Hindalco certifies EN AW-6061 / VL 6061 extruded bars & hollows (Renukoot 1922-CPR-1901; Alupuram DNV GL AMMM00002UC) and HAAL 6061 homogenised billets (178–1060 mm dia) used as input stock for forged or CNC-machined components.',
      },
      {
        name: 'Finished Pipe Fittings (Verification Required)',
        description:
          'Standard finished aluminium pipe fitting catalogues (elbows, tees, reducers, caps, stub ends) are not published on hindalco.com; exact configurations, schedules, and standards are confirmed per order.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Hindalco Publication Status',
        specification: 'Finished pipe-fitting dimensional tables (NPS, schedules, elbow/tee/reducer standards) are NOT published on hindalco.com',
        standardBasis: 'Exclusive Hindalco Reference Verification',
        notes: 'No non-Hindalco pipe-fitting dimensional tables are substituted',
      },
      {
        parameter: 'Verified Hindalco 6061 Input Material Basis',
        specification: 'EN AW-6061 / VL 6061 extrusions (T4, T5, T6) & HAAL 6061 aerospace/forging cast billets (178–1060 mm dia)',
        standardBasis: 'Renukoot 1922-CPR-1901 / DNV GL AMMM00002UC / HAAL',
      },
      {
        parameter: 'Fitting Types, Sizes & Schedules',
        specification: 'Confirmed in writing against project drawings, TDS, and MTC upon enquiry',
        standardBasis: 'Order Specification / Mill Test Certificate',
      },
    ],
    supplyConditions: [
      'T6 Heat-Treated Condition (confirmed per order TDS/MTC)',
      'Machined / Forged from Verified 6061 Stock',
    ],
    surfaceFinishes: ['Mill / Machined Finish', 'Anodised (enquiry-based)'],
    testingAndInspection: [
      'Chemical, mechanical, and dimensional verification confirmed via Mill Test Certificate on order',
      'NABL ISO/IEC 17025:2017 lab certification available on Hindalco input material',
    ],
    packagingAndSupply:
      'Individually cushioned and packed in wooden export cases with heat-number and order traceability.',
    formApplicationGuidance:
      'Supplied by Global Metal Hub on enquiry for aluminium piping assemblies, industrial fluid systems, and machined manifold connections; specify exact fitting geometry, schedule, and code at quotation stage.',
    sourceIds: ['hindalco-dedal-cpr-extrusions', 'hindalco-dnvgl-6061-6082', 'haal-cast-billets'],
  },

  flanges: {
    productTypeId: 'flanges',
    technicalOverview:
      'Hindalco’s published online portfolio focuses on primary aluminium, flat-rolled products, extrusions, and HAAL 6061 homogenised forging/ring-rolling billets (178–1060 mm dia)—not a finished pipe-flange pressure-class catalogue. Global Metal Hub supplies Aluminium 6061 flanges on enquiry, confirming flange type, pressure rating, facing, and governing code via mill/order technical documentation.',
    productClassifications: [
      {
        name: 'Forging & Ring-Rolling Billet Basis (HAAL)',
        description:
          'Hindalco-Almex Aerospace explicitly documents 6061 cast billets (178–1060 mm diameter, homogenised, UT Class-A) as raw material input stock for forged and ring-rolled components.',
      },
      {
        name: 'Finished Pipe Flanges (Verification Required)',
        description:
          'Standard finished aluminium flange catalogues (Weld Neck, Slip-On, Blind, Socket Weld, Threaded, Lap Joint pressure classes) are not published on hindalco.com; exact dimensions and pressure classes are verified per enquiry.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Hindalco Publication Status',
        specification: 'Finished pipe-flange dimensional & pressure-class tables are NOT published on hindalco.com',
        standardBasis: 'Exclusive Hindalco Reference Verification',
        notes: 'No non-Hindalco flange pressure-class tables are substituted',
      },
      {
        parameter: 'Verified Hindalco 6061 Forging/Machining Feedstock',
        specification: 'HAAL 6061 homogenised cast billets (178–1060 mm dia) for forged/ring-rolled parts; Alupuram VL 6061 solid bars (≤ 120 mm, T4/T5/T6)',
        standardBasis: 'HAAL Cast Billets / DNV GL AMMM00002UC',
      },
      {
        parameter: 'Flange Type, Size, Class & Facing',
        specification: 'Confirmed in writing against project drawings, governing flange code, and MTC upon enquiry',
        standardBasis: 'Order Specification / Mill Test Certificate',
      },
    ],
    supplyConditions: [
      'T6 Heat-Treated Forged / Machined Condition (confirmed per order TDS/MTC)',
    ],
    surfaceFinishes: ['Machined Gasket-Face Finish', 'Anodised (enquiry-based)'],
    testingAndInspection: [
      'Ultrasonic Class-A billet soundness documented by HAAL for aerospace forging feedstock',
      'Final flange dimensional, mechanical, and chemical compliance verified via order Mill Test Certificate',
    ],
    packagingAndSupply:
      'Gasket faces protected with caps/boards and packed in fumigated export wooden crates.',
    formApplicationGuidance:
      'Supplied by Global Metal Hub on enquiry for aluminium piping transitions, industrial vessels, and custom machined flanged joints; provide flange type, nominal size, pressure class, and standard on RFQ.',
    sourceIds: ['haal-cast-billets', 'hindalco-dnvgl-6061-6082', 'hindalco-dedal-cpr-extrusions'],
  },
}

export function buildAluminiumProductFormSpec(
  productTypeId: string,
): ProductFormTechnicalSpec | null {
  const bundle = ALUMINIUM_PRODUCT_FORM_SPECS[productTypeId]
  if (!bundle) return null
  return {
    productTypeId: bundle.productTypeId,
    technicalOverview: bundle.technicalOverview,
    productClassifications: bundle.productClassifications,
    specificationParameters: bundle.specificationParameters,
    dimensionalStandardsByGroup: {},
    supplyConditionsByGroup: {
      aluminium: bundle.supplyConditions,
    },
    surfaceFinishesByGroup: {
      aluminium: bundle.surfaceFinishes,
    },
    testingAndInspection: bundle.testingAndInspection,
    packagingAndSupply: bundle.packagingAndSupply,
    formApplicationGuidance: bundle.formApplicationGuidance,
  }
}
