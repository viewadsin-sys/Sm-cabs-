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
    path: '/hyderabad-to-jogulamba-cab',
    out: 'hyderabad-to-jogulamba-cab/index.html',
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
    path: '/hyderabad-to-udupi-cab',
    out: 'hyderabad-to-udupi-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-murudeshwara-cab',
    out: 'hyderabad-to-murudeshwara-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-gokarna-cab',
    out: 'hyderabad-to-gokarna-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-karkala-cab',
    out: 'hyderabad-to-karkala-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-kotilingeshwara-cab',
    out: 'hyderabad-to-kotilingeshwara-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-hampi-cab',
    out: 'hyderabad-to-hampi-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-madurai-cab',
    out: 'hyderabad-to-madurai-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-kanyakumari-cab',
    out: 'hyderabad-to-kanyakumari-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-kanchipuram-cab',
    out: 'hyderabad-to-kanchipuram-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-tiruvannamalai-cab',
    out: 'hyderabad-to-tiruvannamalai-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-kumbakonam-cab',
    out: 'hyderabad-to-kumbakonam-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-kottayam-cab',
    out: 'hyderabad-to-kottayam-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-thrissur-cab',
    out: 'hyderabad-to-thrissur-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-sabarimala-cab',
    out: 'hyderabad-to-sabarimala-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-ananthapadmanabha-cab',
    out: 'hyderabad-to-ananthapadmanabha-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-thanjavur-cab',
    out: 'hyderabad-to-thanjavur-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/destinations/telangana',
    out: 'destinations/telangana/index.html',
    priority: '0.9',
  },
  {
    path: '/destinations/goa',
    out: 'destinations/goa/index.html',
    priority: '0.9',
  },
  {
    path: '/destinations/kerala',
    out: 'destinations/kerala/index.html',
    priority: '0.9',
  },
  {
    path: '/destinations/tamil-nadu',
    out: 'destinations/tamil-nadu/index.html',
    priority: '0.9',
  },
  {
    path: '/destinations/karnataka',
    out: 'destinations/karnataka/index.html',
    priority: '0.9',
  },
  {
    path: '/destinations/andhra-pradesh',
    out: 'destinations/andhra-pradesh/index.html',
    priority: '0.9',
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
    path: '/hyderabad-to-ooty-cab',
    out: 'hyderabad-to-ooty-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-coorg-cab',
    out: 'hyderabad-to-coorg-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-kodaikanal-cab',
    out: 'hyderabad-to-kodaikanal-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-munnar-cab',
    out: 'hyderabad-to-munnar-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/vijayawada-to-hyderabad-cab',
    out: 'vijayawada-to-hyderabad-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/tirupati-to-hyderabad-cab',
    out: 'tirupati-to-hyderabad-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/warangal-to-hyderabad-cab',
    out: 'warangal-to-hyderabad-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/srisailam-to-hyderabad-cab',
    out: 'srisailam-to-hyderabad-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/mancherial-to-hyderabad-cab',
    out: 'mancherial-to-hyderabad-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/rajahmundry-to-hyderabad-cab',
    out: 'rajahmundry-to-hyderabad-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/bangalore-to-hyderabad-cab',
    out: 'bangalore-to-hyderabad-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/kurnool-to-hyderabad-cab',
    out: 'kurnool-to-hyderabad-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/khammam-to-hyderabad-cab',
    out: 'khammam-to-hyderabad-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-warangal-cab',
    out: 'hyderabad-to-warangal-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-rajahmundry-cab',
    out: 'hyderabad-to-rajahmundry-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-bangalore-cab',
    out: 'hyderabad-to-bangalore-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-kurnool-cab',
    out: 'hyderabad-to-kurnool-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-khammam-cab',
    out: 'hyderabad-to-khammam-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-mancherial-cab',
    out: 'hyderabad-to-mancherial-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-yaganti-cab',
    out: 'hyderabad-to-yaganti-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-sightseeing-cab',
    out: 'hyderabad-sightseeing-cab/index.html',
    priority: '0.8',
  },
  {
    path: '/hyderabad-to-vikarabad-cab',
    out: 'hyderabad-to-vikarabad-cab/index.html',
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
  {
    path: '/one-way-cab-services-hyderabad',
    out: 'one-way-cab-services-hyderabad/index.html',
    priority: '0.8',
  },
  {
    path: '/round-trip-cab-services-hyderabad',
    out: 'round-trip-cab-services-hyderabad/index.html',
    priority: '0.8',
  },
  {
    path: '/multi-day-tour-packages-hyderabad',
    out: 'multi-day-tour-packages-hyderabad/index.html',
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
