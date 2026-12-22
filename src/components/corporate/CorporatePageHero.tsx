import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import type { BreadcrumbItem } from '../../types/navigation.ts'
import { Breadcrumbs } from '../catalog/Breadcrumbs.tsx'

export interface CorporateHeroFact {
  label: string
  value: string
}

export interface CorporatePageHeroProps {
  breadcrumbs: readonly BreadcrumbItem[]
  eyebrow: string
  title: string
  lead: string
  badge?: string
  primaryCta?: {
    label: string
    to: string
    variant?: 'primary' | 'accent'
  }
  secondaryCta?: {
    label: string
    to: string
  }
  visual?: {
    src: string
    alt: string
    captionLeft: string
    captionRight: string
    width?: number
    height?: number
  }
  facts?: readonly CorporateHeroFact[]
}

export function CorporatePageHero({
  breadcrumbs,
  eyebrow,
  title,
  lead,
  badge,
  primaryCta,
  secondaryCta,
  visual,
  facts,
}: CorporatePageHeroProps) {
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <header className="gmh-mat-hero">
        <div className="gmh-container gmh-container--wide gmh-stack gmh-stack--lg">
          <div className={visual ? 'gmh-mat-hero__grid' : undefined}>
            <div className="gmh-page-hero__top">
              <div className="gmh-cluster">
                <span className="gmh-eyebrow">{eyebrow}</span>
                {badge && (
                  <span className="gmh-badge gmh-badge--gold">{badge}</span>
                )}
              </div>

              <h1 className="gmh-h1">{title}</h1>
              <p className="gmh-text-lead">{lead}</p>

              {(primaryCta || secondaryCta) && (
                <div className="gmh-page-hero__actions">
                  {primaryCta && (
                    <Link
                      to={primaryCta.to}
                      className={`gmh-btn ${
                        primaryCta.variant === 'accent'
                          ? 'gmh-btn--accent'
                          : 'gmh-btn--primary'
                      } gmh-btn--lg`}
                    >
                      <span>{primaryCta.label}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                  {secondaryCta && (
                    <Link
                      to={secondaryCta.to}
                      className="gmh-btn gmh-btn--secondary gmh-btn--lg"
                    >
                      {secondaryCta.label}
                    </Link>
                  )}
                </div>
              )}
            </div>

            {visual && (
              <figure className="gmh-mat-hero__visual">
                <img
                  src={visual.src}
                  alt={visual.alt}
                  className="gmh-mat-hero__img"
                  width={visual.width ?? 800}
                  height={visual.height ?? 540}
                  fetchPriority="high"
                  decoding="async"
                />
                <figcaption className="gmh-mat-hero__caption">
                  <span>{visual.captionLeft}</span>
                  <span className="gmh-code-spec">{visual.captionRight}</span>
                </figcaption>
              </figure>
            )}
          </div>

          {facts && facts.length > 0 && (
            <div className="gmh-facts-bar" aria-label={`${title} overview`}>
              {facts.map((fact) => (
                <div key={fact.label} className="gmh-facts-bar__item">
                  <span className="gmh-facts-bar__label">{fact.label}</span>
                  <span className="gmh-facts-bar__value">{fact.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>
    </>
  )
}
