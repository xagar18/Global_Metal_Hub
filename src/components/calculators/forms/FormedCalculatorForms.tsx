import type {
  CircleCalculatorInputs,
  RingCalculatorInputs,
} from '../../../lib/calculators/formulas.ts'
import type { DimensionUnit } from '../../../types/calculator.ts'
import { CalculatorSchematic } from '../CalculatorSchematic.tsx'
import { DimensionInput } from '../DimensionInput.tsx'

const DIM_UNITS = [
  { value: 'mm' as DimensionUnit, label: 'mm' },
  { value: 'in' as DimensionUnit, label: 'in' },
] as const

/* --------------------------------------------------------------------------
   CIRCLE / BLANK DISC FORM
   -------------------------------------------------------------------------- */
export function CircleCalculatorForm({
  values,
  errors,
  onChange,
}: {
  values: CircleCalculatorInputs
  errors: Record<string, string>
  onChange: (next: CircleCalculatorInputs) => void
}) {
  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Circle Dimensions</span>
          <h3 className="gmh-h4">Enter Circular Disc Diameter &amp; Thickness</h3>
        </div>
      </div>

      <CalculatorSchematic calculatorId="circle" />

      <div className="gmh-form-grid gmh-form-grid--2">
        <DimensionInput
          id="circle-diameter"
          label="Circle Diameter"
          symbol="D"
          value={values.diameter}
          unit={values.dimUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(diameter) => onChange({ ...values, diameter })}
          onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
          placeholder="e.g. 400"
          error={errors.diameter}
        />

        <DimensionInput
          id="circle-thickness"
          label="Disc Thickness"
          symbol="T"
          value={values.thickness}
          unit={values.thicknessUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(thickness) => onChange({ ...values, thickness })}
          onUnitChange={(thicknessUnit) => onChange({ ...values, thicknessUnit })}
          placeholder="e.g. 2.0"
          error={errors.thickness}
        />

        <DimensionInput
          id="circle-qty"
          label="Quantity"
          symbol="N"
          value={values.quantity}
          staticUnit="circles"
          step="1"
          min="1"
          onValueChange={(quantity) => onChange({ ...values, quantity })}
          placeholder="e.g. 50"
          error={errors.quantity}
        />
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   SEAMLESS RING FORM
   -------------------------------------------------------------------------- */
export function RingCalculatorForm({
  values,
  errors,
  onChange,
}: {
  values: RingCalculatorInputs
  errors: Record<string, string>
  onChange: (next: RingCalculatorInputs) => void
}) {
  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Ring Dimensions</span>
          <h3 className="gmh-h4">Enter Ring OD, Bore ID &amp; Axial Height</h3>
        </div>
      </div>

      <CalculatorSchematic calculatorId="ring" />

      <div className="gmh-form-grid gmh-form-grid--2">
        <DimensionInput
          id="ring-od"
          label="Outer Diameter"
          symbol="OD"
          value={values.od}
          unit={values.dimUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(od) => onChange({ ...values, od })}
          onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
          placeholder="e.g. 450"
          error={errors.od}
        />

        <DimensionInput
          id="ring-id"
          label="Inner Diameter"
          symbol="ID"
          value={values.id}
          unit={values.dimUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(id) => onChange({ ...values, id })}
          onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
          placeholder="e.g. 320"
          hint="Must be smaller than Outer Diameter."
          error={errors.id}
        />

        <DimensionInput
          id="ring-height"
          label="Axial Height / Thickness"
          symbol="H"
          value={values.height}
          unit={values.dimUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(height) => onChange({ ...values, height })}
          onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
          placeholder="e.g. 65"
          hint="For rough forgings, enter rough envelope dimensions."
          error={errors.height}
        />

        <DimensionInput
          id="ring-qty"
          label="Quantity"
          symbol="N"
          value={values.quantity}
          staticUnit="rings"
          step="1"
          min="1"
          onValueChange={(quantity) => onChange({ ...values, quantity })}
          placeholder="e.g. 4"
          error={errors.quantity}
        />
      </div>
    </div>
  )
}
