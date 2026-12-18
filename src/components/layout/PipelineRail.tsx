import { sections } from '../../content/site'
import { useActiveSection } from '../../hooks/useActiveSection'

const ids: string[] = sections.map((s) => s.id)

/**
 * The signature navigation device: the page as a pipeline. Each section is a
 * node; nodes "complete" as you scroll past them. Desktop (xl+) only — smaller
 * screens get the thin progress bar instead.
 */
export function PipelineRail() {
  const active = useActiveSection(ids)
  const activeIndex = Math.max(0, ids.indexOf(active))

  return (
    <nav
      aria-label="Page sections"
      className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block 2xl:left-8"
    >
      <ol className="relative flex flex-col gap-4">
        {/* the pipe */}
        <span aria-hidden="true" className="absolute left-[5px] top-1 bottom-1 w-px bg-line" />
        <span
          aria-hidden="true"
          className="absolute left-[5px] top-1 w-px bg-accent transition-[height] duration-500"
          style={{ height: `calc(${(activeIndex / (ids.length - 1)) * 100}% - 4px)` }}
        />
        {sections.map((s, i) => {
          const done = i < activeIndex
          const current = i === activeIndex
          return (
            <li key={s.id} className="relative">
              <a
                href={`#${s.id}`}
                aria-current={current ? 'true' : undefined}
                className="group flex items-center gap-3 rounded"
              >
                <span
                  aria-hidden="true"
                  className={`relative z-10 block size-[11px] rounded-full border transition-all duration-300 ${
                    current
                      ? 'border-accent bg-accent shadow-[0_0_0_4px_color-mix(in_srgb,var(--accent)_22%,transparent)]'
                      : done
                        ? 'border-accent bg-bg'
                        : 'border-line-strong bg-bg group-hover:border-muted'
                  }`}
                />
                <span
                  className={`font-mono text-[0.68rem] whitespace-nowrap transition-opacity duration-200 ${
                    current ? 'text-text 2xl:opacity-100' : 'text-muted'
                  } opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100`}
                >
                  {s.rail}
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
