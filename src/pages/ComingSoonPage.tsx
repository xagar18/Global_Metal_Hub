import {
  AlertCircle,
  ArrowDownRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Layers,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import '../App.css'
import {
  getAllMaterials,
  getAllProductTypes,
  getGradeProducts,
  getMaterialBySlug,
  getSiteConfig,
} from '../lib/catalog/queries.ts'
import { companyAboutData } from '../lib/corporate/index.ts'
import {
  buildMailtoEnquiryHref,
  formatEnquirySummaryText,
} from '../lib/enquiry/submitEnquiry.ts'
import { validateEnquiryForm } from '../lib/enquiry/validation.ts'
import { COMING_SOON_FAQS } from '../lib/seo/aeo.ts'
import type { MaterialCategoryGroup } from '../types/catalog.ts'
import type {
  EnquiryFormValues,
  EnquirySubmissionPayload,
  EnquiryValidationErrors,
} from '../types/enquiry.ts'

interface CountdownState {
  days: number
  hours: number
  minutes: number
  seconds: number
  progressPct: number
  isLaunched: boolean
}

type FilterGroupId = 'all' | MaterialCategoryGroup
type CopyTargetKey = 'gstin' | 'gstin-card' | 'email' | 'phone' | 'rfq'

const MATERIAL_GROUP_TABS: readonly {
  id: FilterGroupId
  label: string
}[] = [
  { id: 'all', label: 'All Alloy Families' },
  { id: 'stainless-and-duplex', label: 'Stainless & Duplex' },
  { id: 'carbon-and-alloy-steel', label: 'Carbon & Alloy Steel' },
  { id: 'non-ferrous-metals', label: 'Non-Ferrous' },
  { id: 'nickel-and-superalloys', label: 'Nickel & Superalloys' },
  { id: 'specialty-metals', label: 'Specialty Metals' },
]

const OFFICIAL_LAUNCH_YEAR = 2027
const OFFICIAL_LAUNCH_DATE_MS = Date.parse('2027-01-01T00:00:00+05:30')
const OFFICIAL_CYCLE_START_MS = Date.parse('2026-01-01T00:00:00+05:30')

/**
 * Returns the pinned official IST (+05:30) launch instant for January 1, 2027
 * so international buyers count down to the identical launch moment and see
 * the launched state at 00:00 IST on launch day instead of rolling over to 2028.
 */
function getOfficialLaunchInfo(): {
  launchYear: number
  launchDateMs: number
  cycleStartMs: number
  copyrightYear: number
} {
  const copyrightYear = Math.max(OFFICIAL_LAUNCH_YEAR, new Date().getUTCFullYear())

  return {
    launchYear: OFFICIAL_LAUNCH_YEAR,
    launchDateMs: OFFICIAL_LAUNCH_DATE_MS,
    cycleStartMs: OFFICIAL_CYCLE_START_MS,
    copyrightYear,
  }
}

function getCountdownState(
  launchDateMs: number,
  cycleStartMs: number,
): CountdownState {
  const nowMs = Date.now()
  const diffMs = launchDateMs - nowMs
  const totalCycleMs = Math.max(launchDateMs - cycleStartMs, 1)
  const rawProgress = ((nowMs - cycleStartMs) / totalCycleMs) * 100
  const progressPct = Math.min(100, Math.max(0, rawProgress))

  if (diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      progressPct: 100,
      isLaunched: true,
    }
  }

  const totalSeconds = Math.floor(diffMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    days,
    hours,
    minutes,
    seconds,
    progressPct,
    isLaunched: false,
  }
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0')
}

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to legacy textarea selection copy
    }
  }

  if (typeof document === 'undefined') return false

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '-9999px'
    textarea.style.left = '-9999px'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

function createEmptyRfqValues(): EnquiryFormValues {
  return {
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    materialSlug: '',
    gradeSlug: '',
    productSlug: '',
    productRequirement: '',
    quantity: '',
    dimensions: '',
    thickness: '',
    standard: '',
    deliveryLocation: '',
    requiredDeliveryDate: '',
    additionalRequirements: '',
    attachment: null,
  }
}

function formatRequirementLabel(params: {
  materialName?: string
  gradeName?: string
  productFormName?: string
}): string {
  const { materialName, gradeName, productFormName } = params
  if (gradeName && productFormName) {
    return `${gradeName} ${productFormName} (${materialName ?? ''})`.trim()
  }
  if (gradeName && materialName) {
    return `${gradeName} (${materialName})`
  }
  if (materialName) {
    return `${materialName} Industrial Supply`
  }
  return ''
}

export function ComingSoonPage() {
  const site = getSiteConfig()
  const materials = useMemo(() => getAllMaterials(), [])
  const productTypes = useMemo(() => getAllProductTypes(), [])

  const catalogueStats = useMemo(() => {
    let gradeCount = 0
    let offeringCount = 0
    for (const mat of materials) {
      gradeCount += mat.grades.length
      for (const grade of mat.grades) {
        offeringCount += grade.availableProducts.length
      }
    }
    return {
      materialCount: materials.length,
      gradeCount,
      productFormCount: productTypes.length,
      offeringCount,
    }
  }, [materials, productTypes])

  const [{ launchYear, launchDateMs, cycleStartMs, copyrightYear }] = useState(
    () => getOfficialLaunchInfo(),
  )

  const [countdown, setCountdown] = useState<CountdownState>(() => {
    const initial = getCountdownState(launchDateMs, cycleStartMs)
    // Defer DOM branch switch to `gmh-cs-launched` until post-hydration effect
    // so prerendered Dec-2026 HTML never triggers React error #418 on Jan 1, 2027.
    return initial.isLaunched ? { ...initial, isLaunched: false } : initial
  })
  const [activeGroup, setActiveGroup] = useState<FilterGroupId>('all')
  const [copiedKey, setCopiedKey] = useState<CopyTargetKey | null>(null)
  const [liveStatus, setLiveStatus] = useState('')

  // Pre-launch Quick RFQ state
  const [rfqValues, setRfqValues] = useState<EnquiryFormValues>(
    createEmptyRfqValues,
  )
  const [rfqErrors, setRfqErrors] = useState<EnquiryValidationErrors>({})
  const [preparedPayload, setPreparedPayload] =
    useState<EnquirySubmissionPayload | null>(null)
  const rfqSectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const syncCountdown = () => {
      setCountdown(getCountdownState(launchDateMs, cycleStartMs))
    }
    syncCountdown()
    const intervalId = window.setInterval(syncCountdown, 1000)

    return () => window.clearInterval(intervalId)
  }, [launchDateMs, cycleStartMs])

  useEffect(() => {
    if (!copiedKey) return
    const timeoutId = window.setTimeout(() => {
      setCopiedKey(null)
    }, 2200)
    return () => window.clearTimeout(timeoutId)
  }, [copiedKey])

  const handleCopy = async (
    key: CopyTargetKey,
    text: string,
    announcement: string,
  ) => {
    const ok = await copyTextWithFallback(text)
    if (ok) {
      setCopiedKey(key)
      setLiveStatus(announcement)
    } else {
      setLiveStatus('Unable to copy automatically. Please copy manually.')
    }
  }

  const filteredMaterials = useMemo(() => {
    if (activeGroup === 'all') return materials
    return materials.filter((mat) => mat.category === activeGroup)
  }, [activeGroup, materials])

  const selectedMaterial = rfqValues.materialSlug
    ? getMaterialBySlug(rfqValues.materialSlug)
    : undefined
  const availableGrades = selectedMaterial?.grades ?? []
  const selectedGrade = availableGrades.find(
    (g) => g.slug === rfqValues.gradeSlug,
  )
  const availableProducts =
    selectedMaterial && selectedGrade
      ? getGradeProducts(selectedMaterial.slug, selectedGrade.slug)
      : []
  const selectedProduct = availableProducts.find(
    (p) => p.productType.slug === rfqValues.productSlug,
  )

  const updateRfqField = <K extends keyof EnquiryFormValues>(
    field: K,
    nextValue: EnquiryFormValues[K],
  ) => {
    setRfqValues((prev) => ({ ...prev, [field]: nextValue }))
    if (rfqErrors[field]) {
      setRfqErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
    if (preparedPayload) setPreparedPayload(null)
  }

  const handleMaterialSelect = (nextSlug: string) => {
    const nextMat = nextSlug ? getMaterialBySlug(nextSlug) : undefined
    setRfqValues((prev) => ({
      ...prev,
      materialSlug: nextSlug,
      gradeSlug: '',
      productSlug: '',
      productRequirement: nextMat
        ? formatRequirementLabel({ materialName: nextMat.name })
        : prev.productRequirement,
    }))
    if (rfqErrors.productRequirement && nextMat) {
      setRfqErrors((prev) => {
        const next = { ...prev }
        delete next.productRequirement
        return next
      })
    }
    setPreparedPayload(null)
  }

  const handleGradeSelect = (nextSlug: string) => {
    const nextGrade = availableGrades.find((g) => g.slug === nextSlug)
    setRfqValues((prev) => ({
      ...prev,
      gradeSlug: nextSlug,
      productSlug: '',
      productRequirement:
        selectedMaterial && nextGrade
          ? formatRequirementLabel({
              materialName: selectedMaterial.name,
              gradeName: nextGrade.name,
            })
          : prev.productRequirement,
    }))
    setPreparedPayload(null)
  }

  const handleProductFormSelect = (nextSlug: string) => {
    const nextForm = availableProducts.find(
      (f) => f.productType.slug === nextSlug,
    )
    setRfqValues((prev) => ({
      ...prev,
      productSlug: nextSlug,
      productRequirement:
        selectedMaterial && selectedGrade && nextForm
          ? formatRequirementLabel({
              materialName: selectedMaterial.name,
              gradeName: selectedGrade.name,
              productFormName: nextForm.productType.name,
            })
          : prev.productRequirement,
    }))
    setPreparedPayload(null)
  }

  const handleEnquireForMaterial = (materialSlug: string) => {
    handleMaterialSelect(materialSlug)
    rfqSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => {
      document.getElementById('cs-rfq-grade')?.focus()
    }, 380)
  }

  const handleEnquireForProductForm = (productFormName: string) => {
    setRfqValues((prev) => {
      const nextReq = prev.productRequirement.trim()
        ? prev.productRequirement.includes(productFormName)
          ? prev.productRequirement
          : `${prev.productRequirement} — ${productFormName}`
        : `Industrial ${productFormName}`
      return {
        ...prev,
        productRequirement: nextReq,
      }
    })
    if (rfqErrors.productRequirement) {
      setRfqErrors((prev) => {
        const next = { ...prev }
        delete next.productRequirement
        return next
      })
    }
    setPreparedPayload(null)
    rfqSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => {
      document.getElementById('cs-rfq-requirement')?.focus()
    }, 380)
  }

  const handlePrepareRfq = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = validateEnquiryForm(rfqValues)
    setRfqErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setPreparedPayload(null)
      const fieldOrder: [keyof EnquiryValidationErrors, string][] = [
        ['productRequirement', 'cs-rfq-requirement'],
        ['quantity', 'cs-rfq-quantity'],
        ['deliveryLocation', 'cs-rfq-location'],
        ['fullName', 'cs-rfq-name'],
        ['companyName', 'cs-rfq-company'],
        ['email', 'cs-rfq-email'],
        ['phone', 'cs-rfq-phone'],
      ]
      const firstInvalid = fieldOrder.find(([key]) =>
        Boolean(validationErrors[key]),
      )
      if (firstInvalid) {
        document.getElementById(firstInvalid[1])?.focus()
      }
      return
    }

    const resolvedProductName =
      selectedGrade && selectedProduct
        ? `${selectedGrade.name} ${selectedProduct.productType.name}`
        : selectedGrade
          ? selectedGrade.name
          : selectedMaterial
            ? selectedMaterial.name
            : null

    const payload: EnquirySubmissionPayload = {
      submittedAtIso: new Date().toISOString(),
      sourcePageUrl: null,
      contact: {
        fullName: rfqValues.fullName.trim(),
        companyName: rfqValues.companyName.trim(),
        email: rfqValues.email.trim(),
        phone: rfqValues.phone.trim(),
      },
      product: {
        materialName: selectedMaterial?.name ?? null,
        materialSlug: selectedMaterial?.slug ?? null,
        gradeName: selectedGrade?.name ?? null,
        gradeSlug: selectedGrade?.slug ?? null,
        productFormName: selectedProduct?.productType.name ?? null,
        productFormSlug: selectedProduct?.productType.slug ?? null,
        productName: resolvedProductName,
        productRequirement: rfqValues.productRequirement.trim(),
        quantity: rfqValues.quantity.trim(),
        dimensions: rfqValues.dimensions.trim() || null,
        thickness: rfqValues.thickness.trim() || null,
        standard: rfqValues.standard.trim() || null,
      },
      delivery: {
        location: rfqValues.deliveryLocation.trim(),
        requiredDeliveryDate: null,
      },
      additional: {
        requirements: rfqValues.additionalRequirements.trim() || null,
        attachment: null,
      },
    }

    setPreparedPayload(payload)
    setLiveStatus(
      'Structured RFQ prepared. Choose Open in Email Client or Copy Formatted RFQ below.',
    )
  }

  const handleResetRfq = () => {
    setRfqValues(createEmptyRfqValues())
    setRfqErrors({})
    setPreparedPayload(null)
  }

  const secondsSweepPct = ((60 - countdown.seconds) / 60) * 100
  const rfqMailto = `mailto:${site.contact.salesEmail}?subject=${encodeURIComponent(
    'Trade Enquiry — Global Metal Hub',
  )}`
  const preparedMailtoHref = preparedPayload
    ? buildMailtoEnquiryHref(site.contact.salesEmail, preparedPayload)
    : rfqMailto
  const preparedSummaryText = preparedPayload
    ? formatEnquirySummaryText(preparedPayload)
    : ''
  const errorCount = Object.keys(rfqErrors).length

  return (
    <div className="gmh-cs-shell">
      <a href="#main-content" className="gmh-skip-link">
        Skip to main content
      </a>

      {/* Polite Screen-Reader Status Region */}
      <div className="gmh-cs-sr-only" role="status" aria-live="polite">
        {liveStatus}
      </div>

      <div className="gmh-cs-top-rail" aria-hidden="true" />

      {/* Top Navy Utility Bar — Mirrors Main Global Metal Hub Header */}
      <div className="gmh-cs-utility">
        <div className="gmh-cs-utility__inner">
          <div className="gmh-cs-utility__group">
            <a href={rfqMailto} className="gmh-cs-utility__link">
              <Mail size={13} aria-hidden="true" />
              <span>{site.contact.salesEmail}</span>
            </a>
            <span className="gmh-cs-utility__sep" aria-hidden="true" />
            <a href={site.contact.phoneHref} className="gmh-cs-utility__link">
              <Phone size={13} aria-hidden="true" />
              <span className="gmh-cs-mono">{site.contact.phoneDisplay}</span>
            </a>
          </div>

          <div className="gmh-cs-utility__group">
            <span className="gmh-cs-utility__gst">
              GSTIN:{' '}
              <strong className="gmh-cs-mono">{site.contact.gstin}</strong>
            </span>
            <span className="gmh-cs-utility__sep" aria-hidden="true" />
            <span className="gmh-cs-status-pill">
              <span className="gmh-cs-status-dot" aria-hidden="true" />
              {countdown.isLaunched
                ? `Official Launch · 01 Jan ${launchYear}`
                : `Pre-Launch · 01 Jan ${launchYear}`}
            </span>
          </div>
        </div>
      </div>

      {/* Clean White Sticky Executive Brand Header */}
      <header className="gmh-cs-header">
        <div className="gmh-cs-header__inner">
          <div className="gmh-cs-brand">
            <img
              src={site.logoPath}
              srcSet={
                site.logoRetinaPath
                  ? `${site.logoPath} 1x, ${site.logoRetinaPath} 2x`
                  : undefined
              }
              alt={`${site.brandName} emblem`}
              className="gmh-cs-brand__logo"
              width={69}
              height={48}
              decoding="async"
            />
            <div className="gmh-cs-brand__text">
              <span className="gmh-cs-brand__name">
                <span className="gmh-cs-word-navy">GLOBAL</span>{' '}
                <span className="gmh-cs-word-gold">METAL</span>{' '}
                <span className="gmh-cs-word-silver">HUB</span>
              </span>
              <span className="gmh-cs-brand__tagline">
                Industrial Metals Supplier · Stockist · Exporter
              </span>
            </div>
          </div>

          <nav
            className="gmh-cs-header__nav"
            aria-label="Pre-launch page sections"
          >
            <a href="#supply-programme" className="gmh-cs-header__nav-link">
              Supply Programme
            </a>
            <Link to="/calculators" className="gmh-cs-header__nav-link">
              Calculators
            </Link>
            <a href="#trade-enquiry" className="gmh-cs-header__nav-link">
              Quick RFQ
            </a>
            <a href="#official-credentials" className="gmh-cs-header__nav-link">
              Registered Office
            </a>
          </nav>

          <div className="gmh-cs-header__right">
            <span className="gmh-cs-launch-badge">
              {countdown.isLaunched ? 'Launched ' : 'Launching '}
              <strong>{`Jan 1, ${launchYear}`}</strong>
            </span>
            <a
              href="#trade-enquiry"
              className="gmh-cs-btn gmh-cs-btn--gold gmh-cs-btn--sm"
            >
              <Send size={13} aria-hidden="true" />
              <span>Request a Quote</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" className="gmh-cs-main">
        {/* ================================================================
            BAND 1: 50/50 EXECUTIVE SPLIT HERO & LAUNCH CHRONOGRAPH
            ================================================================ */}
        <div className="gmh-cs-stage">
          {/* LEFT ZONE — Clean White Executive Brand Showcase */}
          <section
            className="gmh-cs-editorial"
            aria-labelledby="gmh-hero-title"
          >
            <div className="gmh-cs-editorial__inner">
              <div className="gmh-cs-eyebrow">
                <span className="gmh-cs-eyebrow__diamond" aria-hidden="true" />
                <span>International B2B Metals Trading Portal</span>
              </div>

              <div className="gmh-cs-hero-lockup">
                <img
                  src={site.logoRetinaPath ?? site.logoPath}
                  alt={`${site.brandName} Emblem`}
                  className="gmh-cs-emblem"
                  width={192}
                  height={134}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              <h1 id="gmh-hero-title" className="gmh-cs-headline">
                Our Website is Coming Soon
                <span className="gmh-cs-headline__dot">.</span>
              </h1>

              <p className="gmh-cs-lead gmh-aeo-summary">
                Launching <strong>{`January 1, ${launchYear}`}</strong>. Global
                Metal Hub (GSTIN: {site.contact.gstin}) is preparing our digital
                industrial metals catalogue and technical specifications portal
                spanning 14 alloy families, 50 grades, and 15 product forms. Our
                Mumbai sales and export desk is open now for direct domestic and
                international quotations.
              </p>

              {/* Direct Commercial CTAs (Gold Primary + Navy Secondary + Silver Outline) */}
              <div className="gmh-cs-actions">
                <a href="#trade-enquiry" className="gmh-cs-btn gmh-cs-btn--gold">
                  <Send size={16} aria-hidden="true" />
                  <span>Request a Quotation</span>
                </a>
                <a
                  href={site.contact.phoneHref}
                  className="gmh-cs-btn gmh-cs-btn--navy"
                >
                  <Phone size={16} aria-hidden="true" />
                  <span>{`Call ${site.contact.phoneDisplay}`}</span>
                </a>
                <a
                  href={rfqMailto}
                  className="gmh-cs-btn gmh-cs-btn--outline"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>Email Desk</span>
                </a>
              </div>

              {/* Verified Live Catalogue Coverage KPI Strip */}
              <dl
                className="gmh-cs-metrics"
                aria-label="Global Metal Hub catalogue coverage"
              >
                <div className="gmh-cs-metric">
                  <dt className="gmh-cs-metric__label">Alloy Families</dt>
                  <dd className="gmh-cs-metric__value">
                    {catalogueStats.materialCount}
                  </dd>
                </div>
                <div className="gmh-cs-metric">
                  <dt className="gmh-cs-metric__label">Material Grades</dt>
                  <dd className="gmh-cs-metric__value">
                    {catalogueStats.gradeCount}
                  </dd>
                </div>
                <div className="gmh-cs-metric">
                  <dt className="gmh-cs-metric__label">Product Forms</dt>
                  <dd className="gmh-cs-metric__value">
                    {catalogueStats.productFormCount}
                  </dd>
                </div>
                <div className="gmh-cs-metric">
                  <dt className="gmh-cs-metric__label">Grade × Form Specs</dt>
                  <dd className="gmh-cs-metric__value">
                    {catalogueStats.offeringCount}
                  </dd>
                </div>
              </dl>
            </div>
          </section>

          {/* RIGHT ZONE — Warm Champagne Gold Bay + Navy Launch Monolith + Verified Desk */}
          <section
            className="gmh-cs-countdown-bay"
            aria-label={`Launch countdown to January 1, ${launchYear}`}
          >
            <svg
              className="gmh-cs-blueprint"
              viewBox="0 0 640 800"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="gmh-cs-grid"
                  width="44"
                  height="44"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 44 0 L 0 0 0 44"
                    fill="none"
                    stroke="#A7A9AC"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#gmh-cs-grid)" />
              <circle
                cx="565"
                cy="110"
                r="215"
                fill="none"
                stroke="#D4A017"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
              <circle
                cx="565"
                cy="110"
                r="145"
                fill="none"
                stroke="#001848"
                strokeOpacity="0.12"
                strokeWidth="1"
                strokeDasharray="6 6"
              />
              <line
                x1="40"
                y1="780"
                x2="630"
                y2="140"
                stroke="#D4A017"
                strokeOpacity="0.28"
                strokeWidth="1.5"
              />
            </svg>

            <div className="gmh-cs-bay-stack">
              {/* Framed Executive Navy Chronograph Monolith */}
              <div className="gmh-cs-monolith-frame">
                <span
                  className="gmh-cs-corner gmh-cs-corner--tl"
                  aria-hidden="true"
                />
                <span
                  className="gmh-cs-corner gmh-cs-corner--tr"
                  aria-hidden="true"
                />
                <span
                  className="gmh-cs-corner gmh-cs-corner--bl"
                  aria-hidden="true"
                />
                <span
                  className="gmh-cs-corner gmh-cs-corner--br"
                  aria-hidden="true"
                />

                <div
                  className="gmh-cs-monolith"
                  role="timer"
                  aria-label={`Countdown to January 1, ${launchYear} at 00:00 IST`}
                >
                  <div className="gmh-cs-monolith__edge" aria-hidden="true" />

                  <div className="gmh-cs-monolith__head">
                    <div>
                      <span className="gmh-cs-monolith__kicker">
                        Official Portal Launch
                      </span>
                      <h2 className="gmh-cs-monolith__date">
                        <span>JANUARY 1</span>
                        {`, ${launchYear}`}
                      </h2>
                    </div>

                    <span className="gmh-cs-live-pill">
                      <span className="gmh-cs-live-dot" aria-hidden="true" />
                      LIVE
                    </span>
                  </div>

                  {countdown.isLaunched ? (
                    <div className="gmh-cs-launched">
                      <h3>Now Live</h3>
                      <p>Global Metal Hub has officially launched.</p>
                    </div>
                  ) : (
                    <div className="gmh-cs-chrono-grid">
                      <div className="gmh-cs-chrono-cell">
                        <div className="gmh-cs-chrono-top">
                          <span className="gmh-cs-chrono-unit">Days</span>
                          <span className="gmh-cs-chrono-idx">01</span>
                        </div>
                        <span
                          className="gmh-cs-chrono-val"
                          suppressHydrationWarning
                        >
                          {padTwo(countdown.days)}
                        </span>
                      </div>

                      <div className="gmh-cs-chrono-cell">
                        <div className="gmh-cs-chrono-top">
                          <span className="gmh-cs-chrono-unit">Hours</span>
                          <span className="gmh-cs-chrono-idx">02</span>
                        </div>
                        <span
                          className="gmh-cs-chrono-val"
                          suppressHydrationWarning
                        >
                          {padTwo(countdown.hours)}
                        </span>
                      </div>

                      <div className="gmh-cs-chrono-cell">
                        <div className="gmh-cs-chrono-top">
                          <span className="gmh-cs-chrono-unit">Minutes</span>
                          <span className="gmh-cs-chrono-idx">03</span>
                        </div>
                        <span
                          className="gmh-cs-chrono-val"
                          suppressHydrationWarning
                        >
                          {padTwo(countdown.minutes)}
                        </span>
                      </div>

                      <div className="gmh-cs-chrono-cell gmh-cs-chrono-cell--sec">
                        <div className="gmh-cs-chrono-top">
                          <span className="gmh-cs-chrono-unit">Seconds</span>
                          <span className="gmh-cs-chrono-idx">04</span>
                        </div>
                        <span
                          className="gmh-cs-chrono-val"
                          suppressHydrationWarning
                        >
                          {padTwo(countdown.seconds)}
                        </span>
                        <div className="gmh-cs-sec-track" aria-hidden="true">
                          <div
                            className="gmh-cs-sec-fill"
                            style={{ width: `${secondsSweepPct}%` }}
                            suppressHydrationWarning
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="gmh-cs-monolith__foot">
                    <div className="gmh-cs-progress-meta">
                      <span>{`Target · 01.01.${launchYear} · 00:00 IST`}</span>
                      <span
                        className="gmh-cs-progress-pct"
                        suppressHydrationWarning
                      >
                        {`${countdown.progressPct.toFixed(1)}%`}
                      </span>
                    </div>
                    <div className="gmh-cs-progress-track" aria-hidden="true">
                      <div
                        className="gmh-cs-progress-bar"
                        style={{ width: `${countdown.progressPct}%` }}
                        suppressHydrationWarning
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Trade Desk & One-Click Copy Card */}
              <div
                className="gmh-cs-card"
                aria-label="Verified Global Metal Hub trade desk details"
              >
                <div className="gmh-cs-card__bar" aria-hidden="true" />

                <div className="gmh-cs-card__grid">
                  <div className="gmh-cs-card__channel">
                    <a href={rfqMailto} className="gmh-cs-card__link">
                      <span className="gmh-cs-card__icon" aria-hidden="true">
                        <Mail size={15} />
                      </span>
                      <span className="gmh-cs-card__meta">
                        <span className="gmh-cs-card__label">Sales Email</span>
                        <span className="gmh-cs-card__value">
                          {site.contact.salesEmail}
                        </span>
                      </span>
                    </a>
                    <button
                      type="button"
                      className={`gmh-cs-icon-copy${copiedKey === 'email' ? ' is-copied' : ''}`}
                      onClick={() =>
                        handleCopy(
                          'email',
                          site.contact.salesEmail,
                          'Sales email copied to clipboard.',
                        )
                      }
                      aria-label="Copy sales email address"
                      title="Copy sales email"
                    >
                      {copiedKey === 'email' ? (
                        <Check size={13} aria-hidden="true" />
                      ) : (
                        <Copy size={13} aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div className="gmh-cs-card__channel">
                    <a
                      href={site.contact.phoneHref}
                      className="gmh-cs-card__link"
                    >
                      <span className="gmh-cs-card__icon" aria-hidden="true">
                        <Phone size={15} />
                      </span>
                      <span className="gmh-cs-card__meta">
                        <span className="gmh-cs-card__label">Trade Desk</span>
                        <span className="gmh-cs-card__value gmh-cs-mono">
                          {site.contact.phoneDisplay}
                        </span>
                      </span>
                    </a>
                    <button
                      type="button"
                      className={`gmh-cs-icon-copy${copiedKey === 'phone' ? ' is-copied' : ''}`}
                      onClick={() =>
                        handleCopy(
                          'phone',
                          site.contact.phoneDisplay,
                          'Trade desk phone number copied to clipboard.',
                        )
                      }
                      aria-label="Copy trade desk phone number"
                      title="Copy phone number"
                    >
                      {copiedKey === 'phone' ? (
                        <Check size={13} aria-hidden="true" />
                      ) : (
                        <Copy size={13} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="gmh-cs-card__location">
                  <MapPin size={14} aria-hidden="true" />
                  <span>
                    {`${site.contact.headquartersLocation ?? 'Mumbai, India'} · Registered Domestic & Export Metal Supply`}
                  </span>
                </div>

                <div className="gmh-cs-gstin">
                  <div className="gmh-cs-gstin__info">
                    <span className="gmh-cs-gstin__badge">GSTIN</span>
                    <span className="gmh-cs-gstin__value">
                      {site.contact.gstin}
                    </span>
                  </div>

                  <button
                    type="button"
                    className={`gmh-cs-copy${copiedKey === 'gstin' ? ' is-copied' : ''}`}
                    onClick={() =>
                      handleCopy(
                        'gstin',
                        site.contact.gstin,
                        'GSTIN copied to clipboard.',
                      )
                    }
                    aria-label="Copy GSTIN number"
                  >
                    {copiedKey === 'gstin' ? (
                      <>
                        <Check size={12} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ================================================================
            BAND 2: DATABASE-DRIVEN SUPPLY PROGRAMME EXPLORER
            ================================================================ */}
        <section
          id="supply-programme"
          className="gmh-cs-section gmh-cs-section--subtle"
          aria-labelledby="gmh-cs-programme-heading"
        >
          <div className="gmh-cs-container">
            <div className="gmh-cs-section-head">
              <div>
                <span className="gmh-cs-section-eyebrow">
                  Active Pre-Launch Supply Scope
                </span>
                <h2
                  id="gmh-cs-programme-heading"
                  className="gmh-cs-section-title"
                >
                  Industrial Alloys &amp; Product Forms Available for Quotation
                </h2>
                <p className="gmh-cs-section-lead">
                  Browse our verified material portfolio below. Select any alloy
                  family or product form to pre-populate a structured quotation
                  enquiry immediately.
                </p>
              </div>

              <div
                className="gmh-cs-tabs"
                role="tablist"
                aria-label="Filter alloys by metallurgical family"
              >
                {MATERIAL_GROUP_TABS.map((tab) => {
                  const isSelected = activeGroup === tab.id
                  const count =
                    tab.id === 'all'
                      ? materials.length
                      : materials.filter((m) => m.category === tab.id).length
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className={`gmh-cs-tab${isSelected ? ' is-active' : ''}`}
                      onClick={() => setActiveGroup(tab.id)}
                    >
                      <span>{tab.label}</span>
                      <span className="gmh-cs-tab__count">{count}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Verified Material Family Cards */}
            <div className="gmh-cs-material-grid">
              {filteredMaterials.map((material) => {
                const visibleGrades = material.grades.slice(0, 6)
                const extraCount = Math.max(
                  material.grades.length - visibleGrades.length,
                  0,
                )

                return (
                  <article key={material.id} className="gmh-cs-material-card">
                    <div className="gmh-cs-material-card__head">
                      <h3 className="gmh-cs-material-card__title">
                        {material.name}
                      </h3>
                      <span className="gmh-cs-material-card__count">
                        {`${material.grades.length} ${material.grades.length === 1 ? 'Grade' : 'Grades'}`}
                      </span>
                    </div>

                    <p className="gmh-cs-material-card__desc">
                      {material.shortDescription}
                    </p>

                    <ul
                      className="gmh-cs-grade-list"
                      aria-label={`${material.name} grades`}
                    >
                      {visibleGrades.map((grade) => {
                        const prefix = `${material.name.toLowerCase()} `
                        const shortLabel = grade.name
                          .toLowerCase()
                          .startsWith(prefix)
                          ? grade.name.slice(prefix.length)
                          : grade.name
                        return (
                          <li key={grade.id} className="gmh-cs-grade-pill">
                            {shortLabel}
                          </li>
                        )
                      })}
                      {extraCount > 0 && (
                        <li className="gmh-cs-grade-pill gmh-cs-grade-pill--more">
                          {`+${extraCount} more`}
                        </li>
                      )}
                    </ul>

                    <div className="gmh-cs-material-card__foot">
                      <button
                        type="button"
                        className="gmh-cs-material-card__cta"
                        onClick={() => handleEnquireForMaterial(material.slug)}
                      >
                        <span>Enquire for {material.name}</span>
                        <ArrowDownRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>

            {/* Supplied Product Forms Strip (All 15 Master Forms from Database) */}
            <div className="gmh-cs-forms-bar">
              <div className="gmh-cs-forms-bar__head">
                <Layers size={16} aria-hidden="true" />
                <span>
                  {`Supplied Product Forms (${productTypes.length} Industrial Forms — Click any form to add to your RFQ)`}
                </span>
              </div>
              <div className="gmh-cs-forms-bar__list">
                {productTypes.map((pt) => (
                  <button
                    key={pt.id}
                    type="button"
                    className="gmh-cs-form-chip"
                    onClick={() => handleEnquireForProductForm(pt.name)}
                  >
                    {pt.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            BAND 3: DIRECT PRE-LAUNCH QUICK RFQ COMPOSER & REGISTERED OFFICE
            ================================================================ */}
        <section
          ref={rfqSectionRef}
          id="trade-enquiry"
          className="gmh-cs-section"
          aria-labelledby="gmh-cs-rfq-heading"
        >
          <div className="gmh-cs-container">
            <div className="gmh-cs-rfq-layout">
              {/* LEFT: Structured Quick RFQ Composer */}
              <div className="gmh-cs-rfq-card">
                <div className="gmh-cs-rfq-card__bar" aria-hidden="true" />

                <div className="gmh-cs-rfq-card__body">
                  <div className="gmh-cs-rfq-head">
                    <span className="gmh-cs-section-eyebrow">
                      Direct Pre-Launch Trade Desk
                    </span>
                    <h2 id="gmh-cs-rfq-heading" className="gmh-cs-section-title">
                      Prepare a Structured Quotation Enquiry
                    </h2>
                    <p className="gmh-cs-section-lead">
                      Select your material, grade, and product form below to
                      generate a properly formatted B2B RFQ ready to send via
                      email or copy straight into webmail.
                    </p>
                  </div>

                  {errorCount > 0 && (
                    <div className="gmh-cs-alert gmh-cs-alert--error" role="alert">
                      <AlertCircle size={17} aria-hidden="true" />
                      <div>
                        <strong>
                          {`Please review ${errorCount} required ${errorCount === 1 ? 'field' : 'fields'} below.`}
                        </strong>
                        <p>
                          Complete all fields marked with * so our sales desk
                          can quote accurately.
                        </p>
                      </div>
                    </div>
                  )}

                  <form
                    className="gmh-cs-form"
                    onSubmit={handlePrepareRfq}
                    noValidate
                  >
                    {/* Database-Linked Cascading Material → Grade → Form */}
                    <div className="gmh-cs-form-grid gmh-cs-form-grid--3">
                      <div className="gmh-cs-field">
                        <label htmlFor="cs-rfq-material" className="gmh-cs-label">
                          Material Category
                        </label>
                        <select
                          id="cs-rfq-material"
                          className="gmh-cs-select"
                          value={rfqValues.materialSlug}
                          onChange={(e) => handleMaterialSelect(e.target.value)}
                        >
                          <option value="">Select Material (Optional)</option>
                          {materials.map((mat) => (
                            <option key={mat.id} value={mat.slug}>
                              {mat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="gmh-cs-field">
                        <label htmlFor="cs-rfq-grade" className="gmh-cs-label">
                          Material Grade
                        </label>
                        <select
                          id="cs-rfq-grade"
                          className="gmh-cs-select"
                          value={rfqValues.gradeSlug}
                          disabled={!selectedMaterial}
                          onChange={(e) => handleGradeSelect(e.target.value)}
                        >
                          <option value="">
                            {selectedMaterial
                              ? `Select ${selectedMaterial.name} Grade`
                              : 'Select Material First'}
                          </option>
                          {availableGrades.map((grade) => (
                            <option key={grade.id} value={grade.slug}>
                              {grade.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="gmh-cs-field">
                        <label htmlFor="cs-rfq-form" className="gmh-cs-label">
                          Product Form
                        </label>
                        <select
                          id="cs-rfq-form"
                          className="gmh-cs-select"
                          value={rfqValues.productSlug}
                          disabled={!selectedGrade}
                          onChange={(e) =>
                            handleProductFormSelect(e.target.value)
                          }
                        >
                          <option value="">
                            {selectedGrade
                              ? `Select ${selectedGrade.name} Form`
                              : 'Select Grade First'}
                          </option>
                          {availableProducts.map((item) => (
                            <option
                              key={item.productType.id}
                              value={item.productType.slug}
                            >
                              {item.productType.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="gmh-cs-field">
                      <label
                        htmlFor="cs-rfq-requirement"
                        className="gmh-cs-label"
                      >
                        Product / Specification Requirement{' '}
                        <span className="gmh-cs-req">*</span>
                      </label>
                      <input
                        id="cs-rfq-requirement"
                        type="text"
                        required
                        className={`gmh-cs-input${rfqErrors.productRequirement ? ' is-invalid' : ''}`}
                        aria-invalid={
                          rfqErrors.productRequirement ? 'true' : undefined
                        }
                        placeholder="e.g., SS 316L Seamless Pipes, Aluminium 5083-H321 Marine Plates, Inconel 625 Flanges"
                        value={rfqValues.productRequirement}
                        onChange={(e) =>
                          updateRfqField('productRequirement', e.target.value)
                        }
                      />
                      {rfqErrors.productRequirement && (
                        <span className="gmh-cs-field-err" role="alert">
                          {rfqErrors.productRequirement}
                        </span>
                      )}
                    </div>

                    <div className="gmh-cs-form-grid gmh-cs-form-grid--3">
                      <div className="gmh-cs-field">
                        <label htmlFor="cs-rfq-quantity" className="gmh-cs-label">
                          Required Quantity <span className="gmh-cs-req">*</span>
                        </label>
                        <input
                          id="cs-rfq-quantity"
                          type="text"
                          required
                          className={`gmh-cs-input${rfqErrors.quantity ? ' is-invalid' : ''}`}
                          aria-invalid={rfqErrors.quantity ? 'true' : undefined}
                          placeholder="e.g., 5 MT, 200 m, 50 Nos"
                          value={rfqValues.quantity}
                          onChange={(e) =>
                            updateRfqField('quantity', e.target.value)
                          }
                        />
                        {rfqErrors.quantity && (
                          <span className="gmh-cs-field-err" role="alert">
                            {rfqErrors.quantity}
                          </span>
                        )}
                      </div>

                      <div className="gmh-cs-field">
                        <label
                          htmlFor="cs-rfq-dimensions"
                          className="gmh-cs-label"
                        >
                          Size / Thickness / Standard
                        </label>
                        <input
                          id="cs-rfq-dimensions"
                          type="text"
                          className="gmh-cs-input"
                          placeholder='e.g., 2" Sch 40S · ASTM A312'
                          value={rfqValues.dimensions}
                          onChange={(e) =>
                            updateRfqField('dimensions', e.target.value)
                          }
                        />
                      </div>

                      <div className="gmh-cs-field">
                        <label htmlFor="cs-rfq-location" className="gmh-cs-label">
                          Delivery Destination{' '}
                          <span className="gmh-cs-req">*</span>
                        </label>
                        <input
                          id="cs-rfq-location"
                          type="text"
                          required
                          className={`gmh-cs-input${rfqErrors.deliveryLocation ? ' is-invalid' : ''}`}
                          aria-invalid={
                            rfqErrors.deliveryLocation ? 'true' : undefined
                          }
                          placeholder="City, Country, or Port"
                          value={rfqValues.deliveryLocation}
                          onChange={(e) =>
                            updateRfqField('deliveryLocation', e.target.value)
                          }
                        />
                        {rfqErrors.deliveryLocation && (
                          <span className="gmh-cs-field-err" role="alert">
                            {rfqErrors.deliveryLocation}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="gmh-cs-form-grid gmh-cs-form-grid--2">
                      <div className="gmh-cs-field">
                        <label htmlFor="cs-rfq-name" className="gmh-cs-label">
                          Full Name <span className="gmh-cs-req">*</span>
                        </label>
                        <input
                          id="cs-rfq-name"
                          type="text"
                          required
                          autoComplete="name"
                          className={`gmh-cs-input${rfqErrors.fullName ? ' is-invalid' : ''}`}
                          aria-invalid={rfqErrors.fullName ? 'true' : undefined}
                          placeholder="Your name"
                          value={rfqValues.fullName}
                          onChange={(e) =>
                            updateRfqField('fullName', e.target.value)
                          }
                        />
                        {rfqErrors.fullName && (
                          <span className="gmh-cs-field-err" role="alert">
                            {rfqErrors.fullName}
                          </span>
                        )}
                      </div>

                      <div className="gmh-cs-field">
                        <label htmlFor="cs-rfq-company" className="gmh-cs-label">
                          Company Name <span className="gmh-cs-req">*</span>
                        </label>
                        <input
                          id="cs-rfq-company"
                          type="text"
                          required
                          autoComplete="organization"
                          className={`gmh-cs-input${rfqErrors.companyName ? ' is-invalid' : ''}`}
                          aria-invalid={
                            rfqErrors.companyName ? 'true' : undefined
                          }
                          placeholder="Your organisation"
                          value={rfqValues.companyName}
                          onChange={(e) =>
                            updateRfqField('companyName', e.target.value)
                          }
                        />
                        {rfqErrors.companyName && (
                          <span className="gmh-cs-field-err" role="alert">
                            {rfqErrors.companyName}
                          </span>
                        )}
                      </div>

                      <div className="gmh-cs-field">
                        <label htmlFor="cs-rfq-email" className="gmh-cs-label">
                          Business Email <span className="gmh-cs-req">*</span>
                        </label>
                        <input
                          id="cs-rfq-email"
                          type="email"
                          required
                          autoComplete="email"
                          className={`gmh-cs-input${rfqErrors.email ? ' is-invalid' : ''}`}
                          aria-invalid={rfqErrors.email ? 'true' : undefined}
                          placeholder="procurement@company.com"
                          value={rfqValues.email}
                          onChange={(e) =>
                            updateRfqField('email', e.target.value)
                          }
                        />
                        {rfqErrors.email && (
                          <span className="gmh-cs-field-err" role="alert">
                            {rfqErrors.email}
                          </span>
                        )}
                      </div>

                      <div className="gmh-cs-field">
                        <label htmlFor="cs-rfq-phone" className="gmh-cs-label">
                          Phone / WhatsApp <span className="gmh-cs-req">*</span>
                        </label>
                        <input
                          id="cs-rfq-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          className={`gmh-cs-input${rfqErrors.phone ? ' is-invalid' : ''}`}
                          aria-invalid={rfqErrors.phone ? 'true' : undefined}
                          placeholder="+91 98765 43210"
                          value={rfqValues.phone}
                          onChange={(e) =>
                            updateRfqField('phone', e.target.value)
                          }
                        />
                        {rfqErrors.phone && (
                          <span className="gmh-cs-field-err" role="alert">
                            {rfqErrors.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="gmh-cs-field">
                      <label htmlFor="cs-rfq-notes" className="gmh-cs-label">
                        Additional Technical Notes / MTC Requirements{' '}
                        <span className="gmh-cs-optional">(Optional)</span>
                      </label>
                      <textarea
                        id="cs-rfq-notes"
                        rows={2}
                        className="gmh-cs-textarea"
                        placeholder="Mill Test Certificates (EN 10204 3.1), surface finish, temper, export packing, or target dispatch timeline."
                        value={rfqValues.additionalRequirements}
                        onChange={(e) =>
                          updateRfqField(
                            'additionalRequirements',
                            e.target.value,
                          )
                        }
                      />
                    </div>

                    <div className="gmh-cs-form-actions">
                      <button
                        type="submit"
                        className="gmh-cs-btn gmh-cs-btn--gold"
                      >
                        <FileText size={16} aria-hidden="true" />
                        <span>Prepare Structured RFQ</span>
                      </button>
                      <button
                        type="button"
                        className="gmh-cs-btn gmh-cs-btn--outline"
                        onClick={handleResetRfq}
                      >
                        <RotateCcw size={15} aria-hidden="true" />
                        <span>Clear</span>
                      </button>
                    </div>
                  </form>

                  {/* Validated, Ready-to-Dispatch RFQ Box */}
                  {preparedPayload && (
                    <div
                      className="gmh-cs-rfq-ready"
                      role="region"
                      aria-label="Prepared RFQ dispatch options"
                    >
                      <div className="gmh-cs-rfq-ready__head">
                        <CheckCircle2 size={18} aria-hidden="true" />
                        <div>
                          <strong>
                            Structured RFQ Ready for Direct Dispatch
                          </strong>
                          <p>
                            Send directly via your email client or copy the
                            formatted summary below to paste into webmail.
                          </p>
                        </div>
                      </div>

                      <div className="gmh-cs-rfq-ready__actions">
                        <a
                          href={preparedMailtoHref}
                          className="gmh-cs-btn gmh-cs-btn--gold gmh-cs-btn--sm"
                        >
                          <Mail size={14} aria-hidden="true" />
                          <span>{`Open Email to ${site.contact.salesEmail}`}</span>
                        </a>
                        <button
                          type="button"
                          className="gmh-cs-btn gmh-cs-btn--navy gmh-cs-btn--sm"
                          onClick={() =>
                            handleCopy(
                              'rfq',
                              preparedSummaryText,
                              'Formatted RFQ summary copied to clipboard.',
                            )
                          }
                        >
                          {copiedKey === 'rfq' ? (
                            <>
                              <Check size={14} aria-hidden="true" />
                              <span>RFQ Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={14} aria-hidden="true" />
                              <span>Copy Formatted RFQ</span>
                            </>
                          )}
                        </button>
                      </div>

                      <pre className="gmh-cs-rfq-preview">
                        {preparedSummaryText}
                      </pre>
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT: Executive Navy Official Credentials & Registered Office */}
              <aside
                id="official-credentials"
                className="gmh-cs-credentials"
                aria-labelledby="gmh-cs-credentials-heading"
              >
                <div className="gmh-cs-credentials__edge" aria-hidden="true" />

                <div className="gmh-cs-credentials__inner">
                  <span className="gmh-cs-credentials__kicker">
                    Verified Corporate Profile
                  </span>
                  <h2
                    id="gmh-cs-credentials-heading"
                    className="gmh-cs-credentials__title"
                  >
                    Official Trade &amp; Registered Office Details
                  </h2>

                  <dl className="gmh-cs-credentials__list">
                    <div className="gmh-cs-credentials__row">
                      <dt>Registered Trade Name</dt>
                      <dd className="gmh-cs-credentials__strong">
                        {site.tradeName ?? site.brandName}
                      </dd>
                    </div>

                    <div className="gmh-cs-credentials__row">
                      <dt>GST Identification Number (GSTIN)</dt>
                      <dd className="gmh-cs-credentials__gst-row">
                        <span className="gmh-cs-mono gmh-cs-credentials__gold">
                          {site.contact.gstin}
                        </span>
                        <button
                          type="button"
                          className={`gmh-cs-dark-copy${copiedKey === 'gstin-card' ? ' is-copied' : ''}`}
                          onClick={() =>
                            handleCopy(
                              'gstin-card',
                              site.contact.gstin,
                              'GSTIN copied to clipboard.',
                            )
                          }
                          aria-label="Copy GSTIN from registered office card"
                        >
                          {copiedKey === 'gstin-card' ? (
                            <>
                              <Check size={12} aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </dd>
                    </div>

                    {site.contact.registeredOfficeAddress && (
                      <div className="gmh-cs-credentials__row">
                        <dt>
                          <Building2 size={13} aria-hidden="true" />
                          <span>Registered Office (Mumbai)</span>
                        </dt>
                        <dd>{site.contact.registeredOfficeAddress}</dd>
                      </div>
                    )}

                    <div className="gmh-cs-credentials__row">
                      <dt>Direct Sales &amp; Export Desk</dt>
                      <dd className="gmh-cs-credentials__links">
                        <a href={rfqMailto}>{site.contact.salesEmail}</a>
                        <a
                          href={site.contact.phoneHref}
                          className="gmh-cs-mono"
                        >
                          {site.contact.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </dl>

                  <div className="gmh-cs-pillars">
                    <div className="gmh-cs-pillars__head">
                      <ShieldCheck size={15} aria-hidden="true" />
                      <span>Commercial Supply Model</span>
                    </div>
                    <ul className="gmh-cs-pillars__list">
                      {companyAboutData.supplyApproachPillars.map((pillar) => (
                        <li key={pillar.id}>
                          <strong>{pillar.title}:</strong> {pillar.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ================================================================
            BAND 4: PRE-LAUNCH TRADE DESK QUICK ANSWERS (AEO FAQ)
            ================================================================ */}
        <section
          id="pre-launch-faqs"
          className="gmh-cs-section gmh-cs-section--subtle gmh-cs-section--faq"
          aria-labelledby="gmh-cs-faq-heading"
        >
          <div className="gmh-cs-container">
            <div className="gmh-cs-section-head">
              <div>
                <span className="gmh-cs-section-eyebrow">
                  Quick Answers · Pre-Launch Trade Desk
                </span>
                <h2 id="gmh-cs-faq-heading" className="gmh-cs-section-title">
                  Frequently Asked Questions About Global Metal Hub
                </h2>
              </div>
            </div>

            <div className="gmh-cs-faq-grid">
              {COMING_SOON_FAQS.map((faq) => (
                <details key={faq.id} className="gmh-cs-faq-item" open>
                  <summary className="gmh-cs-faq-q">{faq.question}</summary>
                  <p className="gmh-cs-faq-a">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Executive Corporate Navy Footer — Mirrors Main SiteFooter */}
      <footer className="gmh-cs-footer">
        <div className="gmh-cs-footer__inner">
          <span className="gmh-cs-footer__left">
            &copy; <span suppressHydrationWarning>{copyrightYear}</span>{' '}
            {site.brandName}. All rights reserved.
          </span>
          <span className="gmh-cs-footer__right">
            <strong>{site.shortName}</strong>
            {` · Industrial Metals Supplier, Stockist & Exporter · GSTIN ${site.contact.gstin}`}
          </span>
        </div>
      </footer>
    </div>
  )
}
