import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildSeo, seoForPath } from '../src/utils/seo.js'
import { company } from '../src/config/company.js'
import { corporateAreas } from '../src/data/corporateAreas.js'
import { localCabAreas } from '../src/data/localCabAreas.js'
import { airportAreas } from '../src/data/airportAreas.js'

const root = path.dirname(fileURLToPath(new URL('.', import.meta.url)))
const dist = path.join(root, 'dist')

const { render } = await import(path.join(root, 'dist-ssr', 'entry-server.js'))

const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const routes = [
  { path: '/', out: 'index.html', priority: '1.0' },
  { path: '/about', out: 'about/index.html', priority: '0.8' },
  { path: '/services', out: 'services/index.html', priority: '0.9' },
  { path: '/destinations', out: 'destinations/index.html', priority: '0.9' },
  {
    path: '/hyderabad-to-srisailam-cab',
    out: 'hyderabad-to-srisailam-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-araku-cab',
    out: 'hyderabad-to-araku-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-tirupati-cab',
    out: 'hyderabad-to-tirupati-cab/index.html',
    priority: '0.9',
  },
  {
    path: '/hyderabad-to-srikalahasti-cab',
    out: 'hyderabad-to-srikalahasti-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-yadagirigutta-cab',
    out: 'hyderabad-to-yadagirigutta-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-basara-cab',
    out: 'hyderabad-to-basara-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-bhadrachalam-cab',
    out: 'hyderabad-to-bhadrachalam-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-annavaram-cab',
    out: 'hyderabad-to-annavaram-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-mantralayam-cab',
    out: 'hyderabad-to-mantralayam-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-vemulawada-cab',
    out: 'hyderabad-to-vemulawada-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-medaram-cab',
    out: 'hyderabad-to-medaram-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-vijayawada-cab',
    out: 'hyderabad-to-vijayawada-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-visakhapatnam-cab',
    out: 'hyderabad-to-visakhapatnam-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-goa-cab',
    out: 'hyderabad-to-goa-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/local-cab-services-hyderabad',
    out: 'local-cab-services-hyderabad/index.html',
    priority: '0.8',
  },
  {
    path: '/outstation-cabs-hyderabad',
    out: 'outstation-cabs-hyderabad/index.html',
    priority: '0.8',
  },
  {
    path: '/airport-cab-services-hyderabad',
    out: 'airport-cab-services-hyderabad/index.html',
    priority: '0.8',
  },
  {
    path: '/pilgrimage-tour-packages-hyderabad',
    out: 'pilgrimage-tour-packages-hyderabad/index.html',
    priority: '0.8',
  },
  {
    path: '/holiday-packages-from-hyderabad',
    out: 'holiday-packages-from-hyderabad/index.html',
    priority: '0.8',
  },
  {
    path: '/corporate-cab-services-hyderabad',
    out: 'corporate-cab-services-hyderabad/index.html',
    priority: '0.8',
  },
  { path: '/contact-us', out: 'contact-us/index.html', priority: '0.7' },
]

for (const area of corporateAreas) {
  routes.push({
    path: area.path,
    out: `corporate-cab-services-hyderabad/${area.slug}/index.html`,
    priority: '0.6',
  })
}

for (const area of localCabAreas) {
  routes.push({
    path: area.path,
    out: `local-cab-services-hyderabad/${area.slug}/index.html`,
    priority: '0.6',
  })
}

for (const area of airportAreas) {
  routes.push({
    path: area.path,
    out: `airport-cab-services-hyderabad/${area.slug}/index.html`,
    priority: '0.6',
  })
}

const today = new Date().toISOString().slice(0, 10)
const urls = []

for (const route of routes) {
  const appHtml = render(route.path)
  let html = template.replace('<!--app-html-->', appHtml)
  html = html.replace('<!--seo-->', buildSeo(route.path))

  const outPath = path.join(dist, route.out)
  await mkdir(path.dirname(outPath), { recursive: true })
  await writeFile(outPath, html, 'utf8')

  urls.push(`  <url>
    <loc>${company.baseUrl}${route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${route.priority}</priority>
  </url>`)
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
await writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8')

const robots = `User-agent: *
Allow: /

Sitemap: ${company.baseUrl}/sitemap.xml
`
await writeFile(path.join(dist, 'robots.txt'), robots, 'utf8')

console.log(`Prerendered ${routes.length} pages: ${routes.map((route) => route.path).join(', ')}`)
console.log(`Titles: ${routes.map((route) => seoForPath(route.path).title).join(' | ')}`)
