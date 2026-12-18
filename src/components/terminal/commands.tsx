import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { education } from '../../content/education'
import { profile } from '../../content/profile'
import { projects } from '../../content/projects'
import { skillCategories } from '../../content/skills'

/*
 * Terminal commands. Every answer is built from the same content files the
 * rest of the site uses, so the terminal never drifts out of date.
 */

export interface Command {
  name: string
  summary: string
  run: () => ReactNode
}

const k = (s: string) => <span className="text-accent">{s}</span>
const dim = (s: ReactNode) => <span className="text-muted">{s}</span>
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal">
    {label}
  </a>
)

export const commands: Command[] = [
  {
    name: 'help',
    summary: 'list available commands',
    run: () => (
      <div>
        <p>Available commands:</p>
        <ul className="mt-1">
          {commands.map((c) => (
            <li key={c.name} className="grid grid-cols-[7rem_1fr]">
              {k(c.name)}
              {dim(c.summary)}
            </li>
          ))}
        </ul>
        <p className="mt-2">{dim('Tip: ↑ / ↓ for history, Tab to complete.')}</p>
      </div>
    ),
  },
  {
    name: 'about',
    summary: 'who I am',
    run: () => (
      <div className="space-y-2">
        <p>
          <span className="text-text">{profile.name}</span> — {profile.headline}
          {dim(` · ${profile.location}`)}
        </p>
        <p>{profile.about[0]}</p>
        <p>{profile.about[1]}</p>
      </div>
    ),
  },
  {
    name: 'skills',
    summary: 'technical skills by category',
    run: () => (
      <ul className="space-y-1">
        {skillCategories.map((c) => (
          <li key={c.id}>
            {k(c.label.padEnd(20, ' '))}
            {c.skills.map((s) => s.name).join(', ')}
          </li>
        ))}
      </ul>
    ),
  },
  {
    name: 'projects',
    summary: 'featured projects, with links',
    run: () => (
      <ul className="space-y-3">
        {projects.map((p) => (
          <li key={p.slug}>
            <p>
              {k(`[${p.index}]`)} <span className="text-text">{p.title}</span> {dim(`— ${p.subtitle}`)}
            </p>
            <p className="pl-6">{p.summary}</p>
            <p className="pl-6">
              <Link to={`/projects/${p.slug}/`} className="text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal">
                case study
              </Link>
              {dim(' · ')}
              {ext(p.github, 'source')}
            </p>
          </li>
        ))}
      </ul>
    ),
  },
  {
    name: 'education',
    summary: 'degrees and schooling',
    run: () => (
      <ul className="space-y-2">
        {education.map((e) => (
          <li key={e.qualification}>
            <p>
              {k(e.period)} <span className="text-text">{e.qualification}</span>
            </p>
            <p className="pl-6">
              {e.institution}
              {e.location ? `, ${e.location}` : ''} {dim(`(${e.status.toLowerCase()})`)}
            </p>
          </li>
        ))}
      </ul>
    ),
  },
  {
    name: 'contact',
    summary: 'how to reach me',
    run: () => (
      <ul>
        <li className="grid grid-cols-[7rem_1fr]">
          {k('email')}
          <a href={`mailto:${profile.email}`} className="text-signal underline decoration-signal/40 underline-offset-2">
            {profile.email}
          </a>
        </li>
        <li className="grid grid-cols-[7rem_1fr]">
          {k('github')}
          {ext(profile.github.url, profile.github.url.replace('https://', ''))}
        </li>
        <li className="grid grid-cols-[7rem_1fr]">
          {k('linkedin')}
          {ext(profile.linkedin.url, profile.linkedin.url.replace('https://', ''))}
        </li>
      </ul>
    ),
  },
  {
    name: 'clear',
    summary: 'clear the screen',
    run: () => null, // handled by the terminal itself
  },
]

export const commandNames = commands.map((c) => c.name)
