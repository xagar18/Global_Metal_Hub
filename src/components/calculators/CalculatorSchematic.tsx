/**
 * Global Metal Hub — Precision Labeled Engineering Cross-Section Schematics
 * Crisp monochrome industrial line drawings using official Navy / Gold / Silver
 * palette so engineers can immediately verify which dimension each input refers to.
 */

import type { CalculatorId } from '../../types/calculator.ts'

export interface CalculatorSchematicProps {
  calculatorId: CalculatorId
  variant?: string
}

export function CalculatorSchematic({
  calculatorId,
  variant,
}: CalculatorSchematicProps) {
  const renderSvg = () => {
    switch (calculatorId) {
      case 'pipe':
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <circle cx="88" cy="60" r="44" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.5" />
            <circle cx="88" cy="60" r="29" fill="#ffffff" stroke="#14171c" strokeWidth="1.8" />
            <line x1="36" y1="60" x2="140" y2="60" stroke="#A7A9AC" strokeWidth="1" strokeDasharray="4 3" />
            {/* OD Callout */}
            <line x1="44" y1="14" x2="132" y2="14" stroke="#c99a2e" strokeWidth="1.8" />
            <line x1="44" y1="10" x2="44" y2="54" stroke="#c99a2e" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="132" y1="10" x2="132" y2="54" stroke="#c99a2e" strokeWidth="1" strokeDasharray="2 2" />
            <text x="88" y="11" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">OD</text>
            {/* WT Callout */}
            <line x1="117" y1="60" x2="132" y2="60" stroke="#c99a2e" strokeWidth="2.4" />
            <line x1="132" y1="60" x2="156" y2="44" stroke="#c99a2e" strokeWidth="1.4" />
            <text x="160" y="47" fill="#14171c" fontSize="11" fontWeight="700">WT</text>
            {/* ID Label */}
            <text x="88" y="64" textAnchor="middle" fill="#4b5563" fontSize="10" fontWeight="600">ID</text>
            <text x="160" y="88" fill="#4b5563" fontSize="10">L = Length</text>
          </svg>
        )

      case 'tube':
        if (variant === 'square') {
          return (
            <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
              <rect x="48" y="20" width="80" height="80" rx="4" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.5" />
              <rect x="62" y="34" width="52" height="52" rx="2" fill="#ffffff" stroke="#14171c" strokeWidth="1.8" />
              <line x1="48" y1="12" x2="128" y2="12" stroke="#c99a2e" strokeWidth="1.8" />
              <text x="88" y="9" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">Side A</text>
              <line x1="114" y1="60" x2="128" y2="60" stroke="#c99a2e" strokeWidth="2.5" />
              <line x1="128" y1="60" x2="152" y2="48" stroke="#c99a2e" strokeWidth="1.3" />
              <text x="156" y="51" fill="#14171c" fontSize="11" fontWeight="700">WT</text>
              <text x="156" y="86" fill="#4b5563" fontSize="10">A × A hollow</text>
            </svg>
          )
        }
        if (variant === 'rectangular') {
          return (
            <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
              <rect x="34" y="28" width="112" height="64" rx="4" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.5" />
              <rect x="47" y="41" width="86" height="38" rx="2" fill="#ffffff" stroke="#14171c" strokeWidth="1.8" />
              <line x1="34" y1="16" x2="146" y2="16" stroke="#c99a2e" strokeWidth="1.8" />
              <text x="90" y="13" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">Width W</text>
              <line x1="158" y1="28" x2="158" y2="92" stroke="#c99a2e" strokeWidth="1.8" />
              <text x="166" y="64" fill="#14171c" fontSize="11" fontWeight="700">H</text>
              <text x="90" y="64" textAnchor="middle" fill="#4b5563" fontSize="10" fontWeight="600">WT wall</text>
            </svg>
          )
        }
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <circle cx="88" cy="60" r="42" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.5" />
            <circle cx="88" cy="60" r="32" fill="#ffffff" stroke="#14171c" strokeWidth="1.6" />
            <line x1="46" y1="13" x2="130" y2="13" stroke="#c99a2e" strokeWidth="1.8" />
            <text x="88" y="10" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">Tube OD</text>
            <line x1="120" y1="60" x2="130" y2="60" stroke="#c99a2e" strokeWidth="2.4" />
            <line x1="130" y1="60" x2="152" y2="48" stroke="#c99a2e" strokeWidth="1.4" />
            <text x="156" y="51" fill="#14171c" fontSize="11" fontWeight="700">WT / BWG</text>
            <text x="88" y="64" textAnchor="middle" fill="#4b5563" fontSize="10">ID</text>
          </svg>
        )

      case 'sheet':
      case 'plate':
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <polygon points="34,54 114,26 190,48 110,76" fill="#f2f0eb" stroke="#14171c" strokeWidth="2" strokeLinejoin="round" />
            <polygon
              points={calculatorId === 'plate' ? '34,54 110,76 110,94 34,72' : '34,54 110,76 110,83 34,61'}
              fill="#d6dae0"
              stroke="#14171c"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points={calculatorId === 'plate' ? '110,76 190,48 190,66 110,94' : '110,76 190,48 190,55 110,83'}
              fill="#faf6ec"
              stroke="#14171c"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <text x="68" y="34" fill="#14171c" fontSize="11" fontWeight="700">Length L</text>
            <text x="155" y="33" fill="#14171c" fontSize="11" fontWeight="700">Width W</text>
            <line x1="20" y1="54" x2="20" y2={calculatorId === 'plate' ? '72' : '64'} stroke="#c99a2e" strokeWidth="2.4" />
            <text x="10" y="69" fill="#14171c" fontSize="11" fontWeight="700">T</text>
          </svg>
        )

      case 'coil':
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <circle cx="80" cy="60" r="44" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.4" />
            <circle cx="80" cy="60" r="34" stroke="#A7A9AC" strokeWidth="1.2" />
            <circle cx="80" cy="60" r="24" stroke="#A7A9AC" strokeWidth="1.2" />
            <circle cx="80" cy="60" r="16" fill="#ffffff" stroke="#c99a2e" strokeWidth="2.2" />
            <line x1="80" y1="104" x2="188" y2="104" stroke="#14171c" strokeWidth="2.5" />
            <text x="80" y="64" textAnchor="middle" fill="#14171c" fontSize="10" fontWeight="700">ID</text>
            <line x1="36" y1="12" x2="124" y2="12" stroke="#c99a2e" strokeWidth="1.8" />
            <text x="80" y="10" textAnchor="middle" fill="#14171c" fontSize="10" fontWeight="700">Coil OD</text>
            <text x="140" y="48" fill="#14171c" fontSize="10" fontWeight="700">W = Width</text>
            <text x="140" y="66" fill="#14171c" fontSize="10" fontWeight="700">t = Thick.</text>
            <text x="140" y="96" fill="#4b5563" fontSize="10">Strip Length L →</text>
          </svg>
        )

      case 'round-bar':
      case 'wire':
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <circle cx="88" cy="62" r={calculatorId === 'wire' ? '26' : '38'} fill="#f2f0eb" stroke="#14171c" strokeWidth="2.5" />
            <line x1="50" y1="62" x2="126" y2="62" stroke="#c99a2e" strokeWidth="1.8" />
            <text x="88" y="56" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">
              {calculatorId === 'wire' ? 'Dia d' : 'Diameter D'}
            </text>
            <text x="146" y="56" fill="#14171c" fontSize="10" fontWeight="700">Solid Section</text>
            <text x="146" y="74" fill="#4b5563" fontSize="10">L = Length</text>
          </svg>
        )

      case 'flat-bar':
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <rect x="34" y="44" width="128" height="34" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.4" />
            <line x1="34" y1="30" x2="162" y2="30" stroke="#c99a2e" strokeWidth="1.8" />
            <text x="98" y="25" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">Width W</text>
            <line x1="174" y1="44" x2="174" y2="78" stroke="#c99a2e" strokeWidth="2" />
            <text x="182" y="65" fill="#14171c" fontSize="11" fontWeight="700">T</text>
            <text x="98" y="98" textAnchor="middle" fill="#4b5563" fontSize="10">Area = W × T</text>
          </svg>
        )

      case 'square-bar':
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <rect x="52" y="24" width="72" height="72" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.5" />
            <line x1="52" y1="96" x2="124" y2="24" stroke="#c99a2e" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="52" y1="14" x2="124" y2="14" stroke="#c99a2e" strokeWidth="1.8" />
            <text x="88" y="11" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">Side S</text>
            <text x="138" y="56" fill="#14171c" fontSize="10" fontWeight="700">Diagonal = S√2</text>
            <text x="138" y="74" fill="#4b5563" fontSize="10">Area = S²</text>
          </svg>
        )

      case 'hex-bar':
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <polygon points="88,20 124,40 124,80 88,100 52,80 52,40" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.5" strokeLinejoin="round" />
            <line x1="52" y1="60" x2="124" y2="60" stroke="#c99a2e" strokeWidth="2" />
            <text x="88" y="54" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">A/F</text>
            <line x1="88" y1="20" x2="88" y2="100" stroke="#A7A9AC" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="138" y="54" fill="#14171c" fontSize="10" fontWeight="700">A/C = 1.1547×A/F</text>
            <text x="138" y="72" fill="#4b5563" fontSize="10">Area = (√3/2)·F²</text>
          </svg>
        )

      case 'circle':
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <rect x="44" y="18" width="84" height="84" fill="none" stroke="#A7A9AC" strokeWidth="1.2" strokeDasharray="4 3" />
            <circle cx="86" cy="60" r="42" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.4" />
            <line x1="44" y1="60" x2="128" y2="60" stroke="#c99a2e" strokeWidth="2" />
            <text x="86" y="54" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">Dia D</text>
            <text x="142" y="52" fill="#14171c" fontSize="10" fontWeight="700">Thick. = T</text>
            <text x="142" y="70" fill="#4b5563" fontSize="10">Dashed: D×D blank</text>
          </svg>
        )

      case 'ring':
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <circle cx="84" cy="60" r="44" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.4" />
            <circle cx="84" cy="60" r="24" fill="#ffffff" stroke="#c99a2e" strokeWidth="2.2" />
            <line x1="40" y1="12" x2="128" y2="12" stroke="#c99a2e" strokeWidth="1.8" />
            <text x="84" y="10" textAnchor="middle" fill="#14171c" fontSize="10" fontWeight="700">OD</text>
            <text x="84" y="64" textAnchor="middle" fill="#14171c" fontSize="10" fontWeight="700">ID</text>
            <text x="140" y="52" fill="#14171c" fontSize="10" fontWeight="700">Height = H</text>
            <text x="140" y="70" fill="#4b5563" fontSize="10">Wall = (OD−ID)/2</text>
          </svg>
        )

      case 'structural-sections':
        if (variant === 'channel') {
          return (
            <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
              <path d="M56 22 H132 V36 H72 V84 H132 V98 H56 Z" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.2" strokeLinejoin="round" />
              <line x1="42" y1="22" x2="42" y2="98" stroke="#c99a2e" strokeWidth="1.8" />
              <text x="30" y="64" fill="#14171c" fontSize="11" fontWeight="700">h</text>
              <line x1="56" y1="13" x2="132" y2="13" stroke="#c99a2e" strokeWidth="1.8" />
              <text x="94" y="10" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">b</text>
              <text x="144" y="52" fill="#14171c" fontSize="10" fontWeight="700">tw = Web</text>
              <text x="144" y="70" fill="#14171c" fontSize="10" fontWeight="700">tf = Flange</text>
            </svg>
          )
        }
        if (variant === 'ibeam') {
          return (
            <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
              <path d="M54 22 H134 V35 H101 V85 H134 V98 H54 V85 H87 V35 H54 Z" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.2" strokeLinejoin="round" />
              <line x1="40" y1="22" x2="40" y2="98" stroke="#c99a2e" strokeWidth="1.8" />
              <text x="28" y="64" fill="#14171c" fontSize="11" fontWeight="700">h</text>
              <line x1="54" y1="13" x2="134" y2="13" stroke="#c99a2e" strokeWidth="1.8" />
              <text x="94" y="10" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">b</text>
              <text x="144" y="52" fill="#14171c" fontSize="10" fontWeight="700">tw = Web</text>
              <text x="144" y="70" fill="#14171c" fontSize="10" fontWeight="700">tf = Flange</text>
            </svg>
          )
        }
        if (variant === 'tee') {
          return (
            <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
              <path d="M48 24 H136 V38 H99 V98 H85 V38 H48 Z" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.2" strokeLinejoin="round" />
              <line x1="36" y1="24" x2="36" y2="98" stroke="#c99a2e" strokeWidth="1.8" />
              <text x="24" y="64" fill="#14171c" fontSize="11" fontWeight="700">h</text>
              <line x1="48" y1="14" x2="136" y2="14" stroke="#c99a2e" strokeWidth="1.8" />
              <text x="92" y="11" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">b</text>
              <text x="146" y="54" fill="#14171c" fontSize="10" fontWeight="700">tf = Flange</text>
              <text x="146" y="72" fill="#14171c" fontSize="10" fontWeight="700">tw = Web</text>
            </svg>
          )
        }
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <path d="M56 22 H72 V82 H132 V98 H56 Z" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="42" y1="22" x2="42" y2="98" stroke="#c99a2e" strokeWidth="1.8" />
            <text x="26" y="64" fill="#14171c" fontSize="11" fontWeight="700">a</text>
            <line x1="56" y1="108" x2="132" y2="108" stroke="#c99a2e" strokeWidth="1.8" />
            <text x="94" y="118" textAnchor="middle" fill="#14171c" fontSize="11" fontWeight="700">b</text>
            <text x="142" y="56" fill="#14171c" fontSize="10" fontWeight="700">t = Leg thk</text>
            <text x="142" y="74" fill="#4b5563" fontSize="10">A = t(a+b−t)</text>
          </svg>
        )

      case 'fittings':
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <path d="M46 96 A 56 56 0 0 1 102 40 L 102 22 A 74 74 0 0 0 28 96 Z" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M37 96 A 65 65 0 0 1 102 31" stroke="#c99a2e" strokeWidth="2" strokeDasharray="5 3" />
            <line x1="102" y1="96" x2="102" y2="31" stroke="#A7A9AC" strokeWidth="1.2" />
            <line x1="102" y1="96" x2="37" y2="96" stroke="#A7A9AC" strokeWidth="1.2" />
            <text x="108" y="68" fill="#14171c" fontSize="11" fontWeight="700">R</text>
            <text x="130" y="42" fill="#14171c" fontSize="10" fontWeight="700">OD &amp; WT</text>
            <text x="130" y="60" fill="#14171c" fontSize="10" fontWeight="700">Angle θ</text>
            <text x="130" y="80" fill="#4b5563" fontSize="10">LR = 1.5×NPS</text>
          </svg>
        )

      case 'flanges': {
        const isBlind = variant === 'blind'
        return (
          <svg viewBox="0 0 220 120" fill="none" className="gmh-calc-schematic__svg" aria-hidden="true">
            <circle cx="84" cy="60" r="44" fill="#f2f0eb" stroke="#14171c" strokeWidth="2.4" />
            <circle cx="84" cy="60" r="34" stroke="#A7A9AC" strokeWidth="1" strokeDasharray="3 3" />
            {!isBlind && (
              <circle cx="84" cy="60" r="19" fill="#ffffff" stroke="#14171c" strokeWidth="2" />
            )}
            <circle cx="84" cy="26" r="4" fill="#ffffff" stroke="#c99a2e" strokeWidth="1.8" />
            <circle cx="84" cy="94" r="4" fill="#ffffff" stroke="#c99a2e" strokeWidth="1.8" />
            <circle cx="50" cy="60" r="4" fill="#ffffff" stroke="#c99a2e" strokeWidth="1.8" />
            <circle cx="118" cy="60" r="4" fill="#ffffff" stroke="#c99a2e" strokeWidth="1.8" />
            <text x="140" y="38" fill="#14171c" fontSize="10" fontWeight="700">OD &amp; Thk C</text>
            <text x="140" y="56" fill="#14171c" fontSize="10" fontWeight="700">
              {isBlind ? 'Solid Blind' : 'Bore ID'}
            </text>
            <text x="140" y="74" fill="#14171c" fontSize="10" fontWeight="700">n × Bolt Ø</text>
            <text x="140" y="92" fill="#4b5563" fontSize="10">+ Opt. RF</text>
          </svg>
        )
      }
    }
  }

  return (
    <div className="gmh-calc-schematic" aria-hidden="true">
      {renderSvg()}
    </div>
  )
}
