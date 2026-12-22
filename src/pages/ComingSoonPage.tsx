import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import '../App.css'
import { getSiteConfig } from '../lib/catalog/queries.ts'

export interface ComingSoonPageProps {
  onAccessMainWebsite?: () => void
}

interface CountdownState {
  days: number
  hours: number
  minutes: number
  seconds: number
  progressPct: number
  isLaunched: boolean
}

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

export function ComingSoonPage({ onAccessMainWebsite }: ComingSoonPageProps) {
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

  return (
    <div className="gmh-shell">
      <div className="gmh-top-rail" aria-hidden="true" />

      <header className="gmh-masthead">
        <div className="gmh-masthead-left">
          <span className="gmh-masthead-mark" aria-hidden="true" />
          <span className="gmh-masthead-code">GMH</span>
          <span className="gmh-masthead-sep" aria-hidden="true">
            /
          </span>
          <span className="gmh-masthead-sub">Global Trading Portal</span>
        </div>

        <div className="gmh-masthead-right">
          <span className="gmh-status-tag">
            <span className="gmh-status-indicator" aria-hidden="true" />
            Pre-Launch
          </span>
          <span className="gmh-masthead-divider" aria-hidden="true" />
          <span className="gmh-launch-chip">
            Launch <span>01 Jan {launchYear}</span>
          </span>
        </div>
      </header>

      <main id="main-content" className="gmh-stage">
        {/* LEFT ZONE — Clean Luxury Brand Showcase & Direct Contact */}
        <section className="gmh-editorial" aria-labelledby="gmh-hero-title">
          <div className="gmh-brand-showcase">
            <div className="gmh-logo-lockup">
              <div className="gmh-logo-wrap">
                <img
                  src={site.schemaLogoPath ?? site.logoPath}
                  alt={`${site.brandName} Emblem`}
                  className="gmh-logo-img"
                  width={512}
                  height={357}
                  decoding="async"
                />
              </div>
              <div className="gmh-wordmark">
                <span className="gmh-wordmark-main">
                  <span className="gmh-word-navy">GLOBAL</span>{' '}
                  <span className="gmh-word-gold">METAL</span>{' '}
                  <span className="gmh-word-silver">HUB</span>
                </span>
                <span className="gmh-wordmark-sub">
                  <span className="gmh-wordmark-rule" aria-hidden="true" />
                  <span>METAL TRADING &amp; SUPPLY</span>
                  <span className="gmh-wordmark-rule" aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="gmh-statement">
              <h1 id="gmh-hero-title" className="gmh-headline">
                Our Website is Coming Soon
                <span className="gmh-headline-gold">.</span>
              </h1>
              <p className="gmh-description">
                Launching <strong>January 1, {launchYear}</strong>. For quotes,
                supply requirements, and trade inquiries, connect with our sales
                desk directly.
              </p>
            </div>

            <div className="gmh-access-actions">
              <Link
                to="/"
                className="gmh-enter-btn"
                onClick={onAccessMainWebsite}
              >
                <span>Access Main Website</span>
                <ArrowRight
                  size={16}
                  className="gmh-enter-btn__icon"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div
              className="gmh-contact-block"
              aria-label="Direct trade contact details"
            >
              <div className="gmh-contact-card">
                <div className="gmh-contact-top-bar" aria-hidden="true" />

                <div className="gmh-contact-grid">
                  <a
                    href={`mailto:${site.contact.salesEmail}`}
                    className="gmh-contact-link"
                  >
                    <span className="gmh-contact-icon" aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <span className="gmh-contact-meta">
                      <span className="gmh-contact-label">Sales Email</span>
                      <span className="gmh-contact-value">
                        {site.contact.salesEmail}
                      </span>
                    </span>
                  </a>

                  <a
                    href={site.contact.phoneHref}
                    className="gmh-contact-link"
                  >
                    <span className="gmh-contact-icon" aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <span className="gmh-contact-meta">
                      <span className="gmh-contact-label">Contact</span>
                      <span className="gmh-contact-value gmh-contact-value--mono">
                        {site.contact.phoneDisplay}
                      </span>
                    </span>
                  </a>
                </div>

                <div className="gmh-gstin-row">
                  <div className="gmh-gstin-info">
                    <span className="gmh-gstin-badge">GSTIN</span>
                    <span className="gmh-gstin-value">
                      {site.contact.gstin}
                    </span>
                  </div>

                  <button
                    type="button"
                    className={`gmh-copy-btn ${gstinCopied ? 'is-copied' : ''}`}
                    onClick={handleCopyGstin}
                    aria-label="Copy GSTIN number"
                  >
                    {gstinCopied ? (
                      <>
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect x="9" y="9" width="13" height="13" rx="2" />
                          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                        </svg>
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT ZONE — Light Grey Architectural Bay + Primary Navy Monolith */}
        <section
          className="gmh-countdown-stage"
          aria-label={`Launch countdown to January 1, ${launchYear}`}
        >
          <svg
            className="gmh-blueprint-svg"
            viewBox="0 0 640 800"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="gmh-grid"
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 48 0 L 0 0 0 48"
                  fill="none"
                  stroke="#A7A9AC"
                  strokeOpacity="0.14"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#gmh-grid)" />
            <circle
              cx="560"
              cy="120"
              r="210"
              fill="none"
              stroke="#A7A9AC"
              strokeOpacity="0.24"
              strokeWidth="1"
            />
            <circle
              cx="560"
              cy="120"
              r="148"
              fill="none"
              stroke="#A7A9AC"
              strokeOpacity="0.16"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
            <line
              x1="50"
              y1="770"
              x2="625"
              y2="155"
              stroke="#D4A017"
              strokeOpacity="0.24"
              strokeWidth="1.5"
            />
          </svg>

          <div className="gmh-monolith-wrap">
            <div className="gmh-monolith-frame">
              <span className="gmh-corner gmh-corner--tl" aria-hidden="true" />
              <span className="gmh-corner gmh-corner--tr" aria-hidden="true" />
              <span className="gmh-corner gmh-corner--bl" aria-hidden="true" />
              <span className="gmh-corner gmh-corner--br" aria-hidden="true" />

              <div className="gmh-monolith">
                <div className="gmh-monolith-edge" aria-hidden="true" />

                <div className="gmh-monolith-head">
                  <div>
                    <span className="gmh-monolith-kicker">
                      Official Launch Date
                    </span>
                    <h2 className="gmh-monolith-date">
                      <span>JANUARY 1</span>, {launchYear}
                    </h2>
                  </div>

                  <span className="gmh-live-pill">
                    <span className="gmh-live-dot" aria-hidden="true" />
                    LIVE
                  </span>
                </div>

                {countdown.isLaunched ? (
                  <div className="gmh-launched-state">
                    <h3>Now Live</h3>
                    <p>Global Metal Hub has officially launched.</p>
                  </div>
                ) : (
                  <div className="gmh-chrono-grid">
                    <div className="gmh-chrono-cell">
                      <div className="gmh-chrono-top">
                        <span className="gmh-chrono-unit">Days</span>
                        <span className="gmh-chrono-index">01</span>
                      </div>
                      <span
                        className="gmh-chrono-value"
                        suppressHydrationWarning
                      >
                        {padTwo(countdown.days)}
                      </span>
                    </div>

                    <div className="gmh-chrono-cell">
                      <div className="gmh-chrono-top">
                        <span className="gmh-chrono-unit">Hours</span>
                        <span className="gmh-chrono-index">02</span>
                      </div>
                      <span
                        className="gmh-chrono-value"
                        suppressHydrationWarning
                      >
                        {padTwo(countdown.hours)}
                      </span>
                    </div>

                    <div className="gmh-chrono-cell">
                      <div className="gmh-chrono-top">
                        <span className="gmh-chrono-unit">Minutes</span>
                        <span className="gmh-chrono-index">03</span>
                      </div>
                      <span
                        className="gmh-chrono-value"
                        suppressHydrationWarning
                      >
                        {padTwo(countdown.minutes)}
                      </span>
                    </div>

                    <div className="gmh-chrono-cell gmh-chrono-cell--seconds">
                      <div className="gmh-chrono-top">
                        <span className="gmh-chrono-unit">Seconds</span>
                        <span className="gmh-chrono-index">04</span>
                      </div>
                      <span
                        className="gmh-chrono-value"
                        suppressHydrationWarning
                      >
                        {padTwo(countdown.seconds)}
                      </span>
                      <div className="gmh-seconds-track" aria-hidden="true">
                        <div
                          className="gmh-seconds-fill"
                          style={{ width: `${secondsSweepPct}%` }}
                          suppressHydrationWarning
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="gmh-monolith-foot">
                  <div className="gmh-progress-meta">
                    <span>Target · 01.01.{launchYear} · 00:00</span>
                    <span
                      className="gmh-progress-pct"
                      suppressHydrationWarning
                    >
                      {countdown.progressPct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="gmh-progress-track" aria-hidden="true">
                    <div
                      className="gmh-progress-bar"
                      style={{ width: `${countdown.progressPct}%` }}
                      suppressHydrationWarning
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="gmh-spec-row">
              <div className="gmh-spec-item">
                <span className="gmh-spec-key">Division</span>
                <span className="gmh-spec-val">Metal Trading &amp; Supply</span>
              </div>
              <div className="gmh-spec-item">
                <span className="gmh-spec-key">Go-Live Date</span>
                <span className="gmh-spec-val">January 1, {launchYear}</span>
              </div>
              <div className="gmh-spec-item">
                <span className="gmh-spec-key">Direct Inquiries</span>
                <span className="gmh-spec-val">Active Now</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="gmh-footer">
        <span className="gmh-footer-left">
          &copy; {currentYear} Global Metal Hub. All rights reserved.
        </span>
        <span className="gmh-footer-right">
          <strong>GMH</strong> · Precision Metal Trading &amp; Supply
        </span>
      </footer>
    </div>
  )
}
