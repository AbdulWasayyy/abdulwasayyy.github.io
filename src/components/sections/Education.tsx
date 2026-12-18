import { GraduationCap } from 'lucide-react'
import { education } from '../../content/education'
import { Section } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  return (
    <Section id="education" labelledBy="education-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading id="education-title" index="05" trace="education.log" title="Education." />
        </div>

        <ol className="relative lg:col-span-7 lg:col-start-6">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-line sm:left-[calc(10rem+7px)]" />
          {education.map((e, i) => {
            const current = e.status === 'In progress'
            return (
              <li
                key={e.qualification}
                className="relative grid gap-2 pb-12 pl-10 last:pb-0 sm:grid-cols-[10rem_1fr] sm:gap-0 sm:pl-0"
                data-reveal
                style={{ ['--reveal-delay' as string]: `${i * 90}ms` }}
              >
                <p className="font-mono text-sm whitespace-nowrap text-muted sm:pt-1 sm:pr-8">{e.period}</p>

                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 left-0 grid size-[15px] place-items-center rounded-full border sm:left-40 ${
                    current ? 'border-signal bg-bg' : 'border-line-strong bg-bg'
                  }`}
                >
                  <span className={`size-[7px] rounded-full ${current ? 'bg-signal motion-safe:animate-pulse' : 'bg-line-strong'}`} />
                </span>

                <div className="sm:pl-10">
                  <h3 className="font-display text-2xl font-semibold text-text sm:text-3xl">{e.qualification}</h3>
                  <p className="mt-2 text-muted">
                    <GraduationCap aria-hidden="true" className="mr-2 inline size-4 -translate-y-px" />
                    {e.institution}
                    {e.location && `, ${e.location}`}
                  </p>
                  <p
                    className={`mt-4 inline-flex rounded-full border px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider ${
                      current ? 'border-signal/50 text-signal' : 'border-line-strong text-muted'
                    }`}
                  >
                    {e.status}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
