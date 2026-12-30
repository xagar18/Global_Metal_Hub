/**
 * Global Metal Hub — Labeled Numeric Dimension Input with Unit Selector
 * Reuses `.gmh-field`, `.gmh-label`, `.gmh-input`, `.gmh-select`, `.gmh-field__error`.
 */

import type { ChangeEvent } from 'react'

export interface UnitOption<U extends string> {
  value: U
  label: string
}

export interface DimensionInputProps<U extends string> {
  id: string
  label: string
  symbol?: string
  value: string
  onValueChange: (next: string) => void
  unit?: U
  unitOptions?: readonly UnitOption<U>[]
  onUnitChange?: (nextUnit: U) => void
  staticUnit?: string
  placeholder?: string
  hint?: string
  error?: string
  step?: string
  min?: string
  required?: boolean
}

export function DimensionInput<U extends string>({
  id,
  label,
  symbol,
  value,
  onValueChange,
  unit,
  unitOptions,
  onUnitChange,
  staticUnit,
  placeholder,
  hint,
  error,
  step = 'any',
  min = '0',
  required = true,
}: DimensionInputProps<U>) {
  const errId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errId : null, hint ? hintId : null]
    .filter(Boolean)
    .join(' ')

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    onValueChange(e.target.value)
  }

  return (
    <div className="gmh-field">
      <label htmlFor={id} className="gmh-label gmh-calc-label">
        <span>
          {label}
          {required && <span className="gmh-label__required">*</span>}
        </span>
        {symbol && <span className="gmh-calc-symbol">{symbol}</span>}
      </label>

      <div className="gmh-calc-input-group">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          step={step}
          min={min}
          value={value}
          placeholder={placeholder}
          className={`gmh-input gmh-calc-input-group__field${error ? ' is-invalid' : ''}`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy || undefined}
          onChange={handleInputChange}
        />

        {unit && unitOptions && onUnitChange ? (
          <select
            aria-label={`${label} unit`}
            className="gmh-select gmh-calc-input-group__unit"
            value={unit}
            onChange={(e) => onUnitChange(e.target.value as U)}
          >
            {unitOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ) : staticUnit ? (
          <span className="gmh-calc-input-group__addon" aria-hidden="true">
            {staticUnit}
          </span>
        ) : null}
      </div>

      {error && (
        <span id={errId} className="gmh-field__error" role="alert">
          {error}
        </span>
      )}
      {!error && hint && (
        <span id={hintId} className="gmh-field__hint">
          {hint}
        </span>
      )}
    </div>
  )
}
