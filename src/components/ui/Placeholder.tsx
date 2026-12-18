import { PencilLine } from 'lucide-react'
import type { ReactNode } from 'react'

/**
 * A clearly labelled "to be added" marker. Used wherever real content
 * (photo, resume, URLs, dates) hasn't been supplied yet — never fake data.
 */
export function Placeholder({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-md border border-dashed border-warn/60 px-2.5 py-1 font-mono text-xs text-warn ${className}`}
    >
      <PencilLine aria-hidden="true" className="size-3.5 shrink-0" />
      <span>{children}</span>
    </span>
  )
}
