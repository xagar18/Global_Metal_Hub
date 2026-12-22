/**
 * Global Metal Hub — Flexible Per-Product-Form Specification Schema Registry
 *
 * Ensures every Level 3 Product Form page displays ONLY specification parameters,
 * dimension column headers, visuals, and enquiry hints genuinely relevant to
 * that product form (e.g. OD/Schedule for pipes vs Thickness/Width for plates
 * vs Pressure Class/Facing for flanges). Never invents dimensions or stock.
 */

import type { ProductSizeColumn, ProductType } from '../../types/catalog.ts'

export interface ProductFormFieldDefinition {
  key: string
  label: string
}

export interface ProductFormSpecProfile {
  /** Ordered specification parameters relevant ONLY to this product form */
  relevantFields: readonly ProductFormFieldDefinition[]
  /** Expected dimension table columns when verified size data is present */
  sizeTableColumns: readonly ProductSizeColumn[]
  /** Tailored placeholder for Dimensions field in product enquiry form */
  dimensionsPlaceholder: string
  /** Tailored placeholder for Thickness / Wall / Schedule field in enquiry form */
  thicknessPlaceholder: string
  /** Tailored label for Thickness / Wall / Schedule field in enquiry form */
  thicknessLabel: string
  /** Tailored engineering guidance for what buyers should specify on RFQ */
  enquiryGuidance: string
}

const DEFAULT_PROFILE: ProductFormSpecProfile = {
  relevantFields: [
    { key: 'dimensions', label: 'Dimensions' },
    { key: 'length', label: 'Length' },
    { key: 'finish', label: 'Surface Finish' },
    { key: 'supplyCondition', label: 'Supply Condition' },
  ],
  sizeTableColumns: [
    { key: 'size', label: 'Size' },
    { key: 'dimensions', label: 'Dimensions' },
    { key: 'length', label: 'Length' },
    { key: 'standard', label: 'Standard' },
  ],
  dimensionsPlaceholder: 'e.g., Nominal dimensions & length',
  thicknessPlaceholder: 'e.g., Thickness or wall size',
  thicknessLabel: 'Thickness / Section',
  enquiryGuidance:
    'Specify exact dimensions, tolerances, finish, quantity, and governing specification standard.',
}

const FORM_SPEC_PROFILES: Record<string, ProductFormSpecProfile> = {
  pipe: {
    relevantFields: [
      { key: 'od', label: 'Outside Diameter (OD) / Nominal Bore' },
      { key: 'wallThickness', label: 'Wall Thickness' },
      { key: 'schedule', label: 'Pipe Schedule' },
      { key: 'length', label: 'Length (Single / Double Random / Cut)' },
      { key: 'manufacturingProcess', label: 'Manufacturing Type (Seamless / Welded)' },
      { key: 'endFinish', label: 'End Type (Plain / Beveled / Threaded)' },
      { key: 'supplyCondition', label: 'Supply Condition' },
    ],
    sizeTableColumns: [
      { key: 'od', label: 'OD / NB', unit: 'mm / in' },
      { key: 'wallThickness', label: 'Wall Thickness / Sch', unit: 'mm' },
      { key: 'length', label: 'Length', unit: 'm' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 2" NB (60.3 mm OD), 6m random length',
    thicknessPlaceholder: 'e.g., Sch 40S / 3.91 mm wall',
    thicknessLabel: 'Wall Thickness / Schedule',
    enquiryGuidance:
      'Specify Nominal Bore (NB) or OD, Schedule / Wall Thickness, Seamless or Welded type, and single/double random or cut lengths.',
  },
  tube: {
    relevantFields: [
      { key: 'od', label: 'Outside Diameter (OD)' },
      { key: 'wallThickness', label: 'Wall Thickness (mm / BWG)' },
      { key: 'length', label: 'Length (Straight / Coiled / U-Bend)' },
      { key: 'shape', label: 'Cross-Section Shape' },
      { key: 'manufacturingProcess', label: 'Manufacturing Type (Seamless / Welded)' },
      { key: 'supplyCondition', label: 'Supply Condition / Anneal' },
    ],
    sizeTableColumns: [
      { key: 'od', label: 'OD', unit: 'mm / in' },
      { key: 'wallThickness', label: 'Wall Thickness', unit: 'mm / BWG' },
      { key: 'length', label: 'Length', unit: 'm' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 19.05 mm OD × 6000 mm straight length',
    thicknessPlaceholder: 'e.g., 1.65 mm / 16 BWG',
    thicknessLabel: 'Wall Thickness / BWG',
    enquiryGuidance:
      'Specify exact OD, Wall Thickness (mm or BWG), Seamless or Welded construction, straight/coiled/U-bend form, and test requirements.',
  },
  plate: {
    relevantFields: [
      { key: 'thickness', label: 'Plate Thickness' },
      { key: 'width', label: 'Width' },
      { key: 'length', label: 'Length' },
      { key: 'finish', label: 'Surface Finish' },
      { key: 'supplyCondition', label: 'Supply Condition (Hot Rolled / Annealed)' },
    ],
    sizeTableColumns: [
      { key: 'thickness', label: 'Thickness', unit: 'mm' },
      { key: 'width', label: 'Width', unit: 'mm' },
      { key: 'length', label: 'Length', unit: 'mm' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 1500 mm width × 3000 mm length',
    thicknessPlaceholder: 'e.g., 10 mm / 12 mm / 25 mm',
    thicknessLabel: 'Plate Thickness',
    enquiryGuidance:
      'Specify Plate Thickness, Width × Length (standard mill or cut-to-size), surface finish, and heat-treatment condition.',
  },
  sheet: {
    relevantFields: [
      { key: 'thickness', label: 'Sheet Thickness / Gauge' },
      { key: 'width', label: 'Width' },
      { key: 'length', label: 'Length' },
      { key: 'finish', label: 'Surface Finish' },
      { key: 'supplyCondition', label: 'Supply Condition' },
    ],
    sizeTableColumns: [
      { key: 'thickness', label: 'Thickness', unit: 'mm / SWG' },
      { key: 'width', label: 'Width', unit: 'mm' },
      { key: 'length', label: 'Length', unit: 'mm' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 1250 mm × 2500 mm sheet',
    thicknessPlaceholder: 'e.g., 1.5 mm / 2.0 mm / 16 Gauge',
    thicknessLabel: 'Sheet Thickness / Gauge',
    enquiryGuidance:
      'Specify Sheet Thickness or gauge, Width × Length, required surface finish, and protective film requirements if any.',
  },
  coil: {
    relevantFields: [
      { key: 'thickness', label: 'Strip / Coil Thickness' },
      { key: 'width', label: 'Coil Width / Slit Width' },
      { key: 'coilWeight', label: 'Coil Weight / Inner Diameter' },
      { key: 'finish', label: 'Surface Finish' },
      { key: 'supplyCondition', label: 'Temper / Supply Condition' },
    ],
    sizeTableColumns: [
      { key: 'thickness', label: 'Thickness', unit: 'mm' },
      { key: 'width', label: 'Width', unit: 'mm' },
      { key: 'coilWeight', label: 'Coil ID / Weight' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 1000 mm / 1250 mm coil width',
    thicknessPlaceholder: 'e.g., 0.8 mm / 1.2 mm',
    thicknessLabel: 'Coil Thickness',
    enquiryGuidance:
      'Specify Coil Thickness, mill or slit Width, coil ID/maximum coil weight, edge condition, and surface finish.',
  },
  'round-bar': {
    relevantFields: [
      { key: 'diameter', label: 'Bar Diameter' },
      { key: 'length', label: 'Length' },
      { key: 'shape', label: 'Cross-Section Shape' },
      { key: 'finish', label: 'Finish / Dimensional Tolerance' },
      { key: 'supplyCondition', label: 'Supply Condition (Hot Rolled / Cold Drawn / Forged)' },
    ],
    sizeTableColumns: [
      { key: 'diameter', label: 'Diameter', unit: 'mm' },
      { key: 'length', label: 'Length', unit: 'm' },
      { key: 'finish', label: 'Finish / Tolerance' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 50 mm diameter × 3m / 6m length',
    thicknessPlaceholder: 'e.g., h9 / peeled / bright drawn tolerance',
    thicknessLabel: 'Diameter / Tolerance',
    enquiryGuidance:
      'Specify Bar Diameter, Length, surface condition (black, peeled, bright drawn, ground), and heat-treatment state.',
  },
  'flat-bar': {
    relevantFields: [
      { key: 'dimensions', label: 'Width × Thickness' },
      { key: 'length', label: 'Length' },
      { key: 'shape', label: 'Cross-Section Shape' },
      { key: 'supplyCondition', label: 'Supply Condition (Rolled / Slit / Cold Drawn)' },
    ],
    sizeTableColumns: [
      { key: 'width', label: 'Width', unit: 'mm' },
      { key: 'thickness', label: 'Thickness', unit: 'mm' },
      { key: 'length', label: 'Length', unit: 'm' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 50 mm width × 6m length',
    thicknessPlaceholder: 'e.g., 6 mm / 10 mm thickness',
    thicknessLabel: 'Bar Thickness',
    enquiryGuidance:
      'Specify Flat Bar Width × Thickness, Length, rolled or sheared-edge preference, and surface condition.',
  },
  'square-bar': {
    relevantFields: [
      { key: 'dimensions', label: 'Cross-Section Size (A/F)' },
      { key: 'length', label: 'Length' },
      { key: 'shape', label: 'Cross-Section Shape' },
      { key: 'supplyCondition', label: 'Supply Condition' },
    ],
    sizeTableColumns: [
      { key: 'size', label: 'Size (A/F)', unit: 'mm' },
      { key: 'length', label: 'Length', unit: 'm' },
      { key: 'finish', label: 'Finish' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 25 mm × 25 mm × 6m length',
    thicknessPlaceholder: 'e.g., 25 mm square cross-section',
    thicknessLabel: 'Section Size',
    enquiryGuidance:
      'Specify Square Bar cross-section size, Length, hot-rolled or cold-drawn condition, and dimensional tolerance.',
  },
  'hex-bar': {
    relevantFields: [
      { key: 'dimensions', label: 'Across Flats (A/F) Size' },
      { key: 'length', label: 'Length' },
      { key: 'shape', label: 'Cross-Section Shape' },
      { key: 'supplyCondition', label: 'Supply Condition' },
    ],
    sizeTableColumns: [
      { key: 'size', label: 'Across Flats (A/F)', unit: 'mm' },
      { key: 'length', label: 'Length', unit: 'm' },
      { key: 'finish', label: 'Finish' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 24 mm A/F × 3m length',
    thicknessPlaceholder: 'e.g., 24 mm Across Flats',
    thicknessLabel: 'Across Flats (A/F)',
    enquiryGuidance:
      'Specify Across-Flats (A/F) hex size, Length, cold-drawn or hot-rolled condition, and machining requirements.',
  },
  wire: {
    relevantFields: [
      { key: 'diameter', label: 'Wire Diameter' },
      { key: 'packaging', label: 'Supply Form (Spool / Coil / Cut Lengths)' },
      { key: 'finish', label: 'Surface Finish' },
      { key: 'supplyCondition', label: 'Temper / Condition (Annealed / Spring Hard)' },
    ],
    sizeTableColumns: [
      { key: 'diameter', label: 'Wire Diameter', unit: 'mm / SWG' },
      { key: 'packaging', label: 'Form' },
      { key: 'supplyCondition', label: 'Temper' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., Coil / Spool weight & packaging',
    thicknessPlaceholder: 'e.g., 1.2 mm / 2.0 mm wire diameter',
    thicknessLabel: 'Wire Diameter',
    enquiryGuidance:
      'Specify Wire Diameter, temper/hardness condition, spool or coil packaging weight, and surface finish.',
  },
  fittings: {
    relevantFields: [
      { key: 'fittingType', label: 'Fitting Type (Elbow / Tee / Reducer / Cap)' },
      { key: 'size', label: 'Nominal Pipe Size' },
      { key: 'schedule', label: 'Schedule / Pressure Class' },
      { key: 'connectionType', label: 'Connection (Butt-Weld / Socket-Weld / Threaded)' },
      { key: 'manufacturingProcess', label: 'Manufacturing Type (Seamless / Welded / Forged)' },
    ],
    sizeTableColumns: [
      { key: 'fittingType', label: 'Fitting Type' },
      { key: 'size', label: 'Nominal Size', unit: 'in / DN' },
      { key: 'schedule', label: 'Schedule / Class' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 4" 90° LR Elbow, 4"×2" Concentric Reducer',
    thicknessPlaceholder: 'e.g., Sch 40S / Class 3000',
    thicknessLabel: 'Schedule / Pressure Class',
    enquiryGuidance:
      'Specify Fitting Type (elbow, tee, reducer, cap, stub end), Nominal Size, Schedule or Pressure Class, and Seamless/Welded/Forged type.',
  },
  flanges: {
    relevantFields: [
      { key: 'flangeType', label: 'Flange Type (WN / SO / Blind / SW / Lap Joint)' },
      { key: 'size', label: 'Nominal Pipe Size' },
      { key: 'pressureClass', label: 'Pressure Class / Rating' },
      { key: 'facing', label: 'Flange Facing (RF / FF / RTJ)' },
      { key: 'schedule', label: 'Bore Schedule (for Weld-Neck)' },
    ],
    sizeTableColumns: [
      { key: 'flangeType', label: 'Flange Type' },
      { key: 'size', label: 'Size', unit: 'in / DN' },
      { key: 'pressureClass', label: 'Class / Rating' },
      { key: 'facing', label: 'Facing' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 6" Weld-Neck Flange, RF facing',
    thicknessPlaceholder: 'e.g., Class 150 / Class 300, Sch 40 bore',
    thicknessLabel: 'Pressure Class & Bore Schedule',
    enquiryGuidance:
      'Specify Flange Type (WN, SO, Blind, SW, Threaded, LJ), Nominal Size, Pressure Class (150#–2500# or PN), Facing (RF/FF/RTJ), and Bore Schedule.',
  },
  circle: {
    relevantFields: [
      { key: 'diameter', label: 'Circle Diameter' },
      { key: 'thickness', label: 'Thickness' },
      { key: 'finish', label: 'Surface Finish' },
      { key: 'supplyCondition', label: 'Supply Condition' },
    ],
    sizeTableColumns: [
      { key: 'diameter', label: 'Diameter', unit: 'mm' },
      { key: 'thickness', label: 'Thickness', unit: 'mm' },
      { key: 'finish', label: 'Finish' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 400 mm diameter blanked circle',
    thicknessPlaceholder: 'e.g., 2.0 mm / 3.0 mm thickness',
    thicknessLabel: 'Circle Thickness',
    enquiryGuidance:
      'Specify Circle Diameter, Thickness, surface finish, and deep-drawing or flat-disc tolerance requirements.',
  },
  ring: {
    relevantFields: [
      { key: 'od', label: 'Outer Diameter (OD)' },
      { key: 'id', label: 'Inner Diameter (ID)' },
      { key: 'thickness', label: 'Height / Axial Thickness' },
      { key: 'manufacturingProcess', label: 'Manufacturing Process (Rolled / Forged / Machined)' },
      { key: 'supplyCondition', label: 'Heat-Treatment / Supply Condition' },
    ],
    sizeTableColumns: [
      { key: 'od', label: 'OD', unit: 'mm' },
      { key: 'id', label: 'ID', unit: 'mm' },
      { key: 'thickness', label: 'Height / Thickness', unit: 'mm' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 450 mm OD × 320 mm ID',
    thicknessPlaceholder: 'e.g., 65 mm axial height',
    thicknessLabel: 'Height / Thickness',
    enquiryGuidance:
      'Specify Ring OD, ID, Height/Thickness, rough-machined or finish-machined state, and ultrasonic/NDT test requirements if applicable.',
  },
  'structural-sections': {
    relevantFields: [
      { key: 'profile', label: 'Section Profile (Angle / Channel / Beam / Tee)' },
      { key: 'dimensions', label: 'Section Dimensions' },
      { key: 'thickness', label: 'Web / Flange Thickness' },
      { key: 'length', label: 'Length' },
      { key: 'supplyCondition', label: 'Supply Condition (Hot Rolled / Extruded / Laser Fused)' },
    ],
    sizeTableColumns: [
      { key: 'profile', label: 'Profile' },
      { key: 'dimensions', label: 'Section Size', unit: 'mm' },
      { key: 'length', label: 'Length', unit: 'm' },
      { key: 'standard', label: 'Standard' },
    ],
    dimensionsPlaceholder: 'e.g., 50×50 mm Angle or 100×50 mm Channel, 6m length',
    thicknessPlaceholder: 'e.g., 5 mm / 6 mm leg thickness',
    thicknessLabel: 'Section Thickness',
    enquiryGuidance:
      'Specify Structural Profile (equal/unequal angle, channel, I-beam, flat/T-profile), dimensions, thickness, and standard or cut lengths.',
  },
}

export function getProductFormSpecProfile(
  productTypeId: string,
): ProductFormSpecProfile {
  return FORM_SPEC_PROFILES[productTypeId] ?? DEFAULT_PROFILE
}

export function getProductVisualPath(
  productType: ProductType,
  customImage?: string,
): string {
  if (customImage) return customImage
  return `/images/products/${productType.category}.svg`
}
