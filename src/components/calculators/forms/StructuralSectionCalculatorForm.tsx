import type {
  StructuralProfile,
  StructuralSectionInputs,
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
] as const

const PROFILES: readonly { id: StructuralProfile; label: string }[] = [
  { id: 'angle', label: 'Angle (L)' },
  { id: 'channel', label: 'C-Channel' },
  { id: 'ibeam', label: 'I / H-Beam' },
  { id: 'tee', label: 'T-Section' },
]

export function StructuralSectionCalculatorForm({
  values,
  errors,
  onChange,
}: {
  values: StructuralSectionInputs
  errors: Record<string, string>
  onChange: (next: StructuralSectionInputs) => void
}) {
  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Structural Profile</span>
          <h3 className="gmh-h4">Select Section Shape &amp; Dimensions</h3>
        </div>

        <div
          className="gmh-calc-segmented"
          role="group"
          aria-label="Structural section profile"
        >
          {PROFILES.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`gmh-calc-segmented__btn${values.profile === p.id ? ' is-active' : ''}`}
              aria-pressed={values.profile === p.id}
              onClick={() => onChange({ ...values, profile: p.id })}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <CalculatorSchematic
        calculatorId="structural-sections"
        variant={values.profile}
      />

      <div className="gmh-form-grid gmh-form-grid--2">
        {values.profile === 'angle' ? (
          <>
            <DimensionInput
              id="struct-leg-a"
              label="Leg A Width"
              symbol="a"
              value={values.legA}
              unit={values.dimUnit}
              unitOptions={DIM_UNITS}
              onValueChange={(legA) => onChange({ ...values, legA })}
              onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
              placeholder="e.g. 50"
              error={errors.legA}
            />

            <DimensionInput
              id="struct-leg-b"
              label="Leg B Width"
              symbol="b"
              value={values.legB}
              unit={values.dimUnit}
              unitOptions={DIM_UNITS}
              onValueChange={(legB) => onChange({ ...values, legB })}
              onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
              placeholder="e.g. 50"
              hint="Set equal to Leg A for equal-leg angles."
              error={errors.legB}
            />

            <DimensionInput
              id="struct-leg-t"
              label="Leg Thickness"
              symbol="t"
              value={values.legThickness}
              unit={values.dimUnit}
              unitOptions={DIM_UNITS}
              onValueChange={(legThickness) =>
                onChange({ ...values, legThickness })
              }
              onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
              placeholder="e.g. 6"
              error={errors.legThickness}
            />
          </>
        ) : (
          <>
            <DimensionInput
              id="struct-depth"
              label="Overall Depth"
              symbol="h"
              value={values.depth}
              unit={values.dimUnit}
              unitOptions={DIM_UNITS}
              onValueChange={(depth) => onChange({ ...values, depth })}
              onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
              placeholder="e.g. 150"
              error={errors.depth}
            />

            <DimensionInput
              id="struct-flange-w"
              label="Flange Width"
              symbol="b"
              value={values.flangeWidth}
              unit={values.dimUnit}
              unitOptions={DIM_UNITS}
              onValueChange={(flangeWidth) =>
                onChange({ ...values, flangeWidth })
              }
              onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
              placeholder="e.g. 75"
              error={errors.flangeWidth}
            />

            <DimensionInput
              id="struct-web-t"
              label="Web Thickness"
              symbol="tw"
              value={values.webThickness}
              unit={values.dimUnit}
              unitOptions={DIM_UNITS}
              onValueChange={(webThickness) =>
                onChange({ ...values, webThickness })
              }
              onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
              placeholder="e.g. 6"
              error={errors.webThickness}
            />

            <DimensionInput
              id="struct-flange-t"
              label="Flange Thickness"
              symbol="tf"
              value={values.flangeThickness}
              unit={values.dimUnit}
              unitOptions={DIM_UNITS}
              onValueChange={(flangeThickness) =>
                onChange({ ...values, flangeThickness })
              }
              onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
              placeholder="e.g. 9"
              error={errors.flangeThickness}
            />
          </>
        )}

        <DimensionInput
          id="struct-length"
          label="Length per Piece"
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
          id="struct-qty"
          label="Quantity"
          symbol="N"
          value={values.quantity}
          staticUnit="pcs"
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
