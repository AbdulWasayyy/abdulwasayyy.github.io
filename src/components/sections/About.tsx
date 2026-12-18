import { profile } from '../../content/profile'
import { Section } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionHeading
            id="about-title"
            index="01"
            trace="about.md"
            title={
              <>
                Practical AI,
                <br />
                built in Python.
              </>
            }
          />
        </div>

        <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-7 lg:pt-12">
          {profile.about.map((para, i) => (
            <p key={i} data-reveal style={{ ['--reveal-delay' as string]: `${i * 60}ms` }} className={i === 0 ? 'text-text' : ''}>
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* focus areas as a "spec table" rather than a row of identical cards */}
      <div className="mt-20 lg:mt-24" data-reveal>
        <h3 className="trace mb-5">focus.areas</h3>
        <dl className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {profile.focus.map((f, i) => (
            <div
              key={f.label}
              className="group relative border-b border-line py-6 sm:pr-6 sm:[&:nth-child(odd)]:border-r lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <span aria-hidden="true" className="font-mono text-xs text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <dt className="mt-3 font-display text-xl font-semibold text-text">{f.label}</dt>
              <dd className="mt-2 text-sm text-muted">{f.detail}</dd>
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full lg:group-[:not(:first-child)]:left-6"
              />
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
