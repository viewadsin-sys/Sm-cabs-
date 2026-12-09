import { company } from '../config/company'

export const SITE_URL = company.baseUrl

export function assetUrl(path) {
  if (!path) return `${SITE_URL}/images/hero-highway.jpg`
  if (path.startsWith('http')) return path
  return `${SITE_URL}${path}`
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Builds the SEO payload for a page. The same object feeds the client-side
 * head manager and the static prerenderer, so titles and structured data can
 * never drift apart.
 */
export function buildSeo({
  title,
  description,
  path,
  image,
  breadcrumbs = [],
  faqs = [],
  place,
  type = 'website',
  focusKeyword = '',
  secondaryKeywords = [],
}) {
  const canonical = `${SITE_URL}${path === '/' ? '' : path}`
  const absoluteImage = assetUrl(image)
  const keywords = [focusKeyword, ...secondaryKeywords].filter(Boolean)
  const graph = [
    {
      '@type': 'TravelAgency',
      '@id': `${SITE_URL}/#organization`,
      name: company.name,
      url: SITE_URL,
      telephone: company.phoneDisplay,
      email: company.email,
      image: `${SITE_URL}/images/cab-suv.jpg`,
      areaServed: company.serviceStates.map((name) => ({ '@type': 'State', name })),
      address: {
        '@type': 'PostalAddress',
        addressLocality: company.city,
        addressRegion: company.state,
        addressCountry: company.country,
      },
    },
  ]

  if (breadcrumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: `${SITE_URL}${crumb.to === '/' ? '' : crumb.to}`,
      })),
    })
  }

  if (place) {
    const node = {
      '@type': place.type || 'TouristDestination',
      name: place.name,
      description: place.description,
      url: canonical,
      image: absoluteImage,
    }
    if (place.containedIn) {
      node.containedInPlace = { '@type': 'AdministrativeArea', name: place.containedIn }
    }
    if (place.addressLocality) {
      node.address = {
        '@type': 'PostalAddress',
        addressLocality: place.addressLocality,
        addressRegion: place.addressRegion,
        addressCountry: 'IN',
      }
    }
    graph.push(node)
  }

  if (faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    })
  }

  return {
    title,
    description,
    canonical,
    image: absoluteImage,
    type,
    breadcrumbs,
    focusKeyword,
    secondaryKeywords,
    keywords,
    jsonLd: { '@context': 'https://schema.org', '@graph': graph },
  }
}

/** Serialises the SEO payload into head tags for the prerendered HTML. */
export function renderSeoHtml(seo) {
  const json = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')
  return [
    `<title>${escapeAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escapeAttr(seo.keywords.join(', '))}" />`,
    `<link rel="canonical" href="${escapeAttr(seo.canonical)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta property="og:site_name" content="${escapeAttr(company.name)}" />`,
    `<meta property="og:type" content="${escapeAttr(seo.type)}" />`,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(seo.canonical)}" />`,
    `<meta property="og:image" content="${escapeAttr(seo.image)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(seo.image)}" />`,
    `<script type="application/ld+json" data-seo="jsonld">${json}</script>`,
  ].join('\n    ')
}

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value))
}

/** Applies the SEO payload to the live document during client navigation. */
export function applySeo(seo) {
  if (typeof document === 'undefined') return
  document.title = seo.title

  upsertMeta('meta[name="description"]', { name: 'description', content: seo.description })
  upsertMeta('meta[name="keywords"]', { name: 'keywords', content: seo.keywords.join(', ') })
  upsertMeta('meta[name="robots"]', { name: 'robots', content: 'index, follow, max-image-preview:large' })
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title })
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: seo.description })
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: seo.type })
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: seo.canonical })
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: seo.image })
  upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: company.name })
  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title })
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: seo.description })
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: seo.image })

  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', seo.canonical)

  document.head.querySelectorAll('script[data-seo="jsonld"]').forEach((node) => node.remove())
  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.dataset.seo = 'jsonld'
  script.textContent = JSON.stringify(seo.jsonLd)
  document.head.appendChild(script)
}
