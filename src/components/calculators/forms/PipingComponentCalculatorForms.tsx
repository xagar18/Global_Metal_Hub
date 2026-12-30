import { useState } from 'react'
import { ASME_B36_19M_PRESETS } from '../../../lib/calculators/presets.ts'
import type {
  ElbowFittingInputs,
  FlangeCalcStyle,
  FlangeCalculatorInputs,
} from '../../../lib/calculators/formulas.ts'
import { MM_PER_INCH } from '../../../lib/calculators/units.ts'
import type { DimensionUnit } from '../../../types/calculator.ts'
import { CalculatorSchematic } from '../CalculatorSchematic.tsx'
import { DimensionInput } from '../DimensionInput.tsx'

const DIM_UNITS = [
  { value: 'mm' as DimensionUnit, label: 'mm' },
  { value: 'in' as DimensionUnit, label: 'in' },
] as const

/* --------------------------------------------------------------------------
   14. BUTT-WELD ELBOW FORM (Fittings)
   -------------------------------------------------------------------------- */
export function ElbowFittingCalculatorForm({
  values,
  errors,
  onChange,
}: {
  values: ElbowFittingInputs
  errors: Record<string, string>
  onChange: (next: ElbowFittingInputs) => void
}) {
  const [nps, setNps] = useState('4"')
  const [sch, setSch] = useState('40S')
  const [radiusType, setRadiusType] = useState<'LR' | 'SR'>('LR')

  const activePreset =
    ASME_B36_19M_PRESETS.find((p) => p.nps === nps) ?? ASME_B36_19M_PRESETS[8]
  const schKeys = Object.keys(activePreset.schedules)

  const applyElbowPreset = (
    nextNps: string,
    nextSch: string,
    nextRadiusType: 'LR' | 'SR',
  ) => {
    const entry =
      ASME_B36_19M_PRESETS.find((p) => p.nps === nextNps) ??
      ASME_B36_19M_PRESETS[8]
    const keys = Object.keys(entry.schedules)
    const validSch = keys.includes(nextSch) ? nextSch : keys[0]
    const wt = entry.schedules[validSch]
    const mult = nextRadiusType === 'LR' ? 1.5 : 1.0
    const radiusMm = Number((entry.npsInches * mult * MM_PER_INCH).toFixed(2))

    setNps(entry.nps)
    setSch(validSch)
    setRadiusType(nextRadiusType)

    onChange({
      ...values,
      od: String(entry.odMm),
      odUnit: 'mm',
      wallThickness: String(wt),
      wallUnit: 'mm',
      bendRadius: String(radiusMm),
      radiusUnit: 'mm',
      presetTag: `${entry.nps} NPS Sch ${validSch} · ${nextRadiusType} ${mult.toFixed(1)}D`,
    })
  }

  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Butt-Weld Elbow Geometry</span>
          <h3 className="gmh-h4">Enter Pipe OD, Wall, Bend Radius &amp; Angle</h3>
        </div>
      </div>

      <CalculatorSchematic calculatorId="fittings" />

      {/* Optional ASME B16.9 Elbow Quick-Fill */}
      <div className="gmh-calc-preset-box">
        <div className="gmh-calc-preset-box__head">
          <span className="gmh-calc-preset-box__title">
            Optional ASME B16.9 Elbow Quick-Fill (Nominal)
          </span>
          <div
            className="gmh-calc-segmented"
            role="group"
            aria-label="Elbow bend radius ratio"
          >
            <button
              type="button"
              className={`gmh-calc-segmented__btn${radiusType === 'LR' ? ' is-active' : ''}`}
              aria-pressed={radiusType === 'LR'}
              onClick={() => applyElbowPreset(nps, sch, 'LR')}
            >
              Long Radius (1.5D)
            </button>
            <button
              type="button"
              className={`gmh-calc-segmented__btn${radiusType === 'SR' ? ' is-active' : ''}`}
              aria-pressed={radiusType === 'SR'}
              onClick={() => applyElbowPreset(nps, sch, 'SR')}
            >
              Short Radius (1.0D)
            </button>
          </div>
        </div>

        <div className="gmh-form-grid gmh-form-grid--2">
          <div className="gmh-field">
            <label htmlFor="elbow-nps-preset" className="gmh-label">
              Nominal Pipe Size (NPS)
            </label>
            <select
              id="elbow-nps-preset"
              className="gmh-select"
              value={nps}
              onChange={(e) => applyElbowPreset(e.target.value, sch, radiusType)}
            >
              {ASME_B36_19M_PRESETS.filter((p) => p.npsInches >= 1).map((p) => (
                <option key={p.nps} value={p.nps}>
                  {`${p.nps} NPS (DN ${p.dn}) — ${p.odMm} mm OD`}
                </option>
              ))}
            </select>
          </div>

          <div className="gmh-field">
            <label htmlFor="elbow-sch-preset" className="gmh-label">
              Schedule (B36.19M Reference)
            </label>
            <select
              id="elbow-sch-preset"
              className="gmh-select"
              value={schKeys.includes(sch) ? sch : schKeys[0]}
              onChange={(e) => applyElbowPreset(nps, e.target.value, radiusType)}
            >
              {schKeys.map((k) => (
                <option key={k} value={k}>
                  {`Sch ${k} (${activePreset.schedules[k]} mm WT)`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="gmh-calc-preset-pills" role="group" aria-label="Standard elbow bend angles">
          {['45', '90', '180'].map((deg) => (
            <button
              key={deg}
              type="button"
              className={`gmh-calc-preset-pill${values.bendAngleDeg === deg ? ' is-active' : ''}`}
              aria-pressed={values.bendAngleDeg === deg}
              onClick={() => onChange({ ...values, bendAngleDeg: deg })}
            >
              {`${deg}° ${deg === '180' ? 'Return' : 'Elbow'}`}
            </button>
          ))}
        </div>
      </div>

      <div className="gmh-form-grid gmh-form-grid--2">
        <DimensionInput
          id="elbow-od"
          label="Pipe Outside Diameter"
          symbol="OD"
          value={values.od}
          unit={values.odUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(od) => onChange({ ...values, od, presetTag: undefined })}
          onUnitChange={(odUnit) => onChange({ ...values, odUnit })}
          placeholder="e.g. 114.3"
          error={errors.od}
        />

        <DimensionInput
          id="elbow-wt"
          label="Nominal Wall Thickness"
          symbol="WT"
          value={values.wallThickness}
          unit={values.wallUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(wallThickness) =>
            onChange({ ...values, wallThickness, presetTag: undefined })
          }
          onUnitChange={(wallUnit) => onChange({ ...values, wallUnit })}
          placeholder="e.g. 6.02"
          error={errors.wallThickness}
        />

        <DimensionInput
          id="elbow-radius"
          label="Centerline Bend Radius"
          symbol="R"
          value={values.bendRadius}
          unit={values.radiusUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(bendRadius) =>
            onChange({ ...values, bendRadius, presetTag: undefined })
          }
          onUnitChange={(radiusUnit) => onChange({ ...values, radiusUnit })}
          placeholder="e.g. 152.4"
          hint="ASME B16.9 LR = 1.5 × NPS (in); SR = 1.0 × NPS (in)."
          error={errors.bendRadius}
        />

        <DimensionInput
          id="elbow-angle"
          label="Bend Angle"
          symbol="θ"
          value={values.bendAngleDeg}
          staticUnit="deg"
          min="1"
          onValueChange={(bendAngleDeg) => onChange({ ...values, bendAngleDeg })}
          placeholder="e.g. 90"
          hint="Enter 45°, 90°, 180°, or any bend angle up to 180°."
          error={errors.bendAngleDeg}
        />

        <DimensionInput
          id="elbow-qty"
          label="Quantity"
          symbol="N"
          value={values.quantity}
          staticUnit="elbows"
          step="1"
          min="1"
          onValueChange={(quantity) => onChange({ ...values, quantity })}
          placeholder="e.g. 12"
          error={errors.quantity}
        />
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   15. PLATE RING & BLIND FLANGE FORM (Flanges)
   -------------------------------------------------------------------------- */
const FLANGE_STYLES: readonly { id: FlangeCalcStyle; label: string }[] = [
  { id: 'plate-ring', label: 'Flat Plate / Ring Flange' },
  { id: 'blind', label: 'Blind Flange' },
]

export function FlangeCalculatorForm({
  values,
  errors,
  onChange,
}: {
  values: FlangeCalculatorInputs
  errors: Record<string, string>
  onChange: (next: FlangeCalculatorInputs) => void
}) {
  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Machined Flange Geometry</span>
          <h3 className="gmh-h4">Select Plate Ring or Blind Flange</h3>
        </div>

        <div
          className="gmh-calc-segmented"
          role="group"
          aria-label="Flange geometric type"
        >
          {FLANGE_STYLES.map((style) => (
            <button
              key={style.id}
              type="button"
              className={`gmh-calc-segmented__btn${values.flangeStyle === style.id ? ' is-active' : ''}`}
              aria-pressed={values.flangeStyle === style.id}
              onClick={() => onChange({ ...values, flangeStyle: style.id })}
            >
              {style.label}
            </button>
          ))}
        </div>
      </div>

      <CalculatorSchematic calculatorId="flanges" variant={values.flangeStyle} />

      <div className="gmh-form-grid gmh-form-grid--2">
        <DimensionInput
          id="flange-od"
          label="Flange Outer Diameter"
          symbol="OD"
          value={values.od}
          unit={values.dimUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(od) => onChange({ ...values, od })}
          onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
          placeholder="e.g. 228.6"
          error={errors.od}
        />

        {values.flangeStyle === 'plate-ring' && (
          <DimensionInput
            id="flange-bore-id"
            label="Flange Bore Diameter"
            symbol="ID"
            value={values.boreId}
            unit={values.dimUnit}
            unitOptions={DIM_UNITS}
            onValueChange={(boreId) => onChange({ ...values, boreId })}
            onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
            placeholder="e.g. 116.1"
            error={errors.boreId}
          />
        )}

        <DimensionInput
          id="flange-thickness"
          label="Body Thickness (excl. RF)"
          symbol="C"
          value={values.thickness}
          unit={values.dimUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(thickness) => onChange({ ...values, thickness })}
          onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
          placeholder="e.g. 22.3"
          hint="Exclude Raised Face height if Raised Face is enabled below."
          error={errors.thickness}
        />

        <DimensionInput
          id="flange-bolt-count"
          label="Bolt Holes Count"
          symbol="n"
          value={values.boltCount}
          staticUnit="holes"
          step="1"
          min="0"
          onValueChange={(boltCount) => onChange({ ...values, boltCount })}
          placeholder="e.g. 8"
          hint="Enter 0 for undrilled flange blank."
          error={errors.boltCount}
        />

        {Number(values.boltCount) > 0 && (
          <DimensionInput
            id="flange-bolt-dia"
            label="Bolt Hole Diameter"
            symbol="d_b"
            value={values.boltHoleDia}
            unit={values.dimUnit}
            unitOptions={DIM_UNITS}
            onValueChange={(boltHoleDia) => onChange({ ...values, boltHoleDia })}
            onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
            placeholder="e.g. 19.05"
            error={errors.boltHoleDia}
          />
        )}

        <DimensionInput
          id="flange-qty"
          label="Quantity"
          symbol="N"
          value={values.quantity}
          staticUnit="flanges"
          step="1"
          min="1"
          onValueChange={(quantity) => onChange({ ...values, quantity })}
          placeholder="e.g. 6"
          error={errors.quantity}
        />
      </div>

      {/* Optional Raised Face (RF) Addition */}
      <div className="gmh-calc-preset-box">
        <label className="gmh-calc-checkbox">
          <input
            type="checkbox"
            checked={values.includeRaisedFace}
            onChange={(e) =>
              onChange({ ...values, includeRaisedFace: e.target.checked })
            }
          />
          <span>
            <strong>Include Raised Face (RF)</strong> — adds raised-face volume
            on top of flange body thickness (e.g., 1.6 mm for ASME Class
            150/300, 6.4 mm for Class 600+).
          </span>
        </label>

        {values.includeRaisedFace && (
          <div className="gmh-form-grid gmh-form-grid--2">
            <DimensionInput
              id="flange-rf-od"
              label="Raised Face OD"
              symbol="OD_RF"
              value={values.raisedFaceOd}
              unit={values.dimUnit}
              unitOptions={DIM_UNITS}
              onValueChange={(raisedFaceOd) =>
                onChange({ ...values, raisedFaceOd })
              }
              onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
              placeholder="e.g. 157.2"
              error={errors.raisedFaceOd}
            />

            <DimensionInput
              id="flange-rf-h"
              label="Raised Face Height"
              symbol="h_RF"
              value={values.raisedFaceHeight}
              unit={values.dimUnit}
              unitOptions={DIM_UNITS}
              onValueChange={(raisedFaceHeight) =>
                onChange({ ...values, raisedFaceHeight })
              }
              onUnitChange={(dimUnit) => onChange({ ...values, dimUnit })}
              placeholder="e.g. 1.6"
              error={errors.raisedFaceHeight}
            />
          </div>
        )}
      </div>
    </div>
  )
}
