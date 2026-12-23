import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildSeo, seoForPath } from '../src/utils/seo.js'
import { company } from '../src/config/company.js'
import { blogPosts } from '../src/data/blogPosts.js'
import { corporateAreas } from '../src/data/corporateAreas.js'
import { localCabAreas } from '../src/data/localCabAreas.js'
import { airportAreas } from '../src/data/airportAreas.js'
import { vehiclePages } from '../src/data/vehiclePages.js'
import { vehicleLocationPages } from '../src/data/vehicleLocationPages.js'

const root = path.dirname(fileURLToPath(new URL('.', import.meta.url)))
const dist = path.join(root, 'dist')

const { render, preload } = await import(path.join(root, 'dist-ssr', 'entry-server.js'))

await preload()

const template = await readFile(path.join(dist, 'index.html'), 'utf8')

// Width of every image, written by scripts/optimize-images.mjs.
let imageSizes = {}
try {
  imageSizes = JSON.parse(await readFile(path.join(root, 'scripts', 'image-sizes.json'), 'utf8'))
} catch {
  imageSizes = {}
}

// How wide the picture is drawn. It follows the grid around the picture.
const fullWidth = '100vw'
const halfWidth = '(min-width: 1024px) 50vw, 100vw'
const gridSizes = [
  [/(?:lg|xl):grid-cols-4/, '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'],
  [/(?:lg|xl):grid-cols-3/, '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'],
]

function widthFor(html, offset, heroOffset) {
  if (offset === heroOffset) return fullWidth
  const nearby = html.slice(Math.max(0, offset - 2500), offset)
  const grid = [...nearby.matchAll(/class="[^"]*grid-cols-[^"]*"/g)].at(-1)?.[0] || ''
  return gridSizes.find(([pattern]) => pattern.test(grid))?.[1] || halfWidth
}

const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1]

// Add the 800 px copy as a second choice, so phones take the smaller file.
// The hero picture also gets the first download slot.
function addImageSources(html) {
  const heroOffset = html.indexOf('<img', html.indexOf('<main'))
  let hero = ''
  const output = html.replace(/<img\b[^>]*>/g, (tag, offset) => {
    const src = attr(tag, 'src')
    if (!src) return tag

    const small = src.replace(/\.webp$/, '-800.webp')
    let next = tag
    if (imageSizes[src] && imageSizes[small]) {
      const sizes = widthFor(html, offset, heroOffset)
      next = next.replace(
        /\bsrc="[^"]+"/,
        (value) =>
          `${value} srcset="${small} ${imageSizes[small]}w, ${src} ${imageSizes[src]}w" sizes="${sizes}"`,
      )
    }

    if (offset === heroOffset) {
      next = next.replace(' loading="lazy"', '').replace('<img', '<img fetchpriority="high"')
      hero = next
    }
    return next
  })
  return { html: output, hero }
}

// Ask the browser for the hero picture before it reads the body.
function heroPreload(html, hero) {
  const src = attr(hero, 'src')
  if (!src) return html
  const srcset = attr(hero, 'srcset')
  const sizes = attr(hero, 'sizes')
  const link =
    `<link rel="preload" as="image" href="${src}"` +
    (srcset ? ` imagesrcset="${srcset}"` : '') +
    (sizes ? ` imagesizes="${sizes}"` : '') +
    ' fetchpriority="high" />'
  return html.replace('</head>', `${link}</head>`)
}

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
    path: '/cabs-to-hyderabad',
    out: 'cabs-to-hyderabad/index.html',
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
  { path: '/blogs', out: 'blogs/index.html', priority: '0.8' },
  { path: '/contact-us', out: 'contact-us/index.html', priority: '0.7' },
  { path: '/404', out: '404.html', priority: '0.1', noindex: true },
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

for (const vehicle of vehiclePages) {
  routes.push({
    path: `/${vehicle.slug}`,
    out: `${vehicle.slug}/index.html`,
    priority: '0.7',
  })
}

for (const page of vehicleLocationPages) {
  routes.push({
    path: page.path,
    out: `${page.parentPath.slice(1)}/${page.areaSlug}/index.html`,
    priority: '0.6',
  })
}

for (const post of blogPosts) {
  routes.push({
    path: `/blogs/${post.slug}`,
    out: `blogs/${post.slug}/index.html`,
    priority: '0.7',
  })
}

const today = new Date().toISOString().slice(0, 10)
const urls = []

for (const route of routes) {
  const appHtml = await render(route.path)
  const images = addImageSources(appHtml)
  let html = template.replace('<!--app-html-->', images.html)
  html = html.replace('<!--seo-->', buildSeo(route.path))
  html = heroPreload(html, images.hero)

  const outPath = path.join(dist, route.out)
  await mkdir(path.dirname(outPath), { recursive: true })
  await writeFile(outPath, html, 'utf8')

  if (route.noindex) continue

  urls.push(`  <url>
    <loc>${company.baseUrl}${route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${route.priority}</priority>
  </url>`)
}

// A copy inside a folder, so a host worker can serve the page for unknown paths.
// The clean URL /404.html is redirected by some hosts, and /404/ is not.
await mkdir(path.join(dist, '404'), { recursive: true })
await writeFile(
  path.join(dist, '404', 'index.html'),
  await readFile(path.join(dist, '404.html'), 'utf8'),
  'utf8',
)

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
