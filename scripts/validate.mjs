/**
 * Quality checks for the prerendered site.
 * Run after `npm run build`: node scripts/validate.mjs
 */
import fs from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')

async function walk(dir, files = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'images') continue
      await walk(full, files)
    } else if (entry.name === 'index.html') {
      files.push(full)
    }
  }
  return files
}

function textOf(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const files = await walk(dist)
const problems = []
const titles = new Map()
const descriptions = new Map()
const keywordSets = new Map()
const mains = new Map()
const checkImage = async (src) => {
  if (!src.startsWith('/images/')) return true
  try {
    await fs.access(path.join(dist, src))
    return true
  } catch {
    return false
  }
}

const internalPaths = new Set(
  files.map((file) => {
    const rel = path.relative(dist, path.dirname(file))
    return rel === '.' ? '/' : `/${rel.split(path.sep).join('/')}`
  }),
)
internalPaths.add('/')

for (const file of files) {
  const rel = path.relative(dist, path.dirname(file))
  const routePath = rel === '.' ? '/' : `/${rel.split(path.sep).join('/')}`
  const html = await fs.readFile(file, 'utf8')
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)
  const mainHtml = mainMatch ? mainMatch[1] : ''
  const mainText = textOf(mainHtml)

  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1] || ''
  const description = (html.match(/<meta name="description" content="([^"]*)"/i) || [])[1] || ''
  const keywords = (html.match(/<meta name="keywords" content="([^"]*)"/i) || [])[1] || ''
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/i) || [])[1] || ''
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || ''

  if (!title) problems.push(`${routePath}: missing <title>`)
  if (!description) problems.push(`${routePath}: missing meta description`)
  if (!keywords) problems.push(`${routePath}: missing meta keywords`)
  if (!h1) problems.push(`${routePath}: missing <h1>`)
  if (!canonical.endsWith(routePath === '/' ? '' : routePath)) {
    problems.push(`${routePath}: canonical mismatch (${canonical})`)
  }
  if (!html.includes('wa.me/918008238450')) problems.push(`${routePath}: no WhatsApp link`)
  if (!html.includes('"@type":"BreadcrumbList"')) problems.push(`${routePath}: no breadcrumb schema`)
  if (mainText.length < 700) problems.push(`${routePath}: thin content (${mainText.length} chars)`)

  if (titles.has(title)) problems.push(`${routePath}: duplicate title also used by ${titles.get(title)}`)
  else titles.set(title, routePath)

  if (descriptions.has(description)) {
    problems.push(`${routePath}: duplicate meta description also used by ${descriptions.get(description)}`)
  } else descriptions.set(description, routePath)

  if (description.length > 175) problems.push(`${routePath}: meta description ${description.length} chars`)

  if (keywords) {
    if (keywords.split(',').length < 4) problems.push(`${routePath}: fewer than 4 keywords`)
    if (keywordSets.has(keywords)) problems.push(`${routePath}: duplicate keywords also used by ${keywordSets.get(keywords)}`)
    else keywordSets.set(keywords, routePath)
  }

  const mainKey = mainText.slice(0, 600)
  if (mains.has(mainKey)) problems.push(`${routePath}: duplicate body content with ${mains.get(mainKey)}`)
  else mains.set(mainKey, routePath)

  // Internal links, images and anchors.
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1])
  for (const href of hrefs) {
    if (!href.startsWith('/') || href.startsWith('//')) continue
    const clean = href.split('#')[0].split('?')[0]
    if (!clean) continue
    if (/\.(xml|txt|svg|jpg|png|webp|css|js)$/.test(clean)) {
      if (!(await checkImage(clean)) && !clean.startsWith('/images/')) continue
      try {
        await fs.access(path.join(dist, clean.replace(/^\//, '')))
      } catch {
        problems.push(`${routePath}: broken file link ${clean}`)
      }
      continue
    }
    if (!internalPaths.has(clean)) problems.push(`${routePath}: broken internal link ${clean}`)
  }

  const imgTags = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0])
  for (const tag of imgTags) {
    const src = (tag.match(/src="([^"]+)"/) || [])[1] || ''
    if (!(await checkImage(src))) problems.push(`${routePath}: missing image ${src}`)
    if (!/\balt="[^"]*"/.test(tag)) problems.push(`${routePath}: image without alt attribute ${src}`)
    if (src && !src.startsWith('/images/')) problems.push(`${routePath}: external image ${src}`)
  }

  if (!/aria-label=|aria-labelledby=/.test(mainHtml)) {
    problems.push(`${routePath}: main content has no aria labelling`)
  }
}

console.log(`Checked ${files.length} prerendered pages.`)
console.log(`Unique titles: ${titles.size}`)
console.log(`Unique meta descriptions: ${descriptions.size}`)
console.log(`Unique keyword sets: ${keywordSets.size}`)

if (problems.length) {
  const grouped = problems.slice(0, 60)
  console.error(`\n${problems.length} problems found:`)
  grouped.forEach((problem) => console.error(` - ${problem}`))
  process.exit(1)
}

console.log('No problems found.')
