import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost'

const styles: Record<Variant, string> = {
  primary:
    'bg-accent text-accent-ink hover:bg-[color-mix(in_srgb,var(--accent)_88%,white)] shadow-[0_0_0_1px_var(--accent)]',
  secondary: 'border border-line-strong text-text hover:border-accent hover:text-accent bg-surface/40',
  ghost: 'text-muted hover:text-text',
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-colors duration-200'

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  variant?: Variant
  children: ReactNode
}

/** A link styled as a button. Internal paths use the router; external links open in a new tab. */
export function ButtonLink({ href, variant = 'primary', className = '', children, ...rest }: Props) {
  const cls = `${base} ${styles[variant]} ${className}`
  const external = /^(https?:|mailto:)/.test(href)
  // Static files (PDFs, images) are served directly, not by the router.
  const isFile = /\.[a-z0-9]+$/i.test(href)
  if (isFile) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  }
  if (external) {
    const newTab = href.startsWith('http')
    return (
      <a href={href} className={cls} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link to={href} className={cls} {...rest}>
      {children}
    </Link>
  )
}

/** Same look as ButtonLink, but visibly unavailable (for content not yet supplied). */
export function ButtonDisabled({ children, note }: { children: ReactNode; note: string }) {
  return (
    <span
      role="link"
      aria-disabled="true"
      title={note}
      className={`${base} cursor-not-allowed border border-dashed border-line-strong text-muted`}
    >
      {children}
      <span className="font-mono text-[0.65rem] uppercase tracking-wider text-warn">{note}</span>
    </span>
  )
}
