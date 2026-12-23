import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Layers,
  Package,
  Sparkles,
  Wrench,
} from 'lucide-react'
import type { GradeTechnicalProfile } from '../../types/technical.ts'

export interface TechnicalCharacteristicsSectionProps {
  gradeName: string
  profile: GradeTechnicalProfile | null
  /** Compact mode omits packaging/finishes when already shown in ProductSpecificationsTable */
  compact?: boolean
}

export function TechnicalCharacteristicsSection({
  gradeName,
  profile,
  compact = false,
}: TechnicalCharacteristicsSectionProps) {
  if (!profile) return null

  return (
    <div className="gmh-stack gmh-stack--lg">
      {/* Key Characteristics + Advantages + Limitations */}
      <div className="gmh-grid gmh-grid--cols-3">
        {profile.keyCharacteristics.length > 0 && (
          <div className="gmh-tech-callout">
            <div className="gmh-tech-callout__head">
              <Sparkles size={18} aria-hidden="true" />
              <h3 className="gmh-h4">Key Characteristics</h3>
            </div>
            <ul className="gmh-compact-list">
              {profile.keyCharacteristics.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {profile.advantages.length > 0 && (
          <div className="gmh-tech-callout">
            <div className="gmh-tech-callout__head">
              <CheckCircle2 size={18} aria-hidden="true" />
              <h3 className="gmh-h4">Engineering Advantages</h3>
            </div>
            <ul className="gmh-compact-list">
              {profile.advantages.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {profile.limitations.length > 0 && (
          <div className="gmh-tech-callout gmh-tech-callout--caution">
            <div className="gmh-tech-callout__head">
              <AlertTriangle size={18} aria-hidden="true" />
              <h3 className="gmh-h4">Limitations &amp; Selection Notes</h3>
            </div>
            <ul className="gmh-compact-list">
              {profile.limitations.map((item) => (
                <li key={item}>
                  <AlertTriangle size={14} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Heat Treatment & Welding/Fabrication */}
      <div className="gmh-grid gmh-grid--split">
        <div className="gmh-tech-callout">
          <div className="gmh-tech-callout__head">
            <Flame size={18} aria-hidden="true" />
            <h3 className="gmh-h4">Heat Treatment Information</h3>
          </div>
          <p className="gmh-text-sm">{profile.heatTreatment}</p>
        </div>

        <div className="gmh-tech-callout">
          <div className="gmh-tech-callout__head">
            <Wrench size={18} aria-hidden="true" />
            <h3 className="gmh-h4">Welding &amp; Fabrication Considerations</h3>
          </div>
          <p className="gmh-text-sm">{profile.weldingAndFabrication}</p>
        </div>
      </div>

      {/* Surface Finishes, Inspection & Packaging (full mode on Grade pages) */}
      {!compact && (
        <div className="gmh-grid gmh-grid--cols-3">
          {profile.surfaceFinishes.length > 0 && (
            <div className="gmh-tech-callout">
              <div className="gmh-tech-callout__head">
                <Layers size={18} aria-hidden="true" />
                <h3 className="gmh-h4">Typical Surface Finishes</h3>
              </div>
              <div className="gmh-tag-list">
                {profile.surfaceFinishes.map((fin) => (
                  <span key={fin} className="gmh-badge gmh-badge--spec">
                    {fin}
                  </span>
                ))}
              </div>
            </div>
          )}

          {profile.inspectionAndTesting.length > 0 && (
            <div className="gmh-tech-callout">
              <div className="gmh-tech-callout__head">
                <ClipboardCheck size={18} aria-hidden="true" />
                <h3 className="gmh-h4">Inspection &amp; Testing</h3>
              </div>
              <ul className="gmh-compact-list">
                {profile.inspectionAndTesting.map((test) => (
                  <li key={test}>
                    <CheckCircle2 size={14} aria-hidden="true" />
                    <span>{test}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {profile.packagingAndSupply && (
            <div className="gmh-tech-callout">
              <div className="gmh-tech-callout__head">
                <Package size={18} aria-hidden="true" />
                <h3 className="gmh-h4">Packaging &amp; Supply ({gradeName})</h3>
              </div>
              <p className="gmh-text-sm">{profile.packagingAndSupply}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
