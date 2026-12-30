import { Mail, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { getNavigationConfig } from '../../lib/catalog/navigation.ts'
import {
  buildMaterialUrl,
  getAllMaterials,
  getAllProductTypes,
  getSiteConfig,
  PRODUCTS_ROOT_PATH,
} from '../../lib/catalog/queries.ts'

const COPYRIGHT_YEAR = Math.max(2027, new Date().getFullYear())

export function SiteFooter() {
  const site = getSiteConfig()
  const navConfig = getNavigationConfig()
  const materials = getAllMaterials()
  const productTypes = getAllProductTypes()

  return (
    <footer className="gmh-site-footer">
      <div className="gmh-container gmh-container--wide">
        <div className="gmh-site-footer__grid--full">
          {/* Column 1: Branding & Short Company Introduction */}
          <div className="gmh-stack gmh-stack--sm">
            <Link to="/" className="gmh-site-footer__brand">
              <img
                src={site.logoPath}
                srcSet={
                  site.logoRetinaPath
                    ? `${site.logoPath} 1x, ${site.logoRetinaPath} 2x`
                    : undefined
                }
                alt={`${site.brandName} emblem`}
                className="gmh-site-footer__logo"
                width={57}
                height={40}
                loading="lazy"
                decoding="async"
              />
              <strong
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--color-text-inverse)',
                  fontSize: 'var(--text-base)',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                {site.brandName}
              </strong>
            </Link>
            <p
              className="gmh-text-sm"
              style={{ color: 'var(--color-text-inverse-secondary)' }}
            >
              International industrial metal supplier, stockist, and exporter
              delivering stainless steel, duplex steel, carbon steel, alloy
              steel, aluminium, brass, copper, nickel alloys, and titanium
              across global industrial sectors.
            </p>
          </div>

          {/* Column 2: Quick Navigation & Technical Resources / Blog */}
          <div>
            <p className="gmh-site-footer__heading">Quick Navigation</p>
            <ul className="gmh-site-footer__links">
              <li>
                <Link to="/">Home</Link>
              </li>
              {navConfig.primaryLinks.map((link) => (
                <li key={link.id}>
                  <Link to={link.href}>
                    {link.id === 'about'
                      ? 'About Us'
                      : link.id === 'quality'
                        ? 'Quality & Certifications'
                        : link.id === 'resources'
                          ? 'Technical Resources & Blog'
                          : link.id === 'calculators'
                            ? 'Metal Weight Calculators'
                            : link.id === 'contact'
                              ? 'Contact Us'
                              : link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/coating-and-surface-treatments">
                  Coating &amp; Surface Treatments
                </Link>
              </li>
              <li>
                <Link to="/request-a-quote">Request a Quote</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Material Categories (Data-Driven) */}
          <div>
            <p className="gmh-site-footer__heading">Material Categories</p>
            <ul className="gmh-site-footer__links">
              {materials.slice(0, 8).map((mat) => (
                <li key={mat.id}>
                  <Link to={buildMaterialUrl(mat.slug)}>{mat.name}</Link>
                </li>
              ))}
              <li>
                <Link to={PRODUCTS_ROOT_PATH}>
                  All {materials.length} Materials
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Product Categories (Data-Driven from product-types.json) */}
          <div>
            <p className="gmh-site-footer__heading">Product Forms</p>
            <ul className="gmh-site-footer__links">
              {productTypes.slice(0, 8).map((pt) => (
                <li key={pt.id}>
                  <Link
                    to={`${PRODUCTS_ROOT_PATH}?form=${encodeURIComponent(pt.slug)}`}
                  >
                    {pt.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={PRODUCTS_ROOT_PATH}>
                  All {productTypes.length} Product Forms
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Verified Company Contact Details */}
          <div className="gmh-stack gmh-stack--sm">
            <p className="gmh-site-footer__heading" style={{ marginBottom: 0 }}>
              Sales &amp; Export Desk
            </p>
            <ul className="gmh-site-footer__links">
              <li>
                <a
                  href={`mailto:${site.contact.salesEmail}`}
                  className="gmh-topbar__item"
                >
                  <Mail size={14} aria-hidden="true" />
                  <span>{site.contact.salesEmail}</span>
                </a>
              </li>
              <li>
                <a href={site.contact.phoneHref} className="gmh-topbar__item">
                  <Phone size={14} aria-hidden="true" />
                  <span className="gmh-code-spec">
                    {site.contact.phoneDisplay}
                  </span>
                </a>
              </li>
              <li
                className="gmh-text-xs"
                style={{ color: 'var(--color-text-inverse-muted)' }}
              >
                GSTIN:{' '}
                <strong
                  className="gmh-code-spec"
                  style={{ color: 'var(--color-text-inverse)' }}
                >
                  {site.contact.gstin}
                </strong>
              </li>
              {site.contact.registeredOfficeAddress && (
                <li
                  className="gmh-text-xs"
                  style={{
                    color: 'var(--color-text-inverse-muted)',
                    lineHeight: 1.5,
                  }}
                >
                  <address style={{ fontStyle: 'normal' }}>
                    {site.contact.registeredOfficeAddress}
                  </address>
                </li>
              )}
            </ul>
            <div style={{ paddingTop: 'var(--space-2)' }}>
              <Link
                to={navConfig.primaryCta.href}
                className="gmh-btn gmh-btn--primary gmh-btn--sm"
              >
                {navConfig.primaryCta.label}
              </Link>
            </div>
          </div>
        </div>

        <div className="gmh-site-footer__bottom">
          <span>
            &copy; <span suppressHydrationWarning>{COPYRIGHT_YEAR}</span>{' '}
            {site.brandName}. All rights reserved.
          </span>

          <div className="gmh-site-footer__legal">
            <Link to="/technical-resources">Technical Resources</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
