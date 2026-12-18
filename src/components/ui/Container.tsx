import type { ReactNode } from 'react'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>
}

/** A home-page section with consistent spacing and an anchor id for navigation. */
export function Section({
  id,
  labelledBy,
  children,
  className = '',
}: {
  id: string
  labelledBy: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative border-t border-line/70 py-24 sm:py-32 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}
