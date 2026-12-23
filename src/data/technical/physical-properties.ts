/**
 * Global Metal Hub — Centralised Physical & Technical Properties Database
 *
 * Verified room-temperature and elevated-temperature reference physical
 * properties (density, melting range, thermal conductivity, electrical
 * resistivity, elastic modulus, thermal expansion) plus corrosion and
 * temperature notes for all 50 catalogued grades.
 *
 * Values are clearly designated as typical/indicative engineering reference
 * data sourced from ASM Handbooks, ASTM reference notes, Aluminum Association,
 * Copper Development Association (CDA), Outokumpu/Alleima, Haynes, and Special
 * Metals datasheets.
 */

import type { GradePhysicalProperties } from '../../types/technical.ts'

function stdPhys(opts: {
  gradeId: string
  sourceReference: string
  density: string
  melting: string
  kVal: string
  kCond?: string
  resistivity: string
  modulus: string
  cte: string
  cteCond?: string
  corrosionNotes: string
  temperatureNotes: string
  extraProps?: { key: string; label: string; value: string; unit: string; condition?: string; notes?: string }[]
}): GradePhysicalProperties {
  return {
    gradeId: opts.gradeId,
    status: 'verified',
    sourceReference: opts.sourceReference,
    basisNote:
      'Typical engineering reference values for annealed/standard condition at ambient temperature (~20 °C) unless another temperature is stated. Indicative reference only—not guaranteed acceptance limits.',
    corrosionNotes: opts.corrosionNotes,
    temperatureNotes: opts.temperatureNotes,
    properties: [
      { key: 'density', label: 'Density', value: opts.density, unit: 'g/cm³', condition: 'at 20 °C' },
      { key: 'melting_range', label: 'Melting Range', value: opts.melting, unit: '°C' },
      { key: 'thermal_conductivity', label: 'Thermal Conductivity', value: opts.kVal, unit: 'W/m·K', condition: opts.kCond ?? 'at 100 °C' },
      { key: 'electrical_resistivity', label: 'Electrical Resistivity', value: opts.resistivity, unit: 'μΩ·m', condition: 'at 20 °C' },
      { key: 'elastic_modulus', label: 'Modulus of Elasticity', value: opts.modulus, unit: 'GPa', condition: 'at 20 °C' },
      { key: 'thermal_expansion', label: 'Coefficient of Thermal Expansion', value: opts.cte, unit: 'μm/m·K', condition: opts.cteCond ?? '0 – 100 °C' },
      ...(opts.extraProps ?? []),
    ],
  }
}

export const PHYSICAL_PROPERTIES: Readonly<
  Record<string, GradePhysicalProperties>
> = {
  /* ========================================================================
     1. STAINLESS STEEL (10 Grades)
     ======================================================================== */
  'ss-304': stdPhys({
    gradeId: 'ss-304',
    sourceReference: 'ASM Handbook Vol. 1 & ASTM A240 / Outokumpu Stainless Steel Data',
    density: '7.93',
    melting: '1400 – 1450',
    kVal: '16.2',
    resistivity: '0.72',
    modulus: '193',
    cte: '17.2',
    corrosionNotes:
      'Good general corrosion resistance in atmospheric, freshwater, and mild food/chemical media; susceptible to pitting and crevice corrosion in warm chloride-bearing solutions and stress-corrosion cracking above ~60 °C in chloride service.',
    temperatureNotes:
      'Intermittent oxidation resistance in air up to ~870 °C and continuous service up to ~925 °C; continuous exposure between 425–860 °C can cause carbide precipitation (sensitization) if subsequently exposed to aqueous corrosives.',
  }),

  'ss-304l': stdPhys({
    gradeId: 'ss-304l',
    sourceReference: 'ASM Handbook Vol. 1 & Outokumpu Austenitic Datasheet (EN 1.4307 / UNS S30403)',
    density: '7.93',
    melting: '1400 – 1450',
    kVal: '16.2',
    resistivity: '0.72',
    modulus: '193',
    cte: '17.2',
    corrosionNotes:
      'Comparable general corrosion resistance to SS 304 with markedly improved resistance to intergranular corrosion in as-welded heavy sections due to ≤ 0.030% carbon.',
    temperatureNotes:
      'Retains toughness down to cryogenic temperatures; ASME Boiler & Pressure Vessel Code typically limits 304L structural design temperature to ~425 °C due to lower creep strength than 304/304H.',
  }),

  'ss-316': stdPhys({
    gradeId: 'ss-316',
    sourceReference: 'ASM Handbook Vol. 1 & Outokumpu Stainless Steel Data (UNS S31600)',
    density: '8.00',
    melting: '1375 – 1400',
    kVal: '16.3',
    resistivity: '0.75',
    modulus: '193',
    cte: '16.0',
    corrosionNotes:
      '2–3% molybdenum substantially improves pitting and crevice corrosion resistance in marine atmospheres and chloride-containing chemical streams relative to 304; warm concentrated chlorides can still induce localized attack.',
    temperatureNotes:
      'Good oxidation resistance in intermittent air service to ~870 °C and continuous service to ~925 °C; avoid prolonged exposure in 425–860 °C when subsequent aqueous corrosion resistance is required.',
  }),

  'ss-316l': stdPhys({
    gradeId: 'ss-316l',
    sourceReference: 'ASM Handbook Vol. 1 & Outokumpu Stainless Steel Data (UNS S31603)',
    density: '8.00',
    melting: '1375 – 1400',
    kVal: '16.3',
    resistivity: '0.75',
    modulus: '193',
    cte: '16.0',
    corrosionNotes:
      'Combines molybdenum-enhanced chloride pitting resistance with ≤ 0.030% carbon to prevent weld heat-affected zone sensitization in heavy-wall piping, pharmaceutical skids, and marine assemblies.',
    temperatureNotes:
      'Performs reliably from cryogenic temperatures up to ~450 °C in pressure-retaining ASME designs; retains non-magnetic austenitic structure in annealed condition.',
  }),

  'ss-321': stdPhys({
    gradeId: 'ss-321',
    sourceReference: 'ASM Handbook Vol. 1 & Alleima / Outokumpu Datasheet (UNS S32100)',
    density: '7.90',
    melting: '1398 – 1446',
    kVal: '16.1',
    resistivity: '0.72',
    modulus: '193',
    cte: '16.6',
    corrosionNotes:
      'Titanium stabilization prevents chromium carbide precipitation and intergranular corrosion after welding or service within 425–850 °C; general chloride pitting resistance is similar to 304.',
    temperatureNotes:
      'Widely selected for elevated-temperature exhaust, thermal oxidizer, and refinery piping operating between 425–850 °C where unstabilized 304 would sensitize.',
  }),

  'ss-347': stdPhys({
    gradeId: 'ss-347',
    sourceReference: 'ASM Handbook Vol. 1 & Outokumpu Datasheet (UNS S34700)',
    density: '7.96',
    melting: '1400 – 1425',
    kVal: '16.1',
    resistivity: '0.73',
    modulus: '193',
    cte: '16.6',
    corrosionNotes:
      'Niobium stabilization inhibits chromium carbide formation and offers slightly better resistance in strongly oxidizing aqueous environments than titanium-stabilized 321.',
    temperatureNotes:
      'Engineered for continuous elevated-temperature service up to ~800–850 °C with higher creep and stress-rupture strength than 304L in thermal cycling environments.',
  }),

  'ss-310s': stdPhys({
    gradeId: 'ss-310s',
    sourceReference: 'ASM Handbook Vol. 1 & Outokumpu High-Temperature Datasheet (UNS S31008)',
    density: '7.98',
    melting: '1350 – 1400',
    kVal: '14.2',
    resistivity: '0.78',
    modulus: '200',
    cte: '15.9',
    corrosionNotes:
      'High chromium (24–26%) and nickel (19–22%) provide strong resistance to high-temperature oxidation and moderate carburizing atmospheres; prolonged exposure in 650–900 °C can form brittle sigma phase.',
    temperatureNotes:
      'Designed for high-temperature air oxidation service up to ~1050 °C (intermittent) and ~1100–1150 °C (continuous, depending on atmosphere); check sigma-phase exposure windows for cyclic equipment.',
  }),

  'ss-317l': stdPhys({
    gradeId: 'ss-317l',
    sourceReference: 'ASM Handbook Vol. 1 & Outokumpu Datasheet (UNS S31703)',
    density: '8.00',
    melting: '1375 – 1400',
    kVal: '14.6',
    resistivity: '0.79',
    modulus: '195',
    cte: '16.0',
    corrosionNotes:
      '3–4% molybdenum and 18–20% chromium elevate pitting and crevice corrosion resistance above 316L, particularly in flue-gas desulfurization scrubbers, acidic chlorides, and pulp-bleaching media.',
    temperatureNotes:
      'Low carbon (≤ 0.030%) prevents weld sensitization; suitable for general process temperatures up to ~450 °C depending on chemical environment.',
  }),

  'ss-904l': stdPhys({
    gradeId: 'ss-904l',
    sourceReference: 'Alleima / Outokumpu Super-Austenitic Datasheet (UNS N08904 / EN 1.4539)',
    density: '8.00',
    melting: '1300 – 1400',
    kVal: '12.0',
    resistivity: '0.95',
    modulus: '195',
    cte: '15.8',
    corrosionNotes:
      'High nickel (23–28%), molybdenum (4–5%), and copper (1–2%) deliver strong resistance to dilute sulfuric acid, phosphoric acid, chloride pitting, and chloride stress-corrosion cracking compared with 316L.',
    temperatureNotes:
      'Maintains a fully austenitic, non-magnetic microstructure down to cryogenic temperatures; avoid extended service above ~400 °C where intermetallic precipitation can occur.',
  }),

  'ss-254-smo': stdPhys({
    gradeId: 'ss-254-smo',
    sourceReference: 'Outokumpu 254 SMO & Alleima 6Mo Datasheet (UNS S31254 / EN 1.4547)',
    density: '8.00',
    melting: '1325 – 1390',
    kVal: '13.5',
    resistivity: '0.85',
    modulus: '195',
    cte: '16.5',
    corrosionNotes:
      '6% Mo + 0.2% N super-austenitic chemistry (PREN ≥ 42 typical) provides very high critical pitting and crevice corrosion resistance in seawater, brackish water, and halide-rich chemical streams.',
    temperatureNotes:
      'Suitable for service from cryogenic temperatures up to ~400 °C; prolonged exposure between 600–1000 °C promotes intermetallic phase precipitation and must be avoided.',
  }),

  /* ========================================================================
     2. DUPLEX & 3. SUPER DUPLEX STEEL (4 Grades)
     ======================================================================== */
  'duplex-s31803': stdPhys({
    gradeId: 'duplex-s31803',
    sourceReference: 'Outokumpu Duplex 2205 & Alleima SAF 2205 Engineering Data (UNS S31803)',
    density: '7.80',
    melting: '1385 – 1445',
    kVal: '16.0',
    resistivity: '0.80',
    modulus: '200',
    cte: '13.5',
    corrosionNotes:
      'Balanced ~50/50 ferrite-austenite microstructure provides markedly higher resistance to chloride stress-corrosion cracking and pitting (PREN ~34+) than 316L stainless steel.',
    temperatureNotes:
      'Service temperature is typically restricted to −50 °C to +250–300 °C (ASME limit ~315 °C) due to 475 °C alpha-prime embrittlement above ~300 °C and ductile-to-brittle transition at sub-zero temperatures.',
  }),

  'duplex-s32205': stdPhys({
    gradeId: 'duplex-s32205',
    sourceReference: 'Outokumpu Duplex 2205 & Alleima SAF 2205 Engineering Data (UNS S32205)',
    density: '7.80',
    melting: '1385 – 1445',
    kVal: '16.0',
    resistivity: '0.80',
    modulus: '200',
    cte: '13.5',
    corrosionNotes:
      'Tighter Cr, Mo, and N minimums (PREN ≥ 35) than S31803 deliver consistent resistance to chloride pitting, crevice attack, and chloride stress-corrosion cracking in offshore and chemical process media.',
    temperatureNotes:
      'Lower thermal expansion (~13.5 μm/m·K) and higher thermal conductivity than 316L reduce thermal fatigue stresses in heat exchangers; operating window generally −50 °C to +250–300 °C.',
  }),

  'super-duplex-s32750': stdPhys({
    gradeId: 'super-duplex-s32750',
    sourceReference: 'Alleima SAF 2507 & Outokumpu 2507 Datasheet (UNS S32750 / EN 1.4410)',
    density: '7.80',
    melting: '1350 – 1410',
    kVal: '15.0',
    resistivity: '0.80',
    modulus: '200',
    cte: '13.0',
    corrosionNotes:
      '25% Cr, 4% Mo, and ~0.28% N super duplex chemistry (PREN ≥ 40) offers exceptional resistance to seawater pitting, crevice corrosion, and chloride stress-corrosion cracking.',
    temperatureNotes:
      'Maximum continuous service temperature is typically capped at ~250 °C (ASME ~315 °C) to avoid 475 °C embrittlement; low thermal expansion reduces thermal stress in tubular exchangers.',
  }),

  'super-duplex-s32760': stdPhys({
    gradeId: 'super-duplex-s32760',
    sourceReference: 'Rolled Alloys / Zeron 100 Engineering Datasheet (UNS S32760 / EN 1.4501)',
    density: '7.84',
    melting: '1350 – 1450',
    kVal: '14.2',
    resistivity: '0.85',
    modulus: '199',
    cte: '12.6',
    corrosionNotes:
      'Guaranteed PREN ≥ 40 with tungsten (0.5–1.0%) and copper (0.5–1.0%) additions enhancing resistance to both seawater chlorides and reducing mineral acids (such as sulfuric and hydrochloric mixtures).',
    temperatureNotes:
      'Typical service temperature range is −50 °C to +250 °C (avoid prolonged exposure above ~300 °C due to alpha-prime embrittlement and sigma-phase kinetics).',
  }),

  /* ========================================================================
     4. CARBON STEEL (4 Grades)
     ======================================================================== */
  'cs-a106-b': stdPhys({
    gradeId: 'cs-a106-b',
    sourceReference: 'ASME BPVC Section II Part D & ASM Handbook Vol. 1 (Carbon Steel K03006)',
    density: '7.85',
    melting: '1425 – 1540',
    kVal: '45.5',
    kCond: 'at 100 °C',
    resistivity: '0.18',
    modulus: '200',
    cte: '12.0',
    corrosionNotes:
      'Carbon steel does not form a passive stainless oxide film and is susceptible to atmospheric rusting and aqueous corrosion unless protected by coatings, linings, cathodic protection, or corrosion inhibitors.',
    temperatureNotes:
      'Engineered for elevated-temperature steam, refinery, and process piping (typically up to ~400–425 °C; prolonged exposure above ~425 °C can initiate graphitization of carbide phases).',
  }),

  'cs-api-5l-b': stdPhys({
    gradeId: 'cs-api-5l-b',
    sourceReference: 'ASME BPVC Section II Part D & Carbon Line Pipe Engineering Reference',
    density: '7.85',
    melting: '1425 – 1540',
    kVal: '46.0',
    kCond: 'at 100 °C',
    resistivity: '0.17',
    modulus: '205',
    cte: '11.8',
    corrosionNotes:
      'External protective coatings (e.g., 3LPE, FBE) and cathodic protection are routinely used for buried/subsea transmission lines; internal sour-gas (H₂S) service requires dedicated Annex H / NACE MR0175 qualification.',
    temperatureNotes:
      'Used across ambient and moderate-temperature hydrocarbon and water transmission pipelines; PSL2 specifies mandatory Charpy V-notch impact toughness for fracture-arrest control.',
  }),

  'cs-a516-70': stdPhys({
    gradeId: 'cs-a516-70',
    sourceReference: 'ASME BPVC Section II Part D & ASM Handbook Vol. 1 (UNS K02700)',
    density: '7.85',
    melting: '1425 – 1540',
    kVal: '45.0',
    kCond: 'at 100 °C',
    resistivity: '0.19',
    modulus: '200',
    cte: '11.9',
    corrosionNotes:
      'Requires appropriate corrosion allowance, paint/epoxy coating, or stainless/nickel cladding when handling corrosive process fluids; HIC-tested variants are specified for wet sour refinery service.',
    temperatureNotes:
      'Fine-grain killed steel practice provides improved notch toughness for moderate- and lower-temperature pressure vessels (down to approx. −46 °C when normalized and Charpy impact tested per order).',
  }),

  'cs-a36': stdPhys({
    gradeId: 'cs-a36',
    sourceReference: 'ASM Handbook Vol. 1 & AISC Steel Construction Reference (UNS K02600)',
    density: '7.85',
    melting: '1425 – 1538',
    kVal: '50.0',
    kCond: 'at 20 °C',
    resistivity: '0.15',
    modulus: '200',
    cte: '11.7',
    corrosionNotes:
      'Unprotected structural mild steel oxidizes in damp or marine atmospheres; hot-dip galvanizing, zinc-rich primers, or industrial epoxy coating systems are standard for exterior structures.',
    temperatureNotes:
      'Intended for ambient structural service in buildings, frames, platforms, and baseplates; structural yield strength decreases significantly above ~350–400 °C.',
  }),

  /* ========================================================================
     5. ALLOY STEEL (4 Grades)
     ======================================================================== */
  'as-p11': stdPhys({
    gradeId: 'as-p11',
    sourceReference: 'ASME BPVC Section II Part D (1.25Cr–0.5Mo, UNS K11597)',
    density: '7.85',
    melting: '1425 – 1525',
    kVal: '42.0',
    kCond: 'at 100 °C',
    resistivity: '0.24',
    modulus: '205',
    cte: '12.3',
    corrosionNotes:
      '1.25% chromium and 0.5% molybdenum provide better resistance to high-temperature steam oxidation and high-temperature hydrogen attack (Nelson curve) than plain carbon steel.',
    temperatureNotes:
      'Widely applied in power-plant superheater/reheater headers and refinery piping operating up to ~550–590 °C where creep resistance and oxidation scaling control are required.',
  }),

  'as-p22': stdPhys({
    gradeId: 'as-p22',
    sourceReference: 'ASME BPVC Section II Part D (2.25Cr–1Mo, UNS K21590)',
    density: '7.85',
    melting: '1425 – 1520',
    kVal: '37.0',
    kCond: 'at 100 °C',
    resistivity: '0.28',
    modulus: '205',
    cte: '12.1',
    corrosionNotes:
      '2.25% chromium and 1% molybdenum improve resistance to high-temperature hydrogen attack, sulfidation, and steam scaling relative to carbon steel and P11.',
    temperatureNotes:
      'Workhorse ferritic creep-resistant steel for elevated-temperature steam lines, hydrocrackers, and pressure equipment typically up to ~580–600 °C.',
  }),

  'as-4140': stdPhys({
    gradeId: 'as-4140',
    sourceReference: 'ASM Handbook Vol. 1 (AISI 4140 / UNS G41400)',
    density: '7.85',
    melting: '1416 – 1460',
    kVal: '42.6',
    kCond: 'at 100 °C',
    resistivity: '0.22',
    modulus: '205',
    cte: '12.2',
    corrosionNotes:
      'Low-alloy engineering steel without stainless passivity; requires oil film, phosphate, plating, nitride, or industrial coatings for corrosion protection in exposed service.',
    temperatureNotes:
      'Retains tempered mechanical properties up to its tempering temperature (commonly ~450–600 °C depending on target hardness); avoid service above the prior tempering temperature to prevent softening.',
  }),

  'as-4340': stdPhys({
    gradeId: 'as-4340',
    sourceReference: 'ASM Handbook Vol. 1 (AISI 4340 / UNS G43400)',
    density: '7.85',
    melting: '1427 – 1460',
    kVal: '44.5',
    kCond: 'at 20 °C',
    resistivity: '0.25',
    modulus: '205',
    cte: '12.3',
    corrosionNotes:
      'Requires surface coating, plating, or lubrication in corrosive environments; high-strength quenched and tempered conditions (> 32 HRC) require careful evaluation for hydrogen embrittlement.',
    temperatureNotes:
      'Nickel addition improves low-temperature impact toughness and deep-section hardenability compared to 4140; operating temperatures must stay below the selected tempering temperature.',
  }),

  /* ========================================================================
     6. ALUMINIUM (9 Grades)
     ======================================================================== */
  'al-1100': stdPhys({
    gradeId: 'al-1100',
    sourceReference: 'Aluminum Association Standards & Data / ASM Handbook Vol. 2 (AA 1100)',
    density: '2.71',
    melting: '643 – 657',
    kVal: '222',
    kCond: 'at 25 °C (O temper)',
    resistivity: '0.029',
    modulus: '69',
    cte: '23.6',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Excellent atmospheric, rural, industrial, and chemical corrosion resistance due to high purity (≥ 99.0% Al); forms a self-healing aluminium oxide barrier film.',
    temperatureNotes:
      'Non-heat-treatable; strength increases at cryogenic temperatures without brittle transition, while strain-hardened tempers soften progressively above ~150 °C.',
  }),

  'al-2024': stdPhys({
    gradeId: 'al-2024',
    sourceReference: 'Aluminum Association Standards & Data / ASM Handbook Vol. 2 (AA 2024-T3)',
    density: '2.78',
    melting: '502 – 638',
    kVal: '121',
    kCond: 'at 25 °C (T3 temper)',
    resistivity: '0.058',
    modulus: '73.1',
    cte: '23.2',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Higher copper content (3.8–4.9%) reduces general and marine corrosion resistance relative to 5xxx/6xxx alloys; commonly protected via anodizing, primers, or Alclad pure-aluminium cladding.',
    temperatureNotes:
      'Retains good fatigue strength and toughness at low and ambient temperatures; prolonged exposure above ~120–150 °C leads to over-aging and loss of temper strength.',
  }),

  'al-3003': stdPhys({
    gradeId: 'al-3003',
    sourceReference: 'Aluminum Association Standards & Data / ASM Handbook Vol. 2 (AA 3003-H14)',
    density: '2.73',
    melting: '643 – 654',
    kVal: '159',
    kCond: 'at 25 °C (H14 temper)',
    resistivity: '0.042',
    modulus: '69',
    cte: '23.2',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Very good atmospheric and general chemical corrosion resistance comparable to 1100, with ~20% higher mechanical strength from manganese addition.',
    temperatureNotes:
      'Non-heat-treatable; exhibits excellent cryogenic ductility and thermal conductivity suited for heat-transfer fins, cookware, and chemical vessels.',
  }),

  'al-5052': stdPhys({
    gradeId: 'al-5052',
    sourceReference: 'Aluminum Association Standards & Data / ASM Handbook Vol. 2 (AA 5052-H32)',
    density: '2.68',
    melting: '607 – 649',
    kVal: '138',
    kCond: 'at 25 °C',
    resistivity: '0.050',
    modulus: '70.3',
    cte: '23.8',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Very good resistance to saltwater, marine atmospheres, and industrial chemical environments; resistant to stress-corrosion cracking at 2.5% Mg level.',
    temperatureNotes:
      'Non-heat-treatable; maintains toughness down to cryogenic temperatures; strain-hardened H32 tempers soften when exposed above ~150 °C.',
  }),

  'al-5083': stdPhys({
    gradeId: 'al-5083',
    sourceReference: 'Aluminum Association Standards & Data / ASM Handbook Vol. 2 (AA 5083)',
    density: '2.66',
    melting: '574 – 638',
    kVal: '117',
    kCond: 'at 25 °C',
    resistivity: '0.059',
    modulus: '71',
    cte: '23.8',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Outstanding seawater and marine-atmosphere corrosion resistance when supplied in properly stabilized marine tempers (H116 / H321 per ASTM B928).',
    temperatureNotes:
      'Avoid sustained service above ~65 °C for high-Mg (> 3.5% Mg) 5083 alloys due to grain-boundary Mg₂Al₃ sensitization and stress-corrosion cracking risk; excels in cryogenic LNG tanks down to −196 °C.',
  }),

  'al-6061': stdPhys({
    gradeId: 'al-6061',
    sourceReference: 'Aluminum Association Standards & Data / ASM Handbook Vol. 2 (AA 6061-T6)',
    density: '2.70',
    melting: '582 – 652',
    kVal: '167',
    kCond: 'at 25 °C (T6 temper)',
    resistivity: '0.040',
    modulus: '68.9',
    cte: '23.6',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Good resistance to atmospheric, freshwater, and general industrial environments; accepts clear and hard anodizing well for added wear and surface protection.',
    temperatureNotes:
      'T6 properties are stable for structural service up to ~100–120 °C; extended exposure above ~150 °C causes precipitate coarsening and reduced strength.',
  }),

  'al-6063': stdPhys({
    gradeId: 'al-6063',
    sourceReference: 'Aluminum Association Standards & Data / ASM Handbook Vol. 2 (AA 6063-T6)',
    density: '2.70',
    melting: '615 – 655',
    kVal: '200',
    kCond: 'at 25 °C (T6 temper)',
    resistivity: '0.033',
    modulus: '68.9',
    cte: '23.4',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Very good atmospheric corrosion resistance and superior decorative/architectural anodizing response owing to controlled low copper and iron levels.',
    temperatureNotes:
      'High thermal conductivity (~200 W/m·K) supports heat sinks and architectural profiles; sustained service above ~150 °C degrades T5/T6 temper strength.',
  }),

  'al-6082': stdPhys({
    gradeId: 'al-6082',
    sourceReference: 'EN 485 / ASM & European Aluminium Association Data (EN AW-6082-T6)',
    density: '2.70',
    melting: '555 – 650',
    kVal: '170',
    kCond: 'at 25 °C (T6 temper)',
    resistivity: '0.038',
    modulus: '70',
    cte: '23.1',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Good general atmospheric and structural corrosion resistance comparable to 6061, with manganese promoting fine recrystallized grain structure.',
    temperatureNotes:
      'Designed for ambient structural loads (trusses, bridges, cranes, transport); avoid continuous exposure above ~120–150 °C to preserve T6 aged strength.',
  }),

  'al-7075': stdPhys({
    gradeId: 'al-7075',
    sourceReference: 'Aluminum Association Standards & Data / ASM Handbook Vol. 2 (AA 7075-T6)',
    density: '2.81',
    melting: '477 – 635',
    kVal: '130',
    kCond: 'at 25 °C (T6 temper)',
    resistivity: '0.052',
    modulus: '71.7',
    cte: '23.6',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Lower corrosion resistance than 5xxx and 6xxx series due to zinc-copper-magnesium chemistry; T6 temper is susceptible to stress-corrosion cracking in short-transverse directions (T73 over-aged temper improves SCC resistance).',
    temperatureNotes:
      'Engineered for maximum strength-to-weight at ambient temperatures; prolonged operation above ~100–120 °C causes rapid over-aging and strength loss.',
  }),

  /* ========================================================================
     7. BRASS (3 Grades)
     ======================================================================== */
  'brass-c26000': stdPhys({
    gradeId: 'brass-c26000',
    sourceReference: 'Copper Development Association (CDA) Datasheet for UNS C26000',
    density: '8.53',
    melting: '915 – 955',
    kVal: '120',
    kCond: 'at 20 °C',
    resistivity: '0.062',
    modulus: '110',
    cte: '19.9',
    cteCond: '20 – 300 °C',
    corrosionNotes:
      'Good resistance to fresh water and dry industrial atmospheres; susceptible to dezincification in stagnant brackish water and stress-corrosion cracking ("season cracking") in ammoniacal environments unless stress-relieved.',
    temperatureNotes:
      'Retains ductility at sub-zero temperatures; thermal stress-relief annealing is recommended after heavy cold forming.',
  }),

  'brass-c36000': stdPhys({
    gradeId: 'brass-c36000',
    sourceReference: 'Copper Development Association (CDA) Datasheet for UNS C36000',
    density: '8.50',
    melting: '885 – 900',
    kVal: '115',
    kCond: 'at 20 °C',
    resistivity: '0.066',
    modulus: '97',
    cte: '20.5',
    cteCond: '20 – 300 °C',
    corrosionNotes:
      'Good atmospheric and non-aggressive industrial fluid resistance; high zinc and lead levels make it unsuitable for aggressive seawater (where dezincification occurs) or lead-free potable water mandates.',
    temperatureNotes:
      'Standard machining benchmark (100% machinability index); typically used in ambient and moderate-temperature valves, fittings, and precision turned hardware.',
  }),

  'brass-c46400': stdPhys({
    gradeId: 'brass-c46400',
    sourceReference: 'Copper Development Association (CDA) Datasheet for UNS C46400',
    density: '8.41',
    melting: '885 – 900',
    kVal: '116',
    kCond: 'at 20 °C',
    resistivity: '0.066',
    modulus: '103',
    cte: '21.2',
    cteCond: '20 – 300 °C',
    corrosionNotes:
      'Tin addition (0.5–1.0%) markedly improves resistance to dezincification in seawater and marine atmospheres compared with plain yellow brasses.',
    temperatureNotes:
      'Well suited to ambient marine and moderate-temperature heat-exchanger tube sheets and shafting; avoid exposure to ammonia/amines that trigger brass SCC.',
  }),

  /* ========================================================================
     8. COPPER (3 Grades)
     ======================================================================== */
  'copper-c11000': stdPhys({
    gradeId: 'copper-c11000',
    sourceReference: 'Copper Development Association (CDA) Datasheet for UNS C11000',
    density: '8.89',
    melting: '1065 – 1083',
    kVal: '388',
    kCond: 'at 20 °C',
    resistivity: '0.0171',
    modulus: '117',
    cte: '17.0',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Strong resistance to atmospheric weathering, potable water, and neutral soils; susceptible to hydrogen embrittlement ("hydrogen disease") if heated above ~370 °C in hydrogen-containing reducing atmospheres.',
    temperatureNotes:
      'Exceptional electrical (≥ 100% IACS) and thermal (388 W/m·K) conductivity; cold-worked tempers soften above ~150–200 °C.',
  }),

  'copper-c12200': stdPhys({
    gradeId: 'copper-c12200',
    sourceReference: 'Copper Development Association (CDA) Datasheet for UNS C12200',
    density: '8.94',
    melting: '1083',
    kVal: '339',
    kCond: 'at 20 °C',
    resistivity: '0.0203',
    modulus: '117',
    cte: '17.0',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Phosphorus deoxidation eliminates cuprous oxide, providing immunity to hydrogen embrittlement during torch brazing and welding, with reliable potable-water and HVAC refrigerant resistance.',
    temperatureNotes:
      'High thermal conductivity (~339 W/m·K) supports heat exchangers, condensers, and refrigeration lines; lower electrical conductivity (~85% IACS) than ETP/OFE copper.',
  }),

  'copper-c10100': stdPhys({
    gradeId: 'copper-c10100',
    sourceReference: 'Copper Development Association (CDA) Datasheet for UNS C10100',
    density: '8.94',
    melting: '1083',
    kVal: '391',
    kCond: 'at 20 °C',
    resistivity: '0.0170',
    modulus: '117',
    cte: '17.0',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Ultra-low oxygen (≤ 5 ppm) and ≥ 99.99% Cu purity prevent hydrogen embrittlement in reducing atmospheres and outgassing in high-vacuum assemblies.',
    temperatureNotes:
      'Delivers peak electrical conductivity (≥ 101% IACS) and thermal conductivity (~391 W/m·K), suited for high-vacuum electronics, waveguides, cryogenics, and RF conductors.',
  }),

  /* ========================================================================
     9. NICKEL ALLOYS (2 Grades)
     ======================================================================== */
  'nickel-200': stdPhys({
    gradeId: 'nickel-200',
    sourceReference: 'Special Metals Nickel 200/201 Technical Bulletin (UNS N02200)',
    density: '8.89',
    melting: '1435 – 1446',
    kVal: '70.2',
    kCond: 'at 20 °C',
    resistivity: '0.095',
    modulus: '204',
    cte: '13.3',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Exceptional resistance to caustic alkalis (sodium and potassium hydroxide) across wide concentration ranges, dry halogens, neutral salts, and food/fatty-acid handling.',
    temperatureNotes:
      'Restricted to service temperatures below ~315 °C (600 °F) because carbon content (up to 0.15%) can precipitate as intergranular graphite above 315 °C; specify Nickel 201 for hotter service.',
  }),

  'nickel-201': stdPhys({
    gradeId: 'nickel-201',
    sourceReference: 'Special Metals Nickel 200/201 Technical Bulletin (UNS N02201)',
    density: '8.89',
    melting: '1435 – 1446',
    kVal: '79.3',
    kCond: 'at 20 °C',
    resistivity: '0.085',
    modulus: '207',
    cte: '13.3',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Retains the strong caustic alkali and neutral/alkaline salt corrosion resistance of Nickel 200 while resisting intergranular graphitization in hot caustic evaporators.',
    temperatureNotes:
      'Low carbon (≤ 0.02%) qualifies Nickel 201 for continuous elevated-temperature service above 315 °C (up to ~650–675 °C in ASME Boiler & Pressure Vessel Code applications).',
  }),

  /* ========================================================================
     10. INCONEL (3 Grades)
     ======================================================================== */
  'inconel-600': stdPhys({
    gradeId: 'inconel-600',
    sourceReference: 'Special Metals INCONEL Alloy 600 Technical Bulletin (UNS N06600)',
    density: '8.47',
    melting: '1354 – 1413',
    kVal: '14.9',
    kCond: 'at 21 °C',
    resistivity: '1.03',
    modulus: '207',
    cte: '13.3',
    cteCond: '21 – 93 °C',
    corrosionNotes:
      'High nickel (≥ 72%) confers virtual immunity to chloride-ion stress-corrosion cracking and strong resistance to alkaline media, dry chlorine/HCl gas, and high-purity water; lacks Mo so localized pitting can occur in stagnant acidic chlorides.',
    temperatureNotes:
      'Effective oxidation resistance in air up to ~1090 °C and resistance to nitriding and carburizing furnace atmospheres; avoid high-temperature sulfidizing atmospheres.',
  }),

  'inconel-625': stdPhys({
    gradeId: 'inconel-625',
    sourceReference: 'Special Metals INCONEL Alloy 625 Technical Bulletin (UNS N06625)',
    density: '8.44',
    melting: '1290 – 1350',
    kVal: '9.8',
    kCond: 'at 21 °C',
    resistivity: '1.29',
    modulus: '205',
    cte: '12.8',
    cteCond: '21 – 93 °C',
    corrosionNotes:
      'Outstanding resistance to seawater pitting, crevice corrosion, chloride stress-corrosion cracking, mineral acids, and sour-gas (H₂S/CO₂) environments across broad pH ranges.',
    temperatureNotes:
      'Maintains high tensile and fatigue strength from cryogenic temperatures up to ~980 °C; Grade 2 solution-annealed condition is preferred for creep-rupture service above ~600 °C.',
  }),

  'inconel-718': stdPhys({
    gradeId: 'inconel-718',
    sourceReference: 'Special Metals INCONEL Alloy 718 Technical Bulletin (UNS N07718)',
    density: '8.19',
    melting: '1260 – 1336',
    kVal: '11.4',
    kCond: 'at 21 °C',
    resistivity: '1.25',
    modulus: '200',
    cte: '13.0',
    cteCond: '21 – 93 °C',
    corrosionNotes:
      'Good resistance to oxidation, marine atmospheres, and sour-gas downhole conditions (when heat-treated to API 6A718 / NACE MR0175 hardness limits); lower Mo than Alloy 625 reduces resistance to severe acidic chloride crevices.',
    temperatureNotes:
      'Precipitation-hardened strength and creep-rupture resistance remain high from cryogenic temperatures (−250 °C) up to ~650–700 °C; rapid over-aging occurs above ~700 °C.',
  }),

  /* ========================================================================
     11. HASTELLOY (2 Grades)
     ======================================================================== */
  'hastelloy-c276': stdPhys({
    gradeId: 'hastelloy-c276',
    sourceReference: 'Haynes International HASTELLOY C-276 Technical Data (UNS N10276)',
    density: '8.89',
    melting: '1323 – 1371',
    kVal: '10.2',
    kCond: 'at 25 °C',
    resistivity: '1.30',
    modulus: '205',
    cte: '11.2',
    cteCond: '24 – 93 °C',
    corrosionNotes:
      'Broad-spectrum resistance to severe reducing and moderately oxidizing chemical environments, including wet chlorine gas, hypochlorite, ferric/cupric chlorides, sulfuric/hydrochloric acid streams, and sour gas.',
    temperatureNotes:
      'Very low carbon and silicon allow most welded chemical equipment to be placed in service in the as-welded condition; avoid prolonged exposure in 600–1090 °C where intermetallic precipitation reduces corrosion resistance.',
  }),

  'hastelloy-c22': stdPhys({
    gradeId: 'hastelloy-c22',
    sourceReference: 'Haynes International HASTELLOY C-22 Technical Data (UNS N06022)',
    density: '8.69',
    melting: '1357 – 1399',
    kVal: '10.1',
    kCond: 'at 48 °C',
    resistivity: '1.14',
    modulus: '206',
    cte: '12.4',
    cteCond: '24 – 93 °C',
    corrosionNotes:
      'Higher chromium (20–22.5%) than C-276 delivers superior resistance to oxidizing aqueous media (such as nitric-chloride mixtures, wet chlorine, and oxidizing ferric/cupric salts) alongside high pitting and crevice thresholds.',
    temperatureNotes:
      'Primarily selected for aggressive aqueous chemical processing and FGD scrubbers; avoid extended service above ~650 °C to prevent deleterious second-phase precipitation.',
  }),

  /* ========================================================================
     12. MONEL (2 Grades)
     ======================================================================== */
  'monel-400': stdPhys({
    gradeId: 'monel-400',
    sourceReference: 'Special Metals MONEL Alloy 400 Technical Bulletin (UNS N04400)',
    density: '8.80',
    melting: '1300 – 1350',
    kVal: '21.8',
    kCond: 'at 21 °C',
    resistivity: '0.51',
    modulus: '179',
    cte: '13.9',
    cteCond: '21 – 93 °C',
    corrosionNotes:
      'Excellent resistance to rapidly flowing seawater, brackish water, deaerated hydrofluoric and hydrochloric acids, and alkaline solutions; pitting can occur in stagnant seawater and oxidizing acids (e.g., nitric acid) cause rapid attack.',
    temperatureNotes:
      'Maintains toughness and strength from sub-zero cryogenic temperatures up to ~480–540 °C in oxidizing sulfur-free atmospheres.',
  }),

  'monel-k500': stdPhys({
    gradeId: 'monel-k500',
    sourceReference: 'Special Metals MONEL Alloy K-500 Technical Bulletin (UNS N05500)',
    density: '8.44',
    melting: '1315 – 1350',
    kVal: '17.4',
    kCond: 'at 21 °C',
    resistivity: '0.61',
    modulus: '179',
    cte: '13.7',
    cteCond: '21 – 93 °C',
    corrosionNotes:
      'Corrosion resistance in marine, sour-gas, and hydrofluoric acid service closely mirrors Monel 400, though age-hardened K-500 requires care against hydrogen embrittlement under excessive cathodic protection in subsea service.',
    temperatureNotes:
      'Retains non-magnetic permeability even at sub-zero cryogenic temperatures; age-hardened strength holds up to ~480 °C before over-aging begins.',
  }),

  /* ========================================================================
     13. INCOLOY (2 Grades)
     ======================================================================== */
  'incoloy-800': stdPhys({
    gradeId: 'incoloy-800',
    sourceReference: 'Special Metals INCOLOY Alloy 800 Technical Bulletin (UNS N08800)',
    density: '7.94',
    melting: '1357 – 1385',
    kVal: '11.5',
    kCond: 'at 21 °C',
    resistivity: '0.99',
    modulus: '196',
    cte: '14.2',
    cteCond: '21 – 93 °C',
    corrosionNotes:
      'Good resistance to high-temperature oxidation, carburization, and general aqueous/steam environments; resists sigma-phase embrittlement during long thermal exposures.',
    temperatureNotes:
      'Designed for heat-treating fixtures, reformer/ethylene furnace tubing, and process heaters up to ~815 °C (for peak creep-rupture strength above 600 °C, 800H/800HT variants are often specified).',
  }),

  'incoloy-825': stdPhys({
    gradeId: 'incoloy-825',
    sourceReference: 'Special Metals INCOLOY Alloy 825 Technical Bulletin (UNS N08825)',
    density: '8.14',
    melting: '1370 – 1400',
    kVal: '11.1',
    kCond: 'at 21 °C',
    resistivity: '1.13',
    modulus: '196',
    cte: '14.0',
    cteCond: '21 – 93 °C',
    corrosionNotes:
      'High nickel (38–46%), molybdenum (2.5–3.5%), copper (1.5–3.0%), and titanium stabilization provide strong resistance to sulfuric and phosphoric acids, chloride stress-corrosion cracking, and sour oilfield fluids.',
    temperatureNotes:
      'Primarily an aqueous corrosion-resistant alloy; mechanical properties are retained from cryogenic temperatures up to ~540 °C (avoid prolonged exposure above 540 °C due to sensitization/phase changes).',
  }),

  /* ========================================================================
     14. TITANIUM (2 Grades)
     ======================================================================== */
  'ti-grade-2': stdPhys({
    gradeId: 'ti-grade-2',
    sourceReference: 'ASM Handbook Vol. 2 & TIMET / ASTM Titanium Reference (UNS R50400)',
    density: '4.51',
    melting: '1665',
    kVal: '16.4',
    kCond: 'at 20 °C',
    resistivity: '0.52',
    modulus: '105',
    cte: '8.6',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Self-healing TiO₂ passive film delivers exceptional resistance to seawater, brackish water, wet chlorine, oxidizing acids (nitric, chromic), and organic chemicals; not recommended for dry chlorine gas or hydrofluoric acid.',
    temperatureNotes:
      'Low density (4.51 g/cm³, ~56% of steel) and low thermal expansion (8.6 μm/m·K); continuous service in air is generally limited to ~300–315 °C (ASME code) due to oxygen pickup at higher temperatures.',
  }),

  'ti-grade-5': stdPhys({
    gradeId: 'ti-grade-5',
    sourceReference: 'ASM Handbook Vol. 2 & TIMET Titanium 6Al-4V Datasheet (UNS R56400)',
    density: '4.43',
    melting: '1604 – 1660',
    kVal: '6.7',
    kCond: 'at 20 °C',
    resistivity: '1.71',
    modulus: '114',
    cte: '8.6',
    cteCond: '20 – 100 °C',
    corrosionNotes:
      'Strong corrosion resistance in marine, seawater, atmospheric, and oxidizing chemical environments; slightly lower crevice-corrosion threshold in hot reducing chlorides than CP Grade 2 or Pd-alloyed grades.',
    temperatureNotes:
      'Combines very high strength-to-weight ratio with useful structural service up to ~350–400 °C; low thermal conductivity (6.7 W/m·K) requires controlled feeds, speeds, and coolant during CNC machining.',
  }),
}
