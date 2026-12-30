/**
 * Global Metal Hub — Centralised Product-Form Technical Specifications
 *
 * Defines strictly relevant technical specification profiles for all 15
 * registered product forms (Pipes, Tubes, Plates, Sheets, Coils, Round Bars,
 * Flat Bars, Square Bars, Hex Bars, Wire, Fittings, Flanges, Circles, Rings,
 * and Structural Sections) with alloy-family-specific dimensional frameworks.
 *
 * Strictly distinguishes standard technical product classifications from stock
 * or manufacturing claims: Global Metal Hub operates as a supplier, stockist,
 * and exporter—never claiming to manufacture mill products or inventing stock.
 */

import type { ProductFormTechnicalSpec } from '../../types/technical.ts'

export const PRODUCT_FORM_SPECS: Readonly<
  Record<string, ProductFormTechnicalSpec>
> = {
  /* ========================================================================
     1. PIPES
     ======================================================================== */
  pipe: {
    productTypeId: 'pipe',
    technicalOverview:
      'Industrial pipes are specified by Nominal Pipe Size (NPS / DN) and wall-thickness schedule under international piping codes. Product classifications distinguish seamless and welded supply routes according to pressure, temperature, corrosion, and code requirements; Global Metal Hub coordinates supply strictly against buyer-specified standards and project bills of materials.',
    productClassifications: [
      {
        name: 'Seamless Pipe (SMLS)',
        description:
          'Technical product classification produced without a longitudinal weld seam; commonly specified for high-pressure, elevated-temperature, cyclic, or severe corrosive process piping.',
      },
      {
        name: 'Welded Pipe (ERW / EFW / LSAW)',
        description:
          'Technical product classification formed from strip or plate with an automated longitudinal or helical weld seam (where supported by the governing grade standard, e.g., ASTM A312, A790, API 5L, B705).',
      },
      {
        name: 'Cold-Finished / Solution-Annealed Pipe',
        description:
          'Condition classification providing tighter dimensional tolerances, improved surface finish, and homogeneous microstructure where required by specification.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Nominal Pipe Size (NPS / DN)',
        specification: 'Standard NPS / DN designations per governing ASME dimensional standard',
        standardBasis: 'ASME B36.19M / ASME B36.10M',
        notes: 'Exact supplied NPS/DN range confirmed per grade and enquiry.',
      },
      {
        parameter: 'Outside Diameter (OD)',
        specification: 'Standardized fixed OD per NPS designation (mm / in.)',
        standardBasis: 'ASME B36.19M / ASME B36.10M',
        notes: 'OD tolerances follow the governing ASTM/API pipe standard.',
      },
      {
        parameter: 'Wall Thickness & Schedule',
        specification: 'Standard pipe schedules (e.g., SCH 5S, 10S, 40S, 80S for stainless/nickel; SCH 10–XXS for carbon/alloy) or exact mm wall',
        standardBasis: 'ASME B36.19M / ASME B36.10M',
        notes: 'Schedule availability varies by alloy and NPS; confirm at RFQ.',
      },
      {
        parameter: 'Length Classifications',
        specification: 'Single Random Length (SRL, typically ~5–7 m), Double Random Length (DRL, ~10–12 m), or Cut-to-Length',
        notes: 'Exact length tolerance and cut lengths confirmed on order.',
      },
      {
        parameter: 'End Types',
        specification: 'Plain End (PE), Beveled End (BE per ASME B16.25 for butt-welding), or Threaded End (NPT/BSP per ASME B1.20.1 where applicable)',
      },
      {
        parameter: 'Product Classification (Route)',
        specification: 'Seamless or Welded (ERW / EFW) depending on grade specification',
        notes: 'Classification of mill supply route; ASTM A106 & A335 are seamless-only specifications.',
      },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [
        { code: 'ASME B36.19M', organization: 'ASME', category: 'dimensional', title: 'Stainless Steel Pipe Schedules (5S, 10S, 40S, 80S) & Nominal Dimensions' },
        { code: 'ASME B36.10M', organization: 'ASME', category: 'dimensional', title: 'Heavy-Wall Schedules (SCH 80, 160, XXS) Outside B36.19M' },
      ],
      'duplex-steel': [
        { code: 'ASME B36.19M', organization: 'ASME', category: 'dimensional', title: 'Stainless & Duplex Steel Pipe Dimensions & Schedules' },
        { code: 'ASME B36.10M', organization: 'ASME', category: 'dimensional', title: 'Heavy-Wall Pipe Schedules' },
      ],
      'super-duplex-steel': [
        { code: 'ASME B36.19M', organization: 'ASME', category: 'dimensional', title: 'Super Duplex Pipe Dimensions & Schedules' },
        { code: 'ASME B36.10M', organization: 'ASME', category: 'dimensional', title: 'Heavy-Wall Pipe Schedules' },
      ],
      'carbon-steel': [
        { code: 'ASME B36.10M', organization: 'ASME', category: 'dimensional', title: 'Welded and Seamless Wrought Steel Pipe Dimensions & Schedules (SCH 10–XXS)' },
      ],
      'alloy-steel': [
        { code: 'ASME B36.10M', organization: 'ASME', category: 'dimensional', title: 'Seamless Ferritic Alloy-Steel Pipe Dimensions & Schedules' },
      ],
      'nickel-group': [
        { code: 'ASME B36.19M', organization: 'ASME', category: 'dimensional', title: 'Nickel Alloy Pipe Schedules (5S, 10S, 40S, 80S)' },
        { code: 'ASME B36.10M', organization: 'ASME', category: 'dimensional', title: 'Heavy-Wall Nickel Alloy Pipe Schedules' },
      ],
      aluminium: [
        { code: 'ASME B36.10M / ASTM B241', organization: 'ASME / ASTM', category: 'dimensional', title: 'Standard Aluminum Pipe Schedules (SCH 5, 10, 40, 80)' },
      ],
      copper: [
        { code: 'ASTM B42 / ASME B36.10M', organization: 'ASTM / ASME', category: 'dimensional', title: 'Seamless Copper Pipe Standard Sizes (Regular & Extra Strong)' },
      ],
      titanium: [
        { code: 'ASME B36.19M', organization: 'ASME', category: 'dimensional', title: 'Titanium Pipe Schedules (5S, 10S, 40S, 80S)' },
      ],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Seamless (Solution Annealed & Pickled)', 'Welded / EFW (Annealed & Pickled)', 'Bright Annealed (on enquiry)'],
      'duplex-steel': ['Seamless (Solution Annealed & Quenched)', 'Welded (Solution Annealed & Pickled)'],
      'super-duplex-steel': ['Seamless (Solution Annealed & Water Quenched)', 'Welded (Solution Annealed & Pickled)'],
      'carbon-steel': ['Seamless Hot-Finished / Cold-Drawn (A106)', 'Seamless / ERW / SAW (API 5L)', 'Black / Bare / Mill Varnished'],
      'alloy-steel': ['Seamless Hot-Finished (Normalized & Tempered or Full Annealed)'],
      aluminium: ['Seamless Extruded (T6 / H111 / H112 per alloy)'],
      copper: ['Seamless Drawn (H55 / H80) or Annealed (O61)'],
      'nickel-group': ['Seamless Annealed & Pickled', 'Welded & Annealed (where supported by grade standard)'],
      titanium: ['Seamless Annealed (ASTM B861)', 'Welded Annealed (ASTM B862 for Grade 2)'],
    },
    groupParameterOverrides: {
      'carbon-steel': [
        { parameter: 'Nominal Pipe Size (NPS / DN)', specification: 'Standard NPS / DN sizes per ASME B36.10M', standardBasis: 'ASME B36.10M', notes: 'Exact supplied sizes confirmed on enquiry.' },
        { parameter: 'Wall Thickness & Schedule', specification: 'SCH 10, 20, 30, STD, 40, 60, XS, 80, 100, 120, 140, 160, XXS per ASME B36.10M', standardBasis: 'ASME B36.10M' },
        { parameter: 'Product Classification (Route)', specification: 'Seamless (ASTM A106 is seamless-only; API 5L covers Seamless, ERW, and SAW)', notes: 'Specify PSL1 or PSL2 for API 5L orders.' },
        { parameter: 'Length Classifications', specification: 'Single Random Length (SRL), Double Random Length (DRL), or Cut-to-Length' },
        { parameter: 'End Types', specification: 'Plain End (PE), Beveled End (BE per ASME B16.25), or Threaded & Coupled (where applicable)' },
        { parameter: 'Surface & Protection', specification: 'Mill black / bare, light rust-preventive varnish, or external coating coordination (3LPE / FBE / epoxy) on enquiry' },
      ],
      'alloy-steel': [
        { parameter: 'Nominal Pipe Size (NPS / DN)', specification: 'Standard NPS / DN sizes per ASME B36.10M', standardBasis: 'ASME B36.10M', notes: 'Exact supplied sizes confirmed on enquiry.' },
        { parameter: 'Wall Thickness & Schedule', specification: 'STD, SCH 40, XS, SCH 80, SCH 120, SCH 160, XXS per ASME B36.10M', standardBasis: 'ASME B36.10M' },
        { parameter: 'Product Classification (Route)', specification: 'Seamless only (ASTM A335 covers seamless ferritic chrome-moly pipe)' },
        { parameter: 'Heat-Treatment Condition', specification: 'Full or isothermal annealed, or normalized and tempered per ASTM A335' },
        { parameter: 'Length & End Types', specification: 'SRL, DRL, or Cut-to-Length; Beveled End (BE) or Plain End (PE)' },
      ],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) with heat-number traceability, chemical analysis, and tensile test results',
      'Hydrostatic pressure test or non-destructive electric examination (eddy current / ultrasonic) per governing pipe standard',
      'Flattening, bend, or flare tests as mandated by ASTM/API specification',
      'Positive Material Identification (PMI), visual & dimensional check, and third-party inspection coordinated on order',
    ],
    packagingAndSupply:
      'Supplied with protective end caps, heat/grade/standard stenciling, strapped bundles or export-worthy wooden crates/boxes with moisture protection as specified in the purchase order.',
    formApplicationGuidance:
      'Industrial piping networks for fluid conveyance, high-temperature steam headers, refinery transfer lines, offshore manifolds, and corrosive chemical distribution where standardized NPS schedules and pressure integrity are required.',
  },

  /* ========================================================================
     2. TUBES
     ======================================================================== */
  tube: {
    productTypeId: 'tube',
    technicalOverview:
      'Industrial tubes are specified by exact Outside Diameter (OD) and Wall Thickness (in mm or Birmingham Wire Gauge — BWG) rather than nominal schedule. Depending on alloy and governing specification, tubes are supplied for heat exchangers, condensers, boilers, instrumentation impulse lines, hydraulic circuits, and mechanical structures.',
    productClassifications: [
      {
        name: 'Seamless Tube',
        description:
          'Cold-drawn or hot-finished seamless tubing classification widely specified for high-pressure heat exchangers, boilers, hydraulic circuits, and precision instrumentation lines.',
      },
      {
        name: 'Welded & Drawn / Welded Tube',
        description:
          'Welded tubing classification (e.g., ASTM A249, A269, A554, A789, B338, B704) offering uniform wall concentricity for condensers, sanitary transfer, and mechanical frames.',
      },
      {
        name: 'Heat Exchanger, Instrumentation & Structural Profiles',
        description:
          'Round straight lengths, U-bend heat-exchanger bundles, coiled instrumentation tubing, and square/rectangular mechanical profiles where supported by grade (e.g., ASTM A554 stainless, EN 755 extruded aluminium).',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Cross-Section Options',
        specification: 'Round (primary pressure/heat-exchanger form); Square & Rectangular available where supported by grade/standard (e.g., ASTM A554 stainless, EN 755 aluminium)',
      },
      {
        parameter: 'Outside Dimensions (OD / Section)',
        specification: 'Exact Outside Diameter (mm or fractional inch) or Width × Height for square/rectangular sections',
        notes: 'Exact supplied OD and tolerance confirmed per order.',
      },
      {
        parameter: 'Wall Thickness',
        specification: 'Specified in exact millimeters (mm) or Birmingham Wire Gauge (BWG / SWG), average wall or minimum wall',
      },
      {
        parameter: 'Length & Form',
        specification: 'Straight fixed cut lengths, random lengths, U-bend heat-exchanger configurations, or continuous coils (instrumentation/copper tubing)',
      },
      {
        parameter: 'Product Classification (Route)',
        specification: 'Seamless (cold drawn / hot finished) or Welded (as-welded / cold-worked & annealed) per governing standard',
      },
      {
        parameter: 'Specialized Tube Service',
        specification: 'Heat exchanger / condenser tubing, precision instrumentation tubing (tight OD tolerance for compression fittings), boiler/superheater tubing, or mechanical tubing',
      },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [
        { code: 'ASTM A1016/A1016M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Austenitic & Ferritic Stainless Steel Tubes' },
        { code: 'ASTM A269 / A213 / A249 / A554', organization: 'ASTM', category: 'dimensional', title: 'OD & Wall Tolerances for General, Heat-Exchanger, and Mechanical Stainless Tubes' },
      ],
      'duplex-steel': [
        { code: 'ASTM A1016/A1016M & ASTM A789', organization: 'ASTM', category: 'dimensional', title: 'Tolerances & Testing for Duplex Stainless Steel Tubing' },
      ],
      'super-duplex-steel': [
        { code: 'ASTM A1016/A1016M & ASTM A789', organization: 'ASTM', category: 'dimensional', title: 'Tolerances & Testing for Super Duplex Tubing' },
      ],
      'carbon-steel': [
        { code: 'ASTM A450/A450M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Carbon and Low-Alloy Steel Tubes' },
      ],
      'alloy-steel': [
        { code: 'ASTM A1016/A1016M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Ferritic Alloy-Steel Boiler & Heat-Exchanger Tubes' },
      ],
      aluminium: [
        { code: 'ANSI H35.2 / EN 755-7 & EN 755-8', organization: 'ANSI / CEN', category: 'dimensional', title: 'Tolerances for Extruded and Drawn Aluminum Round, Square & Rectangular Tubes' },
      ],
      brass: [
        { code: 'ASTM B251/B251M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Seamless Copper-Alloy Tube' },
      ],
      copper: [
        { code: 'ASTM B251/B251M & EN 1057', organization: 'ASTM / CEN', category: 'dimensional', title: 'General Requirements for Seamless Copper Water, ACR & Industrial Tube' },
      ],
      'nickel-group': [
        { code: 'ASTM B829 / ASTM B751', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Seamless (B829) and Welded (B751) Nickel Alloy Tube' },
      ],
      titanium: [
        { code: 'ASTM B338', organization: 'ASTM', category: 'dimensional', title: 'OD, Wall Thickness & Straightness Tolerances for Titanium Condenser Tubes' },
      ],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Seamless Bright Annealed (BA)', 'Seamless Annealed & Pickled (AP)', 'Welded & Annealed', 'U-Bend / Coiled Instrumentation (on enquiry)'],
      'duplex-steel': ['Seamless Solution Annealed & Pickled / Bright Annealed', 'Welded & Solution Annealed'],
      'super-duplex-steel': ['Seamless Solution Annealed & Quenched', 'Bright Annealed Instrumentation Tube (on enquiry)'],
      'carbon-steel': ['Cold-Drawn Seamless (Annealed / Stress Relieved)', 'Hot-Finished Seamless Boiler Tube'],
      'alloy-steel': ['Seamless Cold-Drawn or Hot-Finished (Annealed / Normalized & Tempered)'],
      aluminium: ['Drawn Seamless (ASTM B210)', 'Extruded Seamless (ASTM B241 / B221 / EN 755) — Round, Square, Rectangular'],
      brass: ['Seamless Drawn (H58 / H80) or Annealed (O50 / O60)'],
      copper: ['Annealed Coils / Straight Lengths (O60)', 'Drawn Straight Lengths (H58 / H80)', 'Cleaned & Capped ACR Tubing (on enquiry)'],
      'nickel-group': ['Seamless Cold-Worked & Annealed', 'Welded & Annealed (where supported by grade)'],
      titanium: ['Seamless Annealed (ASTM B338)', 'Welded & Annealed (ASTM B338 Grade 2)'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) certifying heat analysis and mechanical properties',
      'Eddy current, ultrasonic, or pneumatic-underwater / hydrostatic leak testing per tube standard',
      'Flaring, flanging, flattening, or reverse-bend ductility tests where required by standard',
      'Hardness verification (critical for instrumentation tube fitting bite) and PMI on enquiry',
    ],
    packagingAndSupply:
      'Supplied with plugged/capped ends in lined wooden cases, poly-wrapped bundles, or protective reels/coils to safeguard OD finish and straightness during transit.',
    formApplicationGuidance:
      'Shell-and-tube heat exchangers, surface condensers, boiler superheaters, hydraulic/instrumentation impulse lines, HVAC coils, and precision mechanical frames requiring exact OD and wall control.',
  },

  /* ========================================================================
     3. PLATES
     ======================================================================== */
  plate: {
    productTypeId: 'plate',
    technicalOverview:
      'Industrial plates represent heavy-gauge flat-rolled products engineered for pressure vessels, storage tanks, heat-exchanger tube sheets, marine hulls, baseplates, and heavy structural fabrication. Under ASTM flat-rolled definitions, plates typically begin at 4.76 mm (3/16 in.) thickness for stainless/nickel steels and 6.30 mm (0.250 in.) for aluminium alloys.',
    productClassifications: [
      {
        name: 'Hot-Rolled Plate (HR / HRAP)',
        description:
          'Standard heavy-gauge flat-rolled plate classification; stainless, duplex, nickel, and titanium plates are typically supplied hot-rolled, solution annealed, and pickled (No. 1 / 1D finish).',
      },
      {
        name: 'Normalized / Quenched & Tempered Plate',
        description:
          'Heat-treated plate classification used for pressure-vessel carbon steel (e.g., ASTM A516 Gr. 70 > 40 mm), alloy steel (4140/4340), and precipitation-hardened aluminium (T651 / T351).',
      },
      {
        name: 'Cut-to-Size / Profiled Plate',
        description:
          'Mill plates or sheared/waterjet/plasma/saw-cut blanks coordinated against buyer fabrication drawings on an enquiry basis.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Thickness Classification',
        specification: 'ASTM A480 stainless/nickel plate: ≥ 4.76 mm (3/16 in.); Carbon/Alloy plate per ASTM A6/A20; Copper/Brass per ASTM B248; Titanium per ASTM B265',
        notes: 'Exact available plate thicknesses confirmed on enquiry.',
      },
      {
        parameter: 'Width & Length',
        specification: 'Standard mill widths and lengths or cut-to-size blanks per project drawing',
        notes: 'Exact stock dimensions and cut tolerances confirmed per order.',
      },
      {
        parameter: 'Surface Finish',
        specification: 'Alloy-dependent mill finish (e.g., No. 1 / 1D HRAP for stainless/duplex; Mill Finish for aluminium/copper/brass; Shot-blasted/primed for carbon steel on enquiry)',
      },
      {
        parameter: 'Edge & Flatness Condition',
        specification: 'Mill Edge, Sheared Edge, or Cut Edge; flatness tolerances governed by ASTM A480 / A20 / A6 / B248 / B265 / B906 per alloy family',
      },
      {
        parameter: 'Available Forms',
        specification: 'Standard rectangular plates, heavy slabs/blocks (aluminium/alloy steel), chequered/tread plate (where applicable), and profiled blanks on enquiry',
      },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [{ code: 'ASTM A480/A480M & EN ISO 18286', organization: 'ASTM / ISO', category: 'dimensional', title: 'Thickness, Width, Length & Flatness Tolerances for Hot-Rolled Stainless Plate' }],
      'duplex-steel': [{ code: 'ASTM A480/A480M & EN ISO 18286', organization: 'ASTM / ISO', category: 'dimensional', title: 'Flat-Rolled Duplex Plate Tolerances & Finishes' }],
      'super-duplex-steel': [{ code: 'ASTM A480/A480M & EN ISO 18286', organization: 'ASTM / ISO', category: 'dimensional', title: 'Flat-Rolled Super Duplex Plate Tolerances' }],
      'carbon-steel': [{ code: 'ASTM A20/A20M (Pressure Vessel) & ASTM A6/A6M (Structural)', organization: 'ASTM', category: 'dimensional', title: 'Permissible Variations in Thickness, Width, Weight & Flatness of Carbon Steel Plates' }],
      'alloy-steel': [{ code: 'ASTM A6/A6M & ASTM A829', organization: 'ASTM', category: 'dimensional', title: 'Dimensional & Flatness Tolerances for Alloy Steel Plates' }],
      aluminium: [{ code: 'ANSI H35.2 / EN 485-3', organization: 'ANSI / CEN', category: 'dimensional', title: 'Dimensional & Flatness Tolerances for Hot-Rolled Aluminum Plate' }],
      brass: [{ code: 'ASTM B248/B248M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Copper-Alloy Plate & Sheet' }],
      copper: [{ code: 'ASTM B248/B248M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Copper Plate & Sheet' }],
      'nickel-group': [{ code: 'ASTM B906', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Flat-Rolled Nickel and Nickel Alloy Plate, Sheet, and Strip' }],
      titanium: [{ code: 'ASTM B265', organization: 'ASTM', category: 'dimensional', title: 'Thickness, Width, Length & Flatness Tolerances for Titanium Plate' }],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Hot Rolled, Annealed & Pickled (No. 1 / 1D)', 'Cold Rolled (2B / 2D for light plate ≤ 6 mm where available)'],
      'duplex-steel': ['Hot Rolled, Solution Annealed & Pickled (No. 1 / 1D)'],
      'super-duplex-steel': ['Hot Rolled, Solution Annealed, Quenched & Pickled (No. 1 / 1D)'],
      'carbon-steel': ['As-Rolled (AR)', 'Normalized (N, mandatory > 40 mm for A516 Gr. 70)', 'Shot-Blasted & Shop-Primed (on enquiry)'],
      'alloy-steel': ['Annealed', 'Normalized & Tempered', 'Quenched & Tempered (on enquiry)'],
      aluminium: ['T651 / T351 Stress-Relieved Plate (Heat-Treatable)', 'H116 / H321 / H32 / H14 / O (Non-Heat-Treatable)'],
      brass: ['Hot-Rolled (M20)', 'Annealed (O60)', 'Half-Hard (H02)'],
      copper: ['Hot-Rolled (M20)', 'Annealed (O60)', 'Half-Hard (H02)'],
      'nickel-group': ['Hot Rolled, Annealed & Descaled/Pickled', 'Solution Annealed (Grade 2 / Precipitation-Hardened where specified)'],
      titanium: ['Hot Rolled, Annealed & Pickled / Descaled (ASTM B265)'],
    },
    surfaceFinishesByGroup: {
      'stainless-steel': ['No. 1 (HRAP — Hot-Rolled, Annealed & Pickled)', '2B / 2D (light plate)', 'No. 4 Brushed / Satin (on enquiry)', 'Shot-blasted / Pickled'],
      'duplex-steel': ['No. 1 / 1D (Hot-Rolled, Annealed & Pickled)', 'Descaled & Passivated'],
      'super-duplex-steel': ['No. 1 / 1D (Hot-Rolled, Annealed & Pickled)'],
      'carbon-steel': ['Hot-Rolled Mill Scale', 'Shot-Blasted SA 2.5 & Primer Coated (on enquiry)'],
      'alloy-steel': ['Hot-Rolled Mill Finish', 'Descaled / Machined Blanks (on enquiry)'],
      aluminium: ['Mill Finish', 'PVC-Protected Precision Plate (on enquiry)', 'Anodized (enquiry-based)'],
      brass: ['Mill Finish', 'Pickled / Cleaned'],
      copper: ['Mill Finish', 'Pickled / Bright Cleaned'],
      'nickel-group': ['Hot-Rolled, Annealed & Pickled / Descaled'],
      titanium: ['Annealed, Descaled & Pickled (ASTM B265)'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) with heat-specific chemistry and tensile/hardness results',
      'Ultrasonic lamination examination (e.g., ASTM A578 / A435) and Charpy V-notch impact testing where specified on order',
      'Corrosion testing (ASTM A262, G48, G66/G67, or NACE HIC) coordinated per project specification',
      'Dimensional, thickness, flatness, and visual surface inspection prior to dispatch',
    ],
    packagingAndSupply:
      'Supplied on heavy-duty wooden skids or steel-strapped export pallets with moisture barrier wrapping, edge protection, and clear heat-number stamping/stenciling.',
    formApplicationGuidance:
      'Pressure vessel shells and dished heads, storage tanks, heat-exchanger tube sheets, marine bulkheads, baseplates, and heavy welded structural fabrications.',
  },

  /* ========================================================================
     4. SHEETS
     ======================================================================== */
  sheet: {
    productTypeId: 'sheet',
    technicalOverview:
      'Industrial sheets are thin-to-medium gauge flat-rolled products optimized for precision forming, bending, laser/CNC cutting, cladding, tanks, enclosures, and hygienic panels. Under ASTM flat-rolled classifications, sheets cover thicknesses below 4.76 mm (3/16 in.) for stainless/nickel steels and 0.15 mm to 6.30 mm for aluminium alloys.',
    productClassifications: [
      {
        name: 'Cold-Rolled Sheet (CR)',
        description:
          'Primary sheet classification providing tight gauge control, smooth surface texture (such as 2B, 2D, or BA for stainless), and uniform formability.',
      },
      {
        name: 'Hot-Rolled Sheet (HR)',
        description:
          'Medium-gauge flat-rolled classification suited for general industrial fabrication where decorative cold-rolled finishes are not required.',
      },
      {
        name: 'Polished / PVC-Protected Sheet',
        description:
          'Surface-finished sheet classification (e.g., No. 4 satin, HL hairline, No. 8 mirror, or laser-grade PVC protective film) supplied on enquiry.',
      },
    ],
    specificationParameters: [
      {
        parameter: 'Thickness Classification',
        specification: 'ASTM A480 stainless/nickel sheet: < 4.76 mm (3/16 in.); Carbon/Copper/Nickel/Titanium per governing flat-rolled standard; gauge (SWG/BWG/MSG) or exact mm',
        notes: 'Exact available thicknesses confirmed on enquiry.',
      },
      {
        parameter: 'Width & Length',
        specification: 'Standard commercial sheet dimensions (e.g., cut-to-length from coil) or custom sheared sizes per enquiry',
      },
      {
        parameter: 'Surface Finish',
        specification: '2B, 2D, BA (Bright Annealed), No. 3 / No. 4 Satin, Hairline (HL), No. 8 Mirror for stainless; Mill / Brushed / Anodized for aluminium; Mill / Bright for copper & brass',
      },
      {
        parameter: 'Edge & Protective Film',
        specification: 'Mill Edge or Slit/Sheared Edge; optional single- or double-sided PE/PVC protective film for polished or forming grades',
      },
      {
        parameter: 'Available Forms',
        specification: 'Flat cut sheets, perforated/embossed sheets (enquiry-based), and custom sheared blanks',
      },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [{ code: 'ASTM A480/A480M & EN ISO 9445', organization: 'ASTM / ISO', category: 'dimensional', title: 'Thickness, Width, Length & Flatness Tolerances for Cold-Rolled Stainless Sheet' }],
      'duplex-steel': [{ code: 'ASTM A480/A480M & EN ISO 9445', organization: 'ASTM / ISO', category: 'dimensional', title: 'Cold-Rolled Duplex Sheet Tolerances' }],
      'carbon-steel': [{ code: 'ASTM A568/A568M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Carbon & Structural Steel Sheet' }],
      aluminium: [{ code: 'ANSI H35.2 / EN 485-4', organization: 'ANSI / CEN', category: 'dimensional', title: 'Dimensional Tolerances for Cold-Rolled Aluminum Sheet' }],
      brass: [{ code: 'ASTM B248/B248M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Copper-Alloy Sheet & Strip' }],
      copper: [{ code: 'ASTM B248/B248M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Copper Sheet & Strip' }],
      'nickel-group': [{ code: 'ASTM B906', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Flat-Rolled Nickel Alloy Sheet' }],
      titanium: [{ code: 'ASTM B265', organization: 'ASTM', category: 'dimensional', title: 'Dimensional Tolerances for Titanium Sheet' }],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Cold Rolled, Annealed & Pickled (2B / 2D)', 'Bright Annealed (BA)', 'Polished (No. 4 / HL / No. 8 on enquiry)'],
      'duplex-steel': ['Cold Rolled, Solution Annealed & Pickled (2B / 2D)'],
      'carbon-steel': ['Hot-Rolled / Cold-Rolled Commercial & Structural Sheet'],
      aluminium: ['O (Annealed), H14 / H32 / H116 (Strain Hardened), T3 / T6 (Heat-Treated) per alloy'],
      brass: ['Annealed (OS/O60)', 'Quarter-Hard (H01)', 'Half-Hard (H02)', 'Hard (H04)'],
      copper: ['Soft Annealed (O60)', 'Half-Hard (H02)', 'Hard (H04)'],
      'nickel-group': ['Cold Rolled, Annealed & Pickled / Bright Annealed'],
      titanium: ['Cold Rolled, Annealed & Pickled (ASTM B265)'],
    },
    surfaceFinishesByGroup: {
      'stainless-steel': ['2B (Cold-Rolled, Smooth Matte)', '2D (Dull Cold-Rolled)', 'BA (Bright Annealed)', 'No. 4 (Satin/Brushed)', 'HL (Hairline)', 'No. 8 (Mirror, on enquiry)'],
      'duplex-steel': ['2B', '2D', 'No. 1 (heavier gauges)'],
      aluminium: ['Mill Finish', 'Brushed / Satin', 'Anodized or Pre-coated (on enquiry)'],
      brass: ['Mill Finish', 'Bright Rolled / Polished (on enquiry)'],
      copper: ['Mill Finish', 'Bright Annealed'],
      'nickel-group': ['2B / Cold-Rolled Annealed & Pickled', 'Bright Annealed (light gauges)'],
      titanium: ['Cold-Rolled Annealed & Pickled'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) with verified heat chemistry and tensile/hardness values',
      'Thickness gauge verification, flatness check, and visual surface inspection (Ra roughness verification when specified)',
      'Bend / cupping (Erichsen) formability tests where required by specification',
    ],
    packagingAndSupply:
      'Packed flat with kraft paper interleaving or protective PVC film on wooden pallets/crates with waterproof lining and steel strapping for scratch-free transit.',
    formApplicationGuidance:
      'Precision sheet-metal fabrication, pharmaceutical and food equipment skins, thermal cladding, ducting, chemical tank linings, architectural panels, and electrical enclosures.',
  },

  /* ========================================================================
     5. COILS
     ======================================================================== */
  coil: {
    productTypeId: 'coil',
    technicalOverview:
      'Continuous rolled coils and precision-slit strips support automated press stamping, roll forming, welded-tube mills, cut-to-length lines, and high-volume fabrication with minimal scrap.',
    productClassifications: [
      {
        name: 'Master / Mill Width Coil',
        description:
          'Full-width continuous hot-rolled or cold-rolled coils intended for high-throughput slitting, blanking, or cut-to-length processing.',
      },
      {
        name: 'Precision Slit Strip / Narrow Coil',
        description:
          'Custom slit widths coordinated for roll-forming lines, cable armouring, bellows, gaskets, electrical contacts, and fin stock.',
      },
    ],
    specificationParameters: [
      { parameter: 'Thickness', specification: 'Cold-rolled or hot-rolled continuous gauge per governing sheet/strip standard (mm)', notes: 'Exact supplied thickness confirmed on enquiry.' },
      { parameter: 'Width', specification: 'Standard mill coil widths or precision slit strip widths per buyer tooling' },
      { parameter: 'Coil ID & Weight', specification: 'Standard mill arbor Inner Diameter (ID) and maximum coil weight confirmed to match buyer decoiler capacity' },
      { parameter: 'Edge Condition', specification: 'Mill Edge (untrimmed) or Slit Edge (deburred/conditioned on enquiry)' },
      { parameter: 'Surface Finish & Protection', specification: '2B, BA, 2D, No. 1 (stainless); Mill / Bright (aluminium, brass, copper); optional paper interleaving or PVC film' },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [{ code: 'ASTM A480/A480M & EN ISO 9445', organization: 'ASTM / ISO', category: 'dimensional', title: 'Thickness, Width & Camber Tolerances for Stainless Steel Coils & Strips' }],
      aluminium: [{ code: 'ANSI H35.2 / EN 485-4', organization: 'ANSI / CEN', category: 'dimensional', title: 'Dimensional & Camber Tolerances for Aluminum Coiled Sheet & Strip' }],
      brass: [{ code: 'ASTM B248/B248M', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Wrought Brass Coils & Strips' }],
      copper: [{ code: 'ASTM B248/B248M', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Wrought Copper Coils & Strips' }],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Cold Rolled 2B / 2D / BA', 'Hot Rolled No. 1 (HRAP)', 'Quarter-Hard / Half-Hard Temper (on enquiry)'],
      aluminium: ['O (Soft Annealed)', 'H14 / H18 / H32 (Strain Hardened)'],
      brass: ['Annealed (OS)', 'H01 / H02 / H04 Cold-Rolled Tempers'],
      copper: ['Soft Annealed (O60)', 'H02 Half-Hard / H04 Hard'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) traceable to heat and coil number',
      'Thickness profile, slit-width accuracy, camber, hardness, and surface inspection',
    ],
    packagingAndSupply:
      'Eye-to-sky or eye-to-wall export packing with VCI/waterproof wrap, steel edge protectors, and reinforced skids matched to buyer handling cranes.',
    formApplicationGuidance:
      'Automated press stamping, roll-formed profiles, welded pipe/tube stock, corrugated bellows, roofing/cladding, busbar/electrical stampings, and HVAC heat-transfer fins.',
  },

  /* ========================================================================
     6. ROUND BARS
     ======================================================================== */
  'round-bar': {
    productTypeId: 'round-bar',
    technicalOverview:
      'Solid cylindrical round bars serve CNC turning, precision shafting, valve stems, pump impellers, fasteners, flanges, and machined mechanical components. Supply condition and dimensional tolerance class (hot-rolled black, peeled/turned, cold-drawn bright, or centerless ground) are matched to machining and structural requirements.',
    productClassifications: [
      {
        name: 'Hot-Rolled / Forged Round Bar (Black / Peeled)',
        description:
          'Primary structural and heavy-diameter classification for rough machining, forgings, rings, and shafts; supplied black/pickled or rough-turned/peeled.',
      },
      {
        name: 'Cold-Drawn / Bright Round Bar',
        description:
          'Precision cold-finished classification offering tighter diameter tolerances (e.g., ISO h9/h11 on enquiry), improved straightness, and smooth surface for CNC bar feeders.',
      },
      {
        name: 'Centerless Ground & Polished Bar',
        description:
          'Tight-tolerance precision shafting classification for hydraulic rods, pump shafts, and bearing journals where low runout and fine surface roughness are required.',
      },
    ],
    specificationParameters: [
      { parameter: 'Bar Cross-Section & Diameter', specification: 'Solid round cross-section; exact diameter (mm or inch) confirmed per enquiry' },
      { parameter: 'Length', specification: 'Standard mill random lengths (commonly ~3 m or ~6 m) or saw-cut blanks per order' },
      { parameter: 'Surface Finish & Condition', specification: 'Hot Rolled / Annealed & Pickled (Black), Peeled / Smooth Turned, Cold Drawn (Bright), or Centerless Ground' },
      { parameter: 'Dimensional Tolerance', specification: 'Standard ASTM A484 / A29 / B211 / B249 tolerances or ISO h9 / h11 / k12 tolerance bands when specified' },
      { parameter: 'Heat-Treatment Condition', specification: 'Solution Annealed (Stainless/Duplex/Nickel), Quenched & Tempered / Annealed (Alloy Steel), T6/T651/T351 (Aluminium), Age-Hardened (718/K500), Annealed (Titanium)' },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [{ code: 'ASTM A484/A484M & ISO 286-2', organization: 'ASTM / ISO', category: 'dimensional', title: 'Diameter, Out-of-Roundness & Straightness Tolerances for Stainless Steel Bars' }],
      'duplex-steel': [{ code: 'ASTM A484/A484M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Duplex Stainless Steel Bars' }],
      'super-duplex-steel': [{ code: 'ASTM A484/A484M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Super Duplex Stainless Steel Bars' }],
      'carbon-steel': [{ code: 'ASTM A29/A29M & ASTM A6/A6M', organization: 'ASTM', category: 'dimensional', title: 'Permissible Variations for Hot-Wrought & Cold-Finished Carbon Steel Bars' }],
      'alloy-steel': [{ code: 'ASTM A29/A29M', organization: 'ASTM', category: 'dimensional', title: 'Permissible Variations for Alloy Steel Bars (Hot-Rolled & Cold-Finished)' }],
      aluminium: [{ code: 'ANSI H35.2 / EN 755-3 & EN 754-3', organization: 'ANSI / CEN', category: 'dimensional', title: 'Diameter & Straightness Tolerances for Extruded and Cold-Drawn Aluminum Round Bars' }],
      brass: [{ code: 'ASTM B249/B249M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Brass Rod & Bar' }],
      copper: [{ code: 'ASTM B249/B249M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Copper Rod & Bar' }],
      'nickel-group': [{ code: 'ASTM B880 / Governing ASTM Bar Spec', organization: 'ASTM', category: 'dimensional', title: 'Permissible Variations for Nickel & Superalloy Rod and Bar' }],
      titanium: [{ code: 'ASTM B348', organization: 'ASTM', category: 'dimensional', title: 'Diameter & Straightness Tolerances for Titanium Bars & Billets' }],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Annealed & Pickled (Hot Rolled)', 'Cold Drawn Bright', 'Peeled / Centerless Ground'],
      'duplex-steel': ['Solution Annealed, Peeled / Bright Drawn'],
      'super-duplex-steel': ['Solution Annealed & Quenched, Peeled / Turned'],
      'carbon-steel': ['Hot Rolled (Black)', 'Cold Drawn Bright'],
      'alloy-steel': ['Annealed', 'Normalized', 'Quenched & Tempered (Peeled / Bright Turned)'],
      aluminium: ['Extruded / Cold-Finished (T6, T651, T351, H14, H111 per alloy)'],
      brass: ['Extruded / Cold-Drawn (H02 Half-Hard, O60 Annealed)'],
      copper: ['Extruded / Drawn (H02 Half-Hard, H04 Hard, O60 Soft)'],
      'nickel-group': ['Hot Finished Annealed', 'Cold Drawn Annealed', 'Precipitation Hardened / Aged (Inconel 718, Monel K500)'],
      titanium: ['Annealed, Centerless Ground / Peeled / Hot-Rolled (ASTM B348)'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) with chemical composition, tensile, yield, elongation, and hardness',
      'Ultrasonic testing (e.g., ASTM A388 / AMS 2631) for large-diameter forging and shafting bars on enquiry',
      'PMI verification, dimensional/straightness inspection, and end color-coding where requested',
    ],
    packagingAndSupply:
      'Supplied in strapped hexagonal bundles, PVC tubes (for precision ground bars), or wooden boxes with protective caps and heat-number stamping on bar ends.',
    formApplicationGuidance:
      'CNC turned parts, pump and propeller shafts, valve stems, fasteners, hydraulic pistons, machined couplings, and forging stock across marine, oil & gas, and general engineering sectors.',
  },

  /* ========================================================================
     7. FLAT BARS
     ======================================================================== */
  'flat-bar': {
    productTypeId: 'flat-bar',
    technicalOverview:
      'Rectangular cross-section flat bars are used across brackets, support frames, busbars, baseplates, architectural trim, and general welded fabrication.',
    productClassifications: [
      { name: 'Hot-Rolled / Extruded True Flat Bar', description: 'Rolled or extruded rectangular cross-section with uniform rolled/extruded edges.' },
      { name: 'Sheared & Edged Flat Bar (Slit from Plate)', description: 'Plate-cut flat bar classification with conditioned/rolled edges (commonly supplied in stainless steel).' },
      { name: 'Cold-Drawn Bright Flat Bar', description: 'Sharp-cornered precision flat bar classification with tight width/thickness tolerances for machined assemblies and copper busbars.' },
    ],
    specificationParameters: [
      { parameter: 'Width × Thickness', specification: 'Rectangular cross-section specified by Width (mm/in.) × Thickness (mm/in.)', notes: 'Exact sizes confirmed on enquiry.' },
      { parameter: 'Length', specification: 'Standard mill lengths (typically ~3 m – 6 m) or cut-to-length pieces' },
      { parameter: 'Edge & Corner Profile', specification: 'Rolled/Extruded Edge, Sheared & Conditioned Edge, or Full-Radius / Rounded Edge (electrical busbars)' },
      { parameter: 'Surface Finish', specification: 'Hot-Rolled Annealed & Pickled (HRAP), Cold-Drawn Bright, Mill Extruded, or Brushed/Polished (on enquiry)' },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [{ code: 'ASTM A484/A484M', organization: 'ASTM', category: 'dimensional', title: 'Width, Thickness & Camber Tolerances for Stainless Flat Bars' }],
      'duplex-steel': [{ code: 'ASTM A484/A484M', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Duplex Stainless Flat Bars' }],
      'carbon-steel': [{ code: 'ASTM A6/A6M & ASTM A29', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Structural & Merchant Flat Bars' }],
      'alloy-steel': [{ code: 'ASTM A29/A29M', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Alloy Steel Flat Bars' }],
      aluminium: [{ code: 'ANSI H35.2 / EN 755-5', organization: 'ANSI / CEN', category: 'dimensional', title: 'Tolerances for Extruded Aluminum Rectangular Bars' }],
      brass: [{ code: 'ASTM B249/B249M', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Wrought Brass Rectangular Bar' }],
      copper: [{ code: 'ASTM B187/B187M & ASTM B249', organization: 'ASTM', category: 'dimensional', title: 'Tolerances & Corner Radii for Copper Bus Bars & Flat Bars' }],
      'nickel-group': [{ code: 'ASTM B865', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Nickel-Copper Alloy Flat Bars' }],
      titanium: [{ code: 'ASTM B348', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Titanium Rectangular Bars' }],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Hot Rolled Annealed & Pickled', 'Sheared & Edged from Plate', 'Cold Drawn Bright'],
      'duplex-steel': ['Hot Rolled Solution Annealed & Pickled'],
      'carbon-steel': ['Hot Rolled (ASTM A36)', 'Cold Drawn Bright'],
      'alloy-steel': ['Annealed', 'Quenched & Tempered (on enquiry)'],
      aluminium: ['Extruded (T6, T6511, H111, T351 per alloy)'],
      brass: ['Extruded / Cold-Drawn (H02 Half-Hard)'],
      copper: ['Drawn Electrical Bus Bar (H04 Hard / H02 Half-Hard / O60 Soft)'],
      'nickel-group': ['Hot-Finished / Cold-Drawn (Age-Hardened or Annealed)'],
      titanium: ['Annealed Mill-Finished / Saw-Cut Flat Bar'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) with chemical and mechanical properties',
      'Width, thickness, straightness, camber, and edge-condition inspection; % IACS conductivity for copper busbars',
    ],
    packagingAndSupply:
      'Bundled flat with protective edge strapping and export wooden crates or lined bundles to prevent bending and surface marring.',
    formApplicationGuidance:
      'Equipment support brackets, structural gussets, frames, electrical power busbars (copper/aluminium), baseplates, wear strips, and general fabrication.',
  },

  /* ========================================================================
     8. SQUARE BARS
     ======================================================================== */
  'square-bar': {
    productTypeId: 'square-bar',
    technicalOverview:
      'Solid square cross-section bars provide symmetrical bending resistance and crisp flat faces for machined keys, shafts, structural frames, valve components, and mechanical assemblies.',
    productClassifications: [
      { name: 'Hot-Rolled / Extruded Square Bar', description: 'Standard structural and fabrication square section with slightly radiused rolled corners.' },
      { name: 'Cold-Drawn Bright Square Bar', description: 'Sharp-cornered precision bar classification with tight Across-Flats (A/F) dimensional tolerance for keystock and CNC milling.' },
    ],
    specificationParameters: [
      { parameter: 'Cross-Section Size (A/F)', specification: 'Equal-sided square cross-section (mm × mm or in. × in.)', notes: 'Exact supplied sizes confirmed on enquiry.' },
      { parameter: 'Length', specification: 'Standard mill random lengths (~3 m – 6 m) or saw-cut pieces' },
      { parameter: 'Surface Finish & Tolerance', specification: 'Hot Rolled & Pickled, Extruded Mill Finish, or Cold Drawn Bright (tight tolerance on enquiry)' },
      { parameter: 'Supply Condition', specification: 'Annealed, Cold-Drawn, T6/T651, or H02 temper per governing alloy standard' },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [{ code: 'ASTM A484/A484M', organization: 'ASTM', category: 'dimensional', title: 'Size & Out-of-Square Tolerances for Stainless Steel Square Bars' }],
      'carbon-steel': [{ code: 'ASTM A6/A6M & ASTM A29', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Structural & Hot-Rolled Carbon Square Bars' }],
      aluminium: [{ code: 'ANSI H35.2 / EN 755-4', organization: 'ANSI / CEN', category: 'dimensional', title: 'Tolerances for Extruded Aluminum Square Bars' }],
      brass: [{ code: 'ASTM B249/B249M', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Wrought Brass Square Bars' }],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Hot Rolled Annealed & Pickled', 'Cold Drawn Bright'],
      'carbon-steel': ['Hot Rolled (ASTM A36)', 'Cold Drawn Bright'],
      aluminium: ['Extruded / Cold-Finished (T6 / T651 / T6511)'],
      brass: ['Cold-Drawn / Extruded (H02 Half-Hard)'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) with verified heat chemistry and mechanical results',
      'Across-flats dimension, squareness, corner profile, and straightness verification',
    ],
    packagingAndSupply:
      'Strapped bundles or export wooden boxes with protective wrapping and clear grade/heat identification tags.',
    formApplicationGuidance:
      'Machined keys, heavy-duty frames, valve stems, mechanical linkages, architectural railings, and CNC-milled precision blocks.',
  },

  /* ========================================================================
     9. HEX BARS
     ======================================================================== */
  'hex-bar': {
    productTypeId: 'hex-bar',
    technicalOverview:
      'Hexagonal solid bars are engineered for high-efficiency production of nuts, bolts, studs, hydraulic fittings, hose couplings, and wrench-flat machined components with minimal machining waste.',
    productClassifications: [
      { name: 'Cold-Drawn Bright Hex Bar', description: 'Primary precision classification offering tight Across-Flats (A/F) tolerances (e.g., ISO h11) and crisp hex corners suited for multi-spindle and CNC bar-fed lathes.' },
      { name: 'Hot-Rolled / Extruded Hex Bar', description: 'Larger Across-Flats classification for heavy forged/machined nuts, valve bonnets, and industrial couplings.' },
    ],
    specificationParameters: [
      { parameter: 'Across Flats (A/F) Size', specification: 'Standard metric (mm) or imperial (inch) hexagonal Across-Flats dimensions', notes: 'Exact supplied A/F sizes confirmed on enquiry.' },
      { parameter: 'Length', specification: 'Standard bar-feeder straight lengths (~3 m – 6 m) with chamfered ends where required' },
      { parameter: 'Surface Finish & Tolerance', specification: 'Cold-Drawn Bright (e.g., ASTM A484 / ISO h11), Hot Rolled & Pickled, or Extruded Mill Finish' },
      { parameter: 'Supply Condition', specification: 'Annealed / Cold-Drawn (Stainless), Q&T or Annealed (4140), T6 (Aluminium), H02 (Brass), Age-Hardened (Monel K500)' },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [{ code: 'ASTM A484/A484M & ISO 286-2 (h11)', organization: 'ASTM / ISO', category: 'dimensional', title: 'Across-Flats & Straightness Tolerances for Stainless Hex Bars' }],
      'alloy-steel': [{ code: 'ASTM A29/A29M', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Alloy Steel Hexagonal Bars' }],
      aluminium: [{ code: 'ANSI H35.2 / EN 755-6', organization: 'ANSI / CEN', category: 'dimensional', title: 'Tolerances for Aluminum Hexagonal Bars' }],
      brass: [{ code: 'ASTM B249/B249M', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Free-Cutting & Naval Brass Hex Bars' }],
      'nickel-group': [{ code: 'ASTM B865', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Monel K-500 Hexagonal Bars' }],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Cold Drawn Bright (Condition A / Condition B)', 'Hot Rolled Annealed & Pickled'],
      'alloy-steel': ['Annealed Cold-Drawn', 'Quenched & Tempered (e.g., ASTM A193 B7 bar stock on enquiry)'],
      aluminium: ['Cold-Finished / Extruded (T6 / T651)'],
      brass: ['Cold-Drawn Free-Machining (H02 Half-Hard)'],
      'nickel-group': ['Cold-Drawn / Hot-Finished, Age-Hardened (ASTM B865)'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) with heat analysis and mechanical properties',
      'Across-flats micrometer inspection, straightness verification (for CNC collets), and PMI on enquiry',
    ],
    packagingAndSupply:
      'Packed in wooden cases or reinforced poly-wrapped bundles with chamfered end protection for CNC feeder readiness.',
    formApplicationGuidance:
      'Industrial fasteners (hex bolts, nuts, studs), instrumentation tube fittings, hydraulic adapters, hose couplings, and valve plugs.',
  },

  /* ========================================================================
     10. WIRE
     ======================================================================== */
  wire: {
    productTypeId: 'wire',
    technicalOverview:
      'Cold-drawn industrial wire is supplied in annealed, intermediate, or hard-drawn tempers for wire mesh, springs, fasteners/cold-heading, welding filler wire, electrical conductors, and braiding.',
    productClassifications: [
      { name: 'Soft / Annealed Wire', description: 'High-ductility wire classification for weaving, binding, lashing, and severe cold-forming.' },
      { name: 'Spring / Hard-Drawn Wire', description: 'Work-hardened high-tensile wire classification for industrial springs, retaining clips, and high-strength conductors.' },
      { name: 'Welding / Filler Wire Classification', description: 'Chemistry-controlled spooled or cut-length wire matching TIG/MIG/SAW filler standards (where specifically ordered).' },
    ],
    specificationParameters: [
      { parameter: 'Wire Diameter', specification: 'Specified in exact mm, SWG, or AWG gauge', notes: 'Exact supplied wire diameters confirmed on enquiry.' },
      { parameter: 'Supply Form & Packaging', specification: 'Precision plastic/metal spools, catch-weight coils, drums, or straightened cut lengths' },
      { parameter: 'Temper / Hardness Condition', specification: 'Soft Annealed, Quarter/Half-Hard, Cold-Heading Quality, or Spring Temper' },
      { parameter: 'Surface Finish', specification: 'Bright Annealed, Soap-Drawn / Matte, Pickled, or Bare Electrical Bright' },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [{ code: 'ASTM A555/A555M & ASTM A580', organization: 'ASTM', category: 'dimensional', title: 'General Requirements & Diameter Tolerances for Stainless Steel Wire' }],
      aluminium: [{ code: 'ANSI H35.2 / ASTM B211', organization: 'ANSI / ASTM', category: 'dimensional', title: 'Diameter Tolerances for Aluminum Wire' }],
      brass: [{ code: 'ASTM B250/B250M', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Wrought Copper-Alloy Wire' }],
      copper: [{ code: 'ASTM B258 / ASTM B1–B3', organization: 'ASTM', category: 'dimensional', title: 'Standard Nominal Diameters & AWG Tolerances for Electrical Copper Wire' }],
      'nickel-group': [{ code: 'Governing ASTM / AMS Wire Spec', organization: 'ASTM / AMS', category: 'dimensional', title: 'Diameter & Spool Winding Tolerances for Nickel Alloy Wire' }],
      titanium: [{ code: 'ASTM B863', organization: 'ASTM', category: 'dimensional', title: 'Diameter Tolerances for Titanium Wire' }],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Bright Annealed', 'Soft Matte / Soap-Coated', 'Spring Hard (on enquiry)'],
      aluminium: ['O (Annealed)', 'H14 / H18 Drawn'],
      brass: ['Annealed', 'H01 / H02 / H04 Drawn'],
      copper: ['Soft Annealed (B3)', 'Medium-Hard (B2)', 'Hard-Drawn (B1)', 'OFE Electronic (F68)'],
      'nickel-group': ['Annealed', 'Cold-Drawn / Welding Spooled (on enquiry)'],
      titanium: ['Annealed Bright / Descaled (ASTM B863)'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) certifying heat chemistry and tensile strength',
      'Diameter tolerance, surface cleanliness, wrap/bend ductility, and % IACS electrical conductivity (for copper wire)',
    ],
    packagingAndSupply:
      'Supplied on sealed spools, shrink-wrapped coils, or moisture-barrier cartons/wooden cases with clear heat and gauge labels.',
    formApplicationGuidance:
      'Industrial woven wire mesh, screens, cold-headed fasteners, springs, welding consumables, electrical windings, and corrosion-resistant tie/braiding wire.',
  },

  /* ========================================================================
     11. FITTINGS
     ======================================================================== */
  fittings: {
    productTypeId: 'fittings',
    technicalOverview:
      'Industrial pipe fittings manage directional changes, branching, diameter transitions, and line terminations in process piping systems. Standard classifications encompass seamless/welded butt-weld fittings (ASME B16.9 / MSS SP-43) and forged high-pressure socket-weld/threaded fittings (ASME B16.11).',
    productClassifications: [
      { name: 'Elbows (90° & 45° LR / SR, 180° Returns)', description: 'Directional change fittings in Long Radius (1.5D) and Short Radius (1.0D) geometries.' },
      { name: 'Tees & Crosses (Equal & Reducing)', description: 'Branch connection fittings distributing or combining process flow.' },
      { name: 'Reducers (Concentric & Eccentric)', description: 'Line-size transition fittings maintaining centerline alignment (concentric) or flat-top/bottom elevation (eccentric).' },
      { name: 'End Caps & Lap-Joint Stub Ends', description: 'Pipe termination caps and MSS SP-43 / ASME B16.9 stub ends (Type A, B, C) paired with backing lap-joint flanges.' },
      { name: 'Pipe Bends (3D / 5D / Custom Radius)', description: 'Induction or cold-formed long-radius sweeps where piggable or low-pressure-drop routing is specified.' },
      { name: 'Forged Socket-Weld & Threaded Fittings', description: 'High-pressure Class 2000 / 3000 / 6000 / 9000 couplings, unions, elbows, tees, and plugs per ASME B16.11.' },
    ],
    specificationParameters: [
      { parameter: 'Fitting Configurations', specification: '90°/45° Elbows (LR/SR), 180° Returns, Equal & Reducing Tees, Concentric & Eccentric Reducers, End Caps, Stub Ends, Couplings, Unions, Bends' },
      { parameter: 'Connection / Joining Types', specification: 'Butt-Weld (BW per ASME B16.9 / MSS SP-43), Socket-Weld (SW per ASME B16.11), Threaded NPT/BSP (ASME B16.11 / B1.20.1), or Solder-Joint (copper ASME B16.22)' },
      { parameter: 'Nominal Size & Schedule / Class', specification: 'Butt-weld schedules matched to pipe (SCH 5S–XXS); Forged fittings in Class 2000, 3000, 6000, 9000', notes: 'Exact sizes and schedules confirmed per enquiry.' },
      { parameter: 'Product Classification (Route)', specification: 'Seamless (SMLS), Welded (100% X-ray/RT where specified), or Forged (for SW/Threaded small-bore fittings)' },
      { parameter: 'End Preparation', specification: 'Beveled ends per ASME B16.25 (butt-weld), bored sockets (socket-weld), or precision NPT/BSP threads' },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [
        { code: 'ASME B16.9 & MSS SP-43', organization: 'ASME / MSS', category: 'dimensional', title: 'Wrought Butt-Welding Fittings (B16.9) & Light-Wall Stainless Fittings / Stub Ends (MSS SP-43)' },
        { code: 'ASME B16.11', organization: 'ASME', category: 'dimensional', title: 'Forged Fittings, Socket-Welding and Threaded (Class 2000–9000)' },
      ],
      'duplex-steel': [
        { code: 'ASME B16.9 & ASME B16.11', organization: 'ASME', category: 'dimensional', title: 'Butt-Weld & Forged Socket-Weld/Threaded Duplex Piping Fittings' },
      ],
      'super-duplex-steel': [
        { code: 'ASME B16.9 & ASME B16.11', organization: 'ASME', category: 'dimensional', title: 'Butt-Weld & Forged Super Duplex Piping Fittings' },
      ],
      'carbon-steel': [
        { code: 'ASME B16.9 & ASME B16.11', organization: 'ASME', category: 'dimensional', title: 'Carbon Steel Butt-Weld (A234 WPB) & Forged Fittings (A105)' },
      ],
      'alloy-steel': [
        { code: 'ASME B16.9 & ASME B16.11', organization: 'ASME', category: 'dimensional', title: 'Chrome-Moly Butt-Weld (A234 WP11/WP22) & Forged Fittings (A182 F11/F22)' },
      ],
      aluminium: [
        { code: 'ASME B16.9 & ASTM B361', organization: 'ASME / ASTM', category: 'dimensional', title: 'Wrought Aluminum Butt-Welding Fittings' },
      ],
      brass: [
        { code: 'ASME B1.20.1 / SAE J530', organization: 'ASME / SAE', category: 'dimensional', title: 'Machined Threaded Brass Pipe & Instrumentation Fittings (NPT / BSP)' },
      ],
      copper: [
        { code: 'ASME B16.22', organization: 'ASME', category: 'dimensional', title: 'Wrought Copper Solder-Joint Pressure Fittings' },
      ],
      'nickel-group': [
        { code: 'ASME B16.9, MSS SP-43 & ASME B16.11', organization: 'ASME / MSS', category: 'dimensional', title: 'Nickel Alloy Butt-Weld (B366) & Forged Fittings (B564)' },
      ],
      titanium: [
        { code: 'ASME B16.9 & MSS SP-43', organization: 'ASME / MSS', category: 'dimensional', title: 'Titanium Butt-Weld Fittings (ASTM B363)' },
      ],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Seamless Butt-Weld (WP-S)', 'Welded Butt-Weld (WP-W / WP-WX)', 'Forged Socket-Weld & Threaded (A182)'],
      'duplex-steel': ['Seamless Butt-Weld (WP-S)', 'Welded Butt-Weld (WP-W)', 'Forged SW/Threaded (A182 F51/F60)'],
      'super-duplex-steel': ['Seamless Butt-Weld (WP-S)', 'Welded Butt-Weld (WP-W)', 'Forged SW/Threaded (A182 F53/F55)'],
      'carbon-steel': ['Seamless / Welded Butt-Weld (ASTM A234 WPB)', 'Forged SW/Threaded (ASTM A105)'],
      'alloy-steel': ['Seamless / Welded Butt-Weld (ASTM A234 WP11/WP22)', 'Forged SW/Threaded (ASTM A182 F11/F22)'],
      aluminium: ['Wrought Butt-Weld (ASTM B361 6061-T6)', 'Threaded / Forged Fittings'],
      brass: ['Machined Threaded Bar-Stock Fittings (NPT / BSP)'],
      copper: ['Wrought Solder-Joint / Capillary Fittings (ASME B16.22)'],
      'nickel-group': ['Seamless / Welded Butt-Weld (ASTM B366)', 'Forged SW/Threaded (ASTM B564)'],
      titanium: ['Seamless / Welded Butt-Weld (ASTM B363 WPT2)'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) with heat traceability, chemistry, mechanicals, and heat-treatment records',
      'Dimensional verification (center-to-end, wall thickness, bevel angle, thread gauging) per ASME B16.9 / B16.11',
      'Radiography (RT), dye penetrant (PT), PMI, and intergranular/pitting corrosion tests when specified on order',
    ],
    packagingAndSupply:
      'Individually stamped with grade, standard, size, schedule/class, and heat number; packed in fumigated export wooden cases or palletized cartons with bevel protectors.',
    formApplicationGuidance:
      'Process piping assemblies, refinery tie-ins, heat-exchanger headers, offshore skids, and high-pressure instrumentation lines requiring code-compliant geometry and weldability.',
  },

  /* ========================================================================
     12. FLANGES
     ======================================================================== */
  flanges: {
    productTypeId: 'flanges',
    technicalOverview:
      'Industrial flanges provide bolted, serviceable pressure joints between pipes, valves, pumps, and vessel nozzles. Flange dimensions, bolting patterns, pressure-temperature ratings, and gasket seating faces follow ASME B16.5, ASME B16.47, and EN 1092-1 frameworks.',
    productClassifications: [
      { name: 'Weld Neck Flange (WNRF / WNRTJ)', description: 'Tapered-hub butt-weld flange transferring stress smoothly into the pipe wall; primary choice for high-pressure, cyclic, and severe thermal service.' },
      { name: 'Slip-On Flange (SORF)', description: 'Slips over pipe OD and secures with internal and external fillet welds; economical choice for moderate-pressure process lines.' },
      { name: 'Blind Flange (BLRF / BLRTJ)', description: 'Solid non-bored disc flange used to positively terminate piping runs, vessel openings, and pressure-test boundaries.' },
      { name: 'Socket Weld Flange (SWRF)', description: 'Counter-bored socket joint engineered for small-bore, high-pressure piping lines.' },
      { name: 'Threaded Flange (THRF)', description: 'Internal NPT/BSP tapered thread flange allowing non-welded assembly in hazardous or low-pressure utility lines.' },
      { name: 'Lap Joint Flange (LJ)', description: 'Loose backing flange sliding behind a stub end, simplifying bolt-hole alignment and enabling cost-effective alloy piping maintenance.' },
    ],
    specificationParameters: [
      { parameter: 'Flange Types', specification: 'Weld Neck (WN), Slip-On (SO), Blind (BL), Socket Weld (SW), Threaded (TH), Lap Joint (LJ), Orifice & Long Weld Neck (on enquiry)' },
      { parameter: 'Nominal Size Coverage (Standard Scope)', specification: 'ASME B16.5 defines NPS 1/2 to NPS 24; ASME B16.47 Series A & B define NPS 26 to NPS 60; EN 1092-1 defines DN 10 to DN 2000', notes: 'Exact supplied sizes confirmed per enquiry.' },
      { parameter: 'Pressure Classes / Ratings', specification: 'ASME Classes 150, 300, 400, 600, 900, 1500, 2500; EN PN 6, PN 10, PN 16, PN 25, PN 40, PN 63, PN 100' },
      { parameter: 'Facing Types', specification: 'Raised Face (RF — serrated spiral/concentric per ASME B16.5), Flat Face (FF), Ring Type Joint (RTJ), Male/Female, Tongue & Groove' },
      { parameter: 'Bore Schedule (WN / SW)', specification: 'Machined bore matched to mating pipe schedule (SCH 10S, 40S, 80S, STD, XS, 160, XXS)' },
      { parameter: 'Product Classification (Route)', specification: 'Forged (primary high-pressure standard per ASTM A182 / A105 / B564 / B381) or Plate-Cut (for low-pressure/large-diameter BS/EN/AWWA where permitted)' },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [
        { code: 'ASME B16.5 & ASME B16.47', organization: 'ASME', category: 'dimensional', title: 'Pipe Flanges and Flanged Fittings (NPS 1/2–24 & Large Diameter NPS 26–60)' },
        { code: 'EN 1092-1', organization: 'CEN (EN)', category: 'dimensional', title: 'European Circular Steel Flanges (PN Designated)' },
      ],
      'duplex-steel': [
        { code: 'ASME B16.5 & ASME B16.47', organization: 'ASME', category: 'dimensional', title: 'Duplex Forged Pipe Flanges (Class 150–2500)' },
        { code: 'EN 1092-1', organization: 'CEN (EN)', category: 'dimensional', title: 'European PN-Rated Flanges' },
      ],
      'super-duplex-steel': [
        { code: 'ASME B16.5 & ASME B16.47', organization: 'ASME', category: 'dimensional', title: 'Super Duplex Forged Pipe Flanges (Class 150–2500)' },
      ],
      'carbon-steel': [
        { code: 'ASME B16.5 & ASME B16.47', organization: 'ASME', category: 'dimensional', title: 'Carbon Steel Forged Flanges (ASTM A105)' },
        { code: 'EN 1092-1 & AWWA C207', organization: 'CEN / AWWA', category: 'dimensional', title: 'European PN Flanges & Waterworks Steel Flanges' },
      ],
      'alloy-steel': [
        { code: 'ASME B16.5 & ASME B16.47', organization: 'ASME', category: 'dimensional', title: 'High-Temperature Chrome-Moly Forged Flanges (ASTM A182 F11/F22)' },
      ],
      aluminium: [
        { code: 'ASME B16.5 (Dimensional Reference)', organization: 'ASME', category: 'dimensional', title: 'Aluminum Forged Flanges (ASTM B247 6061-T6, Class 150–600)' },
      ],
      'nickel-group': [
        { code: 'ASME B16.5 & ASME B16.47', organization: 'ASME', category: 'dimensional', title: 'Nickel & Superalloy Forged Flanges (ASTM B564 / B637 / B865)' },
      ],
      titanium: [
        { code: 'ASME B16.5', organization: 'ASME', category: 'dimensional', title: 'Titanium Forged Flanges (ASTM B381 F-2 / F-5)' },
      ],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Forged, Solution Annealed & CNC Machined (ASTM A182)'],
      'duplex-steel': ['Forged, Solution Annealed, Quenched & Machined (ASTM A182 F51/F60)'],
      'super-duplex-steel': ['Forged, Solution Annealed, Quenched & Machined (ASTM A182 F53/F55)'],
      'carbon-steel': ['Forged, Normalized (where required) & Machined (ASTM A105)'],
      'alloy-steel': ['Forged, Normalized & Tempered, CNC Machined (ASTM A182 F11/F22)'],
      aluminium: ['Die/Hand Forged & T6 Heat-Treated (ASTM B247 6061-T6)'],
      'nickel-group': ['Forged & Annealed (ASTM B564) or Age-Hardened (B637 718 / B865 K500)'],
      titanium: ['Forged, Annealed & Machined (ASTM B381 Grade F-2 / F-5)'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) certifying forging heat chemistry, tensile, hardness, and heat treatment',
      'Full dimensional inspection (OD, PCD, bolt-hole count/size, hub, bore, gasket-face serration roughness 125–250 AARH)',
      'Ultrasonic testing (ASTM A388), dye-penetrant testing (PT), and PMI coordinated per order specification',
    ],
    packagingAndSupply:
      'Hard-stamped on rim with grade, standard, size, pressure class, schedule, and heat number; gasket faces shielded with plastic/plywood face protectors inside fumigated export wooden boxes.',
    formApplicationGuidance:
      'Bolted piping tie-ins, valve/pump connections, pressure-vessel manways, subsea manifolds, and high-temperature steam headers requiring leak-tight gasket seating.',
  },

  /* ========================================================================
     13. CIRCLES
     ======================================================================== */
  circle: {
    productTypeId: 'circle',
    technicalOverview:
      'Metal circles are flat circular discs blanked, sheared, laser-cut, or waterjet-cut from sheet or plate for deep-drawing, metal spinning, vessel dished ends, industrial discs, and cookware/process equipment fabrication.',
    productClassifications: [
      { name: 'Cold-Rolled Deep-Drawing Circle', description: 'Fine-grain annealed sheet blank optimized for deep drawing and metal spinning without earing or cracking.' },
      { name: 'Heavy-Gauge Plate Circle / Disc', description: 'Waterjet, plasma, or saw-cut circular plate blank for pressure-vessel heads, blind discs, and tube sheets.' },
    ],
    specificationParameters: [
      { parameter: 'Circle Diameter', specification: 'Exact circular outer diameter (mm or inch) per tooling or vessel drawing', notes: 'Exact supplied diameters confirmed on enquiry.' },
      { parameter: 'Thickness', specification: 'Sheet gauge (deep-drawing/spinning) or heavy plate thickness (pressure vessel/structural discs)' },
      { parameter: 'Edge & Cut Method', specification: 'Precision blanked, circle-sheared, laser-cut, waterjet-cut, or machined OD edge' },
      { parameter: 'Surface Finish', specification: '2B, BA, No. 1 (stainless); Mill / Deep-Drawing O-temper (aluminium); Mill / Bright (brass)' },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [{ code: 'ASTM A480/A480M', organization: 'ASTM', category: 'dimensional', title: 'Thickness & Flatness Tolerances for Stainless Sheet/Plate Circles' }],
      'carbon-steel': [{ code: 'ASTM A20/A20M', organization: 'ASTM', category: 'dimensional', title: 'Thickness & Flatness Tolerances for Pressure-Vessel Plate Circles' }],
      aluminium: [{ code: 'ASTM B209 & ANSI H35.2', organization: 'ASTM / ANSI', category: 'dimensional', title: 'Thickness, Diameter & Flatness Tolerances for Aluminum Circles' }],
      brass: [{ code: 'ASTM B248/B248M', organization: 'ASTM', category: 'dimensional', title: 'Tolerances for Cartridge Brass Discs & Blanks' }],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['2B / 2D Cold-Rolled Annealed', 'No. 1 Hot-Rolled Annealed & Pickled'],
      'carbon-steel': ['As-Rolled or Normalized Plate Blanks (ASTM A516 Gr. 70)'],
      aluminium: ['O (Deep-Drawing Annealed)', 'H12 / H14 / H32 Strain-Hardened'],
      brass: ['Annealed Deep-Drawing (OS/O60)', 'Half-Hard (H02)'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) traceable to parent sheet/plate heat',
      'Diameter concentricity, thickness, flatness, and edge-burr inspection prior to dispatch',
    ],
    packagingAndSupply:
      'Stacked flat with kraft paper interleaving or PVC protection in strapped wooden boxes/pallets to maintain flatness and clean edges.',
    formApplicationGuidance:
      'Pressure vessel dished heads, tank end caps, deep-drawn industrial housings, heat-exchanger tube-sheet blanks, lighting reflectors, and process discs.',
  },

  /* ========================================================================
     14. RINGS
     ======================================================================== */
  ring: {
    productTypeId: 'ring',
    technicalOverview:
      'Seamless rolled, forged, or plate-cut industrial rings provide continuous grain flow and dimensional uniformity for flange rings, gear blanks, bearing races, turbine casings, and heavy rotating assemblies.',
    productClassifications: [
      { name: 'Seamless Rolled / Forged Ring', description: 'Open-die forged and ring-rolled classification offering circumferential grain flow and superior structural integrity for pressure and rotating loads.' },
      { name: 'Rough-Machined vs Finish-Machined Ring', description: 'Supplied black/as-forged with machining allowance, proof-machined for ultrasonic testing, or CNC-machined to customer drawing.' },
    ],
    specificationParameters: [
      { parameter: 'Dimensions (OD × ID × Height)', specification: 'Specified by Outer Diameter (OD), Inner Diameter (ID), and Axial Height/Thickness (mm or inch)', notes: 'Exact supplied ring sizes confirmed on enquiry.' },
      { parameter: 'Product Classification (Route)', specification: 'Seamless Forged / Ring-Rolled (ASTM A182 / A668 / B564 / B637 / B381) or Cut Plate Ring (where permitted)' },
      { parameter: 'Machining Condition', specification: 'As-Forged (Black), Rough / Proof Machined (with stock allowance), or Finish Machined per drawing' },
      { parameter: 'Heat-Treatment Condition', specification: 'Solution Annealed, Quenched & Tempered, Normalized, or Age-Hardened per governing grade standard' },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [{ code: 'ASTM A484 / ASTM A182', organization: 'ASTM', category: 'dimensional', title: 'Forged & Rolled Stainless Steel Ring Tolerances' }],
      'duplex-steel': [{ code: 'ASTM A182 / ASTM A484', organization: 'ASTM', category: 'dimensional', title: 'Forged Duplex Stainless Steel Ring Requirements' }],
      'super-duplex-steel': [{ code: 'ASTM A182 / ASTM A484', organization: 'ASTM', category: 'dimensional', title: 'Forged Super Duplex Ring Requirements' }],
      'carbon-steel': [{ code: 'ASTM A20 (Plate Ring) / ASTM A266', organization: 'ASTM', category: 'dimensional', title: 'Carbon Steel Pressure Vessel Plate & Forged Rings' }],
      'alloy-steel': [{ code: 'ASTM A668 / ASTM A788', organization: 'ASTM', category: 'dimensional', title: 'General Requirements for Alloy Steel Forgings & Rolled Rings' }],
      brass: [{ code: 'ASTM B283', organization: 'ASTM', category: 'dimensional', title: 'Naval Brass Forged Rings & Discs' }],
      'nickel-group': [{ code: 'ASTM B564 / ASTM B637', organization: 'ASTM', category: 'dimensional', title: 'Forged Nickel & Superalloy Rings' }],
      titanium: [{ code: 'ASTM B381', organization: 'ASTM', category: 'dimensional', title: 'Forged Titanium Grade 5 Seamless Rings' }],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Forged / Rolled, Solution Annealed & Proof Machined'],
      'duplex-steel': ['Forged / Rolled, Solution Annealed, Quenched & Proof Machined'],
      'super-duplex-steel': ['Forged / Rolled, Solution Annealed, Quenched & Proof Machined'],
      'carbon-steel': ['Normalized Plate-Cut Ring (A516 Gr. 70) or Forged Ring'],
      'alloy-steel': ['Forged, Annealed or Quenched & Tempered, Proof Machined'],
      brass: ['Hot-Forged / Machined Naval Brass Ring'],
      'nickel-group': ['Forged Solution Annealed (625) or Solution Treated & Aged (718)'],
      titanium: ['Forged, Annealed & Rough/Finish Machined (ASTM B381 F-5)'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) with forging reduction ratio, chemistry, mechanicals, and heat treatment chart',
      '100% Ultrasonic examination (ASTM A388 / AMS 2631) and dye-penetrant inspection on proof-machined surfaces where ordered',
    ],
    packagingAndSupply:
      'Individually stamped with heat/serial numbers and secured on reinforced export pallets or timber crates with anti-corrosion protection.',
    formApplicationGuidance:
      'Heavy equipment flange rings, slewing bearings, gear blanks, pressure-vessel body flanges, pump wear rings, and aerospace/turbine structural rings.',
  },

  /* ========================================================================
     15. STRUCTURAL SECTIONS
     ======================================================================== */
  'structural-sections': {
    productTypeId: 'structural-sections',
    technicalOverview:
      'Load-bearing structural profiles—including equal and unequal angles, C/U channels, I/H beams, and T-sections—provide rigid framing for industrial platforms, pipe racks, marine superstructures, and architectural supports.',
    productClassifications: [
      { name: 'Equal & Unequal Angles (L-Sections)', description: 'Versatile framing, bracing, cleat, and edge-protection profiles.' },
      { name: 'Channels (C-Channel / U-Channel)', description: 'Structural support tracks, skids, pipe-rack stringers, and machinery base frames.' },
      { name: 'Beams & T-Sections (I-Beam / H-Beam / Tee)', description: 'Primary bending-load structural members for walkways, mezzanines, and heavy frames.' },
    ],
    specificationParameters: [
      { parameter: 'Profile Geometries', specification: 'Equal Angle, Unequal Angle, C/U Channel, I-Beam / H-Beam, Tee Section' },
      { parameter: 'Section Dimensions & Web/Flange Thickness', specification: 'Standard metric (EN/IS) or imperial (ASTM/AISC) profile designations', notes: 'Exact supplied profiles confirmed on enquiry.' },
      { parameter: 'Length', specification: 'Standard mill lengths (typically ~6 m or ~12 m) or cut-to-length pieces' },
      { parameter: 'Product Classification (Route)', specification: 'Hot-Rolled (carbon/stainless), Extruded (aluminium), or Laser-Fused / Bent-Formed (stainless sharp-corner profiles)' },
    ],
    dimensionalStandardsByGroup: {
      'stainless-steel': [{ code: 'ASTM A484/A484M & EN 10056 / EN 10279', organization: 'ASTM / CEN', category: 'dimensional', title: 'Dimensional & Straightness Tolerances for Stainless Structural Profiles' }],
      'carbon-steel': [{ code: 'ASTM A6/A6M & EN 10056 / EN 10034', organization: 'ASTM / CEN', category: 'dimensional', title: 'Permissible Variations for Rolled Carbon Steel Angles, Channels & Beams' }],
      aluminium: [{ code: 'ASTM B308 / ANSI H35.2 / EN 755-9', organization: 'ASTM / ANSI / CEN', category: 'dimensional', title: 'Dimensional Tolerances for Extruded Aluminum Structural Profiles' }],
    },
    supplyConditionsByGroup: {
      'stainless-steel': ['Hot Rolled Annealed & Pickled (HRAP)', 'Laser-Fused / Formed (on enquiry)'],
      'carbon-steel': ['Hot Rolled (ASTM A36)', 'Hot-Dip Galvanized or Primed (enquiry-based)'],
      aluminium: ['Extruded Structural Temper (6061-T6, 6063-T5/T6, 6082-T6, 5083-H111)'],
    },
    testingAndInspection: [
      'Mill Test Certificate (EN 10204 3.1) with heat analysis and tensile properties',
      'Profile dimension, leg/flange squareness, twist, and camber inspection',
    ],
    packagingAndSupply:
      'Nested and steel-strapped in timber-blocked bundles with edge protection and heat-number tagging for crane/forklift unloading.',
    formApplicationGuidance:
      'Industrial pipe racks, offshore walkways, process skids, equipment frames, marine superstructures, architectural mullions, and modular structural frameworks.',
  },
}
