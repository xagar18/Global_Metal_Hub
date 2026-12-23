/**
 * Global Metal Hub — Official Hindalco Technical Source Registry (Aluminium ONLY)
 *
 * Exclusive external reference registry for all Aluminium pages.
 * Every URL belongs strictly to official Hindalco domains:
 *   - https://www.hindalco.com/
 *   - https://www.hindalcoalmex.com/ (Hindalco-Almex Aerospace Limited, Hindalco subsidiary)
 *
 * Commercial Independence Note:
 * Global Metal Hub operates as an independent supplier, stockist, and exporter.
 * Global Metal Hub is not Hindalco Industries Limited and does not claim to be
 * an authorised Hindalco distributor.
 */

import type { HindalcoSourceReference } from './types.ts'

export const HINDALCO_SOURCE_REFERENCES: Readonly<
  Record<string, HindalcoSourceReference>
> = {
  'hindalco-aluminium-overview': {
    id: 'hindalco-aluminium-overview',
    title: 'Aluminium Business Overview — Hindalco Industries Limited',
    url: 'https://www.hindalco.com/businesses/aluminium',
    issuingUnit: 'Hindalco Industries Limited',
    documentType: 'Official Product Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Overview of Hindalco aluminium operations across primary aluminium, flat-rolled products, extrusions, and foil & packaging.',
  },
  'hindalco-frp': {
    id: 'hindalco-frp',
    title: 'Flat Rolled Products (Aluminium Sheets, Plates, Coils & Circles) — Hindalco',
    url: 'https://www.hindalco.com/businesses/aluminium/flat-rolled-products',
    issuingUnit: 'Hindalco Industries Limited (Hirakud FRP, Belur, Taloja, Renukoot, Mouda)',
    documentType: 'Official Product Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Product scope for rolled aluminium sheets, plates, coils, circles, tread/flooring sheets, roofing profiles, fin stock, closure stock, and can body stock.',
  },
  'hindalco-extrusions': {
    id: 'hindalco-extrusions',
    title: 'Aluminium Extrusions — Hindalco Industries Limited',
    url: 'https://www.hindalco.com/businesses/aluminium/extrusions',
    issuingUnit: 'Hindalco Industries Limited (Renukoot, Alupuram, Kuppam, Silvassa)',
    documentType: 'Official Product Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Extruded rods, bars, pipes, tubes, busbars, structural profiles, architectural fenestration, automotive/EV extrusions, and aerospace/defence profiles.',
  },
  'hindalco-primary': {
    id: 'hindalco-primary',
    title: 'Primary Aluminium (Ingots, Billets & Wire Rods) — Hindalco',
    url: 'https://www.hindalco.com/businesses/aluminium/primary-aluminium',
    issuingUnit: 'Hindalco Industries Limited (Renukoot, Hirakud, Mahan, Aditya)',
    documentType: 'Official Product Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Primary aluminium ingots, EC-grade wire rods (IS 5484), alloy wire rods, extrusion billets, and governing Indian standards (IS 4026, IS 11890, IS 5484, IS 617).',
  },
  'hindalco-ready-reckoner': {
    id: 'hindalco-ready-reckoner',
    title: 'Hindalco Primary Aluminium Ready Reckoner (23 December 2026)',
    url: 'https://www.hindalco.com/Upload/PDF/primary-ready-reckoner-23-december-2026.pdf',
    issuingUnit: 'Hindalco Industries Limited — Primary Aluminium',
    documentType: 'Primary Aluminium Ready Reckoner',
    publicationOrIssueDate: '23 December 2026',
    summary:
      'Lists primary aluminium ingots (P0406, P0610, P1020, CG), EC Grade wire rods (9.5 mm dia, 61% IACS minimum conductivity), 6201 alloy wire rods (9.5 mm), and AA 6063 extrusion billets (5", 6", 7", 8", 9" diameters).',
  },
  'hindalco-certifications': {
    id: 'hindalco-certifications',
    title: 'Quality & Environmental Certifications & Declarations of Performance — Hindalco',
    url: 'https://www.hindalco.com/about-us/certifications',
    issuingUnit: 'Hindalco Industries Limited',
    documentType: 'Official Product Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Official repository of Hindalco EN 15088:2005 Declarations of Performance (DoPs), DNV & IRS marine approvals, BIS licences, AS9100D, IATF 16949, QUALICOAT, and NABL ISO/IEC 17025 certificates.',
  },
  'hindalco-hirakud-dops-3003': {
    id: 'hindalco-hirakud-dops-3003',
    title: 'Hirakud-FRP Declarations of Performance (24 PDFs) — AA 3003 Flat Rolled Products (EN 15088:2005 / EN 485)',
    url: 'https://www.hindalco.com/Upload/PDF/AA3003-H14-(1.50-to-3.0).pdf',
    issuingUnit: 'Hindalco Industries Limited — Hirakud FRP Plant (Notified Body TÜV NORD 0045)',
    documentType: 'Declaration of Performance (EN 15088:2005)',
    publicationOrIssueDate: 'CE Marking Year 2021 (published on hindalco.com/about-us/certifications)',
    summary:
      '24 official EN 15088:2005 / EN 485-1,2,3,4 Declarations of Performance declaring Transverse UTS, 0.2% Offset Yield Strength, and Elongation (50 mm GL) for AA 3003 flat-rolled products across tempers O, H14, H16, H18, H22, H24 (0.20–4.0 mm).',
  },
  'hindalco-hirakud-dops-5052': {
    id: 'hindalco-hirakud-dops-5052',
    title: 'Hirakud-FRP Declarations of Performance (25 PDFs) — AA 5052 Flat Rolled Products (EN 15088:2005 / EN 485)',
    url: 'https://www.hindalco.com/Upload/PDF/AA5052-H32-(-1.50-to-3.0).pdf',
    issuingUnit: 'Hindalco Industries Limited — Hirakud FRP Plant (Notified Body TÜV NORD 0045)',
    documentType: 'Declaration of Performance (EN 15088:2005)',
    publicationOrIssueDate: 'CE Marking Year 2021 (published on hindalco.com/about-us/certifications)',
    summary:
      '25 official EN 15088:2005 / EN 485-1,2,3,4 Declarations of Performance declaring Transverse UTS, 0.2% Offset Yield Strength, and Elongation (50 mm GL) for AA 5052 flat-rolled products across tempers O, H14, H18, H22, H32, H34, H36, H38 (0.15–4.80 mm).',
  },
  'hindalco-hirakud-dops-5083': {
    id: 'hindalco-hirakud-dops-5083',
    title: 'Hirakud-FRP Declarations of Performance (8 PDFs) — AA 5083 Flat Rolled Products (EN 15088:2005 / EN 485)',
    url: 'https://www.hindalco.com/Upload/PDF/AA5083-O-(1.5-to-3.0).pdf',
    issuingUnit: 'Hindalco Industries Limited — Hirakud FRP Plant (Notified Body TÜV NORD 0045)',
    documentType: 'Declaration of Performance (EN 15088:2005)',
    publicationOrIssueDate: 'CE Marking Year 2021 (published on hindalco.com/about-us/certifications)',
    summary:
      '8 official EN 15088:2005 / EN 485-1,2,3,4 Declarations of Performance declaring Transverse UTS (275–350 MPa), 0.2% Offset Yield Strength (125 MPa min), and Elongation (11–15% on 50 mm GL) for AA 5083 flat-rolled products in tempers O and H111 (0.20–4.0 mm).',
  },
  'hindalco-dnv-5083': {
    id: 'hindalco-dnv-5083',
    title: 'DNV Approval of Manufacturer Certificate No. AMMM00002Z2 — NV 5083 Hot-Rolled Coils, Plates & Sheets',
    url: 'https://www.hindalco.com/Upload/PDF/hirakud-AMMM00002Z2.pdf',
    issuingUnit: 'Hindalco Industries Limited — Hirakud FRP Plant (DNV Approval)',
    documentType: 'Marine Classification Approval',
    publicationOrIssueDate: '23 June 2022',
    summary:
      'Approves Hindalco Hirakud FRP Plant under DNV Rules for Classification – Ships for NV 5083 hot-rolled coils, plates, and sheets in thickness 2 < t ≤ 8 mm, maximum width 1200 mm, temper H321.',
  },
  'hindalco-irs-5083': {
    id: 'hindalco-irs-5083',
    title: 'Indian Register of Shipping Works Approval Certificate No. 2023WAQC025 — 5083/5086 Ship Structural Rolled Products',
    url: 'https://www.hindalco.com/Upload/PDF/2023WAQC025-digitally-signed.pdf',
    issuingUnit: 'Hindalco Industries Limited — Hirakud FRP Plant (with shearing/dispatch at Belur & Taloja Works)',
    documentType: 'Marine Classification Approval',
    publicationOrIssueDate: '04 September 2023',
    validUntil: '03 September 2028',
    summary:
      'Approves hot-rolled coils, plates, and sheets in grades 5083/5086, tempers O, H111, and H321, thickness 3 mm to 8 mm, max plate/sheet width 1550 mm under IRS Rules Pt. 2, Ch. 9 (requiring H321 metallographic/corrosion testing per Clause 2.10.3).',
  },
  'hindalco-dnvgl-6061-6082': {
    id: 'hindalco-dnvgl-6061-6082',
    title: 'DNV GL Approval of Manufacturer Certificate No. AMMM00002UC — VL 6061 & VL 6082 Extruded Products',
    url: 'https://www.hindalco.com/Upload/PDF/alupuram-DNVGL-MOA-MMM00002UC-Hindalco_DNV_GL.pdf',
    issuingUnit: 'Hindalco Industries Limited — Alupuram Works (DNV GL Approval)',
    documentType: 'Marine Classification Approval',
    publicationOrIssueDate: '16 February 2021',
    summary:
      'Approves VL 6061 and VL 6082 extruded solids (round, rectangular, square, hexagon; max 120 mm), extruded hollows (round, rectangular, square, hexagon; max 35 mm), and regular extruded profiles (max 15 mm) in tempers T4, T5, and T6.',
  },
  'hindalco-dedal-cpr-extrusions': {
    id: 'hindalco-dedal-cpr-extrusions',
    title: 'Certificate of Conformity of Factory Production Control 1922-CPR-1901 — Structural Aluminium Extrusions (EN 15088:2005)',
    url: 'https://www.hindalco.com/Upload/PDF/dedal-attestation-certification.pdf',
    issuingUnit: 'Hindalco Industries Limited — Renukoot Plant (Notified Body 1922 Dedal)',
    documentType: 'EU Construction Products Certificate (CPR)',
    publicationOrIssueDate: '16 December 2025',
    validUntil: '12 January 2027',
    summary:
      'Certifies Renukoot extruded rods, flats/bars, squares, equal-leg angles, channels, round/rectangular/square tubes, and profiles under EN 15088:2005, EN 755-1, EN 755-2, and EN 573-1 for EN AW-2014, 3003, 5052, 6061, 6063, 6082, 7075 (and 6005/6060/6101/6351).',
  },
  'hindalco-bis-is733': {
    id: 'hindalco-bis-is733',
    title: 'BIS Licence Endorsement CM/L-6600084716 (IS 733:1983) — Wrought Aluminium & Alloy Bars, Rods & Sections',
    url: 'https://www.hindalco.com/Upload/PDF/kuppam-bis-license-is-733-2025.pdf',
    issuingUnit: 'Hindalco Industries Limited — Kuppam Works (Bureau of Indian Standards)',
    documentType: 'BIS Licence Endorsement',
    publicationOrIssueDate: '04 February 2025',
    summary:
      'Endorses IS 733:1983 wrought aluminium bars, rods, and sections up to 101 mm width, 8 mm thickness, and 60 mm diameter across IS 63400 (T4, T5), IS 64430 (T6), and IS 19500 (F).',
  },
  'hindalco-renukoot-as9100d': {
    id: 'hindalco-renukoot-as9100d',
    title: 'AS9100D & ISO 9001:2015 Certificate No. 10000445582-MSC-ANAB-IND — Aerospace & Defence Extrusions',
    url: 'https://www.hindalco.com/Upload/PDF/AS9100-RevD-Certification.pdf',
    issuingUnit: 'Hindalco Industries Limited — Renukoot Fabrication Technical Department (DNV)',
    documentType: 'Aerospace / Automotive / Lab Certification',
    publicationOrIssueDate: '06 July 2024',
    validUntil: '05 July 2027',
    summary:
      'AS9100D (technically equivalent to EN 9100:2018 and JISQ 9100:2016) covering manufacture and supply of aluminium alloy extruded products for aviation, space, defence, and industrial applications.',
  },
  'hindalco-alupuram-as9100': {
    id: 'hindalco-alupuram-as9100',
    title: 'AS9100:2016 Certificate No. 50297161 AS0016A — Alupuram Aluminium Alloy Extruded Products',
    url: 'https://www.hindalco.com/Upload/PDF/alupuram-DQS-AS9100D-20-21_DQS.pdf',
    issuingUnit: 'Hindalco Industries Limited — Alupuram Works (DQS Inc.)',
    documentType: 'Aerospace / Automotive / Lab Certification',
    publicationOrIssueDate: '23 November 2023',
    validUntil: '16 November 2026',
    summary:
      'AS9100:2016 Aerospace Quality Management System certification for manufacture of aluminium alloy extruded products at Alupuram Works.',
  },
  'hindalco-qualicoat-kuppam': {
    id: 'hindalco-qualicoat-kuppam',
    title: 'QUALICOAT 2026 Licence No. 5203 — Architectural Coating Applicator (Kuppam Works)',
    url: 'https://www.hindalco.com/Upload/PDF/kuppam-qualicoat-certificate.pdf',
    issuingUnit: 'Hindalco Industries Limited — Kuppam Works (QUALICOAT Zurich)',
    documentType: 'Aerospace / Automotive / Lab Certification',
    publicationOrIssueDate: '18 December 2025',
    validUntil: '31 December 2026',
    summary:
      'Authorises Kuppam Works 6-stage pretreatment architectural powder coating line in conformity with QUALICOAT 2026 specifications.',
  },
  'hindalco-iatf-renukoot': {
    id: 'hindalco-iatf-renukoot',
    title: 'IATF 16949:2016 Certificate No. 0583821 — Automotive Aluminium Alloy Extruded Products (Renukoot)',
    url: 'https://www.hindalco.com/Upload/PDF/IATF-16949-2016-renukoot-extrusion.pdf',
    issuingUnit: 'Hindalco Industries Limited — Renukoot Extrusion (DNV)',
    documentType: 'Aerospace / Automotive / Lab Certification',
    publicationOrIssueDate: '22 September 2025',
    validUntil: '16 September 2028',
    summary:
      'IATF 16949:2016 certification covering manufacture of aluminium alloy extruded products and machined components.',
  },
  'hindalco-iatf-taloja': {
    id: 'hindalco-iatf-taloja',
    title: 'IATF 16949:2016 Certificate No. 0505695 — Automotive Aluminium Rolled Products (Taloja)',
    url: 'https://www.hindalco.com/Upload/PDF/certificate-taloja-plant-IATF-16949-2016.pdf',
    issuingUnit: 'Hindalco Industries Limited — Taloja FRP Plant (DNV)',
    documentType: 'Aerospace / Automotive / Lab Certification',
    publicationOrIssueDate: '15 March 2024',
    validUntil: '14 March 2027',
    summary:
      'IATF 16949:2016 automotive quality management certification for aluminium rolled products manufactured at Taloja Works.',
  },
  'hindalco-nabl-renukoot': {
    id: 'hindalco-nabl-renukoot',
    title: 'NABL ISO/IEC 17025:2017 Accreditation Certificate TC-16637 — Hindalco Central Laboratory, Renukoot',
    url: 'https://www.hindalco.com/Upload/PDF/renukoot-certificate-TC-5144_ISO-17025.pdf',
    issuingUnit: 'Central Laboratory, Hindalco Industries Limited — Renukoot (NABL)',
    documentType: 'Aerospace / Automotive / Lab Certification',
    publicationOrIssueDate: '22 August 2025',
    validUntil: '21 August 2029',
    summary:
      'NABL accreditation under ISO/IEC 17025:2017 for testing competence at Hindalco Central Laboratory (complemented by Hirakud FRP TC-12288, Alupuram TC-11109, and Belur R&D TC-5911).',
  },
  'haal-cast-billets': {
    id: 'haal-cast-billets',
    title: 'Aerospace Hard-Alloy Cast Billets (2024, 5083, 6061, 6082, 7075) — Hindalco-Almex Aerospace Limited',
    url: 'https://www.hindalcoalmex.com/cast-billets.html',
    issuingUnit: 'Hindalco-Almex Aerospace Limited (HAAL — Hindalco Subsidiary)',
    documentType: 'Aerospace Cast-House Product Specification',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Documents homogenised, scalped/unscalped aerospace hard-alloy cast billets (178 mm to 1060 mm diameter) across alloys including 2024, 5083, 6061, 6082, and 7075 for forging, ring-rolling, and extrusion feedstock.',
  },
  'haal-cast-slabs': {
    id: 'haal-cast-slabs',
    title: 'Aerospace Hard-Alloy Cast Slabs (2024, 6061, 7075) — Hindalco-Almex Aerospace Limited',
    url: 'https://www.hindalcoalmex.com/cast-slabs.html',
    issuingUnit: 'Hindalco-Almex Aerospace Limited (HAAL — Hindalco Subsidiary)',
    documentType: 'Aerospace Cast-House Product Specification',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Documents aerospace rolling cast slabs (420 mm and 520 mm thickness × 1620 mm width) across alloys including 2024, 6061, and 7075 for flat-rolled aerospace plate and sheet feedstock.',
  },
  'haal-technology': {
    id: 'haal-technology',
    title: 'Cast-House Technology & Metallurgical Testing (CASTRIGHT II™, LARS™, UT) — Hindalco-Almex Aerospace Limited',
    url: 'https://www.hindalcoalmex.com/technology.html',
    issuingUnit: 'Hindalco-Almex Aerospace Limited (HAAL — Hindalco Subsidiary)',
    documentType: 'Aerospace Cast-House Product Specification',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Details in-line refining, PLC-controlled casting, homogenising, scalping, ultrasonic testing (UT), AlScan™ hydrogen analysis, Z-Met™ inclusion analysis, and metallographic evaluation.',
  },
  'hindalco-ind-defence': {
    id: 'hindalco-ind-defence',
    title: 'Metals for Defence & Aerospace Solutions — Hindalco',
    url: 'https://www.hindalco.com/industries/defence',
    issuingUnit: 'Hindalco Industries Limited & HAAL',
    documentType: 'Official Industry Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Documents 2xxx, 5xxx, 6xxx, and 7xxx defence/aerospace alloys, T/O/F tempers, extruded aerospace rods in 2014 and 7075, UT Class-A billets, CEMILAC airworthy applications, and AS9100 Rev D compliance.',
  },
  'hindalco-ind-batteries': {
    id: 'hindalco-ind-batteries',
    title: 'Aluminium for Batteries & Renewable Energy (incl. AA 1100 Battery Foil & Solar Extrusions) — Hindalco',
    url: 'https://www.hindalco.com/industries/batteries-and-renewable-energy',
    issuingUnit: 'Hindalco Industries Limited (Mouda & Extrusions)',
    documentType: 'Official Industry Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Documents AA 1100 and AA 1060 battery-grade alloys offering high purity, conductivity, elongation, and tensile strength for lithium-ion battery cathode foils, prismatic cell casings, busbars, and solar mounting extrusions.',
  },
  'hindalco-ind-mobility': {
    id: 'hindalco-ind-mobility',
    title: 'Aluminium for Personal Mobility & Electric Vehicles — Hindalco',
    url: 'https://www.hindalco.com/industries/personal-mobility',
    issuingUnit: 'Hindalco Industries Limited',
    documentType: 'Official Industry Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Documents 6xxx crash/structural/battery-frame multi-mandrel extrusions, 5xxx battery cover sheets, clad cooling plates, T4/T6 and annealing heat treatment, CMT/TIG welding, and salt-spray/hardness testing.',
  },
  'hindalco-ind-construction': {
    id: 'hindalco-ind-construction',
    title: 'Aluminium for Building & Construction Solutions — Hindalco',
    url: 'https://www.hindalco.com/industries/building-and-construction',
    issuingUnit: 'Hindalco Industries Limited',
    documentType: 'Official Industry Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Documents architectural extrusions (doors, windows, curtain walls, facades, formwork, ladders, scaffolding) and aluminium roofing sheets (noting aluminium roofing sheets are one-third the weight of corrugated galvanised steel).',
  },
  'hindalco-ind-transport': {
    id: 'hindalco-ind-transport',
    title: 'Aluminium for Commercial Transport — Hindalco',
    url: 'https://www.hindalco.com/industries/commercial-transport',
    issuingUnit: 'Hindalco Industries Limited',
    documentType: 'Official Industry Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Documents extruded truck bodies, EV battery casings, crash management systems, metro third rail, tubes for propeller shafts, ABS/EBS components, CNC machining, anodising, and powder coating.',
  },
  'hindalco-ind-electrical': {
    id: 'hindalco-ind-electrical',
    title: 'Aluminium for Electrical & Power Applications — Hindalco',
    url: 'https://www.hindalco.com/industries/electrical-power',
    issuingUnit: 'Hindalco Industries Limited',
    documentType: 'Official Industry Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Documents flat and tubular aluminium busbars, heat-sink profiles, electric motor housings, LED profiles, lamp caps, cable wraps, and conductors (noting aluminium extrusions can weigh up to 70% less than copper).',
  },
  'hindalco-ind-machinery': {
    id: 'hindalco-ind-machinery',
    title: 'Aluminium for Industrial Machinery — Hindalco',
    url: 'https://www.hindalco.com/industries/industrial-machinery',
    issuingUnit: 'Hindalco Industries Limited',
    documentType: 'Official Industry Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Documents aluminium extrusions and sheet/plate solutions for pneumatic systems, conveyors, enclosures and housings, automation components, textile machinery, and HVAC equipment.',
  },
  'hindalco-ind-packaging': {
    id: 'hindalco-ind-packaging',
    title: 'Aluminium Packaging Solutions (EN 573 / EN 546 / IS 15392 / IS 16011) — Hindalco',
    url: 'https://www.hindalco.com/industries/packaging',
    issuingUnit: 'Hindalco Industries Limited — Mouda Facility',
    documentType: 'Official Industry Web Page',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Documents Mouda bare foil and sheet coil conformance to EN 573 chemical composition, EN 546 mechanical properties, IS 15392-2003 (food packaging), and IS 16011-2012 (pharma packaging).',
  },
  'hindalco-mfg-belur': {
    id: 'hindalco-mfg-belur',
    title: 'Belur Works — Aluminium Flat-Rolled Products Facility Profile',
    url: 'https://www.hindalco.com/about-us/manufacturing/belur',
    issuingUnit: 'Hindalco Industries Limited — Belur Works',
    documentType: 'Manufacturing Facility Profile',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Details hot and cold rolling mills, annealing furnaces, slitters, cut-to-length lines, tension leveller with degreasing, and circle punching for cookware circles, flooring/patterned sheets, alloyed sheets/plates, fin stock, and bus bars.',
  },
  'hindalco-mfg-mouda': {
    id: 'hindalco-mfg-mouda',
    title: 'Mouda Works — Aluminium Sheet Coils, Fin & Foil Facility Profile',
    url: 'https://www.hindalco.com/about-us/manufacturing/mouda',
    issuingUnit: 'Hindalco Industries Limited — Mouda Works',
    documentType: 'Manufacturing Facility Profile',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Details continuous cast coils rolled to 0.15–3.00 mm thickness for sheets (widths up to 1700 mm) and 6–50 microns for bare foil, with automatic thickness and flatness control.',
  },
  'hindalco-mfg-silvassa': {
    id: 'hindalco-mfg-silvassa',
    title: 'Silvassa Works — Automated Aluminium Extrusion Facility Profile',
    url: 'https://www.hindalco.com/about-us/manufacturing/silvassa',
    issuingUnit: 'Hindalco Industries Limited — Silvassa Extrusion Plant',
    documentType: 'Manufacturing Facility Profile',
    publicationOrIssueDate: 'Published online (verified 2026)',
    summary:
      'Details 6xxx and special alloy extrusions across 7" (20 MN), 8" (26 MN), and 10" (40 MN) presses, vertical powder coating, and anodising line for profiles up to 8 metres long.',
  },
}

export function resolveHindalcoSources(
  sourceIds: readonly string[],
): readonly HindalcoSourceReference[] {
  const uniqueIds = [...new Set(sourceIds)]
  const resolved: HindalcoSourceReference[] = []
  for (const id of uniqueIds) {
    const src = HINDALCO_SOURCE_REFERENCES[id]
    if (src) resolved.push(src)
  }
  return resolved
}
