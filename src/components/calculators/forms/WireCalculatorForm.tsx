import type {
  WireCalculationMode,
  WireCalculatorInputs,
} from '../../../lib/calculators/formulas.ts'
import type {
  DimensionUnit,
  LengthUnit,
  MassUnit,
} from '../../../types/calculator.ts'
import { CalculatorSchematic } from '../CalculatorSchematic.tsx'
import { DimensionInput } from '../DimensionInput.tsx'

const DIM_UNITS = [
  { value: 'mm' as DimensionUnit, label: 'mm' },
  { value: 'in' as DimensionUnit, label: 'in' },
] as const

const LENGTH_UNITS = [
  { value: 'm' as LengthUnit, label: 'm' },
  { value: 'km' as LengthUnit, label: 'km' },
  { value: 'ft' as LengthUnit, label: 'ft' },
] as const

const MASS_UNITS = [
  { value: 'kg' as MassUnit, label: 'kg' },
  { value: 'g' as MassUnit, label: 'g' },
  { value: 'lb' as MassUnit, label: 'lb' },
] as const

const WIRE_MODES: readonly { id: WireCalculationMode; label: string }[] = [
  { id: 'by-weight', label: 'Length from Spool Weight' },
  { id: 'by-length', label: 'Weight from Wire Length' },
]

export function WireCalculatorForm({
  values,
  errors,
  onChange,
}: {
  values: WireCalculatorInputs
  errors: Record<string, string>
  onChange: (next: WireCalculatorInputs) => void
}) {
  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Wire Parameters</span>
          <h3 className="gmh-h4">Choose Wire Mode &amp; Decimal Diameter</h3>
        </div>

        <div
          className="gmh-calc-segmented"
          role="group"
          aria-label="Wire calculation mode"
        >
          {WIRE_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`gmh-calc-segmented__btn${values.mode === m.id ? ' is-active' : ''}`}
              aria-pressed={values.mode === m.id}
              onClick={() => onChange({ ...values, mode: m.id })}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <CalculatorSchematic calculatorId="wire" />

      <div className="gmh-form-grid gmh-form-grid--2">
        <DimensionInput
          id="wire-diameter"
          label="Wire Diameter"
          symbol="d"
          value={values.diameter}
          unit={values.dimUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(diameter) => onChange({ ...values, diameter })}
          onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
          placeholder="e.g. 1.2"
          hint="Use exact decimal diameter (SWG/AWG scales differ by metal)."
          error={errors.diameter}
        />

        {values.mode === 'by-weight' ? (
          <DimensionInput
            id="wire-spool-weight"
            label="Net Spool / Coil Weight"
            symbol="M"
            value={values.spoolWeight}
            unit={values.weightUnit}
            unitOptions={MASS_UNITS}
            onValueChange={(spoolWeight) => onChange({ ...values, spoolWeight })}
            onUnitChange={(weightUnit) => onChange({ ...values, weightUnit })}
            placeholder="e.g. 25"
            hint="Net wire weight only (exclude plastic/wood reel tare)."
            error={errors.spoolWeight}
          />
        ) : (
          <DimensionInput
            id="wire-length"
            label="Wire Length per Spool"
            symbol="L"
            value={values.length}
            unit={values.lengthUnit}
            unitOptions={LENGTH_UNITS}
            onValueChange={(length) => onChange({ ...values, length })}
            onUnitChange={(lengthUnit) => onChange({ ...values, lengthUnit })}
            placeholder="e.g. 1000"
            error={errors.length}
          />
        )}

        <DimensionInput
          id="wire-spools"
          label="Number of Spools / Coils"
          symbol="N"
          value={values.spools}
          staticUnit="spools"
          step="1"
          min="1"
          onValueChange={(spools) => onChange({ ...values, spools })}
          placeholder="e.g. 4"
          error={errors.spools}
        />
      </div>
    </div>
  )
}
