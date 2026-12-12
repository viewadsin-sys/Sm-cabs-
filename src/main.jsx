import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { resolveRoute } from './routes.js'
import './index.css'

document.documentElement.classList.add('js')

const container = document.getElementById('root')
const path = window.location.pathname

// Load the page code first, so the server HTML stays visible during hydration.
resolveRoute(path)
  .loader()
  .catch(() => {})
  .finally(() => {
    if (container.hasChildNodes()) {
      hydrateRoot(container, <App path={path} />)
    } else {
      createRoot(container).render(<App path={path} />)
    }
  })
