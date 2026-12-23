import { Flame, ShieldCheck } from 'lucide-react'
import type { AluminiumPhysicalQualitativeProfile } from '../../data/materials/aluminium/types.ts'
import { TechnicalVerificationNotice } from './TechnicalVerificationNotice.tsx'

export interface AluminiumPhysicalQualitativeSectionProps {
  gradeName: string
  profile: AluminiumPhysicalQualitativeProfile
  quoteHref: string
}

export function AluminiumPhysicalQualitativeSection({
  gradeName,
  profile,
  quoteHref,
}: AluminiumPhysicalQualitativeSectionProps) {
  return (
    <div className="gmh-stack gmh-stack--md">
      {profile.documentedAttributes.length > 0 && (
        <div className="gmh-tech-block">
          <div className="gmh-tech-meta-strip">
            <span className="gmh-badge gmh-badge--navy">
              Hindalco-Documented Physical &amp; Service Attributes
            </span>
            <span className="gmh-text-xs">
              Qualitative characteristics verified directly from official
              Hindalco documentation for {gradeName}
            </span>
          </div>

          <div className="gmh-grid gmh-grid--cols-3">
            {profile.documentedAttributes.map((item) => (
              <div key={item.attribute} className="gmh-tech-mini-card">
                <h3 className="gmh-h4">{item.attribute}</h3>
                <p className="gmh-text-xs">{item.hindalcoBasis}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {(profile.corrosionNotes || profile.thermalAndElectricalNotes) && (
        <div className="gmh-grid gmh-grid--split">
          {profile.corrosionNotes && (
            <div className="gmh-tech-callout">
              <div className="gmh-tech-callout__head">
                <ShieldCheck size={18} aria-hidden="true" />
                <h3 className="gmh-h4">Corrosion Resistance (Hindalco Basis)</h3>
              </div>
              <p className="gmh-text-sm">{profile.corrosionNotes}</p>
            </div>
          )}

          {profile.thermalAndElectricalNotes && (
            <div className="gmh-tech-callout">
              <div className="gmh-tech-callout__head">
                <Flame size={18} aria-hidden="true" />
                <h3 className="gmh-h4">
                  Thermal, Electrical &amp; Weight Characteristics
                </h3>
              </div>
              <p className="gmh-text-sm">{profile.thermalAndElectricalNotes}</p>
            </div>
          )}
        </div>
      )}

      <TechnicalVerificationNotice
        notice={profile.verificationNotice}
        quoteHref={quoteHref}
      />
    </div>
  )
}
