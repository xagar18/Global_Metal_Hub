import { BWG_TUBE_GAUGES } from '../../../lib/calculators/presets.ts'
import type {
  TubeCalculatorInputs,
  TubeProfile,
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

const TUBE_PROFILES: readonly { id: TubeProfile; label: string }[] = [
  { id: 'round', label: 'Round Tube' },
  { id: 'square', label: 'Square Hollow' },
  { id: 'rectangular', label: 'Rectangular Hollow' },
]

export interface TubeCalculatorFormProps {
  values: TubeCalculatorInputs
  errors: Record<string, string>
  onChange: (next: TubeCalculatorInputs) => void
}

export function TubeCalculatorForm({
  values,
  errors,
  onChange,
}: TubeCalculatorFormProps) {
  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Tube Cross-Section</span>
          <h3 className="gmh-h4">Select Profile &amp; Tubing Dimensions</h3>
        </div>

        <div
          className="gmh-calc-segmented"
          role="group"
          aria-label="Tube cross-section shape"
        >
          {TUBE_PROFILES.map((prof) => (
            <button
              key={prof.id}
              type="button"
              className={`gmh-calc-segmented__btn${values.profile === prof.id ? ' is-active' : ''}`}
              aria-pressed={values.profile === prof.id}
              onClick={() =>
                onChange({
                  ...values,
                  profile: prof.id,
                  bwgTag: prof.id === 'round' ? values.bwgTag : undefined,
                })
              }
            >
              {prof.label}
            </button>
          ))}
        </div>
      </div>

      <CalculatorSchematic calculatorId="tube" variant={values.profile} />

      {/* BWG Quick-Fill strictly for Round Heat-Exchanger / Instrumentation Tubes */}
      {values.profile === 'round' && (
        <div className="gmh-calc-preset-box">
          <div className="gmh-calc-preset-box__head">
            <span className="gmh-calc-preset-box__title">
              Birmingham Wire Gauge (BWG) Wall Quick-Fill
            </span>
          </div>
          <div className="gmh-calc-preset-pills" role="group" aria-label="BWG wall thickness presets">
            {BWG_TUBE_GAUGES.map((g) => {
              const tag = `${g.bwg} BWG`
              const isActive = values.bwgTag === tag
              return (
                <button
                  key={g.bwg}
                  type="button"
                  className={`gmh-calc-preset-pill${isActive ? ' is-active' : ''}`}
                  aria-pressed={isActive}
                  title={`${g.bwg} BWG = ${g.inches}" (${g.mm} mm)`}
                  onClick={() =>
                    onChange({
                      ...values,
                      wallThickness: String(g.mm),
                      wallUnit: 'mm',
                      bwgTag: tag,
                    })
                  }
                >
                  {`${g.bwg} BWG`}
                </button>
              )
            })}
          </div>
          <p className="gmh-field__hint">
            Common for heat-exchanger &amp; condenser tubing (ASTM A213 / A249 /
            A269 / B111). Clicking a BWG populates exact mm wall thickness.
          </p>
        </div>
      )}

      <div className="gmh-form-grid gmh-form-grid--2">
        {values.profile === 'round' && (
          <DimensionInput
            id="tube-od"
            label="Outside Diameter"
            symbol="OD"
            value={values.od}
            unit={values.dimUnit}
            unitOptions={DIM_UNITS}
            onValueChange={(od) => onChange({ ...values, od })}
            onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
            placeholder="e.g. 25.4"
            hint="Common exchanger ODs: 19.05 mm (3/4 in), 25.4 mm (1 in)."
            error={errors.od}
          />
        )}

        {values.profile === 'square' && (
          <DimensionInput
            id="tube-side"
            label="Outer Side Width"
            symbol="A"
            value={values.side}
            unit={values.dimUnit}
            unitOptions={DIM_UNITS}
            onValueChange={(side) => onChange({ ...values, side })}
            onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
            placeholder="e.g. 50"
            error={errors.side}
          />
        )}

        {values.profile === 'rectangular' && (
          <>
            <DimensionInput
              id="tube-width"
              label="Outer Width"
              symbol="W"
              value={values.width}
              unit={values.dimUnit}
              unitOptions={DIM_UNITS}
              onValueChange={(width) => onChange({ ...values, width })}
              onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
              placeholder="e.g. 60"
              error={errors.width}
            />
            <DimensionInput
              id="tube-height"
              label="Outer Height"
              symbol="H"
              value={values.height}
              unit={values.dimUnit}
              unitOptions={DIM_UNITS}
              onValueChange={(height) => onChange({ ...values, height })}
              onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
              placeholder="e.g. 40"
              error={errors.height}
            />
          </>
        )}

        <DimensionInput
          id="tube-wt"
          label="Wall Thickness"
          symbol="WT"
          value={values.wallThickness}
          unit={values.wallUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(wallThickness) =>
            onChange({ ...values, wallThickness, bwgTag: undefined })
          }
          onUnitChange={(wallUnit) => onChange({ ...values, wallUnit })}
          placeholder="e.g. 1.65"
          error={errors.wallThickness}
        />

        <DimensionInput
          id="tube-length"
          label="Tube Length"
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
          id="tube-qty"
          label="Quantity"
          symbol="N"
          value={values.quantity}
          staticUnit="tubes"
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
