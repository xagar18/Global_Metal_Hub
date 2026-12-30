/**
 * Global Metal Hub — Central Registry of All 15 Product-Specific Metal Calculators
 *
 * Maps 1-to-1 to every registered product form in `src/data/product-types/product-types.json`,
 * providing structured routing, SEO/AEO metadata, calculator-specific FAQs,
 * and cross-linking helpers from catalogue product pages.
 */

import type { CalculatorDefinition, CalculatorId } from '../../types/calculator.ts'
import type { ProductTypeCategory } from '../../types/catalog.ts'

export const CALCULATORS_ROOT_PATH = '/calculators'

export const CALCULATOR_CATEGORY_LABELS: Readonly<
  Record<ProductTypeCategory, string>
> = {
  tubular: 'Tubular',
  'flat-rolled': 'Flat-Rolled',
  'long-products': 'Bars & Wire',
  'formed-and-structural': 'Formed & Structural',
  'piping-components': 'Piping Components',
}

export const CALCULATOR_REGISTRY: readonly CalculatorDefinition[] = [
  /* ------------------------------------------------------------------------
     1. TUBULAR
     ------------------------------------------------------------------------ */
  {
    id: 'pipe',
    slug: 'pipe',
    productTypeId: 'pipe',
    productTypeSlug: 'pipes',
    category: 'tubular',
    categoryLabel: 'Tubular',
    title: 'Pipe Weight & Capacity Calculator',
    shortTitle: 'Pipe Calculator',
    tagline:
      'Calculate plain-end industrial pipe weight, linear kg/m, inside diameter, internal bore volume, and external coating area using OD & Wall Thickness or ASME B36.10M / B36.19M schedule presets.',
    cardDescription:
      'OD & Wall Thickness or ASME B36.10M / B36.19M NPS × Schedule presets, plus bore capacity (L/m) and coating area.',
    keyInputs: ['OD or NPS/Schedule', 'Wall Thickness', 'Length & Qty'],
    formulaBadge: 'π(OD − WT)·WT·L·ρ',
    hasApproximationNote: false,
    defaultMaterialSlug: 'stainless-steel',
    defaultGradeSlug: '304',
    seo: {
      title: 'Industrial Metal Pipe Weight Calculator (ASME B36.10M / B36.19M) | Global Metal Hub',
      description:
        'Calculate theoretical pipe weight (kg/m, lb/ft, total MT), inside diameter, bore capacity (L/m), and external surface area across stainless, duplex, carbon, alloy, copper, nickel & titanium pipes.',
      keywords: [
        'metal pipe weight calculator',
        'stainless steel pipe weight calculator',
        'carbon steel pipe weight formula',
        'ASME B36.19M pipe weight',
        'ASME B36.10M schedule weight',
        'pipe kg per meter calculator',
        'pipe internal volume calculator',
        'Global Metal Hub pipe calculator',
      ],
    },
    aeoQuestion: 'How do you calculate theoretical industrial metal pipe weight?',
    aeoAnswer:
      'Plain-end pipe mass is calculated with the ASME B36.10M / B36.19M equation m = ρ × π × (OD − WT) × WT × L, where OD and WT are nominal outside diameter and wall thickness, L is length, and ρ is alloy density. Global Metal Hub loads verified room-temperature densities for 41 ferrous, copper, nickel, and titanium grades and flags Aluminium densities pending Hindalco TDS confirmation.',
    faqs: [
      {
        id: 'calc-pipe-faq-schedule',
        question: 'Why does the Pipe Calculator separate ASME B36.19M and ASME B36.10M schedules?',
        answer:
          'At NPS 10" and 12" and above, stainless steel "S" schedules under ASME B36.19M differ from carbon steel schedules under ASME B36.10M—for example, 12" Sch 40S is 9.53 mm whereas 12" Sch 40 is 10.31 mm, and 10" Sch 80S is 12.70 mm whereas 10" Sch 80 is 15.09 mm.',
      },
      {
        id: 'calc-pipe-faq-tolerance',
        question: 'Does theoretical pipe weight include seamless wall tolerances or bevel ends?',
        answer:
          'No. The plain-end theoretical equation uses exact nominal OD and wall thickness. Actual dispatched weight varies within mill wall-thickness tolerances (e.g., ±12.5% for seamless pipe under ASTM A106/A312) and any protective coatings.',
      },
    ],
  },
  {
    id: 'tube',
    slug: 'tube',
    productTypeId: 'tube',
    productTypeSlug: 'tubes',
    category: 'tubular',
    categoryLabel: 'Tubular',
    title: 'Tube Weight & BWG Gauge Calculator',
    shortTitle: 'Tube Calculator',
    tagline:
      'Calculate theoretical mass for round heat-exchanger/instrumentation tubes (with BWG 10–24 wall presets) as well as square and rectangular hollow tubing.',
    cardDescription:
      'Round tubes with BWG gauge quick-fill (10–24 BWG) plus Square and Rectangular hollow tube calculations.',
    keyInputs: ['Round / Sq / Rect Profile', 'OD or Sides', 'WT / BWG & Length'],
    formulaBadge: 'Round / Box Hollow',
    hasApproximationNote: true,
    approximationShortNote: 'Square/Rect box tubes assume sharp corners (corner radii ~1–4% lighter).',
    defaultMaterialSlug: 'stainless-steel',
    defaultGradeSlug: '316l',
    seo: {
      title: 'Metal Tube Weight Calculator — Round (BWG), Square & Rectangular | Global Metal Hub',
      description:
        'Calculate theoretical weight for round heat-exchanger tubes (with Birmingham Wire Gauge BWG 10–24 presets), square tubes, and rectangular hollow tubes across industrial metal alloys.',
      keywords: [
        'metal tube weight calculator',
        'BWG tube wall thickness calculator',
        'heat exchanger tube weight',
        'square hollow tube weight calculator',
        'rectangular tube weight formula',
        'stainless steel tube kg per meter',
        'copper instrumentation tube weight',
        'Global Metal Hub tube calculator',
      ],
    },
    aeoQuestion: 'How is round, square, and rectangular metal tube weight calculated?',
    aeoAnswer:
      'Round tube weight uses exact annular area A = π(OD − WT)WT, with optional Birmingham Wire Gauge (BWG) wall conversion for heat-exchanger tubing. Square and rectangular hollow tubes use nominal sharp-corner areas 4t(A − t) and 2t(W + H − 2t), flagged as an upper-bound estimate because real corner radii slightly reduce actual mass.',
    faqs: [
      {
        id: 'calc-tube-faq-bwg',
        question: 'When should I use BWG wall thickness in the Tube Calculator?',
        answer:
          'Heat-exchanger, condenser, and instrumentation tubes under ASTM A213, A249, A269, and B111 are frequently specified by OD and Birmingham Wire Gauge (BWG), where smaller gauge numbers correspond to thicker walls (e.g., 16 BWG = 1.651 mm, 18 BWG = 1.245 mm).',
      },
      {
        id: 'calc-tube-faq-corners',
        question: 'Why are square and rectangular hollow tubes flagged as nominal approximations?',
        answer:
          'Real cold-formed and extruded box sections have rounded external and internal corner radii per ASTM A554/A500 or EN 10219, which typically makes actual linear mass 1–4% lighter than the idealized sharp-corner formula.',
      },
    ],
  },

  /* ------------------------------------------------------------------------
     2. FLAT-ROLLED
     ------------------------------------------------------------------------ */
  {
    id: 'sheet',
    slug: 'sheet',
    productTypeId: 'sheet',
    productTypeSlug: 'sheets',
    category: 'flat-rolled',
    categoryLabel: 'Flat-Rolled',
    title: 'Sheet Metal Weight & Area Calculator',
    shortTitle: 'Sheet Calculator',
    tagline:
      'Calculate thin-to-medium gauge metal sheet weight, areal weight (kg/m² & lb/ft²), and one-side/both-side surface area with standard industrial sheet size presets.',
    cardDescription:
      'Thickness (mm / in / µm), standard sheet presets (4×8 ft, 1250×2500, 1500×3000), kg/m², and coating area.',
    keyInputs: ['Thickness (mm / in / µm)', 'Width × Length', 'Sheet Count'],
    formulaBadge: 'T × W × L × ρ',
    hasApproximationNote: false,
    defaultMaterialSlug: 'stainless-steel',
    defaultGradeSlug: '304',
    seo: {
      title: 'Metal Sheet Weight & Area Calculator (kg/m², lb/ft²) | Global Metal Hub',
      description:
        'Calculate theoretical sheet metal weight per sheet, total kg/MT, areal weight (kg/m² & lb/ft²), and surface area for stainless steel, duplex, carbon steel, copper, brass, nickel alloys & titanium.',
      keywords: [
        'sheet metal weight calculator',
        'stainless steel sheet weight calculator',
        'sheet metal kg per square meter',
        '4x8 metal sheet weight',
        'copper brass sheet weight calculator',
        'sheet thickness mm weight formula',
        'industrial metal sheet calculator',
        'Global Metal Hub sheet calculator',
      ],
    },
    aeoQuestion: 'How do you calculate metal sheet weight and areal weight (kg/m²)?',
    aeoAnswer:
      'Sheet mass equals ρ × Thickness × Width × Length × Quantity, and areal weight in kg/m² equals Thickness (mm) × Density (g/cm³). Because gauge numbering differs between carbon steel, stainless steel, and non-ferrous metals, Global Metal Hub requires exact decimal thickness (mm, in, or µm) rather than ambiguous gauge numbers.',
    faqs: [
      {
        id: 'calc-sheet-faq-gauge',
        question: 'Why does the Sheet Calculator ask for decimal thickness instead of a single gauge dropdown?',
        answer:
          'Gauge systems (US Standard Steel Gauge, Manufacturers Standard, Stainless Gauge, SWG, and B&S/AWG for aluminium, brass, and copper) assign different thicknesses to the same gauge number. Entering exact thickness in mm, inches, or µm prevents costly ordering errors.',
      },
      {
        id: 'calc-sheet-faq-areal',
        question: 'What does areal weight (kg/m² and lb/ft²) represent?',
        answer:
          'Areal weight is the mass of one square meter (or one square foot) of sheet at the chosen thickness and alloy density—useful for structural dead-load checks, cladding design, and comparing alloys of equal thickness.',
      },
    ],
  },
  {
    id: 'plate',
    slug: 'plate',
    productTypeId: 'plate',
    productTypeSlug: 'plates',
    category: 'flat-rolled',
    categoryLabel: 'Flat-Rolled',
    title: 'Plate Weight & Tonnage Calculator',
    shortTitle: 'Plate Calculator',
    tagline:
      'Calculate heavy-gauge metal plate weight per plate, total metric tonnage (MT), and unit area mass using standard mill plate presets or custom cut-to-size dimensions.',
    cardDescription:
      'Heavy plate thickness, standard mill plate presets (1500×6000 to 2500×12000 mm), MT tonnage & kg/m².',
    keyInputs: ['Plate Thickness', 'Width × Length Presets', 'Plate Quantity'],
    formulaBadge: 'T × W × L × ρ',
    hasApproximationNote: false,
    defaultMaterialSlug: 'carbon-steel',
    defaultGradeSlug: 'a516-grade-70',
    seo: {
      title: 'Heavy Metal Plate Weight & Metric Tonnage Calculator | Global Metal Hub',
      description:
        'Estimate heavy steel, stainless, duplex, alloy steel, titanium, and nickel alloy plate weight in kg, metric tonnes (MT), lb, and kg/m² with standard industrial mill plate presets.',
      keywords: [
        'steel plate weight calculator',
        'metal plate tonnage calculator',
        'carbon steel plate weight kg',
        'stainless steel plate weight calculator',
        'A516 grade 70 plate weight',
        'plate kg per square meter',
        'industrial metal plate calculator',
        'Global Metal Hub plate calculator',
      ],
    },
    aeoQuestion: 'How do you calculate heavy metal plate weight and metric tonnage?',
    aeoAnswer:
      'Theoretical plate mass is calculated as Thickness × Width × Length × Density × Quantity (converted to kg, metric tonnes MT, and lb). For heavy hot-rolled plates under ASTM A20, A480, or EN 10029, Global Metal Hub notes that actual weighbridge weight can exceed nominal weight within permissible mill overweight tolerances.',
    faqs: [
      {
        id: 'calc-plate-faq-overweight',
        question: 'Why can actual delivered heavy plate weigh more than theoretical nominal weight?',
        answer:
          'Hot-rolled heavy plates are commonly produced with positive thickness crown and permissible overweight tolerances under ASTM A20, ASTM A480, or EN 10029. Use theoretical weight for engineering estimation and confirm invoicing basis (theoretical vs. actual weighbridge) on quotation.',
      },
      {
        id: 'calc-plate-faq-sheet-diff',
        question: 'How is the Plate Calculator different from the Sheet Calculator?',
        answer:
          'The Plate Calculator is tuned for heavy-gauge flat products (such as pressure-vessel and structural plates), featuring heavy mill size presets up to 2500 × 12000 mm, metric-tonne emphasis, and hot-rolled plate tolerance guidance.',
      },
    ],
  },
  {
    id: 'coil',
    slug: 'coil',
    productTypeId: 'coil',
    productTypeSlug: 'coils',
    category: 'flat-rolled',
    categoryLabel: 'Flat-Rolled',
    title: 'Coil Weight, Strip Length & OD Calculator',
    shortTitle: 'Coil Calculator',
    tagline:
      'Three-way industrial coil calculator: convert between strip length, coil weight, and coil outer diameter (OD) given strip thickness, coil width, and core inner diameter (508 / 610 mm).',
    cardDescription:
      '3 modes (Weight ↔ Length ↔ Coil OD/ID), standard 508/610 mm core IDs, PIW (lb/in) & kg/mm width.',
    keyInputs: ['3 Calculation Modes', 'Thickness & Width', 'Core ID (508/610 mm)'],
    formulaBadge: 'OD = √(ID² + 4Lt/π)',
    hasApproximationNote: true,
    approximationShortNote: 'OD ↔ Length assumes 100% tight winding without paper/PVC interleaving.',
    defaultMaterialSlug: 'stainless-steel',
    defaultGradeSlug: '304',
    seo: {
      title: 'Metal Coil Weight, Strip Length, OD & PIW Calculator | Global Metal Hub',
      description:
        'Convert metal coil weight to strip length, estimate coil outer diameter (OD) from 508 mm or 610 mm core ID, and calculate PIW (lb/in) and kg/mm of width for stainless, copper, brass & aluminium coils.',
      keywords: [
        'metal coil weight calculator',
        'coil strip length calculator',
        'coil outer diameter OD calculator',
        'stainless steel coil weight formula',
        'coil PIW pounds per inch width',
        'slit coil weight calculator',
        '508mm 610mm coil ID calculator',
        'Global Metal Hub coil calculator',
      ],
    },
    aeoQuestion: 'How do you calculate metal coil strip length, coil weight, and outer diameter (OD)?',
    aeoAnswer:
      'Coil mass equals ρ × t × W × L, so strip length from known weight is L = M / (ρ × t × W). Assuming tight winding (packing factor 1.00), outer diameter relates to strip length and core inner diameter by OD = √(ID² + 4Lt / π), with PIW equal to coil weight in pounds divided by coil width in inches.',
    faqs: [
      {
        id: 'calc-coil-faq-packing',
        question: 'How does paper interleaving or loose winding affect calculated coil OD?',
        answer:
          'The standard OD formula assumes 100% tight metal-to-metal winding (packing factor = 1.00). Protective paper or PVC film interleaving and minor interlayer air gaps typically increase physical coil OD by 1–4% (or lower true weight if calculated from a measured OD).',
      },
      {
        id: 'calc-coil-faq-piw',
        question: 'What is PIW (Pounds per Inch of Width) / kg per mm of width?',
        answer:
          'PIW (lb/in) and kg/mm express coil mass normalized per unit of coil width—critical for checking slitter recoiler capacity, decoiler mandrel limits, and crane handling limits.',
      },
    ],
  },

  /* ------------------------------------------------------------------------
     3. LONG PRODUCTS (BARS & WIRE)
     ------------------------------------------------------------------------ */
  {
    id: 'round-bar',
    slug: 'round-bar',
    productTypeId: 'round-bar',
    productTypeSlug: 'round-bars',
    category: 'long-products',
    categoryLabel: 'Bars & Wire',
    title: 'Round Bar Weight Calculator',
    shortTitle: 'Round Bar Calculator',
    tagline:
      'Calculate solid cylindrical bar weight per meter, weight per bar, total batch tonnage, and cross-sectional area across all industrial metal alloys.',
    cardDescription:
      'Solid cylindrical diameter × length × quantity, showing kg/m, lb/ft, piece mass, and cross-section area.',
    keyInputs: ['Bar Diameter (D)', 'Bar Length', 'Quantity'],
    formulaBadge: '(π/4)·D²·L·ρ',
    hasApproximationNote: false,
    defaultMaterialSlug: 'stainless-steel',
    defaultGradeSlug: '316l',
    seo: {
      title: 'Metal Round Bar Weight Calculator (kg/m, lb/ft, Total MT) | Global Metal Hub',
      description:
        'Calculate theoretical round bar weight per meter, per bar, and total metric tonnage for stainless steel, duplex, alloy steel (4140/4340), carbon steel, brass, copper, nickel alloys & titanium.',
      keywords: [
        'round bar weight calculator',
        'stainless steel round bar weight',
        'alloy steel 4140 round bar weight',
        'metal rod weight per meter formula',
        'titanium round bar weight calculator',
        'brass round bar weight',
        'solid cylinder metal weight',
        'Global Metal Hub round bar calculator',
      ],
    },
    aeoQuestion: 'What is the formula for solid metal round bar weight?',
    aeoAnswer:
      'Solid round bar weight is calculated using m = ρ × (π / 4) × D² × L × N, where D is nominal bar diameter, L is length, N is bar count, and ρ is alloy density. Linear mass in kg/m equals (π / 4) × D(mm)² × ρ(g/cm³) / 1000.',
    faqs: [
      {
        id: 'calc-rbar-faq-tolerance',
        question: 'Does bright-drawn vs. hot-rolled round bar affect calculated weight?',
        answer:
          'Nominal diameter formulas give the baseline weight for both. Hot-rolled black bars may carry slightly wider positive/negative diameter tolerances (e.g., ASTM A484/A276) than precision centerless-ground or cold-drawn h9 bars.',
      },
      {
        id: 'calc-rbar-faq-forged',
        question: 'Can I use this calculator for large forged round shafts?',
        answer:
          'Yes—enter the rough-machined or proof-machined shaft diameter (including any machining stock allowance) rather than the final finished drawing diameter to estimate dispatch weight.',
      },
    ],
  },
  {
    id: 'flat-bar',
    slug: 'flat-bar',
    productTypeId: 'flat-bar',
    productTypeSlug: 'flat-bars',
    category: 'long-products',
    categoryLabel: 'Bars & Wire',
    title: 'Flat Bar Weight Calculator',
    shortTitle: 'Flat Bar Calculator',
    tagline:
      'Calculate rectangular flat bar weight per meter, piece weight, total weight, and external painting/coating surface area.',
    cardDescription:
      'Width × Thickness × Length × Quantity with linear kg/m, piece weight, and external perimeter surface area.',
    keyInputs: ['Width (W)', 'Thickness (T)', 'Length & Quantity'],
    formulaBadge: 'W × T × L × ρ',
    hasApproximationNote: false,
    defaultMaterialSlug: 'stainless-steel',
    defaultGradeSlug: '304',
    seo: {
      title: 'Metal Flat Bar Weight Calculator (Width × Thickness × Length) | Global Metal Hub',
      description:
        'Calculate theoretical rectangular flat bar weight (kg/m, lb/ft, total kg & MT) and surface area across stainless steel, carbon steel, alloy steel, copper busbar, brass, titanium & Monel.',
      keywords: [
        'flat bar weight calculator',
        'stainless steel flat bar weight',
        'copper flat busbar weight calculator',
        'carbon steel flat bar kg per meter',
        'rectangular bar weight formula',
        'metal flat bar tonnage',
        'industrial flat bar calculator',
        'Global Metal Hub flat bar calculator',
      ],
    },
    aeoQuestion: 'How do you calculate industrial metal flat bar weight?',
    aeoAnswer:
      'Flat bar theoretical weight equals ρ × Width × Thickness × Length × Quantity, with linear weight in kg/m equal to Width (mm) × Thickness (mm) × Density (g/cm³) / 1000. It applies to rolled flats, slit-and-edged flat bars, and rectangular copper/brass busbars.',
    faqs: [
      {
        id: 'calc-fbar-faq-busbar',
        question: 'Can this calculator estimate copper or brass electrical busbar weight?',
        answer:
          'Yes. Select Copper (C11000, C10100, or C12200) or Brass to load verified CDA copper/brass densities (8.89–8.94 g/cm³ for copper) and compute exact linear mass in kg/m.',
      },
      {
        id: 'calc-fbar-faq-plate-diff',
        question: 'When should I use Flat Bar Calculator instead of Plate Calculator?',
        answer:
          'Use the Flat Bar Calculator for long rectangular stock priced or tracked by running meter (kg/m and lb/ft), and the Plate Calculator for wide flat-rolled plates tracked by areal weight (kg/m²) and sheet/plate dimensions.',
      },
    ],
  },
  {
    id: 'square-bar',
    slug: 'square-bar',
    productTypeId: 'square-bar',
    productTypeSlug: 'square-bars',
    category: 'long-products',
    categoryLabel: 'Bars & Wire',
    title: 'Square Bar Weight Calculator',
    shortTitle: 'Square Bar Calculator',
    tagline:
      'Calculate solid square-section bar weight per meter, total weight, cross-sectional area, and across-corners diagonal clearance.',
    cardDescription:
      'Side width (A/F) × Length × Quantity, computing kg/m, total weight, and exact diagonal clearance (S√2).',
    keyInputs: ['Side Width (S)', 'Bar Length', 'Quantity'],
    formulaBadge: 'S² × L × ρ',
    hasApproximationNote: false,
    defaultMaterialSlug: 'stainless-steel',
    defaultGradeSlug: '304',
    seo: {
      title: 'Metal Square Bar Weight & Diagonal Clearance Calculator | Global Metal Hub',
      description:
        'Calculate theoretical solid square bar weight (kg/m, lb/ft, total kg & MT), cross-sectional area, and across-corners diagonal dimension for stainless, carbon steel, brass & aluminium bars.',
      keywords: [
        'square bar weight calculator',
        'stainless steel square bar weight',
        'carbon steel square bar kg per meter',
        'square bar diagonal across corners',
        'brass square bar weight formula',
        'metal square stock calculator',
        'solid square bar tonnage',
        'Global Metal Hub square bar calculator',
      ],
    },
    aeoQuestion: 'How do you calculate solid metal square bar weight and diagonal size?',
    aeoAnswer:
      'Solid square bar weight uses m = ρ × S² × L × N, where S is the side width across flats. Its circumscribed across-corners diagonal equals S × √2 (≈ 1.4142 × S), useful for machining spindle and collet clearance checks.',
    faqs: [
      {
        id: 'calc-sbar-faq-diag',
        question: 'Why does the Square Bar Calculator report Across-Corners diagonal?',
        answer:
          'When machining square bar stock in a lathe chuck or feeding through a round spindle bore, the minimum bore diameter must clear the square diagonal S√2 (~1.4142 × side width).',
      },
      {
        id: 'calc-sbar-faq-hollow',
        question: 'Should I use this calculator for hollow square tubing?',
        answer:
          'No. This calculator is strictly for solid square bars. For hollow square structural or ornamental tubing, use the Tube Weight & BWG Gauge Calculator in Square Hollow mode.',
      },
    ],
  },
  {
    id: 'hex-bar',
    slug: 'hex-bar',
    productTypeId: 'hex-bar',
    productTypeSlug: 'hex-bars',
    category: 'long-products',
    categoryLabel: 'Bars & Wire',
    title: 'Hex Bar Weight & Across-Corners Calculator',
    shortTitle: 'Hex Bar Calculator',
    tagline:
      'Calculate regular hexagonal bar weight from Across-Flats (A/F) width using the exact √3/2 geometric factor, plus Across-Corners diameter for CNC collet sizing.',
    cardDescription:
      'Across-Flats (A/F) × Length × Quantity with exact (√3/2)·F² area and Across-Corners chuck clearance.',
    keyInputs: ['Across Flats (A/F)', 'Bar Length', 'Quantity'],
    formulaBadge: '(√3/2)·(A/F)²·L·ρ',
    hasApproximationNote: false,
    defaultMaterialSlug: 'brass',
    defaultGradeSlug: 'c36000',
    seo: {
      title: 'Hex Bar Weight & Across-Corners Calculator (A/F Formula) | Global Metal Hub',
      description:
        'Calculate exact hexagonal bar weight (kg/m, lb/ft, total kg) from Across-Flats (A/F) dimension plus Across-Corners diameter for stainless steel, brass C36000, carbon steel, Monel & aluminium hex bars.',
      keywords: [
        'hex bar weight calculator',
        'hexagonal bar weight formula across flats',
        'brass C36000 hex bar weight',
        'stainless steel hex bar kg per meter',
        'hex bar across corners calculator',
        '0.866 hex bar area formula',
        'CNC hex bar stock calculator',
        'Global Metal Hub hex bar calculator',
      ],
    },
    aeoQuestion: 'What is the exact formula for hexagonal metal bar weight from Across-Flats (A/F)?',
    aeoAnswer:
      'For a regular hexagon specified by Across-Flats width F, cross-sectional area is exactly A = (√3 / 2) × F² ≈ 0.866025 × F², so bar weight is m = ρ × (√3 / 2) × F² × L × N. Across-Corners diameter equals (2 / √3) × F ≈ 1.1547 × F.',
    faqs: [
      {
        id: 'calc-hbar-faq-af',
        question: 'Is hex bar size measured Across Flats (A/F) or Across Corners (A/C)?',
        answer:
          'Industrial hex bars are always ordered and specified by Across-Flats (A/F) wrench size. The calculator automatically computes Across-Corners (1.1547 × A/F) for CNC bar-feeder and chuck clearance checks.',
      },
      {
        id: 'calc-hbar-faq-constant',
        question: 'Where does the 0.866025 constant in hex bar weight calculations come from?',
        answer:
          'A regular hexagon consists of six equilateral triangles with altitude F/2 and base F/√3, yielding total cross-sectional area (√3 / 2) × F² ≈ 0.8660254 × F².',
      },
    ],
  },
  {
    id: 'wire',
    slug: 'wire',
    productTypeId: 'wire',
    productTypeSlug: 'wire',
    category: 'long-products',
    categoryLabel: 'Bars & Wire',
    title: 'Wire Weight & Spool Length Calculator',
    shortTitle: 'Wire Calculator',
    tagline:
      'Bidirectional drawn-wire calculator: compute total wire weight from length OR calculate exact running meters per spool/coil from net spool weight.',
    cardDescription:
      '2 modes (Length → Weight & Spool Weight → Length), decimal wire diameter, g/m, kg/km & m/kg yield.',
    keyInputs: ['Length ↔ Spool Weight', 'Wire Diameter', 'Spool Count'],
    formulaBadge: 'L = M / [ρ·(π/4)·d²]',
    hasApproximationNote: false,
    defaultMaterialSlug: 'stainless-steel',
    defaultGradeSlug: '316l',
    seo: {
      title: 'Metal Wire Weight & Spool Length Calculator (g/m, kg/km, m/kg) | Global Metal Hub',
      description:
        'Convert industrial metal wire length to weight or estimate total meters per spool/coil from net weight across stainless steel, copper, brass, Inconel, Monel, nickel & titanium wire.',
      keywords: [
        'metal wire weight calculator',
        'wire length per kg spool calculator',
        'stainless steel wire weight g per meter',
        'copper wire weight kg per km',
        'welding wire spool length calculator',
        'titanium Inconel wire weight',
        'drawn wire yield meters per kg',
        'Global Metal Hub wire calculator',
      ],
    },
    aeoQuestion: 'How do you calculate wire length in a spool from wire weight and diameter?',
    aeoAnswer:
      'Wire length equals Net Weight divided by linear mass: L = M / [ρ × (π / 4) × d²]. Linear wire mass in g/m (numerically equal to kg/km) is (π / 4) × d(mm)² × ρ(g/cm³), using exact decimal diameter rather than regional wire gauge numbers.',
    faqs: [
      {
        id: 'calc-wire-faq-tare',
        question: 'Does spool weight include the plastic or wooden spool drum?',
        answer:
          'No. Enter the net metal wire weight (excluding spool/reel tare weight) so the calculated running length reflects actual usable wire.',
      },
      {
        id: 'calc-wire-faq-gauge',
        question: 'Why does the Wire Calculator use decimal diameter instead of SWG or AWG?',
        answer:
          'Standard Wire Gauge (SWG), American Wire Gauge (AWG), and Steel Wire Gauge (W&M) assign different diameters to the same gauge number. Decimal diameter in mm or inches removes ambiguity across alloys.',
      },
    ],
  },

  /* ------------------------------------------------------------------------
     4. FORMED & STRUCTURAL
     ------------------------------------------------------------------------ */
  {
    id: 'circle',
    slug: 'circle',
    productTypeId: 'circle',
    productTypeSlug: 'circles',
    category: 'formed-and-structural',
    categoryLabel: 'Formed & Structural',
    title: 'Circle / Blank Disc Weight Calculator',
    shortTitle: 'Circle Calculator',
    tagline:
      'Calculate circular blank disc weight, disc area, and single-square blank stock comparison (showing theoretical 21.46% corner trim ratio vs. un-nested square stock).',
    cardDescription:
      'Disc Diameter × Thickness × Qty, showing weight per circle, disc area, and square-blank trim comparison.',
    keyInputs: ['Circle Diameter (D)', 'Thickness (T)', 'Disc Quantity'],
    formulaBadge: '(π/4)·D²·T·ρ',
    hasApproximationNote: false,
    defaultMaterialSlug: 'stainless-steel',
    defaultGradeSlug: '304',
    seo: {
      title: 'Metal Circle & Blank Disc Weight Calculator | Global Metal Hub',
      description:
        'Calculate theoretical weight for blanked metal circles and discs plus single-square sheet stock comparison across stainless steel, carbon steel, brass & aluminium.',
      keywords: [
        'metal circle weight calculator',
        'stainless steel circle weight formula',
        'metal blank disc weight',
        'brass circle disc weight',
        'deep drawing blank weight calculator',
        'circle vs square sheet trim scrap',
        'circular plate weight calculator',
        'Global Metal Hub circle calculator',
      ],
    },
    aeoQuestion: 'How do you calculate metal circle (disc) blank weight?',
    aeoAnswer:
      'Circular disc weight equals ρ × (π / 4) × D² × T × N, where D is circle diameter and T is thickness. Compared against an un-nested D × D square sheet blank, a single circle utilizes π/4 (78.54%) of the square area with 21.46% corner trim.',
    faqs: [
      {
        id: 'calc-circle-faq-nesting',
        question: 'Does the 21.46% corner trim ratio apply to staggered coil blanking?',
        answer:
          'No—21.46% (1 − π/4) is the geometric trim for cutting a single circle from a D × D square. Multi-row staggered nesting from wide coils or sheets achieves higher material utilization.',
      },
      {
        id: 'calc-circle-faq-ring',
        question: 'What if my disc has a center hole?',
        answer:
          'Use the Ring Weight Calculator (for an annular ring with OD and ID) or the Plate & Blind Flange Calculator if the disc also includes bolt holes or a raised face.',
      },
    ],
  },
  {
    id: 'ring',
    slug: 'ring',
    productTypeId: 'ring',
    productTypeSlug: 'rings',
    category: 'formed-and-structural',
    categoryLabel: 'Formed & Structural',
    title: 'Seamless Ring Weight Calculator',
    shortTitle: 'Ring Calculator',
    tagline:
      'Calculate rolled, forged, or machined annular ring weight, radial wall width, annular face area, and batch tonnage from OD, ID, and Axial Height.',
    cardDescription:
      'OD × ID × Axial Height × Qty with radial wall width, face area, and rough-forging envelope note.',
    keyInputs: ['Outer Dia (OD)', 'Inner Dia (ID)', 'Axial Height (H)'],
    formulaBadge: '(π/4)(OD²−ID²)·H·ρ',
    hasApproximationNote: true,
    approximationShortNote: 'Finished rectangular ring volume; add machining envelope for rough forgings.',
    defaultMaterialSlug: 'duplex-steel',
    defaultGradeSlug: 's32205',
    seo: {
      title: 'Forged & Rolled Seamless Ring Weight Calculator | Global Metal Hub',
      description:
        'Calculate theoretical weight for rolled, forged, and machined seamless metal rings from OD, ID, and axial height across alloy steel, duplex, stainless, Inconel, titanium & brass.',
      keywords: [
        'seamless ring weight calculator',
        'forged ring weight formula',
        'rolled ring weight OD ID height',
        'duplex steel ring weight',
        'Inconel 718 forged ring weight',
        'titanium ring weight calculator',
        'annular cylinder metal weight',
        'Global Metal Hub ring calculator',
      ],
    },
    aeoQuestion: 'How do you calculate rolled or forged seamless metal ring weight?',
    aeoAnswer:
      'Seamless rectangular-section ring mass equals ρ × (π / 4) × (OD² − ID²) × H × N, where OD is outer diameter, ID is inner diameter, and H is axial height. For rough-forged rings, enter rough envelope dimensions (including machining stock on OD, ID, and height) rather than finished drawing dimensions.',
    faqs: [
      {
        id: 'calc-ring-faq-forging',
        question: 'How should I estimate rough-forged ring shipping weight?',
        answer:
          'Add your required forging/machining allowance to OD, subtract allowance from ID, and add allowance to Axial Height before calculating—this tool computes exact rectangular-section volume without hidden oversize factors.',
      },
      {
        id: 'calc-ring-faq-flange',
        question: 'Can I use this for drilled plate flanges?',
        answer:
          'For drilled plate or blind flanges (with bolt holes and optional raised face), use our dedicated Plate & Blind Flange Calculator, which subtracts bolt-hole volume accurately.',
      },
    ],
  },
  {
    id: 'structural-sections',
    slug: 'structural-sections',
    productTypeId: 'structural-sections',
    productTypeSlug: 'structural-sections',
    category: 'formed-and-structural',
    categoryLabel: 'Formed & Structural',
    title: 'Structural Sections Weight Calculator',
    shortTitle: 'Structural Sections',
    tagline:
      'Estimate nominal linear weight (kg/m) and total weight for Equal/Unequal Angles, C-Channels, I/H-Beams, and T-Sections with clear fillet & taper confirmation notices.',
    cardDescription:
      '4 profiles (Angle, C-Channel, I/H-Beam, Tee) with labeled schematics and explicit mill-fillet disclosure.',
    keyInputs: ['Angle / Channel / Beam / Tee', 'Web & Flange Dims', 'Length & Qty'],
    formulaBadge: 'Sharp-Corner Nominal',
    hasApproximationNote: true,
    approximationShortNote: 'Excludes hot-rolled root fillets & flange taper (~1–5%); verify against ASTM A6 / IS 808 / EN 10056.',
    defaultMaterialSlug: 'carbon-steel',
    defaultGradeSlug: 'a36',
    seo: {
      title: 'Structural Steel & Metal Section Weight Calculator (Angle, Channel, Beam, Tee) | Global Metal Hub',
      description:
        'Estimate nominal weight (kg/m, lb/ft, total MT) for equal/unequal angles, C-channels, I-beams, H-beams, and T-sections with transparent fillet and mill-table confirmation notices.',
      keywords: [
        'structural steel weight calculator',
        'angle bar weight calculator',
        'C channel weight formula',
        'I beam H beam weight calculator',
        'T section metal weight',
        'A36 structural steel kg per meter',
        'stainless steel angle weight',
        'Global Metal Hub structural calculator',
      ],
    },
    aeoQuestion: 'How accurately can formulas estimate structural angle, channel, and beam weight?',
    aeoAnswer:
      'Sharp-corner web-and-flange formulas—such as t(a + b − t) for angles and (h − 2t_f)t_w + 2bt_f for I/H-beams—provide quick nominal estimates typically within 1–5% of standard tables. Because hot-rolled profiles include internal root fillets, toe radii, and tapered flanges (ASTM A6, EN 10056, IS 808), final structural tonnage should always be confirmed against the governing section table.',
    faqs: [
      {
        id: 'calc-struct-faq-fillets',
        question: 'Why does the Structural Sections Calculator flag results as nominal geometric approximations?',
        answer:
          'Real hot-rolled angles, channels, and beams feature root fillets, rounded toes, and sometimes sloped inner flange faces specified in ASTM A6, EN 10056, EN 10279, or IS 808. Those fillets typically add ~1–5% to actual kg/m compared with idealized sharp-corner calculations.',
      },
      {
        id: 'calc-struct-faq-extrusion',
        question: 'Does this work for extruded aluminium structural profiles?',
        answer:
          'Sharp-corner extruded profiles without fillets closely match the geometric area, but Aluminium density in Global Metal Hub requires confirmation from official Hindalco TDS (or an explicit indicative entry) before mass is reported.',
      },
    ],
  },

  /* ------------------------------------------------------------------------
     5. PIPING COMPONENTS (HONEST GEOMETRIC SCOPE + STANDARD TABLE FLAGS)
     ------------------------------------------------------------------------ */
  {
    id: 'fittings',
    slug: 'fittings',
    productTypeId: 'fittings',
    productTypeSlug: 'fittings',
    category: 'piping-components',
    categoryLabel: 'Piping Components',
    title: 'Butt-Weld Elbow Weight Calculator (Fittings)',
    shortTitle: 'Fittings (Elbows)',
    tagline:
      'Calculate uniform-wall 90°, 45°, 180°, or custom-angle butt-weld elbow weights using Pappus’s toroidal arc equation—with explicit standard-table scope flags for tees, reducers, and forged fittings.',
    cardDescription:
      'Butt-weld elbows (90°/45°/180°, LR 1.5D / SR 1.0D / custom R); flags tees, reducers & ASME B16.11 tables.',
    keyInputs: ['OD & Wall / NPS Preset', 'Bend Radius (LR/SR/R)', 'Angle & Qty'],
    formulaBadge: 'Pappus Toroidal Arc',
    hasApproximationNote: true,
    approximationShortNote: 'Uniform-wall elbows only; tees, reducers, caps & ASME B16.11 fittings require standard tables.',
    defaultMaterialSlug: 'stainless-steel',
    defaultGradeSlug: '316l',
    seo: {
      title: 'Butt-Weld Pipe Elbow Weight Calculator (ASME B16.9 LR / SR) | Global Metal Hub',
      description:
        'Estimate 90°, 45°, and 180° long-radius (1.5D) and short-radius (1.0D) butt-weld pipe elbow weights using Pappus’s toroidal theorem across stainless, duplex, carbon, alloy & nickel piping alloys.',
      keywords: [
        'butt weld elbow weight calculator',
        '90 degree LR elbow weight formula',
        'ASME B16.9 elbow weight',
        'pipe fitting weight calculator',
        'stainless steel elbow weight kg',
        '45 degree pipe elbow weight',
        'toroidal pipe bend mass formula',
        'Global Metal Hub fittings calculator',
      ],
    },
    aeoQuestion: 'How do you calculate butt-weld pipe elbow weight, and why are tees/reducers excluded?',
    aeoAnswer:
      'By Pappus’s Second Centroid Theorem, a uniform-wall pipe elbow swept through angle θ around centerline radius R has volume π(OD − WT)WT × (πRθ / 180°). Tees, concentric/eccentric reducers, caps, and forged ASME B16.11 fittings have crotch reinforcements and forging envelopes that do not follow a single generic formula and must be confirmed from manufacturer ASME B16.9 / B16.11 weight tables.',
    faqs: [
      {
        id: 'calc-fit-faq-others',
        question: 'Why does this calculator cover Butt-Weld Elbows and flag Tees, Reducers, and Forged Fittings?',
        answer:
          'A circular-arc elbow has a well-documented exact toroidal volume equation, whereas ASME B16.9 tees, reducers, caps, and ASME B16.11 forged socket-weld/threaded fittings have manufacturer-specific crotch thicknesses, knuckle transitions, and forging envelopes. We flag those explicitly rather than presenting unverified guesses.',
      },
      {
        id: 'calc-fit-faq-lrsr',
        question: 'What is the difference between Long Radius (LR) and Short Radius (SR) elbows?',
        answer:
          'Under ASME B16.9, a Long Radius (LR) elbow has a centerline bend radius R = 1.5 × NPS (in inches), while a Short Radius (SR) elbow has R = 1.0 × NPS (in inches). You can also enter any custom centerline bend radius directly.',
      },
    ],
  },
  {
    id: 'flanges',
    slug: 'flanges',
    productTypeId: 'flanges',
    productTypeSlug: 'flanges',
    category: 'piping-components',
    categoryLabel: 'Piping Components',
    title: 'Plate & Blind Flange Weight Calculator',
    shortTitle: 'Flange Calculator',
    tagline:
      'Calculate exact machined flat plate ring flange and blind flange weights with accurate bolt-hole volume deduction and optional raised face (RF)—explicitly flagging forged hubbed ASME B16.5 flanges.',
    cardDescription:
      'Plate Ring & Blind Flanges with bolt-hole subtraction and optional RF; flags hubbed ASME B16.5/B16.47 flanges.',
    keyInputs: ['Plate Ring / Blind', 'OD, Bore ID & Thickness', 'Bolt Holes & Opt. RF'],
    formulaBadge: 'Disc − Bolt Holes + RF',
    hasApproximationNote: true,
    approximationShortNote: 'Machined Plate Ring & Blind flanges only; hubbed WN/SO/SW flanges require ASME B16.5/B16.47 tables.',
    defaultMaterialSlug: 'carbon-steel',
    defaultGradeSlug: 'a106-grade-b',
    seo: {
      title: 'Plate & Blind Flange Weight Calculator (Bolt-Hole & RF Deduction) | Global Metal Hub',
      description:
        'Calculate exact machined flat plate ring flange and blind flange weight with bolt-hole subtraction and optional raised face (RF), with transparent scope notes for forged ASME B16.5 hubbed flanges.',
      keywords: [
        'blind flange weight calculator',
        'plate ring flange weight formula',
        'flange weight bolt hole deduction',
        'raised face blind flange weight',
        'stainless steel plate flange calculator',
        'carbon steel blind flange weight',
        'industrial piping flange calculator',
        'Global Metal Hub flange calculator',
      ],
    },
    aeoQuestion: 'How do you calculate plate ring and blind flange weight accurately?',
    aeoAnswer:
      'Machined flat plate and blind flange volume equals [(π/4)(OD² − ID²) − n(π/4)d_b²] × C plus optional raised-face volume (with ID = 0 for blind flanges). Hubbed forged flanges such as Weld-Neck, Slip-On with hub, Socket-Weld, and RTJ under ASME B16.5/B16.47 require standard dimensional weight tables due to tapered hubs and weld bevels.',
    faqs: [
      {
        id: 'calc-flange-faq-wn',
        question: 'Can I use this calculator for ASME B16.5 Weld-Neck or hubbed Slip-On flanges?',
        answer:
          'No. Weld-Neck, hubbed Slip-On, Socket-Weld, Lap-Joint, and RTJ flanges include tapered hubs, fillets, and weld bevels whose weights depend on ASME B16.5 / B16.47 / EN 1092-1 dimensional tables and forging practice. Use this tool for flat plate ring and blind flanges, or send your flange schedule via Request a Quote for exact weights.',
      },
      {
        id: 'calc-flange-faq-rf',
        question: 'Should Flange Body Thickness include the Raised Face (RF) height?',
        answer:
          'Enter Flange Body Thickness excluding the Raised Face height, then enable the Raised Face option to enter RF OD and RF height (commonly 1.6 mm for ASME Class 150/300 or 6.4 mm for Class 600+) so both volumes add accurately without double-counting.',
      },
    ],
  },
]

const calculatorsBySlug = new Map<string, CalculatorDefinition>(
  CALCULATOR_REGISTRY.map((c) => [c.slug, c]),
)

const calculatorsByProductTypeId = new Map<string, CalculatorDefinition>(
  CALCULATOR_REGISTRY.map((c) => [c.productTypeId, c]),
)

export function getAllCalculators(): readonly CalculatorDefinition[] {
  return CALCULATOR_REGISTRY
}

export function getCalculatorBySlug(
  slug: string,
): CalculatorDefinition | undefined {
  return calculatorsBySlug.get(slug)
}

export function getCalculatorById(
  id: CalculatorId,
): CalculatorDefinition | undefined {
  return calculatorsBySlug.get(id)
}

export function getCalculatorByProductTypeId(
  productTypeId: string,
): CalculatorDefinition | undefined {
  return calculatorsByProductTypeId.get(productTypeId)
}

export function getRelatedCalculators(
  currentSlug: string,
  limit = 4,
): CalculatorDefinition[] {
  const current = calculatorsBySlug.get(currentSlug)
  if (!current) return CALCULATOR_REGISTRY.slice(0, limit)

  const sameCategory = CALCULATOR_REGISTRY.filter(
    (c) => c.slug !== currentSlug && c.category === current.category,
  )
  const otherCategories = CALCULATOR_REGISTRY.filter(
    (c) => c.slug !== currentSlug && c.category !== current.category,
  )
  return [...sameCategory, ...otherCategories].slice(0, limit)
}

export function buildCalculatorUrl(
  slug: string,
  prefill?: { materialSlug?: string; gradeSlug?: string },
): string {
  const base = `${CALCULATORS_ROOT_PATH}/${slug}`
  if (!prefill?.materialSlug && !prefill?.gradeSlug) return base
  const params = new URLSearchParams()
  if (prefill.materialSlug) params.set('material', prefill.materialSlug)
  if (prefill.gradeSlug) params.set('grade', prefill.gradeSlug)
  const qs = params.toString()
  return qs ? `${base}?${qs}` : base
}

export function getAllCalculatorRoutePaths(): string[] {
  return [
    CALCULATORS_ROOT_PATH,
    ...CALCULATOR_REGISTRY.map((c) => `${CALCULATORS_ROOT_PATH}/${c.slug}`),
  ]
}
