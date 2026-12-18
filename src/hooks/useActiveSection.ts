import { useEffect, useState } from 'react'

/**
 * Returns the id of the section crossing a thin horizontal band of the viewport.
 * Default band: the middle of the screen (good for long home-page sections).
 */
export function useActiveSection(ids: readonly string[], rootMargin = '-45% 0px -54% 0px') {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (!els.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids, rootMargin])

  return active
}
