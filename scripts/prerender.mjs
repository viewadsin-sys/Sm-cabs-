import fs from 'node:fs/promises'
import path from 'node:path'
import {
  allPaths,
  pageInventory,
  render,
  renderSeoHtml,
  seoForPath,
  sitemapEntries,
  SITE_URL,
} from '../dist-ssr/entry-server.js'

const root = process.cwd()
const dist = path.join(root, 'dist')

async function main() {
  const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')
  if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
    throw new Error('index.html is missing the prerender markers (<!--app-head-->, <!--app-html-->).')
  }

  const paths = allPaths()
  const seoRows = []
  let rendered = 0

  for (const routePath of paths) {
    const seo = seoForPath(routePath)
    seoRows.push({ routePath, seo })
    const head = renderSeoHtml(seo)
    let body = ''
    try {
      body = render(routePath)
    } catch (error) {
      console.error(`Render failed for ${routePath}:`, error)
      throw error
    }

    const html = template.replace('<!--app-head-->', head).replace('<!--app-html-->', body)

    const outDir = routePath === '/' ? dist : path.join(dist, routePath.replace(/^\//, ''))
    await fs.mkdir(outDir, { recursive: true })
    await fs.writeFile(path.join(outDir, 'index.html'), html, 'utf8')
    rendered += 1
  }

  // A dedicated 404 page for hosts that serve it.
  const notFoundHtml = template
    .replace('<!--app-head-->', renderSeoHtml(seoForPath('/404-not-found')))
    .replace('<!--app-html-->', render('/404-not-found'))
  await fs.writeFile(path.join(dist, '404.html'), notFoundHtml, 'utf8')

  const entries = sitemapEntries()
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (entry) =>
        `  <url>\n    <loc>${SITE_URL}${entry.path === '/' ? '/' : entry.path}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
    ),
    '</urlset>',
    '',
  ].join('\n')
  await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8')

  const groups = pageInventory()
  const inventory = [
    '# SM Cabs and Tours — Page inventory',
    '',
    `Generated: ${new Date().toISOString().slice(0, 10)}`,
    '',
    `Total prerendered pages: ${rendered}`,
    `Total sitemap URLs: ${entries.length}`,
    '',
    'Every URL below is generated from the central destination database and rendered to static HTML.',
    '',
    '## Site pages',
    '',
    '- Home — /',
    '- About — /about',
    '- Destinations directory — /destinations',
    '- Outstation routes — /routes',
    '- Contact — /contact',
    '',
  ]

  for (const group of groups) {
    inventory.push(`## ${group.state.name} — /destinations/${group.state.slug}`)
    inventory.push('')
    for (const item of group.destinations) {
      inventory.push(`### ${item.destination.name} — ${item.path}`)
      if (item.attractions.length === 0) {
        inventory.push('')
        continue
      }
      item.attractions.forEach((attraction) => {
        inventory.push(`- ${attraction.name} — ${attraction.path}`)
      })
      inventory.push('')
    }
  }

  inventory.push('## Outstation routes')
  inventory.push('')
  for (const entry of entries.filter((item) => item.path.startsWith('/routes/'))) {
    inventory.push(`- ${entry.path}`)
  }
  inventory.push('')

  await fs.writeFile(path.join(root, 'page-inventory.md'), inventory.join('\n'), 'utf8')

  const keywordLines = [
    '# SM Cabs and Tours — SEO keywords',
    '',
    `Generated: ${new Date().toISOString().slice(0, 10)}`,
    '',
    `Pages: ${seoRows.length}`,
    '',
    'Every page has its own SEO title, meta description, focus keyword and secondary keywords.',
    '',
  ]
  for (const { routePath, seo } of seoRows) {
    keywordLines.push(`## ${routePath}`)
    keywordLines.push('')
    keywordLines.push(`SEO Title: ${seo.title}`)
    keywordLines.push(`Meta Description: ${seo.description}`)
    keywordLines.push(`Focus Keyword: ${seo.focusKeyword}`)
    keywordLines.push(`Secondary Keywords: ${seo.secondaryKeywords.join(', ')}`)
    keywordLines.push('')
  }
  await fs.writeFile(path.join(root, 'seo-keywords.md'), keywordLines.join('\n'), 'utf8')

  console.log(`Prerendered ${rendered} pages.`)
  console.log(`SEO keywords written to seo-keywords.md`)
  console.log(`Sitemap contains ${entries.length} URLs.`)
  console.log(`Page inventory written to page-inventory.md`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
