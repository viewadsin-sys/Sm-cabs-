import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
import { allPaths, seoForPath, sitemapEntries, pageInventory } from './utils/routing'
import { renderSeoHtml, SITE_URL } from './utils/seo'

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}

export { allPaths, seoForPath, sitemapEntries, pageInventory, renderSeoHtml, SITE_URL }
