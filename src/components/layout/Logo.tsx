/** Monogram mark: three connected nodes — a tiny pipeline. Also used for the favicon. */
export function LogoMark({ className = 'size-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="30" height="30" rx="8" fill="var(--surface)" stroke="var(--line-strong)" />
      <path d="M9 21 L16 11 L23 21" fill="none" stroke="var(--muted)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="9" cy="21" r="2.6" fill="var(--text)" />
      <circle cx="16" cy="11" r="2.6" fill="var(--accent)" />
      <circle cx="23" cy="21" r="2.6" fill="var(--signal)" />
    </svg>
  )
}
