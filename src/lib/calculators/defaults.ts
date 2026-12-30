/**
 * Global Metal Hub — Sensible Industrial Defaults for All 15 Product Calculators
 */

import type {
  CircleCalculatorInputs,
  CoilCalculatorInputs,
  ElbowFittingInputs,
  FlangeCalculatorInputs,
  FlatBarInputs,
  FlatRolledInputs,
  HexBarInputs,
  PipeCalculatorInputs,
  RingCalculatorInputs,
  RoundBarInputs,
  SquareBarInputs,
  StructuralSectionInputs,
  TubeCalculatorInputs,
  WireCalculatorInputs,
} from './formulas.ts'

export const DEFAULT_PIPE_INPUTS: PipeCalculatorInputs = {
  od: '60.3',
  odUnit: 'mm',
  wallThickness: '3.91',
  wallUnit: 'mm',
  length: '6',
  lengthUnit: 'm',
  quantity: '1',
  scheduleTag: '2" NPS Sch 40S (ASME B36.19M)',
}

export const DEFAULT_TUBE_INPUTS: TubeCalculatorInputs = {
  profile: 'round',
  od: '25.4',
  side: '50',
  width: '60',
  height: '40',
  dimUnit: 'mm',
  wallThickness: '1.651',
  wallUnit: 'mm',
  length: '6',
  lengthUnit: 'm',
  quantity: '1',
  bwgTag: '16 BWG',
}

export const DEFAULT_SHEET_INPUTS: FlatRolledInputs = {
  thickness: '1.5',
  thicknessUnit: 'mm',
  width: '1220',
  widthUnit: 'mm',
  length: '2440',
  lengthUnit: 'mm',
  quantity: '1',
}

export const DEFAULT_PLATE_INPUTS: FlatRolledInputs = {
  thickness: '12',
  thicknessUnit: 'mm',
  width: '1500',
  widthUnit: 'mm',
  length: '6000',
  lengthUnit: 'mm',
  quantity: '1',
}

export const DEFAULT_COIL_INPUTS: CoilCalculatorInputs = {
  mode: 'by-weight',
  thickness: '1.0',
  thicknessUnit: 'mm',
  width: '1250',
  widthUnit: 'mm',
  innerDiameter: '508',
  idUnit: 'mm',
  stripLength: '250',
  lengthUnit: 'm',
  coilWeight: '3000',
  weightUnit: 'kg',
  outerDiameter: '1050',
  odUnit: 'mm',
}

export const DEFAULT_ROUND_BAR_INPUTS: RoundBarInputs = {
  diameter: '50',
  dimUnit: 'mm',
  length: '6',
  lengthUnit: 'm',
  quantity: '1',
}

export const DEFAULT_FLAT_BAR_INPUTS: FlatBarInputs = {
  width: '50',
  thickness: '10',
  dimUnit: 'mm',
  length: '6',
  lengthUnit: 'm',
  quantity: '1',
}

export const DEFAULT_SQUARE_BAR_INPUTS: SquareBarInputs = {
  side: '25',
  dimUnit: 'mm',
  length: '6',
  lengthUnit: 'm',
  quantity: '1',
}

export const DEFAULT_HEX_BAR_INPUTS: HexBarInputs = {
  acrossFlats: '24',
  dimUnit: 'mm',
  length: '3',
  lengthUnit: 'm',
  quantity: '1',
}

export const DEFAULT_WIRE_INPUTS: WireCalculatorInputs = {
  mode: 'by-weight',
  diameter: '1.2',
  dimUnit: 'mm',
  length: '1000',
  lengthUnit: 'm',
  spoolWeight: '25',
  weightUnit: 'kg',
  spools: '1',
}

export const DEFAULT_CIRCLE_INPUTS: CircleCalculatorInputs = {
  diameter: '400',
  dimUnit: 'mm',
  thickness: '2.0',
  thicknessUnit: 'mm',
  quantity: '10',
}

export const DEFAULT_RING_INPUTS: RingCalculatorInputs = {
  od: '450',
  id: '320',
  height: '65',
  dimUnit: 'mm',
  quantity: '1',
}

export const DEFAULT_STRUCTURAL_INPUTS: StructuralSectionInputs = {
  profile: 'angle',
  legA: '50',
  legB: '50',
  legThickness: '6',
  depth: '150',
  flangeWidth: '75',
  webThickness: '6',
  flangeThickness: '9',
  dimUnit: 'mm',
  length: '6',
  lengthUnit: 'm',
  quantity: '1',
}

export const DEFAULT_ELBOW_INPUTS: ElbowFittingInputs = {
  od: '114.3',
  odUnit: 'mm',
  wallThickness: '6.02',
  wallUnit: 'mm',
  bendRadius: '152.4',
  radiusUnit: 'mm',
  bendAngleDeg: '90',
  quantity: '1',
  presetTag: '4" NPS Sch 40S · LR 1.5D',
}

export const DEFAULT_FLANGE_INPUTS: FlangeCalculatorInputs = {
  flangeStyle: 'plate-ring',
  od: '228.6',
  boreId: '116.1',
  thickness: '22.3',
  boltCount: '8',
  boltHoleDia: '19.05',
  includeRaisedFace: true,
  raisedFaceOd: '157.2',
  raisedFaceHeight: '1.6',
  dimUnit: 'mm',
  quantity: '1',
}
