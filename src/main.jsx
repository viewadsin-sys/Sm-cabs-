import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

document.documentElement.classList.add('js')

const container = document.getElementById('root')
const path = window.location.pathname

if (container.hasChildNodes()) {
  hydrateRoot(container, <App path={path} />)
} else {
  createRoot(container).render(<App path={path} />)
}
