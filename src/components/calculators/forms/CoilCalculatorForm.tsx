import { STANDARD_COIL_CORE_IDS } from '../../../lib/calculators/presets.ts'
import type {
  CoilCalculationMode,
  CoilCalculatorInputs,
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
  { value: 'ft' as LengthUnit, label: 'ft' },
] as const

const MASS_UNITS = [
  { value: 'kg' as MassUnit, label: 'kg' },
  { value: 'mt' as MassUnit, label: 'MT' },
  { value: 'lb' as MassUnit, label: 'lb' },
] as const

const COIL_MODES: readonly { id: CoilCalculationMode; label: string }[] = [
  { id: 'by-weight', label: 'From Coil Weight' },
  { id: 'by-length', label: 'From Strip Length' },
  { id: 'by-od', label: 'From Coil OD & ID' },
]

export interface CoilCalculatorFormProps {
  values: CoilCalculatorInputs
  errors: Record<string, string>
  onChange: (next: CoilCalculatorInputs) => void
}

export function CoilCalculatorForm({
  values,
  errors,
  onChange,
}: CoilCalculatorFormProps) {
  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Coil Parameters</span>
          <h3 className="gmh-h4">Choose Calculation Direction &amp; Coil Geometry</h3>
        </div>

        <div
          className="gmh-calc-segmented"
          role="group"
          aria-label="Coil calculation mode"
        >
          {COIL_MODES.map((m) => (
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

      <CalculatorSchematic calculatorId="coil" />

      <div className="gmh-calc-preset-box">
        <div className="gmh-calc-preset-box__head">
          <span className="gmh-calc-preset-box__title">
            Standard Coil Core Inner Diameter (ID)
          </span>
        </div>
        <div className="gmh-calc-preset-pills" role="group" aria-label="Standard coil ID presets">
          {STANDARD_COIL_CORE_IDS.map((core) => {
            const isActive =
              values.idUnit === 'mm' &&
              values.innerDiameter === String(core.idMm)
            return (
              <button
                key={core.id}
                type="button"
                className={`gmh-calc-preset-pill${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() =>
                  onChange({
                    ...values,
                    innerDiameter: String(core.idMm),
                    idUnit: 'mm',
                  })
                }
              >
                {core.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="gmh-form-grid gmh-form-grid--2">
        <DimensionInput
          id="coil-thickness"
          label="Strip Thickness"
          symbol="t"
          value={values.thickness}
          unit={values.thicknessUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(thickness) => onChange({ ...values, thickness })}
          onUnitChange={(thicknessUnit) => onChange({ ...values, thicknessUnit })}
          placeholder="e.g. 1.0"
          error={errors.thickness}
        />

        <DimensionInput
          id="coil-width"
          label="Coil / Slit Width"
          symbol="W"
          value={values.width}
          unit={values.widthUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(width) => onChange({ ...values, width })}
          onUnitChange={(widthUnit) => onChange({ ...values, widthUnit })}
          placeholder="e.g. 1250"
          error={errors.width}
        />

        <DimensionInput
          id="coil-id"
          label="Coil Inner Diameter"
          symbol="ID"
          value={values.innerDiameter}
          unit={values.idUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(innerDiameter) => onChange({ ...values, innerDiameter })}
          onUnitChange={(idUnit) => onChange({ ...values, idUnit })}
          placeholder="e.g. 508"
          error={errors.innerDiameter}
        />

        {values.mode === 'by-weight' && (
          <DimensionInput
            id="coil-weight"
            label="Net Coil Weight"
            symbol="M"
            value={values.coilWeight}
            unit={values.weightUnit}
            unitOptions={MASS_UNITS}
            onValueChange={(coilWeight) => onChange({ ...values, coilWeight })}
            onUnitChange={(weightUnit) => onChange({ ...values, weightUnit })}
            placeholder="e.g. 3000"
            hint="Computes strip length, PIW, and tight-wound OD."
            error={errors.coilWeight}
          />
        )}

        {values.mode === 'by-length' && (
          <DimensionInput
            id="coil-length"
            label="Continuous Strip Length"
            symbol="L"
            value={values.stripLength}
            unit={values.lengthUnit}
            unitOptions={LENGTH_UNITS}
            onValueChange={(stripLength) => onChange({ ...values, stripLength })}
            onUnitChange={(lengthUnit) => onChange({ ...values, lengthUnit })}
            placeholder="e.g. 250"
            hint="Computes net coil mass, PIW, and tight-wound OD."
            error={errors.stripLength}
          />
        )}

        {values.mode === 'by-od' && (
          <DimensionInput
            id="coil-od"
            label="Coil Outer Diameter"
            symbol="OD"
            value={values.outerDiameter}
            unit={values.odUnit}
            unitOptions={DIM_UNITS}
            onValueChange={(outerDiameter) => onChange({ ...values, outerDiameter })}
            onUnitChange={(odUnit) => onChange({ ...values, odUnit })}
            placeholder="e.g. 1050"
            hint="Must exceed Coil ID by at least 2 × strip thickness."
            error={errors.outerDiameter}
          />
        )}
      </div>
    </div>
  )
}
