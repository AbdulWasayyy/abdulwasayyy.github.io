import { CircuitBoard, Cpu } from 'lucide-react'
import { currentlyExploring, futureExperiments } from '../../content/exploring'
import { Section } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

const experimentIcon: Record<string, typeof Cpu> = { ESP32: Cpu, Arduino: CircuitBoard }

/** Learning in progress, and planned experiments — clearly separate from finished work. */
export function Exploring() {
  return (
    <Section id="exploring" labelledBy="exploring-title">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <SectionHeading id="exploring-title" index="07" trace="exploring.now" title="Currently exploring." />
        </div>
        <p className="text-lg text-muted lg:col-span-4 lg:col-start-9" data-reveal>
          Areas I’m actively learning about. These are directions of study, not finished projects.
        </p>
      </div>

      <ul className="mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3" data-reveal>
        {currentlyExploring.map((t) => (
          <li key={t.title} className="group border-b border-line py-6 sm:pr-8">
            <h3 className="flex items-center gap-3 font-display text-xl font-semibold text-text">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-signal transition-transform group-hover:scale-150" />
              {t.title}
            </h3>
            <p className="mt-2 pl-[1.125rem] text-sm text-muted">{t.detail}</p>
          </li>
        ))}
      </ul>

      {/* future experiments */}
      <div className="mt-24 grid gap-10 lg:grid-cols-12 lg:gap-8" data-reveal>
        <div className="lg:col-span-4">
          <h3 className="font-display text-3xl font-semibold text-text sm:text-4xl">Future experiments</h3>
          <p className="mt-4 text-muted">
            Next on the bench: getting hands-on with hardware.
          </p>
          <p className="mt-4 inline-flex rounded-full border border-dashed border-warn/60 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-warn">
            Planned — no completed projects yet
          </p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {futureExperiments.map((x) => {
            const Icon = experimentIcon[x.title] ?? Cpu
            return (
              <li key={x.title} className="rounded-xl border border-dashed border-line-strong p-6">
                <div className="flex items-center justify-between">
                  <Icon aria-hidden="true" className="size-6 text-muted" strokeWidth={1.4} />
                  <span className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">{x.status}</span>
                </div>
                <h4 className="mt-6 font-display text-2xl font-semibold text-text">{x.title}</h4>
                <p className="mt-2 text-sm text-muted">{x.detail}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
