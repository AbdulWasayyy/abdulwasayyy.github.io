import { X } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../../content/profile'
import { sections } from '../../content/site'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'

interface Props {
  open: boolean
  onClose: () => void
}

/** Full-screen mobile navigation. Closes on Escape, on link click and on the close button. */
export function MobileMenu({ open, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      // keep keyboard focus inside the open menu
      if (e.key === 'Tab') {
        const focusable = document.querySelectorAll<HTMLElement>('#mobile-menu a, #mobile-menu button')
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-50 flex flex-col bg-bg md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="bg-grid absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <span className="trace">menu / sections</span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="grid size-10 place-items-center rounded-lg border border-line text-muted hover:text-text"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ol className="space-y-1">
              {sections.map((s, i) => (
                <m.li
                  key={s.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.25 }}
                >
                  <Link
                    to={`/#${s.id}`}
                    onClick={onClose}
                    className="flex items-baseline gap-4 rounded-lg py-2.5 font-display text-3xl font-semibold text-text"
                  >
                    <span className="w-8 font-mono text-xs font-normal text-accent">
                      {String(i).padStart(2, '0')}
                    </span>
                    {s.label}
                  </Link>
                </m.li>
              ))}
            </ol>
          </nav>
          <div className="flex gap-3 border-t border-line px-5 py-5 text-muted">
            <a href={profile.github.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-text">
              <GitHubIcon /> GitHub
            </a>
            <a href={profile.linkedin.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-text">
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
