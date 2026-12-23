/**
 * Global Metal Hub — Aluminium Chemical Composition Status (Exclusive Hindalco Reference)
 *
 * STRICT SOURCE DISCIPLINE:
 * Across official Hindalco web pages (hindalco.com, hindalcoalmex.com) and 406
 * hosted Hindalco technical/certification PDFs audited, Hindalco references
 * governing chemical composition standards (EN 573 / EN 573-1, EN 15088:2005,
 * IS 733:1983, DNV/IRS marine rules, HAAL AS9100) rather than publishing public
 * element-by-element wrought alloy percentage tables online.
 *
 * In strict compliance with the exclusive-Hindalco policy, NO third-party ASTM,
 * ASM, or competitor element tables are substituted here. Each grade records
 * `status: 'pending_verification'` with the exact Hindalco-referenced standard
 * and official Hindalco source references so no empty table is rendered.
 */

import type { GradeChemicalComposition } from '../../../types/technical.ts'
import type { HindalcoVerificationNotice } from './types.ts'

function buildPendingHindalcoChem(params: {
  gradeId: string
  designation: string
  sourceStandard: string
  sourceReference: string
  notes: string
}): GradeChemicalComposition {
  return {
    gradeId: params.gradeId,
    status: 'pending_verification',
    unsNumber: undefined,
    sourceStandard: params.sourceStandard,
    basis: `Pending Hindalco TDS / MTC Verification (${params.designation})`,
    sourceReference: params.sourceReference,
    notes: params.notes,
    elements: [],
  }
}

export const ALUMINIUM_CHEMICAL_COMPOSITIONS: Readonly<
  Record<string, GradeChemicalComposition>
> = {
  'al-1100': buildPendingHindalcoChem({
    gradeId: 'al-1100',
    designation: 'AA 1100',
    sourceStandard: 'Hindalco Reference — AA 1100 (EN 573 chemical framework referenced on Hindalco Packaging)',
    sourceReference:
      'Hindalco Industries Limited (hindalco.com/industries/batteries-and-renewable-energy & hindalco.com/industries/packaging). Element-by-element AA 1100 limits are not publicly tabulated on hindalco.com.',
    notes:
      'Hindalco confirms AA 1100 in high-purity battery-grade and rolled aluminium applications but does not publish an alloy-specific elemental percentage table online. Confirm exact elemental limits via official Hindalco Technical Datasheet or order MTC.',
  }),
  'al-2024': buildPendingHindalcoChem({
    gradeId: 'al-2024',
    designation: '2024 (2xxx Aerospace Hard Alloy)',
    sourceStandard: 'Hindalco-Almex Aerospace (HAAL) — 2024 Hard-Alloy Specification (AS9100 / ISO/IEC 17025)',
    sourceReference:
      'Hindalco-Almex Aerospace Limited (hindalcoalmex.com/cast-billets.html & cast-slabs.html). Element-by-element 2024 chemical limits are not published online.',
    notes:
      'HAAL confirms 2024 hard-alloy cast billets (178–1060 mm dia) and rolling slabs (420/520 mm thick) under AS9100 and NABL ISO/IEC 17025 lab testing. Exact elemental composition limits require verification from official Hindalco/HAAL technical datasheets or order MTC.',
  }),
  'al-3003': buildPendingHindalcoChem({
    gradeId: 'al-3003',
    designation: 'AA 3003 / EN AW-3003',
    sourceStandard: 'EN 573-1 / EN 15088:2005 (Cited in Hindalco Renukoot CPR 1922-CPR-1901 & Hirakud-FRP DoPs)',
    sourceReference:
      'Hindalco Industries Limited — Dedal Certificate 1922-CPR-1901 (16 Dec 2025) & Hirakud-FRP EN 15088:2005 DoPs. Element-by-element percentage limits are not tabulated in Hindalco public PDFs.',
    notes:
      'Hindalco certifies AA 3003 / EN AW-3003 flat-rolled products (Hirakud FRP) and extruded sections/tubes (Renukoot) citing EN 573-1 numerical designation and EN 15088:2005, without publishing public element % tables online. Verify heat chemistry via official Hindalco TDS/MTC.',
  }),
  'al-5052': buildPendingHindalcoChem({
    gradeId: 'al-5052',
    designation: 'AA 5052 / EN AW-5052',
    sourceStandard: 'EN 573-1 / EN 15088:2005 (Cited in Hindalco Renukoot CPR 1922-CPR-1901 & Hirakud-FRP DoPs)',
    sourceReference:
      'Hindalco Industries Limited — Dedal Certificate 1922-CPR-1901 (16 Dec 2025) & Hirakud-FRP EN 15088:2005 DoPs. Element-by-element percentage limits are not tabulated in Hindalco public PDFs.',
    notes:
      'Hindalco certifies AA 5052 / EN AW-5052 flat-rolled products (Hirakud FRP) and structural extrusions (Renukoot) under EN 15088:2005 / EN 573-1, without publishing public element % tables online. Verify exact limits via official Hindalco TDS/MTC.',
  }),
  'al-5083': buildPendingHindalcoChem({
    gradeId: 'al-5083',
    designation: 'AA 5083 / NV 5083',
    sourceStandard: 'EN 15088:2005 / DNV Rules for Ships / IRS Rules Pt. 2 Ch. 9 (Cited in Hindalco Hirakud Approvals)',
    sourceReference:
      'Hindalco Industries Limited — Hirakud-FRP DoPs, DNV AMMM00002Z2 (23 Jun 2022), IRS 2023WAQC025 (04 Sep 2023), and HAAL Cast Billets. Element-by-element percentage limits are not tabulated in Hindalco public PDFs.',
    notes:
      'Hindalco holds EN 15088:2005, DNV, and IRS marine works approvals for 5083 rolled products and HAAL billet supply, with chemistry verified at NABL ISO/IEC 17025 accredited laboratories. Verify element % limits via official Hindalco TDS/MTC.',
  }),
  'al-6061': buildPendingHindalcoChem({
    gradeId: 'al-6061',
    designation: 'EN AW-6061 / VL 6061',
    sourceStandard: 'EN 573-1 / EN 15088:2005 / DNV GL Ships / HAAL AS9100 (Cited in Hindalco Approvals)',
    sourceReference:
      'Hindalco Industries Limited — Dedal CPR 1922-CPR-1901 (16 Dec 2025), Alupuram DNV GL AMMM00002UC (16 Feb 2021), and HAAL Cast Billets & Slabs. Element-by-element percentage limits are not tabulated in Hindalco public PDFs.',
    notes:
      'Hindalco certifies EN AW-6061 / VL 6061 extrusions (Renukoot & Alupuram) and aerospace cast billets/slabs (HAAL), without publishing an element-by-element percentage table online. Verify heat chemistry via official Hindalco TDS/MTC.',
  }),
  'al-6063': buildPendingHindalcoChem({
    gradeId: 'al-6063',
    designation: 'AA 6063 / EN AW-6063 / IS 63400',
    sourceStandard: 'EN 573-1 / EN 15088:2005 / IS 733:1983 (Cited in Hindalco Renukoot & Kuppam Approvals)',
    sourceReference:
      'Hindalco Industries Limited — Dedal CPR 1922-CPR-1901 (16 Dec 2025), Kuppam BIS IS 733:1983 (04 Feb 2025), and Primary Ready Reckoner (23 Dec 2026). Element-by-element percentage limits are not tabulated in Hindalco public PDFs.',
    notes:
      'Hindalco certifies EN AW-6063 extrusions (Renukoot), IS 63400 bars/rods/sections (Kuppam BIS IS 733:1983), and AA 6063 extrusion billets (5"–9"), without publishing element % tables online. Verify exact limits via official Hindalco TDS/MTC.',
  }),
  'al-6082': buildPendingHindalcoChem({
    gradeId: 'al-6082',
    designation: 'EN AW-6082 / VL 6082 / IS 64430',
    sourceStandard: 'EN 573-1 / EN 15088:2005 / DNV GL Ships / IS 733:1983 (Cited in Hindalco Approvals)',
    sourceReference:
      'Hindalco Industries Limited — Dedal CPR 1922-CPR-1901 (16 Dec 2025), Alupuram DNV GL AMMM00002UC (16 Feb 2021), Kuppam BIS IS 733:1983 (04 Feb 2025), and HAAL Cast Billets. Element-by-element percentage limits are not tabulated online.',
    notes:
      'Hindalco certifies EN AW-6082 / VL 6082 extrusions, IS 64430 T6 bars/sections (IS 733), and HAAL 6082 billets, without publishing public element % tables online. Verify exact limits via official Hindalco TDS/MTC.',
  }),
  'al-7075': buildPendingHindalcoChem({
    gradeId: 'al-7075',
    designation: 'EN AW-7075 / 7075 Aerospace Hard Alloy',
    sourceStandard: 'EN 573-1 / EN 15088:2005 / AS9100D (Cited in Hindalco Renukoot, Defence & HAAL Documentation)',
    sourceReference:
      'Hindalco Industries Limited — Dedal CPR 1922-CPR-1901 (16 Dec 2025), Defence Extrusions page, and HAAL Cast Billets & Slabs. Element-by-element percentage limits are not tabulated in Hindalco public PDFs.',
    notes:
      'Hindalco documents EN AW-7075 structural/aerospace extrusions (Renukoot) and HAAL 7075 billets (178–1060 mm dia) & rolling slabs (420/520 mm thick), without publishing element % tables online. Verify heat chemistry via official Hindalco/HAAL TDS/MTC.',
  }),
}

export const ALUMINIUM_CHEMICAL_NOTICES: Readonly<
  Record<string, HindalcoVerificationNotice>
> = {
  'al-1100': {
    domain: 'chemical',
    heading: 'Chemical Composition — Verification Required from Hindalco TDS / MTC',
    governingStandardMentioned: 'AA 1100 (EN 573 chemical standard referenced by Hindalco)',
    explanation:
      'Official Hindalco documentation (hindalco.com) confirms AA 1100 for high-purity battery-grade and rolled aluminium applications, but does not publish an element-by-element chemical percentage table online. Under Global Metal Hub’s exclusive Hindalco reference policy for Aluminium, third-party element tables are intentionally omitted rather than supplemented from non-Hindalco sources.',
    enquiryAction:
      'Request an official Hindalco Technical Datasheet or order Mill Test Certificate (MTC) with your AA 1100 quotation to confirm verified elemental limits.',
    sourceIds: ['hindalco-ind-batteries', 'hindalco-ind-packaging', 'hindalco-frp'],
  },
  'al-2024': {
    domain: 'chemical',
    heading: 'Chemical Composition — Verification Required from Hindalco / HAAL TDS / MTC',
    governingStandardMentioned: 'HAAL 2024 Hard Alloy Specification (AS9100 / NABL ISO/IEC 17025)',
    explanation:
      'Hindalco-Almex Aerospace Limited (HAAL) confirms commercial production of 2024 aerospace hard-alloy billets and slabs, but does not publicly post an elemental percentage composition table on hindalco.com or hindalcoalmex.com. No non-Hindalco composition data is substituted.',
    enquiryAction:
      'Confirm verified 2024 elemental limits directly against official Hindalco / HAAL technical documentation and heat-specific Mill Test Certificates upon enquiry.',
    sourceIds: ['haal-cast-billets', 'haal-cast-slabs', 'hindalco-ind-defence'],
  },
  'al-3003': {
    domain: 'chemical',
    heading: 'Chemical Composition — Verification Required from Hindalco TDS / MTC',
    governingStandardMentioned: 'EN 573-1 / EN 15088:2005 (AA 3003 / EN AW-3003)',
    explanation:
      'Hindalco Hirakud-FRP Declarations of Performance (24 PDFs) and Renukoot Certificate 1922-CPR-1901 certify AA 3003 / EN AW-3003 under EN 15088:2005 and EN 573-1, while chemical percentage tables are not published directly inside those public PDFs. Third-party composition tables are intentionally withheld.',
    enquiryAction:
      'Verified chemical analysis for AA 3003 is supplied on official Mill Test Certificates (NABL ISO/IEC 17025 accredited lab testing) and Hindalco technical datasheets upon enquiry.',
    sourceIds: ['hindalco-hirakud-dops-3003', 'hindalco-dedal-cpr-extrusions', 'hindalco-nabl-renukoot'],
  },
  'al-5052': {
    domain: 'chemical',
    heading: 'Chemical Composition — Verification Required from Hindalco TDS / MTC',
    governingStandardMentioned: 'EN 573-1 / EN 15088:2005 (AA 5052 / EN AW-5052)',
    explanation:
      'Hindalco Hirakud-FRP Declarations of Performance (25 PDFs) and Renukoot Certificate 1922-CPR-1901 certify AA 5052 / EN AW-5052 under EN 15088:2005 and EN 573-1, without publishing element-by-element percentage limits online. No external third-party composition table is substituted.',
    enquiryAction:
      'Confirm verified AA 5052 elemental limits against official Hindalco technical datasheets and order Mill Test Certificates upon enquiry.',
    sourceIds: ['hindalco-hirakud-dops-5052', 'hindalco-dedal-cpr-extrusions', 'hindalco-nabl-renukoot'],
  },
  'al-5083': {
    domain: 'chemical',
    heading: 'Chemical Composition — Verification Required from Hindalco TDS / MTC',
    governingStandardMentioned: 'EN 15088:2005 / DNV Rules for Ships / IRS Rules Pt. 2 Ch. 9 (AA 5083 / NV 5083)',
    explanation:
      'Hindalco holds EN 15088:2005 DoPs, DNV Certificate AMMM00002Z2, and IRS Certificate 2023WAQC025 for 5083 rolled products plus HAAL cast billets, but does not publish an element-by-element chemical table on hindalco.com. No third-party chemical table is substituted.',
    enquiryAction:
      'Confirm verified 5083 heat chemistry via official Hindalco technical documentation and accredited laboratory Mill Test Certificates upon enquiry.',
    sourceIds: ['hindalco-hirakud-dops-5083', 'hindalco-dnv-5083', 'hindalco-irs-5083', 'haal-cast-billets'],
  },
  'al-6061': {
    domain: 'chemical',
    heading: 'Chemical Composition — Verification Required from Hindalco TDS / MTC',
    governingStandardMentioned: 'EN 573-1 / EN 15088:2005 / DNV GL Ships (EN AW-6061 / VL 6061)',
    explanation:
      'Hindalco Renukoot (1922-CPR-1901), Alupuram (DNV GL AMMM00002UC), and HAAL confirm EN AW-6061 / VL 6061 extrusions, billets, and slabs, without publishing an element-by-element chemical composition table online. No non-Hindalco table is displayed.',
    enquiryAction:
      'Confirm verified 6061 elemental composition limits via official Hindalco Technical Datasheets and heat-specific Mill Test Certificates upon enquiry.',
    sourceIds: ['hindalco-dedal-cpr-extrusions', 'hindalco-dnvgl-6061-6082', 'haal-cast-billets', 'haal-cast-slabs'],
  },
  'al-6063': {
    domain: 'chemical',
    heading: 'Chemical Composition — Verification Required from Hindalco TDS / MTC',
    governingStandardMentioned: 'EN 573-1 / EN 15088:2005 / IS 733:1983 (AA 6063 / EN AW-6063 / IS 63400)',
    explanation:
      'Hindalco certifies EN AW-6063 structural extrusions (Renukoot), IS 63400 bars/rods/sections (Kuppam IS 733:1983), and AA 6063 billets, without publishing public element-by-element chemical percentage tables online. Third-party chemistry tables are omitted.',
    enquiryAction:
      'Confirm verified AA 6063 / EN AW-6063 elemental composition via official Hindalco technical documentation and order MTC upon enquiry.',
    sourceIds: ['hindalco-dedal-cpr-extrusions', 'hindalco-bis-is733', 'hindalco-ready-reckoner'],
  },
  'al-6082': {
    domain: 'chemical',
    heading: 'Chemical Composition — Verification Required from Hindalco TDS / MTC',
    governingStandardMentioned: 'EN 573-1 / EN 15088:2005 / DNV GL Ships / IS 733:1983 (EN AW-6082 / VL 6082 / IS 64430)',
    explanation:
      'Hindalco certifies EN AW-6082 / VL 6082 extrusions (Renukoot & Alupuram), IS 64430 T6 bars/sections (Kuppam), and HAAL 6082 billets, without publishing an elemental percentage table on hindalco.com. No external non-Hindalco composition data is substituted.',
    enquiryAction:
      'Confirm verified 6082 chemical composition limits via official Hindalco technical datasheets and order Mill Test Certificates upon enquiry.',
    sourceIds: ['hindalco-dedal-cpr-extrusions', 'hindalco-dnvgl-6061-6082', 'hindalco-bis-is733', 'haal-cast-billets'],
  },
  'al-7075': {
    domain: 'chemical',
    heading: 'Chemical Composition — Verification Required from Hindalco / HAAL TDS / MTC',
    governingStandardMentioned: 'EN 573-1 / EN 15088:2005 / AS9100D (EN AW-7075)',
    explanation:
      'Hindalco documents EN AW-7075 extrusions (Renukoot CPR 1922-CPR-1901 & Defence aerospace rods) and HAAL 7075 hard-alloy billets and slabs, without publishing an element-by-element percentage table online. Third-party element tables are omitted.',
    enquiryAction:
      'Confirm verified 7075 elemental limits directly against official Hindalco / HAAL technical datasheets and accredited laboratory MTC upon enquiry.',
    sourceIds: ['hindalco-dedal-cpr-extrusions', 'hindalco-ind-defence', 'haal-cast-billets', 'haal-cast-slabs'],
  },
}
