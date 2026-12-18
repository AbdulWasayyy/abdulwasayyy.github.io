import type { ReactNode } from 'react'

interface Props {
  /** Two-digit index, e.g. "03". */
  index: string
  /** Monospace trace label, e.g. "systems.featured". */
  trace: string
  title: ReactNode
  intro?: ReactNode
  id?: string
  className?: string
}

/**
 * Section heading: a small trace label ([03] systems.featured) above a large
 * display title. The trace labels echo how a pipeline logs its stages.
 */
export function SectionHeading({ index, trace, title, intro, id, className = '' }: Props) {
  return (
    <header className={`max-w-3xl ${className}`} data-reveal>
      <p className="trace mb-4 flex items-center gap-3">
        <span className="text-accent">[{index}]</span>
        <span>{trace}</span>
        <span aria-hidden="true" className="h-px w-12 bg-line-strong" />
      </p>
      <h2 id={id} className="text-4xl font-semibold text-text sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>}
    </header>
  )
}
