import { ArrowDown, Download, Mail, MapPin } from 'lucide-react'
import { profile } from '../../content/profile'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { ButtonDisabled, ButtonLink } from '../ui/Button'
import { Container } from '../ui/Container'
import { EmbeddingField } from './EmbeddingField'
import { Portrait } from './Portrait'

/** Tools that appear across the three projects — a factual "stack line". */
const stackLine = ['Python', 'LangChain', 'ChromaDB', 'Ollama · LLaMA 3.2', 'Selenium', 'Streamlit']

export function Hero() {
  const [first, last] = profile.name.split(' ')

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="bg-grid relative isolate overflow-hidden pt-16"
    >
      {/* embedding-space visual, faded out under the headline */}
      <div
        className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_right,transparent_8%,black_55%)] max-lg:[mask-image:linear-gradient(to_bottom,transparent_30%,black_75%)] max-lg:opacity-60"
      >
        <EmbeddingField />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-bg" />

      <Container className="grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 md:grid-cols-12 md:gap-8 lg:py-20">
        <div className="md:col-span-8 lg:col-span-7">
          <p className="trace mb-8 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-accent">[00]</span>
            <span>input</span>
            <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden="true" className="size-3.5" />
              {profile.location}
            </span>
          </p>

          <h1 id="hero-title" className="font-display font-semibold tracking-[-0.045em] text-text">
            <span className="block text-[clamp(3.6rem,11vw,8.5rem)] leading-[0.9]">{first}</span>
            <span className="block text-[clamp(3.6rem,11vw,8.5rem)] leading-[0.9] text-muted/90">
              {last}
              <span className="text-accent">.</span>
            </span>
          </h1>

          <p
            className="mt-8 flex items-center gap-3 font-mono text-sm tracking-wide text-signal sm:text-base"
           
          >
            <span aria-hidden="true" className="inline-block size-2 rounded-full bg-signal" />
            {profile.headline}
          </p>

          <p
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
           
          >
            {profile.heroIntro}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/#projects">
              Explore projects
              <ArrowDown aria-hidden="true" className="size-4 transition-transform group-hover:translate-y-0.5" />
            </ButtonLink>
            {profile.resume.href ? (
              <ButtonLink href={profile.resume.href} variant="secondary" download>
                <Download aria-hidden="true" className="size-4" /> Download resume
              </ButtonLink>
            ) : (
              <ButtonDisabled note="PDF coming soon">
                <Download aria-hidden="true" className="size-4" /> Resume
              </ButtonDisabled>
            )}
          </div>

          <ul
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted"
            aria-label="Contact and profiles"
           
          >
            <li>
              <a href={profile.github.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-text">
                <GitHubIcon /> <span>GitHub<span className="sr-only"> profile (opens in new tab)</span></span>
              </a>
            </li>
            <li>
              <a href={profile.linkedin.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-text">
                <LinkedInIcon /> <span>LinkedIn<span className="sr-only"> profile (opens in new tab)</span></span>
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-text">
                <Mail aria-hidden="true" className="size-4" /> {profile.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 lg:col-start-9">
          <Portrait />
        </div>
      </Container>

      {/* stack line */}
      <div className="border-y border-line/70 bg-bg/70 backdrop-blur-sm">
        <Container className="flex items-center gap-6 overflow-x-auto py-4 [scrollbar-width:none]">
          <span className="trace shrink-0">stack.in_projects</span>
          <ul className="flex shrink-0 items-center gap-6 font-mono text-xs text-muted sm:text-sm">
            {stackLine.map((s, i) => (
              <li key={s} className="flex items-center gap-6 whitespace-nowrap">
                {i > 0 && <span aria-hidden="true" className="text-line-strong">/</span>}
                {s}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}
