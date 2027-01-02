/**
 * Global Metal Hub — Interactive Product Photography & Technical Drawing Gallery
 *
 * Features:
 * - Clean main product photograph stage with explicit aspect ratio & zero CLS
 * - Thumbnail switcher across product studio angle, material surface, close-up detail,
 *   and clearly distinguished engineering dimensional schematic
 * - Responsive mobile-friendly controls & SSR-safe markup
 */

import { ChevronLeft, ChevronRight, Compass } from 'lucide-react'
import { useCallback, useState } from 'react'
import type { ProductGallerySlide } from '../../lib/catalog/media.ts'
import { CalculatorSchematic } from '../calculators/CalculatorSchematic.tsx'

export interface ProductMediaGalleryProps {
  slides: readonly ProductGallerySlide[]
  ariaLabel: string
  specTag?: string
  priority?: boolean
}

export function ProductMediaGallery({
  slides,
  ariaLabel,
  specTag,
  priority = true,
}: ProductMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  const safeIndex = activeIndex < slides.length ? activeIndex : 0
  const activeSlide = slides[safeIndex]

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }, [slides.length])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length)
  }, [slides.length])

  if (!activeSlide) return null

  return (
    <div className="gmh-gallery" role="region" aria-label={ariaLabel}>
      <div className="gmh-gallery__stage">
        {activeSlide.kind === 'photo' && activeSlide.src ? (
          <img
            src={activeSlide.src}
            alt={activeSlide.alt}
            width={activeSlide.width ?? 1000}
            height={activeSlide.height ?? 750}
            className="gmh-gallery__img"
            fetchPriority={priority && safeIndex === 0 ? 'high' : 'auto'}
            loading={priority && safeIndex === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
        ) : activeSlide.schematicId ? (
          <div className="gmh-gallery__schematic-stage">
            <div className="gmh-gallery__schematic-inner">
              <CalculatorSchematic calculatorId={activeSlide.schematicId} />
            </div>
            <p className="gmh-gallery__schematic-note">
              Indicative dimensional reference drawing — verify exact sizes and
              tolerances against governing ASTM / ASME / EN standards.
            </p>
          </div>
        ) : null}

        <span
          className={`gmh-gallery__tag${activeSlide.kind === 'schematic' ? ' is-drawing' : ''}`}
        >
          {activeSlide.badge}
        </span>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              className="gmh-gallery__nav gmh-gallery__nav--prev"
              aria-label="Previous product visual"
              onClick={goPrev}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="gmh-gallery__nav gmh-gallery__nav--next"
              aria-label="Next product visual"
              onClick={goNext}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="gmh-gallery__caption">
        <span className="gmh-gallery__caption-text">{activeSlide.caption}</span>
        {specTag && <span className="gmh-gallery__spec-tag">{specTag}</span>}
      </div>

      {slides.length > 1 && (
        <div
          className="gmh-gallery__thumbs"
          role="tablist"
          aria-label="Select product view"
        >
          {slides.map((slide, idx) => {
            const isSelected = idx === safeIndex
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`gmh-gallery__thumb${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                {slide.kind === 'photo' && slide.src ? (
                  <img
                    src={slide.src}
                    alt=""
                    width={160}
                    height={120}
                    className="gmh-gallery__thumb-img"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span
                    className="gmh-gallery__thumb-drawing"
                    aria-hidden="true"
                  >
                    <Compass size={18} />
                  </span>
                )}
                <span className="gmh-gallery__thumb-label">{slide.label}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
