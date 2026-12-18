import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Router-aware scrolling: jump to #section when the URL has a hash
 * (including links like /#projects from a project page), otherwise
 * start new pages at the top.
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
        return
      }
    }
    // New page: jump straight to the top (no smooth scroll between pages).
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  return null
}
