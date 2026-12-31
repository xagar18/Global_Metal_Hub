/**
 * Global Metal Hub — Automated Technical SEO, Indexing, Links & Performance Audit
 *
 * Audits every single prerendered HTML page in `dist/`, `dist/404.html`,
 * `dist/sitemap.xml`, `dist/robots.txt`, JSON-LD schemas, internal links,
 * image attributes, and built asset bundle sizes.
 */

import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '..')
const DIST_DIR = path.join(ROOT_DIR, 'dist')

const SITE_ORIGIN = 'https://gmhmetal.com'
const FORBIDDEN_JSONLD_KEYS = new Set([
  'price',
  'priceCurrency',
  'aggregateRating',
  'review',
  'hasCredential',
])
const NON_INDEXABLE_HTML_FILES = new Set(['404.html', '__forms.html'])

function collectHtmlFiles(dir: string, results: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      collectHtmlFiles(fullPath, results)
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(fullPath)
    }
  }
  return results
}

function htmlPathToRoute(filePath: string): string {
  const rel = path.relative(DIST_DIR, filePath).replaceAll('\\', '/')
  if (rel === 'index.html') return '/'
  if (rel === '404.html') return '/404.html'
  if (rel.endsWith('/index.html')) {
    return `/${rel.slice(0, -'/index.html'.length)}`
  }
  return `/${rel}`
}

function extractTagMatches(html: string, regex: RegExp): string[] {
  const matches: string[] = []
  let m: RegExpExecArray | null
  while ((m = regex.exec(html)) !== null) {
    matches.push(m[1] ?? m[0])
  }
  return matches
}

function walkJsonKeys(node: unknown, found: string[]): void {
  if (Array.isArray(node)) {
    for (const item of node) walkJsonKeys(item, found)
    return
  }
  if (node && typeof node === 'object') {
    for (const [key, value] of Object.entries(node)) {
      if (FORBIDDEN_JSONLD_KEYS.has(key)) {
        found.push(key)
      }
      if (typeof value === 'string' && FORBIDDEN_JSONLD_KEYS.has(value)) {
        found.push(value)
      }
      walkJsonKeys(value, found)
    }
  }
}

function formatKb(bytes: number): string {
  return `${(bytes / 1024).toFixed(2)} kB`
}

function main(): void {
  const errors: string[] = []
  const warnings: string[] = []

  if (!fs.existsSync(DIST_DIR)) {
    throw new Error(`Build directory not found at ${DIST_DIR}. Run pnpm run build first.`)
  }

  // 1. Validate robots.txt
  const robotsPath = path.join(DIST_DIR, 'robots.txt')
  if (!fs.existsSync(robotsPath)) {
    errors.push('Missing dist/robots.txt')
  } else {
    const robotsTxt = fs.readFileSync(robotsPath, 'utf8')
    if (!robotsTxt.includes('User-agent: *')) {
      errors.push('robots.txt missing User-agent: * directive')
    }
    if (!robotsTxt.includes('Allow: /')) {
      errors.push('robots.txt missing Allow: / directive')
    }
    if (!robotsTxt.includes(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`)) {
      errors.push(`robots.txt missing Sitemap: ${SITE_ORIGIN}/sitemap.xml`)
    }
    for (const bot of ['OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) {
      if (!robotsTxt.includes(`User-agent: ${bot}`)) {
        errors.push(`robots.txt missing explicit AI answer engine allow directive for ${bot}`)
      }
    }
    for (const protectedPath of ['/assets', '/images', '/brand', '/products']) {
      if (robotsTxt.includes(`Disallow: ${protectedPath}`)) {
        errors.push(`robots.txt accidentally blocks ${protectedPath}`)
      }
    }
  }

  // 1b. Validate AI / Answer Engine discovery files (llms.txt & llms-full.txt)
  const llmsPath = path.join(DIST_DIR, 'llms.txt')
  const llmsFullPath = path.join(DIST_DIR, 'llms-full.txt')
  if (!fs.existsSync(llmsPath)) {
    errors.push('Missing dist/llms.txt')
  } else {
    const llmsTxt = fs.readFileSync(llmsPath, 'utf8')
    if (
      !llmsTxt.includes('# Global Metal Hub') ||
      !llmsTxt.includes('27CBYPC3668K1ZW') ||
      !llmsTxt.includes('/llms-full.txt')
    ) {
      errors.push('dist/llms.txt missing core Global Metal Hub corporate or technical index fields')
    }
  }
  if (!fs.existsSync(llmsFullPath)) {
    errors.push('Missing dist/llms-full.txt')
  } else {
    const llmsFullTxt = fs.readFileSync(llmsFullPath, 'utf8')
    if (llmsFullTxt.length < 15000 || !llmsFullTxt.includes('## Aluminium')) {
      errors.push('dist/llms-full.txt unexpectedly thin or missing material coverage')
    }
  }

  // 2. Collect all built HTML pages
  const allHtmlFiles = collectHtmlFiles(DIST_DIR)
  const indexablePages = allHtmlFiles.filter(
    (file) =>
      !NON_INDEXABLE_HTML_FILES.has(
        path.relative(DIST_DIR, file).replaceAll('\\', '/'),
      ),
  )
  const validRoutes = new Set(indexablePages.map(htmlPathToRoute))

  // 3. Validate sitemap.xml
  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml')
  let sitemapUrls: string[] = []
  if (!fs.existsSync(sitemapPath)) {
    errors.push('Missing dist/sitemap.xml')
  } else {
    const sitemapXml = fs.readFileSync(sitemapPath, 'utf8')
    if (!sitemapXml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
      errors.push('sitemap.xml missing XML declaration')
    }
    if (!sitemapXml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')) {
      errors.push('sitemap.xml missing valid sitemaps.org urlset namespace')
    }
    sitemapUrls = extractTagMatches(sitemapXml, /<loc>([^<]+)<\/loc>/g)
    const uniqueSitemapUrls = new Set(sitemapUrls)
    if (uniqueSitemapUrls.size !== sitemapUrls.length) {
      errors.push('sitemap.xml contains duplicate <loc> entries')
    }
    if (sitemapUrls.length !== indexablePages.length) {
      errors.push(
        `sitemap.xml URL count (${sitemapUrls.length}) does not match prerendered indexable pages (${indexablePages.length})`,
      )
    }
    for (const loc of sitemapUrls) {
      if (!loc.startsWith(`${SITE_ORIGIN}/`)) {
        errors.push(`sitemap.xml contains non-production URL: ${loc}`)
      }
      if (loc.includes('?') || loc.includes('#') || loc.includes('404')) {
        errors.push(`sitemap.xml contains invalid/non-canonical URL: ${loc}`)
      }
      const routePath = loc === `${SITE_ORIGIN}/` ? '/' : loc.slice(SITE_ORIGIN.length)
      if (!validRoutes.has(routePath)) {
        errors.push(`sitemap.xml references non-existent built route: ${routePath}`)
      }
    }
  }

  // 4. Audit every indexable HTML page
  const seenTitles = new Map<string, string>()
  const seenDescriptions = new Map<string, string>()
  const seenKeywords = new Map<string, string>()
  const seenCanonicals = new Map<string, string>()
  const schemaTypeCounts = new Map<string, number>()

  let totalInternalLinksChecked = 0
  let brokenInternalLinks = 0
  let totalImgTagsChecked = 0
  let missingImgDims = 0
  let missingImgAlt = 0
  let missingImgAssets = 0
  let legacyUnoptimizedLogoRefs = 0
  let totalJsonLdBlocks = 0
  let speakablePagesVerified = 0
  let aeoSummaryPagesVerified = 0

  for (const filePath of indexablePages) {
    const route = htmlPathToRoute(filePath)
    const html = fs.readFileSync(filePath, 'utf8')

    // 4a. Unreplaced SSR markers / blank root check
    if (html.includes('<!--gmh-ssr-html-->') || html.includes('<!--gmh-head-start-->')) {
      errors.push(`${route}: unreplaced SSR template marker remained in HTML`)
    }
    const rootMatch = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<\/body>/)
    if (!rootMatch || rootMatch[1].trim().length < 1000) {
      errors.push(`${route}: SSR root HTML missing or unexpectedly thin`)
    }
    if (!/<main\b[^>]*\bid="main-content"[^>]*>/.test(html)) {
      errors.push(`${route}: missing semantic <main id="main-content"> landmark`)
    }

    // 4b. Title, Meta Description, Canonical, Robots
    const titles = extractTagMatches(html, /<title>([^<]+)<\/title>/g)
    if (titles.length !== 1) {
      errors.push(`${route}: expected 1 <title>, found ${titles.length}`)
    } else {
      const key = titles[0].trim().toLowerCase()
      if (seenTitles.has(key)) {
        errors.push(`${route}: duplicate <title> with ${seenTitles.get(key)}`)
      }
      seenTitles.set(key, route)
    }

    const descriptions = extractTagMatches(
      html,
      /<meta\s+name="description"\s+content="([^"]+)"\s*\/?>/g,
    )
    if (descriptions.length !== 1) {
      errors.push(`${route}: expected 1 meta description, found ${descriptions.length}`)
    } else {
      const key = descriptions[0].trim().toLowerCase()
      if (seenDescriptions.has(key)) {
        errors.push(`${route}: duplicate meta description with ${seenDescriptions.get(key)}`)
      }
      seenDescriptions.set(key, route)
    }

    const canonicals = extractTagMatches(
      html,
      /<link\s+rel="canonical"\s+href="([^"]+)"\s*\/?>/g,
    )
    if (canonicals.length !== 1) {
      errors.push(`${route}: expected 1 canonical link, found ${canonicals.length}`)
    } else {
      const expectedCanonical = route === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route}`
      if (canonicals[0] !== expectedCanonical) {
        errors.push(`${route}: canonical "${canonicals[0]}" !== expected "${expectedCanonical}"`)
      }
      if (seenCanonicals.has(canonicals[0])) {
        errors.push(`${route}: duplicate canonical with ${seenCanonicals.get(canonicals[0])}`)
      }
      seenCanonicals.set(canonicals[0], route)
    }

    const robotsTags = extractTagMatches(
      html,
      /<meta\s+name="robots"\s+content="([^"]+)"\s*\/?>/g,
    )
    if (
      robotsTags.length !== 1 ||
      (robotsTags[0] !== 'index, follow' &&
        robotsTags[0] !==
          'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
    ) {
      errors.push(`${route}: unexpected robots directive "${robotsTags.join(', ')}"`)
    }

    const keywordsTags = extractTagMatches(
      html,
      /<meta\s+name="keywords"\s+content="([^"]+)"\s*\/?>/g,
    )
    if (keywordsTags.length !== 1) {
      errors.push(`${route}: expected 1 meta keywords tag, found ${keywordsTags.length}`)
    } else {
      const kwList = keywordsTags[0]
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean)
      if (kwList.length < 3 || kwList.length > 14) {
        errors.push(`${route}: meta keywords count (${kwList.length}) outside clean 3–14 range`)
      }
      const kwKey = keywordsTags[0].trim().toLowerCase()
      if (seenKeywords.has(kwKey)) {
        errors.push(`${route}: duplicate meta keywords with ${seenKeywords.get(kwKey)}`)
      }
      seenKeywords.set(kwKey, route)
    }

    // 4c. Open Graph + Twitter + LLM Discovery completeness
    for (const prop of [
      'name="author"',
      'href="/llms.txt"',
      'property="og:type"',
      'property="og:locale"',
      'property="og:site_name"',
      'property="og:title"',
      'property="og:description"',
      'property="og:image"',
      'property="og:image:width"',
      'property="og:image:height"',
      'property="og:url"',
      'name="twitter:card"',
      'name="twitter:title"',
      'name="twitter:description"',
      'name="twitter:image"',
    ]) {
      if (!html.includes(prop)) {
        errors.push(`${route}: missing meta tag (${prop})`)
      }
    }

    if (html.includes('gmh-aeo-summary')) {
      aeoSummaryPagesVerified += 1
    }

    // 4d. Heading hierarchy (exactly one <h1>)
    const h1Count = (html.match(/<h1[\s>]/g) ?? []).length
    if (h1Count !== 1) {
      errors.push(`${route}: expected exactly 1 <h1>, found ${h1Count}`)
    }

    // 4e. JSON-LD validation (valid JSON, no duplicate @type per page, zero fabricated keys)
    const jsonLdBlocks = extractTagMatches(
      html,
      /<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    )
    const pageTypes = new Set<string>()
    for (const rawBlock of jsonLdBlocks) {
      totalJsonLdBlocks += 1
      try {
        const parsed = JSON.parse(rawBlock) as Record<string, unknown>
        const type = String(parsed['@type'] ?? 'Unknown')
        if (pageTypes.has(type)) {
          errors.push(`${route}: duplicate JSON-LD @type "${type}"`)
        }
        pageTypes.add(type)
        schemaTypeCounts.set(type, (schemaTypeCounts.get(type) ?? 0) + 1)

        const forbiddenFound: string[] = []
        walkJsonKeys(parsed, forbiddenFound)
        if (forbiddenFound.length > 0) {
          errors.push(
            `${route}: JSON-LD "${type}" contains forbidden unverified keys: ${forbiddenFound.join(', ')}`,
          )
        }
      } catch (err) {
        errors.push(`${route}: invalid JSON-LD block (${String(err)})`)
      }
    }

    if (html.includes('SpeakableSpecification')) {
      speakablePagesVerified += 1
    } else {
      errors.push(`${route}: missing SpeakableSpecification in JSON-LD`)
    }

    if (
      route !== '/privacy-policy' &&
      route !== '/terms' &&
      !pageTypes.has('FAQPage')
    ) {
      errors.push(`${route}: missing FAQPage JSON-LD for AEO`)
    }

    if (route === '/' && (!pageTypes.has('Organization') || !pageTypes.has('WebSite'))) {
      errors.push('/: missing Organization or WebSite JSON-LD')
    }
    if (route === '/contact' && !pageTypes.has('ContactPage')) {
      errors.push('/contact: missing ContactPage JSON-LD')
    }
    if (route === '/technical-resources' && !pageTypes.has('FAQPage')) {
      errors.push('/technical-resources: missing FAQPage JSON-LD')
    }
    if (route.startsWith('/products/') && !pageTypes.has('BreadcrumbList')) {
      errors.push(`${route}: missing BreadcrumbList JSON-LD`)
    }

    // 4f. Internal link validation (every <a href="/..."> resolves to a built route)
    const internalHrefs = extractTagMatches(html, /<a\b[^>]*\bhref="(\/[^"]*)"/g)
    for (const rawHref of internalHrefs) {
      totalInternalLinksChecked += 1
      const cleanPath = (rawHref.split(/[?#]/)[0] ?? '/').replace(/\/+$/, '') || '/'
      if (!validRoutes.has(cleanPath)) {
        brokenInternalLinks += 1
        errors.push(`${route}: broken internal link "${rawHref}" -> "${cleanPath}"`)
      }
    }

    // 4g. Image optimization & asset verification
    const imgTags = html.match(/<img\b[^>]*>/g) ?? []
    for (const imgTag of imgTags) {
      totalImgTagsChecked += 1
      if (!/\balt="/.test(imgTag)) {
        missingImgAlt += 1
        errors.push(`${route}: <img> missing alt attribute: ${imgTag}`)
      }
      if (!/\bwidth="/.test(imgTag) || !/\bheight="/.test(imgTag)) {
        missingImgDims += 1
        errors.push(`${route}: <img> missing explicit width/height attributes: ${imgTag}`)
      }
      const srcMatch = imgTag.match(/\bsrc="([^"]+)"/)
      if (srcMatch) {
        const src = srcMatch[1]
        if (src.includes('logo gmh')) {
          legacyUnoptimizedLogoRefs += 1
          errors.push(`${route}: references unoptimized legacy logo "${src}"`)
        }
        if (src.startsWith('/')) {
          const assetFile = path.join(DIST_DIR, decodeURI(src.slice(1)))
          if (!fs.existsSync(assetFile)) {
            missingImgAssets += 1
            errors.push(`${route}: missing image asset on disk: ${src}`)
          }
        }
      }
    }
  }

  // 5. Verify 404.html status & noindex
  const notFoundPath = path.join(DIST_DIR, '404.html')
  if (!fs.existsSync(notFoundPath)) {
    errors.push('Missing dist/404.html')
  } else {
    const html404 = fs.readFileSync(notFoundPath, 'utf8')
    if (!html404.includes('content="noindex, follow"')) {
      errors.push('dist/404.html missing robots noindex, follow directive')
    }
    if (html404.includes('rel="canonical"')) {
      errors.push('dist/404.html must not emit a canonical link')
    }
    if (!html404.includes('Error 404')) {
      errors.push('dist/404.html missing Error 404 semantic content')
    }
  }

  // 5b. Verify no Coming Soon page or placeholder remnants exist in production dist/
  const comingSoonPath = path.join(DIST_DIR, 'coming-soon', 'index.html')
  if (fs.existsSync(comingSoonPath)) {
    errors.push('Legacy dist/coming-soon/index.html must not exist in production build')
  }
  const homeHtmlPath = path.join(DIST_DIR, 'index.html')
  if (fs.existsSync(homeHtmlPath)) {
    const homeHtml = fs.readFileSync(homeHtmlPath, 'utf8')
    if (
      /coming soon|under construction|pre-launch|frontend demonstration/i.test(
        homeHtml,
      )
    ) {
      errors.push('dist/index.html contains pre-launch or coming-soon placeholder text')
    }
  }

  // 5c. Verify static Netlify Forms detection file (noindex, excluded from sitemap)
  const netlifyFormsPath = path.join(DIST_DIR, '__forms.html')
  if (!fs.existsSync(netlifyFormsPath)) {
    errors.push('Missing dist/__forms.html Netlify Forms detection template')
  } else {
    const formsHtml = fs.readFileSync(netlifyFormsPath, 'utf8')
    if (!formsHtml.includes('data-netlify="true"') || !formsHtml.includes('name="gmh-enquiry"')) {
      errors.push('dist/__forms.html missing data-netlify="true" or name="gmh-enquiry"')
    }
    if (!formsHtml.includes('content="noindex, nofollow"')) {
      errors.push('dist/__forms.html missing robots noindex, nofollow directive')
    }
  }

  // 6. Inspect built JS/CSS chunk sizes in dist/assets/
  const assetsDir = path.join(DIST_DIR, 'assets')
  const assetFiles: { name: string; bytes: number }[] = []
  if (fs.existsSync(assetsDir)) {
    for (const entry of fs.readdirSync(assetsDir)) {
      const fullPath = path.join(assetsDir, entry)
      const stat = fs.statSync(fullPath)
      if (stat.isFile()) {
        assetFiles.push({ name: entry, bytes: stat.size })
        if (entry.endsWith('.js') && stat.size > 500 * 1024) {
          warnings.push(`JS chunk "${entry}" exceeds 500 kB (${formatKb(stat.size)})`)
        }
      }
    }
  }

  // Print Summary Report
  console.log('\nGlobal Metal Hub — Complete Technical SEO & Performance Audit')
  console.log('==============================================================')
  console.log(`Indexable SSR HTML pages:    ${indexablePages.length}`)
  console.log(`404 fallback verified:       dist/404.html (noindex, follow)`)
  console.log(`Sitemap canonical URLs:      ${sitemapUrls.length} (dist/sitemap.xml)`)
  console.log(`Robots policy verified:      dist/robots.txt`)
  console.log(`Unique titles verified:      ${seenTitles.size} / ${indexablePages.length}`)
  console.log(`Unique descriptions verified:${seenDescriptions.size} / ${indexablePages.length}`)
  console.log(`Unique keywords verified:    ${seenKeywords.size} / ${indexablePages.length}`)
  console.log(`Unique canonicals verified:  ${seenCanonicals.size} / ${indexablePages.length}`)
  console.log(`AEO Speakable JSON-LD pages: ${speakablePagesVerified} / ${indexablePages.length}`)
  console.log(`AEO Quick Answer capsules:   ${aeoSummaryPagesVerified} / ${indexablePages.length}`)
  console.log(`AI Discovery files verified: dist/llms.txt & dist/llms-full.txt`)
  console.log(`Internal links checked:      ${totalInternalLinksChecked} (${brokenInternalLinks} broken)`)
  console.log(`Image elements checked:      ${totalImgTagsChecked} (${missingImgAlt} missing alt, ${missingImgDims} missing dims, ${missingImgAssets} missing files, ${legacyUnoptimizedLogoRefs} legacy 1.3MB refs)`)
  console.log(`JSON-LD blocks validated:    ${totalJsonLdBlocks}`)
  console.log(
    `JSON-LD schema types:        ${[...schemaTypeCounts.entries()].map(([t, c]) => `${t}(${c})`).join(', ')}`,
  )
  console.log('\nBuilt Bundle Assets (dist/assets/):')
  for (const file of assetFiles.sort((a, b) => b.bytes - a.bytes)) {
    console.log(`  - ${file.name.padEnd(36)} ${formatKb(file.bytes)}`)
  }

  if (warnings.length > 0) {
    console.log(`\nWarnings (${warnings.length}):`)
    for (const w of warnings) console.log(`  [WARN] ${w}`)
  }

  if (errors.length > 0) {
    console.error(`\nSEO Audit FAILED with ${errors.length} error(s):`)
    for (const e of errors.slice(0, 30)) console.error(`  [ERROR] ${e}`)
    if (errors.length > 30) {
      console.error(`  ... and ${errors.length - 30} more errors.`)
    }
    process.exit(1)
  }

  console.log('\nSEO Audit PASSED: 0 errors, 0 broken links, 100% prerendered & validated.\n')
}

main()
