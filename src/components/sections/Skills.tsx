import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../../content/projects'
import { skillCategories, type Skill } from '../../content/skills'
import { Section } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

const ALL = 'all'
const tabs = [{ id: ALL, label: 'All skills', blurb: 'Everything, grouped by what it’s for.' }, ...skillCategories]
const projectTitle = Object.fromEntries(projects.map((p) => [p.slug, p.title]))

/**
 * Skills explorer: category tabs, plus a "project lens" that highlights the
 * skills a given project actually uses. No ratings or progress bars.
 */
export function Skills() {
  const [active, setActive] = useState<string>(ALL)
  const [lens, setLens] = useState<string | null>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const uid = useId()

  const matches = (s: Skill) => !lens || (s.usedIn ?? []).includes(lens)
  const countFor = (id: string) => {
    const list = id === ALL ? skillCategories.flatMap((c) => c.skills) : skillCategories.find((c) => c.id === id)!.skills
    return { total: list.length, hit: list.filter(matches).length }
  }

  // WAI-ARIA tabs keyboard pattern: arrows move between tabs, Home/End jump.
  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const last = tabs.length - 1
    const next =
      e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null
    if (next === null) return
    e.preventDefault()
    setActive(tabs[next].id)
    tabRefs.current[next]?.focus()
  }

  const current = tabs.find((t) => t.id === active)!

  return (
    <Section id="skills" labelledBy="skills-title">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <SectionHeading id="skills-title" index="04" trace="skills.index" title="The toolkit." />
        </div>
        <p className="text-lg text-muted lg:col-span-5 lg:col-start-8" data-reveal>
          Grouped by what each tool is for. Pick a project below to see which skills it actually puts to work.
        </p>
      </div>

      {/* project lens */}
      <div className="mt-12 flex flex-wrap items-center gap-2" data-reveal role="group" aria-label="Highlight skills used in a project">
        <span className="trace mr-2">lens:</span>
        {[null, ...projects.map((p) => p.slug)].map((slug) => {
          const on = lens === slug
          return (
            <button
              key={slug ?? 'none'}
              type="button"
              aria-pressed={on}
              onClick={() => setLens(slug)}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                on ? 'border-accent bg-accent/10 text-text' : 'border-line text-muted hover:border-line-strong hover:text-text'
              }`}
            >
              {slug ? projectTitle[slug] : 'No lens'}
            </button>
          )
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8" data-reveal>
        {/* category tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          aria-orientation="vertical"
          className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:col-span-4 lg:flex-col lg:overflow-visible lg:border-l lg:border-line lg:pb-0"
        >
          {tabs.map((t, i) => {
            const selected = t.id === active
            const { total, hit } = countFor(t.id)
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                role="tab"
                id={`${uid}-tab-${t.id}`}
                aria-selected={selected}
                aria-controls={`${uid}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(t.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`relative flex shrink-0 items-center justify-between gap-6 rounded-md px-4 py-2.5 text-left text-sm whitespace-nowrap transition-colors lg:rounded-none lg:rounded-r-md lg:py-3 ${
                  selected ? 'text-text' : 'text-muted hover:text-text'
                }`}
              >
                {selected && (
                  <m.span
                    layoutId={`${uid}-tab-bg`}
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-md border border-line bg-surface lg:rounded-none lg:rounded-r-md lg:border-y-0 lg:border-r-0 lg:border-l-2 lg:border-l-accent"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                  />
                )}
                <span className={i === 0 ? 'font-medium' : ''}>{t.label}</span>
                <span className="font-mono text-xs text-muted">{lens ? `${hit}/${total}` : total}</span>
              </button>
            )
          })}
        </div>

        {/* panel */}
        <div
          role="tabpanel"
          id={`${uid}-panel`}
          aria-labelledby={`${uid}-tab-${active}`}
          className="min-h-[22rem] rounded-xl border border-line bg-surface/50 p-6 sm:p-8 lg:col-span-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <p className="trace mb-6">{current.blurb}</p>
              {active === ALL ? (
                <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                  {skillCategories.map((c) => (
                    <div key={c.id}>
                      <h3 className="mb-3 font-display text-lg font-semibold text-text">{c.label}</h3>
                      <ul className="flex flex-wrap gap-2">
                        {c.skills.map((s) => (
                          <li
                            key={s.name}
                            className={`rounded-md border px-2.5 py-1 text-sm transition-opacity duration-300 ${
                              lens && matches(s)
                                ? 'border-signal/60 text-text'
                                : 'border-line text-muted'
                            } ${matches(s) ? '' : 'opacity-35'}`}
                          >
                            {s.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {skillCategories
                    .find((c) => c.id === active)!
                    .skills.map((s) => (
                      <li
                        key={s.name}
                        className={`flex flex-col gap-2 py-4 transition-opacity duration-300 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 ${
                          matches(s) ? '' : 'opacity-35'
                        }`}
                      >
                        <div>
                          <span className="font-display text-lg font-medium text-text">{s.name}</span>
                          {s.note && <span className="ml-2 text-sm text-muted">{s.note}</span>}
                        </div>
                        {s.usedIn && s.usedIn.length > 0 && (
                          <ul className="flex flex-wrap gap-1.5 sm:justify-end" aria-label={`Projects using ${s.name}`}>
                            {s.usedIn.map((slug) => (
                              <li key={slug}>
                                <Link
                                  to={`/projects/${slug}/`}
                                  className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[0.7rem] transition-colors hover:border-accent hover:text-accent ${
                                    lens === slug ? 'border-signal/60 text-signal' : 'border-line text-muted'
                                  }`}
                                >
                                  {projectTitle[slug]}
                                  <ArrowUpRight aria-hidden="true" className="size-3" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                </ul>
              )}
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
