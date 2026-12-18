import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects, type Project } from '../../content/projects'
import { SystemDiagram } from '../diagrams/SystemDiagram'
import { ProjectLinks, ResultFigure, SpecTable, StackTags } from '../projects/ProjectParts'
import { Section } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Project showcases. The featured project gets a full-width block with its
 * live architecture diagram; the other two sit in an offset, asymmetric pair,
 * each with a different visual (spec sheet vs. reported result).
 */
export function Projects() {
  const [featured, ...rest] = projects

  return (
    <Section id="projects" labelledBy="projects-title">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <SectionHeading id="projects-title" index="02" trace="systems.featured" title="Selected systems." />
        </div>
        <p className="text-lg text-muted lg:col-span-4 lg:col-start-9" data-reveal>
          Three projects, three kinds of system: a retrieval agent, a fully local voice assistant and a browser
          automation tool. Each has its own case study.
        </p>
      </div>

      <Featured project={featured} />

      <div className="mt-24 grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 lg:col-span-7">
          <Compact project={rest[0]} />
        </div>
        <div className="min-w-0 lg:col-span-5 lg:mt-40">
          <Compact project={rest[1]} />
        </div>
      </div>
    </Section>
  )
}

function ProjectMeta({ project }: { project: Project }) {
  return (
    <p className="trace flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="text-accent">{project.index}</span>
      <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
      <span>{project.category}</span>
    </p>
  )
}

function Featured({ project }: { project: Project }) {
  return (
    <article className="mt-16 rounded-2xl border border-line bg-bg p-5 sm:p-8 lg:p-10" aria-labelledby={`${project.slug}-title`} data-reveal>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ProjectMeta project={project} />
        <span className="inline-flex items-center gap-2 rounded-full border border-signal/40 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-signal">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" /> Featured project
        </span>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h3 id={`${project.slug}-title`} className="text-[clamp(2.1rem,9vw,3.75rem)] font-semibold">
            <Link to={`/projects/${project.slug}/`} className="group/title transition-colors hover:text-accent">
              {project.title}
              <ArrowUpRight aria-hidden="true" className="ml-2 inline size-8 -translate-y-1 text-muted transition-transform group-hover/title:translate-x-1 group-hover/title:-translate-y-2 group-hover/title:text-accent" />
            </Link>
          </h3>
          <p className="mt-3 font-mono text-sm text-signal">{project.subtitle}</p>
          <p className="mt-6 max-w-2xl text-lg text-muted">{project.summary}</p>
          <StackTags stack={project.stack} className="mt-6" />
          <div className="mt-8">
            <ProjectLinks project={project} withCaseStudy />
          </div>
        </div>
        <div className="lg:col-span-5">
          <SpecTable specs={project.specs} />
        </div>
      </div>

      <div className="mt-10">
        <SystemDiagram diagram={project.diagram} compact />
      </div>
    </article>
  )
}

function Compact({ project }: { project: Project }) {
  return (
    <article aria-labelledby={`${project.slug}-title`} className="group relative" data-reveal>
      <ProjectMeta project={project} />
      <h3 id={`${project.slug}-title`} className="mt-5 text-3xl font-semibold sm:text-4xl">
        <Link
          to={`/projects/${project.slug}/`}
          className="transition-colors after:absolute after:inset-0 after:content-[''] hover:text-accent"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 font-mono text-sm text-signal">{project.subtitle}</p>
      <p className="mt-5 text-muted">{project.summary}</p>

      <div className="mt-7">
        {project.result ? <ResultFigure result={project.result} /> : <SpecTable specs={project.specs} />}
      </div>

      <StackTags stack={project.stack} className="mt-6" />
      <div className="mt-7 flex flex-wrap items-center gap-5">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
          Read the case study
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
