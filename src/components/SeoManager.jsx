import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { applySeo } from '../utils/seo'
import { seoForPath } from '../utils/routing'

export default function SeoManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    applySeo(seoForPath(pathname))
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}
