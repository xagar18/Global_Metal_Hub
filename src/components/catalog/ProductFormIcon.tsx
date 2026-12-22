/**
 * Global Metal Hub — Precision Technical Cross-Section Icons for Product Forms
 * Crisp monochrome industrial engineering silhouettes (Navy / Silver / Gold).
 */

export interface ProductFormIconProps {
  productTypeId: string
  className?: string
}

export function ProductFormIcon({
  productTypeId,
  className,
}: ProductFormIconProps) {
  switch (productTypeId) {
    case 'pipe':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="12" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="18" cy="18" r="7.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M18 6v4.8M18 25.2V30" stroke="#D4A017" strokeWidth="1.5" />
        </svg>
      )
    case 'tube':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="13" cy="14" r="6" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="13" cy="14" r="3.4" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="24" cy="14" r="6" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="24" cy="14" r="3.4" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="18.5" cy="23.5" r="6" stroke="#D4A017" strokeWidth="1.8" />
          <circle cx="18.5" cy="23.5" r="3.4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )
    case 'plate':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M5 14 18 8l13 6-13 6-13-6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M5 14v5l13 6 13-6v-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M5 23l13 6 13-6" stroke="#D4A017" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      )
    case 'sheet':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M5 13 18 7l13 6-13 6-13-6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M5 18.5 18 24.5l13-6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M5 24 18 30l13-6" stroke="#D4A017" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      )
    case 'coil':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="18" r="10.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="16" cy="18" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="16" cy="18" r="2.8" stroke="#D4A017" strokeWidth="1.8" />
          <path d="M16 28.5h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'round-bar':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="11" stroke="currentColor" strokeWidth="2.2" />
          <path d="M11 25 25 11M14 27.5 27.5 14M8.5 22 22 8.5" stroke="#A7A9AC" strokeWidth="1.4" />
          <circle cx="18" cy="18" r="2.2" fill="#D4A017" />
        </svg>
      )
    case 'flat-bar':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="13" width="26" height="10" rx="1" stroke="currentColor" strokeWidth="2.2" />
          <path d="M5 18h26" stroke="#D4A017" strokeWidth="1.5" />
        </svg>
      )
    case 'square-bar':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="20" height="20" rx="1" stroke="currentColor" strokeWidth="2.2" />
          <path d="M8 28 28 8" stroke="#D4A017" strokeWidth="1.5" />
          <path d="M8 18 18 8M18 28 28 18" stroke="#A7A9AC" strokeWidth="1.4" />
        </svg>
      )
    case 'hex-bar':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <polygon points="18,6 28.5,12 28.5,24 18,30 7.5,24 7.5,12" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="18,11.5 23.5,14.8 23.5,21.2 18,24.5 12.5,21.2 12.5,14.8" stroke="#D4A017" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
    case 'wire':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <ellipse cx="18" cy="18" rx="11" ry="8" stroke="currentColor" strokeWidth="1.8" />
          <ellipse cx="18" cy="18" rx="8" ry="11" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7 26c4-3 18-3 22-16" stroke="#D4A017" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'fittings':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M9 28V16a7 7 0 0 1 7-7h11" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M16 28V18a2 2 0 0 1 2-2h9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M7 28h11M27 7v11" stroke="#D4A017" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'flanges':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="12" stroke="currentColor" strokeWidth="2" />
          <circle cx="18" cy="18" r="5.2" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18" cy="9.5" r="1.4" fill="#D4A017" />
          <circle cx="18" cy="26.5" r="1.4" fill="#D4A017" />
          <circle cx="9.5" cy="18" r="1.4" fill="#D4A017" />
          <circle cx="26.5" cy="18" r="1.4" fill="#D4A017" />
        </svg>
      )
    case 'circle':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="11.5" stroke="currentColor" strokeWidth="2.2" />
          <path d="M10 18h16M18 10v16" stroke="#D4A017" strokeWidth="1.4" strokeDasharray="3 3" />
        </svg>
      )
    case 'ring':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="12" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="18" cy="18" r="6.5" stroke="#D4A017" strokeWidth="2" />
        </svg>
      )
    case 'structural-sections':
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M9 8h18v4h-7v12h7v4H9v-4h7V12H9V8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 12v12" stroke="#D4A017" strokeWidth="1.6" />
        </svg>
      )
  }
}
