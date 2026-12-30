/**
 * Global Metal Hub — Build-Time Static Site Generation (SSG) Prerenderer
 *
 * Renders every valid route derived from the central product database into
 * indexable static HTML files in `dist/` with unique per-route `<title>`,
 * `<meta description>`, canonical URL, Open Graph tags, and JSON-LD schemas.
 * Also emits `dist/404.html` and verifies SEO uniqueness across all routes.
 */

import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import type { ResolvedPageSeo } from '../src/types/seo.ts'

interface SsrEntryModule {
  getPrerenderRoutes: () => string[]
  getComingSoonRoutePath: () => string
  generateLlmsTxt: () => string
  generateLlmsFullTxt: () => string
  renderRoute: (url: string) => {
    html: string
    headTagsHtml: string
    seo: ResolvedPageSeo
  }
}

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '..')
const DIST_DIR = path.join(ROOT_DIR, 'dist')
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr')

const HEAD_BLOCK_REGEX = /<!--gmh-head-start-->[\s\S]*?<!--gmh-head-end-->/
const SSR_HTML_MARKER = '<!--gmh-ssr-html-->'
const REACT_PRELOAD_LINK_REGEX = /^((?:<link\s[^>]*rel="preload"[^>]*\/>)+)/

function injectIntoTemplate(
  template: string,
  headTagsHtml: string,
  appHtml: string,
): string {
  if (!HEAD_BLOCK_REGEX.test(template)) {
    throw new Error('Missing <!--gmh-head-start-->...<!--gmh-head-end--> markers in dist/index.html')
  }
  if (!template.includes(SSR_HTML_MARKER)) {
    throw new Error('Missing <!--gmh-ssr-html--> marker in dist/index.html')
  }

  // React 19 renderToString emits leading <link rel="preload" .../> hints inside the
  // rendered fragment. Move them into <head> so #root markup matches client hydration
  // cleanly without React error #418.
  let hoistedPreloads = ''
  let cleanAppHtml = appHtml
  const preloadMatch = appHtml.match(REACT_PRELOAD_LINK_REGEX)
  if (preloadMatch) {
    hoistedPreloads = `\n    ${preloadMatch[1]}`
    cleanAppHtml = appHtml.slice(preloadMatch[1].length)
  }

  return template
    .replace(HEAD_BLOCK_REGEX, `${headTagsHtml}${hoistedPreloads}`)
    .replace(SSR_HTML_MARKER, cleanAppHtml)
}

function getOutputFilePath(routePath: string): string {
  if (routePath === '/') {
    return path.join(DIST_DIR, 'index.html')
  }
  const clean = routePath.replace(/^\/+/, '').replace(/\/+$/, '')
  return path.join(DIST_DIR, clean, 'index.html')
}

interface SitemapEntry {
  loc: string
  lastmod: string
  changefreq: 'weekly' | 'monthly' | 'yearly'
  priority: string
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function getSitemapHints(routePath: string): {
  changefreq: SitemapEntry['changefreq']
  priority: string
} {
  if (routePath === '/') {
    return { changefreq: 'weekly', priority: '1.0' }
  }
  if (routePath === '/products') {
    return { changefreq: 'weekly', priority: '0.9' }
  }
  if (routePath === '/privacy-policy' || routePath === '/terms') {
    return { changefreq: 'yearly', priority: '0.3' }
  }
  if (routePath.startsWith('/products/')) {
    const depth = routePath
      .slice('/products/'.length)
      .split('/')
      .filter(Boolean).length
    if (depth === 1) return { changefreq: 'weekly', priority: '0.9' }
    if (depth === 2) return { changefreq: 'monthly', priority: '0.8' }
    return { changefreq: 'monthly', priority: '0.7' }
  }
  if (
    routePath === '/about' ||
    routePath === '/industries' ||
    routePath === '/quality' ||
    routePath === '/technical-resources' ||
    routePath === '/calculators' ||
    routePath === '/contact' ||
    routePath === '/request-a-quote'
  ) {
    return { changefreq: 'monthly', priority: '0.8' }
  }
  return { changefreq: 'monthly', priority: '0.7' }
}

function buildSitemapXml(entries: readonly SitemapEntry[]): string {
  const urlBlocks = entries.map(
    (entry) =>
      `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
  )
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlBlocks,
    '</urlset>',
    '',
  ].join('\n')
}

async function main(): Promise<void> {
  const startMs = Date.now()
  const buildDateIso = new Date().toISOString().slice(0, 10)
  const templatePath = path.join(DIST_DIR, 'index.html')
  const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js')

  if (!fs.existsSync(templatePath)) {
    throw new Error(`Client build template not found at ${templatePath}`)
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`SSR entry bundle not found at ${ssrEntryPath}`)
  }

  const template = fs.readFileSync(templatePath, 'utf8')
  const ssrModule = (await import(
    pathToFileURL(ssrEntryPath).href
  )) as SsrEntryModule

  const routes = ssrModule.getPrerenderRoutes()
  const seenTitles = new Map<string, string>()
  const seenDescriptions = new Map<string, string>()
  const seenCanonicals = new Map<string, string>()
  const sitemapEntries: SitemapEntry[] = []
  let generatedCount = 0

  for (const routePath of routes) {
    const { html, headTagsHtml, seo } = ssrModule.renderRoute(routePath)

    if (seo.isNotFound) {
      throw new Error(`Valid catalogue route "${routePath}" unexpectedly resolved to 404.`)
    }
    if (!html || html.trim().length === 0) {
      throw new Error(`Empty SSR HTML emitted for route "${routePath}".`)
    }
    if (!seo.canonicalUrl) {
      throw new Error(`Missing canonical URL for valid route "${routePath}".`)
    }

    const titleKey = seo.title.trim().toLowerCase()
    const existingTitleRoute = seenTitles.get(titleKey)
    if (existingTitleRoute) {
      throw new Error(
        `Duplicate SEO title "${seo.title}" on "${routePath}" (already used by "${existingTitleRoute}").`,
      )
    }
    seenTitles.set(titleKey, routePath)

    const descKey = seo.description.trim().toLowerCase()
    const existingDescRoute = seenDescriptions.get(descKey)
    if (existingDescRoute) {
      throw new Error(
        `Duplicate meta description "${seo.description}" on "${routePath}" (already used by "${existingDescRoute}").`,
      )
    }
    seenDescriptions.set(descKey, routePath)

    const existingCanonicalRoute = seenCanonicals.get(seo.canonicalUrl)
    if (existingCanonicalRoute) {
      throw new Error(
        `Duplicate canonical URL "${seo.canonicalUrl}" on "${routePath}" (already used by "${existingCanonicalRoute}").`,
      )
    }
    seenCanonicals.set(seo.canonicalUrl, routePath)

    if (routePath.startsWith('/products')) {
      const hasBreadcrumbSchema = seo.jsonLd.some(
        (schema) => schema['@type'] === 'BreadcrumbList',
      )
      if (!hasBreadcrumbSchema) {
        throw new Error(`Missing BreadcrumbList JSON-LD on catalogue route "${routePath}".`)
      }
    }

    if (!seo.robots.toLowerCase().includes('noindex')) {
      const hints = getSitemapHints(routePath)
      sitemapEntries.push({
        loc: seo.canonicalUrl,
        lastmod: buildDateIso,
        changefreq: hints.changefreq,
        priority: hints.priority,
      })
    }

    const finalHtml = injectIntoTemplate(template, headTagsHtml, html)
    const outPath = getOutputFilePath(routePath)
    fs.mkdirSync(path.dirname(outPath), { recursive: true })
    fs.writeFileSync(outPath, finalHtml, 'utf8')
    generatedCount += 1
  }

  // Emit dynamic XML sitemap strictly from indexable canonical prerendered routes
  const sitemapXml = buildSitemapXml(sitemapEntries)
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8')

  // Emit AI / Answer Engine discovery files (llms.txt & llms-full.txt)
  const llmsTxt = ssrModule.generateLlmsTxt()
  const llmsFullTxt = ssrModule.generateLlmsFullTxt()
  fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), llmsTxt, 'utf8')
  fs.writeFileSync(path.join(DIST_DIR, 'llms-full.txt'), llmsFullTxt, 'utf8')

  // Generate dedicated Coming Soon page (noindex, follow — excluded from sitemap.xml)
  const comingSoonPath = ssrModule.getComingSoonRoutePath()
  const comingSoonRender = ssrModule.renderRoute(comingSoonPath)
  if (comingSoonRender.seo.isNotFound) {
    throw new Error(`Coming Soon route "${comingSoonPath}" unexpectedly resolved to 404.`)
  }
  const comingSoonHtml = injectIntoTemplate(
    template,
    comingSoonRender.headTagsHtml,
    comingSoonRender.html,
  )
  const comingSoonOutPath = getOutputFilePath(comingSoonPath)
  fs.mkdirSync(path.dirname(comingSoonOutPath), { recursive: true })
  fs.writeFileSync(comingSoonOutPath, comingSoonHtml, 'utf8')

  // Generate semantic 404 fallback page (noindex, follow)
  const notFoundRender = ssrModule.renderRoute('/__not-found__')
  if (!notFoundRender.seo.isNotFound) {
    throw new Error('404 fallback route did not resolve as Not Found.')
  }
  const notFoundHtml = injectIntoTemplate(
    template,
    notFoundRender.headTagsHtml,
    notFoundRender.html,
  ).replace('<div id="root">', '<div id="root" data-gmh-404="true">')
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8')

  // Verify representative invalid dynamic routes resolve cleanly as Not Found (no empty/thin pages emitted)
  const invalidRouteProbes = [
    '/products/unknown-material',
    '/products/stainless-steel/nonexistent-grade',
    '/products/aluminium/304',
    '/products/aluminium/7075/coils',
    '/products/stainless-steel/304/unknown-form',
    '/calculators/unknown-calculator',
  ]

  for (const probe of invalidRouteProbes) {
    const result = ssrModule.renderRoute(probe)
    if (!result.seo.isNotFound || result.seo.robots !== 'noindex, follow') {
      throw new Error(`Invalid route probe "${probe}" failed 404 verification.`)
    }
    if (!result.html.includes('Error 404')) {
      throw new Error(`Invalid route probe "${probe}" did not render NotFoundPage markup.`)
    }
  }

  // Clean up temporary SSR build output directory
  fs.rmSync(SSR_DIR, { recursive: true, force: true })

  const elapsedMs = Date.now() - startMs
  console.log('\nGlobal Metal Hub — Static Prerendering (SSG)')
  console.log('------------------------------------------------')
  console.log(`Prerendered HTML routes:     ${generatedCount}`)
  console.log(`Coming Soon page generated:  ${comingSoonPath} (noindex, follow)`)
  console.log(`XML Sitemap URLs emitted:    ${sitemapEntries.length} -> dist/sitemap.xml`)
  console.log(`AI Discovery files emitted:  dist/llms.txt & dist/llms-full.txt`)
  console.log(`404 fallback generated:      dist/404.html`)
  console.log(`Invalid route probes passed: ${invalidRouteProbes.length} / ${invalidRouteProbes.length}`)
  console.log(`Unique SEO titles verified:  ${seenTitles.size}`)
  console.log(`Unique descriptions verified:${seenDescriptions.size}`)
  console.log(`Unique canonicals verified:  ${seenCanonicals.size}`)
  console.log(`Completed in ${elapsedMs}ms\n`)
}

main().catch((err: unknown) => {
  console.error('\nStatic prerendering FAILED:', err)
  process.exit(1)
})
