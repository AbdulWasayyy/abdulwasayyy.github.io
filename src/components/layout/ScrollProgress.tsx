import { useEffect, useRef } from 'react'

/** Thin progress bar under the header. Updates via a ref, so scrolling never re-renders React. */
export function ScrollProgress({ className = '' }: { className?: string }) {
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div aria-hidden="true" className={`fixed inset-x-0 top-16 z-40 h-0.5 ${className}`}>
      <div ref={bar} className="h-full origin-left bg-gradient-to-r from-accent to-signal" style={{ transform: 'scaleX(0)' }} />
    </div>
  )
}
