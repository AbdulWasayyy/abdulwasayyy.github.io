import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { processIntro, processSteps } from '../../content/process'
import { projects } from '../../content/projects'
import { Section } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

const projectTitle = Object.fromEntries(projects.map((p) => [p.slug, p.title]))

/** "How I build AI systems" — a general approach, drawn as a pipeline of stages. */
export function Method() {
  return (
    <Section id="method" labelledBy="method-title">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <SectionHeading id="method-title" index="03" trace="method.flow" title="How I build AI systems." />
        </div>
        <p className="text-lg text-muted lg:col-span-4 lg:col-start-9" data-reveal>
          {processIntro}
        </p>
      </div>

      <ol className="mt-16 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((step, i) => (
          <li
            key={step.title}
            className="group relative border-t border-line pt-8 pb-12"
            data-reveal
            style={{ ['--reveal-delay' as string]: `${(i % 3) * 80}ms` }}
          >
            {/* stage node sitting on the pipe */}
            <span
              aria-hidden="true"
              className="absolute -top-[7px] left-0 size-[13px] rounded-full border border-line-strong bg-bg transition-colors duration-300 group-hover:border-accent group-hover:bg-accent"
            />
            <span aria-hidden="true" className="absolute -top-px left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />

            <p className="font-mono text-xs text-accent">stage.{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-text">{step.title}</h3>
            <p className="mt-3 text-muted">{step.detail}</p>
            {step.example && (
              <p className="mt-5 text-sm">
                <span className="trace">e.g. </span>
                <Link
                  to={`/projects/${step.example.projectSlug}/`}
                  className="inline-flex items-baseline gap-1 text-text underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {step.example.text}
                  <span className="sr-only"> — {projectTitle[step.example.projectSlug]}</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5 self-center" />
                </Link>
              </p>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}
