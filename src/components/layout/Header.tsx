import { Menu } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '../../content/profile'
import { headerNav, sections } from '../../content/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { LogoMark } from './Logo'
import { MobileMenu } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'

const sectionIds: string[] = sections.map((s) => s.id)
const navItems = headerNav.map((id) => sections.find((s) => s.id === id)!)

export function Header() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const active = useActiveSection(onHome ? sectionIds : [])
  const [open, setOpen] = useState(false)

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3 rounded-lg" aria-label={`${profile.name} — home`}>
          <LogoMark />
          <span className="font-display text-[1.05rem] font-semibold tracking-tight text-text">
            {profile.name}
            <span className="ml-2 hidden font-mono text-xs font-normal text-muted sm:inline">/ ml · ai</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = onHome && active === item.id
              return (
                <li key={item.id}>
                  <Link
                    to={`/#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
                      isActive ? 'text-text' : 'text-muted hover:text-text'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-px h-px bg-accent transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg border border-line text-muted hover:text-text md:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
    {/* Outside <header>: its backdrop blur would otherwise trap the fixed-position menu inside the bar. */}
    <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}
