import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import '../App.css'
import { getSiteConfig } from '../lib/catalog/queries.ts'

interface CountdownState {
  days: number
  hours: number
  minutes: number
  seconds: number
  progressPct: number
  isLaunched: boolean
}

const CORE_MATERIALS = [
  'Stainless & Duplex Steel',
  'Carbon & Alloy Steel',
  'Aluminium',
  'Copper & Brass',
  'Nickel Alloys & Titanium',
  'Pipes · Plates · Bars · Flanges',
] as const

function getTargetLaunchDate(): Date {
  const now = new Date()
  const year = now.getFullYear()
  const thisJanFirst = new Date(year, 0, 1, 0, 0, 0, 0)

  if (now.getTime() >= thisJanFirst.getTime()) {
    return new Date(year + 1, 0, 1, 0, 0, 0, 0)
  }

  return thisJanFirst
}

function getCountdownState(targetDate: Date): CountdownState {
  const nowMs = Date.now()
  const targetMs = targetDate.getTime()
  const diffMs = targetMs - nowMs

  const cycleStartMs = new Date(
    targetDate.getFullYear() - 1,
    0,
    1,
    0,
    0,
    0,
    0,
  ).getTime()
  const totalCycleMs = Math.max(targetMs - cycleStartMs, 1)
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

export function ComingSoonPage() {
  const site = getSiteConfig()
  const [{ launchDate, currentYear }] = useState(() => {
    const now = new Date()
    return {
      launchDate: getTargetLaunchDate(),
      currentYear: now.getFullYear(),
    }
  })
  const launchYear = launchDate.getFullYear()

  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getCountdownState(launchDate),
  )
  const [gstinCopied, setGstinCopied] = useState(false)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCountdown(getCountdownState(launchDate))
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [launchDate])

  useEffect(() => {
    if (!gstinCopied) return
    const timeoutId = window.setTimeout(() => setGstinCopied(false), 2000)
    return () => window.clearTimeout(timeoutId)
  }, [gstinCopied])

  const handleCopyGstin = async () => {
    try {
      await navigator.clipboard.writeText(site.contact.gstin)
      setGstinCopied(true)
    } catch {
      setGstinCopied(false)
    }
  }

  const secondsSweepPct = ((60 - countdown.seconds) / 60) * 100
  const rfqMailto = `mailto:${site.contact.salesEmail}?subject=${encodeURIComponent(
    'Trade Enquiry — Global Metal Hub',
  )}`

  return (
    <div className="gmh-cs-shell">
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
              GSTIN: <strong className="gmh-cs-mono">{site.contact.gstin}</strong>
            </span>
            <span className="gmh-cs-utility__sep" aria-hidden="true" />
            <span className="gmh-cs-status-pill">
              <span className="gmh-cs-status-dot" aria-hidden="true" />
              Pre-Launch · 01 Jan {launchYear}
            </span>
          </div>
        </div>
      </div>

      {/* Clean White Executive Brand Header */}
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

          <div className="gmh-cs-header__right">
            <span className="gmh-cs-launch-badge">
              Launching <strong>Jan 1, {launchYear}</strong>
            </span>
            <a href={rfqMailto} className="gmh-cs-btn gmh-cs-btn--gold gmh-cs-btn--sm">
              <Mail size={14} aria-hidden="true" />
              <span>Trade Enquiry</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Split Architectural Stage */}
      <main id="main-content" className="gmh-cs-stage">
        {/* LEFT ZONE — Clean White / Light Grey Executive Brand Showcase */}
        <section className="gmh-cs-editorial" aria-labelledby="gmh-hero-title">
          <div className="gmh-cs-editorial__inner">
            <div className="gmh-cs-eyebrow">
              <span className="gmh-cs-eyebrow__diamond" aria-hidden="true" />
              <span>International B2B Metals Trading Portal</span>
            </div>

            <div className="gmh-cs-hero-lockup">
              <img
                src={site.schemaLogoPath ?? site.logoPath}
                alt={`${site.brandName} Emblem`}
                className="gmh-cs-emblem"
                width={512}
                height={357}
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <h1 id="gmh-hero-title" className="gmh-cs-headline">
              Our Website is Coming Soon
              <span className="gmh-cs-headline__dot">.</span>
            </h1>

            <p className="gmh-cs-lead">
              Launching <strong>January 1, {launchYear}</strong>. Global Metal
              Hub is preparing our digital industrial metals catalogue and
              technical specifications portal. Our sales and export desk is open
              now for direct quotations and supply requirements.
            </p>

            {/* Direct Commercial Contact CTAs (Gold Primary + Navy Secondary) */}
            <div className="gmh-cs-actions">
              <a href={rfqMailto} className="gmh-cs-btn gmh-cs-btn--gold">
                <Mail size={16} aria-hidden="true" />
                <span>Email Sales Desk</span>
              </a>
              <a
                href={site.contact.phoneHref}
                className="gmh-cs-btn gmh-cs-btn--navy"
              >
                <Phone size={16} aria-hidden="true" />
                <span>Call {site.contact.phoneDisplay}</span>
              </a>
            </div>

            {/* Industrial Supply Scope Strip */}
            <div
              className="gmh-cs-scope"
              aria-label="Core industrial metal categories"
            >
              <span className="gmh-cs-scope__label">
                Core Supply Programme
              </span>
              <ul className="gmh-cs-scope__list">
                {CORE_MATERIALS.map((item) => (
                  <li key={item} className="gmh-cs-scope__chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* RIGHT ZONE — Warm Champagne Gold Bay + Navy Launch Monolith + Verified Credentials */}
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
                  strokeOpacity="0.2"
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
              strokeOpacity="0.2"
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
              <span className="gmh-cs-corner gmh-cs-corner--tl" aria-hidden="true" />
              <span className="gmh-cs-corner gmh-cs-corner--tr" aria-hidden="true" />
              <span className="gmh-cs-corner gmh-cs-corner--bl" aria-hidden="true" />
              <span className="gmh-cs-corner gmh-cs-corner--br" aria-hidden="true" />

              <div className="gmh-cs-monolith">
                <div className="gmh-cs-monolith__edge" aria-hidden="true" />

                <div className="gmh-cs-monolith__head">
                  <div>
                    <span className="gmh-cs-monolith__kicker">
                      Official Portal Launch
                    </span>
                    <h2 className="gmh-cs-monolith__date">
                      <span>JANUARY 1</span>, {launchYear}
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
                    <span>Target · 01.01.{launchYear} · 00:00</span>
                    <span
                      className="gmh-cs-progress-pct"
                      suppressHydrationWarning
                    >
                      {countdown.progressPct.toFixed(1)}%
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

            {/* Verified Trade Desk & GSTIN Credentials Card */}
            <div
              className="gmh-cs-card"
              aria-label="Verified Global Metal Hub trade desk details"
            >
              <div className="gmh-cs-card__bar" aria-hidden="true" />

              <div className="gmh-cs-card__grid">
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

                <a href={site.contact.phoneHref} className="gmh-cs-card__link">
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
              </div>

              <div className="gmh-cs-card__location">
                <MapPin size={14} aria-hidden="true" />
                <span>
                  {site.contact.headquartersLocation} · Registered Export &amp;
                  Domestic Metal Supply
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
                  className={`gmh-cs-copy${gstinCopied ? ' is-copied' : ''}`}
                  onClick={handleCopyGstin}
                  aria-label="Copy GSTIN number"
                >
                  {gstinCopied ? (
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
      </main>

      {/* Executive Corporate Navy Footer — Mirrors Main SiteFooter */}
      <footer className="gmh-cs-footer">
        <div className="gmh-cs-footer__inner">
          <span className="gmh-cs-footer__left">
            &copy; {currentYear} {site.brandName}. All rights reserved.
          </span>
          <span className="gmh-cs-footer__right">
            <strong>{site.shortName}</strong> · Industrial Metals Supplier,
            Stockist &amp; Exporter
          </span>
        </div>
      </footer>
    </div>
  )
}
