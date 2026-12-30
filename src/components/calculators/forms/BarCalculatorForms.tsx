import type {
  FlatBarInputs,
  HexBarInputs,
  RoundBarInputs,
  SquareBarInputs,
} from '../../../lib/calculators/formulas.ts'
import type { DimensionUnit, LengthUnit } from '../../../types/calculator.ts'
import { CalculatorSchematic } from '../CalculatorSchematic.tsx'
import { DimensionInput } from '../DimensionInput.tsx'

const DIM_UNITS = [
  { value: 'mm' as DimensionUnit, label: 'mm' },
  { value: 'in' as DimensionUnit, label: 'in' },
] as const

const LENGTH_UNITS = [
  { value: 'm' as LengthUnit, label: 'm' },
  { value: 'mm' as LengthUnit, label: 'mm' },
  { value: 'ft' as LengthUnit, label: 'ft' },
  { value: 'in' as LengthUnit, label: 'in' },
] as const

/* --------------------------------------------------------------------------
   ROUND BAR FORM
   -------------------------------------------------------------------------- */
export function RoundBarCalculatorForm({
  values,
  errors,
  onChange,
}: {
  values: RoundBarInputs
  errors: Record<string, string>
  onChange: (next: RoundBarInputs) => void
}) {
  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Round Bar Dimensions</span>
          <h3 className="gmh-h4">Enter Solid Cylindrical Bar Size</h3>
        </div>
      </div>

      <CalculatorSchematic calculatorId="round-bar" />

      <div className="gmh-form-grid gmh-form-grid--2">
        <DimensionInput
          id="rbar-diameter"
          label="Bar Diameter"
          symbol="D"
          value={values.diameter}
          unit={values.dimUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(diameter) => onChange({ ...values, diameter })}
          onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
          placeholder="e.g. 50"
          error={errors.diameter}
        />

        <DimensionInput
          id="rbar-length"
          label="Length per Bar"
          symbol="L"
          value={values.length}
          unit={values.lengthUnit}
          unitOptions={LENGTH_UNITS}
          onValueChange={(length) => onChange({ ...values, length })}
          onUnitChange={(lengthUnit) => onChange({ ...values, lengthUnit })}
          placeholder="e.g. 6"
          error={errors.length}
        />

        <DimensionInput
          id="rbar-qty"
          label="Quantity"
          symbol="N"
          value={values.quantity}
          staticUnit="bars"
          step="1"
          min="1"
          onValueChange={(quantity) => onChange({ ...values, quantity })}
          placeholder="e.g. 10"
          error={errors.quantity}
        />
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   FLAT BAR FORM
   -------------------------------------------------------------------------- */
export function FlatBarCalculatorForm({
  values,
  errors,
  onChange,
}: {
  values: FlatBarInputs
  errors: Record<string, string>
  onChange: (next: FlatBarInputs) => void
}) {
  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Flat Bar Dimensions</span>
          <h3 className="gmh-h4">Enter Rectangular Cross-Section &amp; Length</h3>
        </div>
      </div>

      <CalculatorSchematic calculatorId="flat-bar" />

      <div className="gmh-form-grid gmh-form-grid--2">
        <DimensionInput
          id="fbar-width"
          label="Bar Width"
          symbol="W"
          value={values.width}
          unit={values.dimUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(width) => onChange({ ...values, width })}
          onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
          placeholder="e.g. 50"
          error={errors.width}
        />

        <DimensionInput
          id="fbar-thickness"
          label="Bar Thickness"
          symbol="T"
          value={values.thickness}
          unit={values.dimUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(thickness) => onChange({ ...values, thickness })}
          onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
          placeholder="e.g. 10"
          error={errors.thickness}
        />

        <DimensionInput
          id="fbar-length"
          label="Length per Bar"
          symbol="L"
          value={values.length}
          unit={values.lengthUnit}
          unitOptions={LENGTH_UNITS}
          onValueChange={(length) => onChange({ ...values, length })}
          onUnitChange={(lengthUnit) => onChange({ ...values, lengthUnit })}
          placeholder="e.g. 6"
          error={errors.length}
        />

        <DimensionInput
          id="fbar-qty"
          label="Quantity"
          symbol="N"
          value={values.quantity}
          staticUnit="bars"
          step="1"
          min="1"
          onValueChange={(quantity) => onChange({ ...values, quantity })}
          placeholder="e.g. 10"
          error={errors.quantity}
        />
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   SQUARE BAR FORM
   -------------------------------------------------------------------------- */
export function SquareBarCalculatorForm({
  values,
  errors,
  onChange,
}: {
  values: SquareBarInputs
  errors: Record<string, string>
  onChange: (next: SquareBarInputs) => void
}) {
  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Square Bar Dimensions</span>
          <h3 className="gmh-h4">Enter Solid Square Section Size</h3>
        </div>
      </div>

      <CalculatorSchematic calculatorId="square-bar" />

      <div className="gmh-form-grid gmh-form-grid--2">
        <DimensionInput
          id="sbar-side"
          label="Square Side (A/F)"
          symbol="S"
          value={values.side}
          unit={values.dimUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(side) => onChange({ ...values, side })}
          onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
          placeholder="e.g. 25"
          hint="Also calculates diagonal (S√2) for chuck/bore clearance."
          error={errors.side}
        />

        <DimensionInput
          id="sbar-length"
          label="Length per Bar"
          symbol="L"
          value={values.length}
          unit={values.lengthUnit}
          unitOptions={LENGTH_UNITS}
          onValueChange={(length) => onChange({ ...values, length })}
          onUnitChange={(lengthUnit) => onChange({ ...values, lengthUnit })}
          placeholder="e.g. 6"
          error={errors.length}
        />

        <DimensionInput
          id="sbar-qty"
          label="Quantity"
          symbol="N"
          value={values.quantity}
          staticUnit="bars"
          step="1"
          min="1"
          onValueChange={(quantity) => onChange({ ...values, quantity })}
          placeholder="e.g. 10"
          error={errors.quantity}
        />
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   HEX BAR FORM
   -------------------------------------------------------------------------- */
export function HexBarCalculatorForm({
  values,
  errors,
  onChange,
}: {
  values: HexBarInputs
  errors: Record<string, string>
  onChange: (next: HexBarInputs) => void
}) {
  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Hex Bar Dimensions</span>
          <h3 className="gmh-h4">Enter Across-Flats (A/F) Hex Size</h3>
        </div>
      </div>

      <CalculatorSchematic calculatorId="hex-bar" />

      <div className="gmh-form-grid gmh-form-grid--2">
        <DimensionInput
          id="hbar-af"
          label="Across Flats"
          symbol="A/F"
          value={values.acrossFlats}
          unit={values.dimUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(acrossFlats) => onChange({ ...values, acrossFlats })}
          onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
          placeholder="e.g. 24"
          hint="Wrench-flat width; Across Corners (1.1547 × A/F) is calculated automatically."
          error={errors.acrossFlats}
        />

        <DimensionInput
          id="hbar-length"
          label="Length per Bar"
          symbol="L"
          value={values.length}
          unit={values.lengthUnit}
          unitOptions={LENGTH_UNITS}
          onValueChange={(length) => onChange({ ...values, length })}
          onUnitChange={(lengthUnit) => onChange({ ...values, lengthUnit })}
          placeholder="e.g. 3"
          error={errors.length}
        />

        <DimensionInput
          id="hbar-qty"
          label="Quantity"
          symbol="N"
          value={values.quantity}
          staticUnit="bars"
          step="1"
          min="1"
          onValueChange={(quantity) => onChange({ ...values, quantity })}
          placeholder="e.g. 20"
          error={errors.quantity}
        />
      </div>
    </div>
  )
}
