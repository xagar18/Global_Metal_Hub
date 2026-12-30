/**
 * Global Metal Hub — Live Calculation Result Summary, Inline Readout & Technical Audit
 *
 * Structured so the prominent Total Weight stays immediately visible right where
 * the user edits inputs on both desktop (compact sticky side panel + inline bar)
 * and mobile/tablet (sticky bottom live bar), with a live kg / MT / lb switcher
 * and full geometry, formula trace, and assumption notices cleanly below.
 */

import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Scale,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import {
  formatEngineeringNumber,
  formatWeightPrimary,
  formatWeightSecondary,
  kgToLb,
  kgToMt,
} from '../../lib/calculators/units.ts'
import type { CalculationOutput } from '../../types/calculator.ts'

export type DisplayMassUnit = 'kg' | 'mt' | 'lb'

const DISPLAY_MASS_UNITS: readonly { id: DisplayMassUnit; label: string }[] = [
  { id: 'kg', label: 'kg' },
  { id: 'mt', label: 'MT' },
  { id: 'lb', label: 'lb' },
]

function formatHeadlineForUnit(
  metric: NonNullable<CalculationOutput['primaryMetric']>,
  unit: DisplayMassUnit,
): { value: string; secondaryLine: string } {
  const kg = metric.weightKg
  if (kg === undefined || !Number.isFinite(kg)) {
    return { value: metric.value, secondaryLine: metric.secondaryLine }
  }

  const mt = kgToMt(kg)
  const lb = kgToLb(kg)

  if (unit === 'mt') {
    const mtVal =
      mt >= 0.01
        ? `${formatEngineeringNumber(mt, { minDecimals: 3, maxDecimals: 3 })} MT`
        : `${formatEngineeringNumber(mt, { minDecimals: 0, maxDecimals: 5 })} MT`
    return {
      value: mtVal,
      secondaryLine: `${formatWeightPrimary(kg)} · ${formatEngineeringNumber(lb, { minDecimals: 1, maxDecimals: 2 })} lb`,
    }
  }

  if (unit === 'lb') {
    const lbVal = `${formatEngineeringNumber(lb, { minDecimals: 1, maxDecimals: 2 })} lb`
    const mtStr =
      mt >= 0.01
        ? `${formatEngineeringNumber(mt, { minDecimals: 3, maxDecimals: 3 })} MT`
        : `${formatEngineeringNumber(mt, { minDecimals: 0, maxDecimals: 5 })} MT`
    return {
      value: lbVal,
      secondaryLine: `${formatWeightPrimary(kg)} · ${mtStr}`,
    }
  }

  return {
    value: formatWeightPrimary(kg),
    secondaryLine: formatWeightSecondary(kg),
  }
}

function buildCalculatorRfqHref(output: CalculationOutput): string {
  const prefill = output.rfqPrefill
  if (!prefill) return '/request-a-quote'

  const params = new URLSearchParams()
  if (prefill.materialSlug) params.set('material', prefill.materialSlug)
  if (prefill.gradeSlug) params.set('grade', prefill.gradeSlug)
  if (prefill.productSlug) params.set('form', prefill.productSlug)
  if (prefill.dimensions) params.set('dims', prefill.dimensions)
  if (prefill.thickness) params.set('thickness', prefill.thickness)
  if (prefill.quantity) params.set('qty', prefill.quantity)
  if (prefill.notes) params.set('notes', prefill.notes)
  const qs = params.toString()
  return qs ? `/request-a-quote?${qs}` : '/request-a-quote'
}

function getConfidenceClass(output: CalculationOutput): string {
  if (output.confidence === 'verified_nominal') {
    return 'gmh-calc-status gmh-calc-status--verified'
  }
  if (output.confidence === 'geometric_approximation') {
    return 'gmh-calc-status gmh-calc-status--approx'
  }
  return 'gmh-calc-status gmh-calc-status--warning'
}

/* --------------------------------------------------------------------------
   1. INLINE LIVE RESULT BAR (Sits directly beneath the dimension inputs!)
   -------------------------------------------------------------------------- */
export function CalculatorInlineResultBar({
  output,
  displayUnit,
}: {
  output: CalculationOutput
  displayUnit: DisplayMassUnit
}) {
  const [copied, setCopied] = useState(false)
  const keySecondary = output.secondaryMetrics[0]
  const formatted = output.primaryMetric
    ? formatHeadlineForUnit(output.primaryMetric, displayUnit)
    : null

  const handleCopy = async () => {
    if (!output.copySummaryText) return
    try {
      await navigator.clipboard.writeText(output.copySummaryText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      className={`gmh-calc-inline-result${!output.valid ? ' is-error' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Live calculation readout"
    >
      <div className="gmh-calc-inline-result__main">
        {!output.valid ? (
          <>
            <span className="gmh-calc-inline-result__kicker">
              Input Validation Required
            </span>
            <p className="gmh-calc-inline-result__val">
              Check highlighted fields above
            </p>
          </>
        ) : output.primaryMetric && formatted ? (
          <>
            <span className="gmh-calc-inline-result__kicker">
              {output.primaryMetric.label}
            </span>
            <div className="gmh-calc-inline-result__row">
              <strong className="gmh-calc-inline-result__val">
                {formatted.value}
              </strong>
              <span className="gmh-calc-inline-result__sub">
                {formatted.secondaryLine}
              </span>
              {keySecondary && (
                <span className="gmh-calc-inline-result__pill">
                  {keySecondary.label}: <strong>{keySecondary.value}</strong>
                </span>
              )}
            </div>
          </>
        ) : (
          <>
            <span className="gmh-calc-inline-result__kicker">
              Density Needed for Weight
            </span>
            <p className="gmh-calc-inline-result__sub">
              Enter alloy density above (or apply indicative 2.70 g/cm³ for Aluminium).
            </p>
          </>
        )}
      </div>

      {output.valid && output.copySummaryText && (
        <div className="gmh-calc-inline-result__actions">
          <button
            type="button"
            className="gmh-btn gmh-btn--inverse gmh-btn--sm"
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <Check size={13} aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={13} aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  )
}

/* --------------------------------------------------------------------------
   2. COMPACT STICKY RIGHT-COLUMN RESULT CARD (Follows you while editing!)
   -------------------------------------------------------------------------- */
export function CalculatorResultSummaryCard({
  output,
  displayUnit,
  onDisplayUnitChange,
}: {
  output: CalculationOutput
  displayUnit: DisplayMassUnit
  onDisplayUnitChange: (unit: DisplayMassUnit) => void
}) {
  const [copied, setCopied] = useState(false)
  const hasWarningNote = output.assumptions.some((a) => a.severity === 'warning')
  const supportsMassUnitToggle = output.primaryMetric?.weightKg !== undefined
  const formatted = output.primaryMetric
    ? formatHeadlineForUnit(output.primaryMetric, displayUnit)
    : null

  const handleCopy = async () => {
    if (!output.copySummaryText) return
    try {
      await navigator.clipboard.writeText(output.copySummaryText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <aside
      id="gmh-calc-result-card"
      className="gmh-calc-results"
      aria-label="Live calculation results"
      aria-live="polite"
    >
      {/* Prominent Executive Navy Result Hero */}
      <div className="gmh-calc-result-hero">
        <div className="gmh-calc-result-hero__top">
          <span className={getConfidenceClass(output)}>
            {output.confidence === 'verified_nominal' ? (
              <CheckCircle2 size={13} aria-hidden="true" />
            ) : (
              <AlertTriangle size={13} aria-hidden="true" />
            )}
            <span>{output.confidenceLabel}</span>
          </span>

          {output.valid && supportsMassUnitToggle && (
            <div
              className="gmh-calc-unit-pills"
              role="group"
              aria-label="Display weight unit"
            >
              {DISPLAY_MASS_UNITS.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  className={`gmh-calc-unit-pills__btn${displayUnit === u.id ? ' is-active' : ''}`}
                  aria-pressed={displayUnit === u.id}
                  onClick={() => onDisplayUnitChange(u.id)}
                >
                  {u.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {!output.valid ? (
          <div className="gmh-calc-result-empty">
            <Scale size={22} aria-hidden="true" />
            <p className="gmh-calc-result-empty__title">
              Check highlighted dimensions to calculate
            </p>
            <p className="gmh-calc-result-empty__desc">
              Every input must satisfy valid geometric constraints (for example,
              2 × wall thickness must be smaller than outer diameter).
            </p>
          </div>
        ) : output.primaryMetric && formatted ? (
          <div className="gmh-calc-result-hero__body">
            <span className="gmh-calc-result-hero__label">
              {output.primaryMetric.label}
            </span>
            <p className="gmh-calc-result-hero__value">{formatted.value}</p>
            <p className="gmh-calc-result-hero__sub">
              {formatted.secondaryLine}
            </p>
            <p className="gmh-calc-result-hero__explain">
              {output.primaryMetric.explanation}
            </p>
          </div>
        ) : (
          <div className="gmh-calc-result-empty">
            <AlertTriangle size={20} aria-hidden="true" />
            <p className="gmh-calc-result-empty__title">
              Material density needed for mass calculation
            </p>
            <p className="gmh-calc-result-empty__desc">
              Exact density-independent geometry is computed below. Enter a
              verified alloy density (or explicitly apply the indicative
              reference) to calculate weight.
            </p>
          </div>
        )}

        {/* Compact Key Breakdown Directly Inside the Sticky Panel */}
        {output.valid && output.secondaryMetrics.length > 0 && (
          <dl className="gmh-calc-hero-kpis">
            {output.secondaryMetrics.map((metric) => (
              <div
                key={metric.label}
                className={`gmh-calc-hero-kpi${metric.emphasis ? ' is-emphasis' : ''}`}
              >
                <dt>{metric.label}</dt>
                <dd className="gmh-calc-hero-kpi__val">{metric.value}</dd>
                {metric.subValue && (
                  <dd className="gmh-calc-hero-kpi__sub">{metric.subValue}</dd>
                )}
              </div>
            ))}
          </dl>
        )}

        {output.valid &&
          output.secondaryMetrics.length === 0 &&
          output.geometryMetrics.length > 0 && (
            <dl className="gmh-calc-hero-kpis">
              {output.geometryMetrics.slice(0, 4).map((metric) => (
                <div key={metric.label} className="gmh-calc-hero-kpi">
                  <dt>{metric.label}</dt>
                  <dd className="gmh-calc-hero-kpi__val">{metric.value}</dd>
                  {metric.subValue && (
                    <dd className="gmh-calc-hero-kpi__sub">{metric.subValue}</dd>
                  )}
                </div>
              ))}
            </dl>
          )}

        {/* Primary Result Actions */}
        {output.valid && (
          <div className="gmh-calc-result-hero__actions">
            <Link
              to={buildCalculatorRfqHref(output)}
              className="gmh-btn gmh-btn--primary gmh-btn--sm"
            >
              <span>Send Specs to Request a Quote</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>

            {output.copySummaryText && (
              <button
                type="button"
                className="gmh-btn gmh-btn--inverse gmh-btn--sm"
                onClick={handleCopy}
              >
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copy Summary</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}

        {hasWarningNote && (
          <a
            href="#gmh-calc-details"
            className="gmh-calc-result-hero__note-link"
          >
            <AlertTriangle size={13} aria-hidden="true" />
            <span>View formula assumptions &amp; confirmation notes below</span>
            <ArrowDown size={12} aria-hidden="true" />
          </a>
        )}
      </div>
    </aside>
  )
}

/* --------------------------------------------------------------------------
   3. STICKY MOBILE / TABLET LIVE RESULT DOCK (< 900px)
      Keeps total weight pinned at the bottom edge while typing in any input!
   -------------------------------------------------------------------------- */
export function CalculatorMobileResultDock({
  output,
  displayUnit,
}: {
  output: CalculationOutput
  displayUnit: DisplayMassUnit
}) {
  const keySecondary = output.secondaryMetrics[0]
  const formatted = output.primaryMetric
    ? formatHeadlineForUnit(output.primaryMetric, displayUnit)
    : null

  return (
    <div
      className="gmh-calc-mobile-dock"
      role="status"
      aria-live="polite"
      aria-label="Live total weight dock"
    >
      <div className="gmh-calc-mobile-dock__info">
        {!output.valid ? (
          <>
            <span className="gmh-calc-mobile-dock__label">Input Error</span>
            <strong className="gmh-calc-mobile-dock__val">
              Check highlighted field
            </strong>
          </>
        ) : output.primaryMetric && formatted ? (
          <>
            <span className="gmh-calc-mobile-dock__label">
              {output.primaryMetric.label}
            </span>
            <div className="gmh-calc-mobile-dock__nums">
              <strong className="gmh-calc-mobile-dock__val">
                {formatted.value}
              </strong>
              {keySecondary && (
                <span className="gmh-calc-mobile-dock__sub">
                  · {keySecondary.value}
                </span>
              )}
            </div>
          </>
        ) : (
          <>
            <span className="gmh-calc-mobile-dock__label">Density Required</span>
            <strong className="gmh-calc-mobile-dock__val">
              Enter density for mass
            </strong>
          </>
        )}
      </div>

      <div className="gmh-calc-mobile-dock__actions">
        <a
          href="#gmh-calc-result-card"
          className="gmh-btn gmh-btn--primary gmh-btn--sm"
        >
          <span>Breakdown</span>
          <ArrowDown size={13} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   4. FULL-WIDTH TECHNICAL DETAILS BAND (Below the compact side-by-side calc)
      Derived Geometry + Documented Formula Audit Trace + Assumptions
   -------------------------------------------------------------------------- */
export function CalculatorTechnicalDetails({
  output,
}: {
  output: CalculationOutput
}) {
  return (
    <div id="gmh-calc-details" className="gmh-calc-details-grid">
      {/* Left: Derived Geometry + Documented Formula Trace */}
      <div className="gmh-stack gmh-stack--sm">
        {output.geometryMetrics.length > 0 && (
          <div className="gmh-calc-metrics-card">
            <h3 className="gmh-calc-metrics-card__title">
              Derived Geometry &amp; Section Properties
            </h3>
            <dl className="gmh-calc-metrics-grid">
              {output.geometryMetrics.map((metric) => (
                <div key={metric.label} className="gmh-calc-metric-tile">
                  <dt>{metric.label}</dt>
                  <dd className="gmh-calc-metric-tile__val">{metric.value}</dd>
                  {metric.subValue && (
                    <dd className="gmh-calc-metric-tile__sub">
                      {metric.subValue}
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className="gmh-calc-formula-card">
          <span className="gmh-calc-formula-card__kicker">
            Documented Formula &amp; Calculation Trace
          </span>
          <p className="gmh-calc-formula-card__title">{output.formulaTitle}</p>
          <code className="gmh-calc-formula-card__expr">
            {output.formulaExpression}
          </code>
          {output.formulaTrace && (
            <p className="gmh-calc-formula-card__trace">{output.formulaTrace}</p>
          )}
        </div>
      </div>

      {/* Right: Transparent Assumptions & Confirmation Notices */}
      {output.assumptions.length > 0 && (
        <div className="gmh-calc-metrics-card">
          <h3 className="gmh-calc-metrics-card__title">
            Assumptions, Tolerances &amp; Confirmation Notes
          </h3>
          <div className="gmh-stack gmh-stack--sm">
            {output.assumptions.map((note) => (
              <div
                key={note.title}
                className={`gmh-calc-notice gmh-calc-notice--${note.severity}`}
                role={note.severity === 'warning' ? 'note' : undefined}
              >
                {note.severity === 'warning' ? (
                  <AlertTriangle
                    size={16}
                    className="gmh-calc-notice__icon"
                    aria-hidden="true"
                  />
                ) : (
                  <Info
                    size={16}
                    className="gmh-calc-notice__icon"
                    aria-hidden="true"
                  />
                )}
                <div className="gmh-calc-notice__body">
                  <p className="gmh-calc-notice__title">{note.title}</p>
                  <p className="gmh-calc-notice__text">{note.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
