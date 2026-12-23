/**
 * Global Metal Hub — Aluminium Grade Comparisons (Exclusive Hindalco Reference)
 *
 * All five comparison tables compare ONLY verifiable Hindalco-documented data
 * (alloy series, documented forms, verified Hindalco tempers, published
 * Hirakud-FRP DoP mechanical ranges where available, Hindalco-documented
 * standards/approvals, surface finishes, and documented applications).
 *
 * Where Hindalco does not publish a metric online (e.g., element %, quantitative
 * machinability/weldability ratings, or unpublished MPa tables), the cell
 * transparently states "Verify via Hindalco TDS / MTC" rather than substituting
 * third-party handbook numbers or declaring one grade universally superior.
 */

import type { AluminiumGradeComparison } from './types.ts'

export const ALUMINIUM_GRADE_COMPARISONS: readonly AluminiumGradeComparison[] = [
  {
    id: 'al-1100-vs-3003',
    title: 'Aluminium 1100 vs. Aluminium 3003',
    gradeAId: 'al-1100',
    gradeAName: 'Aluminium 1100 (AA 1100)',
    gradeBId: 'al-3003',
    gradeBName: 'Aluminium 3003 (AA 3003 / EN AW-3003)',
    summary:
      'Compares Hindalco-documented high-purity AA 1100 against Hindalco’s EN 15088:2005 flat-rolled and extruded AA 3003 programme.',
    selectionGuidance:
      'Neither alloy is universally superior: Hindalco documents AA 1100 where high purity and electrical conductivity are prioritised (such as lithium-ion battery cathode foils), whereas AA 3003 offers 24 published Hirakud-FRP EN 15088:2005 flat-rolled DoPs (O through H18) plus Renukoot EN 755-2 structural tube certification.',
    sourceIds: [
      'hindalco-ind-batteries',
      'hindalco-hirakud-dops-3003',
      'hindalco-dedal-cpr-extrusions',
      'hindalco-frp',
    ],
    rows: [
      {
        characteristic: 'Hindalco Alloy Series & Class',
        gradeAValue: '1xxx series (high-purity non-heat-treatable; AA 1100)',
        gradeBValue: '3xxx series (non-heat-treatable; AA 3003 / EN AW-3003)',
      },
      {
        characteristic: 'Chemical Composition (Hindalco Online)',
        gradeAValue: 'EN 573 referenced; element % table requires Hindalco TDS / MTC verification',
        gradeBValue: 'EN 573-1 / EN 15088:2005 referenced; element % table requires Hindalco TDS / MTC verification',
      },
      {
        characteristic: 'Published Hindalco Mechanical Data',
        gradeAValue: 'Not published on hindalco.com — verify via Hindalco TDS / MTC',
        gradeBValue: 'Verified Hirakud-FRP DoPs (0.20–4.0 mm): O (UTS 95–135 MPa, YS ≥ 35 MPa, El ≥ 15–23%); H14/H24 (UTS 145–185 MPa, YS ≥ 125 MPa); H18 (190 MPa, YS ≥ 170 MPa)',
      },
      {
        characteristic: 'Hindalco-Documented Tempers',
        gradeAValue: 'Confirmed per Hindalco TDS / enquiry (O & H-series)',
        gradeBValue: 'O, H14, H16, H18, H22, H24 (verified across 24 Hirakud-FRP DoPs)',
      },
      {
        characteristic: 'Catalogued Product Forms',
        gradeAValue: 'Sheet, Plate, Coil, Circle, Wire, Round Bar',
        gradeBValue: 'Sheet, Plate, Coil, Circle (FRP) & Extruded Tube (Renukoot EN 755-2)',
      },
      {
        characteristic: 'Formability / Bendability & Conductivity',
        gradeAValue: 'High elongation, purity & outstanding electrical/thermal conductivity (battery foils & forming)',
        gradeBValue: 'High ductility in O temper (≥ 15–23% El); 2T at 90° bendability declared in H24 (3.0–4.0 mm DoP)',
      },
      {
        characteristic: 'Hindalco-Documented Standards',
        gradeAValue: 'EN 573 (referenced), IS 5484 (EC rod benchmark), IATF 16949, NABL ISO/IEC 17025',
        gradeBValue: 'EN 15088:2005, EN 485-1/2/3/4 (Hirakud FRP), EN 755-1/2 (Renukoot), EN 573-1, NABL ISO/IEC 17025',
      },
      {
        characteristic: 'Hindalco-Documented Applications',
        gradeAValue: 'Battery cathode foils (EV/ESS), fin stock, cookware circles, electrical/packaging conversions',
        gradeBValue: 'Load-bearing constructional flat-rolled stock, roofing/cladding, HVAC tubes/fins, cookware & general sheet work',
      },
    ],
  },

  {
    id: 'al-5052-vs-5083',
    title: 'Aluminium 5052 vs. Aluminium 5083',
    gradeAId: 'al-5052',
    gradeAName: 'Aluminium 5052 (AA 5052 / EN AW-5052)',
    gradeBId: 'al-5083',
    gradeBName: 'Aluminium 5083 (AA 5083 / NV 5083)',
    summary:
      'Compares Hindalco’s two EN 15088:2005 5xxx flat-rolled alloys using directly verified Hirakud-FRP DoP mechanical ranges and DNV/IRS marine approvals.',
    selectionGuidance:
      'Both alloys belong to the non-heat-treatable 5xxx family. AA 5052 offers 8 verified Hirakud-FRP cold-rolled tempers (O through H38) down to 0.15 mm for formed sheet/coil/circle work, while AA 5083 delivers higher annealed/H111 strength (275–350 MPa UTS vs. 170–215 MPa in O temper) and holds explicit Hindalco DNV and IRS ship-structural works approvals (3–8 mm hot-rolled plates/sheets/coils).',
    sourceIds: [
      'hindalco-hirakud-dops-5052',
      'hindalco-hirakud-dops-5083',
      'hindalco-dnv-5083',
      'hindalco-irs-5083',
      'haal-cast-billets',
    ],
    rows: [
      {
        characteristic: 'Hindalco Alloy Series & Designations',
        gradeAValue: '5xxx series — AA 5052 / EN AW-5052',
        gradeBValue: '5xxx series — AA 5083 / NV 5083 / 5083',
      },
      {
        characteristic: 'Chemical Composition (Hindalco Online)',
        gradeAValue: 'EN 573-1 / EN 15088:2005 referenced; verify element % via Hindalco TDS / MTC',
        gradeBValue: 'EN 15088:2005 / DNV / IRS referenced; verify element % via Hindalco TDS / MTC',
      },
      {
        characteristic: 'Published Hindalco O-Temper Strength (FRP)',
        gradeAValue: 'UTS 170–215 MPa · 0.2% Yield ≥ 65 MPa · El ≥ 12–18% (0.20–3.20 mm; 0.15–0.20 mm UTS only)',
        gradeBValue: 'UTS 275–350 MPa · 0.2% Yield ≥ 125 MPa · El ≥ 11–15% (0.20–4.0 mm, O & H111)',
      },
      {
        characteristic: 'Published Hindalco Strain-Hardened Tempers',
        gradeAValue: 'H14 (230–280 / ≥ 180 MPa), H22 & H32 (210–260 / ≥ 130 MPa), H34 (230–280 / ≥ 150 MPa), H36 (250–300 / ≥ 180 MPa), H18 & H38 (≥ 270 MPa)',
        gradeBValue: 'H111 (275–350 / ≥ 125 MPa, 0.20–4.0 mm DoP); H321 marine temper approved under DNV (2–8 mm) & IRS (3–8 mm) — MPa via Hindalco MTC',
      },
      {
        characteristic: 'Marine Classification Approvals (Hindalco)',
        gradeAValue: 'No DNV / IRS ship-structural certificate hosted on hindalco.com',
        gradeBValue: 'DNV AMMM00002Z2 (H321, 2 < t ≤ 8 mm) & IRS 2023WAQC025 (O/H111/H321, 3–8 mm, max width 1550 mm; H321 corrosion test Clause 2.10.3)',
      },
      {
        characteristic: 'Catalogued Product Forms',
        gradeAValue: 'Sheet, Plate, Coil, Circle (Flat Rolled)',
        gradeBValue: 'Plate, Sheet, Round Bar, Flat Bar, Pipe, Structural Sections (+ HAAL 5083 cast billets)',
      },
      {
        characteristic: 'Corrosion & Service Considerations',
        gradeAValue: 'Corrosion-resistant 5xxx sheet stock for EV battery cover sheets and industrial fabrication',
        gradeBValue: 'Marine ship-structural qualification; H321 requires mandatory metallographic / corrosion testing per IRS Clause 2.10.3',
      },
      {
        characteristic: 'Hindalco-Documented Applications',
        gradeAValue: 'EV battery enclosure cover sheets, structural constructional sheet/coil, circles & formed enclosures',
        gradeBValue: 'Ship hulls, decks & marine structures, rail wagons, trailers, defence structures & welded heavy plates',
      },
    ],
  },

  {
    id: 'al-6061-vs-6063',
    title: 'Aluminium 6061 vs. Aluminium 6063',
    gradeAId: 'al-6061',
    gradeAName: 'Aluminium 6061 (EN AW-6061 / VL 6061)',
    gradeBId: 'al-6063',
    gradeBName: 'Aluminium 6063 (AA 6063 / EN AW-6063 / IS 63400)',
    summary:
      'Compares Hindalco-certified 6061 structural/marine/aerospace alloy against Hindalco’s 6063 architectural, anodising, and electrical extrusion alloy.',
    selectionGuidance:
      'Select based on certification and application requirements: Hindalco holds DNV GL marine approval (VL 6061) and HAAL aerospace billet/slab coverage for 6061 across 11 forms, whereas 6063 is Hindalco’s primary extrusion billet alloy (5"–9") and Kuppam BIS IS 733 / QUALICOAT architectural & heat-sink extrusion platform.',
    sourceIds: [
      'hindalco-dedal-cpr-extrusions',
      'hindalco-dnvgl-6061-6082',
      'hindalco-bis-is733',
      'hindalco-qualicoat-kuppam',
      'hindalco-ready-reckoner',
      'haal-cast-billets',
    ],
    rows: [
      {
        characteristic: 'Hindalco Designations',
        gradeAValue: 'EN AW-6061 (Renukoot CPR), VL 6061 (Alupuram DNV GL), 6061 (HAAL)',
        gradeBValue: 'EN AW-6063 (Renukoot CPR), AA 6063 (Primary Billets), IS 63400 (Kuppam BIS IS 733)',
      },
      {
        characteristic: 'Chemical & Mechanical Tables (Hindalco Online)',
        gradeAValue: 'Not publicly tabulated on hindalco.com — verify via Hindalco TDS / MTC (EN 573-1 / EN 755-2 / DNV GL)',
        gradeBValue: 'Not publicly tabulated on hindalco.com — verify via Hindalco TDS / MTC (EN 573-1 / EN 755-2 / IS 733)',
      },
      {
        characteristic: 'Hindalco-Documented Tempers',
        gradeAValue: 'T4, T5, T6 (Alupuram DNV GL AMMM00002UC); T / O / F per enquiry',
        gradeBValue: 'T4, T5 (Kuppam BIS IS 733:1983 for IS 63400); T6 per extrusion order TDS',
      },
      {
        characteristic: 'Marine & Aerospace Approvals (Hindalco)',
        gradeAValue: 'DNV GL AMMM00002UC (solids ≤ 120 mm, hollows ≤ 35 mm, profiles ≤ 15 mm); HAAL AS9100 billets & slabs; Renukoot AS9100D',
        gradeBValue: 'Renukoot EU CPR 1922-CPR-1901 (EN 15088:2005); Kuppam BIS IS 733:1983 & QUALICOAT 2026',
      },
      {
        characteristic: 'Catalogued Product Forms',
        gradeAValue: '11 forms: Pipe, Tube, Plate, Sheet, Round/Flat/Square/Hex Bar, Structural Sections, Fittings & Flanges',
        gradeBValue: '6 forms: Pipe, Tube, Round Bar, Flat Bar, Square Bar, Structural Sections (+ AA 6063 Primary Billets)',
      },
      {
        characteristic: 'Surface Finish & Coating Focus',
        gradeAValue: 'Mill, anodised, CNC machined, powder-coated for structural/marine/EV assemblies',
        gradeBValue: 'Exceptional anodising quality (up to 8 m at Silvassa) and QUALICOAT 2026 6-stage architectural powder coating (Kuppam)',
      },
      {
        characteristic: 'Hindalco-Documented Applications',
        gradeAValue: 'Marine structures, EV battery frames/enclosures, transport chassis, aerospace/defence feedstock, industrial piping & machinery',
        gradeBValue: 'Architectural doors/windows/facades, curtain walls, solar PV mounting, heat-sink & LED profiles, motor housings & busbars',
      },
    ],
  },

  {
    id: 'al-6082-vs-6061',
    title: 'Aluminium 6082 vs. Aluminium 6061',
    gradeAId: 'al-6082',
    gradeAName: 'Aluminium 6082 (EN AW-6082 / VL 6082)',
    gradeBId: 'al-6061',
    gradeBName: 'Aluminium 6061 (EN AW-6061 / VL 6061)',
    summary:
      'Compares Hindalco’s two DNV GL and EU CPR co-certified structural 6xxx-series extrusion alloys.',
    selectionGuidance:
      'Hindalco certifies BOTH EN AW-6082/VL 6082 and EN AW-6061/VL 6061 under Renukoot 1922-CPR-1901 (EN 15088:2005 / EN 755-2) and Alupuram DNV GL AMMM00002UC (T4/T5/T6). Selection typically follows regional structural code preference (European EN / Indian BIS IS 733 IS 64430 T6 for 6082 vs. broad multi-form availability including hex bars, slabs, and enquiry-based piping components for 6061).',
    sourceIds: [
      'hindalco-dedal-cpr-extrusions',
      'hindalco-dnvgl-6061-6082',
      'hindalco-bis-is733',
      'haal-cast-billets',
      'haal-cast-slabs',
    ],
    rows: [
      {
        characteristic: 'Hindalco Designations',
        gradeAValue: 'EN AW-6082 (Renukoot CPR), VL 6082 (Alupuram DNV GL), IS 64430 (Kuppam BIS IS 733), 6082 (HAAL)',
        gradeBValue: 'EN AW-6061 (Renukoot CPR), VL 6061 (Alupuram DNV GL), 6061 (HAAL)',
      },
      {
        characteristic: 'Chemical & Mechanical Tables (Hindalco Online)',
        gradeAValue: 'Not publicly tabulated on hindalco.com — verify exact EN 755-2 / IS 733 / DNV GL limits via Hindalco TDS / MTC',
        gradeBValue: 'Not publicly tabulated on hindalco.com — verify exact EN 755-2 / DNV GL limits via Hindalco TDS / MTC',
      },
      {
        characteristic: 'DNV GL Marine Approval (Alupuram AMMM00002UC)',
        gradeAValue: 'Approved: VL 6082 solids ≤ 120 mm, hollows ≤ 35 mm, regular profiles ≤ 15 mm (T4, T5, T6)',
        gradeBValue: 'Approved: VL 6061 solids ≤ 120 mm, hollows ≤ 35 mm, regular profiles ≤ 15 mm (T4, T5, T6)',
      },
      {
        characteristic: 'BIS IS 733:1983 Endorsement (Kuppam)',
        gradeAValue: 'Endorsed: IS 64430 (6082 structural equivalent) in T6 temper (width ≤ 101 mm, thickness ≤ 8 mm, dia ≤ 60 mm)',
        gradeBValue: 'Not listed on Kuppam BIS IS 733 endorsement (certified under EU CPR EN 15088 & DNV GL)',
      },
      {
        characteristic: 'HAAL Aerospace Feedstock Coverage',
        gradeAValue: 'HAAL Cast Billets (178–1060 mm dia)',
        gradeBValue: 'HAAL Cast Billets (178–1060 mm dia) AND Cast Rolling Slabs (420/520 mm × 1620 mm)',
      },
      {
        characteristic: 'Catalogued Product Forms',
        gradeAValue: '8 forms: Plate, Sheet, Round/Flat/Square Bar, Pipe, Tube, Structural Sections',
        gradeBValue: '11 forms: adds Hex Bar, Fittings & Flanges (enquiry-verified) to the full structural range',
      },
      {
        characteristic: 'Hindalco-Documented Applications',
        gradeAValue: 'European/marine structural profiles, bridges/trusses, commercial truck bodies (Maxloader™), rail & heavy industrial machinery',
        gradeBValue: 'Marine & structural engineering, EV battery enclosures, transport, aerospace/defence feedstock, and broad multi-form CNC/piping uses',
      },
    ],
  },

  {
    id: 'al-2024-vs-7075',
    title: 'Aluminium 2024 vs. Aluminium 7075',
    gradeAId: 'al-2024',
    gradeAName: 'Aluminium 2024 (2xxx Hard Alloy)',
    gradeBId: 'al-7075',
    gradeBName: 'Aluminium 7075 (EN AW-7075 / 7xxx Hard Alloy)',
    summary:
      'Compares Hindalco-Almex Aerospace Limited (HAAL) and Hindalco Defence’s two flagship aerospace hard-alloy families.',
    selectionGuidance:
      'Both 2024 and 7075 are cast by HAAL as UT Class-A homogenised billets (178–1060 mm dia) and rolling slabs (420/520 mm thick) under AS9100 quality control. Hindalco additionally certifies EN AW-7075 directly for Renukoot structural extrusions (1922-CPR-1901) and extruded aircraft rods (Defence Solutions). Confirm alloy selection and exact temper mechanicals directly from Hindalco/HAAL aerospace datasheets.',
    sourceIds: [
      'haal-cast-billets',
      'haal-cast-slabs',
      'haal-technology',
      'hindalco-ind-defence',
      'hindalco-dedal-cpr-extrusions',
      'hindalco-renukoot-as9100d',
    ],
    rows: [
      {
        characteristic: 'Hindalco Alloy Series',
        gradeAValue: '2xxx series aerospace hard alloy (Alloy 2024)',
        gradeBValue: '7xxx series aerospace hard alloy (EN AW-7075 / Alloy 7075)',
      },
      {
        characteristic: 'Chemical & Mechanical Tables (Hindalco Online)',
        gradeAValue: 'Not published on hindalco.com / hindalcoalmex.com — verify via official Hindalco / HAAL TDS & MTC',
        gradeBValue: 'Not published on hindalco.com / hindalcoalmex.com — verify via official Hindalco / HAAL TDS & MTC',
      },
      {
        characteristic: 'HAAL Cast Billets & Rolling Slabs',
        gradeAValue: 'Cast Billets (178–1060 mm dia) & Cast Slabs (420/520 mm × 1620 mm), homogenised, UT Class-A',
        gradeBValue: 'Cast Billets (178–1060 mm dia) & Cast Slabs (420/520 mm × 1620 mm), homogenised, UT Class-A',
      },
      {
        characteristic: 'Hindalco Extrusion Certification',
        gradeAValue: '2xxx hard-alloy extrusion capability documented on Hindalco Defence (specific Renukoot CPR cites EN AW-2014)',
        gradeBValue: 'Explicitly named for extruded aircraft rods (Hindalco Defence, AS9100D) AND certified under Renukoot 1922-CPR-1901 (EN AW-7075)',
      },
      {
        characteristic: 'Documented Temper Families',
        gradeAValue: 'T, O, or F tempers per customer technical specification (Hindalco Defence); exact aging temper verified per TDS',
        gradeBValue: 'T, O, or F tempers per customer technical specification (Hindalco Defence); exact aging temper verified per TDS',
      },
      {
        characteristic: 'Catalogued Product Forms',
        gradeAValue: 'Plate, Sheet, Round Bar, Flat Bar, Tube',
        gradeBValue: 'Plate, Sheet, Round Bar, Flat Bar, Square Bar, Hex Bar',
      },
      {
        characteristic: 'Hindalco-Documented Testing & QMS',
        gradeAValue: 'AS9100, ISO/IEC 17025, Class-A UT, AlScan™ hydrogen & Z-Met™ inclusion testing (HAAL)',
        gradeBValue: 'AS9100D (Renukoot & HAAL), EN 15088:2005 / EN 755-2 (Renukoot), Class-A UT, AlScan™ & Z-Met™ (HAAL)',
      },
      {
        characteristic: 'Hindalco-Documented Applications',
        gradeAValue: 'Civil & military aircraft feedstock, missile/land defence systems, launch vehicles, satellites, semiconductor & transport parts',
        gradeBValue: 'Modern aircraft extruded rods, airworthy (CEMILAC) structures, missile/defence forgings, satellites & precision high-load machined bars/plates',
      },
    ],
  },
]

export function getAluminiumComparisonsForGrade(
  gradeId: string,
): readonly AluminiumGradeComparison[] {
  return ALUMINIUM_GRADE_COMPARISONS.filter(
    (cmp) => cmp.gradeAId === gradeId || cmp.gradeBId === gradeId,
  )
}
