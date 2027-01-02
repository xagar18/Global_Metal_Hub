/**
 * Global Metal Hub — Central Industrial Photography & Product Gallery Registry
 *
 * Maps every material category (14), every product form (15), and every editorial
 * section to bespoke, optimized WebP industrial & studio photography, plus
 * multi-angle product galleries with clearly distinguished engineering schematics.
 */

import type { CalculatorId } from '../../types/calculator.ts'
import type {
  MaterialCategory,
  MaterialGrade,
  ProductType,
  ProductTypeCategory,
} from '../../types/catalog.ts'

export interface ProductGallerySlide {
  id: string
  kind: 'photo' | 'schematic'
  src?: string
  width?: number
  height?: number
  alt: string
  label: string
  caption: string
  badge: string
  schematicId?: CalculatorId
}

export interface EditorialPhotoAsset {
  src: string
  width: number
  height: number
  alt: string
}

export const EDITORIAL_PHOTOS = {
  hero: {
    src: '/images/photos/hero-industrial-metals.webp',
    width: 1600,
    height: 900,
    alt: 'Precision stainless steel seamless pipes, forged weld-neck flanges, and stacked alloy steel plates in architectural studio lighting',
  },
  stockyard: {
    src: '/images/photos/stockyard-warehouse.webp',
    width: 1200,
    height: 900,
    alt: 'Global Metal Hub industrial metals warehouse with racked seamless pipes, alloy plates, coiled strip, and bright round bars',
  },
  exportLogistics: {
    src: '/images/photos/export-logistics.webp',
    width: 1280,
    height: 800,
    alt: 'Export-packed industrial metal bundles, seaworthy wooden crates, and strapped alloy coils staged at an international maritime port terminal',
  },
  qualityInspection: {
    src: '/images/photos/quality-inspection.webp',
    width: 1200,
    height: 900,
    alt: 'Metallurgical dimensional inspection with precision calipers and seamless stainless steel pipe ends on a granite surface plate',
  },
  surfaceTreatments: {
    src: '/images/photos/surface-treatments.webp',
    width: 1280,
    height: 800,
    alt: 'Industrial stainless steel and alloy surface finish specimens showing mirror No.8, brushed No.4, 2B cold-rolled, and protective coated pipe finishes',
  },
  industriesPetrochemical: {
    src: '/images/photos/industries-petrochemical.webp',
    width: 1280,
    height: 800,
    alt: 'Stainless steel and high-nickel alloy process piping manifolds, heat exchangers, and bolted flange assemblies at an energy facility',
  },
} as const satisfies Record<string, EditorialPhotoAsset>

interface MaterialPhotoMeta {
  src: string
  alt: string
  surfaceLabel: string
}

const MATERIAL_PHOTOS: Record<string, MaterialPhotoMeta> = {
  'stainless-steel': {
    src: '/images/photos/mat-stainless-steel.webp',
    alt: 'Austenitic stainless steel seamless pipes, brushed 2B sheet, and bright round bar rods',
    surfaceLabel: 'Bright Austenitic Stainless Finish',
  },
  'duplex-steel': {
    src: '/images/photos/mat-duplex-steel.webp',
    alt: 'Duplex stainless steel offshore seamless pipe, forged weld-neck flange, and heavy pickled plate',
    surfaceLabel: 'Duplex Austenitic-Ferritic Finish',
  },
  'super-duplex-steel': {
    src: '/images/photos/mat-super-duplex-steel.webp',
    alt: 'Super duplex subsea heavy-wall seamless pipes, high-pressure forged blind flange, and peeled bar',
    surfaceLabel: 'High-PREN Subsea Alloy Finish',
  },
  'carbon-steel': {
    src: '/images/photos/mat-carbon-steel.webp',
    alt: 'Seamless carbon steel line pipes with machined bevelled ends, hot-rolled plates, and forged butt-weld elbow',
    surfaceLabel: 'Hot-Rolled & Bevelled Carbon Steel',
  },
  'alloy-steel': {
    src: '/images/photos/mat-alloy-steel.webp',
    alt: 'Chrome-moly alloy steel boiler pipe sections, machined solid alloy round bars, and forged ring',
    surfaceLabel: 'Chrome-Moly Engineering Alloy',
  },
  aluminium: {
    src: '/images/photos/mat-aluminium.webp',
    alt: 'Mill-finish silvery aluminium rolled plates, smooth sheets, extruded structural profiles, and seamless tubes',
    surfaceLabel: 'Mill-Finish Rolled & Extruded Aluminium',
  },
  brass: {
    src: '/images/photos/mat-brass.webp',
    alt: 'Golden solid brass hexagonal bars, precision turned brass round rods, seamless tubes, and strip',
    surfaceLabel: 'Machined Golden Brass Alloy',
  },
  copper: {
    src: '/images/photos/mat-copper.webp',
    alt: 'Electrolytic copper seamless tubes, copper busbar flat bars, wound strip coil, and polished sheet',
    surfaceLabel: 'High-Conductivity Electrolytic Copper',
  },
  'nickel-alloys': {
    src: '/images/photos/mat-nickel-alloys.webp',
    alt: 'Commercially pure nickel alloy seamless tubing, cold-rolled bright strip coil, and machined round bar',
    surfaceLabel: 'High-Purity Nickel Alloy Finish',
  },
  inconel: {
    src: '/images/photos/mat-inconel.webp',
    alt: 'Inconel nickel-chromium superalloy heavy-wall pipe, forged bar stock, and machined flange ring',
    surfaceLabel: 'High-Temperature Nickel Superalloy',
  },
  hastelloy: {
    src: '/images/photos/mat-hastelloy.webp',
    alt: 'Corrosion-resistant Hastelloy heavy plate, seamless heat-exchanger tubes, and forged butt-weld fitting',
    surfaceLabel: 'Chemical-Process Nickel-Moly Alloy',
  },
  monel: {
    src: '/images/photos/mat-monel.webp',
    alt: 'Marine-grade Monel nickel-copper pump shaft round bars, seamless tubing, and hexagonal fastener stock',
    surfaceLabel: 'Marine Nickel-Copper Alloy',
  },
  incoloy: {
    src: '/images/photos/mat-incoloy.webp',
    alt: 'Incoloy high-temperature furnace pipes, heat-exchanger tubes, and hot-rolled alloy plate',
    surfaceLabel: 'Thermal-Resistant Iron-Nickel-Chromium',
  },
  titanium: {
    src: '/images/photos/mat-titanium.webp',
    alt: 'Satin-grey Titanium seamless tubes, precision CNC-turned round billets, and flat rolled titanium sheet',
    surfaceLabel: 'Lightweight Satin Titanium Alloy',
  },
}

interface ProductFormPhotoMeta {
  src: string
  alt: string
  angleLabel: string
}

const PRODUCT_FORM_PHOTOS: Record<string, ProductFormPhotoMeta> = {
  pipe: {
    src: '/images/photos/form-pipes.webp',
    alt: 'Stacked industrial seamless and welded metal pipes with bevelled ends and clean hollow bores',
    angleLabel: 'Seamless & Welded Pipe Stock',
  },
  tube: {
    src: '/images/photos/form-tubes.webp',
    alt: 'Precision thin-wall heat exchanger round tubes and hollow rectangular instrumentation tubing',
    angleLabel: 'Precision Heat-Exchanger & Instrumentation Tubes',
  },
  plate: {
    src: '/images/photos/form-plates.webp',
    alt: 'Stacked heavy-gauge hot-rolled and pickled industrial metal plates with precision-cut edges',
    angleLabel: 'Heavy-Gauge Industrial Plates',
  },
  sheet: {
    src: '/images/photos/form-sheets.webp',
    alt: 'Cold-rolled 2B and brushed No.4 finish thin-gauge industrial metal sheets fanned to show surface luster',
    angleLabel: 'Cold-Rolled & Brushed Metal Sheets',
  },
  coil: {
    src: '/images/photos/form-coils.webp',
    alt: 'Tightly wound industrial metal master coil and precision slit strip coils showing concentric rolled layers',
    angleLabel: 'Master Coils & Precision Slit Strips',
  },
  'round-bar': {
    src: '/images/photos/form-round-bars.webp',
    alt: 'Bundled bright-drawn and peeled solid metallic round bars with precision chamfered circular ends',
    angleLabel: 'Bright-Drawn & Peeled Round Bars',
  },
  'flat-bar': {
    src: '/images/photos/form-flat-bars.webp',
    alt: 'Stacked solid rectangular metal flat bars with crisp square edges and smooth rolled finish',
    angleLabel: 'Rolled & Cold-Drawn Flat Bars',
  },
  'square-bar': {
    src: '/images/photos/form-square-bars.webp',
    alt: 'Neatly stacked solid square-section metal bars showing precise 90-degree end faces',
    angleLabel: 'Solid Square-Section Bars',
  },
  'hex-bar': {
    src: '/images/photos/form-hex-bars.webp',
    alt: 'Bundled cold-drawn hexagonal metal bars showing precision six-sided across-flats geometry',
    angleLabel: 'Precision Cold-Drawn Hex Bars',
  },
  wire: {
    src: '/images/photos/form-wire.webp',
    alt: 'Precision drawn industrial alloy wire wound on industrial spools and bright catch-weight coils',
    angleLabel: 'Drawn Spool & Coil Wire',
  },
  fittings: {
    src: '/images/photos/form-fittings.webp',
    alt: 'Industrial butt-weld pipe fittings including 90-degree long-radius elbow, equal tee, concentric reducer, and cap',
    angleLabel: 'Butt-Weld & Forged Pipe Fittings',
  },
  flanges: {
    src: '/images/photos/form-flanges.webp',
    alt: 'Forged industrial metal flanges including raised-face weld-neck, slip-on, and blind flanges with machined bolt circles',
    angleLabel: 'Forged Weld-Neck, Slip-On & Blind Flanges',
  },
  circle: {
    src: '/images/photos/form-circles.webp',
    alt: 'Precision-blanked flat circular metal discs stacked neatly in brushed and mill finishes',
    angleLabel: 'Precision-Blanked Metal Circles',
  },
  ring: {
    src: '/images/photos/form-rings.webp',
    alt: 'Heavy seamless rolled and rough-machined forged annular metal rings stacked cleanly',
    angleLabel: 'Seamless Rolled & Forged Rings',
  },
  'structural-sections': {
    src: '/images/photos/form-structural-sections.webp',
    alt: 'Industrial metal structural profiles including equal L-angle, U-channel, and I-beam sections',
    angleLabel: 'Angles, Channels & Structural Profiles',
  },
}

const CATEGORY_DETAIL_PHOTOS: Record<
  ProductTypeCategory,
  { src: string; alt: string; label: string }
> = {
  tubular: {
    src: '/images/photos/detail-tubular-bundle.webp',
    alt: 'Macro close-up angle of bundled seamless industrial pipes highlighting bevelled wall ends and concentric bores',
    label: 'Bevelled Wall & Bore Close-Up',
  },
  'flat-rolled': {
    src: '/images/photos/detail-flat-surface-macro.webp',
    alt: 'Close-up studio view of stacked brushed metal plates, cold-rolled sheets, and precision-wound coil edge grain',
    label: 'Surface Finish & Edge Grain Detail',
  },
  'long-products': {
    src: '/images/photos/detail-bars-machined-ends.webp',
    alt: 'Macro view of precision chamfered bright-drawn round, hex, square, and flat bar stock ends',
    label: 'Chamfered Bar Stock Tolerance Detail',
  },
  'piping-components': {
    src: '/images/photos/detail-flange-fitting-closeup.webp',
    alt: 'Close-up studio macro of CNC-machined flange raised-face serrations, bolt circles, and bevelled elbow weld prep',
    label: 'Machined Raised-Face & Weld Prep Detail',
  },
  'formed-and-structural': {
    src: '/images/photos/detail-bars-machined-ends.webp',
    alt: 'Macro engineering detail of precision-formed metallic edges and machined profiles',
    label: 'Precision Formed Edge & Section Detail',
  },
}

const VALID_SCHEMATIC_IDS = new Set<string>([
  'pipe',
  'tube',
  'sheet',
  'plate',
  'coil',
  'round-bar',
  'flat-bar',
  'square-bar',
  'hex-bar',
  'wire',
  'circle',
  'ring',
  'structural-sections',
  'fittings',
  'flanges',
])

export function getMaterialPhoto(materialIdOrSlug: string): {
  src: string
  alt: string
  surfaceLabel: string
  width: number
  height: number
} {
  const entry =
    MATERIAL_PHOTOS[materialIdOrSlug] ?? MATERIAL_PHOTOS['stainless-steel']
  return {
    ...entry,
    width: 1000,
    height: 750,
  }
}

export function getProductFormPhoto(productTypeId: string): {
  src: string
  alt: string
  angleLabel: string
  width: number
  height: number
} {
  const entry =
    PRODUCT_FORM_PHOTOS[productTypeId] ?? PRODUCT_FORM_PHOTOS.pipe
  return {
    ...entry,
    width: 1000,
    height: 750,
  }
}

export function buildMaterialGallerySlides(
  material: MaterialCategory,
  suppliedProductTypes: readonly ProductType[],
): ProductGallerySlide[] {
  const matPhoto = getMaterialPhoto(material.id)
  const slides: ProductGallerySlide[] = [
    {
      id: `mat-${material.id}`,
      kind: 'photo',
      src: matPhoto.src,
      width: matPhoto.width,
      height: matPhoto.height,
      alt: `${material.name} — ${matPhoto.alt}`,
      label: material.name,
      caption: `${material.name} · ${matPhoto.surfaceLabel}`,
      badge: 'Material Studio',
    },
  ]

  const highlightedForms = suppliedProductTypes.slice(0, 2)
  for (const pt of highlightedForms) {
    const formPhoto = getProductFormPhoto(pt.id)
    slides.push({
      id: `mat-${material.id}-${pt.id}`,
      kind: 'photo',
      src: formPhoto.src,
      width: formPhoto.width,
      height: formPhoto.height,
      alt: `${material.name} ${pt.name} — ${formPhoto.alt}`,
      label: pt.name,
      caption: `${material.name} ${pt.name} · ${formPhoto.angleLabel}`,
      badge: 'Product Form',
    })
  }

  slides.push({
    id: `mat-${material.id}-quality`,
    kind: 'photo',
    src: EDITORIAL_PHOTOS.qualityInspection.src,
    width: EDITORIAL_PHOTOS.qualityInspection.width,
    height: EDITORIAL_PHOTOS.qualityInspection.height,
    alt: `${material.name} metallurgical inspection and heat-number verification`,
    label: 'Inspection',
    caption: `${material.name} · Dimensional Verification & MTC Traceability`,
    badge: 'Quality Control',
  })

  return slides
}

export function buildGradeGallerySlides(
  material: MaterialCategory,
  grade: MaterialGrade,
  assignedProductTypes: readonly ProductType[],
): ProductGallerySlide[] {
  const matPhoto = getMaterialPhoto(material.id)
  const slides: ProductGallerySlide[] = [
    {
      id: `grade-${grade.id}-mat`,
      kind: 'photo',
      src: matPhoto.src,
      width: matPhoto.width,
      height: matPhoto.height,
      alt: `${grade.name} ${material.name.toLowerCase()} — ${matPhoto.alt}`,
      label: grade.name,
      caption: `${grade.name} (${material.name}) · ${matPhoto.surfaceLabel}`,
      badge: 'Alloy Studio',
    },
  ]

  const topForms = assignedProductTypes.slice(0, 2)
  for (const pt of topForms) {
    const formPhoto = getProductFormPhoto(pt.id)
    slides.push({
      id: `grade-${grade.id}-${pt.id}`,
      kind: 'photo',
      src: formPhoto.src,
      width: formPhoto.width,
      height: formPhoto.height,
      alt: `${grade.name} ${pt.name} — ${formPhoto.alt}`,
      label: pt.name,
      caption: `${grade.name} ${pt.name} · ${formPhoto.angleLabel}`,
      badge: 'Supplied Form',
    })
  }

  slides.push({
    id: `grade-${grade.id}-stockyard`,
    kind: 'photo',
    src: EDITORIAL_PHOTOS.stockyard.src,
    width: EDITORIAL_PHOTOS.stockyard.width,
    height: EDITORIAL_PHOTOS.stockyard.height,
    alt: `${grade.name} export-ready industrial metal stockyard and dispatch preparation`,
    label: 'Supply Stock',
    caption: `${grade.name} · Export-Ready Stock & Mill Supply Coordination`,
    badge: 'Global Supply',
  })

  return slides
}

export function buildProductFormGallerySlides(
  material: MaterialCategory,
  grade: MaterialGrade,
  productType: ProductType,
  customImage?: string,
): ProductGallerySlide[] {
  const formPhoto = getProductFormPhoto(productType.id)
  const matPhoto = getMaterialPhoto(material.id)
  const detailPhoto = CATEGORY_DETAIL_PHOTOS[productType.category]
  const pageTitle = `${grade.name} ${productType.name}`

  const slides: ProductGallerySlide[] = [
    {
      id: `pf-${productType.id}-primary`,
      kind: 'photo',
      src: customImage ?? formPhoto.src,
      width: formPhoto.width,
      height: formPhoto.height,
      alt: `${pageTitle} — ${formPhoto.alt}`,
      label: productType.name,
      caption: `${pageTitle} · ${formPhoto.angleLabel}`,
      badge: 'Product Photo',
    },
    {
      id: `pf-${material.id}-material`,
      kind: 'photo',
      src: matPhoto.src,
      width: matPhoto.width,
      height: matPhoto.height,
      alt: `${grade.name} ${material.name.toLowerCase()} alloy surface — ${matPhoto.alt}`,
      label: material.name,
      caption: `${material.name} (${grade.name}) · ${matPhoto.surfaceLabel}`,
      badge: 'Alloy Finish',
    },
    {
      id: `pf-${productType.category}-detail`,
      kind: 'photo',
      src: detailPhoto.src,
      width: 1000,
      height: 750,
      alt: `${pageTitle} close-up engineering detail — ${detailPhoto.alt}`,
      label: 'Close-Up',
      caption: `${pageTitle} · ${detailPhoto.label}`,
      badge: 'Detail Angle',
    },
  ]

  if (VALID_SCHEMATIC_IDS.has(productType.id)) {
    slides.push({
      id: `pf-${productType.id}-drawing`,
      kind: 'schematic',
      alt: `${pageTitle} dimensional engineering cross-section reference drawing`,
      label: 'Drawing',
      caption: `${productType.singularName} Dimensional Geometry Reference (Engineering Schematic)`,
      badge: 'Technical Drawing',
      schematicId: productType.id as CalculatorId,
    })
  }

  return slides
}
