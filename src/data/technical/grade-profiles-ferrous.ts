/**
 * Global Metal Hub — Detailed Grade Technical Profiles (Ferrous Alloys — 22 Grades)
 *
 * Covers Stainless Steel (10), Duplex (2), Super Duplex (2), Carbon Steel (4),
 * and Alloy Steel (4). Every entry reflects real metallurgical characteristics,
 * limitations, heat treatment, welding, and industry application suitability
 * without unsupported performance guarantees.
 */

import type { GradeTechnicalProfile } from '../../types/technical.ts'

export const FERROUS_GRADE_PROFILES: Readonly<
  Record<string, GradeTechnicalProfile>
> = {
  /* ========================================================================
     STAINLESS STEEL (10 Grades)
     ======================================================================== */
  'ss-304': {
    gradeId: 'ss-304',
    overview:
      'SS 304 (UNS S30400 / EN 1.4301) is the primary 18% Cr–8% Ni austenitic stainless steel used across general industrial piping, storage vessels, food processing, and fabrication. Its single-phase austenitic matrix balances atmospheric corrosion resistance, deep-drawing ductility, and cleanability.',
    keyCharacteristics: [
      '17.5–19.5% chromium and 8.0–10.5% nickel balance forms a stable passive oxide layer in oxidizing and neutral media',
      'Non-magnetic in the fully annealed condition (may develop slight magnetism after heavy cold working)',
      'High room-temperature elongation (≥ 40% in ASTM A240 plate/sheet; ≥ 35% in ASTM A312 pipe)',
      'Maintains impact toughness at sub-zero cryogenic temperatures without a brittle transition',
    ],
    advantages: [
      'Broadest availability across all 15 industrial product forms (pipes, tubes, plates, sheets, bars, wire, fittings, flanges, circles, rings, structural sections)',
      'Excellent cold-forming, bending, deep-drawing, and spinning behaviour',
      'Cost-effective general-purpose corrosion protection where chlorides are low',
    ],
    limitations: [
      'Susceptible to localized pitting and crevice corrosion in coastal, seawater, or warm chloride solutions (> ~200 ppm Cl⁻)',
      'Carbon content up to 0.08% can lead to grain-boundary carbide precipitation (sensitization) in heavy welded sections if not post-weld annealed—select 304L where heavy welding is required',
      'Not hardenable by thermal heat treatment; machining requires sharp tooling and positive feed due to work hardening',
    ],
    heatTreatment:
      'Solution anneal at 1010–1120 °C followed by rapid water or air cooling to dissolve chromium carbides and restore maximum corrosion resistance.',
    weldingAndFabrication:
      'Readily welded by GTAW, GMAW, SMAW, and SAW using AWS ER308 / ER308L filler metals. For heavy-gauge welded structures in corrosive service, specify SS 304L or apply post-weld solution annealing.',
    surfaceFinishes: ['No. 1 / 1D (HRAP plate)', '2B / 2D / BA (cold-rolled sheet/coil)', 'No. 4 Satin & Hairline (enquiry-based)', 'Annealed & Pickled / Bright Drawn (bars & tubulars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with heat chemistry and mechanical properties', 'Hydrostatic / eddy-current testing (pipes & tubes)', 'ASTM A262 intergranular corrosion & PMI on enquiry'],
    packagingAndSupply:
      'Supplied by Global Metal Hub with full heat-number traceability, end-capped tubulars, kraft-interleaved or PVC-protected sheets, and export-grade strapped bundles or wooden crates.',
    applicationDetails: [
      { sector: 'Food & Beverage', explanation: 'Smooth 2B and No. 4 polished finishes resist food acids, clean-in-place (CIP) caustic washes, and flavor contamination in dairy tanks, brewery piping, and process vessels.' },
      { sector: 'Chemical Processing', explanation: 'Handles dilute organic acids, nitric acid, and non-halide industrial chemicals in ambient-to-moderate temperature transfer lines and storage tanks.' },
      { sector: 'Pharmaceutical', explanation: 'Used in utility piping, cleanroom enclosures, and non-chloride purified-water support frames where surface hygiene is required.' },
      { sector: 'Architecture & Construction', explanation: 'Provides weather-resistant cladding, handrails, structural angles, fasteners, and urban architectural panels in non-marine atmospheres.' },
    ],
  },

  'ss-304l': {
    gradeId: 'ss-304l',
    overview:
      'SS 304L (UNS S30403 / EN 1.4307) is the low-carbon (≤ 0.030% C) version of Type 304 austenitic stainless steel, engineered specifically to prevent chromium carbide precipitation in the heat-affected zone of welded joints without requiring post-weld solution annealing.',
    keyCharacteristics: [
      'Maximum carbon strictly limited to 0.030% to inhibit weld-zone sensitization',
      'Slightly lower minimum yield (170 MPa) and tensile (485 MPa) requirements than 304 unless supplied dual-certified 304/304L',
      'Retains cryogenic impact toughness and high forming ductility (≥ 40% elongation in plate/sheet)',
      'Comparable general atmospheric and oxidizing-acid corrosion resistance to SS 304',
    ],
    advantages: [
      'Eliminates post-weld annealing on heavy-wall fabricated pressure vessels, tanks, and process piping',
      'Dual-certified 304/304L heats combine low-carbon weldability with standard 304 ASME design allowable stresses',
      'Consistent forming and welding response across plate, pipe, tube, fitting, and flange assemblies',
    ],
    limitations: [
      'Lacks molybdenum, so chloride pitting and crevice resistance remains similar to 304 (upgrade to 316L for marine or chloride service)',
      'Lower elevated-temperature creep strength above ~425 °C compared with standard 304 or stabilized 321/347',
    ],
    heatTreatment:
      'Solution anneal at 1010–1120 °C with rapid cooling. Post-weld stress relief is normally unnecessary; if thermal stress relief is applied, avoid holding in 425–815 °C.',
    weldingAndFabrication:
      'Excellent weldability across all conventional fusion processes using AWS ER308L / E308L fillers. Maintain clean joint preparation and interpass temperature control (< 150 °C).',
    surfaceFinishes: ['No. 1 / 1D (HRAP plate)', '2B / 2D / BA (sheet/coil)', 'Pickled & Passivated (pipes, tubes, fittings, flanges)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with certified ≤ 0.030% C heat analysis', 'ASTM A262 Practice E intergranular corrosion testing on enquiry', 'Hydrostatic / NDT & PMI per order'],
    packagingAndSupply:
      'Supplied with verified grade stamping (304L or dual 304/304L per order), protective end caps, and export-worthy timber or bundled packing.',
    applicationDetails: [
      { sector: 'Chemical Processing', explanation: 'Heavy-section welded storage vessels, scrubbers, and acid transfer headers where post-weld annealing of large assemblies is impractical.' },
      { sector: 'Petrochemical', explanation: 'Cryogenic liquid-gas transfer piping, refinery utility manifolds, and welded heat-exchanger shells operating in low-chloride streams.' },
      { sector: 'Food & Beverage', explanation: 'Sanitary welded fermentation vessels, heat exchangers, and process lines cleaned with caustic and nitric CIP cycles.' },
      { sector: 'Pharmaceutical', explanation: 'Welded jacketed process tanks and clean-utility piping requiring low risk of weld-line intergranular attack.' },
    ],
  },

  'ss-316': {
    gradeId: 'ss-316',
    overview:
      'SS 316 (UNS S31600 / EN 1.4401) is the foundational molybdenum-bearing (2.0–3.0% Mo) austenitic stainless steel, delivering substantially better resistance to chloride pitting, crevice corrosion, and non-oxidizing acid media than Type 304.',
    keyCharacteristics: [
      '2.0–3.0% molybdenum and 10.0–14.0% nickel stabilize the passive layer against chloride ions',
      '515 MPa minimum tensile strength and 205 MPa minimum yield strength across annealed plate, pipe, bar, and flange specs',
      'Superior elevated-temperature creep and stress-rupture strength relative to 304',
      'Non-magnetic in the annealed state with reliable cryogenic ductility',
    ],
    advantages: [
      'Markedly improved resistance to marine atmospheres, brackish mist, and mild chloride process streams compared with 304',
      'Strong resistance to acetic, formic, phosphoric, and dilute cold sulfuric acid solutions',
      'Wide industrial availability across pipes, tubes, plates, bars, wire, fittings, flanges, and rings',
    ],
    limitations: [
      'Can undergo weld-zone carbide sensitization in heavy sections (> ~6 mm) because carbon allows up to 0.08%—select 316L for heavy welded corrosive service',
      'Warm stagnant seawater or concentrated hot chlorides (> 50–60 °C) can still induce pitting or chloride SCC (evaluate 317L, 904L, 254 SMO, or Duplex 2205)',
    ],
    heatTreatment:
      'Solution anneal at 1010–1120 °C followed by rapid quenching in water or air to keep carbides in solution.',
    weldingAndFabrication:
      'Weldable by GTAW, GMAW, SMAW, and SAW using ER316 / ER316L filler metals. Cold-forming and bending behave similarly to 304 with slightly higher springback.',
    surfaceFinishes: ['No. 1 / 1D (plate)', '2B / 2D / BA / No. 4 (sheet/coil)', 'Pickled & Passivated (piping)', 'Bright Drawn / Peeled (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC verifying 2.0–3.0% Mo content', 'PMI verification (Mo confirmation), hydrostatic/NDT, and ASTM A262 on enquiry'],
    packagingAndSupply:
      'Supplied with heat-number stenciling, segregated non-ferrous/stainless handling to avoid iron contamination, and export wooden cases or strapped bundles.',
    applicationDetails: [
      { sector: 'Marine & Offshore', explanation: 'Coastal process piping, boat fittings, deck hardware, and marine fasteners exposed to salt spray where 304 experiences rust staining.' },
      { sector: 'Chemical Processing', explanation: 'Process heat exchangers, condensers, valves, and pumps handling organic acids, fatty acids, and mild chloride solutions.' },
      { sector: 'Pharmaceutical', explanation: 'Machined pump shafts, valve bodies, and non-welded process components requiring high corrosion resistance and cleanability.' },
      { sector: 'Oil & Gas', explanation: 'Instrumentation tubing, topside utility manifolds, and general-service process hardware.' },
    ],
  },

  'ss-316l': {
    gradeId: 'ss-316l',
    overview:
      'SS 316L (UNS S31603 / EN 1.4404) pairs 2.0–3.0% molybdenum chloride-pitting protection with a strict 0.030% maximum carbon ceiling, making it the premier welded austenitic stainless steel for pharmaceutical, chemical, marine, desalination, and instrumentation systems.',
    keyCharacteristics: [
      'Low carbon (≤ 0.030% C) prevents chromium carbide precipitation along weld seams in heavy-gauge fabrications',
      '2.0–3.0% molybdenum resists pitting and crevice attack in moderate chloride environments',
      'Frequently supplied dual-certified 316/316L (combining 316L chemistry with 515 MPa / 205 MPa mechanical minimums)',
      'Accepts electropolishing and ultra-low Ra sanitary internal finishes for hygienic tubing',
    ],
    advantages: [
      'Eliminates post-weld solution annealing on heavy-wall chemical reactors, heat exchangers, and welded piping spools',
      'Preferred standard grade for pharmaceutical WFI/clean-steam tubing and marine hydraulic instrumentation lines',
      'Available across 14 product forms including circles, rings, wire, fittings, and forged flanges',
    ],
    limitations: [
      'In warm seawater (> 25–30 °C stagnant) or high-chloride sour process streams, pitting/crevice thresholds can be exceeded—consider 254 SMO, Duplex 2205, or Super Duplex 2507',
      'Standard 316L minimum annealed yield strength (170 MPa) is lower than Duplex 2205 (450 MPa), requiring heavier walls at high pressures',
    ],
    heatTreatment:
      'Solution anneal at 1010–1120 °C followed by rapid cooling. Non-hardenable by heat treatment.',
    weldingAndFabrication:
      'Excellent weldability across GTAW, orbital TIG (instrumentation/sanitary tubes), GMAW, and SMAW using AWS ER316L filler wire. Maintain argon root purging for crevice-free internal welds.',
    surfaceFinishes: ['No. 1 / 1D (plate)', '2B / BA / No. 4 / Electropolished (sheet & sanitary tube on enquiry)', 'Bright Annealed (instrumentation tube)', 'Pickled & Passivated'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with certified ≤ 0.030% C and 2.0–3.0% Mo', 'ASTM A262 Practice E intergranular testing, PMI, eddy-current/hydrostatic testing, and hardness checks (instrumentation tube)'],
    packagingAndSupply:
      'Capped, heat-marked, and sealed in moisture-protected export crates or poly-lined boxes to protect smooth sanitary and bright-annealed surfaces.',
    applicationDetails: [
      { sector: 'Pharmaceutical', explanation: 'Orbital-welded process piping, WFI loops, sterile reactors, and hygienic fittings taking advantage of low-carbon weld cleanliness and smooth electropolishable surfaces.' },
      { sector: 'Marine & Offshore', explanation: 'Instrumentation tubing, topside hydraulic manifolds, desalination pre-treatment lines, and welded flanges in salt-laden atmospheres.' },
      { sector: 'Chemical Processing', explanation: 'Welded storage vessels, heat exchangers, and process pipelines conveying organic acids, solvents, and moderate chloride brines.' },
      { sector: 'Water Treatment', explanation: 'Brackish-water reverse-osmosis piping, filtration housings, and municipal dosing skids.' },
    ],
  },

  'ss-321': {
    gradeId: 'ss-321',
    overview:
      'SS 321 (UNS S32100 / EN 1.4541) is a titanium-stabilized austenitic chromium-nickel stainless steel engineered for welded assemblies and continuous elevated-temperature service across the 425–850 °C carbide precipitation range.',
    keyCharacteristics: [
      'Titanium addition (≥ 5×(C+N) up to 0.70%) preferentially binds carbon as titanium carbides, preserving grain-boundary chromium',
      'Higher elevated-temperature creep and stress-rupture properties than 304 and 304L',
      'Retains 515 MPa minimum tensile and 205 MPa minimum yield strength in annealed plate, bar, and forging forms',
      'Good resistance to polythionic acid stress-corrosion cracking in refinery hydrotreating units during shutdowns',
    ],
    advantages: [
      'Resists intergranular corrosion after prolonged thermal exposure between 425–850 °C without post-weld annealing',
      'Proven performance in thermal cycling exhaust systems, expansion bellows, and refinery heater tubing',
      'Good cryogenic toughness combined with high-temperature scaling resistance in air up to ~870–900 °C',
    ],
    limitations: [
      'Titanium does not transfer cleanly across high-temperature welding arcs—consumable welds normally require niobium-stabilized ER347 filler metal rather than ER321',
      'Does not accept a high-luster mirror polish as cleanly as 304/316 due to titanium nitride/carbide stringers; chloride pitting resistance remains similar to 304',
    ],
    heatTreatment:
      'Solution anneal at 950–1120 °C with rapid cooling. Optional stabilizing anneal at 845–900 °C maximizes resistance to polythionic acid SCC when specified.',
    weldingAndFabrication:
      'Readily welded via GTAW, GMAW, and SMAW using AWS ER347 / E347 niobium-stabilized fillers (titanium oxidizes in the arc).',
    surfaceFinishes: ['No. 1 / 1D (plate)', '2B / 2D (sheet)', 'Annealed & Pickled (pipes, tubes, fittings, flanges)', 'Peeled / Bright Drawn (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC verifying Ti ≥ 5×(C+N) ratio', 'ASTM A262 Practice E (following sensitizing heat treatment), PMI, and NDT on enquiry'],
    packagingAndSupply:
      'Supplied with heat-number traceability, end protection, and export timber cases or strapped bundles.',
    applicationDetails: [
      { sector: 'Oil & Gas', explanation: 'Refinery hydrodesulfurization piping, catalyst-regeneration lines, and furnace heater tubes exposed to 450–800 °C cyclic operation and shutdown polythionic acids.' },
      { sector: 'Power Generation', explanation: 'Superheater/reheater support tubes, flue-gas expansion joints, and thermal-oxidizer ductwork.' },
      { sector: 'Aerospace & Thermal Processing', explanation: 'High-temperature exhaust manifolds, jet-engine bellows, and heat-treating retorts.' },
      { sector: 'Chemical Processing', explanation: 'Heavy welded process vessels operating in elevated-temperature oxidizing environments where 304L strength is insufficient.' },
    ],
  },

  'ss-347': {
    gradeId: 'ss-347',
    overview:
      'SS 347 (UNS S34700 / EN 1.4550) is a niobium (columbium)-stabilized austenitic stainless steel designed for heavy-wall welded fabrications and sustained elevated-temperature pressure service between 425–850 °C, offering slightly superior aqueous oxidizing-acid stability compared with titanium-stabilized SS 321.',
    keyCharacteristics: [
      'Niobium addition (10×C min to 1.00% max) locks carbon into stable niobium carbides, preventing intergranular sensitization',
      'Superior elevated-temperature creep-rupture strength compared to 304L and marginally higher oxidation stability in strongly oxidizing acids than 321',
      'Retains 515 MPa min tensile strength and 205 MPa min yield strength across annealed product forms',
    ],
    advantages: [
      'Niobium transfers cleanly across welding arcs, matching ER347 weld consumables closely to base metal chemistry',
      'Strong resistance to polythionic acid SCC in refinery hydrocrackers and catalytic reformers',
      'Eliminates post-weld solution annealing on heavy-wall high-temperature process headers',
    ],
    limitations: [
      'Heavy-section multi-pass welds can be prone to relaxation cracking or weld-metal hot cracking if restraint is high—requires controlled ferrite number (FN 4–8) in filler metal and sound joint design',
      'Without molybdenum, pitting resistance in warm chlorides remains comparable to 304',
    ],
    heatTreatment:
      'Solution anneal at 1010–1120 °C followed by rapid cooling; optional stabilizing heat treatment at 870–900 °C for maximum polythionic acid resistance.',
    weldingAndFabrication:
      'Welded using matching AWS ER347 / E347 consumables with controlled low heat input and interpass temperatures to avoid hot cracking in restrained thick sections.',
    surfaceFinishes: ['No. 1 / 1D (plate)', '2B / 2D (sheet)', 'Annealed & Pickled (pipes, tubes, fittings, flanges)', 'Peeled / Turned (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC verifying Nb ≥ 10×C ratio', 'ASTM A262 Practice C/E, hydrostatic/eddy-current testing, and PMI on enquiry'],
    packagingAndSupply:
      'Individually heat-marked and packed in moisture-protected export crates or steel-strapped bundles.',
    applicationDetails: [
      { sector: 'Petrochemical & Refining', explanation: 'Heavy-wall catalytic reformer piping, hydrotreater effluent exchangers, and high-temperature manifold fittings requiring stabilized ASME code strength.' },
      { sector: 'Power Generation', explanation: 'Boiler superheater/reheater tubing, steam headers, and high-temperature expansion bellows.' },
      { sector: 'Chemical Processing', explanation: 'Hot nitric-acid and oxidizing-chemical process equipment where titanium inclusions in 321 are undesirable.' },
    ],
  },

  'ss-310s': {
    gradeId: 'ss-310s',
    overview:
      'SS 310S (UNS S31008 / EN 1.4845) is a low-carbon high-chromium (24–26%), high-nickel (19–22%) austenitic heat-resisting stainless steel engineered to resist cyclic scaling and oxidation at temperatures up to ~1050–1150 °C in air.',
    keyCharacteristics: [
      '24–26% chromium forms a dense, adherent high-temperature chromia scale resisting spalling during thermal cycling',
      '19–22% nickel preserves a stable austenitic matrix with elevated hot strength and resistance to moderate carburization',
      'Carbon capped at ≤ 0.08% (lower than standard 310) reduces embrittlement and improves weldability',
    ],
    advantages: [
      'Continuous oxidation resistance well above 304, 316, 321, and 347 operating ceilings',
      'Good resistance to thermal shock and moderately carburizing heat-treatment furnace atmospheres',
      'Retains non-magnetic austenitic toughness even at cryogenic temperatures',
    ],
    limitations: [
      'Prolonged exposure in the 650–900 °C range promotes brittle sigma-phase formation, reducing room-temperature impact toughness during maintenance cooldowns',
      'Limited resistance to severe high-temperature sulfidizing gases (H₂S/SO₂) and wet chloride pitting compared to Mo-bearing grades',
    ],
    heatTreatment:
      'Solution anneal at 1040–1150 °C followed by rapid water quenching to dissolve any sigma phase or carbides.',
    weldingAndFabrication:
      'Weldable using matching AWS ER310 / E310 fillers; because fully austenitic 310 weld metal is sensitive to solidification hot cracking, keep heat input low, use stringer beads, and minimize joint restraint.',
    surfaceFinishes: ['No. 1 / 1D (HRAP plate)', '2B / 2D (sheet)', 'Annealed & Pickled (pipes, tubes, fittings, flanges)', 'Hot-Rolled / Peeled (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC verifying 24–26% Cr and 19–22% Ni', 'Hydrostatic/NDT, PMI, and elevated-temperature tensile testing when specified'],
    packagingAndSupply:
      'Heat-stenciled and shipped on reinforced wooden pallets or fumigated export boxes with protective end caps.',
    applicationDetails: [
      { sector: 'Heat Treatment & Metallurgy', explanation: 'Furnace muffles, radiant tubes, annealing baskets, kiln linings, and burner nozzles operating between 850–1100 °C.' },
      { sector: 'Power Generation', explanation: 'Fluidized-bed boiler internals, coal-gasifier nozzles, thermowells, and high-temperature soot-blower lances.' },
      { sector: 'Petrochemical & Refining', explanation: 'Flare tips, catalytic-cracker cyclones, and radiant heater hangers exposed to high-temperature flue gases.' },
    ],
  },

  'ss-317l': {
    gradeId: 'ss-317l',
    overview:
      'SS 317L (UNS S31703 / EN 1.4438) upgrades molybdenum to 3.0–4.0% and chromium to 18.0–20.0% in a low-carbon (≤ 0.030% C) austenitic matrix, providing a step-change improvement in pitting, crevice, and acid-condensate resistance over SS 316L.',
    keyCharacteristics: [
      '3.0–4.0% Mo and 18.0–20.0% Cr deliver a higher PREN (~28–33) than 316L (~23–28)',
      'Low carbon (≤ 0.030% C) maintains resistance to intergranular corrosion in as-welded heavy equipment',
      'Higher specified minimum tensile (515 MPa) and yield (205 MPa) strengths than 316L under ASTM A240/A312',
    ],
    advantages: [
      'Significantly better performance in sulfuric acid condensates, flue-gas desulfurization (FGD) scrubbers, and acidic pulp-bleaching liquors than 316L',
      'Fabricates and welds on the same shop infrastructure as 316L with predictable forming behaviour',
    ],
    limitations: [
      'Still below the PREN ≥ 40 threshold required for warm seawater or severe chloride crevices—upgrade to 904L, 254 SMO, or Super Duplex when critical pitting temperatures exceed 317L limits',
      'Avoid continuous service in 425–850 °C where sigma phase and carbides can degrade ductility',
    ],
    heatTreatment: 'Solution anneal at 1040–1150 °C followed by rapid cooling.',
    weldingAndFabrication:
      'Weldable by standard fusion processes using AWS ER317L or over-alloyed Ni-Cr-Mo (e.g., ERNiCrMo-3) filler metals to compensate for molybdenum micro-segregation in corrosive service.',
    surfaceFinishes: ['No. 1 / 1D (plate)', '2B (sheet)', 'Annealed & Pickled (pipes, tubes, fittings, flanges)', 'Peeled / Bright Drawn (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC confirming 3.0–4.0% Mo and ≤ 0.030% C', 'ASTM A262 / ASTM G48 pitting verification and PMI on enquiry'],
    packagingAndSupply: 'Heat-traceable export packing with end caps, moisture wrap, and clean stainless-only handling.',
    applicationDetails: [
      { sector: 'Power Generation (FGD)', explanation: 'Flue-gas desulfurization absorber towers, outlet ducts, and mist eliminators facing wet acidic sulfur-dioxide and chloride condensates.' },
      { sector: 'Pulp & Paper', explanation: 'Bleach-plant washers, digester piping, and chemical recovery condensers exposed to chlorinated compounds.' },
      { sector: 'Chemical & Petrochemical', explanation: 'Organic acid distillation columns, dye/textile equipment, and acidic halide process piping where 316L pits prematurely.' },
    ],
  },

  'ss-904l': {
    gradeId: 'ss-904l',
    overview:
      'SS 904L (UNS N08904 / EN 1.4539) is a non-stabilized, low-carbon (≤ 0.020% C) super-austenitic stainless steel combining 23–28% nickel, 19–23% chromium, 4–5% molybdenum, and 1–2% copper to resist dilute sulfuric acid, phosphoric acid, and chloride stress-corrosion cracking.',
    keyCharacteristics: [
      'Copper addition (1.0–2.0%) markedly enhances resistance to reducing acids—especially dilute sulfuric and phosphoric acids',
      'High nickel (23–28%) confers vastly higher resistance to chloride stress-corrosion cracking than 316L',
      'Ultra-low carbon (≤ 0.020% C) minimizes weld-zone sensitization without titanium or niobium stabilization',
      'Fully austenitic and non-magnetic even after moderate cold deformation',
    ],
    advantages: [
      'Bridges the performance and cost gap between 316L/317L and high-nickel alloys (Incoloy 825 / Hastelloy)',
      'Strong resistance to pitting and crevice corrosion in brackish cooling water and acidic chloride scrubbers',
      'Readily cold-formed, bent, and welded for complex heat-exchanger and vessel geometries',
    ],
    limitations: [
      'Lower yield strength (215–220 MPa min) than Duplex 2205 (450 MPa) or 254 SMO (300–310 MPa)',
      'High nickel/austenite content increases weld hot-cracking sensitivity if heat input or interpass temperatures are excessive',
    ],
    heatTreatment: 'Solution anneal at 1090–1175 °C followed by rapid water quenching.',
    weldingAndFabrication:
      'Weld with low heat input (< 1.5 kJ/mm), stringer beads, interpass temperature < 100 °C, and matching AWS ER385 or over-alloyed Ni-Cr-Mo (ERNiCrMo-3 / ERNiCrMo-4) filler metals.',
    surfaceFinishes: ['No. 1 / 1D (plate)', '2B (sheet)', 'Solution Annealed & Pickled (pipes, tubes, fittings, flanges)', 'Peeled / Turned (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC verifying Ni, Mo, Cu, and ≤ 0.020% C', 'ASTM G48 / ASTM A262 corrosion tests, PMI, and eddy-current/hydrostatic testing on enquiry'],
    packagingAndSupply: 'Segregated high-alloy storage and export timber cases with full heat/grade identification.',
    applicationDetails: [
      { sector: 'Chemical & Fertilizer Processing', explanation: 'Sulfuric acid coolers, wet-process phosphoric acid reactors, and acetic/formic acid piping utilizing its Cu-Mo-Ni synergy.' },
      { sector: 'Oil & Gas & Refining', explanation: 'Sour-gas scrubber internals, seawater-cooled condensers, and acidic hydrocarbon process units.' },
      { sector: 'Pharmaceutical & Fine Chemicals', explanation: 'Corrosion-critical process vessels and heat exchangers handling halogen-bearing organic intermediates.' },
    ],
  },

  'ss-254-smo': {
    gradeId: 'ss-254-smo',
    overview:
      '254 SMO (UNS S31254 / EN 1.4547) is a 6% molybdenum, nitrogen-strengthened (0.18–0.22% N) super-austenitic stainless steel delivering PREN ≥ 42 typical and roughly 50% higher yield strength than 300-series grades for aggressive seawater, desalination, and halide chemical service.',
    keyCharacteristics: [
      '6.0–6.5% Mo, 19.5–20.5% Cr, and 0.18–0.22% N provide high critical pitting and crevice corrosion temperatures in seawater',
      'Minimum yield strength of 300–310 MPa and minimum tensile strength of 650–655 MPa—substantially stronger than 316L or 904L',
      'Copper addition (0.50–1.00%) augments resistance to reducing acids',
      'Fully austenitic structure retains cryogenic toughness without the sub-zero brittle transition of duplex steels',
    ],
    advantages: [
      'Replaces nickel-base alloys in many seawater cooling, reverse-osmosis desalination, and bleach-plant applications at competitive cost',
      'High resistance to chloride stress-corrosion cracking and turbulent seawater erosion-corrosion',
      'Lower wall-thickness design allowance than 316L or 904L owing to nitrogen solid-solution strengthening',
    ],
    limitations: [
      'Autogenous welding without over-alloyed nickel filler (ERNiCrMo-3 / Alloy 625 or ERNiCrMo-10 / C-22) leads to molybdenum segregation in weld metal and reduced pitting resistance',
      'Avoid sustained exposure in 600–1000 °C where intermetallic sigma/chi phases precipitate rapidly',
    ],
    heatTreatment: 'Solution anneal at 1150–1200 °C followed by rapid water quenching.',
    weldingAndFabrication:
      'Always weld with over-alloyed Ni-Cr-Mo consumables (AWS ERNiCrMo-3 / ERNiCrMo-10) to prevent weld-metal Mo depletion; control interpass temperature ≤ 100 °C and use argon + 1–2% N₂ shielding where qualified.',
    surfaceFinishes: ['No. 1 / 1D (plate)', '2B (sheet)', 'Solution Annealed & Pickled (pipes, tubes, fittings, flanges)', 'Peeled / Turned (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with certified 6.0–6.5% Mo and 0.18–0.22% N', 'ASTM G48 Method A ferric chloride pitting test, PMI, and NDT on enquiry'],
    packagingAndSupply: 'High-alloy segregated packing with heat/UNS S31254 marking, end caps, and fumigated export crates.',
    applicationDetails: [
      { sector: 'Desalination & Water Treatment', explanation: 'High-pressure seawater reverse-osmosis (SWRO) manifolds, brine heaters, and intake piping resisting warm chloride crevices.' },
      { sector: 'Marine & Offshore', explanation: 'Seawater firefighting headers, ballast piping, and offshore cooling-water heat exchangers.' },
      { sector: 'Chemical & Pulp Bleaching', explanation: 'Chlorine-dioxide bleach-plant washers, tall-oil distillation columns, and FGD scrubber internals.' },
    ],
  },

  /* ========================================================================
     DUPLEX & SUPER DUPLEX STEEL (4 Grades)
     ======================================================================== */
  'duplex-s31803': {
    gradeId: 'duplex-s31803',
    overview:
      'Duplex S31803 (UNS S31803 / EN 1.4462) is the original 22% chromium ferritic-austenitic duplex stainless steel combining 450 MPa minimum yield strength with strong resistance to chloride stress-corrosion cracking and pitting across oil & gas, chemical, and marine process equipment.',
    keyCharacteristics: [
      'Balanced ~50% ferrite / ~50% austenite microstructure delivering ≥ 450 MPa yield strength and ≥ 620 MPa tensile strength',
      '21–23% Cr, 2.5–3.5% Mo, and 0.08–0.20% N provide markedly higher chloride SCC and pitting resistance than 316L',
      'Lower thermal expansion (~13.5 μm/m·K) than austenitic steels reduces thermal-cycling stresses in heat exchangers',
    ],
    advantages: [
      'High yield strength permits thinner pipe walls and lighter pressure-vessel shells compared with 316L',
      'Lower nickel content (4.5–6.5%) reduces price volatility relative to high-nickel austenitics',
      'Dual-certified S31803/S32205 availability satisfies both legacy S31803 drawings and stricter S32205 requirements',
    ],
    limitations: [
      'Wider allowable Cr/Mo/N minimums than S32205—for critical chloride projects, verify dual certification to UNS S32205',
      'Operating temperature window restricted to approx. −50 °C to +250–300 °C due to 475 °C embrittlement and sub-zero toughness drop',
    ],
    heatTreatment:
      'Solution anneal at 1020–1100 °C followed by rapid water quenching to restore balanced ferrite-austenite phases free of sigma phase.',
    weldingAndFabrication:
      'Weld using over-alloyed 2209 duplex filler (AWS ER2209 / E2209) with controlled heat input (0.5–2.5 kJ/mm) and interpass temperature ≤ 150 °C to preserve 35–65% ferrite balance.',
    surfaceFinishes: ['No. 1 / 1D (plate)', '2B (sheet)', 'Solution Annealed & Pickled (pipes, tubes, fittings, flanges)', 'Peeled / Bright Drawn (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC', 'ASTM A923 detrimental intermetallic tests, ASTM E562 ferrite check, ASTM G48 pitting, and Charpy impact on enquiry'],
    packagingAndSupply: 'Heat-traceable export packing with end protection and clear UNS S31803 / EN 1.4462 markings.',
    applicationDetails: [
      { sector: 'Oil & Gas', explanation: 'Process flowlines, separators, and sour-compatible manifolds (within NACE MR0175 limits) benefiting from high yield strength and chloride SCC resistance.' },
      { sector: 'Chemical Processing', explanation: 'Heat exchangers, cargo tanks, and process piping handling chloride-contaminated organic and inorganic streams.' },
      { sector: 'Marine & Desalination', explanation: 'Brackish cooling-water piping, pump shafts, and evaporator vessels.' },
    ],
  },

  'duplex-s32205': {
    gradeId: 'duplex-s32205',
    overview:
      'Duplex S32205 (UNS S32205 / EN 1.4462) refines the 2205 duplex composition with tightened minimums for chromium (22.0%), molybdenum (3.0%), and nitrogen (0.14%) plus higher minimum tensile strength (655 MPa), ensuring repeatable corrosion resistance and weld heat-affected zone phase stability.',
    keyCharacteristics: [
      'Tightened Cr (22–23%), Mo (3.0–3.5%), and N (0.14–0.20%) deliver consistent PREN ≥ 35',
      'Minimum 655 MPa tensile strength and 450 MPa yield strength under ASTM A240, A790, and A479',
      'Strong resistance to chloride stress-corrosion cracking, erosion-corrosion, and corrosion fatigue',
    ],
    advantages: [
      'Eliminates the lower-end Cr/Mo/N chemistry risk present in legacy S31803 specifications',
      'Allows significant weight and wall-thickness reduction on offshore topside piping, vessels, and forged rings',
      'Widely accepted under ASME BPVC, NACE MR0175 / ISO 15156 (within hardness/temperature boundaries), and European PED',
    ],
    limitations: [
      'Service temperature capped at ~250–300 °C to prevent 475 °C alpha-prime embrittlement',
      'Higher springback during cold bending and higher cutting forces during machining than 316L',
    ],
    heatTreatment: 'Solution anneal at 1040–1100 °C followed by rapid water quenching.',
    weldingAndFabrication:
      'Weld with AWS ER2209 / E2209 consumables (higher nickel promotes austenite reformation), maintaining controlled heat input and ≤ 150 °C interpass temperature.',
    surfaceFinishes: ['No. 1 / 1D (plate)', '2B (sheet)', 'Solution Annealed & Pickled (pipes, tubes, fittings, flanges)', 'Peeled / Ground (bars & rings)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with PREN and chemistry', 'ASTM A923 Methods A/B/C, ASTM E562 ferrite-austenite ratio, ASTM G48 pitting, and PMI on enquiry'],
    packagingAndSupply: 'Packed in fumigated export crates or strapped bundles with end caps and UNS S32205 / F60 markings.',
    applicationDetails: [
      { sector: 'Oil & Gas', explanation: 'Offshore topside process piping, gathering lines, separators, and forged flanges/rings combining high strength with chloride SCC immunity.' },
      { sector: 'Chemical & Petrochemical', explanation: 'Heat exchangers, pressure vessels, and brine/acid-chloride reactors.' },
      { sector: 'Desalination & Pulp/Paper', explanation: 'High-pressure RO feed headers, digesters, and chemical-recovery equipment.' },
    ],
  },

  'super-duplex-s32750': {
    gradeId: 'super-duplex-s32750',
    overview:
      'Super Duplex S32750 (UNS S32750 / 2507 / EN 1.4410) is a 25% Cr, 4% Mo, high-nitrogen (0.24–0.32% N) ferritic-austenitic super duplex stainless steel engineered for severe chloride, seawater, subsea oil & gas, and high-pressure desalination service requiring PREN ≥ 40 and 550 MPa minimum yield strength.',
    keyCharacteristics: [
      'High Cr (24–26%), Mo (3–5%), and N (0.24–0.32%) achieve PREN ≥ 40–42 for severe seawater pitting and crevice resistance',
      'Minimum 550 MPa (80 ksi) yield strength and 795–800 MPa (116 ksi) tensile strength in solution-annealed condition',
      'Low thermal expansion (~13.0 μm/m·K) and strong resistance to erosion-corrosion and fatigue',
    ],
    advantages: [
      'Substantially higher strength and pitting resistance than Duplex 2205, reducing wall thickness in high-pressure subsea and SWRO systems',
      'Cost-effective alternative to nickel-base superalloys in ambient-to-moderate temperature seawater service',
    ],
    limitations: [
      'Maximum continuous operating temperature restricted to ~250 °C due to 475 °C embrittlement and rapid sigma-phase precipitation in 600–950 °C',
      'Demands rigorous welding procedure control (low heat input, ≤ 100–120 °C interpass, 2509 super-duplex filler) and qualified mill heat treatment',
    ],
    heatTreatment: 'Solution anneal at 1050–1125 °C followed by rapid water quenching.',
    weldingAndFabrication:
      'Use over-alloyed super-duplex consumables (AWS ER2594 / E2594) with strictly controlled arc energy (0.2–1.5 kJ/mm), argon + 2% N₂ shielding where qualified, and interpass ≤ 100 °C.',
    surfaceFinishes: ['No. 1 / 1D (plate)', 'Solution Annealed, Quenched & Pickled (pipes, tubes, fittings, flanges)', 'Peeled / Proof-Machined (bars & rings)'],
    inspectionAndTesting: ['EN 10204 3.1 / 3.2 MTC', 'ASTM G48 Method A (typically at 50 °C for parent metal when specified), ASTM A923, Charpy V-notch at −46 °C, ferrite count, and NORSOK M-630 on order'],
    packagingAndSupply: 'Traceable UNS S32750 / F53 stamping, protected flange faces/pipe bevels, and export wooden crates.',
    applicationDetails: [
      { sector: 'Offshore Oil & Gas', explanation: 'Subsea umbilical tubing, seawater injection manifolds, risers, and high-pressure forged F53 flanges & rings.' },
      { sector: 'Desalination', explanation: 'High-pressure seawater reverse-osmosis (SWRO) headers, pump shafts, and brine-concentrator heat exchangers.' },
      { sector: 'Chemical Processing', explanation: 'Chloride-rich reactors, seawater-cooled condensers, and corrosive mechanical agitator shafts.' },
    ],
  },

  'super-duplex-s32760': {
    gradeId: 'super-duplex-s32760',
    overview:
      'Super Duplex S32760 (UNS S32760 / Zeron 100 / EN 1.4501) is a tungsten- and copper-alloyed 25% Cr super duplex stainless steel with a mandatory minimum PREN ≥ 40, pairing 550 MPa minimum yield strength with broad resistance to both warm seawater chlorides and reducing mineral acids.',
    keyCharacteristics: [
      'Deliberate additions of Tungsten (0.50–1.00%) and Copper (0.50–1.00%) enhance resistance to reducing acids (sulfuric/hydrochloric mixtures) and crevice corrosion',
      'Mandatory PREN = %Cr + 3.3(%Mo + 0.5%W) + 16(%N) ≥ 40 under ASTM specifications',
      'Minimum 550 MPa yield strength, ≥ 750 MPa tensile strength, and ≥ 25% elongation in ASTM A240/A790/A182 F55',
    ],
    advantages: [
      'Broader resistance to contaminated reducing-acid streams than copper-free S32750 while retaining seawater immunity',
      'Higher specified minimum elongation (25%) in ASTM A240/A182 F55 than S32750 (15%)',
      'Proven track record in offshore subsea systems, FGD scrubbers, and sour-service piping (within NACE limits)',
    ],
    limitations: [
      'Maximum continuous operating temperature restricted to ~250 °C to prevent alpha-prime and sigma-phase embrittlement',
      'Requires tightly controlled welding parameters and qualified super-duplex consumables matching W/Cu chemistry',
    ],
    heatTreatment: 'Solution anneal at 1070–1140 °C followed by rapid water quenching.',
    weldingAndFabrication:
      'Weld using matching W/Cu-bearing super-duplex consumables (AWS ER2594 / Zeron 100X type) with strict heat-input limits and interpass temperature ≤ 100 °C.',
    surfaceFinishes: ['No. 1 / 1D (plate)', 'Solution Annealed, Quenched & Pickled (pipes, tubes, fittings, flanges)', 'Peeled / Turned (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 / 3.2 MTC with verified PREN ≥ 40', 'ASTM G48 Method A pitting, ASTM E562 ferrite balance, Charpy impact at −46 °C, and PMI on enquiry'],
    packagingAndSupply: 'Individual UNS S32760 / F55 heat marking and moisture-protected export timber crates.',
    applicationDetails: [
      { sector: 'Offshore Oil & Gas', explanation: 'Subsea manifolds, produced-water piping, firewater systems, and F55 forged flanges/valves exposed to seawater and sour hydrocarbons.' },
      { sector: 'Chemical & Pollution Control', explanation: 'Flue-gas desulfurization (FGD) scrubbers, sulfuric/phosphoric acid coolers, and mixed chloride-acid process lines.' },
      { sector: 'Marine & Desalination', explanation: 'Seawater pumps, desalination brine piping, and marine shafting.' },
    ],
  },

  /* ========================================================================
     CARBON STEEL (4 Grades)
     ======================================================================== */
  'cs-a106-b': {
    gradeId: 'cs-a106-b',
    overview:
      'ASTM A106 Grade B (UNS K03006) is the global benchmark specification for seamless killed carbon steel pipe intended for elevated-temperature steam, refinery, petrochemical, and power-plant pressure piping. In complete piping systems, A106 Grade B pipe is paired with mating ASTM A234 WPB butt-weld fittings and ASTM A105 forged flanges.',
    keyCharacteristics: [
      'Killed carbon steel (Si ≥ 0.10%) manufactured strictly as seamless pipe under ASTM A106/A106M',
      '415 MPa (60 ksi) minimum tensile strength and 240 MPa (35 ksi) minimum yield strength',
      'Designed for bending, flanging, and elevated-temperature pressure service up to ~400–425 °C',
    ],
    advantages: [
      'Seamless construction eliminates longitudinal weld-seam vulnerability under high pressure and thermal cycling',
      'Universally supported by ASME B31.1 / B31.3 piping codes, A234 WPB fittings, and A105 forged flanges',
      'Economical strength and high thermal conductivity (~45.5 W/m·K) for refinery and utility steam distribution',
    ],
    limitations: [
      'Unalloyed carbon steel corrodes in wet or aggressive chemical service without corrosion allowance, inhibition, or coatings',
      'Standard A106 Grade B does not require low-temperature Charpy impact testing by default—use ASTM A333 Grade 6 for sub-zero cryogenic/low-temp piping',
      'Continuous service above ~425 °C risks carbide graphitization; step up to ASTM A335 P11/P22 chrome-moly steel',
    ],
    heatTreatment:
      'Hot-finished pipe needs no mandatory heat treatment unless ordered; cold-drawn pipe is heat-treated at ≥ 650 °C after final cold draw per ASTM A106.',
    weldingAndFabrication:
      'Readily welded with standard SMAW (E6010/E7018), GTAW (ER70S-2/6), GMAW, and SAW procedures; preheat and PWHT apply for heavy wall thicknesses (> 19 mm) per ASME B31.3.',
    surfaceFinishes: ['Hot-Finished Mill Black / Bare', 'Light Rust-Preventive Mill Varnish', 'External Epoxy / 3LPE Coating (enquiry-based)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with heat analysis and tensile properties', 'Mandatory hydrostatic or NDT electric test, plus flattening/bend tests per ASTM A106', 'Supplementary UT/MT/Charpy impact on order'],
    packagingAndSupply:
      'Supplied with beveled or plain ends, plastic end caps, stenciled standard/heat/schedule markings, and strapped export bundles.',
    applicationDetails: [
      { sector: 'Oil & Gas / Refining', explanation: 'Process steam headers, refinery transfer piping, boiler feedwater lines, and utility manifolds paired with A234 WPB fittings and A105 flanges.' },
      { sector: 'Power Generation', explanation: 'Main and auxiliary steam lines, condensate systems, and high-pressure feedwater piping below alloy-steel temperature thresholds.' },
      { sector: 'Petrochemical & Process Plants', explanation: 'General high-temperature hydrocarbon, thermal-oil, and compressed-gas piping networks.' },
    ],
  },

  'cs-api-5l-b': {
    gradeId: 'cs-api-5l-b',
    overview:
      'API 5L Grade B (ISO 3183 L245) is the foundational carbon steel line-pipe grade governing seamless and welded steel pipes for onshore and offshore oil, natural gas, and industrial water transmission pipelines, available in Product Specification Levels PSL1 and stricter PSL2.',
    keyCharacteristics: [
      'Harmonized with ISO 3183 L245 (245 MPa min yield strength, 415 MPa min tensile strength)',
      'Covers both Seamless and Welded (ERW / SAW) technical product classifications across ASME B36.10M schedules',
      'PSL2 enforces stricter C/P/S ceilings, controlled Carbon Equivalent (CE), upper strength ceilings, mandatory Charpy impact toughness, and full-body NDT',
    ],
    advantages: [
      'Dual/triple-certified pipe (API 5L Gr. B / ASTM A106 Gr. B / ASTM A53 Gr. B) simplifies multi-code procurement when specified',
      'Controlled PSL2 carbon equivalent supports reliable field girth welding on long-distance pipelines',
    ],
    limitations: [
      'Requires external corrosion coating (FBE / 3LPE) and cathodic protection for buried or subsea deployment',
      'Wet sour-gas (H₂S) pipelines require explicit API 5L Annex H / NACE MR0175 sour-service qualification at order stage',
    ],
    heatTreatment:
      'Supplied as-rolled, normalizing-rolled, normalized, or thermomechanical-rolled depending on pipe manufacturing route and PSL1/PSL2 specification.',
    weldingAndFabrication:
      'Engineered for high-productivity field girth welding using cellulosic (E6010) or low-hydrogen (E7018) electrodes and automatic GMAW; verify PSL2 CE(IIW) / CE(Pcm) for preheat planning.',
    surfaceFinishes: ['Bare Black / Mill Varnished', 'Beveled Ends for Field Welding', 'External 3LPE / FBE / Coal-Tar Epoxy Coating (coordinated on enquiry)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with PSL1 or PSL2 compliance', 'Hydrostatic testing, ultrasonic/radiographic weld NDT, and PSL2 Charpy V-notch impact tests'],
    packagingAndSupply: 'Supplied with beveled end protectors, stenciled API 5L grade/PSL/heat markings, and bundled or loose-pipe export loading.',
    applicationDetails: [
      { sector: 'Oil & Gas Transmission', explanation: 'Cross-country crude oil, refined product, and natural-gas gathering and distribution pipelines.' },
      { sector: 'Petrochemical & Terminals', explanation: 'Tank-farm transfer lines, jetty loading arms, and refinery utility corridors paired with A234 WPB fittings and A105 flanges.' },
      { sector: 'Industrial Water & Slurry', explanation: 'High-pressure cooling water, firefighting mains, and process-water conveyance lines.' },
    ],
  },

  'cs-a516-70': {
    gradeId: 'cs-a516-70',
    overview:
      'ASTM A516 Grade 70 (UNS K02700 / ASME SA-516 Gr. 70) is the industry-standard fine-grain killed carbon steel plate for moderate- and lower-temperature boilers, pressure vessels, heat-exchanger shells, and storage spheres where reliable notch toughness is essential.',
    keyCharacteristics: [
      '485–620 MPa (70–90 ksi) tensile strength range and 260 MPa (38 ksi) minimum yield strength',
      'Killed fine-grain steelmaking practice improves low-temperature Charpy V-notch impact toughness',
      'Normalization is mandatory per ASTM A516 for plates > 40 mm (1.5 in.) thickness and available on lighter gauges when impact-tested',
    ],
    advantages: [
      'Widely approved under ASME Section VIII pressure-vessel design rules worldwide',
      'Available in HIC-resistant (NACE TM0284) and ultrasonic-tested (ASTM A578) qualities when specified for sour refinery vessels',
      'Readily rolled into cylindrical shells, formed into dished circles/heads, and welded cleanly',
    ],
    limitations: [
      'Unprotected carbon steel requires internal cladding, lining, or corrosion allowance for acidic/corrosive vessel media',
      'Thick plates require preheating and Post-Weld Heat Treatment (PWHT) per ASME Section VIII UCS-56 rules',
    ],
    heatTreatment:
      'Plates ≤ 40 mm are normally supplied as-rolled (normalized if specified for impact toughness); plates > 40 mm are normalized at ~885–925 °C per ASTM A516.',
    weldingAndFabrication:
      'Weldable by SMAW (E7018), SAW, GMAW, and FCAW using low-hydrogen consumables to avoid hydrogen cracking; apply ASME-mandated preheat and PWHT for thick shells.',
    surfaceFinishes: ['Hot-Rolled Mill Scale', 'Shot-Blasted SA 2.5 & Zinc-Silicate Shop Primed (enquiry-based)'],
    inspectionAndTesting: ['EN 10204 3.1 / 3.2 MTC', 'Charpy V-notch impact testing (e.g., −46 °C), straight-beam ultrasonic testing (ASTM A578), and NACE HIC testing on order'],
    packagingAndSupply: 'Hard-stamped with heat/plate numbers, shipped loose or on heavy timber dunnage for mill plates, circles, and cut rings.',
    applicationDetails: [
      { sector: 'Oil & Gas / Refining', explanation: 'Separators, knockout drums, sour-gas absorbers (with HIC testing), and LPG storage spheres.' },
      { sector: 'Chemical & Petrochemical', explanation: 'Pressure reactors, distillation columns, heat-exchanger shells, and cut dished-head circles.' },
      { sector: 'Power Generation & Boilers', explanation: 'Steam drums, deaerators, and industrial boiler shells operating at moderate pressures and temperatures.' },
    ],
  },

  'cs-a36': {
    gradeId: 'cs-a36',
    overview:
      'ASTM A36 (UNS K02600) is the foundational mild carbon structural steel covering hot-rolled plates, sheets, solid bars, and structural profiles (angles, channels, beams) for bolted, riveted, and welded buildings, bridges, equipment skids, and general fabrication.',
    keyCharacteristics: [
      '250 MPa (36 ksi) minimum yield strength (for sections ≤ 200 mm) and 400–550 MPa (58–80 ksi) tensile strength',
      'Predictable ductility (≥ 23% elongation in 50 mm for plates/bars) enabling cold bending, shearing, and punching',
      'Readily weldable across all standard structural shop and field welding processes',
    ],
    advantages: [
      'High commercial availability across plates, sheets, round/flat/square bars, and structural angles, channels, and beams',
      'Lower material and fabrication cost for load-bearing structures, platforms, machinery bases, and pipe racks',
    ],
    limitations: [
      'Not approved as a substitute for pressure-retaining vessel plate (ASTM A516) or high-temperature piping',
      'Requires surface protection (industrial primer/epoxy paint or hot-dip galvanizing) against atmospheric rusting',
    ],
    heatTreatment: 'Supplied in the hot-rolled structural condition; thermal stress relief may be applied after heavy welded fabrication.',
    weldingAndFabrication:
      'Excellent weldability via SMAW, GMAW, FCAW, and SAW (AWS D1.1 structural code) using standard E70XX / ER70S consumables; preheat heavy sections (> 25–40 mm) as required by AWS D1.1.',
    surfaceFinishes: ['Hot-Rolled Mill Scale', 'Shot-Blasted & Primed or Hot-Dip Galvanized (enquiry-based)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC certifying heat chemistry and tensile properties per ASTM A36/A6', 'Dimensional, straightness, and visual surface inspection'],
    packagingAndSupply: 'Strapped bundles for bars/sections and timber-dunnaged lifts for plates and sheets with heat identification.',
    applicationDetails: [
      { sector: 'Construction & Infrastructure', explanation: 'Industrial building frames, pipe racks, mezzanines, walkways, gussets, and equipment platforms.' },
      { sector: 'General Engineering & Fabrication', explanation: 'Heavy machine bases, skids, welded brackets, anchor plates, and warehouse racking.' },
      { sector: 'Marine & Port Infrastructure', explanation: 'Coated/galvanized dockside frames, fenders, and non-submerged structural assemblies.' },
    ],
  },

  /* ========================================================================
     ALLOY STEEL (4 Grades)
     ======================================================================== */
  'as-p11': {
    gradeId: 'as-p11',
    overview:
      'Alloy Steel P11 (ASTM A335 P11 / UNS K11597) is a 1¼% chromium–½% molybdenum seamless ferritic alloy steel engineered for elevated-temperature steam piping and refinery process service up to ~550–590 °C, paired with ASTM A213 T11 boiler tubes, A234 WP11 fittings, and A182 F11 forged flanges.',
    keyCharacteristics: [
      '1.00–1.50% Cr and 0.44–0.65% Mo improve creep-rupture strength, oxidation resistance, and hydrogen-attack immunity over carbon steel',
      '415 MPa min tensile strength and 205 MPa min yield strength in A335 P11 pipe and A213 T11 tube (up to 485 MPa / 275 MPa in A182 F11 Class 2 flanges)',
      'Higher silicon (0.50–1.00%) enhances high-temperature steam scaling resistance',
    ],
    advantages: [
      'Cost-effective upgrade over ASTM A106 Grade B carbon steel when service temperatures exceed ~425 °C',
      'Complete ASME piping-system ecosystem (A335 P11 pipe, A213 T11 tube, A234 WP11 fittings, A182 F11 flanges)',
    ],
    limitations: [
      'Air-hardening tendency requires controlled preheating (~150–200 °C) and mandatory Post-Weld Heat Treatment (PWHT ~675–720 °C) to prevent weld cracking',
      'Lower creep strength and hydrogen-attack ceiling than 2¼Cr–1Mo (P22) above ~550–565 °C',
    ],
    heatTreatment: 'Full or isothermal annealed, or normalized and tempered (tempering ≥ 650 °C) per ASTM A335 / A213.',
    weldingAndFabrication:
      'Weld using matching 1.25Cr–0.5Mo low-hydrogen consumables (AWS E8018-B2 / ER80S-B2) with mandatory preheat, interpass control, and PWHT per ASME B31.1 / B31.3.',
    surfaceFinishes: ['Hot-Finished Seamless Black / Descaled', 'Beveled Ends (pipes & fittings)', 'CNC Serrated RF/RTJ Faces (A182 F11 flanges)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with verified Cr/Mo chemistry and heat-treatment chart', 'PMI (critical to differentiate P11 from carbon steel/P22), hydrostatic/UT NDT, and hardness verification'],
    packagingAndSupply: 'Color-coded and stenciled with grade/heat number, capped ends, and strapped export bundles or timber cases.',
    applicationDetails: [
      { sector: 'Power Generation', explanation: 'Superheater/reheater boiler tubes (A213 T11), main steam headers, and high-temperature turbine piping.' },
      { sector: 'Oil & Gas / Refining', explanation: 'Catalytic-reformer transfer lines, hydrotreater heat-exchanger tubing, and hot hydrocarbon process loops.' },
      { sector: 'Petrochemical', explanation: 'Elevated-temperature process heaters and high-pressure steam distribution networks.' },
    ],
  },

  'as-p22': {
    gradeId: 'as-p22',
    overview:
      'Alloy Steel P22 (ASTM A335 P22 / UNS K21590) is a 2¼% chromium–1% molybdenum ferritic chrome-moly steel engineered for severe high-temperature steam generation and refinery hydroprocessing up to ~580–600 °C, matched with ASTM A213 T22 tubes, A234 WP22 fittings, and A182 F22 flanges.',
    keyCharacteristics: [
      '1.90–2.60% Cr and 0.87–1.13% Mo deliver higher elevated-temperature creep strength and Nelson-curve hydrogen resistance than P11',
      'Silicon strictly capped at ≤ 0.50% (distinct from P11) to control temper embrittlement',
      '415 MPa min tensile / 205 MPa min yield in A335 P22 & A213 T22 (515 MPa / 310 MPa in A182 F22 Class 3 flanges)',
    ],
    advantages: [
      'Industry-proven creep-rupture stability in high-pressure utility boilers and refinery hydrocrackers',
      'Better resistance to high-temperature sulfidation and oxidation scaling than carbon steel or P11',
    ],
    limitations: [
      'Strict welding controls: requires preheating (~175–230 °C), low-hydrogen consumables, and mandatory PWHT (~690–740 °C)',
      'Prolonged operation in 375–575 °C requires attention to temper embrittlement (low J-factor / step-cooling tests where specified for heavy reactors)',
    ],
    heatTreatment: 'Full or isothermal annealed, or normalized and tempered (tempering ≥ 675 °C) per ASTM A335 / A213.',
    weldingAndFabrication:
      'Weld using matching 2.25Cr–1Mo low-hydrogen consumables (AWS E9018-B3 / ER90S-B3) with strict preheat, interpass maintenance, and ASME code PWHT.',
    surfaceFinishes: ['Hot-Finished Seamless Black / Descaled', 'Beveled Ends (pipes & fittings)', 'Machined RF/RTJ Faces (A182 F22 flanges)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with Cr/Mo analysis and heat-treatment records', '100% PMI, ultrasonic/hydrostatic NDT, and hardness verification on order'],
    packagingAndSupply: 'Heat-stenciled and end-capped in strapped bundles or export timber cases.',
    applicationDetails: [
      { sector: 'Power Generation', explanation: 'High-pressure superheater/reheater steam pipes (A335 P22), boiler tubes (A213 T22), and F22 forged manifold flanges.' },
      { sector: 'Refining & Petrochemical', explanation: 'Hydrocracker and hydrotreater high-temperature hydrogen-service piping and exchanger bundles.' },
    ],
  },

  'as-4140': {
    gradeId: 'as-4140',
    overview:
      'Alloy Steel 4140 (AISI 4140 / UNS G41400 / EN 42CrMo4) is a versatile 1% chromium–0.2% molybdenum medium-carbon engineering steel valued for its combination of hardenability, fatigue strength, abrasion resistance, and machinability across shafts, spindles, gears, studs, and forged rings.',
    keyCharacteristics: [
      '0.38–0.43% C, 0.80–1.10% Cr, and 0.15–0.25% Mo respond reliably to oil quenching and tempering',
      'Annealed baseline (~655 MPa TS / ~197 HBW) machines cleanly; quenched & tempered ASTM A434 Class BC reaches ≥ 860 MPa tensile and ≥ 725 MPa yield strength',
      'Accepts induction hardening and gas nitriding for wear-resistant surface layers',
    ],
    advantages: [
      'High strength-to-cost ratio for heavy-duty shafts, oilfield drill collars, bolts/studs, and hydraulic components',
      'Available across round, flat, and hex bars, alloy plates, and seamless forged rings',
    ],
    limitations: [
      'Medium carbon (0.40%) makes welding prone to heat-affected zone cracking without preheating (~250–350 °C) and post-weld tempering',
      'Not corrosion resistant—requires oil protection, plating, phosphating, or industrial coating in exposed environments',
    ],
    heatTreatment:
      'Anneal at ~815–845 °C; normalize at ~870–900 °C; austenitize at ~840–860 °C, oil quench, and temper (425–650 °C) to achieve target hardness/strength.',
    weldingAndFabrication:
      'Machine primarily in annealed or pre-hardened (28–32 HRC) state. If welding is unavoidable, use low-hydrogen consumables with mandatory preheat and immediate post-weld stress relief/tempering.',
    surfaceFinishes: ['Hot-Rolled Black', 'Peeled / Smooth Turned', 'Cold-Drawn Bright', 'Proof-Machined Forged Rings'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with chemistry, heat-treatment condition, tensile, and hardness (HBW/HRC)', 'Ultrasonic inspection (ASTM A388 / AMS 2631) and Charpy impact on enquiry'],
    packagingAndSupply: 'Coated with rust-preventive oil film, heat-stamped, and shipped in strapped bundles or wooden boxes.',
    applicationDetails: [
      { sector: 'Oil & Gas', explanation: 'Downhole drill collars, kelly bars, valve bonnets, high-strength studs (ASTM A193 B7 alignment), and forged subsea rings.' },
      { sector: 'Heavy Machinery & Automotive', explanation: 'Drive shafts, spindles, axles, heavy gears, hydraulic tie rods, and coupling hubs.' },
      { sector: 'Tooling & General Engineering', explanation: 'Die holders, bolster plates, heavy-duty hex fasteners, and wear-resistant pins.' },
    ],
  },

  'as-4340': {
    gradeId: 'as-4340',
    overview:
      'Alloy Steel 4340 (AISI 4340 / UNS G43400 / EN 34CrNiMo6 closest) is a nickel-chromium-molybdenum ultra-high-strength engineering steel providing deep through-hardenability, high fatigue endurance, and superior impact toughness in large-diameter shafts, gears, and forged rings.',
    keyCharacteristics: [
      '1.65–2.00% nickel addition enables deep uniform through-hardening in heavy cross-sections where 4140 loses core strength',
      'Quenched & tempered ASTM A434 Class BD delivers ≥ 1035 MPa (150 ksi) tensile and ≥ 895 MPa (130 ksi) yield strength',
      'Retains good low-temperature impact toughness and torsional fatigue resistance at high strength levels',
    ],
    advantages: [
      'Maintains uniform mechanical properties from surface to core in large forged shafts and rings',
      'Superior shock-load and fatigue resistance compared with plain Cr-Mo steels',
    ],
    limitations: [
      'Very high hardenability requires strict preheat (~300–370 °C) and immediate PWHT if welded—normally avoided in welded assemblies',
      'High-strength Q&T conditions (> 32–35 HRC) require care against hydrogen embrittlement during electroplating or sour exposure',
    ],
    heatTreatment:
      'Anneal at ~830 °C for machining; austenitize at ~830–860 °C, oil quench, and temper between 425–650 °C depending on required tensile/hardness level.',
    weldingAndFabrication:
      'Best machined in the annealed (~217 HBW) or pre-hardened condition prior to final grinding. Welding is generally discouraged in hardened states; when required, perform strictly in annealed state followed by full re-heat-treatment.',
    surfaceFinishes: ['Hot-Rolled Black', 'Peeled / Rough-Turned', 'Proof-Machined Rings', 'Rust-Preventive Oiled Finish'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with chemistry, heat-treatment charts, tensile, and hardness', '100% Ultrasonic examination (ASTM A388) and MPI on enquiry'],
    packagingAndSupply: 'Rust-inhibited, individually heat-marked, and secured in export wooden crates or reinforced skids.',
    applicationDetails: [
      { sector: 'Aerospace & Defense', explanation: 'Landing-gear forgings, structural actuators, rotor shafts, and high-stress transmission components.' },
      { sector: 'Oil & Gas / Mining', explanation: 'Heavy-duty rotating shafts, rock-drill components, high-torque couplings, and forged gear rings.' },
      { sector: 'Power Transmission & Heavy Industry', explanation: 'Heavy industrial gear blanks, turbine/compressor shafts, and high-load press rams.' },
    ],
  },
}
