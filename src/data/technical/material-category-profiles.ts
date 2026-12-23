/**
 * Global Metal Hub — Material Category Technical Profiles (Level 1)
 *
 * Supplies rich metallurgical context, alloy-family breakdowns, selection
 * guidance, governing standard categories, surface finishes, inspection
 * documentation, and FAQs for all 14 Level 1 material category pages.
 */

import type { MaterialCategoryTechnicalProfile } from '../../types/technical.ts'

export const MATERIAL_CATEGORY_PROFILES: Readonly<
  Record<string, MaterialCategoryTechnicalProfile>
> = {
  'stainless-steel': {
    materialId: 'stainless-steel',
    technicalOverview:
      'Austenitic and super-austenitic stainless steels rely on a self-healing chromium-oxide passive surface film (minimum ~16–26% Cr across our stocked range) stabilized by nickel, molybdenum, nitrogen, or carbide-stabilizing elements (Ti, Nb). They combine broad corrosion resistance, cryogenic toughness, weldability, and hygienic cleanability across chemical, food, pharmaceutical, marine, and high-temperature service.',
    metallurgicalFamilies: [
      {
        name: 'Standard & Low-Carbon Austenitic (18-8 / Mo-Bearing)',
        grades: ['SS 304', 'SS 304L', 'SS 316', 'SS 316L', 'SS 317L'],
        summary:
          'Foundational chromium-nickel and molybdenum-alloyed grades covering general atmospheric, hygienic food/pharma, marine, and acidic chloride environments; L-grades (≤ 0.030% C) minimize weld-zone sensitization.',
      },
      {
        name: 'Stabilized & High-Temperature Austenitic',
        grades: ['SS 321', 'SS 347', 'SS 310S'],
        summary:
          'Titanium-stabilized (321) and niobium-stabilized (347) grades resist intergranular carbide precipitation between 425–850 °C, while high-Cr/Ni 310S serves oxidation-intensive furnace and thermal hardware.',
      },
      {
        name: 'High-Alloy Super-Austenitic (4–6% Mo)',
        grades: ['SS 904L', '254 SMO'],
        summary:
          'High-nickel, high-molybdenum, copper/nitrogen-enhanced austenitic alloys bridging the gap between 316L and nickel-base alloys for seawater, FGD scrubbers, and dilute sulfuric/phosphoric acids.',
      },
    ],
    keyCharacteristics: [
      'Passive chromium-oxide film delivers atmospheric, chemical, and hygienic corrosion resistance without painted coatings',
      'Face-centered cubic (austenitic) microstructure preserves impact toughness down to cryogenic temperatures',
      'Non-hardenable by heat treatment; mechanical strength increases primarily through cold working or nitrogen alloying',
      'Readily formed and welded using standard GTAW (TIG), GMAW (MIG), and SMAW procedures with matching filler metals',
    ],
    selectionConsiderations: [
      'Choose low-carbon L-grades (304L, 316L, 317L) or stabilized grades (321, 347) for heavy-wall welded sections exposed to corrosive fluids.',
      'In warm chloride environments (> 50–60 °C), standard 304/316 grades can suffer localized pitting or chloride stress-corrosion cracking—evaluate 904L, 254 SMO, or Duplex grades.',
      'Austenitic grades exhibit higher thermal expansion (~16–17 μm/m·K) and lower thermal conductivity than carbon steel; account for weld distortion and thermal stress in design.',
    ],
    governingStandards: [
      { code: 'ASTM A240/A240M', organization: 'ASTM / ASME SA-240', category: 'material', title: 'Stainless Steel Plate, Sheet, and Strip for Pressure Vessels and General Applications' },
      { code: 'ASTM A312 / A213 / A269 / A249', organization: 'ASTM / ASME', category: 'product', title: 'Seamless and Welded Austenitic Stainless Steel Pipes and Heat-Exchanger / Instrumentation Tubes' },
      { code: 'ASTM A276 / A479 / A403 / A182', organization: 'ASTM / ASME', category: 'product', title: 'Stainless Steel Bars, Wrought Butt-Weld Fittings (A403), and Forged Flanges (A182)' },
      { code: 'ASME B36.19M / B16.9 / B16.5 / ASTM A480 / A484', organization: 'ASME / ASTM', category: 'dimensional', title: 'Pipe Schedules, Fitting & Flange Dimensions, and Flat/Bar Mill Tolerances' },
      { code: 'ASTM A262 / ASTM G48 / EN 10204 3.1', organization: 'ASTM / CEN', category: 'testing', title: 'Intergranular Corrosion, Pitting Corrosion, and Mill Test Certification' },
    ],
    typicalSurfaceFinishes: [
      'No. 1 / 1D (Hot-Rolled, Annealed & Pickled) for plates and heavy sections',
      '2B, 2D, and Bright Annealed (BA) for cold-rolled sheets and coils',
      'No. 4 Satin, Hairline (HL), and Mechanical Polish (on enquiry)',
      'Pickled & Passivated or Bright Annealed for pipes, tubes, and bars',
    ],
    inspectionAndDocumentation: [
      'Mill Test Certificate (EN 10204 3.1) traceable to heat number, chemical analysis, and mechanical properties',
      'Positive Material Identification (PMI), intergranular corrosion (ASTM A262), and pitting tests (ASTM G48) on order',
      'Third-party inspection (TPI) coordination for project packages and export dispatches',
    ],
    faqs: [
      {
        id: 'mat-ss-1',
        question: 'When should I specify SS 304L or SS 316L instead of standard SS 304 or SS 316?',
        answer:
          'Low-carbon L-grades limit carbon to 0.030% maximum, which significantly reduces chromium carbide precipitation in the heat-affected zone of welded joints. They are preferred for heavy-section welded vessels, process piping, and chemical equipment that will not undergo post-weld solution annealing. Where both low-carbon weldability and standard-grade strength are desired, dual-certified 304/304L or 316/316L material can be requested.',
      },
      {
        id: 'mat-ss-2',
        question: 'Does Global Metal Hub manufacture stainless steel pipes or plates?',
        answer:
          'No. Global Metal Hub operates as an industrial metal supplier, stockist, and international exporter. We source and supply seamless, welded, rolled, and forged stainless steel products from vetted mills in strict accordance with confirmed buyer ASTM, ASME, EN, or DIN specifications.',
      },
      {
        id: 'mat-ss-3',
        question: 'How do 904L and 254 SMO differ from standard 316L stainless steel?',
        answer:
          'Both 904L (UNS N08904) and 254 SMO (UNS S31254) are super-austenitic grades with substantially higher molybdenum, chromium, nickel, and copper/nitrogen additions than 316L (2–3% Mo). 904L (4–5% Mo, 23–28% Ni, 1–2% Cu) excels in dilute sulfuric and phosphoric acid environments, while 254 SMO (6–6.5% Mo, 0.18–0.22% N) delivers a higher PREN (typically ≥ 42) for severe seawater and chloride crevice resistance.',
      },
    ],
  },

  'duplex-steel': {
    materialId: 'duplex-steel',
    technicalOverview:
      'Standard 22% chromium duplex stainless steels (UNS S31803 and UNS S32205) feature an engineered ~50/50 ferritic-austenitic microstructure. This dual-phase balance delivers approximately twice the yield strength of 316L austenitic stainless steel alongside markedly improved resistance to chloride stress-corrosion cracking and localized pitting.',
    metallurgicalFamilies: [
      {
        name: '22% Cr Standard Duplex (2205 Family)',
        grades: ['Duplex S31803', 'Duplex S32205'],
        summary:
          'S31803 established the 2205 alloy class, while S32205 narrows minimum chromium (22.0%), molybdenum (3.0%), and nitrogen (0.14%) to assure consistent phase balance and PREN ≥ 35.',
      },
    ],
    keyCharacteristics: [
      'Minimum yield strength of 450 MPa (65 ksi)—more than double annealed 316L—enabling lighter wall thicknesses in pressure equipment',
      'High resistance to chloride stress-corrosion cracking (SCC) and pitting (PREN ~34–36)',
      'Lower coefficient of thermal expansion (~13.5 μm/m·K) and higher thermal conductivity than 300-series austenitics',
      'Ferromagnetic response due to ~50% ferrite content',
    ],
    selectionConsiderations: [
      'Continuous service temperature should generally remain between −50 °C and +250–300 °C to avoid 475 °C alpha-prime embrittlement and sub-zero ductile-to-brittle loss.',
      'Welding heat input and interpass temperatures (typically ≤ 150 °C) must be tightly controlled to preserve ferrite-austenite phase balance and prevent sigma-phase precipitation.',
      'For sour-gas oilfield service, verify NACE MR0175 / ISO 15156 hardness and environmental limits.',
    ],
    governingStandards: [
      { code: 'ASTM A240/A240M', organization: 'ASTM / ASME SA-240', category: 'material', title: 'Duplex Stainless Steel Plate, Sheet, and Strip (S31803 / S32205)' },
      { code: 'ASTM A790 / A789 / A479 / A815 / A182', organization: 'ASTM / ASME', category: 'product', title: 'Duplex Pipes (A790), Tubes (A789), Bars (A479), Butt-Weld Fittings (A815), and Forged Flanges (A182 F51/F60)' },
      { code: 'ASME B36.19M / B16.9 / B16.5', organization: 'ASME', category: 'dimensional', title: 'Pipe Schedules, Fittings & Flange Dimensions' },
      { code: 'ASTM A923 / ASTM E562 / ASTM G48', organization: 'ASTM', category: 'testing', title: 'Detrimental Intermetallic Phase Testing, Ferrite Content Determination & Pitting Resistance' },
    ],
    typicalSurfaceFinishes: [
      'No. 1 / 1D Hot-Rolled, Solution Annealed & Pickled (plates)',
      '2B Cold-Rolled, Solution Annealed & Pickled (sheets)',
      'Annealed & Pickled or Bright Annealed (pipes & tubes); Peeled / Bright Drawn (bars)',
    ],
    inspectionAndDocumentation: [
      'EN 10204 3.1 Mill Test Certificate with chemistry, mechanicals, and solution-annealing records',
      'Ferrite-austenite phase ratio (ASTM E562), ASTM A923 intermetallic detection, Charpy impact, and ASTM G48 pitting tests on enquiry',
    ],
    faqs: [
      {
        id: 'mat-dup-1',
        question: 'What is the practical difference between Duplex S31803 and Duplex S32205?',
        answer:
          'UNS S32205 sits within the broader UNS S31803 composition envelope but enforces tighter minimum levels of Chromium (22.0% vs 21.0%), Molybdenum (3.0% vs 2.5%), and Nitrogen (0.14% vs 0.08%), as well as a higher minimum tensile strength (655 MPa vs 620 MPa in ASTM A240/A479). Dual-certified S31803/S32205 material is widely supplied to satisfy both designations.',
      },
      {
        id: 'mat-dup-2',
        question: 'Can Duplex 2205 be used for high-temperature furnace service above 350 °C?',
        answer:
          'No. Duplex stainless steels are susceptible to 475 °C embrittlement (alpha-prime phase precipitation) during prolonged exposure above ~300–315 °C. For high-temperature oxidation service, austenitic grades such as SS 321, SS 347, SS 310S, or nickel alloys such as Incoloy 800 / Inconel 600 should be evaluated instead.',
      },
    ],
  },

  'super-duplex-steel': {
    materialId: 'super-duplex-steel',
    technicalOverview:
      'Super Duplex stainless steels (UNS S32750 / 2507 and UNS S32760 / Zeron 100) elevate chromium (~25%), molybdenum (3–5%), and nitrogen (0.20–0.32%) to achieve Pitting Resistance Equivalent Numbers (PREN) ≥ 40 and minimum yield strengths of 550 MPa (80 ksi), serving severe seawater, subsea oil & gas, desalination, and chemical process applications.',
    metallurgicalFamilies: [
      {
        name: '25% Cr Super Duplex (PREN ≥ 40)',
        grades: ['Super Duplex S32750', 'Super Duplex S32760'],
        summary:
          'S32750 relies on elevated Cr-Mo-N (up to 5% Mo), while S32760 incorporates controlled tungsten (0.5–1.0%) and copper (0.5–1.0%) additions for enhanced acid and crevice resistance.',
      },
    ],
    keyCharacteristics: [
      'Minimum yield strength of 550 MPa (80 ksi) and tensile strength of 750–800 MPa in solution-annealed condition',
      'PREN ≥ 40 provides strong resistance to warm seawater pitting, crevice corrosion, and chloride stress-corrosion cracking',
      'High erosion-corrosion and fatigue resistance in turbulent marine and offshore piping',
      'Reduced thermal expansion (~12.6–13.0 μm/m·K) compared with super-austenitic stainless steels',
    ],
    selectionConsiderations: [
      'Maximum continuous service temperature is typically capped around 250 °C to prevent embrittlement and sigma-phase kinetics.',
      'Strict welding procedure qualification (controlled heat input, low interpass temperature ≤ 100–120 °C, super-duplex over-alloyed filler) is critical to prevent deleterious intermetallic phases.',
      'Often ordered with supplementary offshore testing (ASTM G48 Method A, ASTM A923, Charpy impact at −46 °C, NORSOK M-630) confirmed at RFQ.',
    ],
    governingStandards: [
      { code: 'ASTM A240/A240M', organization: 'ASTM / ASME SA-240', category: 'material', title: 'Super Duplex Plate (UNS S32750 & UNS S32760)' },
      { code: 'ASTM A790 / A789 / A479 / A815 / A182', organization: 'ASTM / ASME', category: 'product', title: 'Super Duplex Pipes (A790), Tubes (A789), Bars (A479), Butt-Weld Fittings (A815), and Forged Flanges (A182 F53/F55)' },
      { code: 'ASME B36.19M / B16.9 / B16.5', organization: 'ASME', category: 'dimensional', title: 'Piping Schedule, Fitting, and Flange Dimensions' },
      { code: 'ASTM G48 / ASTM A923 / NORSOK M-630', organization: 'ASTM / Standards Norway', category: 'testing', title: 'Ferric Chloride Pitting, Intermetallic Phase Verification & Offshore Qualification' },
    ],
    typicalSurfaceFinishes: [
      'No. 1 / 1D Hot-Rolled, Solution Annealed, Water Quenched & Pickled (plate)',
      'Solution Annealed & Pickled (pipes, tubes, fittings); Peeled / Turned (bars & rings)',
    ],
    inspectionAndDocumentation: [
      'EN 10204 3.1 / 3.2 Mill Test Certificates with verified PREN calculation and phase balance',
      'ASTM G48 Method A pitting tests, Charpy V-notch impact tests, ferrite checks, and PMI coordinated per project spec',
    ],
    faqs: [
      {
        id: 'mat-sd-1',
        question: 'How does Super Duplex S32760 differ from Super Duplex S32750?',
        answer:
          'Both are 25% Cr super duplex steels with 550 MPa minimum yield strength and PREN ≥ 40. UNS S32750 (2507 / F53) achieves its pitting resistance through higher molybdenum (3.0–5.0%) and nitrogen (0.24–0.32%), whereas UNS S32760 (Zeron 100 / F55) adds tungsten (0.50–1.00%) and copper (0.50–1.00%) to bolster resistance in reducing acids alongside seawater chlorides.',
      },
      {
        id: 'mat-sd-2',
        question: 'Are NORSOK M-630 and ASTM G48 tests included automatically?',
        answer:
          'Supplementary offshore testing such as ASTM G48 pitting resistance, Charpy impact at −46 °C, and NORSOK M-630 qualification are coordinated strictly when specified in the buyer purchase order. Please include all supplementary test requirements in your enquiry.',
      },
    ],
  },

  'carbon-steel': {
    materialId: 'carbon-steel',
    technicalOverview:
      'Industrial carbon steels represent the backbone of energy transmission, steam and refinery piping, pressure vessels, and heavy civil/industrial construction. Our portfolio separates high-temperature seamless piping (ASTM A106 Grade B), hydrocarbon line pipe (API 5L Grade B), moderate/low-temperature pressure vessel plate (ASTM A516 Grade 70), and general structural steel (ASTM A36).',
    metallurgicalFamilies: [
      {
        name: 'High-Temperature & Pipeline Carbon Steel Piping',
        grades: ['A106 Grade B', 'API 5L Grade B'],
        summary:
          'Seamless high-temperature process pipe (A106 Gr. B) and seamless/welded PSL1/PSL2 transmission line pipe (API 5L Gr. B), supported by mating ASTM A234 WPB fittings and ASTM A105 forged flanges.',
      },
      {
        name: 'Pressure Vessel & Structural Carbon Steel',
        grades: ['A516 Grade 70', 'A36'],
        summary:
          'Killed fine-grain pressure vessel plate (A516 Gr. 70) engineered for notch toughness, alongside general structural plates, bars, and sections (ASTM A36).',
      },
    ],
    keyCharacteristics: [
      'Cost-effective strength-to-cost ratio with well-established ASME, API, and AISC design codes',
      'High thermal conductivity (~45–50 W/m·K) compared with austenitic stainless steels',
      'Readily weldable and machinable using standard industrial procedures',
      'Dedicated standards per service duty—piping, line pipe, pressure vessel, and structural grades are not interchangeable without engineering verification',
    ],
    selectionConsiderations: [
      'Unprotected carbon steel requires corrosion allowance, protective coatings (epoxy, 3LPE, FBE, galvanizing), or cathodic protection in damp or corrosive service.',
      'Do not substitute structural ASTM A36 plate for pressure-retaining ASTM A516 Grade 70 boiler/vessel shells.',
      'For sour-gas or low-temperature toughness requirements, explicitly specify PSL2 (API 5L), normalized/Charpy impact testing, or HIC testing (A516 Gr. 70).',
    ],
    governingStandards: [
      { code: 'ASTM A106 Gr. B / API 5L Gr. B', organization: 'ASTM / API', category: 'product', title: 'High-Temperature Seamless Carbon Pipe (A106) and Hydrocarbon Line Pipe (API 5L)' },
      { code: 'ASTM A516 Gr. 70 / ASTM A36', organization: 'ASTM / ASME', category: 'material', title: 'Pressure Vessel Plate (A516) and Structural Carbon Steel (A36)' },
      { code: 'ASTM A234 WPB / ASTM A105', organization: 'ASTM / ASME', category: 'product', title: 'Mating Carbon Steel Butt-Weld Fittings (A234 WPB) and Forged Flanges (A105)' },
      { code: 'ASME B36.10M / B16.9 / B16.5 / ASTM A20 / A6', organization: 'ASME / ASTM', category: 'dimensional', title: 'Pipe Schedules, Fitting/Flange Dimensions, and Plate/Structural Tolerances' },
      { code: 'ASTM A370 / ASTM A578 / EN 10204 3.1', organization: 'ASTM / CEN', category: 'testing', title: 'Mechanical Testing, Ultrasonic Plate Examination & MTC Documentation' },
    ],
    typicalSurfaceFinishes: [
      'Hot-Rolled Mill Black / Bare Finish with light rust-preventive varnish (pipes)',
      'Shot-Blasted SA 2.5 & Shop Primed, Hot-Dip Galvanized, or 3LPE/FBE coated (coordinated on enquiry)',
    ],
    inspectionAndDocumentation: [
      'EN 10204 3.1 Mill Test Certificate with heat analysis, mechanical tests, and hydrostatic/NDT compliance',
      'Charpy V-notch impact testing, UT lamination checks (ASTM A578), and HIC testing when specified on PO',
    ],
    faqs: [
      {
        id: 'mat-cs-1',
        question: 'Can ASTM A106 Grade B pipes use ASTM A106 flanges and fittings?',
        answer:
          'No—ASTM A106/A106M governs seamless carbon steel pipe only. In standard ASME B31.3 process piping, ASTM A106 Grade B pipe is paired with mating wrought butt-weld fittings to ASTM A234 Grade WPB and forged flanges or socket-weld/threaded fittings to ASTM A105.',
      },
      {
        id: 'mat-cs-2',
        question: 'What distinguishes API 5L Grade B PSL1 from PSL2?',
        answer:
          'PSL2 enforces stricter maximum carbon, phosphorus, and sulfur ceilings, imposes maximum limits on carbon equivalent (CE) and yield/tensile strength to ensure field weldability, requires mandatory Charpy V-notch impact testing, and mandates full-body non-destructive testing.',
      },
    ],
  },

  'alloy-steel': {
    materialId: 'alloy-steel',
    technicalOverview:
      'Chromium-molybdenum and nickel-chromium-molybdenum alloy steels extend carbon steel performance into high-temperature steam creep resistance (ASTM A335 P11/P22 & A213 T11/T22) and high-strength, through-hardening mechanical engineering components (AISI 4140 and AISI 4340).',
    metallurgicalFamilies: [
      {
        name: 'High-Temperature Chrome-Moly Piping & Tubing',
        grades: ['Alloy Steel P11', 'Alloy Steel P22'],
        summary:
          '1¼Cr–½Mo (P11/T11) and 2¼Cr–1Mo (P22/T22) ferritic steels engineered for power-plant steam headers, superheaters, and refinery high-temperature hydrogen service.',
      },
      {
        name: 'Quench & Temper Engineering Steels',
        grades: ['Alloy Steel 4140', 'Alloy Steel 4340'],
        summary:
          'Medium-carbon Cr-Mo (4140) and Ni-Cr-Mo (4340) alloy steels delivering high tensile strength, fatigue resistance, and deep-section hardenability for shafts, gears, rings, and heavy tooling.',
      },
    ],
    keyCharacteristics: [
      'Chromium and molybdenum additions improve high-temperature creep strength, hydrogen-attack resistance, and hardenability',
      'P11/P22 pipes align seamlessly with A213 T11/T22 tubes, A234 WP11/WP22 fittings, and A182 F11/F22 forged flanges',
      '4140 and 4340 achieve wide strength/toughness combinations via controlled quenching and tempering',
    ],
    selectionConsiderations: [
      'Chrome-moly piping (P11/P22) and medium-carbon steels (4140/4340) generally require preheating and Post-Weld Heat Treatment (PWHT) to avoid hydrogen-induced cold cracking.',
      'Specify exact delivery condition (Annealed, Normalized & Tempered, or Quenched & Tempered to target hardness/class) at enquiry stage.',
    ],
    governingStandards: [
      { code: 'ASTM A335 (P11/P22) & ASTM A213 (T11/T22)', organization: 'ASTM / ASME', category: 'product', title: 'Seamless Ferritic Alloy-Steel Pipe and Boiler/Heat-Exchanger Tubes' },
      { code: 'ASTM A234 (WP11/WP22) & ASTM A182 (F11/F22)', organization: 'ASTM / ASME', category: 'product', title: 'Mating Chrome-Moly Butt-Weld Fittings and Forged Flanges' },
      { code: 'ASTM A29 / A322 / A434 / A829 / A668', organization: 'ASTM', category: 'product', title: 'Engineering Alloy Steel Bars, Q&T Bars, Plates, and Forged Rings (4140 / 4340)' },
      { code: 'ASME B36.10M / B16.9 / B16.5 / ASTM A388', organization: 'ASME / ASTM', category: 'dimensional', title: 'Piping Dimensions & Ultrasonic Forging/Bar Inspection' },
    ],
    typicalSurfaceFinishes: [
      'Hot-Finished Black / Scale-Descaled (pipes & plates)',
      'Black Hot-Rolled, Rough-Turned / Peeled, or Bright Drawn (4140/4340 bars)',
    ],
    inspectionAndDocumentation: [
      'EN 10204 3.1 Mill Test Certificate with chemistry, heat-treatment charts, mechanicals, and hardness',
      'Ultrasonic inspection (ASTM A388), MPI, and PMI verification available per order',
    ],
    faqs: [
      {
        id: 'mat-as-1',
        question: 'When should I select Alloy Steel P22 instead of P11?',
        answer:
          'P22 (2¼Cr–1Mo) provides higher chromium and molybdenum content than P11 (1¼Cr–½Mo), giving improved creep-rupture strength, oxidation scaling resistance, and high-temperature hydrogen attack resistance on Nelson curves for higher-temperature steam headers and hydroprocessing reactors.',
      },
      {
        id: 'mat-as-2',
        question: 'What is the main advantage of AISI 4340 over AISI 4140?',
        answer:
          'AISI 4340 adds 1.65–2.00% nickel to the Cr-Mo chemistry of 4140, providing deeper hardenability through heavy cross-sections and superior impact toughness at high quenched-and-tempered strength levels.',
      },
    ],
  },

  aluminium: {
    materialId: 'aluminium',
    technicalOverview:
      'Wrought aluminium alloys deliver approximately one-third the density of steel (~2.66–2.81 g/cm³), high thermal and electrical conductivity, natural oxide corrosion protection, and versatile forming/machining/extrusion behaviour across 1xxx, 2xxx, 3xxx, 5xxx, 6xxx, and 7xxx alloy series.',
    metallurgicalFamilies: [
      {
        name: 'Non-Heat-Treatable Commercially Pure & Al-Mn / Al-Mg Series (1xxx, 3xxx, 5xxx)',
        grades: ['Aluminium 1100', 'Aluminium 3003', 'Aluminium 5052', 'Aluminium 5083'],
        summary:
          'Strengthened by strain hardening (-H tempers); excel in chemical handling, deep drawing, cryogenic tanks, and marine hulls (5052/5083) with high weldability.',
      },
      {
        name: 'Heat-Treatable Al-Mg-Si Structural Series (6xxx)',
        grades: ['Aluminium 6061', 'Aluminium 6063', 'Aluminium 6082'],
        summary:
          'Precipitation-hardenable (-T5/-T6/-T651 tempers) balancing structural strength, extrudability, anodizing appearance (6063), weldability, and corrosion resistance.',
      },
      {
        name: 'High-Strength Aerospace Al-Cu & Al-Zn Series (2xxx & 7xxx)',
        grades: ['Aluminium 2024', 'Aluminium 7075'],
        summary:
          'Peak strength-to-weight alloys (up to 540+ MPa tensile in 7075-T6) engineered for machined structural components, tooling, and aerospace hardware.',
      },
    ],
    keyCharacteristics: [
      'Low density (2.66–2.81 g/cm³) enabling substantial weight reduction versus ferrous alloys',
      'Retains full impact toughness down to cryogenic LNG temperatures without brittle transition',
      'Wide temper control (-O annealed, -H strain hardened, -T solution heat-treated & aged) tailored per product form',
      'High thermal conductivity (117–222 W/m·K across grades) and non-sparking, non-magnetic properties',
    ],
    selectionConsiderations: [
      'Always specify BOTH alloy grade and temper (e.g., 6061-T651, 5083-H116, 5052-H32, 7075-T651) because mechanical properties depend critically on temper.',
      '2024 and 7075 have poor fusion weldability and lower marine corrosion resistance than 5052/5083/6061—use mechanical fastening and anodizing/priming where appropriate.',
      'Avoid sustained exposure of high-Mg 5083 (> 3.5% Mg) above ~65 °C to prevent sensitization.',
    ],
    governingStandards: [
      { code: 'ASTM B209 / ASTM B928 / EN 485-2', organization: 'ASTM / CEN', category: 'product', title: 'Wrought Aluminum Sheet, Plate & Marine-Grade 5xxx Plate Specifications' },
      { code: 'ASTM B221 / B211 / B241 / B210 / EN 755-2', organization: 'ASTM / CEN', category: 'product', title: 'Extruded & Cold-Finished Bars, Seamless Pipe/Tube, and Structural Profiles' },
      { code: 'ASTM B361 / ASTM B247 / ASTM B308', organization: 'ASTM', category: 'product', title: 'Wrought Welding Fittings, Forged Flanges, and Standard Structural Shapes' },
      { code: 'EN 573-3 / ANSI H35.2 / ASTM B557 / ASTM G66–G67', organization: 'CEN / ANSI / ASTM', category: 'testing', title: 'Chemical Composition, Mill Tolerances, Tensile Testing & Marine Exfoliation Testing' },
    ],
    typicalSurfaceFinishes: [
      'Standard Mill Finish (sheet, plate, extrusions)',
      'PVC Protective Film for clean sheet/plate fabrication',
      'Clear, Architectural, or Hard Anodizing & Brushed Finish (coordinated on enquiry)',
    ],
    inspectionAndDocumentation: [
      'EN 10204 3.1 Mill Test Certificate certifying alloy chemistry, temper, tensile/yield/elongation, and lot traceability',
      'ASTM G66 (ASSET) and ASTM G67 (NAMLT) marine corrosion test certificates for 5083-H116/H321 where ordered',
    ],
    faqs: [
      {
        id: 'mat-al-1',
        question: 'How do Aluminium 6061, 6082, and 6063 compare?',
        answer:
          '6061-T6 and 6082-T6 are medium-to-high strength structural alloys (6082 is the primary European EN AW-6082 counterpart with higher Mn for fine grain control), whereas 6063-T5/T6 is lower in strength but extrudes easily into intricate thin-walled profiles with a superior decorative anodizing finish.',
      },
      {
        id: 'mat-al-2',
        question: 'Why must I specify the temper (such as T6, H32, or H116) when requesting an aluminium quote?',
        answer:
          'Aluminium mechanical properties change dramatically by temper—for example, 6061-O has a maximum tensile strength around 125 MPa while 6061-T6 requires at least 290 MPa in ASTM B209 plate. Specifying alloy, temper, and governing standard (ASTM vs EN) ensures exact supply alignment.',
      },
    ],
  },

  brass: {
    materialId: 'brass',
    technicalOverview:
      'Industrial copper-zinc brass alloys provide a combination of rapid CNC machinability (C36000), deep-drawing cold formability (C26000), and tin-stabilized seawater corrosion resistance (C46400 Naval Brass), paired with non-sparking safety and attractive thermal conductivity.',
    metallurgicalFamilies: [
      {
        name: 'Alpha Cold-Forming Brass',
        grades: ['Brass C26000'],
        summary: '70/30 Cartridge Brass offering peak ductility and deep-drawing capability in sheet, coil, tube, and circles.',
      },
      {
        name: 'Leaded Free-Machining & Marine Naval Brass',
        grades: ['Brass C36000', 'Brass C46400'],
        summary: 'C36000 sets the 100% CNC machinability benchmark for bar-stock fittings and fasteners; C46400 adds 0.5–1.0% tin for marine shafts, valve stems, and condenser tube sheets.',
      },
    ],
    keyCharacteristics: [
      'Non-sparking, non-magnetic copper-zinc alloy family with good thermal conductivity (115–120 W/m·K)',
      'Distinct grade specialization: formability (C26000), high-speed turning (C36000), and marine dezincification resistance (C46400)',
      'Strengthened by cold working (-H tempers) rather than heat treatment',
    ],
    selectionConsiderations: [
      'Avoid using leaded C36000 where potable-water lead-free regulations apply or in stagnant seawater where dezincification occurs.',
      'Stress-relief annealing after cold forming helps prevent ammonia-induced stress-corrosion cracking ("season cracking").',
    ],
    governingStandards: [
      { code: 'ASTM B36 / B135 / B134', organization: 'ASTM', category: 'product', title: 'Cartridge Brass (C26000) Plate/Sheet/Strip, Seamless Tube, and Wire' },
      { code: 'ASTM B16 / ASTM B21 / ASTM B171 / B283', organization: 'ASTM', category: 'product', title: 'Free-Cutting Brass Rod (B16), Naval Brass Rod (B21), Condenser Plate (B171), and Forgings (B283)' },
      { code: 'ASTM B248 / B249 / B251 / EN 1652 / EN 12164', organization: 'ASTM / CEN', category: 'dimensional', title: 'Wrought Copper-Alloy General Dimensional Requirements & European Equivalents' },
    ],
    typicalSurfaceFinishes: ['Mill Finish', 'Bright Cold-Drawn / Pickled', 'Polished (enquiry-based)'],
    inspectionAndDocumentation: [
      'EN 10204 3.1 Mill Test Certificate with Cu/Zn/Pb/Sn heat analysis, temper, tensile, and hardness results',
      'Dimensional tolerance check (OD, A/F hex, gauge) and visual inspection',
    ],
    faqs: [
      {
        id: 'mat-br-1',
        question: 'Which brass grade should be selected for CNC-machined fittings vs. seawater shafts?',
        answer:
          'Brass C36000 (Free-Cutting Brass, ASTM B16) is the standard choice for high-speed CNC-turned fittings, couplings, and fasteners in non-marine industrial service. For marine shafts, valve stems, and saltwater condenser tube sheets, Brass C46400 (Naval Brass, ASTM B21/B171) is preferred due to its 0.5–1.0% tin addition inhibiting dezincification.',
      },
    ],
  },

  copper: {
    materialId: 'copper',
    technicalOverview:
      'Industrial unalloyed coppers provide premier electrical and thermal conductivity, antimicrobial properties, and ease of forming and joining. Selecting the right copper grade depends critically on oxygen and phosphorus content: ETP Copper (C11000) for general electrical busbars, DHP Copper (C12200) for brazed/welded HVAC and plumbing tubes, and OFE Copper (C10100) for high-vacuum electronics.',
    metallurgicalFamilies: [
      {
        name: 'High-Conductivity Electrical Coppers',
        grades: ['Copper C11000', 'Copper C10100'],
        summary: 'C11000 (≥ 100% IACS) serves power switchgear and busbars; ultra-pure C10100 (≥ 99.99% Cu, ≥ 101% IACS, ≤ 5 ppm O₂) serves high-vacuum electronics and cryogenics.',
      },
      {
        name: 'Phosphorus-Deoxidized Thermal & Tubing Copper',
        grades: ['Copper C12200'],
        summary: 'Deoxidized with 0.015–0.040% phosphorus to prevent hydrogen embrittlement during torch brazing and welding of pipes, tubes, and heat exchangers.',
      },
    ],
    keyCharacteristics: [
      'Exceptional electrical conductivity (85% IACS for C12200; ≥ 100–101% IACS for C11000/C10100)',
      'Very high thermal conductivity (339–391 W/m·K) for busbars, heat exchangers, and induction coils',
      'High ductility and cold formability in annealed (O60) tempers; work-hardenable to H02/H04/H80 tempers',
    ],
    selectionConsiderations: [
      'Never expose ETP Copper (C11000) above ~370 °C in hydrogen-containing reducing atmospheres (hydrogen embrittlement)—specify C12200 for brazed/welded tubing or C10100 for vacuum/reducing thermal service.',
      'Confirm required temper (Soft O60 vs Half-Hard H02 vs Hard H04/H80) and % IACS conductivity certification on electrical orders.',
    ],
    governingStandards: [
      { code: 'ASTM B187 / ASTM B152 / ASTM B170', organization: 'ASTM', category: 'product', title: 'Copper Bus Bar/Rod (B187), Sheet/Plate/Strip (B152), and OFE Refinery Chemistry (B170)' },
      { code: 'ASTM B75 / B88 / B42 / B280 / ASME B16.22', organization: 'ASTM / ASME', category: 'product', title: 'Seamless Copper Pipe, Water/ACR Tubes, and Solder-Joint Pressure Fittings' },
      { code: 'ASTM B193 / ASTM B577 / EN 1057 / EN 13601', organization: 'ASTM / CEN', category: 'testing', title: 'Electrical Conductivity (% IACS), Cuprous Oxide Testing & European Copper Standards' },
    ],
    typicalSurfaceFinishes: ['Bright Annealed', 'Mill Rolled / Cold-Drawn', 'Cleaned & Capped (ACR tubing)', 'Tin-Plated Busbars (enquiry-based)'],
    inspectionAndDocumentation: [
      'EN 10204 3.1 Mill Test Certificate with Cu purity, O₂/P analysis, temper, mechanicals, and % IACS conductivity where specified',
      'Eddy current / hydrostatic leak testing on tubes and ASTM B577 hydrogen embrittlement test on C10100 when ordered',
    ],
    faqs: [
      {
        id: 'mat-cu-1',
        question: 'Why is Copper C12200 preferred over C11000 for brazed HVAC and plumbing tubes?',
        answer:
          'C11000 (ETP Copper) contains ~0.04% residual oxygen, which reacts with hydrogen during torch brazing or welding above ~370 °C to form internal steam blisters (hydrogen embrittlement). C12200 (DHP Copper) is deoxidized with phosphorus (0.015–0.040% P), eliminating oxygen and ensuring sound brazed/welded joints.',
      },
    ],
  },

  'nickel-alloys': {
    materialId: 'nickel-alloys',
    technicalOverview:
      'Commercially pure wrought Nickel 200 (UNS N02200) and low-carbon Nickel 201 (UNS N02201) combine ≥ 99.0% nickel purity with outstanding resistance to caustic alkalis, neutral salts, dry halogens, and food/synthetic-fiber processing, while providing high thermal conductivity (~70–79 W/m·K) and ferromagnetic properties.',
    metallurgicalFamilies: [
      {
        name: 'Commercially Pure Wrought Nickel (≥ 99.0% Ni)',
        grades: ['Nickel 200', 'Nickel 201'],
        summary: 'Nickel 200 serves temperatures below 315 °C; Nickel 201 restricts carbon to ≤ 0.02% for continuous high-temperature caustic and thermal service above 315 °C.',
      },
    ],
    keyCharacteristics: [
      'Exceptional resistance to caustic soda (NaOH) and potassium hydroxide across wide concentration and temperature ranges',
      'High thermal and electrical conductivity relative to alloyed nickel superalloys',
      'Good mechanical properties and ductility across cryogenic and moderate-temperature ranges',
    ],
    selectionConsiderations: [
      'Use Nickel 201 (C ≤ 0.02%)—not Nickel 200 (C ≤ 0.15%)—for any continuous operating temperature above 315 °C (600 °F) to prevent intergranular graphitization.',
      'Avoid oxidizing acid media (e.g., nitric acid) and sulfidizing high-temperature gases without chromium-bearing alloys.',
    ],
    governingStandards: [
      { code: 'ASTM B160 / B161 / B162 / B163', organization: 'ASTM / ASME', category: 'product', title: 'Wrought Nickel Rod/Bar (B160), Seamless Pipe/Tube (B161/B163), and Plate/Sheet (B162)' },
      { code: 'ASTM B725 / B730 / B366 / B564', organization: 'ASTM / ASME', category: 'product', title: 'Welded Pipe/Tube, Wrought Fittings (B366), and Forged Flanges (B564)' },
      { code: 'ASME B36.19M / B16.9 / B16.5 / DIN 17740', organization: 'ASME / DIN', category: 'dimensional', title: 'Piping Dimensions & German Material Norms (2.4066 / 2.4068)' },
    ],
    typicalSurfaceFinishes: ['Annealed & Pickled / Descaled', 'Cold-Rolled 2B / Bright Annealed (light gauges)', 'Peeled / Cold-Drawn (bars)'],
    inspectionAndDocumentation: ['EN 10204 3.1 MTC with verified carbon ceiling (critical for 200 vs 201)', 'PMI, hydrostatic/eddy-current testing, and TPI on request'],
    faqs: [
      {
        id: 'mat-ni-1',
        question: 'When is Nickel 201 mandatory instead of Nickel 200?',
        answer:
          'Whenever continuous operating temperatures exceed 315 °C (600 °F), Nickel 201 (UNS N02201, carbon ≤ 0.02%) is specified instead of Nickel 200 (carbon ≤ 0.15%) because higher carbon levels can precipitate as brittle intergranular graphite over time.',
      },
    ],
  },

  inconel: {
    materialId: 'inconel',
    technicalOverview:
      'Inconel nickel-chromium superalloys (600, 625, and 718) are engineered for extreme temperature stability, oxidation resistance, chloride stress-corrosion immunity, and high structural strength across offshore oil & gas, marine, chemical processing, gas turbine, and aerospace industries.',
    metallurgicalFamilies: [
      {
        name: 'Solid-Solution Ni-Cr & Ni-Cr-Mo-Nb Superalloys',
        grades: ['Inconel 600', 'Inconel 625'],
        summary: 'Inconel 600 excels in high-temperature oxidation and caustic/alkaline environments; Inconel 625 adds 8–10% Mo and 3.15–4.15% Nb for seawater pitting immunity and high as-annealed strength.',
      },
      {
        name: 'Precipitation-Hardening Superalloy',
        grades: ['Inconel 718'],
        summary: 'Age-hardenable Ni-Cr-Fe-Nb-Mo superalloy achieving ≥ 1034 MPa yield strength and high creep-rupture performance up to ~650–700 °C.',
      },
    ],
    keyCharacteristics: [
      'High nickel matrix provides strong resistance to chloride-ion stress-corrosion cracking',
      'Retains structural strength and oxidation resistance well beyond stainless steel temperature limits',
      'Broad alloy coverage from solid-solution corrosion service (600/625) to ultra-high-strength precipitation-hardened hardware (718)',
    ],
    selectionConsiderations: [
      'Specify Grade 1 (Annealed, highest tensile/yield) vs. Grade 2 (Solution Annealed, highest creep rupture > 600 °C) when ordering Inconel 625.',
      'For Inconel 718 oilfield sour-gas components, confirm API 6A718 / NACE MR0175 heat-treatment and hardness ceilings (≤ 40 HRC) vs. aerospace AMS 5662/5663.',
    ],
    governingStandards: [
      { code: 'ASTM B166 / B167 / B168 (Alloy 600)', organization: 'ASTM / ASME', category: 'product', title: 'Inconel 600 Bar, Seamless Pipe/Tube, and Plate/Sheet' },
      { code: 'ASTM B443 / B444 / B446 / B705 / B704 (Alloy 625)', organization: 'ASTM / ASME', category: 'product', title: 'Inconel 625 Plate/Sheet, Seamless/Welded Pipe & Tube, and Bar' },
      { code: 'ASTM B637 / B670 / B983 (Alloy 718)', organization: 'ASTM / ASME', category: 'product', title: 'Inconel 718 Precipitation-Hardening Bars/Forgings, Plate/Sheet, and Seamless Pipe/Tube' },
      { code: 'ASTM B366 / B564 / ASME B36.19M / B16.5', organization: 'ASTM / ASME', category: 'dimensional', title: 'Wrought Nickel Fittings, Forged Flanges & Piping Dimensions' },
    ],
    typicalSurfaceFinishes: ['Annealed & Pickled / Descaled', 'Solution-Treated & Aged (718)', 'Rough-Turned / Peeled / Centerless Ground (bars)'],
    inspectionAndDocumentation: ['EN 10204 3.1 / 3.2 MTC with heat chemistry, heat-treatment records, and mechanical test results', 'PMI, ultrasonic inspection (ASTM A388 / AMS 2631), and ASTM G48 pitting tests (625) on order'],
    faqs: [
      {
        id: 'mat-inc-1',
        question: 'How should buyers choose between Inconel 600, 625, and 718?',
        answer:
          'Choose Inconel 600 for high-temperature oxidation/carburizing furnace hardware and alkaline/chloride-SCC environments; Inconel 625 where severe seawater/acidic-chloride pitting resistance and weldability without post-weld aging are critical; and Inconel 718 when ultra-high precipitation-hardened yield strength (≥ 1034 MPa) and creep resistance up to ~650–700 °C are required.',
      },
    ],
  },

  hastelloy: {
    materialId: 'hastelloy',
    technicalOverview:
      'Hastelloy nickel-molybdenum-chromium-tungsten alloys (C-276 and C-22) are benchmark chemical-process corrosion-resistant alloys engineered to survive severe reducing and oxidizing acid mixtures, wet halogens, hot contaminated mineral acids, and flue-gas desulfurization environments where stainless and duplex steels rapidly fail.',
    metallurgicalFamilies: [
      {
        name: 'Ni-Mo-Cr-W Corrosion-Resistant Superalloys',
        grades: ['Hastelloy C276', 'Hastelloy C22'],
        summary: 'C-276 (15–17% Mo, 14.5–16.5% Cr) leads in strong reducing/mixed acids; C-22 (20–22.5% Cr, 12.5–14.5% Mo) delivers superior resistance in oxidizing chloride and mixed oxidizing-reducing media.',
      },
    ],
    keyCharacteristics: [
      'Low carbon (≤ 0.010–0.015%) and low silicon (≤ 0.08%) resist grain-boundary carbide precipitation in as-welded equipment',
      'Exceptional resistance to localized pitting, crevice corrosion, and chloride stress-corrosion cracking',
      'Withstands wet chlorine gas, hypochlorite, ferric/cupric chlorides, and contaminated sulfuric/hydrochloric acid streams',
    ],
    selectionConsiderations: [
      'Select C-22 over C-276 when the chemical stream contains strong oxidizers (ferric ions, nitric acid + chlorides, wet chlorine) alongside halides.',
      'Work-hardens rapidly during cold forming and machining; use rigid tooling, positive feeds, and proper cooling.',
    ],
    governingStandards: [
      { code: 'ASTM B575 / ASTM B574', organization: 'ASTM / ASME', category: 'product', title: 'Ni-Cr-Mo Alloy Plate, Sheet, Strip (B575) and Rod/Bar (B574)' },
      { code: 'ASTM B622 / B619 / B626', organization: 'ASTM / ASME', category: 'product', title: 'Seamless Pipe/Tube (B622), Welded Pipe (B619), and Welded Tube (B626)' },
      { code: 'ASTM B366 / B564 / ASTM G28 / ASTM G48', organization: 'ASTM', category: 'testing', title: 'Wrought Fittings, Forged Flanges & Intergranular/Pitting Corrosion Tests' },
    ],
    typicalSurfaceFinishes: ['Solution Annealed, Rapidly Quenched & Pickled/Descaled', 'Cold-Rolled 2B (light sheets)', 'Turned / Ground (bars)'],
    inspectionAndDocumentation: ['EN 10204 3.1 MTC with heat chemistry, solution-annealing verification, and mechanical test reports', 'ASTM G28 Method A/B intergranular corrosion and PMI verification on enquiry'],
    faqs: [
      {
        id: 'mat-has-1',
        question: 'When is Hastelloy C-22 preferred over Hastelloy C-276?',
        answer:
          'Hastelloy C-22 contains higher chromium (20.0–22.5% vs 14.5–16.5% in C-276), giving it greater resistance to oxidizing aqueous environments (such as oxidizing chlorides, nitric-acid mixtures, and wet chlorine) and an even higher critical crevice-corrosion threshold, while C-276 remains an industry workhorse for strongly reducing acids like hydrochloric and sulfuric acid.',
      },
    ],
  },

  monel: {
    materialId: 'monel',
    technicalOverview:
      'Monel nickel-copper alloys (Monel 400 and precipitation-hardenable Monel K-500) offer proven durability in rapidly flowing seawater, marine splash zones, hydrofluoric acid alkylation units, and sour oilfield hardware.',
    metallurgicalFamilies: [
      {
        name: 'Solid-Solution & Age-Hardenable Ni-Cu Alloys',
        grades: ['Monel 400', 'Monel K500'],
        summary: 'Monel 400 provides ductile corrosion resistance across piping, plate, and vessels; Monel K-500 adds Al and Ti for precipitation hardening to ≥ 690 MPa yield strength in shafts, fasteners, and subsea collars.',
      },
    ],
    keyCharacteristics: [
      'Outstanding resistance to flowing seawater, brackish water, and deaerated hydrofluoric acid across broad temperatures',
      'Retains toughness and impact strength down to sub-zero cryogenic temperatures',
      'Monel K-500 combines Monel 400 corrosion resistance with ~3× the yield strength and non-magnetic permeability',
    ],
    selectionConsiderations: [
      'Avoid strongly oxidizing acids (nitric acid, nitrous acid) and ferric-salt solutions with nickel-copper alloys.',
      'For subsea Monel K-500 under cathodic protection, carefully evaluate hydrogen embrittlement controls and NACE MR0175 hardness limits (≤ 35 HRC).',
    ],
    governingStandards: [
      { code: 'ASTM B127 / B164 / B165 / B163 (Monel 400)', organization: 'ASTM / ASME', category: 'product', title: 'Nickel-Copper Alloy Plate/Sheet, Bar, and Seamless Pipe/Tube' },
      { code: 'ASTM B865 / BS 3072–3074 NA18 (Monel K-500)', organization: 'ASTM / BSI', category: 'product', title: 'Precipitation-Hardening Ni-Cu-Al Bar/Forgings (B865) and Plate/Pipe (BS NA18)' },
      { code: 'ASTM B366 / B564 / ASME B36.19M / B16.5', organization: 'ASTM / ASME', category: 'dimensional', title: 'Wrought Fittings, Forged Flanges & Piping Dimensions' },
    ],
    typicalSurfaceFinishes: ['Annealed & Pickled / Descaled (400)', 'Age-Hardened Peeled / Turned / Ground (K-500 bars)'],
    inspectionAndDocumentation: ['EN 10204 3.1 MTC with chemistry, heat-treatment/aging cycle records, and mechanical/hardness reports', 'PMI, ultrasonic bar inspection, and NACE hardness verification on order'],
    faqs: [
      {
        id: 'mat-mon-1',
        question: 'Why are ASTM standards different for Monel K-500 bars versus plates or pipes?',
        answer:
          'ASTM B865 specifically covers UNS N05500 (Monel K-500) in bar, rod, wire, and forging forms. Because ASTM does not publish a dedicated plate or seamless pipe specification for N05500 equivalent to Monel 400 (B127/B165), Monel K-500 plate and pipe are typically specified to BS 3072 NA18, BS 3074 NA18, DIN 17750/17751, or QQ-N-286.',
      },
    ],
  },

  incoloy: {
    materialId: 'incoloy',
    technicalOverview:
      'Incoloy nickel-iron-chromium alloys balance nickel content (30–46%) with chromium and iron to bridge austenitic stainless steels and high-nickel superalloys—serving elevated-temperature furnace/reformer service (Incoloy 800) and sulfuric/phosphoric acid & sour-gas corrosion service (Incoloy 825).',
    metallurgicalFamilies: [
      {
        name: 'High-Temperature & Acid-Resistant Ni-Fe-Cr Alloys',
        grades: ['Incoloy 800', 'Incoloy 825'],
        summary: 'Incoloy 800 resists high-temperature oxidation and carburization without sigma-phase embrittlement; Incoloy 825 adds Mo, Cu, and Ti for sulfuric/phosphoric acid and sour oilfield resistance.',
      },
    ],
    keyCharacteristics: [
      'High nickel content provides strong resistance to chloride stress-corrosion cracking',
      'Incoloy 800 maintains microstructural stability during extended thermal exposure up to ~815 °C',
      'Incoloy 825 offers economic chemical resistance in sulfuric, phosphoric, and organic acids plus sour gas',
    ],
    selectionConsiderations: [
      'Do not interchange Incoloy 800 (high-temperature thermal alloy) and Incoloy 825 (aqueous acid corrosion alloy)—their chemistries and service envelopes are fundamentally different.',
      'For high-temperature ASME creep-rupture service above 600 °C, specify whether Incoloy 800H/800HT (N08810/N08811) is required.',
    ],
    governingStandards: [
      { code: 'ASTM B407 / B408 / B409 / B514 / B515 (Alloy 800)', organization: 'ASTM / ASME', category: 'product', title: 'Incoloy 800 Seamless/Welded Pipe & Tube, Bar, and Plate/Sheet' },
      { code: 'ASTM B423 / B424 / B425 / B705 / B704 (Alloy 825)', organization: 'ASTM / ASME', category: 'product', title: 'Incoloy 825 Seamless/Welded Pipe & Tube, Plate/Sheet, and Bar' },
      { code: 'ASTM B366 / B564 / ASME B36.19M / B16.5', organization: 'ASTM / ASME', category: 'dimensional', title: 'Wrought Fittings, Forged Flanges & Piping Dimensions' },
    ],
    typicalSurfaceFinishes: ['Annealed & Pickled / Descaled', 'Bright Annealed (light tubing on enquiry)', 'Peeled / Ground (bars)'],
    inspectionAndDocumentation: ['EN 10204 3.1 MTC with verified heat chemistry and mechanical tests', 'ASTM A262 Practice C / ASTM G28 sensitization testing (825) and PMI on enquiry'],
    faqs: [
      {
        id: 'mat-incl-1',
        question: 'What is the core selection difference between Incoloy 800 and Incoloy 825?',
        answer:
          'Incoloy 800 (30–35% Ni, 19–23% Cr, bal Fe) is designed for high-temperature heat-exchanger, reformer, and furnace oxidation/carburization resistance, whereas Incoloy 825 (38–46% Ni, 2.5–3.5% Mo, 1.5–3.0% Cu, Ti-stabilized) is formulated specifically for severe aqueous corrosion in sulfuric/phosphoric acids and sour-gas production.',
      },
    ],
  },

  titanium: {
    materialId: 'titanium',
    technicalOverview:
      'Industrial titanium grades deliver ~45% lower density than steel (4.43–4.51 g/cm³) paired with a dense, self-healing titanium-dioxide (TiO₂) passive layer that resists seawater, wet chlorine, and oxidizing chemicals across heat exchangers, desalination plants, chemical reactors, marine components, and high-strength aerospace/offshore hardware.',
    metallurgicalFamilies: [
      {
        name: 'Commercially Pure Alpha Titanium',
        grades: ['Titanium Grade 2'],
        summary: 'Unalloyed CP Grade 2 (UNS R50400) balances moderate strength (≥ 345 MPa TS), high ductility (≥ 20%), weldability, and exceptional seawater/oxidizing-chemical corrosion resistance.',
      },
      {
        name: 'Alpha-Beta High-Strength Titanium Alloy',
        grades: ['Titanium Grade 5'],
        summary: 'Ti-6Al-4V (UNS R56400) delivers ≥ 895 MPa tensile strength and ≥ 828 MPa yield strength at 4.43 g/cm³ density for high-load aerospace, motorsport, subsea, and industrial rotating parts.',
      },
    ],
    keyCharacteristics: [
      'Low density (4.43–4.51 g/cm³) with outstanding strength-to-weight ratio (especially Grade 5)',
      'Virtually immune to ambient seawater pitting, crevice attack, and marine biofouling erosion',
      'Low thermal expansion (8.6 μm/m·K) and non-magnetic response',
      'Requires inert-gas (argon) shielding on both weld face and root to prevent oxygen/nitrogen embrittlement',
    ],
    selectionConsiderations: [
      'Never use titanium in anhydrous (dry) chlorine gas (ignition risk) or hydrofluoric acid (rapid dissolution).',
      'Grade 2 is the workhorse for welded heat-exchanger tubing, piping, and chemical vessels; Grade 5 (Ti-6Al-4V) is selected where high mechanical strength is paramount.',
    ],
    governingStandards: [
      { code: 'ASTM B265 / ASTM B348 / ASTM B381', organization: 'ASTM / ASME', category: 'product', title: 'Titanium Strip/Sheet/Plate (B265), Bars/Billets (B348), and Forgings/Flanges/Rings (B381)' },
      { code: 'ASTM B338 / ASTM B861 / ASTM B862 / ASTM B363 / B863', organization: 'ASTM / ASME', category: 'product', title: 'Condenser Tubes (B338), Seamless/Welded Pipe (B861/B862), Welding Fittings (B363), and Wire (B863)' },
      { code: 'ASME B36.19M / B16.5 / DIN 17850–17851', organization: 'ASME / DIN', category: 'dimensional', title: 'Piping Dimensions & European Material Designations (3.7035 / 3.7165)' },
    ],
    typicalSurfaceFinishes: ['Annealed, Descaled & Pickled (plates, sheets, pipes)', 'Centerless Ground / Peeled (bars)', 'Proof-Machined (forged rings & flanges)'],
    inspectionAndDocumentation: ['EN 10204 3.1 MTC with interstitial gas analysis (O, N, H, C), chemistry, and tensile properties', 'Ultrasonic examination (AMS 2631 / ASTM B348) and eddy-current/hydrostatic tube testing on order'],
    faqs: [
      {
        id: 'mat-ti-1',
        question: 'When should I choose Titanium Grade 2 versus Titanium Grade 5 (Ti-6Al-4V)?',
        answer:
          'Choose Titanium Grade 2 (CP Titanium) for seawater condensers, desalination heat exchangers, chemical process piping, and welded tanks where corrosion resistance, cold formability, and cost efficiency are primary. Choose Titanium Grade 5 (Ti-6Al-4V) when high structural strength (≥ 895 MPa tensile / ≥ 828 MPa yield) and high strength-to-weight ratio are required.',
      },
    ],
  },
}
