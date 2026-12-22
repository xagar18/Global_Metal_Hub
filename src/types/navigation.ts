/**
 * Global Metal Hub — Scalable Header, Mega-Menu & Navigation Contracts
 *
 * Navigation UI components consume these data-driven interfaces rather than
 * hardcoding material categories, grades, or product forms.
 */

import type { MaterialCategoryGroup } from './catalog.ts'

export interface NavLinkItem {
  id: string
  label: string
  href: string
  /** When true, opens the data-driven Products mega-menu on desktop */
  hasMegaMenu?: boolean
}

export interface FooterLinkColumn {
  id: string
  heading: string
  links: {
    label: string
    href: string
  }[]
}

export interface MegaMenuColumnRule {
  id: string
  title: string
  /** Matches specific material IDs when present */
  materialIds?: string[]
  /** When true, collects all remaining materials not placed in earlier columns */
  includeRemaining?: boolean
  /** Compact mode shows material category links + highlight grades for broad "Other Materials" columns */
  layout: 'detailed' | 'compact'
  /** Maximum direct grade links per material inside the desktop mega-menu */
  maxGradesPerMaterial: number
}

export interface NavigationConfig {
  primaryLinks: NavLinkItem[]
  primaryCta: {
    label: string
    href: string
  }
  productsMenu: {
    allProductsHref: string
    allProductsLabel: string
    rfqHref: string
    rfqLabel: string
    materialGroupLabels: Record<MaterialCategoryGroup, string>
    megaMenuColumns: MegaMenuColumnRule[]
  }
  footerColumns: FooterLinkColumn[]
}

export interface MegaMenuProductItem {
  id: string
  name: string
  slug: string
  href: string
}

export interface MegaMenuGradeItem {
  id: string
  name: string
  slug: string
  href: string
  availableProductCount: number
  products: MegaMenuProductItem[]
}

export interface MegaMenuMaterialItem {
  id: string
  name: string
  slug: string
  href: string
  categoryGroup: MaterialCategoryGroup
  groupLabel: string
  shortDescription: string
  gradeCount: number
  grades: MegaMenuGradeItem[]
}

export interface MegaMenuColumnGroup {
  id: string
  title: string
  layout: 'detailed' | 'compact'
  maxGradesPerMaterial: number
  materials: MegaMenuMaterialItem[]
}

export interface MegaMenuData {
  allProductsHref: string
  allProductsLabel: string
  rfqHref: string
  rfqLabel: string
  totalMaterialCount: number
  totalGradeCount: number
  materials: MegaMenuMaterialItem[]
  columns: MegaMenuColumnGroup[]
}

export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface HeaderNavigationSpec {
  sticky: boolean
  desktopBreakpointPx: number
  primaryLinks: NavLinkItem[]
  primaryCta: {
    label: string
    href: string
  }
}
