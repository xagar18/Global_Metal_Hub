import { STANDARD_PLATE_SIZES } from '../../../lib/calculators/presets.ts'
import type { FlatRolledInputs } from '../../../lib/calculators/formulas.ts'
import type { DimensionUnit, LengthUnit } from '../../../types/calculator.ts'
import { CalculatorSchematic } from '../CalculatorSchematic.tsx'
import { DimensionInput } from '../DimensionInput.tsx'

const PLATE_THICKNESS_UNITS = [
  { value: 'mm' as DimensionUnit, label: 'mm' },
  { value: 'in' as DimensionUnit, label: 'in' },
] as const

const FLAT_LENGTH_UNITS = [
  { value: 'mm' as LengthUnit, label: 'mm' },
  { value: 'm' as LengthUnit, label: 'm' },
  { value: 'ft' as LengthUnit, label: 'ft' },
  { value: 'in' as LengthUnit, label: 'in' },
] as const

export interface PlateCalculatorFormProps {
  values: FlatRolledInputs
  errors: Record<string, string>
  onChange: (next: FlatRolledInputs) => void
}

export function PlateCalculatorForm({
  values,
  errors,
  onChange,
}: PlateCalculatorFormProps) {
  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Plate Dimensions</span>
          <h3 className="gmh-h4">Enter Heavy Plate Thickness, Width &amp; Length</h3>
        </div>
      </div>

      <CalculatorSchematic calculatorId="plate" />

      <div className="gmh-calc-preset-box">
        <div className="gmh-calc-preset-box__head">
          <span className="gmh-calc-preset-box__title">
            Standard Mill Plate Sizes
          </span>
        </div>
        <div className="gmh-calc-preset-pills" role="group" aria-label="Standard plate size presets">
          {STANDARD_PLATE_SIZES.map((preset) => {
            const isActive =
              values.widthUnit === 'mm' &&
              values.lengthUnit === 'mm' &&
              values.width === String(preset.widthMm) &&
              values.length === String(preset.lengthMm)
            return (
              <button
                key={preset.id}
                type="button"
                className={`gmh-calc-preset-pill${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() =>
                  onChange({
                    ...values,
                    width: String(preset.widthMm),
                    widthUnit: 'mm',
                    length: String(preset.lengthMm),
                    lengthUnit: 'mm',
                  })
                }
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="gmh-form-grid gmh-form-grid--2">
        <DimensionInput
          id="plate-thickness"
          label="Plate Thickness"
          symbol="T"
          value={values.thickness}
          unit={values.thicknessUnit}
          unitOptions={PLATE_THICKNESS_UNITS}
          onValueChange={(thickness) => onChange({ ...values, thickness })}
          onUnitChange={(thicknessUnit) => onChange({ ...values, thicknessUnit })}
          placeholder="e.g. 12"
          hint="Industrial plates are typically ≥ 5–6 mm (3/16 in) thick."
          error={errors.thickness}
        />

        <DimensionInput
          id="plate-qty"
          label="Number of Plates"
          symbol="N"
          value={values.quantity}
          staticUnit="plates"
          step="1"
          min="1"
          onValueChange={(quantity) => onChange({ ...values, quantity })}
          placeholder="e.g. 5"
          error={errors.quantity}
        />

        <DimensionInput
          id="plate-width"
          label="Plate Width"
          symbol="W"
          value={values.width}
          unit={values.widthUnit}
          unitOptions={FLAT_LENGTH_UNITS}
          onValueChange={(width) => onChange({ ...values, width })}
          onUnitChange={(widthUnit) => onChange({ ...values, widthUnit })}
          placeholder="e.g. 1500"
          error={errors.width}
        />

        <DimensionInput
          id="plate-length"
          label="Plate Length"
          symbol="L"
          value={values.length}
          unit={values.lengthUnit}
          unitOptions={FLAT_LENGTH_UNITS}
          onValueChange={(length) => onChange({ ...values, length })}
          onUnitChange={(lengthUnit) => onChange({ ...values, lengthUnit })}
          placeholder="e.g. 6000"
          error={errors.length}
        />
      </div>
    </div>
  )
}
