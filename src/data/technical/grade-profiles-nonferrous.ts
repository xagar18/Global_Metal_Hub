/**
 * Global Metal Hub — Detailed Grade Technical Profiles (Non-Ferrous & Superalloys — 28 Grades)
 *
 * Covers Aluminium (9), Brass (3), Copper (3), Nickel Alloys (2), Inconel (3),
 * Hastelloy (2), Monel (2), Incoloy (2), and Titanium (2).
 */

import type { GradeTechnicalProfile } from '../../types/technical.ts'

export const NONFERROUS_GRADE_PROFILES: Readonly<
  Record<string, GradeTechnicalProfile>
> = {
  /* ========================================================================
     ALUMINIUM (9 Grades)
     ======================================================================== */
  'al-1100': {
    gradeId: 'al-1100',
    overview:
      'Aluminium 1100 (AA 1100 / UNS A91100) is commercially pure wrought aluminium (≥ 99.0% Al) offering high thermal conductivity (222 W/m·K), exceptional cold formability and deep-drawing ductility, and strong atmospheric and chemical corrosion resistance.',
    keyCharacteristics: [
      'Minimum 99.0% aluminium purity delivering ~222 W/m·K thermal conductivity and ~59% IACS electrical conductivity',
      'Non-heat-treatable; strength is controlled via cold work (O annealed to H14/H18 strain-hardened tempers)',
      'Outstanding deep-drawing, spinning, and roll-forming workability with low springback',
    ],
    advantages: [
      'Highly resistant to atmospheric corrosion, food contact media, and many neutral/mild chemical environments',
      'Lightweight (2.71 g/cm³), non-sparking, reflective, and easily welded or brazed',
    ],
    limitations: [
      'Low structural strength (110–145 MPa in H14 temper)—not suited for load-bearing structural frames (evaluate 5083, 6061, or 6082)',
      'Soft annealed state can be gummy during high-speed CNC machining (H14/H18 tempers machine more cleanly)',
    ],
    heatTreatment: 'Non-heat-treatable. Full annealing performed at ~345 °C; no quench required.',
    weldingAndFabrication:
      'Readily welded via GTAW and GMAW using ER1100 or ER4043 filler wire; exceptional cold formability in O and H14 tempers.',
    surfaceFinishes: ['Mill Finish', 'Bright / Decorative Anodizing Quality', 'PVC Protective Film (sheets & circles)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC certifying ≥ 99.0% Al, temper, and ASTM B209/B211 tensile results', 'Thickness, flatness, and visual inspection'],
    packagingAndSupply: 'Kraft-interleaved or PVC-filmed sheets/circles and strapped export pallets with moisture-barrier wrapping to prevent water-stain oxidation.',
    applicationDetails: [
      { sector: 'Chemical & Food Processing', explanation: 'Deep-drawn process pans, chemical storage linings, tank covers, and food-handling equipment exploiting high purity and corrosion resistance.' },
      { sector: 'HVAC & Heat Transfer', explanation: 'Heat-exchanger fin stock, thermal reflectors, and ducting leveraging 222 W/m·K thermal conductivity.' },
      { sector: 'Electrical & Fabrication', explanation: 'Spun lighting housings, nameplates, decorative trim, and lightweight non-structural formed parts.' },
    ],
  },

  'al-2024': {
    gradeId: 'al-2024',
    overview:
      'Aluminium 2024 (AA 2024 / UNS A92024) is a high-strength copper-alloyed (3.8–4.9% Cu) heat-treatable 2xxx series aluminium alloy renowned for its fatigue resistance, fracture toughness, and high strength-to-weight ratio in aerospace and precision machined components.',
    keyCharacteristics: [
      'Heat-treatable Al-Cu-Mg alloy achieving ≥ 440 MPa tensile and ≥ 290 MPa yield strength in T3/T351 tempers',
      'Strong fatigue-crack-growth resistance under cyclic structural loading',
      'Excellent CNC machinability in T3/T351/T4 tempers producing crisp chip control and fine finishes',
    ],
    advantages: [
      'High structural strength-to-weight ratio (~2.78 g/cm³ density) ideal for stiffness- and fatigue-driven designs',
      'T351 stress-relieved plate minimizes distortion during heavy pocket machining',
    ],
    limitations: [
      'Lower corrosion resistance than 5xxx/6xxx series due to high copper content—commonly protected with anodizing, chromate conversion, primers, or Alclad pure-Al cladding',
      'Poor fusion weldability (hot cracking risk)—normally joined via rivets, bolts, or friction-stir welding',
    ],
    heatTreatment:
      'Solution heat-treat at ~493 °C, rapid cold-water quench, and natural age to T3/T351/T4 (or artificially age to T81/T851).',
    weldingAndFabrication:
      'Fusion welding is generally not recommended due to solidification cracking and degraded HAZ corrosion resistance; design for mechanical fastening.',
    surfaceFinishes: ['Bare Mill Finish', 'Alclad Pure-Al Cladding (on enquiry for sheets/plates)', 'Anodized / Primed (enquiry-based)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with ASTM B209/B211/B210 chemistry, temper, and tensile results', 'Electrical conductivity / hardness temper verification and UT inspection on enquiry'],
    packagingAndSupply: 'Interleaved and moisture-sealed in wooden export crates to safeguard surface integrity.',
    applicationDetails: [
      { sector: 'Aerospace & Defense', explanation: 'Fuselage skins, wing tension structures, bulkheads, ribs, and machined structural fittings benefiting from cyclic fatigue toughness.' },
      { sector: 'Precision Engineering & Transport', explanation: 'High-strength CNC-turned couplings, hydraulic valve blocks, gears, and motorsport hardware.' },
    ],
  },

  'al-3003': {
    gradeId: 'al-3003',
    overview:
      'Aluminium 3003 (AA 3003 / UNS A93003) is a manganese-alloyed (1.0–1.5% Mn) non-heat-treatable wrought aluminium alloy delivering ~20% greater strength than commercially pure 1100 while preserving high formability, weldability, and general corrosion resistance.',
    keyCharacteristics: [
      'Manganese strengthening raises H14 tensile strength to 140–180 MPa without sacrificing corrosion resistance',
      'Good thermal conductivity (~159 W/m·K in H14) and excellent deep-drawing / roll-forming ductility',
      'Non-heat-treatable; supplied across O, H12, H14, H16, and H18 strain-hardened tempers',
    ],
    advantages: [
      'Economical general-purpose sheet, coil, circle, and heat-transfer tube alloy',
      'Readily brazed, soldered, and fusion welded with minimal loss of corrosion protection',
    ],
    limitations: [
      'Moderate strength precludes heavy load-bearing structural duty (use 5083, 6061, or 6082 for primary structures)',
      'Not as free-machining as heat-treatable 6061 or 2024 alloys',
    ],
    heatTreatment: 'Non-heat-treatable. Full anneal at ~413 °C; strength adjusted strictly by cold rolling/drawing.',
    weldingAndFabrication:
      'Readily welded via GTAW/GMAW using ER1100 or ER4043 fillers; widely used for furnace and vacuum brazing of heat-exchanger cores.',
    surfaceFinishes: ['Mill Finish', 'Embossed / Stucco (enquiry-based)', 'PVC Protected Sheet/Coil'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B209 / B210', 'Dimensional gauge, temper, and visual check'],
    packagingAndSupply: 'Moisture-barrier export wooden pallets/crates for sheets, circles, coils, and capped tubes.',
    applicationDetails: [
      { sector: 'HVAC & Heat Exchangers', explanation: 'Drawn seamless tubes, radiator cores, evaporator fins, and brazed heat-transfer assemblies.' },
      { sector: 'Chemical & Food Storage', explanation: 'Chemical tanks, pressure-vessel cladding, deep-drawn cookware circles, and food-handling trays.' },
      { sector: 'Architecture & General Fabrication', explanation: 'Roofing, siding, thermal insulation jacketing, and formed industrial enclosures.' },
    ],
  },

  'al-5052': {
    gradeId: 'al-5052',
    overview:
      'Aluminium 5052 (AA 5052 / UNS A95052) is a magnesium-chromium (2.2–2.8% Mg, 0.15–0.35% Cr) non-heat-treatable sheet and plate alloy prized for its marine saltwater corrosion resistance, high fatigue strength, and clean tight-radius cold bending.',
    keyCharacteristics: [
      'H32 quarter-hard stabilized temper offers 215–265 MPa tensile strength and ≥ 160 MPa yield strength',
      'Superior saltwater and industrial atmospheric corrosion resistance with immunity to Mg-sensitization SCC at 2.5% Mg',
      'Higher endurance/fatigue limit than 1100 or 3003 alloys',
    ],
    advantages: [
      'Clean tight-radius brake-press bending and deep-drawing capability without cracking (in O / H32 tempers)',
      'Excellent weldability without post-weld heat-treatment softening',
    ],
    limitations: [
      'Lower structural yield strength than 5083-H116 or 6061-T6 for heavy marine hulls or thick structural plates',
      'Machinability is only fair in softer tempers (use H34/H38 or switch to 6061-T6 for heavy CNC machining)',
    ],
    heatTreatment: 'Non-heat-treatable. Stabilized H3x tempers receive low-temperature thermal stabilization to prevent room-temperature age softening.',
    weldingAndFabrication:
      'Readily welded by GTAW and GMAW using ER5356 filler wire; forms cleanly on press brakes and stamping dies.',
    surfaceFinishes: ['Mill Finish', 'PVC-Filmed Sheet/Coil', 'Anodizing-Ready Surface (enquiry-based)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B209', 'Gauge, flatness, bendability, and surface finish verification'],
    packagingAndSupply: 'Interleaved or PVC-filmed sheets, coils, and circles packed on waterproof export skids.',
    applicationDetails: [
      { sector: 'Marine & Shipbuilding', explanation: 'Small boat hulls, marine fuel/water tanks, superstructures, and coastal enclosures exposed to salt spray.' },
      { sector: 'Sheet-Metal & Electronic Enclosures', explanation: 'CNC-punched and bent industrial cabinets, chassis panels, and road-signage blanks.' },
      { sector: 'Transportation & Chemical', explanation: 'Tanker truck bodies, hydraulic/fuel lines, and chemical drums.' },
    ],
  },

  'al-5083': {
    gradeId: 'al-5083',
    overview:
      'Aluminium 5083 (AA 5083 / UNS A95083) is the highest-strength commercial non-heat-treatable aluminium alloy (4.0–4.9% Mg, 0.4–1.0% Mn), serving marine shipbuilding hulls (ASTM B928 H116/H321), offshore superstructures, and cryogenic LNG storage tanks down to −196 °C.',
    keyCharacteristics: [
      '305 MPa minimum tensile strength and 215 MPa minimum yield strength in marine ASTM B928 H116/H321 plate',
      'Retains high welded-joint efficiency without post-weld heat treatment',
      'Exceptional resistance to seawater corrosion (in H116/H321 tempers) and cryogenic toughness down to −196 °C',
    ],
    advantages: [
      'Maintains strong mechanical properties in the as-welded condition unlike heat-treatable 6061-T6',
      'Low density (2.66 g/cm³) reduces marine vessel displacement and heavy rail/tanker payload weight',
    ],
    limitations: [
      'Do NOT use continuously above ~65 °C: high magnesium (> 3.5%) precipitates grain-boundary β-phase (Mg₂Al₃), creating stress-corrosion cracking sensitivity',
      'Requires verified H116 or H321 tempers (with ASTM G66/G67 tests) for immersed marine hull construction',
    ],
    heatTreatment: 'Non-heat-treatable; H116 and H321 tempers employ controlled mill thermo-mechanical processing to resist exfoliation and intergranular corrosion.',
    weldingAndFabrication:
      'Excellent weldability via GMAW and GTAW using AWS ER5183 (for maximum as-welded strength) or ER5356 filler wire.',
    surfaceFinishes: ['Mill Finish', 'Marine-Certified Stamped Plate (ASTM B928)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with ASTM B928 / B209 mechanicals', 'ASTM G66 (ASSET) exfoliation and ASTM G67 (NAMLT) intergranular corrosion test certificates on order'],
    packagingAndSupply: 'Waterproof timber-dunnaged plate packs and strapped extrusion bundles with full lot/temper stenciling.',
    applicationDetails: [
      { sector: 'Marine & Shipbuilding', explanation: 'Ship hulls, decks, bulkheads, offshore helidecks, and marine structural sections in H116/H321 tempers.' },
      { sector: 'Cryogenics & LNG', explanation: 'LNG carrier containment tanks, cryogenic vessels, and liquid-gas transfer piping operating down to −196 °C.' },
      { sector: 'Transport & Pressure Vessels', explanation: 'Unfired welded pressure vessels, railcars, tipper truck bodies, and armored vehicle structures.' },
    ],
  },

  'al-6061': {
    gradeId: 'al-6061',
    overview:
      'Aluminium 6061 (AA 6061 / UNS A96061) is the most widely specified heat-treatable structural aluminium alloy, balancing 290 MPa (plate) / 260 MPa (extrusion) T6 minimum tensile strength with good machinability, weldability, anodizing response, and general corrosion resistance across 11 product forms.',
    keyCharacteristics: [
      'Mg-Si precipitation-hardening chemistry with controlled Cu (0.15–0.40%) and Cr (0.04–0.35%)',
      'Minimum 240 MPa (35 ksi) yield strength across ASTM B209 plate, B221 extrusions, B241 pipe, and B247 forgings in T6 temper',
      'Broadest product-form ecosystem in aluminium: pipes, tubes, plates, sheets, all bar profiles, fittings, flanges, and structural sections',
    ],
    advantages: [
      'Balanced machinability, structural strength, weldability, and atmospheric corrosion resistance in one versatile grade',
      'Stress-relieved T651 plate and T6511 extrusions hold tight flatness and dimensional stability during CNC machining',
    ],
    limitations: [
      'Welding locally over-ages the T6 heat-affected zone, reducing HAZ strength by ~35–45% unless post-weld solution-treated and re-aged',
      'Lower strength than 2024 or 7075 for extreme aerospace load envelopes; less formable in T6 than 5052-H32',
    ],
    heatTreatment: 'Solution heat-treat at ~530 °C, water quench, and artificially age at ~160–175 °C for T6/T651 properties.',
    weldingAndFabrication:
      'Readily welded via GTAW/GMAW using ER4043 (reduces weld cracking) or ER5356 (higher shear strength and better anodizing color match). Design joints accounting for HAZ softening.',
    surfaceFinishes: ['Mill Finish', 'Clear / Hard Anodized (enquiry-based)', 'PVC-Protected Plate/Sheet'],
    inspectionAndTesting: ['EN 10204 3.1 MTC certifying alloy 6061 chemistry, temper (T6/T651/O), and ASTM B209/B221/B241/B247 mechanicals'],
    packagingAndSupply: 'Moisture-protected export cases, paper-interleaved plates, and capped pipes/tubes with clear grade/temper marking.',
    applicationDetails: [
      { sector: 'Structural & Industrial Engineering', explanation: 'Heavy frames, platforms, cranes, pipe racks, and extruded structural beams/angles/channels.' },
      { sector: 'CNC Machining & Automation', explanation: 'Precision tooling plates, robotics brackets, hydraulic manifolds, and turned shafts/flanges from T651 bar and plate.' },
      { sector: 'Piping & Marine/Transport', explanation: 'Schedule 40/80 aluminium piping, B361 fittings, B247 flanges, truck frames, and marine deck fittings.' },
    ],
  },

  'al-6063': {
    gradeId: 'al-6063',
    overview:
      'Aluminium 6063 (AA 6063 / UNS A96063) is an architectural and extrusion-specialist Al-Mg-Si alloy engineered for intricate thin-walled profiles, seamless pipes and tubes, superior surface finish, and uniform decorative anodizing.',
    keyCharacteristics: [
      'Controlled low iron (≤ 0.35%) and copper (≤ 0.10%) yield bright, uniform clear and color anodizing response',
      'Minimum 205 MPa tensile and 170 MPa yield strength in T6 temper (150 MPa / 110 MPa in T5 architectural temper)',
      'High thermal conductivity (~200 W/m·K in T6) supports extruded heat sinks and thermal frames',
    ],
    advantages: [
      'Extrudes cleanly into complex hollow and sharp-cornered profiles with tight surface finish',
      'Strong atmospheric corrosion resistance for exterior architectural curtain walls and marine-adjacent frames',
    ],
    limitations: [
      'Lower structural yield strength (170 MPa in T6) than 6061 (240 MPa) or 6082 (250–260 MPa)',
      'Softer chip behavior during heavy CNC turning compared with 6061-T6 or 6082-T6',
    ],
    heatTreatment: 'T5 (cooled from extrusion press and artificially aged) or T6 (solution heat-treated, quenched, and artificially aged at ~175–185 °C).',
    weldingAndFabrication:
      'Readily welded with ER4043 or ER5356 (use ER5356 when post-weld anodizing color uniformity is required); note HAZ softening in T5/T6 tempers.',
    surfaceFinishes: ['Mill Extruded Finish', 'Architectural Clear/Bronze Anodizing Quality', 'Powder-Coating Ready'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B221 / B241 / EN 755-2', 'Profile dimension, straightness, and surface finish inspection'],
    packagingAndSupply: 'Interleaved with protective film/paper and packed in timber-reinforced bundles or export boxes.',
    applicationDetails: [
      { sector: 'Architecture & Construction', explanation: 'Window and door frames, curtain-wall mullions, balustrades, and anodized exterior trim.' },
      { sector: 'Electrical & Thermal Management', explanation: 'Extruded LED and power-electronics heat sinks, busbar housings, and irrigation/pneumatic tubing.' },
      { sector: 'Light Industrial Framing', explanation: 'Modular T-slot enclosures, conveyor rails, and lightweight handrails.' },
    ],
  },

  'al-6082': {
    gradeId: 'al-6082',
    overview:
      'Aluminium 6082 (EN AW-6082 / AlSi1MgMn) is the premier European structural 6xxx series alloy, offering the highest mechanical strength in the 6000-series family (≥ 300–310 MPa tensile and ≥ 255–260 MPa yield in T6/T651) with manganese grain-structure control.',
    keyCharacteristics: [
      '0.40–1.00% manganese controls grain structure during extrusion and rolling, improving toughness and chip-breaking during CNC machining',
      'EN 485-2 plate and EN 755-2 extrusions deliver ≥ 255–260 MPa minimum yield strength in T6/T651 temper',
      'Good atmospheric corrosion resistance comparable to AA 6061',
    ],
    advantages: [
      'Higher structural design strength than 6061 in European EN 1999 (Eurocode 9) bridges, trusses, and offshore cranes',
      'Clean short-chip CNC machinability in T6/T651 condition',
    ],
    limitations: [
      'Higher silicon/manganese makes intricate ultra-thin-wall extrusion dies harder than 6063',
      'Fusion welding softens the T6 heat-affected zone; design welds in lower-stress regions or factor EN 1999 HAZ reduction',
    ],
    heatTreatment: 'Solution heat-treat at ~525–540 °C, rapid water quench, and artificially age at ~175–185 °C (T6 / T651).',
    weldingAndFabrication:
      'Weldable by GTAW/GMAW using ER4043 or ER5356 (preferred for strength in structural joints); confirm EN 1090 / Eurocode 9 design factors.',
    surfaceFinishes: ['Mill Finish', 'Protective Film (T651 plates)', 'Clear/Hard Anodized (enquiry-based)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC certifying EN 573-3 chemistry and EN 485-2 / EN 755-2 mechanicals'],
    packagingAndSupply: 'Moisture-protected export pallets and strapped bundles with EN AW-6082 T6/T651 marking.',
    applicationDetails: [
      { sector: 'Heavy Structural Engineering', explanation: 'Roof trusses, pedestrian bridges, offshore gangways, crane booms, and heavy modular platforms.' },
      { sector: 'Transportation & Rail', explanation: 'Railcar underframes, commercial vehicle chassis profiles, and marine deck structures.' },
      { sector: 'CNC Machining & Hydraulic Blocks', explanation: 'High-strength machined manifolds, precision fixtures, and industrial tooling from T651 plate and bar.' },
    ],
  },

  'al-7075': {
    gradeId: 'al-7075',
    overview:
      'Aluminium 7075 (AA 7075 / UNS A97075) is an ultra-high-strength zinc-magnesium-copper (5.1–6.1% Zn) precipitation-hardening aluminium alloy achieving ≥ 530–540 MPa tensile strength and ≥ 455–460 MPa yield strength in T6/T651—rivaling structural steels at roughly one-third the density.',
    keyCharacteristics: [
      'Highest mechanical strength among standard catalogued aluminium alloys (540 MPa min TS in ASTM B209 T6 plate ≤ 25 mm)',
      'Density of 2.81 g/cm³ delivers exceptional strength-to-weight ratio for aerospace, tooling, and defense parts',
      'Machines cleanly to tight geometric tolerances and smooth surface finishes',
    ],
    advantages: [
      'Replaces steel in mass-sensitive aerospace brackets, gears, shafts, and injection-mold tooling',
      'T651 stress-relieved plate minimizes machining distortion; T73 / T7351 tempers available on enquiry for improved SCC resistance',
    ],
    limitations: [
      'Not suited for conventional fusion welding (severe hot-cracking susceptibility and loss of strength)',
      'Lower corrosion resistance than 5xxx/6xxx series; requires anodizing, conversion coating, or paint in humid/marine environments, and short-transverse T6 loads must evaluate SCC',
    ],
    heatTreatment: 'Solution heat-treat at ~465–480 °C, water quench, and artificially age (~120 °C for 24 h for T6; two-stage aging for T73).',
    weldingAndFabrication:
      'Avoid arc welding; join via mechanical fasteners, adhesives, or integral CNC hog-out machining from T651 plate/bar.',
    surfaceFinishes: ['Mill Finish', 'Hard / Type III Anodized (enquiry-based)', 'PVC-Protected Precision Plate'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B209 / B211 / B221', 'Electrical conductivity / Rockwell B temper verification and ultrasonic inspection (AMS 2630) on order'],
    packagingAndSupply: 'Interleaved and moisture-sealed in wooden export boxes to prevent corrosion staining during sea transit.',
    applicationDetails: [
      { sector: 'Aerospace & Defense', explanation: 'Wing spars, fuselage frames, actuator housings, missile/UAV structures, and high-load machined fittings.' },
      { sector: 'Precision Tooling & Molds', explanation: 'Blow molds, thermoforming dies, ultrasonic welding horns, and CNC fixtures.' },
      { sector: 'High-Performance Mechanical Hardware', explanation: 'Motorsport suspension uprights, gears, shafts, and high-strength hex/round fasteners.' },
    ],
  },

  /* ========================================================================
     BRASS (3 Grades)
     ======================================================================== */
  'brass-c26000': {
    gradeId: 'brass-c26000',
    overview:
      'Brass C26000 (Cartridge Brass 70/30 / UNS C26000 / EN CW505L) is a single-phase alpha copper-zinc alloy (68.5–71.5% Cu) combining optimal cold-drawing ductility with useful tensile strength for deep-drawn components, heat-exchanger tubes, electrical contacts, and formed hardware.',
    keyCharacteristics: [
      'Single-phase alpha brass microstructure maximizes elongation (up to 50–65% annealed) for severe deep drawing and spinning',
      'Good thermal conductivity (120 W/m·K) and electrical conductivity (~28% IACS)',
      'Non-sparking and non-magnetic copper-zinc alloy',
    ],
    advantages: [
      'Best combination of strength and cold workability across the commercial brass family',
      'Easily soldered, brazed, electroplated, and polished to a bright decorative gold finish',
    ],
    limitations: [
      'Susceptible to stress-corrosion cracking ("season cracking") in ammoniacal atmospheres if left with high residual cold-forming stress—apply low-temperature stress relief',
      'Lower machinability (~30% vs C36000) and prone to dezincification in aggressive seawater (use C46400 Naval Brass for marine service)',
    ],
    heatTreatment: 'Non-heat-treatable; anneal at 425–750 °C to restore ductility; stress-relief anneal at ~260 °C after heavy cold forming.',
    weldingAndFabrication:
      'Soldering and silver-brazing are excellent; fusion welding requires care due to zinc vaporization fumes (use GTAW with silicon-bronze filler where required).',
    surfaceFinishes: ['Mill Rolled', 'Bright Annealed', 'Pickled / Brushed (on enquiry)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B36 / B135 / B134', 'Grain-size / temper hardness (HRB) and mercurous nitrate / ammonia stress-cracking checks on enquiry'],
    packagingAndSupply: 'Paper-interleaved sheets/circles, strapped coils, and boxed tubes/wire with dry desiccant protection.',
    applicationDetails: [
      { sector: 'Electrical & Electronics', explanation: 'Stamped terminals, lamp sockets, spring contacts, and switchgear hardware.' },
      { sector: 'Heat Transfer & Plumbing', explanation: 'Radiator cores, drawn seamless tubes, deep-drawn tank heads, and decorative hardware.' },
      { sector: 'Precision Stamping & Forming', explanation: 'Deep-drawn shells, industrial eyelets, rivets, and spun housings.' },
    ],
  },

  'brass-c36000': {
    gradeId: 'brass-c36000',
    overview:
      'Brass C36000 (Free-Cutting Brass / UNS C36000 / EN CW603N) is the international 100% machinability benchmark alloy, utilizing finely dispersed lead globules (2.5–3.7% Pb) to break chips cleanly at maximum CNC turning and screw-machine cycle speeds.',
    keyCharacteristics: [
      '100% machinability reference standard enabling high cutting speeds, minimal tool wear, and smooth turned finishes',
      '≥ 380 MPa tensile strength and ≥ 170 MPa yield strength in ASTM B16 H02 half-hard rod (12.7–25.4 mm)',
      'Supplied across round, hex, square, and flat bars plus CNC-machined threaded fittings',
    ],
    advantages: [
      'Dramatically lowers CNC machining cycle time and tooling cost for high-volume turned components',
      'Clean thread rolling/cutting performance for NPT, BSP, and metric hydraulic/pneumatic fittings',
    ],
    limitations: [
      'Contains 2.5–3.7% lead—NOT compliant with lead-free potable drinking-water mandates (e.g., NSF/ANSI 372) or RoHS exemptions where Pb is prohibited',
      'Poor cold-forming and fusion-welding capability due to lead content; not suitable for seawater (use C46400)',
    ],
    heatTreatment: 'Non-heat-treatable; anneal at 425–600 °C; stress relief at ~250 °C if required.',
    weldingAndFabrication:
      'Designed specifically for CNC turning, drilling, milling, and threading; soldering and brazing are satisfactory, while arc welding is not recommended.',
    surfaceFinishes: ['Cold-Drawn Bright Extruded Finish', 'Precision Ground Bar (enquiry-based)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B16', 'Diameter / Across-Flats (A/F) tolerance, straightness, and HRB hardness verification'],
    packagingAndSupply: 'Strapped bundles or lined wooden cases with chamfered bar ends suitable for automatic CNC bar feeders.',
    applicationDetails: [
      { sector: 'Valves, Fittings & Pneumatics', explanation: 'High-volume NPT/BSP threaded adapters, hose barbs, compression nuts, valve stems, and pressure-gauge sockets.' },
      { sector: 'Fasteners & Precision Hardware', explanation: 'CNC-turned hex nuts, inserts, gears, pinions, and electrical connector pins.' },
    ],
  },

  'brass-c46400': {
    gradeId: 'brass-c46400',
    overview:
      'Brass C46400 (Naval Brass / UNS C46400) is a tin-inhibited alpha-beta copper-zinc alloy (59–62% Cu, 0.5–1.0% Sn) engineered for enhanced resistance to seawater dezincification, higher structural strength, and hot-forging capability in marine and heat-exchanger service.',
    keyCharacteristics: [
      '0.50–1.00% tin addition markedly inhibits dezincification in saltwater and brackish marine service',
      '≥ 415 MPa tensile strength in ASTM B21 H02 bar and ≥ 345 MPa in ASTM B171 condenser plate',
      'Good hot-forging workability (650–815 °C) suited for forged marine rings, flanges, and valve bodies',
    ],
    advantages: [
      'Proven marine durability for propeller shafts, rudder stock, marine fasteners, and condenser tube sheets',
      'Higher tensile strength and wear resistance than Cartridge Brass C26000',
    ],
    limitations: [
      'Lower cold-forming ductility than C26000; moderate machinability (~30% vs C36000)',
      'Still susceptible to stress-corrosion cracking in ammonia/amine environments if unstressed-relieved',
    ],
    heatTreatment: 'Non-heat-treatable; anneal at 425–600 °C; thermal stress relief recommended after cold straightening.',
    weldingAndFabrication:
      'Readily silver-brazed and soldered; hot-forges cleanly at 650–815 °C; fusion welding requires silicon-bronze or aluminium-bronze filler with good ventilation.',
    surfaceFinishes: ['Hot-Rolled / Extruded Mill Finish', 'Cold-Drawn Bright (bars)', 'Proof-Machined (forged rings)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC verifying 0.5–1.0% Sn per ASTM B21 / B171 / B283', 'Dimensional, ultrasonic (thick plates/rings on enquiry), and hardness inspection'],
    packagingAndSupply: 'Moisture-protected export boxes and timber skids with grade/heat marking.',
    applicationDetails: [
      { sector: 'Marine & Shipbuilding', explanation: 'Propeller shafts, marine valve stems, turnbuckles, propeller nuts, and seawater hardware.' },
      { sector: 'Power & Process Heat Exchangers', explanation: 'ASTM B171 condenser tube sheets, baffle plates, and marine cooling-water forged rings.' },
    ],
  },

  /* ========================================================================
     COPPER (3 Grades)
     ======================================================================== */
  'copper-c11000': {
    gradeId: 'copper-c11000',
    overview:
      'Copper C11000 (Electrolytic Tough Pitch / ETP Copper / UNS C11000 / EN CW004A) is the global standard ≥ 99.90% Cu electrical conductor grade delivering ≥ 100% IACS electrical conductivity and 388 W/m·K thermal conductivity for busbars, switchgear, earthing, and power distribution.',
    keyCharacteristics: [
      'Minimum 99.90% Cu (+Ag) with ≥ 100% IACS conductivity (annealed) and 388 W/m·K thermal conductivity',
      'Available across ASTM B187 busbars/rods, B152 plates/sheets/coils, and B1–B3 drawn electrical wire',
      'Excellent cold-forming, punching, and bending workability',
    ],
    advantages: [
      'Optimal conductivity-to-cost ratio for electrical busbars, transformers, grounding grids, and power-panel fabrication',
      'Accepts tin, silver, or nickel electroplating readily for low-resistance bolted electrical joints',
    ],
    limitations: [
      'Contains ~0.04% nominal oxygen—do NOT heat above ~370 °C in hydrogen-containing reducing atmospheres (causes internal steam-blister embrittlement); use C12200 for brazed tubing or C10100 for vacuum/reducing thermal service',
    ],
    heatTreatment: 'Non-heat-treatable; anneal at 375–650 °C strictly in neutral or mildly oxidizing atmospheres.',
    weldingAndFabrication:
      'Easily soldered and mechanically bolted/crimped; avoid oxy-fuel torch welding/brazing in reducing flames (prefer C12200 or C10100 when extensive thermal joining is needed).',
    surfaceFinishes: ['Bright Cold-Drawn / Mill Rolled', 'Full-Radius or Square-Edge Electrical Busbar', 'Tin-Plated (enquiry-based)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with ≥ 99.90% Cu purity, ASTM B193 % IACS conductivity, temper, and mechanicals'],
    packagingAndSupply: 'Poly-wrapped and packed in dry wooden crates to prevent transit tarnishing and edge nicks on busbars.',
    applicationDetails: [
      { sector: 'Electrical Power & Switchgear', explanation: 'High-current copper busbars (ASTM B187), transformer windings, switchgear links, and earthing plates.' },
      { sector: 'Industrial & Architectural Fabrication', explanation: 'Gaskets, heat-transfer shims, lightning-protection strips, and architectural roofing/flashing sheets.' },
    ],
  },

  'copper-c12200': {
    gradeId: 'copper-c12200',
    overview:
      'Copper C12200 (DHP Phosphorus-Deoxidized Copper / UNS C12200 / EN CW024A) eliminates oxygen via 0.015–0.040% residual phosphorus, making it immune to hydrogen embrittlement and the premier copper grade for brazed/welded HVAC, refrigeration, plumbing, and heat-exchanger pipes, tubes, and fittings.',
    keyCharacteristics: [
      '≥ 99.90% Cu (+Ag) deoxidized with 0.015–0.040% phosphorus—immune to hydrogen embrittlement during torch brazing and welding',
      'High thermal conductivity (~339 W/m·K) with reliable cold-flaring, bending, and expanding ductility',
      'Governed by ASTM B75, B88 (Type K/L/M water tube), B280 (ACR), B42 (pipe), B152 (sheet/plate), and ASME B16.22 fittings',
    ],
    advantages: [
      'Brazes, solders, and welds cleanly without blister formation in standard field HVAC and plumbing installation',
      'Strong corrosion resistance in potable water, medical gas, and non-ammonia refrigerants',
    ],
    limitations: [
      'Residual phosphorus lowers electrical conductivity to ~85% IACS—do not substitute for C11000/C10100 in high-current electrical busbars',
    ],
    heatTreatment: 'Non-heat-treatable; anneal at 375–650 °C safely in reducing or neutral atmospheres.',
    weldingAndFabrication:
      'Excellent silver brazing, copper-phosphorus self-fluxing brazing (BCuP), soldering, and GTAW/GMAW welding.',
    surfaceFinishes: ['Bright Annealed Coils/Straight Tubes', 'Drawn Mill Finish', 'Cleaned & Capped ACR / Medical Gas Tubing (on enquiry)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B75/B88/B152', 'Eddy-current / pneumatic leak testing, expansion/flattening tests, and cleanliness checks on order'],
    packagingAndSupply: 'Capped ends, nitrogen-purged/sealed ACR coils where specified, and export wooden boxes.',
    applicationDetails: [
      { sector: 'HVAC & Refrigeration', explanation: 'Seamless ACR tubing (ASTM B280), condenser/evaporator coils, chiller bundles, and ASME B16.22 brazed fittings.' },
      { sector: 'Plumbing & Medical Gas', explanation: 'Potable water distribution tubes (ASTM B88), hospital oxygen/vacuum pipelines, and solar-thermal collectors.' },
      { sector: 'Chemical & Process Heat Transfer', explanation: 'Distillation coils, brewery kettles, and non-ammonia industrial heat exchangers.' },
    ],
  },

  'copper-c10100': {
    gradeId: 'copper-c10100',
    overview:
      'Copper C10100 (Oxygen-Free Electronic / OFE Copper / UNS C10100 / EN CW009A) is ultra-high-purity copper (≥ 99.99% Cu excluding Ag, ≤ 5 ppm O₂) certified to ≥ 101% IACS electrical conductivity for high-vacuum electronics, particle accelerators, RF waveguides, and precision cryogenics.',
    keyCharacteristics: [
      '≥ 99.99% Cu purity with stringent trace-element limits (O ≤ 5 ppm, P ≤ 3 ppm, S ≤ 15 ppm) per ASTM B170 Grade 1',
      'Peak electrical conductivity (≥ 101% IACS) and thermal conductivity (~391 W/m·K)',
      'Zero cuprous oxide ensures complete immunity to hydrogen embrittlement and minimal high-vacuum outgassing',
    ],
    advantages: [
      'Survives high-temperature hydrogen-furnace brazing and glass-to-metal sealing without blistering',
      'Maintains peak conductivity and clean vacuum surfaces in semiconductor, RF, and superconducting magnet assemblies',
    ],
    limitations: [
      'Higher material cost than ETP C11000 or DHP C12200—specify where vacuum integrity, hydrogen brazing, or ≥ 101% IACS purity is genuinely required',
      'High ductility makes chip control more demanding during CNC machining than free-cutting brass',
    ],
    heatTreatment: 'Non-heat-treatable; anneal at 375–650 °C in vacuum or hydrogen/inert atmospheres.',
    weldingAndFabrication:
      'Excellent hydrogen-atmosphere furnace brazing, electron-beam welding, and GTAW welding using inert shielding.',
    surfaceFinishes: ['Bright Vacuum-Clean Mill Finish', 'Precision Drawn Bar/Wire/Tube'],
    inspectionAndTesting: ['EN 10204 3.1 MTC certifying ≥ 99.99% Cu, trace impurities, and ≥ 101% IACS', 'ASTM B577 hydrogen-embrittlement bend/microscopic exam on enquiry'],
    packagingAndSupply: 'Sealed in anti-tarnish VCI/vacuum-barrier wraps inside export wooden cases.',
    applicationDetails: [
      { sector: 'Electronics & High Vacuum', explanation: 'RF cavities, klystron/magnetron anodes, vacuum-chamber gaskets (ConFlat), and semiconductor sputtering targets.' },
      { sector: 'Power & Cryogenics', explanation: 'Superconducting magnet stabilizers, cryocooler thermal links, and high-frequency busbars.' },
    ],
  },

  /* ========================================================================
     NICKEL ALLOYS (2 Grades)
     ======================================================================== */
  'nickel-200': {
    gradeId: 'nickel-200',
    overview:
      'Nickel 200 (UNS N02200 / W.Nr. 2.4066) is ≥ 99.0% commercially pure wrought nickel delivering exceptional resistance to caustic alkalis, neutral salts, and dry halogens, along with high thermal conductivity (~70 W/m·K) and useful mechanical properties below 315 °C.',
    keyCharacteristics: [
      '≥ 99.0% Ni purity with ferromagnetic properties and low electrical resistivity (0.095 μΩ·m) relative to superalloys',
      '380 MPa min tensile strength, 105 MPa min yield strength, and ≥ 40% elongation in annealed ASTM B160/B161/B162 forms',
      'Outstanding resistance to sodium hydroxide and potassium hydroxide up to molten concentrations (below 315 °C)',
    ],
    advantages: [
      'Protects product purity in food, synthetic-fiber, and caustic-alkali processing without iron contamination',
      'Retains impact toughness at sub-zero temperatures and forms cleanly by cold working',
    ],
    limitations: [
      'Continuous operating temperature MUST remain below 315 °C (600 °F) to prevent intergranular graphitization—select Nickel 201 above 315 °C',
      'Rapidly attacked by strongly oxidizing acids (nitric acid) and sulfur-bearing hot gases',
    ],
    heatTreatment: 'Anneal at 705–925 °C in a strictly sulfur-free reducing or inert atmosphere.',
    weldingAndFabrication:
      'Weldable by GTAW/GMAW/SMAW using AWS ERNi-1 / ENi-1 filler metals; meticulous surface degreasing and sulfur/lead removal before welding is mandatory to avoid hot cracking.',
    surfaceFinishes: ['Annealed & Pickled / Descaled', 'Cold-Rolled 2B', 'Bright Annealed (wire/light tube)', 'Peeled / Cold-Drawn (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B160/B161/B162/B564', 'PMI, hydrostatic/eddy-current testing, and visual/dimensional checks'],
    packagingAndSupply: 'Segregated clean alloy packing with end protection and fumigated export crates.',
    applicationDetails: [
      { sector: 'Caustic & Chlor-Alkali Processing', explanation: 'Caustic-soda storage tanks, piping, heat exchangers, and transfer drums operating below 315 °C.' },
      { sector: 'Food & Chemical Handling', explanation: 'Fatty-acid, phenol, and synthetic-fiber process vessels where iron-free product purity is essential.' },
      { sector: 'Electrical & Battery Components', explanation: 'High-conductivity battery tabs, electronic lead wires, and magnetostrictive transducers.' },
    ],
  },

  'nickel-201': {
    gradeId: 'nickel-201',
    overview:
      'Nickel 201 (UNS N02201 / W.Nr. 2.4068) is the low-carbon (≤ 0.02% C) counterpart of Nickel 200, formulated specifically to eliminate intergranular graphitization in high-temperature caustic evaporators, thermal reactors, and molten-salt service above 315 °C.',
    keyCharacteristics: [
      'Carbon capped strictly at ≤ 0.02% max, enabling continuous ASME pressure service above 315 °C up to ~650–675 °C',
      'High thermal conductivity (~79 W/m·K) and low work-hardening rate for spinning and cold forming',
      '345 MPa min tensile strength and ≥ 40% elongation in annealed condition',
    ],
    advantages: [
      'Eliminates thermal graphitization embrittlement in high-temperature caustic concentration evaporators',
      'Slightly softer and more ductile than Nickel 200 for deep drawing and cold-coining operations',
    ],
    limitations: [
      'Lower minimum room-temperature yield strength (70–80 MPa) than Nickel 200 or alloyed Inconel grades',
      'Unsuitable for strongly oxidizing mineral acids or hot sulfidizing atmospheres',
    ],
    heatTreatment: 'Anneal at 705–925 °C in a strictly sulfur-free controlled atmosphere.',
    weldingAndFabrication:
      'Readily welded with AWS ERNi-1 / ENi-1 consumables; ensure absolute cleanliness from oil, paint, and sulfur contaminants prior to welding.',
    surfaceFinishes: ['Annealed & Pickled / Descaled', 'Cold-Rolled Sheet', 'Peeled / Drawn Bars'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with certified ≤ 0.02% C carbon analysis', 'PMI and hydrostatic/eddy-current NDT per order'],
    packagingAndSupply: 'Traceable UNS N02201 / 2.4068 markings inside moisture-protected export timber cases.',
    applicationDetails: [
      { sector: 'Chlor-Alkali & Caustic Production', explanation: 'High-temperature caustic soda (NaOH) falling-film evaporators, concentrators, and transfer headers above 315 °C.' },
      { sector: 'Chemical & Thermal Processing', explanation: 'Fluorination reactors, halogenation piping, combustion boats, and high-temperature spinning/forming dies.' },
    ],
  },

  /* ========================================================================
     INCONEL (3 Grades)
     ======================================================================== */
  'inconel-600': {
    gradeId: 'inconel-600',
    overview:
      'Inconel 600 (UNS N06600 / W.Nr. 2.4816) is a solid-solution nickel-chromium-iron alloy (≥ 72% Ni, 14–17% Cr) engineered for resistance to high-temperature oxidation/carburization up to ~1090 °C, chloride-ion stress-corrosion cracking, and alkaline/caustic process environments.',
    keyCharacteristics: [
      '≥ 72% nickel matrix renders the alloy virtually immune to chloride stress-corrosion cracking',
      '14–17% chromium provides oxidation resistance well beyond pure nickel in air and moderately oxidizing environments',
      '550 MPa min tensile and 240 MPa min yield strength in annealed ASTM B166/B167/B168/B564 forms',
    ],
    advantages: [
      'Resists dry chlorine and hydrogen chloride gases at elevated temperatures, alkaline solutions, and high-temperature nitriding/carburizing atmospheres',
      'Solid-solution structure remains serviceable from cryogenic temperatures up to ~1090 °C without precipitation aging',
    ],
    limitations: [
      'Contains no molybdenum—susceptible to pitting in warm acidic chloride solutions (upgrade to Inconel 625 or Hastelloy C-276)',
      'Vulnerable to sulfur attack at elevated temperatures (> ~540 °C in reducing sulfidizing gases)',
    ],
    heatTreatment: 'Anneal at 925–1040 °C (mill anneal for strength vs. solution anneal at 1040–1150 °C for peak high-temperature creep rupture).',
    weldingAndFabrication:
      'Readily welded via GTAW, GMAW, and SMAW using AWS ERNiCr-3 (Filler Metal 82) or ENiCrFe-3 (182). Clean joints thoroughly of sulfur/grease before welding.',
    surfaceFinishes: ['Annealed & Pickled / Descaled', 'Bright Annealed (tubing on enquiry)', 'Turned / Peeled (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B166/B167/B168/B564', 'PMI, ultrasonic/eddy-current testing, and grain-size checks on enquiry'],
    packagingAndSupply: 'Traceable UNS N06600 / 2.4816 marking in fumigated export crates with capped ends.',
    applicationDetails: [
      { sector: 'Heat Treatment & Thermal Processing', explanation: 'Furnace retorts, muffles, roller hearths, thermocouple sheaths, and nitriding/carburizing baskets.' },
      { sector: 'Chemical & Petrochemical', explanation: 'Chlorinated hydrocarbon heaters, titanium-dioxide chlorinators, and fatty-acid / caustic process piping.' },
      { sector: 'Power Generation', explanation: 'High-purity boiler/steam-generator tubing and elevated-temperature instrumentation.' },
    ],
  },

  'inconel-625': {
    gradeId: 'inconel-625',
    overview:
      'Inconel 625 (UNS N06625 / W.Nr. 2.4856) is a solid-solution nickel-chromium-molybdenum-niobium superalloy (≥ 58% Ni, 20–23% Cr, 8–10% Mo, 3.15–4.15% Nb) delivering high as-annealed strength (≥ 827 MPa TS / ≥ 414 MPa YS in Grade 1) alongside outstanding seawater, sour-gas, and mineral-acid corrosion immunity.',
    keyCharacteristics: [
      'Molybdenum (8–10%) and Niobium (3.15–4.15%) stiffen the nickel-chromium matrix without requiring precipitation-hardening heat treatments',
      'Exceptional resistance to seawater pitting, crevice corrosion, chloride SCC, and high-velocity marine erosion',
      'Available in Grade 1 (Annealed, optimal corrosion & room-temp strength) and Grade 2 (Solution Annealed, optimal creep resistance > 600 °C)',
    ],
    advantages: [
      'Wide service envelope from cryogenic temperatures (−250 °C) up to ~980 °C in oxidizing exhaust and turbine environments',
      'High weldability without post-weld cracking or age-hardening distortion—also serves as an over-alloyed overlay/cladding metal',
    ],
    limitations: [
      'Rapid work hardening and high shear strength require rigid machine setups, sharp carbide/ceramic tooling, and heavy coolant',
      'Prolonged exposure in 600–850 °C causes slow γ″ precipitation that increases strength while reducing room-temperature ductility',
    ],
    heatTreatment: 'Grade 1 Anneal: 870–980 °C; Grade 2 Solution Anneal: 1090–1200 °C followed by rapid cooling.',
    weldingAndFabrication:
      'Readily welded via GTAW, GMAW, and SMAW using matching AWS ERNiCrMo-3 / ENiCrMo-3 consumables with clean joint prep and interpass < 150 °C.',
    surfaceFinishes: ['Annealed & Pickled / Descaled', 'Peeled / Centerless Ground (bars)', 'Proof-Machined (rings & flanges)'],
    inspectionAndTesting: ['EN 10204 3.1 / 3.2 MTC certifying Grade 1 or Grade 2 heat treatment', 'ASTM G48 Method A pitting, ASTM G28, ultrasonic testing, and PMI on enquiry'],
    packagingAndSupply: 'Segregated superalloy handling with full UNS N06625 heat stamping and export wooden cases.',
    applicationDetails: [
      { sector: 'Offshore Oil & Gas / Subsea', explanation: 'Sour-gas (H₂S/CO₂) flowlines, subsea manifolds, hydraulic control tubing, riser bellows, and B564 forged flanges/rings.' },
      { sector: 'Marine & Desalination', explanation: 'Seawater heat exchangers, propeller-blade hardware, and severe crevice-prone marine exhausts.' },
      { sector: 'Chemical & Aerospace', explanation: 'Wet-scrubber ductwork, phosphoric/organic-acid vessels, gas-turbine exhaust ducts, and thrust reversers.' },
    ],
  },

  'inconel-718': {
    gradeId: 'inconel-718',
    overview:
      'Inconel 718 (UNS N07718 / W.Nr. 2.4668) is a precipitation-hardenable nickel-chromium-iron-niobium-molybdenum superalloy engineered for extreme yield strength (≥ 1034 MPa in ASTM B637 aged condition), fatigue endurance, and creep-rupture stability from cryogenic temperatures up to ~650–700 °C.',
    keyCharacteristics: [
      'Age-hardened by coherent Ni₃Nb (γ″) precipitates yielding ≥ 1275 MPa tensile and ≥ 1034 MPa yield strength (ASTM B637)',
      'Sluggish age-hardening kinetics allow welding and annealing without the spontaneous strain-age cracking seen in Al/Ti-hardened superalloys',
      'Supplied in aerospace (ASTM B637/B670 / AMS 5662–5663) or oilfield sour-service (API 6A718 / ASTM B983) heat-treatment variants',
    ],
    advantages: [
      'Maintains extreme load-bearing capability in gas turbines, cryogenic rocket hardware, and deep HPHT oilfield wellheads',
      'Retains good oxidation and sour-gas corrosion resistance alongside superalloy strength',
    ],
    limitations: [
      'Maximum structural service temperature capped at ~650–700 °C before γ″ precipitates transform into over-aged δ-phase',
      'Demanding CNC machinability requiring rigid machines, slow surface speeds, and controlled feeds; oilfield sour service requires strict hardness caps (≤ 40 HRC per API 6A718 / NACE)',
    ],
    heatTreatment:
      'Standard ASTM B637 double-age: Solution treat at 925–1010 °C + cool, age at 720 °C (8 h), furnace cool to 620 °C, hold 8 h (total 18 h), air cool. Oilfield API 6A718 uses higher solution treat (1021–1052 °C) + single age to prevent brittle δ-phase.',
    weldingAndFabrication:
      'Weld in the solution-annealed condition using matching AWS ERNiFeCr-2 (Alloy 718) filler wire, followed by post-weld solution treatment and aging where maximum joint strength is required.',
    surfaceFinishes: ['Solution-Annealed or Solution-Treated & Aged', 'Peeled / Centerless Ground (bars)', 'Proof-Machined (forged rings & flanges)'],
    inspectionAndTesting: ['EN 10204 3.1 / 3.2 MTC with heat-treatment cycle charts, tensile, stress-rupture (when ordered), and hardness', 'Ultrasonic examination (AMS 2631 / ASTM A388), microstructure delta-phase check, and PMI'],
    packagingAndSupply: 'Individually heat- and lot-identified inside moisture-sealed export timber cases.',
    applicationDetails: [
      { sector: 'Oil & Gas (HPHT & Subsea)', explanation: 'High-pressure wellhead hangers, subsea valve stems, drill-tool shafts, B983 downhole tubing, and API 6A718 forged rings/flanges.' },
      { sector: 'Aerospace & Gas Turbines', explanation: 'Turbine discs, compressor blades, combustor casings, cryogenic liquid-fuel tanks, and high-strength fasteners.' },
    ],
  },

  /* ========================================================================
     HASTELLOY (2 Grades)
     ======================================================================== */
  'hastelloy-c276': {
    gradeId: 'hastelloy-c276',
    overview:
      'Hastelloy C276 (UNS N10276 / W.Nr. 2.4819) is the industry-benchmark low-carbon, low-silicon nickel-molybdenum-chromium-tungsten superalloy formulated to withstand severe reducing and moderately oxidizing chemical environments, wet chlorine gas, and aggressive chlorides in the as-welded condition.',
    keyCharacteristics: [
      '15–17% Mo, 14.5–16.5% Cr, and 3.0–4.5% W deliver broad immunity to pitting, crevice attack, and chloride SCC',
      'Ultra-low carbon (≤ 0.010%) and silicon (≤ 0.08%) retard grain-boundary carbide formation in weld heat-affected zones',
      '≥ 690 MPa tensile strength, ≥ 283 MPa yield strength, and ≥ 40% elongation in solution-annealed condition',
    ],
    advantages: [
      'Handles hot contaminated sulfuric, hydrochloric, formic, and acetic acids as well as wet chlorine and hypochlorite solutions',
      'Most chemical process vessels and piping spools can enter service directly in the as-welded condition without post-weld solution annealing',
    ],
    limitations: [
      'Strongly oxidizing environments such as hot concentrated nitric acid can attack C-276 faster than higher-chromium C-22',
      'Avoid sustained exposure in 600–1090 °C where deleterious intermetallic phases precipitate',
    ],
    heatTreatment: 'Solution anneal at ~1121 °C followed by rapid water quenching.',
    weldingAndFabrication:
      'Weld using matching AWS ERNiCrMo-4 / ENiCrMo-4 fillers with low heat input, stringer beads, and interpass temperature < 95–125 °C. Avoid oxy-acetylene welding to prevent carbon pickup.',
    surfaceFinishes: ['Solution Annealed, Quenched & Pickled/Descaled', 'Cold-Rolled 2B (light sheets)', 'Turned / Peeled (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with certified ≤ 0.010% C and ≤ 0.08% Si', 'ASTM G28 Method A/B intergranular corrosion, ASTM G48 pitting, hydrostatic/NDT, and PMI on order'],
    packagingAndSupply: 'Segregated superalloy packing with full UNS N10276 marking, bevel protectors, and fumigated export cases.',
    applicationDetails: [
      { sector: 'Chemical & Pharmaceutical Processing', explanation: 'Reactors, heat exchangers, agitator shafts, and transfer piping handling hot hydrochloric/sulfuric acids, wet chlorine, and chlorinated organics.' },
      { sector: 'Flue-Gas Desulfurization & Pollution Control', explanation: 'Scrubber absorber walls, quench zones, damper blades, and stack liners facing acidic halide condensates.' },
      { sector: 'Oil & Gas (Deep Sour Wells)', explanation: 'Severe H₂S/CO₂/brine downhole and surface piping components.' },
    ],
  },

  'hastelloy-c22': {
    gradeId: 'hastelloy-c22',
    overview:
      'Hastelloy C22 (UNS N06022 / W.Nr. 2.4602) raises chromium to 20.0–22.5% alongside 12.5–14.5% molybdenum and 2.5–3.5% tungsten, delivering superior resistance to oxidizing aqueous media, oxidizing chloride mixtures, and crevice corrosion compared with C-276.',
    keyCharacteristics: [
      'Optimized Cr-Mo-W balance withstands both oxidizing acids (ferric/cupric chlorides, nitric + chloride mixtures, wet chlorine) and reducing process streams',
      'Higher minimum yield strength (≥ 310 MPa) and elongation (≥ 45%) than C-276 in annealed ASTM B575/B622/B574 forms',
      'Strong thermal stability resisting grain-boundary precipitation during welding',
    ],
    advantages: [
      'Higher critical pitting and crevice corrosion temperatures in oxidizing halide solutions than C-276 or Inconel 625',
      'Versatile single-alloy choice for multi-purpose pharmaceutical and fine-chemical reactors facing alternating acid/oxidizer batches',
    ],
    limitations: [
      'In strongly reducing, non-aerated hot hydrochloric acid with zero oxidizers, higher-Mo C-276 or B-series alloys may show lower general corrosion rates',
      'Do not operate continuously above ~650 °C due to second-phase precipitation',
    ],
    heatTreatment: 'Solution anneal at ~1121 °C followed by rapid water quenching.',
    weldingAndFabrication:
      'Weld via GTAW, GMAW, or SMAW using matching AWS ERNiCrMo-10 / ENiCrMo-10 consumables with low heat input and interpass < 95–125 °C.',
    surfaceFinishes: ['Solution Annealed, Quenched & Pickled/Descaled', 'Cold-Rolled Sheet', 'Peeled / Ground Bars'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B575/B622/B574/B564', 'ASTM G28 Method A/B, ASTM G48, PMI, and NDT on enquiry'],
    packagingAndSupply: 'Traceable UNS N06022 / 2.4602 marking inside moisture-protected export timber cases.',
    applicationDetails: [
      { sector: 'Pharmaceutical & Fine Chemicals', explanation: 'Multi-purpose batch reactors, centrifuges, and piping exposed to aggressive oxidizing/reducing chlorinated solvents and acids.' },
      { sector: 'Chemical & Waste Incineration', explanation: 'Wet-scrubber quench zones, nitric-hydrofluoric pickling equipment, and acetic-anhydride/pesticide reactors.' },
      { sector: 'Pulp Bleaching & FGD', explanation: 'Chlorine-dioxide bleach mixers and wet FGD reheaters.' },
    ],
  },

  /* ========================================================================
     MONEL (2 Grades)
     ======================================================================== */
  'monel-400': {
    gradeId: 'monel-400',
    overview:
      'Monel 400 (UNS N04400 / W.Nr. 2.4360) is a solid-solution nickel-copper alloy (≥ 63% Ni, 28–34% Cu) proven across decades of flowing seawater marine engineering, hydrofluoric acid alkylation units, brackish condensers, and caustic/salt production.',
    keyCharacteristics: [
      'Single-phase Ni-Cu matrix resists rapidly flowing seawater, marine splash zones, and deaerated hydrofluoric/hydrochloric acids',
      '≥ 485 MPa tensile strength and ≥ 35% elongation in annealed ASTM B127/B164/B165/B564 forms',
      'Virtually immune to chloride-ion stress-corrosion cracking and retains toughness down to cryogenic temperatures',
    ],
    advantages: [
      'Outstanding resistance to hydrofluoric acid across all concentrations up to boiling when deaerated',
      'Excellent weldability, brazing response, and cold-working ductility',
    ],
    limitations: [
      'Rapidly attacked by strongly oxidizing acids (nitric acid, chromic acid) and aerated ferric/cupric salt solutions',
      'Stagnant seawater deposits can initiate local pitting (better suited to flowing seawater or splash-zone sheathing)',
    ],
    heatTreatment: 'Non-heat-treatable; anneal at 760–925 °C in a sulfur-free reducing/inert atmosphere (strengthened only by cold working).',
    weldingAndFabrication:
      'Readily welded via GTAW, GMAW, and SMAW using matching AWS ERNiCu-7 / ENiCu-7 (Monel 60 / 190) filler metals; ensure sulfur-free surface cleanliness.',
    surfaceFinishes: ['Annealed & Pickled / Descaled', 'Cold-Rolled Sheet', 'Cold-Drawn / Peeled Bars'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B127/B164/B165/B564', 'PMI, hydrostatic/eddy-current testing, and visual/dimensional checks'],
    packagingAndSupply: 'Traceable UNS N04400 / 2.4360 stamping with protective end caps and export wooden crates.',
    applicationDetails: [
      { sector: 'Marine & Offshore', explanation: 'Offshore splash-zone riser sheathing, seawater piping, brackish heat-exchanger tubes, and pump/valve trim.' },
      { sector: 'Oil Refining (HF Alkylation)', explanation: 'Hydrofluoric acid alkylation vessels, piping, fittings, flanges, and crude-tower overhead condensers.' },
      { sector: 'Chemical & Salt Production', explanation: 'Brine heaters, salt evaporators, and caustic-alkali transfer systems.' },
    ],
  },

  'monel-k500': {
    gradeId: 'monel-k500',
    overview:
      'Monel K500 (UNS N05500 / W.Nr. 2.4375) adds aluminium (2.30–3.15%) and titanium (0.35–0.85%) to the Monel 400 nickel-copper base, enabling precipitation hardening to ≥ 965 MPa tensile and ≥ 690 MPa yield strength while retaining marine corrosion resistance and non-magnetic permeability.',
    keyCharacteristics: [
      'Age-hardened ASTM B865 bars and forgings deliver ~3× the yield strength (≥ 690 MPa) and ~2× the tensile strength (≥ 965 MPa) of Monel 400',
      'Remains non-magnetic down to sub-zero cryogenic temperatures (Curie temperature well below −100 °C)',
      'Low wear/galling rate and strong resistance to sour-gas and flowing seawater corrosion',
    ],
    advantages: [
      'Combines marine/HF-acid corrosion performance with high-load shafting, fastener, and drill-collar strength',
      'Non-magnetic permeability ideal for directional oilfield MWD/LWD drill collars and naval minesweeping hardware',
    ],
    limitations: [
      'Susceptible to hydrogen embrittlement if over-protected by excessive subsea cathodic protection—adhere to NACE MR0175 hardness ceilings (≤ 35 HRC)',
      'Weldable only in the annealed condition prior to controlled post-weld aging; ASTM B865 covers bars/forgings while plate/pipe follow BS 3072/3074 NA18 or QQ-N-286',
    ],
    heatTreatment:
      'Solution anneal at 980–1040 °C + rapid quench; age-harden at 580–600 °C for 8–16 h followed by controlled step-cooling to 480 °C.',
    weldingAndFabrication:
      'Perform rough machining and welding (using ERNiCu-7 filler; note weld metal does not age-harden to full K-500 strength) in the annealed state before final aging and finish grinding.',
    surfaceFinishes: ['Age-Hardened Peeled / Turned / Centerless Ground Bars', 'Forged & Proof-Machined Flanges', 'Descaled Plate/Pipe (BS NA18)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with aging cycle record, tensile, and HRC hardness', 'Ultrasonic bar testing (ASTM A388), NACE MR0175 ≤ 35 HRC verification, and PMI on enquiry'],
    packagingAndSupply: 'Individual heat/lot marking in export timber boxes with protective wrapping.',
    applicationDetails: [
      { sector: 'Marine & Naval Engineering', explanation: 'High-strength marine propeller shafts, centrifugal pump shafts, impellers, valve stems, and non-magnetic fasteners.' },
      { sector: 'Oil & Gas Drilling', explanation: 'Non-magnetic drill collars, subsea valve actuators, wellhead fasteners, and sour-service downhole hardware (≤ 35 HRC).' },
      { sector: 'Chemical & Pulp Processing', explanation: 'Doctor blades, scraper knives, and high-load corrosive pump components.' },
    ],
  },

  /* ========================================================================
     INCOLOY (2 Grades)
     ======================================================================== */
  'incoloy-800': {
    gradeId: 'incoloy-800',
    overview:
      'Incoloy 800 (UNS N08800 / W.Nr. 1.4876) is a nickel-iron-chromium alloy (30–35% Ni, 19–23% Cr, ≥ 39.5% Fe) engineered for elevated-temperature structural stability, resisting oxidation, carburization, and sigma-phase embrittlement in petrochemical heaters, reformers, and heat-treating equipment.',
    keyCharacteristics: [
      'Balanced Ni-Fe-Cr austenitic matrix maintains microstructural stability during extended thermal exposure up to ~815 °C',
      'Strong resistance to internal oxidation, carburization, and steam/process-gas scaling',
      '≥ 520 MPa tensile strength and ≥ 205 MPa yield strength in annealed ASTM B407/B408/B409/B564 forms',
    ],
    advantages: [
      'Immune to the brittle sigma-phase formation that degrades high-Cr stainless steels like 310S during long exposure at 650–850 °C',
      'More economical than higher-nickel Inconel 600 in many thermal and steam heat-exchanger roles',
    ],
    limitations: [
      'For ASME high-temperature creep-rupture design above ~600 °C, specify coarse-grained Incoloy 800H (N08810) or 800HT (N08811)',
      'Lacks molybdenum—not suitable for acidic chloride pitting service (select Incoloy 825 or Inconel 625)',
    ],
    heatTreatment: 'Mill anneal at ~980 °C (standard 800) followed by rapid cooling.',
    weldingAndFabrication:
      'Readily welded via GTAW, GMAW, and SMAW using AWS ERNiCr-3 (Filler Metal 82) or matching high-temperature Ni-Cr-Fe consumables.',
    surfaceFinishes: ['Annealed & Pickled / Descaled', 'Bright Annealed (tubing on enquiry)', 'Peeled / Drawn (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B407/B408/B409/B564', 'PMI, hydrostatic/eddy-current tube testing, and visual/dimensional inspection'],
    packagingAndSupply: 'Traceable UNS N08800 / 1.4876 markings with end caps and fumigated export crates.',
    applicationDetails: [
      { sector: 'Petrochemical & Refining', explanation: 'Ethylene pyrolysis pigtails, steam-methane reformer manifolds, hydrodealkylation heaters, and process heat exchangers.' },
      { sector: 'Heat Treatment & Industrial Furnaces', explanation: 'Radiant tubes, electric heating-element sheathing, muffles, and carburizing fixtures.' },
      { sector: 'Power Generation', explanation: 'Superheater and high-temperature steam-generator tubing resisting chloride SCC.' },
    ],
  },

  'incoloy-825': {
    gradeId: 'incoloy-825',
    overview:
      'Incoloy 825 (UNS N08825 / W.Nr. 2.4858) is a titanium-stabilized nickel-iron-chromium-molybdenum-copper alloy (38–46% Ni, 19.5–23.5% Cr, 2.5–3.5% Mo, 1.5–3.0% Cu) engineered for severe sulfuric and phosphoric acid environments, sour oil & gas production, and chloride stress-corrosion immunity.',
    keyCharacteristics: [
      '38–46% nickel provides virtual immunity to chloride-ion stress-corrosion cracking',
      'Molybdenum (2.5–3.5%) and Copper (1.5–3.0%) deliver strong resistance to reducing acids (sulfuric and phosphoric acid)',
      'Titanium stabilization (0.60–1.20% Ti) combined with stabilizing anneal prevents intergranular weld sensitization',
    ],
    advantages: [
      'Cost-effective nickel-alloy solution for sour-gas production, sulfuric acid pickling, and acidic chemical condensers',
      '≥ 586 MPa tensile and ≥ 241 MPa yield strength (plate/bar/cold-worked pipe) with ≥ 30% elongation',
    ],
    limitations: [
      'Avoid sustained exposure above ~540 °C where microstructural phase changes can impair corrosion resistance',
      'Lower molybdenum than Inconel 625 or Hastelloy C-276—evaluate higher-Mo alloys for hot concentrated hydrochloric acid or severe seawater crevices',
    ],
    heatTreatment: 'Stabilizing anneal at 930–980 °C followed by rapid air or water cooling to bind carbon as titanium carbides.',
    weldingAndFabrication:
      'Weld via GTAW, GMAW, or SMAW using over-alloyed AWS ERNiCrMo-3 (Alloy 625) or ERNiFeCr-1 (Alloy 65) consumables to maintain weld-metal pitting resistance.',
    surfaceFinishes: ['Stabilized Annealed & Pickled / Descaled', 'Peeled / Turned (bars)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC per ASTM B423/B424/B425/B564', 'ASTM A262 Practice C (Huey) or ASTM G28 sensitization test, PMI, and NDT on enquiry'],
    packagingAndSupply: 'Segregated alloy storage and fumigated export crates with full UNS N08825 / 2.4858 identification.',
    applicationDetails: [
      { sector: 'Oil & Gas (Sour Service)', explanation: 'Sour-gas gathering flowlines, downhole/surface piping, acid-gas scrubbers, and NACE MR0175 compliant fittings and flanges.' },
      { sector: 'Chemical & Acid Processing', explanation: 'Sulfuric acid evaporators, pickling heating coils, phosphoric acid coolers, and nuclear fuel reprocessing equipment.' },
      { sector: 'Pollution Control & Marine', explanation: 'FGD scrubber piping, seawater-cooled condensers, and acidic effluent transfer systems.' },
    ],
  },

  /* ========================================================================
     TITANIUM (2 Grades)
     ======================================================================== */
  'ti-grade-2': {
    gradeId: 'ti-grade-2',
    overview:
      'Titanium Grade 2 (UNS R50400 / W.Nr. 3.7035) is the industrial workhorse commercially pure (CP) alpha titanium grade, combining 4.51 g/cm³ low density, ≥ 345 MPa tensile strength, ≥ 20% ductility, and near-total immunity to ambient seawater, wet chlorine, and oxidizing chemical corrosion.',
    keyCharacteristics: [
      'Self-healing TiO₂ passive film resists seawater, brackish water, wet chlorine, hypochlorites, and nitric acid',
      'Density of 4.51 g/cm³ (~43% lighter than steel) with low thermal expansion (8.6 μm/m·K)',
      'Balanced strength (≥ 345 MPa TS, 275–450 MPa YS) and high cold formability (≥ 20% elongation)',
    ],
    advantages: [
      'Virtually eliminates seawater pitting and tube-wall corrosion allowance in power-plant condensers and desalination exchangers',
      'Readily formed, expanded into tube sheets, and welded under strict inert-gas shielding',
    ],
    limitations: [
      'NEVER use in anhydrous (dry) chlorine gas (rapid exothermic ignition hazard) or hydrofluoric acid',
      'Continuous ASME structural service typically limited to ~300–315 °C due to surface oxygen pickup; lower strength than Grade 5',
    ],
    heatTreatment: 'Stress relief at 480–595 °C; full anneal at 650–760 °C followed by air cooling. Non-hardenable by heat treatment.',
    weldingAndFabrication:
      'Weld exclusively by GTAW/GMAW/plasma using AWS ERTi-2 filler with comprehensive primary, trailing, and backside argon purging (weld bead must remain bright silver—blue/straw indicates oxygen contamination).',
    surfaceFinishes: ['Annealed, Descaled & Pickled (plates, sheets, pipes, tubes)', 'Centerless Ground / Peeled (bars & wire)'],
    inspectionAndTesting: ['EN 10204 3.1 MTC with O, N, H, C, Fe interstitial analysis per ASTM B265/B338/B348/B861/B381', 'Eddy-current & ultrasonic tube inspection, flaring/flattening tests, and PMI'],
    packagingAndSupply: 'Capped and oil-free clean packing inside lined export timber cases with full Grade 2 / UNS R50400 markings.',
    applicationDetails: [
      { sector: 'Power Generation & Desalination', explanation: 'Thin-walled ASTM B338 seawater condenser tubes, MSF desalination brine-heater tubing, and seawater piping.' },
      { sector: 'Chemical & Chlor-Alkali Processing', explanation: 'Wet-chlorine coolers, bleach reactors, nitric-acid exchangers, and anode baskets.' },
      { sector: 'Marine & Offshore', explanation: 'Subsea cooling coils, ballast/firewater piping, and corrosion-immune B363 fittings and B381 flanges.' },
    ],
  },

  'ti-grade-5': {
    gradeId: 'ti-grade-5',
    overview:
      'Titanium Grade 5 (Ti-6Al-4V / UNS R56400 / W.Nr. 3.7165) is the world’s premier alpha-beta titanium alloy, delivering ≥ 895 MPa tensile strength and ≥ 828 MPa yield strength at 4.43 g/cm³ density alongside strong marine and industrial corrosion resistance.',
    keyCharacteristics: [
      '6% Al (alpha stabilizer) and 4% V (beta stabilizer) create a high-strength alpha-beta structure (~2.5× stronger than CP Grade 2)',
      'Outstanding strength-to-weight ratio at 4.43 g/cm³ density across ambient to ~350–400 °C service',
      'Non-magnetic with low thermal expansion (8.6 μm/m·K) and strong seawater/marine durability',
    ],
    advantages: [
      'Replaces heavy alloy steels and superalloys in mass-critical aerospace, subsea, rotating, and racing components',
      'Respondable to solution-treating and aging (STA) for even higher mechanical strength where specified',
    ],
    limitations: [
      'Very low thermal conductivity (6.7 W/m·K) concentrates cutting heat at tool edges—requires low cutting speeds, high-pressure coolant, and sharp rigid tooling',
      'Lower cold-forming bendability than Grade 2; avoid dry chlorine gas and hydrofluoric acid',
    ],
    heatTreatment: 'Mill anneal at 700–790 °C (standard ASTM B265/B348/B381); optional Solution Treat (925–965 °C, water quench) + Age (480–595 °C) when STA strength is ordered.',
    weldingAndFabrication:
      'Weldable using AWS ERTi-5 (or ERTi-5ELI for higher weld ductility) under strict argon face, trailing, and root shielding; post-weld stress relief (~540–650 °C) is recommended for restrained structures.',
    surfaceFinishes: ['Annealed, Descaled & Pickled (plate/sheet/pipe)', 'Centerless Ground / Peeled (bars)', 'Proof-Machined (B381 rings & flanges)'],
    inspectionAndTesting: ['EN 10204 3.1 / 3.2 MTC with Al/V and interstitial O/N/H analysis', 'Ultrasonic examination (AMS 2631 / ASTM B348), alpha-case inspection, and PMI on enquiry'],
    packagingAndSupply: 'Traceable Grade 5 / UNS R56400 marking in lined, moisture-protected export timber cases.',
    applicationDetails: [
      { sector: 'Aerospace & Gas Turbines', explanation: 'Airframe forgings, compressor blades/discs, landing-gear fittings, and precision machined structural rings.' },
      { sector: 'Offshore & Subsea Oil/Gas', explanation: 'High-strength tapered stress joints, subsea pressure housings, valve stems, and corrosion-immune B381 forged flanges/rings.' },
      { sector: 'High-Performance Industrial & Motorsport', explanation: 'Connecting rods, high-speed centrifuge rotors, hydraulic actuators, and lightweight structural fasteners.' },
    ],
  },
}
