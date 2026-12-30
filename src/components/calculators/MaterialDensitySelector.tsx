/**
 * Global Metal Hub — Shared Material, Grade & Verified Density Selector
 *
 * Connects directly to the site's central catalogue and verified physical
 * properties database, and enforces transparent TDS confirmation notices
 * for Aluminium grades (Exclusive Hindalco Reference Policy).
 */

import { AlertTriangle, CheckCircle2, ExternalLink, Info } from 'lucide-react'
import { Link } from 'react-router'
import {
  ALUMINIUM_INDICATIVE_NOMINAL_DENSITY,
  getMaterialsForCalculator,
} from '../../lib/calculators/materials.ts'
import { DENSITY_UNIT_LABELS } from '../../lib/calculators/units.ts'
import {
  buildGradeProductUrl,
  buildGradeUrl,
} from '../../lib/catalog/queries.ts'
import type {
  DensitySelectionState,
  DensityUnit,
  ResolvedDensityInfo,
} from '../../types/calculator.ts'

export interface MaterialDensitySelectorProps {
  idPrefix: string
  productTypeId: string
  productTypeSlug: string
  productTypeName: string
  selection: DensitySelectionState
  resolved: ResolvedDensityInfo
  onChange: (next: DensitySelectionState) => void
}

const DENSITY_UNIT_OPTIONS: readonly DensityUnit[] = [
  'g/cm3',
  'kg/m3',
  'lb/in3',
]

export function MaterialDensitySelector({
  idPrefix,
  productTypeId,
  productTypeSlug,
  productTypeName,
  selection,
  resolved,
  onChange,
}: MaterialDensitySelectorProps) {
  const materialOptions = getMaterialsForCalculator(
    productTypeId,
    selection.showAllCatalogueMaterials,
  )

  const currentMatOption = materialOptions.find(
    (opt) => opt.material.slug === selection.materialSlug,
  )
  const gradeOptions = currentMatOption
    ? selection.showAllCatalogueMaterials
      ? currentMatOption.allGrades
      : currentMatOption.matchingGrades
    : []

  const handleModeSwitch = (mode: 'catalogue' | 'custom') => {
    if (mode === selection.mode) return
    onChange({
      ...selection,
      mode,
      manualDensityInput:
        mode === 'custom' && !selection.manualDensityInput
          ? resolved.densityGPerCm3 !== null
            ? String(resolved.densityGPerCm3)
            : '7.85'
          : selection.manualDensityInput,
      usedAluminiumIndicative: false,
    })
  }

  const handleMaterialChange = (nextMaterialSlug: string) => {
    const matOpt = materialOptions.find(
      (opt) => opt.material.slug === nextMaterialSlug,
    )
    const nextGrades = matOpt
      ? selection.showAllCatalogueMaterials
        ? matOpt.allGrades
        : matOpt.matchingGrades
      : []
    const nextGradeSlug = nextGrades[0]?.slug ?? ''

    onChange({
      ...selection,
      materialSlug: nextMaterialSlug,
      gradeSlug: nextGradeSlug,
      manualDensityInput: '',
      manualDensityUnit: 'g/cm3',
      usedAluminiumIndicative: false,
    })
  }

  const handleGradeChange = (nextGradeSlug: string) => {
    onChange({
      ...selection,
      gradeSlug: nextGradeSlug,
      manualDensityInput:
        resolved.isAluminium ? selection.manualDensityInput : '',
      usedAluminiumIndicative:
        resolved.isAluminium ? selection.usedAluminiumIndicative : false,
    })
  }

  const handleToggleAllMaterials = (checked: boolean) => {
    const nextOptions = getMaterialsForCalculator(productTypeId, checked)
    const stillExists = nextOptions.find(
      (opt) => opt.material.slug === selection.materialSlug,
    )
    const targetOpt = stillExists ?? nextOptions[0]
    const targetGrades = targetOpt
      ? checked
        ? targetOpt.allGrades
        : targetOpt.matchingGrades
      : []
    const gradeStillValid = targetGrades.some(
      (g) => g.slug === selection.gradeSlug,
    )

    onChange({
      ...selection,
      showAllCatalogueMaterials: checked,
      materialSlug: targetOpt?.material.slug ?? '',
      gradeSlug: gradeStillValid
        ? selection.gradeSlug
        : (targetGrades[0]?.slug ?? ''),
    })
  }

  const specLinkHref =
    resolved.materialSlug && resolved.gradeSlug
      ? resolved.isAssignedInCatalogue
        ? buildGradeProductUrl(
            resolved.materialSlug,
            resolved.gradeSlug,
            productTypeSlug,
          )
        : buildGradeUrl(resolved.materialSlug, resolved.gradeSlug)
      : null

  return (
    <div className="gmh-calc-section">
      <div className="gmh-calc-section__head">
        <div>
          <span className="gmh-calc-step-label">Step 1 · Material &amp; Density</span>
          <h3 className="gmh-h4">Select Alloy Grade or Custom Density</h3>
        </div>

        <div
          className="gmh-calc-segmented"
          role="group"
          aria-label="Density input mode"
        >
          <button
            type="button"
            className={`gmh-calc-segmented__btn${selection.mode === 'catalogue' ? ' is-active' : ''}`}
            aria-pressed={selection.mode === 'catalogue'}
            onClick={() => handleModeSwitch('catalogue')}
          >
            Catalogue Alloy
          </button>
          <button
            type="button"
            className={`gmh-calc-segmented__btn${selection.mode === 'custom' ? ' is-active' : ''}`}
            aria-pressed={selection.mode === 'custom'}
            onClick={() => handleModeSwitch('custom')}
          >
            Custom Density
          </button>
        </div>
      </div>

      {selection.mode === 'catalogue' ? (
        <>
          <div className="gmh-form-grid gmh-form-grid--2">
            <div className="gmh-field">
              <label htmlFor={`${idPrefix}-material`} className="gmh-label">
                Material Category <span className="gmh-label__required">*</span>
              </label>
              <select
                id={`${idPrefix}-material`}
                className="gmh-select"
                value={selection.materialSlug}
                onChange={(e) => handleMaterialChange(e.target.value)}
              >
                {materialOptions.map((opt) => (
                  <option key={opt.material.id} value={opt.material.slug}>
                    {opt.material.name}
                    {!opt.hasAssignedForm ? ' (other forms)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="gmh-field">
              <label htmlFor={`${idPrefix}-grade`} className="gmh-label">
                Alloy Grade <span className="gmh-label__required">*</span>
              </label>
              <select
                id={`${idPrefix}-grade`}
                className="gmh-select"
                value={selection.gradeSlug}
                onChange={(e) => handleGradeChange(e.target.value)}
              >
                {gradeOptions.map((grade) => (
                  <option key={grade.id} value={grade.slug}>
                    {grade.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="gmh-calc-checkbox">
            <input
              type="checkbox"
              checked={selection.showAllCatalogueMaterials}
              onChange={(e) => handleToggleAllMaterials(e.target.checked)}
            />
            <span>
              Include all 14 catalogue materials (default lists only materials
              supplied in {productTypeName.toLowerCase()})
            </span>
          </label>

          {/* Resolved Density Banner */}
          {resolved.status === 'verified_catalogue' &&
            resolved.densityGPerCm3 !== null && (
              <div className="gmh-calc-density-bar gmh-calc-density-bar--verified">
                <div className="gmh-calc-density-bar__main">
                  <CheckCircle2
                    size={16}
                    className="gmh-calc-density-bar__icon"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="gmh-calc-density-bar__title">
                      Reference Density:{' '}
                      <strong className="gmh-code-spec">
                        {resolved.densityGPerCm3.toFixed(2)} g/cm³
                      </strong>{' '}
                      <span className="gmh-text-xs">
                        ({Math.round(resolved.densityGPerCm3 * 1000).toLocaleString('en-US')} kg/m³)
                      </span>
                    </p>
                    {resolved.sourceReference && (
                      <p className="gmh-text-xs">
                        Source: {resolved.sourceReference}
                      </p>
                    )}
                  </div>
                </div>
                {specLinkHref && (
                  <Link
                    to={specLinkHref}
                    className="gmh-link gmh-text-xs gmh-calc-density-bar__link"
                  >
                    <span>View Specs</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}

          {/* Aluminium Hindalco Verification Policy Notice + Explicit Density Entry */}
          {(resolved.status === 'aluminium_pending_tds' ||
            resolved.status === 'aluminium_indicative_applied') && (
            <div className="gmh-calc-aluminium-box" role="region" aria-label="Aluminium density confirmation">
              <div className="gmh-calc-aluminium-box__head">
                <AlertTriangle size={16} aria-hidden="true" />
                <strong>
                  Aluminium Density Pending Hindalco TDS Confirmation
                </strong>
              </div>
              <p className="gmh-text-xs">
                Global Metal Hub uses official Hindalco documentation exclusively
                for Aluminium. Because Hindalco does not publish alloy-specific
                numerical density tables online, enter the verified density from
                your Hindalco TDS / MTC—or explicitly apply an unconfirmed
                nominal reference below.
              </p>

              <div className="gmh-calc-aluminium-box__controls">
                <div className="gmh-calc-input-group">
                  <input
                    id={`${idPrefix}-al-density`}
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    min="1.5"
                    max="5.0"
                    placeholder="e.g. 2.70"
                    aria-label="Aluminium density from Hindalco TDS"
                    className={`gmh-input gmh-calc-input-group__field${resolved.error ? ' is-invalid' : ''}`}
                    value={selection.manualDensityInput}
                    onChange={(e) =>
                      onChange({
                        ...selection,
                        manualDensityInput: e.target.value,
                        usedAluminiumIndicative: false,
                      })
                    }
                  />
                  <select
                    aria-label="Aluminium density unit"
                    className="gmh-select gmh-calc-input-group__unit"
                    value={selection.manualDensityUnit}
                    onChange={(e) =>
                      onChange({
                        ...selection,
                        manualDensityUnit: e.target.value as DensityUnit,
                        usedAluminiumIndicative: false,
                      })
                    }
                  >
                    {DENSITY_UNIT_OPTIONS.map((u) => (
                      <option key={u} value={u}>
                        {DENSITY_UNIT_LABELS[u]}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  className="gmh-btn gmh-btn--outline-gold gmh-btn--sm"
                  onClick={() =>
                    onChange({
                      ...selection,
                      manualDensityInput: String(
                        ALUMINIUM_INDICATIVE_NOMINAL_DENSITY.toFixed(2),
                      ),
                      manualDensityUnit: 'g/cm3',
                      usedAluminiumIndicative: true,
                    })
                  }
                >
                  Apply Indicative 2.70 g/cm³ (Unconfirmed)
                </button>
              </div>

              {resolved.error && (
                <span className="gmh-field__error" role="alert">
                  {resolved.error}
                </span>
              )}
            </div>
          )}

          {!resolved.isAssignedInCatalogue &&
            resolved.materialName &&
            resolved.gradeName && (
              <div className="gmh-calc-inline-note">
                <Info size={14} aria-hidden="true" />
                <span>
                  Note: {resolved.gradeName} is not listed under standard{' '}
                  {productTypeName.toLowerCase()} in our catalogue—confirm
                  supply availability via Request a Quote.
                </span>
              </div>
            )}
        </>
      ) : (
        <div className="gmh-field">
          <label htmlFor={`${idPrefix}-custom-density`} className="gmh-label">
            Custom Alloy Density <span className="gmh-label__required">*</span>
          </label>
          <div className="gmh-calc-input-group">
            <input
              id={`${idPrefix}-custom-density`}
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0.5"
              max="25"
              placeholder="e.g. 7.85"
              className={`gmh-input gmh-calc-input-group__field${resolved.error ? ' is-invalid' : ''}`}
              aria-invalid={resolved.error ? 'true' : undefined}
              value={selection.manualDensityInput}
              onChange={(e) =>
                onChange({
                  ...selection,
                  manualDensityInput: e.target.value,
                })
              }
            />
            <select
              aria-label="Custom density unit"
              className="gmh-select gmh-calc-input-group__unit"
              value={selection.manualDensityUnit}
              onChange={(e) =>
                onChange({
                  ...selection,
                  manualDensityUnit: e.target.value as DensityUnit,
                })
              }
            >
              {DENSITY_UNIT_OPTIONS.map((u) => (
                <option key={u} value={u}>
                  {DENSITY_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
          {resolved.error ? (
            <span className="gmh-field__error" role="alert">
              {resolved.error}
            </span>
          ) : (
            <span className="gmh-field__hint">
              Typical values: Carbon steel ~7.85 g/cm³, SS 304 ~7.93 g/cm³, SS
              316L ~8.00 g/cm³, Copper ~8.94 g/cm³, Titanium Gr 2 ~4.51 g/cm³.
            </span>
          )}
        </div>
      )}
    </div>
  )
}
