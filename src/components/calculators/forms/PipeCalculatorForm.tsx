import { useState } from 'react'
import {
  ASME_B36_10M_PRESETS,
  ASME_B36_19M_PRESETS,
} from '../../../lib/calculators/presets.ts'
import type { PipeScheduleStandard } from '../../../lib/calculators/presets.ts'
import type { PipeCalculatorInputs } from '../../../lib/calculators/formulas.ts'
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

export interface PipeCalculatorFormProps {
  values: PipeCalculatorInputs
  errors: Record<string, string>
  onChange: (next: PipeCalculatorInputs) => void
}

export function PipeCalculatorForm({
  values,
  errors,
  onChange,
}: PipeCalculatorFormProps) {
  const [std, setStd] = useState<PipeScheduleStandard>('asme-b36-19m')
  const [selectedNps, setSelectedNps] = useState<string>('2"')
  const [selectedSch, setSelectedSch] = useState<string>('40S')

  const presetList =
    std === 'asme-b36-19m' ? ASME_B36_19M_PRESETS : ASME_B36_10M_PRESETS
  const activePreset =
    presetList.find((p) => p.nps === selectedNps) ?? presetList[5]
  const scheduleKeys = Object.keys(activePreset.schedules)

  const applySchedulePreset = (
    nextStd: PipeScheduleStandard,
    nps: string,
    sch: string,
  ) => {
    const list =
      nextStd === 'asme-b36-19m' ? ASME_B36_19M_PRESETS : ASME_B36_10M_PRESETS
    const entry = list.find((p) => p.nps === nps) ?? list[0]
    const keys = Object.keys(entry.schedules)
    const validSch = keys.includes(sch) ? sch : keys[0]
    const wt = entry.schedules[validSch]
    const stdLabel = nextStd === 'asme-b36-19m' ? 'ASME B36.19M' : 'ASME B36.10M'

    setStd(nextStd)
    setSelectedNps(entry.nps)
    setSelectedSch(validSch)

    onChange({
      ...values,
      od: String(entry.odMm),
      odUnit: 'mm',
      wallThickness: String(wt),
      wallUnit: 'mm',
      scheduleTag: `${entry.nps} NPS Sch ${validSch} (${stdLabel})`,
    })
  }

  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 2 · Pipe Dimensions</span>
          <h3 className="gmh-h4">Enter OD &amp; Wall Thickness (or Apply Schedule)</h3>
        </div>
      </div>

      <CalculatorSchematic calculatorId="pipe" />

      {/* Optional Nominal NPS & Schedule Quick-Fill */}
      <div className="gmh-calc-preset-box">
        <div className="gmh-calc-preset-box__head">
          <span className="gmh-calc-preset-box__title">
            Optional NPS × Schedule Quick-Fill (Nominal Reference)
          </span>
          <div
            className="gmh-calc-segmented"
            role="group"
            aria-label="Pipe schedule standard"
          >
            <button
              type="button"
              className={`gmh-calc-segmented__btn${std === 'asme-b36-19m' ? ' is-active' : ''}`}
              aria-pressed={std === 'asme-b36-19m'}
              onClick={() => applySchedulePreset('asme-b36-19m', selectedNps, '40S')}
            >
              ASME B36.19M (SS)
            </button>
            <button
              type="button"
              className={`gmh-calc-segmented__btn${std === 'asme-b36-10m' ? ' is-active' : ''}`}
              aria-pressed={std === 'asme-b36-10m'}
              onClick={() => applySchedulePreset('asme-b36-10m', selectedNps, '40')}
            >
              ASME B36.10M (CS/AS)
            </button>
          </div>
        </div>

        <div className="gmh-form-grid gmh-form-grid--2">
          <div className="gmh-field">
            <label htmlFor="pipe-nps-preset" className="gmh-label">
              Nominal Pipe Size (NPS / DN)
            </label>
            <select
              id="pipe-nps-preset"
              className="gmh-select"
              value={selectedNps}
              onChange={(e) => applySchedulePreset(std, e.target.value, selectedSch)}
            >
              {presetList.map((p) => (
                <option key={p.nps} value={p.nps}>
                  {`${p.nps} NPS (DN ${p.dn}) — ${p.odMm} mm OD`}
                </option>
              ))}
            </select>
          </div>

          <div className="gmh-field">
            <label htmlFor="pipe-sch-preset" className="gmh-label">
              Schedule
            </label>
            <select
              id="pipe-sch-preset"
              className="gmh-select"
              value={scheduleKeys.includes(selectedSch) ? selectedSch : scheduleKeys[0]}
              onChange={(e) => applySchedulePreset(std, selectedNps, e.target.value)}
            >
              {scheduleKeys.map((sch) => (
                <option key={sch} value={sch}>
                  {`Sch ${sch} (${activePreset.schedules[sch]} mm WT)`}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p className="gmh-field__hint">
          Selecting a preset populates the editable OD and Wall Thickness fields
          below. Confirm nominal dimensions against your governing standard
          edition (especially 10&quot;+ where B36.19M &quot;S&quot; schedules
          diverge from B36.10M).
        </p>
      </div>

      {/* Core Editable Pipe Inputs */}
      <div className="gmh-form-grid gmh-form-grid--2">
        <DimensionInput
          id="pipe-od"
          label="Outside Diameter"
          symbol="OD"
          value={values.od}
          unit={values.odUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(od) => onChange({ ...values, od, scheduleTag: undefined })}
          onUnitChange={(odUnit) => onChange({ ...values, odUnit })}
          placeholder="e.g. 60.3"
          error={errors.od}
        />

        <DimensionInput
          id="pipe-wt"
          label="Wall Thickness"
          symbol="WT"
          value={values.wallThickness}
          unit={values.wallUnit}
          unitOptions={DIM_UNITS}
          onValueChange={(wallThickness) =>
            onChange({ ...values, wallThickness, scheduleTag: undefined })
          }
          onUnitChange={(wallUnit) => onChange({ ...values, wallUnit })}
          placeholder="e.g. 3.91"
          error={errors.wallThickness}
        />

        <DimensionInput
          id="pipe-length"
          label="Length per Pipe"
          symbol="L"
          value={values.length}
          unit={values.lengthUnit}
          unitOptions={LENGTH_UNITS}
          onValueChange={(length) => onChange({ ...values, length })}
          onUnitChange={(lengthUnit) => onChange({ ...values, lengthUnit })}
          placeholder="e.g. 6"
          hint="Standard Single Random Length (SRL) is typically ~6 m (20 ft)."
          error={errors.length}
        />

        <DimensionInput
          id="pipe-qty"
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
