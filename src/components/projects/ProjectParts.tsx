import { ArrowRight, ExternalLink } from 'lucide-react'
import type { Project } from '../../content/projects'
import { GitHubIcon } from '../ui/BrandIcons'
import { ButtonLink } from '../ui/Button'

/** Technology tags. */
export function StackTags({ stack, className = '' }: { stack: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="Technologies">
      {stack.map((s) => (
        <li key={s} className="rounded border border-line px-2 py-0.5 font-mono text-[0.72rem] text-muted">
          {s}
        </li>
      ))}
    </ul>
  )
}

/** Key/value "spec sheet" of verified facts. */
export function SpecTable({ specs, className = '' }: { specs: Project['specs']; className?: string }) {
  return (
    <dl className={`divide-y divide-line border-y border-line ${className}`}>
      {specs.map((s) => (
        <div key={s.k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-2.5 text-sm">
          <dt className="font-mono text-xs leading-6 text-muted">{s.k}</dt>
          <dd className="text-text">{s.v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** The reported before/after result (AutoApplyLinkedIn). */
export function ResultFigure({ result, large = false }: { result: NonNullable<Project['result']>; large?: boolean }) {
  return (
    <figure className="rounded-xl border border-line bg-surface/60 p-6">
      <div className="flex flex-wrap items-end gap-x-4 gap-y-2 sm:gap-x-6">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">before</p>
          <p className={`font-display font-semibold whitespace-nowrap text-muted line-through decoration-line-strong decoration-2 ${large ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-4xl xl:text-5xl'}`}>
            {result.before}
          </p>
        </div>
        <ArrowRight aria-label="reduced to" className="mb-3 size-6 shrink-0 text-signal" />
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-wider text-signal">after</p>
          <p className={`font-display font-semibold whitespace-nowrap text-text ${large ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-4xl xl:text-5xl'}`}>{result.after}</p>
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-muted">{result.caption}</figcaption>
    </figure>
  )
}

/** Case study / GitHub / live links. `withCaseStudy` adds the internal link first. */
export function ProjectLinks({ project, withCaseStudy = false }: { project: Project; withCaseStudy?: boolean }) {
  return (
    <div className="relative z-10 flex flex-wrap gap-3">
      {withCaseStudy && (
        <ButtonLink href={`/projects/${project.slug}/`} aria-label={`Read the ${project.title} case study`}>
          Read the case study
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
        </ButtonLink>
      )}
      <ButtonLink href={project.github} variant="secondary" aria-label={`${project.title} source code on GitHub (opens in new tab)`}>
        <GitHubIcon /> Source code
      </ButtonLink>
      {project.live && (
        <ButtonLink href={project.live.url} variant="secondary" aria-label={`${project.live.label} (opens in new tab)`}>
          <ExternalLink aria-hidden="true" className="size-4" /> {project.live.label}
        </ButtonLink>
      )}
    </div>
  )
}
