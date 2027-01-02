import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FocusEvent } from 'react'
import { Link, useLocation } from 'react-router'
import {
  getNavigationConfig,
  getProductsMegaMenuData,
} from '../../lib/catalog/navigation.ts'
import { getSiteConfig, PRODUCTS_ROOT_PATH } from '../../lib/catalog/queries.ts'
import { MobileNavDrawer } from './MobileNavDrawer.tsx'
import { ProductsMegaMenu } from './ProductsMegaMenu.tsx'

const HOVER_CLOSE_DELAY_MS = 140

export function SiteHeader() {
  const location = useLocation()
  const site = getSiteConfig()
  const navConfig = getNavigationConfig()
  const megaMenuData = getProductsMegaMenuData()

  const headerRef = useRef<HTMLElement>(null)
  const productsTriggerRef = useRef<HTMLButtonElement>(null)
  const mobileToggleRef = useRef<HTMLButtonElement>(null)
  const hoverCloseTimerRef = useRef<number | null>(null)

  const [megaMenuOpenPath, setMegaMenuOpenPath] = useState<string | null>(null)
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)

  const megaMenuOpen = megaMenuOpenPath === location.pathname
  const mobileOpen = mobileOpenPath === location.pathname

  const clearHoverTimer = () => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current)
      hoverCloseTimerRef.current = null
    }
  }

  const openMegaMenu = () => {
    clearHoverTimer()
    setMegaMenuOpenPath(location.pathname)
  }

  const closeMegaMenu = () => {
    clearHoverTimer()
    setMegaMenuOpenPath(null)
  }

  const scheduleCloseMegaMenu = () => {
    clearHoverTimer()
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setMegaMenuOpenPath(null)
      hoverCloseTimerRef.current = null
    }, HOVER_CLOSE_DELAY_MS)
  }

  const toggleMegaMenu = () => {
    clearHoverTimer()
    setMegaMenuOpenPath((prev) =>
      prev === location.pathname ? null : location.pathname,
    )
  }

  // Cleanup pending hover timer on unmount
  useEffect(() => {
    return () => {
      if (hoverCloseTimerRef.current !== null) {
        window.clearTimeout(hoverCloseTimerRef.current)
      }
    }
  }, [])

  // Sticky header elevation state
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mega-menu when clicking outside header
  useEffect(() => {
    if (!megaMenuOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMegaMenuOpenPath(null)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [megaMenuOpen])

  // Escape key dismissal with keyboard focus return
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (megaMenuOpen) {
        setMegaMenuOpenPath(null)
        productsTriggerRef.current?.focus()
      }
      if (mobileOpen) {
        setMobileOpenPath(null)
        mobileToggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [megaMenuOpen, mobileOpen])

  // Body scroll lock when mobile drawer is open
  useEffect(() => {
    document.body.classList.toggle('gmh-scroll-lock', mobileOpen)
    return () => document.body.classList.remove('gmh-scroll-lock')
  }, [mobileOpen])

  const handleHeaderBlur = (event: FocusEvent<HTMLElement>) => {
    if (
      megaMenuOpen &&
      headerRef.current &&
      !headerRef.current.contains(event.relatedTarget as Node | null)
    ) {
      setMegaMenuOpenPath(null)
    }
  }

  return (
    <>
      <a href="#main-content" className="gmh-skip-link">
        Skip to main content
      </a>

      {/* Top Corporate Utility Bar */}
      <div className="gmh-topbar">
        <div className="gmh-container gmh-container--wide gmh-topbar__inner">
          <div className="gmh-topbar__group">
            <a
              href={`mailto:${site.contact.salesEmail}`}
              className="gmh-topbar__item"
            >
              <Mail size={13} aria-hidden="true" />
              <span>{site.contact.salesEmail}</span>
            </a>
            <span className="gmh-topbar__sep" aria-hidden="true" />
            <a href={site.contact.phoneHref} className="gmh-topbar__item">
              <Phone size={13} aria-hidden="true" />
              <span className="gmh-code-spec">{site.contact.phoneDisplay}</span>
            </a>
          </div>
          <div className="gmh-topbar__group">
            <span>{site.contact.headquartersLocation}</span>
            <span className="gmh-topbar__sep" aria-hidden="true" />
            <span>
              GSTIN:{' '}
              <strong className="gmh-code-spec">{site.contact.gstin}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Corporate Header */}
      <header
        ref={headerRef}
        className={`gmh-header${isScrolled ? ' is-scrolled' : ''}`}
        onBlur={handleHeaderBlur}
      >
        <div className="gmh-container gmh-container--wide gmh-header__inner">
          {/* LEFT — Prominent Brand Logo */}
          <Link to="/" className="gmh-brand" aria-label={site.brandName}>
            <img
              src={site.logoPath}
              srcSet={
                site.logoRetinaPath
                  ? `${site.logoPath} 1x, ${site.logoRetinaPath} 2x`
                  : undefined
              }
              alt={`${site.brandName} emblem`}
              className="gmh-brand__logo"
              width={69}
              height={48}
              decoding="async"
            />
            <span className="gmh-brand__text">
              <span className="gmh-brand__name">
                <span className="gmh-brand__name-full">{site.brandName}</span>
                <span className="gmh-brand__name-short">{site.shortName}</span>
              </span>
              <span className="gmh-brand__tagline">{site.tagline}</span>
            </span>
          </Link>

          {/* CENTER — 7 Primary Corporate Links */}
          <nav className="gmh-nav" aria-label="Primary navigation">
            <ul className="gmh-nav__list">
              {navConfig.primaryLinks.map((item) => {
                const isActive =
                  item.href === '/'
                    ? location.pathname === '/'
                    : location.pathname === item.href ||
                      location.pathname.startsWith(`${item.href}/`)

                if (item.hasMegaMenu) {
                  const isProductsRoute =
                    location.pathname.startsWith(PRODUCTS_ROOT_PATH)

                  return (
                    <li
                      key={item.id}
                      className="gmh-nav__item"
                      onMouseEnter={openMegaMenu}
                      onMouseLeave={scheduleCloseMegaMenu}
                    >
                      <button
                        ref={productsTriggerRef}
                        type="button"
                        className={`gmh-nav-link${isProductsRoute ? ' is-active' : ''}`}
                        aria-expanded={megaMenuOpen}
                        aria-controls="gmh-products-megamenu"
                        aria-haspopup="true"
                        onClick={toggleMegaMenu}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className="gmh-nav-link__chevron"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  )
                }

                return (
                  <li key={item.id} className="gmh-nav__item">
                    <Link
                      to={item.href}
                      className="gmh-nav-link"
                      aria-current={isActive ? 'page' : undefined}
                      onMouseEnter={closeMegaMenu}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* RIGHT — Request a Quote CTA (Desktop & Mobile) + Mobile Menu Trigger */}
          <div className="gmh-header__right">
            <Link
              to={navConfig.primaryCta.href}
              className="gmh-btn gmh-btn--primary gmh-btn--sm gmh-header__cta-desktop"
            >
              {navConfig.primaryCta.label}
            </Link>

            <Link
              to={navConfig.primaryCta.href}
              className="gmh-btn gmh-btn--primary gmh-header__cta-mobile"
            >
              {navConfig.primaryCta.label}
            </Link>

            <button
              ref={mobileToggleRef}
              type="button"
              className="gmh-mobile-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="gmh-mobile-drawer"
              onClick={() =>
                setMobileOpenPath((prev) =>
                  prev === location.pathname ? null : location.pathname,
                )
              }
            >
              {mobileOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Data-Driven Products Mega-Menu */}
        <ProductsMegaMenu
          id="gmh-products-megamenu"
          data={megaMenuData}
          isOpen={megaMenuOpen}
          onClose={closeMegaMenu}
          onMouseEnter={openMegaMenu}
          onMouseLeave={scheduleCloseMegaMenu}
        />
      </header>

      {/* Dedicated Mobile Navigation Drawer */}
      <MobileNavDrawer
        id="gmh-mobile-drawer"
        isOpen={mobileOpen}
        currentPathname={location.pathname}
        site={site}
        primaryLinks={navConfig.primaryLinks}
        primaryCta={navConfig.primaryCta}
        megaMenuData={megaMenuData}
        onClose={() => setMobileOpenPath(null)}
      />
    </>
  )
}
