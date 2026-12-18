import { profile } from '../../content/profile'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { Mail } from 'lucide-react'

// Year the site was built (also the year shown in the pre-rendered HTML).
const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="trace">
          © {YEAR} {profile.name} · built with React, TypeScript & Vite
        </p>
        <ul className="flex items-center gap-5 text-muted">
          <li>
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2 text-sm hover:text-text">
              <Mail className="size-4" aria-hidden="true" /> Email
            </a>
          </li>
          <li>
            <a href={profile.github.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-text">
              <GitHubIcon /> GitHub
            </a>
          </li>
          <li>
            <a href={profile.linkedin.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-text">
              <LinkedInIcon /> LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
