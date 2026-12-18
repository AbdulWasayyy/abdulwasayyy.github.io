import { Award, CheckCircle2 } from 'lucide-react'
import { courses } from '../../content/courses'
import { Section } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

/** Courses & certifications completed (edit in src/content/courses.ts). */
export function Courses() {
  return (
    <Section id="courses" labelledBy="courses-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionHeading
            id="courses-title"
            index="06"
            trace="courses.cert"
            title="Certifications."
            intro="Courses I’ve completed alongside my degree."
          />
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:self-end">
          {courses.map((c, i) => (
            <li
              key={c.id}
              className="group flex flex-col rounded-xl border border-line bg-surface/50 p-6 transition-colors hover:border-line-strong"
              data-reveal
              style={{ ['--reveal-delay' as string]: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-lg border border-line bg-bg text-accent transition-colors group-hover:border-accent">
                  <Award aria-hidden="true" className="size-6" strokeWidth={1.5} />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-signal/50 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-signal">
                  <CheckCircle2 aria-hidden="true" className="size-3.5" />
                  Completed
                </span>
              </div>
              <h3 className="mt-8 font-display text-2xl font-semibold text-text sm:text-3xl">{c.title}</h3>
              <p className="trace mt-3">
                {c.provider} · {c.platform}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
