/**
 * SITE — navigation, SEO and sharing metadata.
 */

import { profile } from './profile'
import { projects } from './projects'

export const site = {
  /** Public URL once deployed on GitHub Pages. Used for canonical + Open Graph links. */
  url: 'https://abdulwasayyy.github.io',
  title: `${profile.name} | ${profile.headline}`,
  description:
    'Explore Abdul Wasay’s portfolio featuring Generative AI applications, LLM agents, RAG pipelines, Python automation and practical Machine Learning projects.',
  ogImage: '/og-image.png',
  themeColor: '#111318',
}

/** Sections of the home page, in order. Drives the header nav and the pipeline rail. */
export const sections = [
  { id: 'top', label: 'Intro', rail: 'input' },
  { id: 'about', label: 'About', rail: 'about' },
  { id: 'projects', label: 'Projects', rail: 'systems' },
  { id: 'method', label: 'Method', rail: 'method' },
  { id: 'skills', label: 'Skills', rail: 'skills' },
  { id: 'education', label: 'Education', rail: 'education' },
  { id: 'courses', label: 'Courses', rail: 'courses' },
  { id: 'exploring', label: 'Exploring', rail: 'exploring' },
  { id: 'terminal', label: 'Terminal', rail: 'terminal' },
  { id: 'contact', label: 'Contact', rail: 'output' },
] as const

/** Links shown in the header (a subset of sections). */
export const headerNav = ['projects', 'method', 'skills', 'education', 'contact'] as const

export interface PageMeta {
  path: string
  title: string
  description: string
}

/** Every route that gets pre-rendered to static HTML. */
export const pages: PageMeta[] = [
  { path: '/', title: site.title, description: site.description },
  ...projects.map((p) => ({
    path: `/projects/${p.slug}/`,
    title: `${p.title} — ${p.subtitle} | ${profile.name}`,
    description: p.summary,
  })),
]

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: `Page not found | ${profile.name}`,
  description: site.description,
}
