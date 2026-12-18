import { ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SystemDiagram } from '../components/diagrams/SystemDiagram'
import { ProjectLinks, ResultFigure, SpecTable, StackTags } from '../components/projects/ProjectParts'
import { Container } from '../components/ui/Container'
import { Placeholder } from '../components/ui/Placeholder'
import { getProject, projects } from '../content/projects'
import { pages, site } from '../content/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { usePageMeta } from '../hooks/usePageMeta'
import { NotFound } from './NotFound'

export function ProjectPage() {
  const { slug = '' } = useParams()
  const project = getProject(slug)
  const meta = pages.find((p) => p.path === `/projects/${slug}/`)
  usePageMeta(meta?.title ?? site.title, meta?.description ?? site.description)

  const ids = useMemo(() => project?.sections.map((s) => s.id) ?? [], [project])
  // band near the top of the screen, just under the header
  const active = useActiveSection(ids, '-15% 0px -80% 0px')

  if (!project) return <NotFound />

  const i = projects.indexOf(project)
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]

  return (
    <article aria-labelledby="project-title">
      {/* header */}
      <header className="bg-grid relative border-b border-line pt-16">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-bg" />
        <Container className="relative py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="trace flex flex-wrap items-center gap-2" data-reveal>
            <Link to="/#projects" className="inline-flex items-center gap-1.5 text-muted hover:text-text">
              <ArrowLeft aria-hidden="true" className="size-3.5" /> All projects
            </Link>
            <span aria-hidden="true" className="text-line-strong">/</span>
            <span aria-current="page">~/projects/{project.slug}</span>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-7" data-reveal>
              <p className="trace flex items-center gap-3">
                <span className="text-accent">[{project.index}]</span>
                <span>{project.category}</span>
              </p>
              <h1 id="project-title" className="mt-5 text-[clamp(2.25rem,10.5vw,4.5rem)] font-semibold break-words">
                {project.title}
              </h1>
              <p className="mt-4 font-mono text-signal">{project.subtitle}</p>
              <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">{project.summary}</p>
              <div className="mt-8">
                <ProjectLinks project={project} />
              </div>
            </div>
            <aside className="lg:col-span-4 lg:col-start-9" aria-label="Project facts" data-reveal style={{ ['--reveal-delay' as string]: '100ms' }}>
              <h2 className="trace mb-3">spec.sheet</h2>
              <SpecTable specs={project.specs} />
              <h2 className="trace mt-6 mb-3">stack</h2>
              <StackTags stack={project.stack} />
            </aside>
          </div>
        </Container>
      </header>

      <Container className="py-16 sm:py-24">
        {project.result && (
          <div className="mb-16 max-w-2xl" data-reveal>
            <ResultFigure result={project.result} large />
          </div>
        )}

        {/* implementation at a glance */}
        <section aria-labelledby="glance-title" className="mb-20 grid gap-6 lg:grid-cols-12 lg:gap-8" data-reveal>
          <h2 id="glance-title" className="font-display text-2xl font-semibold lg:col-span-3">
            At a glance
          </h2>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:col-span-9">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-muted">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-signal" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* contents */}
          <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              <p className="trace mb-4">contents</p>
              <ol className="space-y-1 border-l border-line">
                {project.sections.map((s, n) => {
                  const on = active === s.id
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        aria-current={on ? 'true' : undefined}
                        className={`-ml-px flex gap-3 border-l py-1.5 pl-4 text-sm transition-colors ${
                          on ? 'border-accent text-text' : 'border-transparent text-muted hover:text-text'
                        }`}
                      >
                        <span className="font-mono text-xs leading-5 text-muted">{String(n + 1).padStart(2, '0')}</span>
                        {s.title}
                      </a>
                    </li>
                  )
                })}
              </ol>
            </div>
          </nav>

          {/* body */}
          <div className="min-w-0 space-y-20 lg:col-span-9">
            {project.sections.map((s, n) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`} className="flex items-baseline gap-4 text-3xl font-semibold sm:text-4xl" data-reveal>
                  <span className="font-mono text-sm font-normal text-accent">{String(n + 1).padStart(2, '0')}</span>
                  {s.title}
                </h2>
                <div className="mt-6 max-w-3xl space-y-5 text-lg leading-relaxed text-muted" data-reveal>
                  {s.paragraphs.map((p, k) => (
                    <p key={k}>{p}</p>
                  ))}
                  {s.bullets && (
                    <ul className="space-y-3 border-l border-line pl-5">
                      {s.bullets.map((b) => (
                        <li key={b} className="text-base">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.placeholder && <Placeholder>{s.placeholder}</Placeholder>}
                </div>
                {s.showDiagram && (
                  <div className="mt-10">
                    <SystemDiagram diagram={project.diagram} />
                  </div>
                )}
              </section>
            ))}

            {project.note && (
              <aside className="flex gap-4 rounded-xl border border-line bg-surface/60 p-6 text-sm text-muted" aria-label="Responsible use">
                <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                <p>{project.note}</p>
              </aside>
            )}
          </div>
        </div>
      </Container>

      {/* prev / next */}
      <nav aria-label="More projects" className="border-t border-line">
        <Container className="grid sm:grid-cols-2">
          <Link to={`/projects/${prev.slug}/`} className="group border-line py-10 sm:border-r sm:pr-8">
            <span className="trace inline-flex items-center gap-2">
              <ArrowLeft aria-hidden="true" className="size-3.5 transition-transform group-hover:-translate-x-1" /> previous
            </span>
            <span className="mt-2 block font-display text-2xl font-semibold transition-colors group-hover:text-accent">{prev.title}</span>
          </Link>
          <Link to={`/projects/${next.slug}/`} className="group border-t border-line py-10 sm:border-t-0 sm:pl-8 sm:text-right">
            <span className="trace inline-flex items-center gap-2">
              next <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-2 block font-display text-2xl font-semibold transition-colors group-hover:text-accent">{next.title}</span>
          </Link>
        </Container>
      </nav>
    </article>
  )
}
